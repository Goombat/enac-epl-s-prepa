import { readFile } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

export function classify(task) {
  const text = (task.title + " " + task.description).toLowerCase();
  if (/sécurit|security|auth|synchronis|migration|architecture|refonte|refactor|programme officiel|pédagog|complex/.test(text)) return "complexe";
  if (/typo|orthograph|libellé|couleur|css|petit|simple|traduction/.test(text)) return "simple";
  return "standard";
}
export async function codexModels() {
  try {
    const file = path.join(process.env.CODEX_HOME || path.join(os.homedir(), ".codex"), "models_cache.json");
    const data = JSON.parse(await readFile(file, "utf8"));
    return (data.models || []).filter(m => m.visibility === "list" && m.slug)
      .sort((a,b) => (a.priority ?? 999) - (b.priority ?? 999)).map(m => m.slug);
  } catch { return []; }
}
export function route(task, agents, policy = {}, models = []) {
  const level = classify(task);
  const preferred = policy.agents?.[level] || ({
    simple: ["Codex", "GitHub Copilot", "Antigravity", "Claude"],
    standard: ["Codex", "Antigravity", "GitHub Copilot", "Claude"],
    complexe: ["Codex", "Claude", "Antigravity", "GitHub Copilot"]
  })[level];
  const agent = [...preferred, ...Object.keys(agents)].find(name => agents[name]?.command);
  const model = policy.models?.[agent]?.[level] || (agent === "Codex" && models.length
    ? models[level === "simple" && models.length > 1 ? 1 : 0] : null);
  return { agent: agent || null, level, model: model || null,
    reason: agent ? `Tâche ${level}, agent disponible selon la priorité configurée` : "Aucun agent configuré" };
}
export function codexInvocation(adapter, task, prompt) {
  const prefix = adapter.args?.[0] === "exec" ? [] : null;
  if (!prefix) return null;
  if (task.conversationId) return ["-c", 'approval_policy="never"', "exec", "resume", "--json", ...(task.model ? ["--model", task.model] : []), task.conversationId, prompt];
  return ["-c", 'approval_policy="never"', "exec", "--json", "--sandbox", "workspace-write", ...(task.model ? ["--model", task.model] : []), prompt];
}
export function codexResult(output) {
  let id, messages = [];
  for (const line of output.split("\n")) {
    try {
      const item = JSON.parse(line);
      if (item.type === "thread.started") id = item.thread_id;
      if (item.type === "item.completed" && item.item?.type === "agent_message") messages.push(item.item.text);
    } catch { /* sortie non JSON */ }
  }
  return { id, summary: messages.join("\n") };
}

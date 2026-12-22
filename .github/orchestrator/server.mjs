import { linkedCodexMessages } from "./conversations.mjs";
import { route, codexModels, codexInvocation, codexResult } from "./routing.mjs";
import { inspectProviders, providerConfig } from "./providers.mjs";
import { createServer } from "node:http";
import { randomBytes, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, realpath, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { run, git, readJson, saveJson, canPublish, defaultChecks, sleep } from "./core.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const local = path.join(root, ".enac-local");
const journal = path.join(local, "journal.json");
const config = await readJson(path.join(local, "config.json"), {});
const checks = config.checks || defaultChecks;
const port = Number(process.env.ENAC_PORT || 8787);
const token = randomBytes(32).toString("hex");
const state = await readJson(journal, { tasks: [], events: [] });
const gh = config.gh || "gh";
const runGh = (args, options) => run(gh, [...(config.ghArgs || []), ...args], root, options);
let saving = Promise.resolve();
function persist() {
  const snapshot = structuredClone(state);
  saving = saving.then(() => saveJson(journal, snapshot));
  return saving;
}
function event(task, message) {
  state.events.push({ task: task.id, at: new Date().toISOString(), message });
}
function status(task, value, message) {
  task.status = value;
  task.updated = new Date().toISOString();
  event(task, message || value);
  return persist();
}
for (const task of state.tasks) {
  if (["running", "checking", "publishing", "preparing"].includes(task.status)) {
    task.error = "Exécution interrompue. Vérifier le worktree et reprendre la tâche.";
    task.status = "blocked";
    event(task, task.error);
  }
}
await persist();
const active = new Set();
let publicationQueue = Promise.resolve();
function queuePublication(task) {
  const next = publicationQueue.then(() => publish(task));
  publicationQueue = next.catch(() => {});
  return next;
}
const worktree = task => path.join(local, "worktrees", task.id);
const taskDir = task => path.join(local, "tasks", task.id);
const gitHead = cwd => git(cwd, "rev-parse", "HEAD");
async function block(task, error) {
  task.error = String(error.message || error);
  await status(task, "blocked", task.error);
}
function launch(task, fn) {
  if (active.has(task.id)) throw new Error("Tâche déjà active.");
  active.add(task.id);
  void fn(task).catch(error => block(task, error)).finally(() => active.delete(task.id));
}
async function prepare(task) {
  await status(task, "preparing");
  await git(root, "fetch", "origin", "main");
  task.base = await git(root, "rev-parse", "origin/main");
  task.branch = `agent/local/${task.id}`;
  await mkdir(path.dirname(worktree(task)), { recursive: true });
  await git(root, "worktree", "add", "-b", task.branch, worktree(task), task.base);
  await execute(task);
}
async function execute(task) {
  task.error = null;
  task.verdict = null;
  task.approvedHead = null;
  await mkdir(taskDir(task), { recursive: true });
  const brief = path.join(taskDir(task), `brief-${task.round}.md`);
  await writeFile(brief, `# ${task.title}\n\n${task.description}\n\n## Retours\n${task.feedback || "Aucun"}\n\nTravaille uniquement dans ce worktree. Exécute les contrôles du dépôt. Ne pousse et ne publie rien. Termine avec un résumé dans la sortie.\n`);
  if (task.agent === "auto") {
    const probes = await inspectProviders(config.agents || {});
    const unavailable = new Set(probes.filter(p => !p.runnable || p.auth === "connexion requise").map(p => p.name));
    const available = Object.fromEntries(Object.entries(config.agents || {}).filter(([name]) => !unavailable.has(name)));
    const decision = route(task, available, config.routing || {}, await codexModels());
    task.agent = decision.agent || "manual";
    task.model = decision.model;
    task.routingReason = decision.reason;
    event(task, decision.reason + (task.model ? " · " + task.model : ""));
    await persist();
  }
  const adapter = config.agents?.[task.agent];
  if (!adapter?.command) {
    task.brief = brief;
    await status(task, "manual", "Handoff manuel disponible");
    return;
  }
  await status(task, "running");
  const args = (adapter.args || []).map(arg => arg.replaceAll("{brief}", brief).replaceAll("{worktree}", worktree(task)));
  const smart = task.agent === "Codex" && adapter.args?.[0] === "exec";
  const prompt = smart ? "Réalise la tâche décrite dans le brief transmis en entrée. Exécute les contrôles utiles et fournis un résumé. Ne pousse et ne publie rien." : "Lis le brief " + brief + ". Réalise la tâche dans ce worktree, exécute les contrôles utiles et fournis un résumé. Ne pousse et ne publie rien.";
  const invocation = smart ? codexInvocation(adapter, task, prompt) : null;
  let summary = "";
  let providerArgs = invocation || args;
  const providerPrompt = prompt;
  if (task.agent === "Claude" && adapter.args?.[0] === "-p") {
    const resume = task.conversationId;
    if (!resume) { task.conversationId = randomUUID(); await persist(); }
    providerArgs = ["-p", providerPrompt, "--permission-mode", "acceptEdits",
      ...(resume ? ["--resume", resume] : ["--session-id", task.conversationId]),
      ...(task.model ? ["--model", task.model] : [])];
  } else if (task.agent === "GitHub Copilot" && adapter.args?.includes("--no-ask-user")) {
    const resume = task.conversationId;
    if (!resume) { task.conversationId = randomUUID(); await persist(); }
    providerArgs = [...args, resume ? "--resume=" + resume : "--session-id=" + task.conversationId,
      ...(task.model ? ["--model", task.model] : [])];
  } else if (task.agent === "Antigravity" && task.model && adapter.args?.includes("--print")) {
    providerArgs = ["--model", task.model, ...args];
  }
  task.messages ||= [];
  const appendMessage = (role, text) => {
    if (!text?.trim()) return;
    task.messages.push({ role, text: text.trim().slice(0, 12000), at: new Date().toISOString(), round: task.round });
    task.messages = task.messages.slice(-200);
  };
  if (!task.messages.length) appendMessage("Toi", task.description);
  if (task.feedback && task.lastFeedbackRound !== task.round) {
    appendMessage("Retour", task.feedback);
    task.lastFeedbackRound = task.round;
  }
  await persist();
  let logTimer;
  const saveLog = () => {
    if (!logTimer) logTimer = setTimeout(() => { logTimer = null; void persist(); }, 1000);
  };
  const output = await run(adapter.command, providerArgs, worktree(task), {
    cleanCodexEnv: smart,
    input: smart ? await readFile(brief, "utf8") : undefined,
    env: { ENAC_TASK_BRIEF: brief, ENAC_TASK_ID: task.id },
    onLine: line => {
      try {
        const item = JSON.parse(line);
        if (item.type === "thread.started" && item.thread_id) {
          task.conversationId = item.thread_id;
          void persist();
        }
        if (item.type === "item.completed" && item.item?.type === "agent_message") {
          summary = item.item.text; appendMessage(task.agent, summary); saveLog();
        }
      } catch { if (!smart) { appendMessage(task.agent, line); saveLog(); } }
    }
  });
  clearTimeout(logTimer);
  task.summary = smart ? summary || codexResult(output).summary || "Agent terminé." : output || "Agent terminé.";
  await finish(task);
}
async function finish(task) {
  await status(task, "checking");
  const dir = worktree(task);
  if (await git(dir, "branch", "--show-current") !== task.branch) throw new Error("Branche du worktree modifiée.");
  await git(dir, "add", "-A");
  const staged = await git(dir, "diff", "--cached", "--name-only");
  if (staged) await git(dir, "commit", "-m", task.title);
  task.head = await gitHead(dir);
  if (task.head === task.base) throw new Error("Aucune modification à examiner. " + (task.summary || "Consulte les échanges de l’agent."));
  await git(dir, "merge-base", "--is-ancestor", task.base, task.head);
  task.checks = [];
  for (const command of checks) {
    try {
      const output = await run(command[0], command.slice(1), dir);
      task.checks.push({ command, ok: true, output });
    } catch (error) { task.checks.push({ command, ok: false, output: error.message }); }
    await persist();
  }
  if (task.checks.some(c => !c.ok)) throw new Error("Un contrôle a échoué. Consulte le rapport et corrige la tâche.");
  if (await git(dir, "status", "--porcelain")) throw new Error("Les contrôles ont modifié le worktree.");
  task.report = null;
  if (task.visual) {
    const output = path.join(taskDir(task), `review-${task.round}`);
    await run(process.execPath, [path.join(root, ".github/review/run-review.mjs"), "--baseline-ref", task.base,
      "--candidate-root", dir, "--output", output, "--no-serve", "--allow-unverified"], root);
    task.report = output;
  }
  await status(task, "review", "Revue demandée");
}
async function publish(task) {
  const dir = worktree(task);
  const head = await gitHead(dir);
  await git(root, "fetch", "origin", "main");
  const base = await git(root, "rev-parse", "origin/main");
  if (!canPublish(task, head, base) || await git(dir, "status", "--porcelain")) {
    throw new Error("Révision ou cible modifiée depuis la revue. Une nouvelle revue est nécessaire.");
  }
  await runGh(["auth", "status"]);
  await git(dir, "push", "origin", `HEAD:refs/heads/${task.branch}`);
  const repo = config.repository || "Goombat/enac-epl-s-prepa";
  if (!task.pr) {
    task.pr = await runGh(["pr", "create", "--repo", repo, "--base", "main", "--head", task.branch,
      "--title", task.title, "--body", task.description]);
    await persist();
  }
  await runGh(["pr", "checks", task.pr, "--watch", "--fail-fast"], { timeout: 900000 });
  const ci = JSON.parse(await runGh(["pr", "checks", task.pr, "--json", "name,bucket"]));
  if (!ci.some(c => c.name === "validate" && c.bucket === "pass") ||
      ci.some(c => !["pass", "skipping"].includes(c.bucket))) throw new Error("Les contrôles CI requis ne sont pas réussis.");
  const pr = JSON.parse(await runGh(["pr", "view", task.pr, "--json", "headRefOid,baseRefName,mergeable,state,mergeCommit"]));
  await git(root, "fetch", "origin", "main");
  if (pr.headRefOid !== head || pr.baseRefName !== "main" || pr.mergeable !== "MERGEABLE" ||
      await git(root, "rev-parse", "origin/main") !== base) throw new Error("La PR ou la cible a changé.");
  await runGh(["pr", "merge", task.pr, "--merge", "--match-head-commit", head]);
  const merged = JSON.parse(await runGh(["pr", "view", task.pr, "--json", "state,mergeCommit"]));
  if (merged.state !== "MERGED" || !merged.mergeCommit?.oid) throw new Error("Fusion non confirmée.");
  task.merge = merged.mergeCommit.oid;
  await persist();
  await verifyPages(task, repo);
}
async function verifyPages(task, repo) {
  for (let i = 0; i < 60; i++) {
    const build = JSON.parse(await runGh(["api", `repos/${repo}/pages/builds/latest`]));
    if (build.commit === task.merge && build.status === "built") {
      await status(task, "done", "Publication Pages vérifiée");
      return;
    }
    if (build.commit === task.merge && build.status === "errored") throw new Error("Échec du déploiement Pages.");
    await sleep(10000);
  }
  throw new Error("Déploiement Pages non confirmé dans le délai.");
}
async function renewReview(task) {
  const dir = worktree(task);
  if (await git(dir, "status", "--porcelain")) throw new Error("Termine la résolution des modifications dans le worktree avant la reprise.");
  await git(root, "fetch", "origin", "main");
  const base = await git(root, "rev-parse", "origin/main");
  if (base !== task.base) {
    await git(dir, "merge", "--no-edit", base);
    task.base = base;
  }
  task.verdict = null;
  task.approvedHead = null;
  task.round++;
  await finish(task);
}
function reply(res, code, body, type = "application/json") {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY" });
  res.end(type === "application/json" ? JSON.stringify(body) : body);
}
async function bodyOf(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 100000) throw new Error("Requête trop grande.");
  }
  return JSON.parse(body || "{}");
}
const server = createServer(async (req, res) => {
  try {
    const origin = `http://127.0.0.1:${port}`;
    if (req.headers.host !== `127.0.0.1:${port}` || (req.headers.origin && req.headers.origin !== origin)) {
      return reply(res, 403, { error: "Origine refusée." });
    }
    const url = new URL(req.url, origin);
    const conversation = url.pathname.match(/^\/api\/conversation\/([a-f0-9-]+)$/);
    if (req.method === "GET" && conversation) {
      const task = state.tasks.find(t => t.id === conversation[1]);
      if (!task) return reply(res, 404, {error:"Tâche absente."});
      return reply(res, 200, await linkedCodexMessages(task));
    }
    if (req.method === "GET" && url.pathname === "/api/agents") return reply(res, 200, await inspectProviders(config.agents || {}));
    if (req.method === "GET" && url.pathname === "/api/session") return reply(res, 200, { token, tasks: state.tasks, events: state.events, agents: Object.keys(config.agents || {}) });
    if (req.method === "GET" && ["/", "/ui.js", "/ui.css"].includes(url.pathname)) {
      const file = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      return reply(res, 200, await readFile(path.join(here, file)), file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html; charset=utf-8");
    }
    const reportMatch = url.pathname.match(/^\/reports\/([a-f0-9-]+)\/(report\.json|screenshots\/[a-zA-Z0-9_.-]+)$/);
    if (req.method === "GET" && reportMatch) {
      const task = state.tasks.find(t => t.id === reportMatch[1]);
      if (!task?.report) return reply(res, 404, { error: "Rapport absent." });
      const file = path.join(task.report, reportMatch[2]);
      const resolved = await realpath(file);
      if (!resolved.startsWith((await realpath(task.report)) + path.sep)) return reply(res, 403, {});
      return reply(res, 200, await readFile(resolved), file.endsWith(".json") ? "application/json; charset=utf-8" : "image/png");
    }
    if (req.method !== "POST" || req.headers["x-enac-token"] !== token) return reply(res, 403, { error: "Action refusée." });
    const input = await bodyOf(req);
    if (url.pathname === "/api/agents") {
      const name = String(input.name || "");
      if (typeof input.enabled !== "boolean") throw new Error("État invalide.");
      const next = { ...config, agents: { ...(config.agents || {}) } };
      if (input.enabled) next.agents[name] = await providerConfig(name);
      else {
        const { providers } = await import("./providers.mjs");
        if (!Object.hasOwn(providers, name)) throw new Error("Agent inconnu.");
        delete next.agents[name];
      }
      await saveJson(path.join(local, "config.json"), next);
      config.agents = next.agents;
      return reply(res, 200, { ok: true });
    }
    if (url.pathname === "/api/tasks") {
      if (typeof input.title !== "string" || !input.title.trim() || typeof input.description !== "string") throw new Error("Titre et description requis.");
      const task = { id: randomUUID(), title: input.title.trim().slice(0, 150), description: input.description.slice(0, 20000),
        agent: String(input.agent || "manual"), visual: Boolean(input.visual), round: 1, created: new Date().toISOString() };
      state.tasks.push(task);
      await status(task, "queued");
      launch(task, prepare);
      return reply(res, 202, task);
    }
    const task = state.tasks.find(t => t.id === input.id);
    if (!task || active.has(task.id)) throw new Error("Tâche absente ou active.");
    if (url.pathname === "/api/start-agent" && task.status === "manual") {
      if (input.agent !== "auto" && (!Object.hasOwn(config.agents || {}, input.agent) || !config.agents[input.agent]?.command))
        throw new Error("Agent non configuré.");
      task.agent = input.agent;
      task.round++;
      await status(task, "correction", "Agent lancé sur la tâche existante");
      launch(task, execute);
    } else if (url.pathname === "/api/finish" && task.status === "manual") {
      task.summary = String(input.summary || "Travail manuel terminé.");
      launch(task, finish);
    } else if (url.pathname === "/api/review" && task.status === "review") {
      if (input.head !== task.head || await gitHead(worktree(task)) !== task.head ||
          await git(worktree(task), "status", "--porcelain")) throw new Error("La version examinée a changé.");
      if (input.verdict === "fix" && String(input.comment || "").trim()) {
        task.feedback = String(input.comment).slice(0, 20000);
        task.round++;
        await status(task, "correction", task.feedback);
        launch(task, execute);
      } else if (input.verdict === "approved") {
        task.verdict = "approved";
        task.approvedHead = task.head;
        await status(task, "publishing", "Approbation enregistrée");
        launch(task, queuePublication);
      } else throw new Error("Verdict ou commentaire invalide.");
    } else if (url.pathname === "/api/retry" && task.status === "blocked") {
      if (task.merge) {
        await status(task, "publishing", "Nouvelle vérification Pages");
        launch(task, () => verifyPages(task, config.repository || "Goombat/enac-epl-s-prepa"));
      } else if (task.verdict === "approved" && existsSync(worktree(task))) {
        await status(task, "checking", "Nouvelle revue requise");
        launch(task, renewReview);
      } else if (existsSync(worktree(task))) {
        task.round++;
        await status(task, "correction", "Reprise demandée");
        launch(task, execute);
      } else launch(task, prepare);
    } else throw new Error("Transition indisponible.");
    return reply(res, 202, task);
  } catch (error) { return reply(res, 400, { error: error.message }); }
});
server.listen(port, "127.0.0.1", () => console.log(`ENAC local : http://127.0.0.1:${port}`));

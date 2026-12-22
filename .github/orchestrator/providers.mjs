import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { run } from "./core.mjs";

const instruction = "Lis le brief {brief}. Réalise la tâche dans ce worktree, exécute les contrôles utiles et fournis un résumé. Ne pousse et ne publie rien.";
export const providers = {
  Codex: { executable: "codex", args: ["exec", "--sandbox", "workspace-write", instruction] },
  Claude: { executable: "claude", npm: "@anthropic-ai/claude-code", args: ["-p", instruction, "--permission-mode", "acceptEdits"] },
  Antigravity: { executable: "agy", args: ["--mode", "accept-edits", "--print", instruction] },
  "GitHub Copilot": { executable: "copilot", npm: "@github/copilot", args: ["-p", instruction, "--no-ask-user", "--allow-tool=write", "--allow-tool=shell(node:*)"] }
};
async function exists(file) {
  try { await access(file); return true; } catch { return false; }
}
async function resolveProvider(provider) {
  const windows = process.platform === "win32";
  const dirs = (process.env.PATH || process.env.Path || "").split(path.delimiter).filter(Boolean);
  if (windows) {
    if (process.env.APPDATA) dirs.push(path.join(process.env.APPDATA, "npm"));
    if (process.env.USERPROFILE) dirs.push(path.join(process.env.USERPROFILE, ".local", "bin"));
  }
  const suffixes = windows ? [".exe", ".cmd", ".bat", ""] : [""];
  for (const dir of dirs) for (const ext of suffixes) {
    const file = path.join(dir.replace(/^"|"$/g, ""), provider.executable + ext);
    if (!await exists(file)) continue;
    if (windows && /\.(cmd|bat)$/i.test(file)) {
      if (provider.npm) {
        try {
          const pkgRoot = path.join(path.dirname(file), "node_modules", ...provider.npm.split("/"));
          const pkg = JSON.parse(await readFile(path.join(pkgRoot, "package.json"), "utf8"));
          const bin = typeof pkg.bin === "string" ? pkg.bin : pkg.bin?.[provider.executable];
          if (bin && await exists(path.join(pkgRoot, bin))) return { command: process.execPath, prefix: [path.join(pkgRoot, bin)], file };
        } catch { /* Shim non reconnu */ }
      }
      return { file, error: "Raccourci Windows non reconnu. Configure le chemin de l’exécutable dans config.json." };
    }
    return { command: file, prefix: [], file };
  }
  return null;
}
export async function inspectProviders(configured = {}) {
  return Promise.all(Object.entries(providers).map(async ([name, provider]) => {
    const resolved = await resolveProvider(provider);
    const result = { name, configured: Object.hasOwn(configured, name), installed: !!resolved, version: null, auth: "non vérifiée" };
    if (!resolved) return result;
    result.path = resolved.file;
    if (resolved.error) return { ...result, error: resolved.error };
    try {
      result.version = (await run(resolved.command, [...resolved.prefix, "--version"], process.cwd(), {timeout: 10000})).split("\n")[0];
      result.runnable = true;
    } catch (e) { return { ...result, error: e.message }; }
    if (name === "Codex" || name === "Claude") {
      try {
        const output = await run(resolved.command, [...resolved.prefix, ...(name === "Codex" ? ["login", "status"] : ["auth", "status"])], process.cwd(), {timeout: 10000, includeStderr: name === "Codex"});
        if (name === "Claude") {
          const auth = JSON.parse(output);
          result.auth = auth.loggedIn ? "connecté" : "connexion requise";
        } else result.auth = /logged in/i.test(output) ? "connecté" : "état inconnu";
      } catch { result.auth = "connexion à vérifier"; }
    }
    return result;
  }));
}
export async function providerConfig(name) {
  if (!Object.hasOwn(providers, name)) throw new Error("Agent inconnu.");
  const provider = providers[name], resolved = await resolveProvider(provider);
  if (!resolved?.command) throw new Error(resolved?.error || "Agent introuvable.");
  await run(resolved.command, [...resolved.prefix, "--version"], process.cwd(), {timeout: 10000});
  return { command: resolved.command, args: [...resolved.prefix, ...provider.args] };
}

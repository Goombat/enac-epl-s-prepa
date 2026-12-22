import { spawn } from "node:child_process";
import { mkdir, readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";

export const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
export function run(command, args, cwd, options = {}) {
  return new Promise((resolve, reject) => {
    const env = { ...process.env };
    if (options.cleanCodexEnv) {
      for (const key of Object.keys(env)) if (key.startsWith("CODEX_") && key !== "CODEX_HOME") delete env[key];
    }
    const child = spawn(command, args, { cwd, shell: false, windowsHide: true,
      env: { ...env, GIT_TERMINAL_PROMPT: "0", ...options.env }, stdio: [options.input !== undefined ? "pipe" : "ignore", "pipe", "pipe"] });
    if (child.stdin) {
      child.stdin.on("error", () => {});
      child.stdin.end(options.input);
    }
    let output = "", errors = "";
    let pending = "";
    child.stdout.on("data", chunk => {
      const part = chunk.toString();
      output = (output + part).slice(-100000);
      if (options.onLine) {
        pending += part;
        const lines = pending.split("\n");
        pending = lines.pop().slice(-100000);
        for (const line of lines) options.onLine(line);
      }
    });
    child.stderr.on("data", chunk => { errors = (errors + chunk.toString()).slice(-100000); });
    const timer = options.timeout ? setTimeout(() => child.kill(), options.timeout) : null;
    child.on("error", error => { clearTimeout(timer); reject(error); });
    child.on("close", code => {
      clearTimeout(timer);
      if (code === 0) resolve((output + (options.includeStderr ? errors : "")).trim());
      else reject(new Error(`${command} (${code ?? "interrompu"}) : ${(output + errors).slice(-8000)}`));
    });
  });
}
export const git = (cwd, ...args) => run("git", args, cwd);
export async function readJson(file, fallback) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return fallback; throw error; }
}
export async function saveJson(file, value) {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = file + ".tmp";
  await writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await rename(tmp, file);
}
export function canPublish(task, head, base) {
  return task.verdict === "approved" && task.approvedHead === head &&
    task.head === head && task.base === base && task.checks?.every(c => c.ok) && task.checks.length > 0;
}
export const defaultChecks = [
  ["node", "check-content.js"], ["node", "check-logic.js"],
  ["node", "--check", "app.js"], ["node", "--check", "sw.js"]
];

import { readdir, open } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

const files = new Map();
async function locate(dir, id) {
  let entries;
  try { entries = await readdir(dir, {withFileTypes:true}); } catch { return null; }
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.endsWith(id + ".jsonl") && entry.name.startsWith("rollout-")) return file;
    if (entry.isDirectory()) { const found = await locate(file, id); if (found) return found; }
  }
  return null;
}
export async function linkedCodexMessages(task) {
  const id = task.conversationId;
  if (task.agent !== "Codex" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id || "")) return [];
  let file = files.get(id);
  if (!file) {
    file = await locate(path.join(process.env.CODEX_HOME || path.join(os.homedir(), ".codex"), "sessions"), id);
    if (!file) return [];
    files.set(id, file);
  }
  let handle;
  try {
    handle = await open(file, "r");
    const {size} = await handle.stat();
    const length = Math.min(size, 2 * 1024 * 1024), buffer = Buffer.alloc(length);
    const {bytesRead} = await handle.read(buffer, 0, length, size - length);
    const messages = [];
    for (const line of buffer.subarray(0, bytesRead).toString("utf8").split("\n")) {
      try {
        const event = JSON.parse(line), item = event.payload?.item;
        if (event.type === "event_msg" && event.payload.type === "item_completed" &&
          item?.type === "AgentMessage") {
          const text = typeof item.content === "string" ? item.content :
            (Array.isArray(item.content) ? item.content.map(part => typeof part.text === "string" ? part.text : "").join("\n") : "");
          if (text) messages.push({role:"Codex", text:text.slice(0,12000), at:event.timestamp});
        }
      } catch { /* Ligne incomplète ou format différent */ }
    }
    return messages.slice(-100);
  } catch { files.delete(id); return []; }
  finally { await handle?.close(); }
}

import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { startStaticServer } from "../preview-server.mjs";

test("preview server injects a local-only interactive reset bridge and rejects writes", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "enac-preview-test-"));
  let server;
  try {
    await writeFile(path.join(root, "index.html"), "<!doctype html><html><head></head><body>test</body></html>");
    server = await startStaticServer(root, {
      preview: true,
      side: "candidate",
      parentOrigin: "http://127.0.0.1:41000"
    });

    const page = await fetch(`${server.url}/`);
    const html = await page.text();
    assert.equal(page.status, 200);
    assert.match(html, /Content-Security-Policy/);
    assert.match(html, /review-preview-replay/);
    assert.match(html, /review-preview-ready/);
    assert.match(html, /getComputedStyle\(document\.body\)\.backgroundColor/);
    assert.match(html, /localStorage\.clear/);
    assert.match(page.headers.get("content-security-policy") || "", /connect-src 'self'/);

    const write = await fetch(server.url, { method: "POST" });
    assert.equal(write.status, 405);
    const missing = await fetch(`${server.url}/missing.css`);
    assert.equal(missing.status, 404);
  } finally {
    await server?.close();
    await rm(root, { recursive: true, force: true });
  }
});

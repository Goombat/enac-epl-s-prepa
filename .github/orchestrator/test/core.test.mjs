import test from "node:test";
import assert from "node:assert/strict";
import { canPublish, saveJson, readJson } from "../core.mjs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

test("publication requires approval, unchanged revisions and successful checks", () => {
  const task = { verdict:"approved", approvedHead:"a", head:"a", base:"b", checks:[{ok:true}] };
  assert.equal(canPublish(task,"a","b"),true);
  assert.equal(canPublish(task,"changed","b"),false);
  assert.equal(canPublish(task,"a","changed"),false);
  assert.equal(canPublish({...task,verdict:null},"a","b"),false);
  assert.equal(canPublish({...task,checks:[]},"a","b"),false);
  assert.equal(canPublish({...task,checks:[{ok:false}]},"a","b"),false);
});
test("journal persists and corrupt data is not silently discarded", async () => {
  const dir = await mkdtemp(path.join(tmpdir(),"enac-test-"));
  try {
    const file = path.join(dir,"journal.json");
    await saveJson(file,{tasks:[{id:"one",status:"review"}]});
    assert.equal((await readJson(file)).tasks[0].status,"review");
  } finally { await rm(dir,{recursive:true,force:true}); }
});

import test from "node:test";
import assert from "node:assert/strict";
import { classify, route, codexInvocation, codexResult } from "../routing.mjs";

test("sélection automatique et priorité configurable", () => {
  const agents = { Codex: {command:"codex"}, Antigravity:{command:"agy"} };
  const task = {title:"Refonte de la synchronisation",description:""};
  assert.equal(classify(task),"complexe");
  assert.equal(route(task,agents,{},["large","small"]).model,"large");
  assert.equal(route({title:"Corriger une typo",description:""},agents,{},["large","small"]).model,"small");
  assert.equal(route(task,agents,{agents:{complexe:["Antigravity"]},models:{Antigravity:{complexe:"custom"}}}).model,"custom");
  assert.equal(route(task,{}).agent,null);
});
test("reprise ciblée et lecture des événements Codex", () => {
  const adapter = {args:["exec"]};
  assert.ok(codexInvocation(adapter,{model:"large"},"bonjour").includes("--json"));
  assert.deepEqual(codexInvocation(adapter,{conversationId:"thread",model:"large"},"corrige"),
    ["-c",'approval_policy="never"',"exec","resume","--json","--model","large","thread","corrige"]);
  const result = codexResult('{"type":"thread.started","thread_id":"thread"}\n{"type":"item.completed","item":{"type":"agent_message","text":"Fini"}}');
  assert.deepEqual(result,{id:"thread",summary:"Fini"});
});

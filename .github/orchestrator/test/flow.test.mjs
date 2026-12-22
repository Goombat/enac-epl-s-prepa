import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, cp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createServer } from "node:net";
import { git, sleep } from "../core.mjs";

test("agent simulé, correction, approbation et publication simulée", {timeout:60000}, async () => {
  const dir = await mkdtemp(path.join(tmpdir(),"enac-flow-"));
  const repo = path.join(dir,"repo"), remote = path.join(dir,"remote.git");
  let server;
  try {
    await mkdir(repo);
    await git(dir,"init","--bare",remote);
    await git(repo,"init","-b","main");
    await git(repo,"config","user.email","test@example.invalid");
    await git(repo,"config","user.name","Test");
    await writeFile(path.join(repo,"app.txt"),"base");
    await git(repo,"add","."); await git(repo,"commit","-m","base");
    await git(repo,"remote","add","origin",remote); await git(repo,"push","-u","origin","main");
    const here = path.dirname(fileURLToPath(import.meta.url));
    await mkdir(path.join(repo,".github"),{recursive:true});
    await cp(path.resolve(here,".."),path.join(repo,".github","orchestrator"),{recursive:true});
    await writeFile(path.join(repo,".gitignore"),".enac-local/\n");
    const local = path.join(repo,".enac-local");
    await mkdir(local);
    const fake = path.join(dir,"gh.mjs");
    await writeFile(fake,`import {execFileSync} from "node:child_process";
import {existsSync,writeFileSync,readFileSync} from "node:fs";
const args=process.argv.slice(2), file=process.env.FAKE_STATE;
const g=(...a)=>execFileSync("git",a,{encoding:"utf8"}).trim();
if(args[0]==="auth") console.log("ok");
else if(args[1]==="create") { const head=g("rev-parse","HEAD"); const refs=g("ls-remote","origin","refs/heads/agent/local/*"); const sha=refs.split(/\\s+/)[0]; writeFileSync(file,sha); console.log("local-pr"); }
else if(args[1]==="checks") console.log(args.includes("--json") ? JSON.stringify([{name:"validate",bucket:"pass"}]) : "pass");
else if(args[1]==="view") { const sha=readFileSync(file,"utf8"); console.log(JSON.stringify({headRefOid:sha,baseRefName:"main",mergeable:"MERGEABLE",state:existsSync(file+".merged")?"MERGED":"OPEN",mergeCommit:{oid:sha}})); }
else if(args[1]==="merge") { const sha=readFileSync(file,"utf8"); g("--git-dir",process.env.FAKE_REMOTE,"update-ref","refs/heads/main",sha); writeFileSync(file+".merged","yes"); console.log("merged"); }
else if(args[0]==="api") console.log(JSON.stringify({commit:readFileSync(file,"utf8"),status:"built"}));
else process.exit(1);
`);
    const config = {gh:process.execPath,ghArgs:[fake],agents:{sim:{command:process.execPath,args:["-e","require('fs').appendFileSync('app.txt',' change'); console.log('Terminé')"]}},checks:[[process.execPath,"-e","process.exit(0)"]]};
    await writeFile(path.join(local,"config.json"),JSON.stringify(config));
    const probe = createServer();
    await new Promise(resolve=>probe.listen(0,"127.0.0.1",resolve));
    const port = probe.address().port; await new Promise(resolve=>probe.close(resolve));
    server = spawn(process.execPath,[path.join(repo,".github","orchestrator","server.mjs")],{
      cwd:repo,env:{...process.env,ENAC_PORT:String(port),FAKE_STATE:path.join(dir,"fake-state"),FAKE_REMOTE:remote},stdio:"ignore"});
    const url = `http://127.0.0.1:${port}`;
    async function until(fn) {
      for(let i=0;i<200;i++){try{const result=await fn();if(result)return result;}catch{} await sleep(100);}
      throw new Error("Délai dépassé");
    }
    const session = await until(async()=> (await fetch(url+"/api/session")).json());
    const post = async(route,body) => {
      const res=await fetch(url+route,{method:"POST",headers:{"Content-Type":"application/json","x-enac-token":session.token},body:JSON.stringify(body)});
      assert.equal(res.ok,true,await res.text().then(()=> ""));
    };
    const find = async status => (await (await fetch(url+"/api/session")).json()).tasks.find(t=>t.status===status);
    await post("/api/tasks",{title:"Essai",description:"Modifier",agent:"sim"});
    let task=await until(()=>find("review"));
    await post("/api/review",{id:task.id,head:task.head,verdict:"fix",comment:"Préciser"});
    task=await until(async()=>{const t=await find("review");return t?.round===2?t:null;});
    await post("/api/review",{id:task.id,head:task.head,verdict:"approved"});
    const done=await until(()=>find("done"));
    assert.ok(done.merge);
    assert.equal(await git(dir,"--git-dir",remote,"rev-parse","main"),done.merge);
    await post("/api/tasks",{title:"Tâche manuelle",description:"Modifier",agent:"manual"});
    const manual=await until(()=>find("manual"));
    await post("/api/start-agent",{id:manual.id,agent:"sim"});
    const started=await until(async()=>{const t=await find("review");return t?.id===manual.id?t:null;});
    assert.equal(started.agent,"sim");
    await post("/api/tasks",{title:"Tâche automatique",description:"Modifier",agent:"auto"});
    const automatic=await until(async()=> (await (await fetch(url+"/api/session")).json()).tasks.find(t=>t.title==="Tâche automatique" && t.status==="review"));
    assert.equal(automatic.agent,"sim");
    assert.ok(automatic.routingReason);
    server.kill(); await new Promise(resolve=>server.once("exit",resolve));
    server = spawn(process.execPath,[path.join(repo,".github","orchestrator","server.mjs")],{
      cwd:repo,env:{...process.env,ENAC_PORT:String(port),FAKE_STATE:path.join(dir,"fake-state"),FAKE_REMOTE:remote},stdio:"ignore"});
    const restored = await until(()=>find("done"));
    assert.equal(restored.merge,done.merge);
    assert.equal(restored.verdict,"approved");
  } finally {
    if(server){server.kill(); await new Promise(resolve=>server.once("exit",resolve));}
    await rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:200});
  }
});

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const repo=fs.existsSync(path.join(__dirname,'.push-staging','.git')) ? path.join(__dirname,'.push-staging') : __dirname;
const worktrees=['.push-staging','baseline-current','baseline-preview','guided-review-tour','local-orchestrator','mobile-chemistry-nav','published-v112-status'];
const git=(...args)=>execFileSync('git',['-C',repo,...args],{encoding:'utf8',maxBuffer:20*1024*1024});
const refs=git('for-each-ref','--format=%(refname)','refs/heads','refs/remotes','refs/tags').trim().split(/\r?\n/).filter(Boolean);
const read=(dir,f)=>fs.readFileSync(path.resolve(__dirname,dir,f),'utf8');
function inspect(readFile) {
 const ctx={};ctx.window=ctx;vm.createContext(ctx);
 const html=readFile('index.html');
 for(const m of html.matchAll(/<script\s+src=["']([^"']+)["']/g)){
  if(!/^(data-|program-epls)/.test(m[1]))continue;
  vm.runInContext(readFile(m[1]),ctx,{filename:m[1]});
 }
 const questions=new Map(),cards=new Map();
 for(const [subject,data] of Object.entries({...ctx.SCIENCE_DATA,...ctx.ENGLISH_DATA})){
  for(const ch of data.chapters||[]){
   for(const q of ch.questions||[]) questions.set([subject,ch.id,q.id].join('/'),q);
   for(const c of [...(ch.courseQuestions||ch.flashcards||[]),...(ctx.ENAC_EXTRA_REVIEW_CARDS?.[subject]?.[ch.id]||[])])
    cards.set([subject,ch.id,c.id].join('/'),c);
  }
 }
 for(const s of ctx.ENAC_SYLLABUS?.subjects||[])for(const sec of s.sections)for(const c of sec.reviewCards||[])
  cards.set([s.key,sec.id,c.id].join('/'),c);
 for(const s of ctx.ENAC_SYLLABUS?.subjects||[])for(const sec of s.sections)for(const c of ctx.ENAC_EXTRA_GAP_CARDS?.[sec.id]||[])
  cards.set([s.key,sec.id,'extra_'+c.id].join('/'),c);
 return {questions,cards};
}
const base=inspect(f=>read('.',f));
const results=[];
function add(name,reader,revision){
 try{
  const v=inspect(reader);
  results.push({name,revision,questions:v.questions.size,cards:v.cards.size,
   missingQuestions:[...v.questions.keys()].filter(k=>!base.questions.has(k)),
   missingCards:[...v.cards.keys()].filter(k=>!base.cards.has(k)),
   changedCards:[...v.cards].filter(([k,c])=>base.cards.has(k)&&(base.cards.get(k).front!==c.front||base.cards.get(k).back!==c.back)).map(([k])=>k)});
 }catch(e){results.push({name,error:e.message.slice(0,200)});}
}
add('.',f=>read('.',f),'travail local');
for(const d of worktrees)if(fs.existsSync(path.join(__dirname,d,'index.html')))add(d,f=>read(d,f),git('-C',path.join(__dirname,d),'rev-parse','--short','HEAD').trim());
const registered=git('worktree','list','--porcelain').split(/\r?\n/).filter(s=>s.startsWith('worktree ')).map(s=>s.slice(9));
for(const d of registered){
 if(worktrees.some(w=>path.resolve(__dirname,w).toLowerCase()===path.resolve(d).toLowerCase())||!fs.existsSync(path.join(d,'index.html')))continue;
 add(d,f=>read(d,f),git('-C',d,'rev-parse','--short','HEAD').trim());
}
for(const ref of refs){
 const sha=git('rev-parse','--short',ref).trim();
 add(ref,f=>git('show',ref+':'+f),sha);
}
const output={baseline:'',versions:results};
fs.writeFileSync(path.join(__dirname,'INVENTAIRE_VERSIONS.json'),JSON.stringify(output,null,2)+'\n');
for(const r of results)console.log(r.name,r.revision||'',r.error?'ERREUR '+r.error:('Q '+r.questions+' cartes '+r.cards+' manquants '+r.missingQuestions.length+'/'+r.missingCards.length));

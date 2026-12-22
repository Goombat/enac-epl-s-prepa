import { createServer } from "node:http";
import { readFile, realpath, stat } from "node:fs/promises";
import { once } from "node:events";
import path from "node:path";

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webmanifest", "application/manifest+json"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"]
]);

const demoProfile = {
  enac_settings: JSON.stringify({ name: "Élève démo", examDate: "", dailyMinutes: 30, theme: "dark" }),
  enac_progress: "{}",
  enac_exams: "[]",
  enac_streak: "{}",
  enac_flashcards: "{}",
  enac_activity: "[]",
  enac_general_reviews: "[]"
};
const previewCsp = "default-src 'self' data: blob:; img-src 'self' data: blob:; media-src 'self' data: blob:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'";

function previewBootstrap(side, parentOrigin) {
  const serializedSide = JSON.stringify(side);
  const serializedOrigin = JSON.stringify(parentOrigin);
  const serializedProfile = JSON.stringify(demoProfile);
  return `(function(){
const side=${serializedSide};
const parentOrigin=${serializedOrigin};
const profile=${serializedProfile};
const params=new URLSearchParams(location.search);
const runId=params.get("reviewRun");
if(params.get("reviewReset")==="1"){
  try{
    localStorage.clear();
    for(const [key,value] of Object.entries(profile)) localStorage.setItem(key,value);
  }catch{}
}
const send=data=>parent.postMessage({side,runId,...data},parentOrigin);
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const normalize=value=>String(value||"").replace(/\\\\s+/g," ").trim();
const findTarget=action=>{
  let elements=[...document.querySelectorAll(action.selector)];
  if(action.text) elements=elements.filter(element=>normalize(element.innerText||element.textContent).includes(action.text));
  return action.first?elements[0]||null:elements[0]||null;
};
const visible=element=>element&&element.getClientRects().length>0&&getComputedStyle(element).visibility!=="hidden";
const waitFor=async callback=>{
  const deadline=Date.now()+10000;
  while(Date.now()<deadline){
    const value=callback();
    if(value) return value;
    await delay(100);
  }
  throw new Error("Le point de contrôle n’a pas été atteint dans l’aperçu.");
};
const runAction=async action=>{
  if(window.innerWidth<=768&&action.selector.startsWith("#sidebarNav")){
    const sidebar=document.querySelector("#sidebar");
    if(sidebar&&!sidebar.classList.contains("open")){
      const toggle=document.querySelector("#mobileToggle");
      if(!toggle) throw new Error("Le menu mobile est introuvable.");
      toggle.click();
      await waitFor(()=>sidebar.classList.contains("open"));
    }
  }
  const target=await waitFor(()=>findTarget(action));
  if(action.expectedMissing){
    if(target) throw new Error("Un élément attendu absent est présent dans l’aperçu.");
    return;
  }
  if(!visible(target)) throw new Error("L’élément du parcours n’est pas visible dans l’aperçu.");
  target.click();
  await delay(220);
};
const disableSensitiveControls=()=>{
  for(const input of document.querySelectorAll('input[type="file"]')){
    input.disabled=true;
    input.title="Import désactivé dans l’aperçu isolé.";
  }
  for(const button of document.querySelectorAll("button[onclick]")){
    if(/loginCloud|syncFromCloud|importProgress/i.test(button.getAttribute("onclick")||"")){
      button.disabled=true;
      button.title="Action distante désactivée dans l’aperçu isolé.";
    }
  }
};
new MutationObserver(disableSensitiveControls).observe(document.documentElement,{childList:true,subtree:true});
window.open=()=>null;
document.addEventListener("click",event=>{
  const link=event.target.closest("a[href]");
  if(link&&new URL(link.href,location.href).origin!==location.origin){
    event.preventDefault();
    event.stopImmediatePropagation();
  }
},true);
document.addEventListener("click",()=>{if(!window.__reviewReplaying) send({type:"review-preview-dirty"});},true);
document.addEventListener("input",()=>{if(!window.__reviewReplaying) send({type:"review-preview-dirty"});},true);
window.addEventListener("message",async event=>{
  if(event.origin!==parentOrigin||event.source!==parent||event.data?.type!=="review-preview-replay"||event.data.runId!==runId) return;
  window.__reviewReplaying=true;
  try{
    await waitFor(()=>{
      const dashboard=document.querySelector("#page-dashboard");
      const loading=document.querySelector("#loadingScreen");
      return dashboard&&dashboard.textContent.trim()
        &&(!loading||getComputedStyle(loading).display==="none");
    });
    for(const action of event.data.actions||[]) await runAction(action);
    const check=event.data.check;
    if(check?.selector){
      const element=await waitFor(()=>document.querySelector(check.selector));
      if(!visible(element)) throw new Error("Le point de contrôle n’est pas visible.");
      if(check.text&&!normalize(element.innerText||element.textContent).includes(check.text)){
        throw new Error("Le contenu du point de contrôle ne correspond pas.");
      }
    }
    const absenceCheck=event.data.absenceCheck;
    if(absenceCheck?.selector){
      let elements=[...document.querySelectorAll(absenceCheck.selector)];
      if(absenceCheck.text) elements=elements.filter(element=>normalize(element.innerText||element.textContent).includes(absenceCheck.text));
      if(elements.length) throw new Error("Un élément attendu absent est présent dans l’aperçu.");
    }
    send({type:"review-preview-result",status:"passed",detail:"État restauré au point de contrôle."});
  }catch(error){
    send({type:"review-preview-result",status:"failed",detail:error.message});
  }finally{
    window.__reviewReplaying=false;
  }
});
window.addEventListener("load",()=>setTimeout(()=>{
  const bodyBackground=getComputedStyle(document.body).backgroundColor;
  const rootBackground=getComputedStyle(document.documentElement).backgroundColor;
  send({type:"review-preview-ready",background:bodyBackground==="rgba(0, 0, 0, 0)"?rootBackground:bodyBackground});
},250),{once:true});
})();`;
}

function injectPreviewDocument(source, side, parentOrigin) {
  const injection = `<meta http-equiv="Content-Security-Policy" content="${previewCsp}"><script>${previewBootstrap(side, parentOrigin)}</script>`;
  return source.replace(/<head\b[^>]*>/i, match => `${match}${injection}`);
}

async function serveFile(request, response, root, options) {
  if (!["GET", "HEAD"].includes(request.method || "GET")) {
    response.writeHead(405);
    response.end("Method not allowed");
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url || "/", "http://127.0.0.1").pathname);
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }
  const relativePath = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  if (relativePath.split(/[\\/]/).some(part => part.startsWith("."))) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  const filePath = path.resolve(root, relativePath);
  if (filePath !== root && !filePath.startsWith(root + path.sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }
  try {
    const resolvedFilePath = await realpath(filePath);
    const pathFromRoot = path.relative(root, resolvedFilePath);
    if (pathFromRoot === ".." || pathFromRoot.startsWith(`..${path.sep}`) || path.isAbsolute(pathFromRoot)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    const fileStat = await stat(filePath);
    if (!fileStat.isFile()) throw new Error("Not a file");
    let data = await readFile(filePath);
    if (options.preview && path.extname(filePath).toLowerCase() === ".html") {
      data = Buffer.from(injectPreviewDocument(data.toString("utf8"), options.side, options.parentOrigin));
    }
    response.writeHead(200, {
      "Cache-Control": options.preview ? "no-store" : "no-cache",
      "Content-Length": data.length,
      "Content-Type": contentTypes.get(path.extname(filePath).toLowerCase()) || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      ...(options.preview ? { "Content-Security-Policy": previewCsp } : {})
    });
    response.end(request.method === "HEAD" ? undefined : data);
  } catch {
    response.writeHead(404);
    response.end("Not found");
  }
}

export async function startStaticServer(root, options = {}) {
  const resolvedRoot = await realpath(path.resolve(root));
  const server = createServer((request, response) => {
    serveFile(request, response, resolvedRoot, options).catch(() => {
      if (!response.headersSent) response.writeHead(500);
      response.end("Unable to serve this local review file.");
    });
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Could not determine local review server address.");
  return {
    server,
    url: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    })
  };
}

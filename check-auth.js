// Test local des échanges OAuth et des cookies de secours, sans compte réel.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const app = fs.readFileSync(require('node:path').join(__dirname, 'app.js'), 'utf8');
const take = (a,b) => app.slice(app.indexOf(a), app.indexOf(b, app.indexOf(a)));
const storage = () => {
  const m = new Map();
  return {getItem:k=>m.get(k)||null, setItem:(k,v)=>m.set(k,v), removeItem:k=>m.delete(k)};
};
const localStorage = storage(), sessionStorage = storage(), requests = [], redirects = [];
const location = {origin:'https://example.test', pathname:'/app/', href:'https://example.test/app/', assign:u=>redirects.push(u)};
let response = {ok:true, status:200, headers:{get:()=>null}, json:async()=>({$id:'user1'})};
const ctx = {URL, Uint8Array, crypto:require('node:crypto').webcrypto, localStorage, sessionStorage, location,
  history:{replaceState:(_a,_b,url)=>{location.href = new URL(url, location.origin).href;}},
  APPWRITE:{projectId:'project'}, REVIEW_MODE:false, appwriteUrl:p=>'https://api.test/v1'+p,
  appwriteHeaders:()=>({'X-Appwrite-Project':'project'}), appwriteReady:()=>true,
  fetch:async (url,options)=>{requests.push({url,options});return response;},
  updateCloudBadge:()=>{}, cloudSessionReady:false};
vm.createContext(ctx);
vm.runInContext(take('  const fallbackKey =','  async function getCloudUser()') +
  take('  function loginCloud(', '  async function saveCloudDocument('),ctx);
(async()=>{
  ctx.loginCloud('google');
  const redirect = new URL(redirects[0]);
  assert.equal(redirect.pathname,'/v1/account/tokens/oauth2/google');
  const state = redirect.searchParams.get('state');
  assert.ok(state);
  location.href = location.origin + location.pathname + '?userId=t&secret=s&state='+state;
  response.headers.get = ()=>'fallback';
  assert.equal(await ctx.completeOAuth(),'');
  assert.equal(requests[0].url,'https://api.test/v1/account/sessions/token');
  assert.deepEqual(JSON.parse(requests[0].options.body),{userId:'t',secret:'s'});
  assert.equal(localStorage.getItem('enac_appwrite_session_project'),'fallback');
  assert.equal(location.href,'https://example.test/app/');
  await ctx.appwriteRequest('/account');
  assert.equal(requests[1].options.headers['X-Fallback-Cookies'],'fallback');
  location.href = location.origin + location.pathname + '?tokenId=t&secret=s&state=wrong';
  assert.ok(await ctx.completeOAuth());
  assert.equal(requests.length,2);
  ctx.cloudSessionReady = true;
  ctx.loginCloud('github');
  const linkRedirect = new URL(redirects[1]);
  assert.equal(linkRedirect.pathname,'/v1/account/sessions/oauth2/github');
  assert.equal(linkRedirect.searchParams.get('project'),'project');
  const success = new URL(linkRedirect.searchParams.get('success'));
  assert.equal(success.searchParams.get('oauth'),'linked');
  assert.equal(success.searchParams.get('provider'),'github');
  const linkState = success.searchParams.get('state');
  assert.ok(linkState);
  location.href = success.toString();
  assert.equal(await ctx.completeOAuth(),'linked:github');
  assert.equal(location.href,'https://example.test/app/');
  location.href = location.origin + location.pathname + '?oauth=linked&provider=google&state=wrong';
  assert.ok(await ctx.completeOAuth());
  console.log('Retour OAuth, état et session de secours vérifiés.');
})().catch(e=>{console.error(e);process.exitCode=1;});

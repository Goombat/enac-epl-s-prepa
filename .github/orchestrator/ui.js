const $ = id => document.getElementById(id);
let session, selected, reportIndex = 0, conversationTask, linkedMessages = [];
const labels = { queued:"À faire", preparing:"Préparation", running:"En cours", checking:"Contrôles",
  manual:"Handoff manuel", review:"À vérifier", correction:"À corriger", blocked:"Bloquée", publishing:"Publication", done:"Terminée" };
function element(tag, text) { const el = document.createElement(tag); el.textContent = text; return el; }
function button(text, fn) { const el = element("button", text); el.onclick = () => Promise.resolve(fn()).catch(showError); return el; }
function showError(error) { $("message").textContent = error.message; }
async function post(route, data) {
  const res = await fetch(route, { method:"POST", headers:{"Content-Type":"application/json","x-enac-token":session.token}, body:JSON.stringify(data) });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error);
  $("message").textContent = "";
  await refresh();
}
let previous;
async function refresh() {
  session = await (await fetch("/api/session")).json();
  const currentAgent = $("agents").value;
  $("agents").replaceChildren(new Option("Automatique (recommandé)", "auto"), new Option("Manuel", "manual"), ...(session.agents || []).map(a => new Option(a,a)));
  if ([...$("agents").options].some(o => o.value === currentAgent)) $("agents").value = currentAgent;
  else if (session.agents?.length) $("agents").value = session.agents[0];
  if (conversationTask) { renderConversation(); void refreshLinkedMessages(); }
  const signature = JSON.stringify(session.tasks);
  if (signature === previous) return;
  previous = signature;
  $("reviews").replaceChildren(); $("tasks").replaceChildren();
  for (const task of session.tasks) {
    if (task.status === "blocked" && previousReviews && !previousReviews.has("blocked:" + task.id + task.updated)
      && "Notification" in window && Notification.permission === "granted") {
      new Notification("Tâche ENAC bloquée", {body:task.title});
    }
    const row = element("article", `${task.title} · ${labels[task.status] || task.status}`);
    if (task.routingReason) row.append(element("p", `${task.agent}${task.model ? " · " + task.model : ""} · ${task.routingReason}`));
    row.append(button("Voir les échanges", () => openConversation(task.id)));
    if (task.error) row.append(element("p",task.error));
    if (task.status === "review") {
      row.append(button("Ouvrir la revue", () => openReview(task)));
      $("reviews").append(row);
      if (previousReviews && !previousReviews.has(task.id + task.head) && "Notification" in window && Notification.permission === "granted") {
        const notice = new Notification("Revue ENAC demandée", {body:task.title});
        notice.onclick = () => { window.focus(); openReview(task).catch(showError); };
      }
    } else {
      if (task.status === "manual") {
        if (session.agents?.length) {
          const choice = document.createElement("select");
          choice.setAttribute("aria-label", "Agent à lancer");
          choice.add(new Option("Automatique", "auto"));
          for (const agent of session.agents) choice.add(new Option(agent,agent));
          row.append(choice, button("Lancer avec cet agent", () => post("/api/start-agent",{id:task.id,agent:choice.value})));
        }
        row.append(element("p", `Worktree : ${task.worktree || ".enac-local/worktrees/" + task.id}`),
          element("p", `Brief : ${task.brief}`),
          button("Travail terminé", () => post("/api/finish",{id:task.id})));
      }
      if (task.status === "blocked") row.append(button("Reprendre", () => post("/api/retry",{id:task.id})));
      $("tasks").append(row);
    }
  }
  previousReviews = new Set(session.tasks.flatMap(t => t.status === "review" ? [t.id + t.head] :
    t.status === "blocked" ? ["blocked:" + t.id + t.updated] : []));
  if (!$("reviews").children.length) $("reviews").append(element("p","Aucune revue en attente."));
  $("events").textContent = session.events.map(e => `${e.at} · ${e.task} · ${e.message}`).join("\n");
}
let previousReviews;
async function openReview(task) {
  selected = task; reportIndex = 0;
  $("detail").hidden = false; $("detailTitle").textContent = task.title;
  $("feedback").value = "";
  $("report").textContent = [task.summary, ...task.checks.map(c => `${c.command.join(" ")} · OK\n${c.output}`)].join("\n\n");
  $("comparison").replaceChildren();
  if (task.report) {
    const response = await fetch(`/reports/${task.id}/report.json`);
    if (!response.ok) throw new Error("Rapport indisponible.");
    const data = await response.json();
    const items = data.flows.flatMap(f => f.steps.flatMap(s => Object.entries(s.viewports || {})
      .filter(([,v]) => v.screenshots && v.stateComparison?.verified)
      .map(([vp,v]) => ({title:`${f.title} · ${s.title} · ${vp}`, images:v.screenshots}))));
    if (!items.length) $("comparison").append(element("p","Aucune différence visuelle vérifiée. Consulte le rapport de tests."));
    const render = () => {
      if (!items.length) return;
      $("comparison").replaceChildren(element("h3",items[reportIndex].title));
      const pair = element("div",""); pair.className = "pair";
      for (const [key,label] of [["baseline","Avant"],["candidate","Après"]]) {
        const figure = element("div",label), img = document.createElement("img");
        img.src = `/reports/${task.id}/${items[reportIndex].images[key]}`; img.alt = label;
        img.onclick = () => window.open(img.src,"_blank","noopener");
        figure.append(img); pair.append(figure);
      }
      $("comparison").append(pair,button("Précédent",() => { reportIndex = Math.max(0,reportIndex-1); render(); }),
        button("Suivant",() => { reportIndex = Math.min(items.length-1,reportIndex+1); render(); }));
    };
    render();
  }
  $("detail").scrollIntoView();
}
$("create").onsubmit = async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target)); data.visual = !!data.visual;
  try { await post("/api/tasks",data); e.target.reset(); } catch(error) { showError(error); }
};
for (const [id,verdict] of [["approve","approved"],["fix","fix"]]) $(id).onclick = async () => {
  try {
    await post("/api/review",{id:selected.id,head:selected.head,verdict,comment:$("feedback").value});
    $("detail").hidden = true;
  } catch(error) { showError(error); }
};
if ("Notification" in window) {
  const notify = button("Activer les notifications",async () => { await Notification.requestPermission(); notify.remove(); });
  document.querySelector("header").append(notify);
}
refresh().catch(showError);
setInterval(() => refresh().catch(showError),3000);


async function refreshProviders() {
  const list = $("providerList"), trigger = $("refreshAgents");
  trigger.disabled = true;
  list.replaceChildren(element("p","Vérification en cours…"));
  try {
    const response = await fetch("/api/agents");
    if (!response.ok) throw new Error("Vérification indisponible.");
    const providers = await response.json();
    list.replaceChildren();
    for (const p of providers) {
      const row = element("article", p.name);
      row.append(element("p", !p.installed ? "Non détecté sur ce PC" : p.runnable ?
        `Installé · ${p.version} · Connexion : ${p.auth}` : `Détecté · ${p.error || "exécution impossible"}`));
      if (p.configured || p.runnable) {
        row.append(button(p.configured ? "Désactiver" : "Activer", async () => {
          await post("/api/agents",{name:p.name,enabled:!p.configured});
          await refreshProviders();
        }));
      }
      list.append(row);
    }
  } catch(error) { list.replaceChildren(element("p",error.message)); }
  finally { trigger.disabled = false; }
}
$("refreshAgents").onclick = refreshProviders;
$("providerPanel").addEventListener("toggle", () => {
  if ($("providerPanel").open) refreshProviders();
});

function openConversation(id) {
  conversationTask = id; linkedMessages = []; void refreshLinkedMessages();
  $("conversation").hidden = false;
  renderConversation();
  $("conversation").scrollIntoView({behavior:"smooth"});
}
function renderConversation() {
  const task = session.tasks.find(t => t.id === conversationTask);
  if (!task) return;
  $("conversationTitle").textContent = "Échanges · " + task.title;
  $("conversationInfo").textContent = [labels[task.status], task.agent, task.model || "modèle par défaut",
    task.conversationId ? "Session " + task.conversationId : ""].filter(Boolean).join(" · ");
  const list = $("conversationMessages");
  const messages = linkedMessages.length ? [{role:"Toi",text:task.description}, ...linkedMessages, ...(task.messages || []).filter(m => m.role === "Retour")] : task.messages?.length ? task.messages : [
    {role:"Toi",text:task.description}, ...(task.summary ? [{role:task.agent,text:task.summary}] : [])
  ];
  const signature = JSON.stringify(messages);
  if (list.dataset.signature === signature) return;
  list.dataset.signature = signature;
  list.replaceChildren(...messages.map(m => {
    const card = element("article", "");
    card.append(element("strong", m.role + (m.at ? " · " + new Date(m.at).toLocaleTimeString("fr-FR") : "")),
      element("pre", m.text));
    return card;
  }));
}
$("closeConversation").onclick = () => { conversationTask = null; $("conversation").hidden = true; };

async function refreshLinkedMessages() {
  const id = conversationTask;
  const task = session?.tasks.find(t => t.id === id);
  if (!task?.conversationId || task.agent !== "Codex") return;
  try {
    const response = await fetch("/api/conversation/" + id);
    if (!response.ok) return;
    const messages = await response.json();
    if (conversationTask !== id) return;
    linkedMessages = messages;
    renderConversation();
  } catch { /* La vue locale reste disponible */ }
}

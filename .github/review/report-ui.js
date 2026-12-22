const reportError = document.querySelector("#reportError");
const reviewShell = document.querySelector("#reviewShell");
const emptyState = document.querySelector("#emptyState");
const finishScreen = document.querySelector("#finishScreen");
const saveStatus = document.querySelector("#saveStatus");
const overallVerdict = document.querySelector("#overallVerdict");
const reviewKeyPrefix = "enac-visual-review:";
const choiceLabels = {
  accepted: "Changement accepté",
  published: "Je préfère la référence",
  candidate: "Je préfère le candidat",
  "needs-fix": "À corriger",
  "comment-only": "Commenter seulement",
  undecided: "Indécis"
};
let report;
let reviewItems = [];
let reviews = {};
let itemIndex = 0;
let activeZoomTrigger = null;
let activePreview = null;
let zoomFitScale = 1;
let zoomScale = 1;
let differencesVisible = false;
let viewMode = "screenshots";
const previewStatuses = {};
const previewTimers = {};
const previewBackgrounds = {};

const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const escapeMarkdown = value => String(value ?? "")
  .replace(/\\/g, "\\\\")
  .replace(/\|/g, "\\|")
  .replace(/\r?\n/g, "<br>");

function readSavedReviews() {
  const saved = localStorage.getItem(reviewKeyPrefix + report.id);
  if (!saved) return {};
  const parsed = JSON.parse(saved);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error("Le brouillon de revue enregistré est illisible.");
  }
  return parsed;
}

function gatherReviewItems() {
  return report.flows.flatMap(flow => flow.steps.flatMap(step =>
    Object.entries(step.viewports || {}).flatMap(([viewportId, result]) => {
      const changes = result.componentChanges;
      const screenshots = result.screenshots;
      const verified = result.stateComparison
        ? result.stateComparison.verified
        : result.baseline?.status === "passed" && result.candidate?.status === "passed";
      if (!verified) return [];
      const hasComponentChanges = changes && (changes.added.length || changes.removed.length || changes.modified?.length);
      const hasPixelChanges = (result.pixelDifference?.changedPixels || 0) > 0;
      if (!result.stateChange && !hasComponentChanges && !hasPixelChanges) return [];
      if (!screenshots?.baseline || !screenshots?.candidate) return [];
      return [{
        id: `${flow.id}-${step.id}-${viewportId}`,
        flow,
        step,
        viewportId,
        result
      }];
    })
  ));
}

function reviewFor(item) {
  return reviews[item.id] || { choice: "", notes: "" };
}

function stateLabel(state) {
  return {
    passed: "réussi",
    "expected-absent": "absent comme prévu",
    failed: "échec",
    "not-run": "non exécuté",
    unverified: "non vérifié"
  }[state] || state || "inconnu";
}

function stateMarkup(side, result) {
  const label = side === "baseline" ? "Référence" : "Candidat";
  const detail = result[side].status === "failed" && result[side].detail
    ? ` — ${escapeHTML(result[side].detail)}`
    : "";
  return `<span class="state ${escapeHTML(result[side].status)}"><strong>${label} :</strong> ${escapeHTML(stateLabel(result[side].status))}${detail}</span>`;
}

function viewportLabel(viewportId) {
  return report.viewports?.[viewportId]?.label || (viewportId === "mobile" ? "Mobile" : "Ordinateur");
}

function componentLines(components) {
  return components.map(component => {
    const count = component.count > 1 ? ` × ${component.count}` : "";
    return `${escapeHTML(component.label)}${count}`;
  });
}

function renderComponentSummary(item) {
  const { added, removed, modified = [] } = item.result.componentChanges;
  const parts = [];
  if (item.result.stateChange) {
    const category = item.result.stateChange.kind === "addition" ? "Ajout vérifié" : "Suppression vérifiée";
    parts.push(`<span><strong>${category} :</strong> ${escapeHTML(item.result.stateChange.label)}</span>`);
  }
  if (added.length) parts.push(`<span><strong>Ajoutés :</strong> ${componentLines(added).join(", ")}</span>`);
  if (removed.length) parts.push(`<span><strong class="removed-text">Retirés :</strong> ${componentLines(removed).join(", ")}</span>`);
  if (modified.length) {
    parts.push(`<span><strong class="modified-text">Modifiés :</strong> ${modified.map(component => `${escapeHTML(component.label)}${component.afterExample ? ` (${escapeHTML(component.beforeExample)} → ${escapeHTML(component.afterExample)})` : ""}`).join(", ")}</span>`);
  }
  const pixelDifference = item.result.pixelDifference;
  if (pixelDifference?.changedPixels) {
    const pixelCount = new Intl.NumberFormat("fr-FR").format(pixelDifference.changedPixels);
    const percentage = pixelDifference.percentage.toLocaleString("fr-FR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4
    });
    parts.push(`<span class="pixel-summary">Différences visuelles : ${pixelCount} pixels (${percentage} %)</span>`);
  }
  if (!item.result.screenshots.baselineHighlight
    && !item.result.screenshots.candidateHighlight
    && !item.result.screenshots.baselinePixelDiff) {
    if (!item.result.stateChange) parts.push("Changement hors zone visible de la capture");
  }
  const componentSummary = document.querySelector("#componentSummary");
  const componentDetails = document.querySelector("#componentDetails");
  componentDetails.hidden = parts.length === 0;
  document.querySelector("#componentSummaryLabel").textContent =
    `Détails du changement${parts.length ? ` · ${parts.length}` : ""}`;
  componentSummary.innerHTML = parts.length
    ? `Changements détectés : ${parts.join(" · ")}`
    : "Changement de composant détecté.";
}

function itemKind(item) {
  return item.result.stateChange?.kind || "same-state";
}

function renderTimeline() {
  const timeline = document.querySelector("#journeyTimeline");
  timeline.replaceChildren();
  for (const [index, item] of reviewItems.entries()) {
    const step = document.createElement("li");
    const button = document.createElement("button");
    button.className = "journey-stop";
    button.type = "button";
    button.dataset.timelineIndex = String(index);
    button.dataset.kind = itemKind(item);
    button.setAttribute("aria-current", index === itemIndex ? "step" : "false");
    const category = itemKind(item) === "addition" ? "Ajout"
      : itemKind(item) === "deletion" ? "Retrait"
        : "État comparable";
    button.innerHTML = `<span>${escapeHTML(item.step.title)}<small>${escapeHTML(item.flow.title)} · ${category} · ${escapeHTML(viewportLabel(item.viewportId))}</small></span>`;
    step.append(button);
    timeline.append(step);
  }
}

function renderItem() {
  const item = reviewItems[itemIndex];
  const viewport = report.viewports?.[item.viewportId] || {};
  const saved = reviewFor(item);
  const { result } = item;
  const { screenshots } = result;

  const reviewMeta = document.querySelector("#reviewMeta");
  reviewMeta.textContent =
    `${item.flow.title} · ${viewportLabel(item.viewportId)}${viewport.width ? ` ${viewport.width} × ${viewport.height}` : ""}`;
  reviewMeta.hidden = !reviewMeta.textContent;
  document.querySelector("#reviewTitle").textContent = item.step.title;
  const reviewDescription = document.querySelector("#reviewDescription");
  reviewDescription.textContent = item.step.description || "";
  reviewDescription.hidden = !reviewDescription.textContent;
  document.querySelector("#reviewCounter").textContent = `${itemIndex + 1} / ${reviewItems.length}`;
  document.querySelector("#baselineStatus").innerHTML = stateMarkup("baseline", result);
  document.querySelector("#candidateStatus").innerHTML = stateMarkup("candidate", result);
  const stateMatchStatus = document.querySelector("#stateMatchStatus");
  const isVerified = result.stateComparison?.verified !== false;
  stateMatchStatus.className = `state ${isVerified ? "passed" : "unverified"}`;
  stateMatchStatus.textContent = result.stateComparison?.detail || "État vérifié dans les deux versions.";
  const stateSummary = document.querySelector("#stateSummary");
  stateSummary.textContent = isVerified ? "État vérifié · détails" : "État non vérifié · détails";
  stateSummary.className = isVerified ? "passed" : "unverified";
  document.querySelector("#automationDetails").open = false;
  document.querySelector("#componentDetails").open = false;
  document.querySelector("#baselineFigure figcaption > span:first-child").textContent =
    `${report.versions?.baseline?.label || "Référence"} · avant`;
  document.querySelector("#candidateFigure figcaption > span:first-child").textContent =
    `${report.versions?.candidate?.label || "Candidat"} · après`;
  document.querySelector("#baselineImage").src = screenshots.baseline;
  document.querySelector("#baselineImage").alt = `Capture de référence — ${item.step.title}, ${viewportLabel(item.viewportId)}`;
  document.querySelector("#candidateImage").src = screenshots.candidate;
  document.querySelector("#candidateImage").alt = `Capture candidate — ${item.step.title}, ${viewportLabel(item.viewportId)}`;
  document.querySelector("#baselineZoomTrigger").setAttribute(
    "aria-label",
    `Agrandir la capture de référence — ${item.step.title}, ${viewportLabel(item.viewportId)}`
  );
  document.querySelector("#candidateZoomTrigger").setAttribute(
    "aria-label",
    `Agrandir la capture candidate — ${item.step.title}, ${viewportLabel(item.viewportId)}`
  );

  const baselineHighlight = document.querySelector("#baselineHighlight");
  const candidateHighlight = document.querySelector("#candidateHighlight");
  const baselinePixelDiff = document.querySelector("#baselinePixelDiff");
  const candidatePixelDiff = document.querySelector("#candidatePixelDiff");
  const baselineFigure = document.querySelector("#baselineFigure");
  const candidateFigure = document.querySelector("#candidateFigure");
  baselineHighlight.hidden = !screenshots.baselineHighlight;
  candidateHighlight.hidden = !screenshots.candidateHighlight;
  baselinePixelDiff.hidden = !screenshots.baselinePixelDiff;
  candidatePixelDiff.hidden = !screenshots.candidatePixelDiff;
  baselineFigure.querySelector(".hover-hint").hidden = false;
  candidateFigure.querySelector(".hover-hint").hidden = false;
  const { added, removed, modified = [] } = result.componentChanges;
  baselineFigure.querySelector(".removed-legend").hidden = !removed.length;
  candidateFigure.querySelector(".added-legend").hidden = !added.length;
  baselineFigure.querySelector(".modified-legend").hidden = !modified.length;
  candidateFigure.querySelector(".modified-legend").hidden = !modified.length;
  baselineFigure.querySelector(".pixel-legend").hidden = !screenshots.baselinePixelDiff;
  candidateFigure.querySelector(".pixel-legend").hidden = !screenshots.candidatePixelDiff;
  baselineFigure.classList.remove("is-highlighted");
  candidateFigure.classList.remove("is-highlighted");
  if (screenshots.baselineHighlight) baselineHighlight.src = screenshots.baselineHighlight;
  if (screenshots.candidateHighlight) candidateHighlight.src = screenshots.candidateHighlight;
  if (screenshots.baselinePixelDiff) baselinePixelDiff.src = screenshots.baselinePixelDiff;
  if (screenshots.candidatePixelDiff) candidatePixelDiff.src = screenshots.candidatePixelDiff;
  document.querySelector("#toggleDifferences").hidden = !(
    screenshots.baselineHighlight || screenshots.candidateHighlight
    || screenshots.baselinePixelDiff || screenshots.candidatePixelDiff
  );
  updateDifferenceMode();

  document.querySelector("#baselinePreviewSize").textContent =
    `${report.viewports?.[item.viewportId]?.width || ""} × ${report.viewports?.[item.viewportId]?.height || ""}`;
  document.querySelector("#candidatePreviewSize").textContent =
    document.querySelector("#baselinePreviewSize").textContent;
  document.querySelector("#resetBaselinePreview").disabled = !report.previewUrls?.baseline;
  document.querySelector("#resetCandidatePreview").disabled = !report.previewUrls?.candidate;
  document.querySelector("#interactiveMode").disabled = !report.previewUrls?.baseline || !report.previewUrls?.candidate;
  document.querySelector("#interactiveMode").title = report.previewUrls?.baseline && report.previewUrls?.candidate
    ? "Parcourir les deux versions au point de contrôle."
    : "Relance le rapport sans --no-serve pour activer les aperçus interactifs.";
  setViewMode(viewMode);

  renderComponentSummary(item);
  renderTimeline();
  document.querySelector("#reviewNotes").value = saved.notes || "";
  document.querySelector("#noteSummary").textContent = saved.notes
    ? "Modifier le commentaire"
    : "Ajouter un commentaire";
  document.querySelector("#noteDetails").open = Boolean(saved.notes);
  document.querySelector("#storageError").hidden = true;
  document.querySelectorAll("[data-choice]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.choice === saved.choice));
  });
  document.querySelector("#previousItem").disabled = itemIndex === 0;
  document.querySelector("#nextItem").textContent = itemIndex === reviewItems.length - 1 ? "Terminer →" : "Suivant →";
  reviewShell.hidden = false;
  emptyState.hidden = true;
  finishScreen.hidden = true;
  updateVerdict();
  updateBulkAcceptButton();
}

function automatedFailures() {
  return report.flows.flatMap(flow => flow.steps.flatMap(step =>
    Object.entries(step.viewports || {}).flatMap(([viewportId, result]) =>
      ["baseline", "candidate"].flatMap(side => result[side]?.status === "failed" ? [{
        flow: flow.title,
        step: step.title,
        viewport: viewportLabel(viewportId),
        side: side === "baseline" ? "Référence" : "Candidat",
        detail: result[side].detail
      }] : [])
    )
  ));
}

function updateVerdict() {
  const decisions = reviewItems.map(item => reviewFor(item).choice).filter(Boolean);
  const pending = reviewItems.length - decisions.length;
  overallVerdict.className = "verdict";
  if (!reviewItems.length) {
    overallVerdict.textContent = "Aucune différence visuelle ou structurelle détectée";
    overallVerdict.classList.add("good");
  } else if (pending) {
    overallVerdict.textContent = `${decisions.length} / ${reviewItems.length} examinée${decisions.length === 1 ? "" : "s"}`;
  } else {
    overallVerdict.textContent = "Avis enregistré · débrief prêt";
    overallVerdict.classList.add("good");
  }
}

function saveReviews() {
  try {
    localStorage.setItem(reviewKeyPrefix + report.id, JSON.stringify(reviews));
    document.querySelector("#storageError").hidden = true;
  } catch {
    const storageError = document.querySelector("#storageError");
    storageError.textContent = "Enregistrement local impossible. Télécharge le débrief avant de fermer cette page.";
    storageError.hidden = false;
  }
  updateVerdict();
}

function showCompletion() {
  const choices = Object.values(reviews).map(review => review.choice).filter(Boolean);
  const preferredReference = choices.filter(choice => choice === "published").length;
  const preferredCandidate = choices.filter(choice => choice === "candidate").length;
  const needsFix = choices.filter(choice => choice === "needs-fix").length;
  const undecided = choices.filter(choice => choice === "undecided" || choice === "comment-only").length;
  const accepted = choices.filter(choice => choice === "accepted").length;
  document.querySelector("#finishSummary").textContent =
    `${choices.length} différence${choices.length === 1 ? "" : "s"} renseignée${choices.length === 1 ? "" : "s"} sur ${reviewItems.length} · acceptées : ${accepted} · référence préférée : ${preferredReference} · candidat préféré : ${preferredCandidate} · à corriger : ${needsFix} · commentaire ou indécis : ${undecided}.`;
  reviewShell.hidden = true;
  emptyState.hidden = true;
  finishScreen.hidden = false;
  updateVerdict();
}

function changeChoice(choice) {
  if (!choiceLabels[choice]) return;
  const item = reviewItems[itemIndex];
  reviews[item.id] = { ...reviewFor(item), choice };
  saveReviews();
  if (itemIndex < reviewItems.length - 1) {
    itemIndex += 1;
    renderItem();
  } else {
    showCompletion();
  }
}

function changeNotes(value) {
  const item = reviewItems[itemIndex];
  reviews[item.id] = { ...reviewFor(item), notes: value };
  document.querySelector("#noteSummary").textContent = value
    ? "Modifier le commentaire"
    : "Ajouter un commentaire";
  saveReviews();
}

function markdownReport() {
  const failures = automatedFailures();
  const lines = [
    "# Débrief de revue guidée",
    "",
    `- Généré : ${report.generatedAt}`,
    `- Révision candidate : \`${report.revision || "inconnue"}\``,
    `- Version de référence : ${report.versions?.baseline?.label || report.baselineUrl || "non renseignée"}`,
    `- Candidat local : ${report.versions?.candidate?.label || report.candidateUrl || "non renseigné"}`,
    `- Différences visuelles ou structurelles examinées : ${reviewItems.length}`,
    "",
    "Les différences non vérifiées sont exclues de l’acceptation groupée. Les suppressions et ajouts ne sont pas comparés pixel à pixel lorsqu’ils ne représentent pas le même état. Ce débrief local ne constitue pas une approbation GitHub et ne déclenche ni fusion ni publication.",
    ""
  ];
  if (failures.length) {
    lines.push("## Échecs détectés automatiquement", "");
    for (const failure of failures) {
      lines.push(`- ${escapeMarkdown(failure.flow)} · ${escapeMarkdown(failure.step)} · ${escapeMarkdown(failure.viewport)} · ${failure.side} : ${escapeMarkdown(failure.detail)}`);
    }
    lines.push("");
  }
  if (!reviewItems.length) {
    lines.push("Aucun changement de composant ou de pixel n’a été détecté dans les parcours capturés.");
  }
  for (const item of reviewItems) {
    const review = reviewFor(item);
    const { added, removed, modified = [] } = item.result.componentChanges;
    const pixelDifference = item.result.pixelDifference;
    const summarize = (label, components) => components.length
      ? `- ${label} : ${components.map(component => `${escapeMarkdown(component.label)}${component.count > 1 ? ` × ${component.count}` : ""}${component.examples?.length ? ` — ${component.examples.map(escapeMarkdown).join(", ")}` : ""}`).join("; ")}`
      : null;
    const pixelSummary = pixelDifference?.changedPixels
      ? `- Différences visuelles : ${new Intl.NumberFormat("fr-FR").format(pixelDifference.changedPixels)} pixels (${pixelDifference.percentage.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 4 })} %)`
      : null;
    const modifiedSummary = modified.length
      ? `- Modifications : ${modified.map(component => `${escapeMarkdown(component.label)}${component.beforeExample || component.afterExample ? ` — ${escapeMarkdown(component.beforeExample)} → ${escapeMarkdown(component.afterExample)}` : ""}`).join("; ")}`
      : null;
    lines.push(
      `## ${escapeMarkdown(item.flow.title)} · ${escapeMarkdown(item.step.title)} · ${escapeMarkdown(viewportLabel(item.viewportId))}`,
      "",
      `- Type : ${item.result.stateChange?.kind === "addition" ? "Ajout vérifié" : item.result.stateChange?.kind === "deletion" ? "Suppression vérifiée" : "Modification d’un état comparable"}`,
      `- Parcours de référence : ${stateLabel(item.result.baseline.status)} — ${escapeMarkdown(item.result.baseline.detail)}`,
      `- Parcours candidat : ${stateLabel(item.result.candidate.status)} — ${escapeMarkdown(item.result.candidate.detail)}`,
      summarize("Ajouts", added),
      summarize("Retraits", removed),
      modifiedSummary,
      pixelSummary,
      `- Avis : ${choiceLabels[review.choice] || "Non renseigné"}`,
      `- Commentaire : ${escapeMarkdown(review.notes || "Aucun")}`,
      ""
    );
  }
  return lines.filter(line => line !== null).join("\n");
}

function downloadReport() {
  const blob = new Blob([markdownReport()], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `debrief-revue-${report.id}.md`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyReport() {
  try {
    await navigator.clipboard.writeText(markdownReport());
    saveStatus.textContent = "Débrief copié dans le presse-papiers.";
  } catch {
    saveStatus.textContent = "Copie refusée par le navigateur. Utilise « Télécharger ».";
  }
}

function render() {
  const date = new Date(report.generatedAt);
  document.querySelector("#runInfo").textContent =
    `Généré le ${Number.isNaN(date.getTime()) ? report.generatedAt : date.toLocaleString("fr-FR")} · Révision ${(report.revision || "inconnue").slice(0, 12)}`;
  document.querySelector("#baselineVersion").textContent =
    report.versions?.baseline?.label || "Version de référence locale";
  document.querySelector("#candidateVersion").textContent =
    report.versions?.candidate?.label || `Révision ${(report.revision || "inconnue").slice(0, 12)}`;
  viewMode = report.previewUrls?.baseline && report.previewUrls?.candidate
    ? "interactive"
    : "screenshots";
  reviewItems = gatherReviewItems();
  const failures = automatedFailures();
  const automationSummary = document.querySelector("#automationSummary");
  const automationSummaryContainer = document.querySelector("#automationSummaryContainer");
  const unverifiedCount = report.flows.reduce((count, flow) => count + flow.steps.reduce((stepCount, step) =>
    stepCount + Object.values(step.viewports || {}).filter(result => result.stateComparison?.verified === false).length, 0), 0);
  if (failures.length || unverifiedCount) {
    automationSummaryContainer.hidden = false;
    const failureText = failures.length
      ? `${failures.length} échec${failures.length === 1 ? "" : "s"} de parcours`
      : "";
    const unverifiedText = unverifiedCount
      ? `${unverifiedCount} état${unverifiedCount === 1 ? "" : "s"} non vérifié${unverifiedCount === 1 ? "" : "s"} (exclu${unverifiedCount === 1 ? "" : "s"} de l’acceptation groupée)`
      : "";
    document.querySelector("#automationSummaryLabel").textContent =
      [failureText, unverifiedText].filter(Boolean).join(" · ");
    automationSummary.textContent = "Les étapes non vérifiées ne peuvent pas être acceptées en lot. Les échecs et leurs détails figurent dans le débrief.";
  }
  document.querySelector("#downloadReport").disabled = false;
  document.querySelector("#copyReport").disabled = false;
  updateBulkAcceptButton();
  if (reviewItems.length) renderItem();
  else {
    reviewShell.hidden = true;
    emptyState.hidden = false;
    finishScreen.hidden = true;
    updateVerdict();
  }
}

function updateZoomScale(scale) {
  const image = document.querySelector("#zoomImage");
  const stage = document.querySelector("#zoomStage");
  zoomScale = Math.min(3, Math.max(zoomFitScale, scale));
  stage.style.width = `${Math.round(image.naturalWidth * zoomScale)}px`;
  stage.style.height = `${Math.round(image.naturalHeight * zoomScale)}px`;
  document.querySelector("#zoomLevel").value = `${Math.round(zoomScale * 100)} %`;
  document.querySelector("#zoomOut").disabled = zoomScale <= zoomFitScale;
  document.querySelector("#zoomIn").disabled = zoomScale >= 3;
}

function openZoom(side, trigger) {
  const item = reviewItems[itemIndex];
  const figure = document.querySelector(side === "baseline" ? "#baselineFigure" : "#candidateFigure");
  const source = figure.querySelector(".screen-image");
  const highlight = figure.querySelector(".highlight-layer");
  if (!source.naturalWidth || !source.naturalHeight) {
    saveStatus.textContent = "Cette capture n’est pas encore chargée. Réessaie dans un instant.";
    return;
  }

  activeZoomTrigger = trigger;
  const isBaseline = side === "baseline";
  const sideLabel = isBaseline ? "Référence" : "Candidat";
  const zoomImage = document.querySelector("#zoomImage");
  const zoomHighlight = document.querySelector("#zoomHighlight");
  zoomImage.src = source.currentSrc || source.src;
  zoomImage.alt = source.alt;
  const pixelDiff = figure.querySelector(".pixel-diff-layer");
  const zoomPixelDiff = document.querySelector("#zoomPixelDiff");
  zoomPixelDiff.hidden = pixelDiff.hidden;
  if (!pixelDiff.hidden) zoomPixelDiff.src = pixelDiff.currentSrc || pixelDiff.src;
  zoomHighlight.hidden = highlight.hidden;
  zoomHighlight.classList.toggle("removed-layer", highlight.classList.contains("removed-layer"));
  zoomHighlight.classList.toggle("added-layer", highlight.classList.contains("added-layer"));
  if (!highlight.hidden) zoomHighlight.src = highlight.currentSrc || highlight.src;
  document.querySelector("#zoomContext").textContent =
    `${sideLabel} · ${item.flow.title} · ${viewportLabel(item.viewportId)}`;
  document.querySelector("#zoomTitle").textContent = `Capture ${sideLabel.toLowerCase()} agrandie`;

  const describe = (label, components) => components.map(component => {
    const count = component.count > 1 ? ` × ${component.count}` : "";
    return {
      summary: `${label} : ${component.label}${count}`,
      examples: component.examples?.length
        ? `${label} — ${component.label}${count} : ${component.examples.join(", ")}`
        : ""
    };
  });
  const { added, removed, modified = [] } = item.result.componentChanges;
  const changes = [
    ...describe("Ajoutés", added),
    ...describe("Retirés", removed),
    ...modified.map(component => ({
      summary: `Modifié : ${component.label}`,
      examples: `${component.beforeExample || "Avant"} → ${component.afterExample || "Après"}`
    }))
  ];
  if (item.result.pixelDifference?.changedPixels) {
    const pixelDifference = item.result.pixelDifference;
    changes.push({
      summary: `Différences visuelles : ${new Intl.NumberFormat("fr-FR").format(pixelDifference.changedPixels)} pixels (${pixelDifference.percentage.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 4 })} %)`,
      examples: ""
    });
  }
  document.querySelector("#zoomChanges").textContent = changes.length
    ? changes.map(change => change.summary).join(" · ")
    : "Aucun composant ajouté ou retiré sur cette étape.";
  const exampleLines = changes.map(change => change.examples).filter(Boolean);
  const zoomExamples = document.querySelector("#zoomExamples");
  zoomExamples.hidden = exampleLines.length === 0;
  document.querySelector("#zoomExamplesText").textContent = exampleLines.join(" · ");

  const fitWidth = Math.max(1, Math.min(window.innerWidth * 0.9, 1400));
  const fitHeight = Math.max(1, window.innerHeight * 0.68);
  zoomFitScale = Math.min(fitWidth / source.naturalWidth, fitHeight / source.naturalHeight, 1);
  const zoomViewport = document.querySelector("#zoomViewport");
  zoomViewport.style.height = `${Math.max(120, Math.min(source.naturalHeight * zoomFitScale, window.innerHeight * 0.76))}px`;
  zoomViewport.scrollTop = 0;
  zoomViewport.scrollLeft = 0;
  document.querySelector("#zoomDialog").showModal();
  updateZoomScale(zoomFitScale);
}

function setHighlightFromTouch(figure, event) {
  if (event.pointerType !== "touch") return;
  const wasHighlighted = figure.classList.contains("is-highlighted");
  document.querySelectorAll(".review-figure.is-highlighted").forEach(element => {
    element.classList.remove("is-highlighted");
  });
  if (!wasHighlighted) figure.classList.add("is-highlighted");
}

function updateDifferenceMode() {
  const screens = document.querySelector("#screens");
  const toggle = document.querySelector("#toggleDifferences");
  screens.classList.toggle("is-difference-mode", differencesVisible);
  toggle.setAttribute("aria-pressed", String(differencesVisible));
  toggle.textContent = differencesVisible ? "Masquer les surlignages" : "Afficher les surlignages";
}

function updateBulkAcceptButton() {
  const eligible = reviewItems.filter(item =>
    item.result.stateComparison?.verified !== false
    && previewStatuses[`${item.id}:baseline`] !== "failed"
    && previewStatuses[`${item.id}:candidate`] !== "failed"
  );
  const button = document.querySelector("#acceptAllVerified");
  button.hidden = eligible.length === 0;
  button.disabled = false;
  button.textContent = `Tout accepter · ${eligible.length}`;
}

function setViewMode(mode, loadPreviews = true) {
  viewMode = mode;
  const interactiveAvailable = Boolean(report.previewUrls?.baseline && report.previewUrls?.candidate);
  const useInteractive = mode === "interactive" && interactiveAvailable;
  document.querySelector("#screens").hidden = useInteractive;
  document.querySelector("#interactivePreviews").hidden = !useInteractive;
  document.querySelector("#screenshotsMode").setAttribute("aria-pressed", String(!useInteractive));
  document.querySelector("#interactiveMode").setAttribute("aria-pressed", String(useInteractive));
  document.querySelector("#toggleDifferences").hidden = useInteractive || !(
    reviewItems[itemIndex]?.result.screenshots?.baselineHighlight
    || reviewItems[itemIndex]?.result.screenshots?.candidateHighlight
    || reviewItems[itemIndex]?.result.screenshots?.baselinePixelDiff
  );
  if (useInteractive && loadPreviews) {
    const activeSide = document.querySelector("#interactivePreviews").dataset.activeSide || "baseline";
    const sides = window.innerWidth <= 760 ? [activeSide] : ["baseline", "candidate"];
    sides.forEach(loadInteractivePreview);
  }
}

function setMobilePreviewSide(side) {
  if (!["baseline", "candidate"].includes(side)) return;
  const previews = document.querySelector("#interactivePreviews");
  previews.dataset.activeSide = side;
  previews.querySelectorAll("button[data-preview-side]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.previewSide === side));
  });
  const item = reviewItems[itemIndex];
  const status = item && previewStatuses[`${item.id}:${side}`];
  if (status === undefined || status === "failed") loadInteractivePreview(side);
  window.requestAnimationFrame(() => sizePreviewFrame(side));
}

function setPreviewStatus(side, text, state = "") {
  const status = document.querySelector(`#${side}PreviewStatus`);
  status.textContent = text;
  status.className = `preview-status ${state}${state === "passed" ? " visually-hidden" : ""}`;
}

function loadInteractivePreview(side) {
  const base = report.previewUrls?.[side];
  if (!base) return;
  const item = reviewItems[itemIndex];
  const frame = document.querySelector(`#${side}Preview`);
  const url = new URL(`${base}/`);
  const runId = `${item.id}-${Date.now()}-${side}`;
  const statusKey = `${item.id}:${side}`;
  window.clearTimeout(previewTimers[side]);
  previewStatuses[statusKey] = "loading";
  frame.dataset.previewRun = runId;
  url.searchParams.set("review", "1");
  url.searchParams.set("reviewReset", "1");
  url.searchParams.set("reviewRun", runId);
  frame.src = url.toString();
  sizePreviewFrame(side);
  window.requestAnimationFrame(() => sizePreviewFrame(side));
  setPreviewStatus(side, "Chargement de l’état initial…");
  previewTimers[side] = window.setTimeout(() => {
    if (frame.dataset.previewRun !== runId || previewStatuses[statusKey]) return;
    previewStatuses[statusKey] = "failed";
    setPreviewStatus(side, "Aperçu indisponible. Vérifie que le serveur du rapport est toujours lancé.", "failed");
    updateBulkAcceptButton();
  }, 15000);
}

function sizePreviewFrame(side, retry = 0) {
  const item = reviewItems[itemIndex];
  const viewport = report.viewports?.[item.viewportId];
  if (!viewport?.width || !viewport?.height) return;
  const frame = document.querySelector(`#${side}Preview`);
  const container = frame.parentElement;
  const isMobilePreview = window.innerWidth <= 760 && item.viewportId === "mobile" && container.id !== "previewDialogViewport";
  if (!isMobilePreview) container.style.height = "";
  if (!container.clientWidth || !container.clientHeight) {
    if (retry < 2) window.requestAnimationFrame(() => sizePreviewFrame(side, retry + 1));
    return;
  }
  const scale = Math.min(
    container.clientWidth / viewport.width,
    isMobilePreview ? 1 : container.clientHeight / viewport.height,
    1
  );
  if (!Number.isFinite(scale) || scale <= 0) return;
  frame.style.width = `${viewport.width}px`;
  frame.style.height = `${viewport.height}px`;
  frame.style.transform = `scale(${scale})`;
  frame.style.left = `${Math.max(0, (container.clientWidth - viewport.width * scale) / 2)}px`;
  if (isMobilePreview) container.style.height = `${Math.ceil(viewport.height * scale)}px`;
}

function sendPreviewReplay(side, frame) {
  const item = reviewItems[itemIndex];
  const replay = item.result.replay?.[side] || { actions: [], check: null, absenceCheck: null };
  const origin = new URL(report.previewUrls[side]).origin;
  setPreviewStatus(side, "Restauration du point de contrôle…");
  frame.contentWindow.postMessage({
    type: "review-preview-replay",
    runId: frame.dataset.previewRun,
    actions: replay.actions,
    check: replay.check,
    absenceCheck: replay.absenceCheck
  }, origin);
}

function updatePreviewStatuses(event) {
  const side = event.data?.side;
  if (!["baseline", "candidate"].includes(side) || !report.previewUrls?.[side]) return;
  const frame = document.querySelector(`#${side}Preview`);
  if (event.source !== frame.contentWindow || event.origin !== new URL(report.previewUrls[side]).origin) return;
  if (event.data.runId !== frame.dataset.previewRun) return;
  if (event.data.type === "review-preview-ready") {
    previewBackgrounds[side] = event.data.background;
    frame.parentElement.style.backgroundColor = event.data.background;
    sendPreviewReplay(side, frame);
  } else if (event.data.type === "review-preview-result") {
    window.clearTimeout(previewTimers[side]);
    const item = reviewItems[itemIndex];
    previewStatuses[`${item.id}:${side}`] = event.data.status;
    setPreviewStatus(side, event.data.detail, event.data.status);
    updateBulkAcceptButton();
  } else if (event.data.type === "review-preview-dirty") {
    setPreviewStatus(side, "Aperçu interactif modifié ; Réinitialiser revient au point de contrôle.");
  }
}

function openExpandedPreview(side) {
  if (activePreview) return;
  const frame = document.querySelector(`#${side}Preview`);
  const placeholder = document.createElement("span");
  const originalContainer = frame.parentElement;
  placeholder.className = "preview-placeholder";
  placeholder.setAttribute("aria-hidden", "true");
  originalContainer.replaceChild(placeholder, frame);

  const item = reviewItems[itemIndex];
  document.querySelector("#previewDialogTitle").textContent =
    `${side === "baseline" ? "Référence" : "Candidat"} · ${item.step.title}`;
  document.querySelector("#previewDialogContext").textContent =
    `${item.flow.title} · ${viewportLabel(item.viewportId)}`;
  const dialogViewport = document.querySelector("#previewDialogViewport");
  dialogViewport.style.backgroundColor = previewBackgrounds[side] || "";
  dialogViewport.append(frame);
  activePreview = { side, frame, placeholder };
  document.querySelector("#previewDialog").showModal();
  window.requestAnimationFrame(() => sizePreviewFrame(side));
}

function restoreExpandedPreview() {
  if (!activePreview) return;
  const { side, frame, placeholder } = activePreview;
  placeholder.replaceWith(frame);
  activePreview = null;
  window.requestAnimationFrame(() => sizePreviewFrame(side));
}

function acceptAllVerified() {
  for (const item of reviewItems) {
    if (item.result.stateComparison?.verified === false
      || previewStatuses[`${item.id}:baseline`] === "failed"
      || previewStatuses[`${item.id}:candidate`] === "failed") continue;
    reviews[item.id] = { ...reviewFor(item), choice: "accepted" };
  }
  saveReviews();
  renderItem();
  updateBulkAcceptButton();
}

document.querySelector("#toggleDifferences").addEventListener("click", () => {
  differencesVisible = !differencesVisible;
  updateDifferenceMode();
});
document.querySelector("#screenshotsMode").addEventListener("click", () => setViewMode("screenshots"));
document.querySelector("#interactiveMode").addEventListener("click", () => setViewMode("interactive"));
document.querySelector("#resetBaselinePreview").addEventListener("click", () => loadInteractivePreview("baseline"));
document.querySelector("#resetCandidatePreview").addEventListener("click", () => loadInteractivePreview("candidate"));
document.querySelector("#interactivePreviews").addEventListener("click", event => {
  const sideButton = event.target.closest("button[data-preview-side]");
  if (sideButton) {
    setMobilePreviewSide(sideButton.dataset.previewSide);
    return;
  }
  const button = event.target.closest("[data-preview-expand]");
  if (button) openExpandedPreview(button.dataset.previewExpand);
});
document.querySelector("#closePreviewDialog").addEventListener("click", () => {
  document.querySelector("#previewDialog").close();
});
document.querySelector("#previewDialog").addEventListener("close", restoreExpandedPreview);
document.querySelector("#journeyTimeline").addEventListener("click", event => {
  const button = event.target.closest("[data-timeline-index]");
  if (!button) return;
  itemIndex = Number(button.dataset.timelineIndex);
  renderItem();
});
document.querySelector("#acceptAllVerified").addEventListener("click", acceptAllVerified);
window.addEventListener("message", updatePreviewStatuses);
window.addEventListener("resize", () => {
  sizePreviewFrame("baseline");
  sizePreviewFrame("candidate");
  if (activePreview) sizePreviewFrame(activePreview.side);
});
document.querySelector("#reviewChoices").addEventListener("click", event => {
  const button = event.target.closest("[data-choice]");
  if (button) changeChoice(button.dataset.choice);
});
document.querySelector("#reviewNotes").addEventListener("input", event => changeNotes(event.target.value));
document.querySelector("#previousItem").addEventListener("click", () => {
  if (itemIndex > 0) {
    itemIndex -= 1;
    renderItem();
  }
});
document.querySelector("#nextItem").addEventListener("click", () => {
  if (itemIndex < reviewItems.length - 1) {
    itemIndex += 1;
    renderItem();
  } else {
    showCompletion();
  }
});
document.querySelector("#returnToReview").addEventListener("click", () => {
  itemIndex = Math.max(0, reviewItems.length - 1);
  renderItem();
});
for (const figureId of ["#baselineFigure", "#candidateFigure"]) {
  const figure = document.querySelector(figureId);
  figure.addEventListener("pointerdown", event => setHighlightFromTouch(figure, event));
}
document.querySelector("#baselineZoomTrigger").addEventListener("click", event => openZoom("baseline", event.currentTarget));
document.querySelector("#candidateZoomTrigger").addEventListener("click", event => openZoom("candidate", event.currentTarget));
document.querySelector("#zoomClose").addEventListener("click", () => document.querySelector("#zoomDialog").close());
document.querySelector("#zoomDialog").addEventListener("close", () => activeZoomTrigger?.focus());
document.querySelector("#zoomIn").addEventListener("click", () => updateZoomScale(zoomScale * 1.25));
document.querySelector("#zoomOut").addEventListener("click", () => updateZoomScale(zoomScale / 1.25));
document.querySelector("#zoomFit").addEventListener("click", () => updateZoomScale(zoomFitScale));
document.querySelector("#zoomDialog").addEventListener("keydown", event => {
  if (event.key === "+" || event.key === "=") {
    event.preventDefault();
    updateZoomScale(zoomScale * 1.25);
  } else if (event.key === "-") {
    event.preventDefault();
    updateZoomScale(zoomScale / 1.25);
  }
});
document.querySelector("#downloadReport").addEventListener("click", downloadReport);
document.querySelector("#copyReport").addEventListener("click", copyReport);

async function loadReport() {
  try {
    const response = await fetch("./report.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Chargement du rapport impossible (HTTP ${response.status}).`);
    report = await response.json();
    if (!report || !Array.isArray(report.flows) || !report.flows.length) {
      throw new Error("Le rapport ne contient aucun parcours.");
    }
    reviews = readSavedReviews();
    render();
  } catch (error) {
    reportError.hidden = false;
    reportError.textContent = `${error.message || "Le rapport est illisible."} Lance le rapport depuis son URL locale en HTTP, pas depuis un fichier file://.`;
    document.querySelector("#runInfo").textContent = "Rapport indisponible.";
  }
}

loadReport();

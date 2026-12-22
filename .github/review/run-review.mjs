import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, copyFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { PNG } from "pngjs";
import { collectComponents, compareComponents } from "./components.mjs";
import { reviewFlows } from "./flows.mjs";
import { createPixelDifference } from "./pixel-diff.mjs";
import { compareStepState } from "./state-comparison.mjs";
import { startStaticServer } from "./preview-server.mjs";
import { createGithubBaseline } from "./versions.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "../..");
const viewports = [
  { id: "desktop", label: "Ordinateur", width: 1365, height: 900 },
  { id: "mobile", label: "Mobile", width: 390, height: 844 }
];
const profile = { name: "Élève démo", examDate: "", dailyMinutes: 30, theme: "dark" };
const localHosts = new Set(["127.0.0.1", "localhost", "::1"]);

function parseArgs(argv) {
  const options = {};
  for (let index = 0; index < argv.length; index += 1) {
    const key = argv[index];
    if (key === "--help" || key === "-h") options.help = true;
    else if (key === "--allow-unverified") options.allowUnverified = true;
    else if (["--baseline", "--baseline-ref", "--candidate", "--flow", "--candidate-root", "--output"].includes(key)) {
      const value = argv[index + 1];
      if (!value || value.startsWith("--")) throw new Error(`Missing value for ${key}`);
      const optionName = key.slice(2).replace(/-([a-z])/g, (_, character) => character.toUpperCase());
      options[optionName] = value;
      index += 1;
    } else if (key === "--no-serve") {
      options.noServe = true;
    } else {
      throw new Error(`Unknown option: ${key}`);
    }
  }
  return options;
}

function validateLocalUrl(value, label) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${label} must be an absolute HTTP(S) URL.`);
  }
  if (!["http:", "https:"].includes(url.protocol) || !localHosts.has(url.hostname)) {
    throw new Error(`${label} must point to localhost or 127.0.0.1; remote sites are blocked.`);
  }
  return url.toString();
}

function selectBrowserExecutable() {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE) {
    if (!existsSync(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE)) {
      throw new Error("PLAYWRIGHT_CHROMIUM_EXECUTABLE does not point to an existing browser.");
    }
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  }
  const candidates = process.platform === "win32"
    ? [
        "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
      ]
    : process.platform === "darwin"
      ? [
          "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"
        ]
      : ["/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"];
  return candidates.find(existsSync);
}

function safeFilePart(value) {
  return value.replace(/[^a-z0-9-]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
}

function getRevision() {
  const result = spawnSync("git", ["rev-parse", "HEAD"], { cwd: repoRoot, encoding: "utf8" });
  return result.status === 0 ? result.stdout.trim() : "unavailable";
}

async function createLocalPage(browser, url, viewport) {
  const isMobile = viewport.id === "mobile";
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    isMobile,
    hasTouch: isMobile,
    locale: "fr-FR",
    timezoneId: "Europe/Paris",
    colorScheme: "dark",
    reducedMotion: "reduce",
    serviceWorkers: "block"
  });
  await context.addInitScript(demoProfile => {
    localStorage.clear();
    localStorage.setItem("enac_settings", JSON.stringify(demoProfile));
    localStorage.setItem("enac_progress", "{}");
    localStorage.setItem("enac_exams", "[]");
    localStorage.setItem("enac_streak", "{}");
    localStorage.setItem("enac_flashcards", "{}");
    localStorage.setItem("enac_activity", "[]");
    localStorage.setItem("enac_general_reviews", "[]");
  }, profile);
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  await page.route("**/*", route => {
    const requestUrl = new URL(route.request().url());
    if (localHosts.has(requestUrl.hostname)) return route.continue();
    return route.abort("blockedbyclient");
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
  await page.waitForFunction(() => {
    const dashboard = document.querySelector("#page-dashboard");
    return dashboard && dashboard.textContent.trim().length > 0;
  }, null, { timeout: 15000 });
  await page.waitForFunction(() => {
    const loadingScreen = document.querySelector("#loadingScreen");
    return !loadingScreen || getComputedStyle(loadingScreen).display === "none";
  }, null, { timeout: 20000 });
  await page.evaluate(async () => {
    if (document.fonts) await document.fonts.ready;
  });
  await page.addStyleTag({
    content: "*,*::before,*::after{animation:none!important;transition:none!important}html{scroll-behavior:auto!important}"
  });
  await page.waitForTimeout(150);
  return { context, page, pageErrors, blocked: false, viewport };
}

async function findActionTarget(page, action) {
  let target = page.locator(action.selector);
  if (action.text) target = target.filter({ hasText: action.text });
  if (action.first) target = target.first();
  return target;
}

async function runSideStep(side, step, sideName) {
  if (side.blocked) return { status: "not-run", detail: side.blocked };
  const expectedAbsence = step.expectedAbsent?.[sideName];
  if (expectedAbsence) {
    const target = side.page.locator(expectedAbsence.selector).filter({ hasText: expectedAbsence.text });
    if (await target.count() > 0) {
      side.blocked = `Unexpectedly found “${expectedAbsence.text}” in this version.`;
      return { status: "failed", detail: side.blocked };
    }
    return { status: "expected-absent", detail: `“${expectedAbsence.text}” est absent, comme prévu.` };
  }

  try {
    for (const action of step.actions?.[sideName] || []) {
      if (side.viewport.id === "mobile" && action.selector.startsWith("#sidebarNav")) {
        const sidebarOpen = await side.page.locator("#sidebar").evaluate(element => element.classList.contains("open"));
        if (!sidebarOpen) {
          await side.page.locator("#mobileToggle").click({ timeout: 6000 });
          await side.page.waitForFunction(
            () => document.querySelector("#sidebar")?.classList.contains("open"),
            null,
            { timeout: 6000 }
          );
        }
      }
      const target = await findActionTarget(side.page, action);
      const count = await target.count();
      if (action.expectedMissing) {
        if (count === 0) {
          return { status: "expected-absent", detail: `“${action.text}” est absent dans cette version.` };
        }
        throw new Error(`“${action.text}” devrait être absent, mais existe.`);
      }
      if (count === 0) throw new Error(`Élément introuvable : ${action.selector}${action.text ? ` (${action.text})` : ""}`);
      await target.first().waitFor({ state: "visible", timeout: 6000 });
      try {
        await target.first().click({ timeout: 6000 });
      } catch (error) {
        if (side.viewport.id === "mobile" && error.message.includes("outside of the viewport")) {
          throw new Error(`La navigation mobile ne peut pas atteindre « ${action.text || action.selector} » : l’élément reste hors écran dans le menu.`);
        }
        throw error;
      }
      await side.page.waitForTimeout(180);
    }

    const selector = step.checks?.[sideName];
    if (selector) {
      const check = side.page.locator(selector).first();
      await check.waitFor({ state: "visible", timeout: 8000 });
      const expectedText = step.checkText?.[sideName];
      if (expectedText && !(await check.innerText()).includes(expectedText)) {
        throw new Error(`L’écran ne contient pas le texte attendu : ${expectedText}`);
      }
    }
    if (side.pageErrors.length) throw new Error(side.pageErrors.join(" | "));
    return { status: "passed", detail: selector ? `Élément vérifié : ${selector}` : "Étape affichée." };
  } catch (error) {
    side.blocked = error.message;
    return { status: "failed", detail: error.message };
  }
}

async function captureSide(side) {
  return side.page.screenshot({ animations: "disabled", caret: "hide" });
}

function paintHighlight(image, bounds, color) {
  const left = Math.max(0, Math.floor(bounds.left));
  const top = Math.max(0, Math.floor(bounds.top));
  const right = Math.min(image.width - 1, Math.ceil(bounds.left + bounds.width) - 1);
  const bottom = Math.min(image.height - 1, Math.ceil(bounds.top + bounds.height) - 1);
  const stroke = 4;

  for (let y = top; y <= bottom; y += 1) {
    for (let x = left; x <= right; x += 1) {
      const edge = x - left < stroke || right - x < stroke || y - top < stroke || bottom - y < stroke;
      if (!edge) continue;
      const offset = (image.width * y + x) * 4;
      image.data[offset] = color[0];
      image.data[offset + 1] = color[1];
      image.data[offset + 2] = color[2];
      image.data[offset + 3] = 235;
    }
  }
}

async function createHighlightOverlay(sourcePath, overlayPath, components, color) {
  const source = PNG.sync.read(await readFile(sourcePath));
  const overlay = new PNG({ width: source.width, height: source.height });
  for (const component of components) {
    for (const bounds of component.bounds) paintHighlight(overlay, bounds, component.highlightColor || color);
  }
  await writeFile(overlayPath, PNG.sync.write(overlay));
}

function usage() {
  console.log([
    "Compare a GitHub baseline with the current local working copy.",
    "",
    "  npm --prefix .github/review run review",
    "",
    "Options:",
    "  --baseline-ref  GitHub branch, tag, or commit to compare against",
    "  --baseline      Legacy local baseline URL (requires --candidate)",
    "  --candidate     Optional local candidate URL (must use ?review=1)",
    "  --flow       Optional flow ID: daily-revision, new-chemistry, mock-exam",
    "               Each flow is captured on desktop (1365x900) and mobile (390x844).",
    "  --no-serve   Generate report and exit without keeping the local preview servers open",
    "  --help       Show this help"
  ].join("\n"));
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) return usage();
  if ((options.baseline && (!options.candidate || options.baselineRef))
    || (options.candidate && !options.baseline && !options.baselineRef)) {
    throw new Error("Use either --baseline-ref or both legacy options --baseline and --candidate.");
  }
  const flows = options.flow ? reviewFlows.filter(flow => flow.id === options.flow) : reviewFlows;
  if (!flows.length) throw new Error(`Unknown flow "${options.flow}". Use --help to list available flows.`);

  let baselineCheckout;
  let reportServer;
  let baselinePreviewServer;
  let candidatePreviewServer;
  try {
    if (!options.baseline) baselineCheckout = await createGithubBaseline(repoRoot, options.baselineRef);
    let baselineUrl;
    let candidateUrl;
    if (options.baseline) {
      baselineUrl = validateLocalUrl(options.baseline, "--baseline");
      candidateUrl = validateLocalUrl(options.candidate, "--candidate");
      if (new URL(candidateUrl).searchParams.get("review") !== "1") {
        throw new Error("--candidate must use ?review=1 so cloud sync is disabled.");
      }
    }

    const runId = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const outputDir = options.output ? path.resolve(options.output) : path.join(repoRoot, ".review-output", runId);
    await mkdir(outputDir, { recursive: true });
    await mkdir(path.join(outputDir, "screenshots"), { recursive: true });

    if (baselineCheckout) {
      reportServer = await startStaticServer(outputDir);
      baselinePreviewServer = await startStaticServer(baselineCheckout.root, {
        preview: true,
        side: "baseline",
        parentOrigin: reportServer.url
      });
      baselineUrl = `${baselinePreviewServer.url}/?review=1`;
      if (!options.candidate) {
        candidatePreviewServer = await startStaticServer(options.candidateRoot ? path.resolve(options.candidateRoot) : repoRoot, {
          preview: true,
          side: "candidate",
          parentOrigin: reportServer.url
        });
        candidateUrl = `${candidatePreviewServer.url}/?review=1`;
      } else {
        candidateUrl = validateLocalUrl(options.candidate, "--candidate");
      }
      if (new URL(candidateUrl).searchParams.get("review") !== "1") {
        throw new Error("--candidate must use ?review=1 so cloud sync is disabled.");
      }
    } else {
      reportServer = await startStaticServer(outputDir);
    }

    const launchOptions = { headless: true };
    const executablePath = selectBrowserExecutable();
    if (executablePath) launchOptions.executablePath = executablePath;
    const browser = await chromium.launch(launchOptions);
    const results = [];
    try {
      for (const flow of flows) {
        const flowResult = {
          id: flow.id,
          title: flow.title,
          description: flow.description,
          steps: flow.steps.map(step => ({
            id: step.id,
            title: step.title,
            description: step.description,
            stateKey: step.stateKey || null,
            viewports: {}
          }))
        };
        for (const viewport of viewports) {
          const sides = {
            baseline: await createLocalPage(browser, baselineUrl, viewport),
            candidate: await createLocalPage(browser, candidateUrl, viewport)
          };
          try {
            for (let index = 0; index < flow.steps.length; index += 1) {
              const step = flow.steps[index];
              const [baselineResult, candidateResult] = await Promise.all([
                runSideStep(sides.baseline, step, "baseline"),
                runSideStep(sides.candidate, step, "candidate")
              ]);
              const stateComparison = compareStepState(step, baselineResult, candidateResult);
              const emptyChanges = { added: [], removed: [], modified: [] };
              let componentChanges = emptyChanges;
              let pixelDifference = { changedPixels: 0, totalPixels: 0, percentage: 0, overlay: null };
              let screenshots = null;
              if (stateComparison.verified) {
                const [baselineScreenshot, candidateScreenshot] = await Promise.all([
                  captureSide(sides.baseline),
                  captureSide(sides.candidate)
                ]);
                if (stateComparison.kind === "same-state") {
                  const [baselineComponents, candidateComponents] = await Promise.all([
                    collectComponents(sides.baseline.page),
                    collectComponents(sides.candidate.page)
                  ]);
                  componentChanges = compareComponents(baselineComponents, candidateComponents);
                  pixelDifference = createPixelDifference(baselineScreenshot, candidateScreenshot);
                }

                const hasChanges = stateComparison.kind !== "same-state"
                  || componentChanges.added.length
                  || componentChanges.removed.length
                  || componentChanges.modified.length
                  || pixelDifference.changedPixels;
                if (hasChanges) {
                  const stem = `${safeFilePart(flow.id)}-${safeFilePart(step.id)}-${viewport.id}`;
                  const before = `screenshots/${stem}-before.png`;
                  const after = `screenshots/${stem}-after.png`;
                  const baselineHighlightComponents = [
                    ...componentChanges.removed.map(component => ({
                      ...component,
                      highlightColor: [255, 98, 92]
                    })),
                    ...componentChanges.modified.map(component => ({
                      ...component,
                      bounds: component.beforeBounds,
                      highlightColor: [186, 150, 255]
                    }))
                  ];
                  const candidateHighlightComponents = [
                    ...componentChanges.added.map(component => ({
                      ...component,
                      highlightColor: [59, 230, 161]
                    })),
                    ...componentChanges.modified.map(component => ({
                      ...component,
                      bounds: component.afterBounds,
                      highlightColor: [186, 150, 255]
                    }))
                  ];
                  const baselineHighlight = baselineHighlightComponents.some(component => component.bounds.length)
                    ? `screenshots/${stem}-before-highlight.png`
                    : null;
                  const candidateHighlight = candidateHighlightComponents.some(component => component.bounds.length)
                    ? `screenshots/${stem}-after-highlight.png`
                    : null;
                  const pixelDiff = pixelDifference.overlay ? `screenshots/${stem}-pixel-diff.png` : null;
                  screenshots = {
                    baseline: before,
                    candidate: after,
                    baselineHighlight,
                    candidateHighlight,
                    baselinePixelDiff: pixelDiff,
                    candidatePixelDiff: pixelDiff
                  };
                  await Promise.all([
                    writeFile(path.join(outputDir, before), baselineScreenshot),
                    writeFile(path.join(outputDir, after), candidateScreenshot),
                    pixelDiff
                      ? writeFile(path.join(outputDir, pixelDiff), pixelDifference.overlay)
                      : Promise.resolve()
                  ]);
                  await Promise.all([
                    baselineHighlight
                      ? createHighlightOverlay(path.join(outputDir, before), path.join(outputDir, baselineHighlight), baselineHighlightComponents, [255, 98, 92])
                      : Promise.resolve(),
                    candidateHighlight
                      ? createHighlightOverlay(path.join(outputDir, after), path.join(outputDir, candidateHighlight), candidateHighlightComponents, [59, 230, 161])
                      : Promise.resolve()
                  ]);
                }
              }

              flowResult.steps[index].viewports[viewport.id] = {
                baseline: baselineResult,
                candidate: candidateResult,
                stateComparison,
                stateChange: ["addition", "deletion"].includes(stateComparison.kind)
                  ? { kind: stateComparison.kind, label: stateComparison.label }
                  : null,
                replay: {
                  baseline: {
                    actions: flow.steps.slice(0, index + 1).flatMap(item => item.actions?.baseline || []),
                    check: step.checks?.baseline
                      ? { selector: step.checks.baseline, text: step.checkText?.baseline || "" }
                      : null,
                    absenceCheck: step.expectedAbsent?.baseline || null
                  },
                  candidate: {
                    actions: flow.steps.slice(0, index + 1).flatMap(item => item.actions?.candidate || []),
                    check: step.checks?.candidate
                      ? { selector: step.checks.candidate, text: step.checkText?.candidate || "" }
                      : null,
                    absenceCheck: step.expectedAbsent?.candidate || null
                  }
                },
                screenshots,
                pixelDifference: {
                  changedPixels: pixelDifference.changedPixels,
                  totalPixels: pixelDifference.totalPixels,
                  percentage: pixelDifference.percentage
                },
                componentChanges
              };
            }
          } finally {
            await Promise.all([sides.baseline.context.close(), sides.candidate.context.close()]);
          }
        }
        results.push(flowResult);
      }
    } finally {
      await browser.close();
    }

    const revisionResult = spawnSync("git", ["rev-parse", "HEAD"], { cwd: options.candidateRoot || repoRoot, encoding: "utf8" });
    const revision = revisionResult.status === 0 ? revisionResult.stdout.trim() : "unavailable";
    const reportData = {
      id: runId,
      generatedAt: new Date().toISOString(),
      revision,
      baselineUrl,
      candidateUrl,
      versions: {
        baseline: {
          label: baselineCheckout?.label || "Version de référence",
          ref: baselineCheckout?.ref || null,
          commit: baselineCheckout?.commit || null
        },
        candidate: { label: "Copie locale non publiée", revision, workingTree: true }
      },
      previewUrls: {
        baseline: baselinePreviewServer?.url || null,
        candidate: candidatePreviewServer?.url || null
      },
      viewport: { width: viewports[0].width, height: viewports[0].height },
      viewports: Object.fromEntries(viewports.map(({ id, label, width, height }) =>
        [id, { label, width, height }]
      )),
      flows: results
    };
    await writeFile(path.join(outputDir, "report.json"), JSON.stringify(reportData, null, 2), "utf8");
    for (const asset of ["report.html", "report.css", "report-ui.js"]) {
      await copyFile(path.join(here, asset), path.join(outputDir, asset === "report.html" ? "index.html" : asset));
    }

    const failures = results.flatMap(flow => flow.steps.flatMap(step =>
      Object.entries(step.viewports).flatMap(([viewportId, result]) => ["baseline", "candidate"]
        .filter(side => result[side].status === "failed")
        .map(side => `${flow.id}/${step.id} (${viewportId}, ${side}): ${result[side].detail}`)
      )
    ));
    console.log(`Review report created: ${path.join(outputDir, "index.html")}`);
    console.log(`Open: ${reportServer.url}/index.html`);
    console.log(`${results.length} flow(s), ${results.reduce((sum, flow) => sum + flow.steps.length, 0)} step(s), ${viewports.map(item => `${item.id} ${item.width}x${item.height}`).join(", ")}.`);
    if (failures.length) {
      console.error("Some automated checks failed:");
      failures.forEach(failure => console.error(`- ${failure}`));
      if (!options.allowUnverified) process.exitCode = 1;
    }

    if (!options.noServe) {
      console.log("The local review servers stay open for interactive previews. Press Ctrl+C to stop.");
      await new Promise(resolve => {
        process.once("SIGINT", resolve);
        process.once("SIGTERM", resolve);
      });
      process.exitCode = 130;
    }
  } finally {
    await Promise.all([
      candidatePreviewServer?.close(),
      baselinePreviewServer?.close(),
      reportServer?.close()
    ].filter(Boolean));
    if (baselineCheckout) await baselineCheckout.cleanup();
  }
}

main().catch(error => {
  console.error(`Visual review could not be completed: ${error.message}`);
  process.exitCode = 1;
});

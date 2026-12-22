const componentSelector = [
  "button",
  "a[href]",
  "input:not([type='hidden'])",
  "select",
  "textarea",
  "[role='button']",
  "[role='link']",
  "[role='tab']",
  "[role='navigation']",
  "[role='dialog']",
  "article",
  "section",
  "[class~='card']",
  "[class*='-card']",
  "[class*='-panel']",
  "[class*='-widget']"
].join(",");

const componentClassPattern = /(?:^|[-_])(?:cards?|panels?|sections?|tabs?|nav|navigation|btn|buttons?|fields?|forms?|dialogs?|modals?|widgets?|items?|actions?|controls?|charts?|menus?)$/i;
const transientClassPattern = /^(active|current|done|disabled|expanded|hidden|inactive|loading|open|selected|started)$/i;

export async function collectComponents(page) {
  return page.evaluate(({ selector, classPatternSource, statePatternSource }) => {
    const classPattern = new RegExp(classPatternSource, "i");
    const statePattern = new RegExp(statePatternSource, "i");
    const componentTypes = new Map();
    const getVisibleBounds = element => {
      const bounds = element.getBoundingClientRect();
      const visibleBounds = {
        left: Math.max(0, bounds.left),
        top: Math.max(0, bounds.top),
        right: Math.min(window.innerWidth, bounds.right),
        bottom: Math.min(window.innerHeight, bounds.bottom)
      };
      for (let parent = element; parent && parent !== document.documentElement; parent = parent.parentElement) {
        const style = getComputedStyle(parent);
        const parentBounds = parent.getBoundingClientRect();
        if (style.overflowX !== "visible") {
          visibleBounds.left = Math.max(visibleBounds.left, parentBounds.left);
          visibleBounds.right = Math.min(visibleBounds.right, parentBounds.right);
        }
        if (style.overflowY !== "visible") {
          visibleBounds.top = Math.max(visibleBounds.top, parentBounds.top);
          visibleBounds.bottom = Math.min(visibleBounds.bottom, parentBounds.bottom);
        }
      }
      if (visibleBounds.right <= visibleBounds.left || visibleBounds.bottom <= visibleBounds.top) return null;
      return {
        left: visibleBounds.left,
        top: visibleBounds.top,
        width: visibleBounds.right - visibleBounds.left,
        height: visibleBounds.bottom - visibleBounds.top
      };
    };
    const isRendered = element => {
      const sidebar = element.closest("#sidebar");
      if (sidebar && window.innerWidth <= 768 && !sidebar.classList.contains("open")) return false;
      for (let parent = element; parent && parent !== document.documentElement; parent = parent.parentElement) {
        const style = getComputedStyle(parent);
        if (style.display === "none" || style.visibility === "hidden" || style.contentVisibility === "hidden") return false;
        if (parent.getAttribute("aria-hidden") === "true") return false;
        if (style.overflowY !== "visible" && parent.clientHeight === 0) return false;
        if (style.overflowX !== "visible" && parent.clientWidth === 0) return false;
      }
      return element.getClientRects().length > 0;
    };

    for (const element of document.querySelectorAll(selector)) {
      if (!isRendered(element)) continue;
      const role = element.getAttribute("role") || (
        element.tagName === "BUTTON" ? "button"
          : element.tagName === "A" ? "link"
            : ["INPUT", "SELECT", "TEXTAREA"].includes(element.tagName) ? "field"
              : element.tagName.toLowerCase()
      );
      const componentClasses = [...element.classList]
        .filter(name => classPattern.test(name) && !statePattern.test(name))
        .sort();
      const explicitId = element.getAttribute("data-review-component")
        || element.getAttribute("data-testid")
        || element.id;
      const key = explicitId
        ? `${role}#${explicitId}`
        : componentClasses.length
          ? `${role}.${componentClasses.join(".")}`
          : `${role}:${element.tagName.toLowerCase()}`;
      const roleLabel = {
        article: "article",
        button: "bouton",
        field: "champ",
        link: "lien",
        navigation: "navigation",
        section: "section",
        tab: "onglet"
      }[role] || (element.tagName === "DIV" ? "bloc" : role);
      const label = componentClasses.length
        ? `${roleLabel} (.${componentClasses.join(".")})`
        : explicitId
          ? `${roleLabel} (#${explicitId})`
          : roleLabel;
      const example = (element.getAttribute("aria-label")
        || element.getAttribute("title")
        || (["BUTTON", "A"].includes(element.tagName) ? element.innerText : ""))
        ?.replace(/\s+/g, " ")
        .trim()
        .slice(0, 90);
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      const fingerprint = JSON.stringify({
        text: (element.innerText || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 240),
        classes: [...element.classList].sort(),
        ariaLabel: element.getAttribute("aria-label") || "",
        title: element.getAttribute("title") || "",
        value: "value" in element ? String(element.value) : "",
        style: [
          style.display,
          style.visibility,
          style.color,
          style.backgroundColor,
          style.fontSize,
          style.fontWeight,
          style.borderColor,
          style.borderRadius,
          style.opacity
        ],
        bounds: [rect.left, rect.top, rect.width, rect.height].map(value => Math.round(value * 10) / 10)
      });
      const entry = componentTypes.get(key) || {
        key,
        label,
        stableIdentity: Boolean(explicitId),
        count: 0,
        examples: [],
        instances: []
      };
      entry.count += 1;
      if (example && !entry.examples.includes(example)) entry.examples.push(example);
      entry.instances.push({ example: example || "", bounds: getVisibleBounds(element), fingerprint });
      componentTypes.set(key, entry);
    }
    return [...componentTypes.values()];
  }, {
    selector: componentSelector,
    classPatternSource: componentClassPattern.source,
    statePatternSource: transientClassPattern.source
  });
}

export function compareComponents(baseline, candidate) {
  const before = new Map(baseline.map(component => [component.key, component]));
  const after = new Map(candidate.map(component => [component.key, component]));
  const keys = new Set([...before.keys(), ...after.keys()]);
  const added = [];
  const removed = [];
  const modified = [];

  const unmatchedInstances = (previous, current, limit) => {
    const previousInstances = previous?.instances || (previous?.examples || []).map(example => ({ example, bounds: null }));
    const currentInstances = current?.instances || (current?.examples || []).map(example => ({ example, bounds: null }));
    const previousCounts = new Map();
    for (const instance of previousInstances) {
      previousCounts.set(instance.example, (previousCounts.get(instance.example) || 0) + 1);
    }
    const unmatched = [];
    for (const instance of currentInstances) {
      const count = previousCounts.get(instance.example) || 0;
      if (count > 0) previousCounts.set(instance.example, count - 1);
      else unmatched.push(instance);
    }
    if (unmatched.length < limit) {
      const unmatchedSet = new Set(unmatched);
      for (const instance of currentInstances) {
        if (!unmatchedSet.has(instance)) unmatched.push(instance);
        if (unmatched.length >= limit) break;
      }
    }
    return unmatched.slice(0, limit);
  };
  const changeEntry = (component, count, instances) => ({
    ...component,
    count,
    examples: [...new Set(instances.map(instance => instance.example).filter(Boolean))],
    bounds: instances.map(instance => instance.bounds).filter(Boolean)
  });

  for (const key of keys) {
    const previous = before.get(key);
    const current = after.get(key);
    const beforeCount = previous?.count || 0;
    const afterCount = current?.count || 0;
    const delta = afterCount - beforeCount;
    if (delta > 0) {
      const instances = unmatchedInstances(previous, current, delta);
      added.push(changeEntry(current, delta, instances));
    }
    if (delta < 0) {
      const instances = unmatchedInstances(current, previous, Math.abs(delta));
      removed.push(changeEntry(previous, Math.abs(delta), instances));
    }
    if (beforeCount === afterCount && beforeCount > 0
      && previous?.stableIdentity && current?.stableIdentity) {
      const previousInstances = previous.instances || [];
      const currentInstances = current.instances || [];
      for (let index = 0; index < Math.min(previousInstances.length, currentInstances.length); index += 1) {
        const beforeInstance = previousInstances[index];
        const afterInstance = currentInstances[index];
        if (beforeInstance.fingerprint && afterInstance.fingerprint
          && beforeInstance.fingerprint !== afterInstance.fingerprint) {
          modified.push({
            ...changeEntry(current, 1, [afterInstance]),
            beforeExample: beforeInstance.example || "",
            afterExample: afterInstance.example || "",
            beforeBounds: beforeInstance.bounds ? [beforeInstance.bounds] : [],
            afterBounds: afterInstance.bounds ? [afterInstance.bounds] : []
          });
        }
      }
    }
  }

  return {
    added: added.sort((a, b) => a.label.localeCompare(b.label, "fr")),
    removed: removed.sort((a, b) => a.label.localeCompare(b.label, "fr")),
    modified: modified.sort((a, b) => a.label.localeCompare(b.label, "fr"))
  };
}

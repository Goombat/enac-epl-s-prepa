import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compareComponents } from "../components.mjs";
import { reviewFlows } from "../flows.mjs";
import { createPixelDifference } from "../pixel-diff.mjs";
import { compareStepState } from "../state-comparison.mjs";

test("review flows and step identifiers are unique", () => {
  const flowIds = reviewFlows.map(flow => flow.id);
  assert.equal(new Set(flowIds).size, flowIds.length);
  for (const flow of reviewFlows) {
    const stepIds = flow.steps.map(step => step.id);
    assert.ok(stepIds.length > 0, `${flow.id} has steps`);
    assert.equal(new Set(stepIds).size, stepIds.length, `${flow.id} has unique step IDs`);
  }
});

test("each configured action uses a supported local browser action", () => {
  for (const flow of reviewFlows) {
    for (const step of flow.steps) {
      assert.ok(step.stateKey || step.expectedAbsent, `${flow.id}/${step.id} declares state matching`);
      for (const side of ["baseline", "candidate"]) {
        for (const action of step.actions?.[side] || []) {
          assert.ok(["click", "clickText"].includes(action.type), `${flow.id}/${step.id} action type`);
          assert.equal(typeof action.selector, "string");
          if (action.type === "clickText") assert.equal(typeof action.text, "string");
        }
      }
    }
  }
});

test("new candidate-only chapter is explicitly expected absent from baseline", () => {
  const flow = reviewFlows.find(item => item.id === "new-chemistry");
  const step = flow.steps.find(item => item.id === "chemistry-chapter");
  assert.equal(step.expectedAbsent.baseline.text, "Transformations chimiques et cinétique");
  assert.equal(step.checks.candidate, "#page-chapter.active h1");
});

test("step state is comparable only after both checks pass for the declared state", () => {
  const step = { stateKey: "dashboard" };
  assert.deepEqual(
    compareStepState(step, { status: "passed" }, { status: "passed" }),
    {
      status: "verified",
      verified: true,
      kind: "same-state",
      key: "dashboard",
      detail: "Même état vérifié : dashboard."
    }
  );
  assert.equal(compareStepState(step, { status: "passed" }, { status: "failed" }).verified, false);
  assert.equal(compareStepState({}, { status: "passed" }, { status: "passed" }).verified, false);
});

test("verified expected absence is classified as an addition or deletion, not a paired state", () => {
  const baselineAbsent = {
    expectedAbsent: { baseline: { text: "New chapter" } }
  };
  const addition = compareStepState(
    baselineAbsent,
    { status: "expected-absent" },
    { status: "passed" }
  );
  assert.equal(addition.kind, "addition");
  assert.equal(addition.verified, true);

  const deletion = compareStepState(
    { expectedAbsent: { candidate: { text: "Removed chapter" } } },
    { status: "passed" },
    { status: "expected-absent" }
  );
  assert.equal(deletion.kind, "deletion");
  assert.equal(deletion.verified, true);

  assert.equal(compareStepState(
    baselineAbsent,
    { status: "failed" },
    { status: "passed" }
  ).verified, false);
});

test("component comparison ignores presentation changes when component counts match", () => {
  const baseline = [{ key: "button.quick-btn", label: "bouton (.quick-btn)", count: 2, examples: ["Old label"] }];
  const candidate = [{ key: "button.quick-btn", label: "bouton (.quick-btn)", count: 2, examples: ["New label"] }];
  assert.deepEqual(compareComponents(baseline, candidate), { added: [], removed: [], modified: [] });
});

test("component comparison reports only added and removed component counts", () => {
  const baseline = [{ key: "button.quick-btn", label: "bouton (.quick-btn)", count: 2, examples: ["Existing action"] }];
  const candidate = [
    { key: "button.quick-btn", label: "bouton (.quick-btn)", count: 3, examples: ["Existing action", "Added action"] },
    { key: "section.study-guide", label: "section (.study-guide)", count: 1, examples: ["Study guide"] }
  ];
  assert.deepEqual(compareComponents(baseline, candidate), {
    added: [
      { key: "button.quick-btn", label: "bouton (.quick-btn)", count: 1, examples: ["Added action"], bounds: [] },
      { key: "section.study-guide", label: "section (.study-guide)", count: 1, examples: ["Study guide"], bounds: [] }
    ],
    removed: [],
    modified: []
  });
});

test("component comparison carries bounds only for unmatched added instances", () => {
  const baseline = [{
    key: "button.action",
    label: "bouton",
    count: 1,
    instances: [{ example: "Existing action", bounds: { left: 8, top: 12, width: 90, height: 32 } }]
  }];
  const candidate = [{
    key: "button.action",
    label: "bouton",
    count: 2,
    instances: [
      { example: "Existing action", bounds: { left: 8, top: 12, width: 90, height: 32 } },
      { example: "New action", bounds: { left: 120, top: 12, width: 90, height: 32 } }
    ]
  }];

  assert.deepEqual(compareComponents(baseline, candidate), {
    added: [{
      key: "button.action",
      label: "bouton",
      count: 1,
      examples: ["New action"],
      instances: [
        { example: "Existing action", bounds: { left: 8, top: 12, width: 90, height: 32 } },
        { example: "New action", bounds: { left: 120, top: 12, width: 90, height: 32 } }
      ],
      bounds: [{ left: 120, top: 12, width: 90, height: 32 }]
    }],
    removed: [],
    modified: []
  });
});

test("component comparison carries bounds for removed instances on the published side", () => {
  const baseline = [{
    key: "section.summary",
    label: "section",
    count: 1,
    instances: [{ example: "Removed summary", bounds: { left: 18, top: 28, width: 320, height: 140 } }]
  }];

  assert.deepEqual(compareComponents(baseline, []), {
    added: [],
    removed: [{
      key: "section.summary",
      label: "section",
      count: 1,
      examples: ["Removed summary"],
      instances: [{ example: "Removed summary", bounds: { left: 18, top: 28, width: 320, height: 140 } }],
      bounds: [{ left: 18, top: 28, width: 320, height: 140 }]
    }],
    modified: []
  });
});

test("stable component identities distinguish modifications from additions and removals", () => {
  const bounds = { left: 8, top: 12, width: 90, height: 32 };
  const baseline = [{
    key: "button#save",
    label: "bouton (#save)",
    stableIdentity: true,
    count: 1,
    examples: ["Save"],
    instances: [{ example: "Save", bounds, fingerprint: "old" }]
  }];
  const candidate = [{
    key: "button#save",
    label: "bouton (#save)",
    stableIdentity: true,
    count: 1,
    examples: ["Enregistrer"],
    instances: [{ example: "Enregistrer", bounds, fingerprint: "new" }]
  }];

  const result = compareComponents(baseline, candidate);

  assert.equal(result.added.length, 0);
  assert.equal(result.removed.length, 0);
  assert.equal(result.modified.length, 1);
  assert.equal(result.modified[0].beforeExample, "Save");
  assert.equal(result.modified[0].afterExample, "Enregistrer");
});

test("pixel comparison returns no overlay for identical screenshots", () => {
  const image = new PNG({ width: 2, height: 1 });
  image.data.fill(255);
  const buffer = PNG.sync.write(image);

  const result = createPixelDifference(buffer, buffer);

  assert.equal(result.changedPixels, 0);
  assert.equal(result.totalPixels, 2);
  assert.equal(result.percentage, 0);
  assert.equal(result.overlay, null);
});

test("pixel comparison marks pixels above the channel threshold", () => {
  const baseline = new PNG({ width: 2, height: 1 });
  const candidate = new PNG({ width: 2, height: 1 });
  baseline.data.fill(255);
  candidate.data.fill(255);
  candidate.data[0] = 220;
  candidate.data[4] = 240;

  const result = createPixelDifference(PNG.sync.write(baseline), PNG.sync.write(candidate));
  const overlay = PNG.sync.read(result.overlay);

  assert.equal(result.changedPixels, 1);
  assert.equal(result.totalPixels, 2);
  assert.equal(result.percentage, 50);
  assert.equal(overlay.data[3], 150);
  assert.equal(overlay.data[7], 0);
});

test("pixel comparison rejects screenshots with different dimensions", () => {
  const baseline = PNG.sync.write(new PNG({ width: 1, height: 1 }));
  const candidate = PNG.sync.write(new PNG({ width: 2, height: 1 }));

  assert.throws(
    () => createPixelDifference(baseline, candidate),
    /different dimensions/
  );
});

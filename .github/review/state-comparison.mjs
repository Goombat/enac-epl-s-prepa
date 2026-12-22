export function compareStepState(step, baseline, candidate) {
  const expectedAbsentSides = Object.keys(step.expectedAbsent || {});
  if (expectedAbsentSides.length) {
    const absentSide = expectedAbsentSides[0];
    const presentSide = absentSide === "baseline" ? "candidate" : "baseline";
    const absentResult = absentSide === "baseline" ? baseline : candidate;
    const presentResult = presentSide === "baseline" ? baseline : candidate;
    if (expectedAbsentSides.length !== 1
      || absentResult.status !== "expected-absent"
      || presentResult.status !== "passed") {
      return {
        status: "unverified",
        verified: false,
        detail: "L’absence attendue et l’état présent n’ont pas été vérifiés des deux côtés."
      };
    }
    return {
      status: "verified",
      verified: true,
      kind: absentSide === "baseline" ? "addition" : "deletion",
      label: step.expectedAbsent[absentSide].text,
      detail: absentSide === "baseline"
        ? "Absent dans la version de référence et présent dans le candidat."
        : "Présent dans la version de référence et absent dans le candidat."
    };
  }

  if (!step.stateKey || baseline.status !== "passed" || candidate.status !== "passed") {
    return {
      status: "unverified",
      verified: false,
      detail: "Les contrôles ne confirment pas le même état dans les deux versions."
    };
  }
  return {
    status: "verified",
    verified: true,
    kind: "same-state",
    key: step.stateKey,
    detail: `Même état vérifié : ${step.stateKey}.`
  };
}

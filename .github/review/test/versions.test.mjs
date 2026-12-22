import assert from "node:assert/strict";
import test from "node:test";
import { parseRemoteRefs } from "../versions.mjs";

test("remote branch and annotated tag refs resolve to commit SHAs", () => {
  const refs = parseRemoteRefs([
    "1111111111111111111111111111111111111111\trefs/heads/main",
    "2222222222222222222222222222222222222222\trefs/tags/v1.0",
    "3333333333333333333333333333333333333333\trefs/tags/v1.0^{}"
  ].join("\n"));

  assert.deepEqual(refs, [
    { ref: "refs/heads/main", name: "main", kind: "branch", sha: "1111111111111111111111111111111111111111" },
    { ref: "refs/tags/v1.0", name: "v1.0", kind: "tag", sha: "3333333333333333333333333333333333333333" }
  ]);
});

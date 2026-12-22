import { spawnSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

function runGit(args, cwd) {
  const result = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }
  });
  if (result.status !== 0) {
    throw new Error(result.stderr.trim() || `git ${args.join(" ")} failed.`);
  }
  return result.stdout.trim();
}

export function parseRemoteRefs(output) {
  const refs = new Map();
  for (const line of output.split(/\r?\n/)) {
    const [sha, rawRef] = line.trim().split(/\s+/);
    if (!sha || !rawRef) continue;
    const peeled = rawRef.endsWith("^{}");
    const ref = peeled ? rawRef.slice(0, -3) : rawRef;
    const kind = ref.startsWith("refs/heads/")
      ? "branch"
      : ref.startsWith("refs/tags/")
        ? "tag"
        : null;
    if (!kind) continue;
    const name = ref.slice(kind === "branch" ? "refs/heads/".length : "refs/tags/".length);
    const existing = refs.get(ref);
    if (!existing || peeled) refs.set(ref, { ref, name, kind, sha });
  }
  return [...refs.values()].sort((a, b) =>
    a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name)
  );
}

async function selectRemote(remoteOutput, requestedRef) {
  if (requestedRef && /^[a-f0-9]{7,40}$/i.test(requestedRef)) {
    return { ref: requestedRef, name: requestedRef, kind: "commit", sha: requestedRef };
  }
  const refs = parseRemoteRefs(remoteOutput);
  if (!refs.length) throw new Error("No GitHub branches or tags were found on the configured remote.");
  if (requestedRef) {
    const selected = refs.find(item => item.ref === requestedRef
      || item.name === requestedRef
      || item.sha === requestedRef);
    if (!selected) throw new Error(`GitHub reference "${requestedRef}" was not found.`);
    return selected;
  }

  console.log("Select the GitHub version to compare against the current local working copy:");
  refs.forEach((item, index) => {
    console.log(`  ${index + 1}. ${item.name} (${item.kind}, ${item.sha.slice(0, 8)})`);
  });
  const prompt = createInterface({ input: stdin, output: stdout });
  try {
    const answer = await prompt.question("Baseline number or commit SHA: ");
    if (/^[a-f0-9]{7,40}$/i.test(answer.trim())) {
      return { ref: answer.trim(), name: answer.trim(), kind: "commit", sha: answer.trim() };
    }
    const index = Number(answer) - 1;
    if (!Number.isInteger(index) || index < 0 || index >= refs.length) {
      throw new Error("Choose one of the listed GitHub versions.");
    }
    return refs[index];
  } finally {
    prompt.close();
  }
}

export async function createGithubBaseline(repoRoot, requestedRef) {
  const remotes = runGit(["remote"], repoRoot).split(/\r?\n/).filter(Boolean);
  const remote = remotes.includes("origin") ? "origin" : remotes[0];
  if (!remote) throw new Error("No GitHub remote is configured for this repository.");
  const remoteOutput = runGit(["ls-remote", "--heads", "--tags", remote], repoRoot);
  const selected = await selectRemote(remoteOutput, requestedRef);
  const existing = selected.kind === "commit" ? spawnSync("git", ["rev-parse", "--verify", selected.ref + "^{commit}"], { cwd: repoRoot, encoding: "utf8" }) : null;
  let commit;
  if (existing?.status === 0) commit = existing.stdout.trim();
  else {
    runGit(["fetch", remote, selected.ref], repoRoot);
    commit = runGit(["rev-parse", "FETCH_HEAD^{commit}"], repoRoot);
  }
  const temporaryParent = await mkdtemp(path.join(tmpdir(), "enac-visual-review-"));
  const worktreePath = path.join(temporaryParent, "baseline");
  try {
    runGit(["worktree", "add", "--detach", worktreePath, commit], repoRoot);
  } catch (error) {
    await rm(temporaryParent, { recursive: true, force: true });
    throw error;
  }

  return {
    root: worktreePath,
    label: `${selected.name} · ${commit.slice(0, 8)}`,
    ref: selected.ref,
    commit,
    cleanup: async () => {
      const result = spawnSync("git", ["worktree", "remove", "--force", worktreePath], {
        cwd: repoRoot,
        encoding: "utf8"
      });
      if (result.status !== 0) {
        throw new Error(result.stderr.trim() || "Could not remove the temporary baseline worktree.");
      }
      await rm(temporaryParent, { recursive: true, force: true });
    }
  };
}

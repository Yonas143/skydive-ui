"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const os = require("node:os");
const path = require("node:path");
const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

const cli = path.resolve(__dirname, "../bin/skydive-ui.cjs");
const version = require("../package.json").version;
function setup(t) {
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "skydive-test-"));
  t.after(() => fs.rmSync(scratch, { recursive: true, force: true }));
  const home = path.join(scratch, "home folder");
  const project = path.join(scratch, "my project");
  fs.mkdirSync(home);
  fs.mkdirSync(project);
  const exec = (cmd, args, expected = 0) => {
    const result = spawnSync(process.execPath, [cmd, ...args], {
      cwd: project,
      encoding: "utf8",
      env: { ...process.env, HOME: home, USERPROFILE: home },
    });
    assert.equal(result.status, expected, result.stderr || result.stdout);
    return result.stdout + result.stderr;
  };
  const run = (...args) => exec(cli, args);
  const reject = (...args) => exec(cli, args, 1);
  const skill = (base, dir = ".agents") => path.join(base, dir, "skills", "skydive");
  return { home, project, run, reject, exec, skill };
}

test("help, version and dry run leave home and project empty", (t) => {
  const { home, project, run } = setup(t);
  assert.match(run("--help"), /--project/);
  assert.equal(run("--version").trim(), version);
  assert.equal(run("--dry-run", "--all").trim().split("\n").length, 3);
  run("install", "--project", "--agent=cursor", "--dry-run");
  assert.deepEqual(fs.readdirSync(home), []);
  assert.deepEqual(fs.readdirSync(project), []);
});

test("default copies the shared Codex skill and its working scripts only", (t) => {
  const { home, project, run, exec, skill } = setup(t);
  run();
  assert.deepEqual(fs.readdirSync(home), [".agents"]);
  assert.deepEqual(fs.readdirSync(project), []);
  const dest = skill(home);
  assert.match(fs.readFileSync(path.join(dest, "SKILL.md"), "utf8"), /name: skydive/);
  assert.match(exec(path.join(dest, "scripts/scan.cjs"), ["--help"]), /--narrow/);
  const summary = JSON.parse(
    exec(path.join(dest, "scripts/score.cjs"), ["--blank", "--html", "check.html"]),
  );
  assert.equal(summary.total.untested, 32);
  assert.equal(summary.total.score, null);
  assert.ok(fs.readFileSync(path.join(project, "check.html"), "utf8").includes("UI scoreboard"));
  assert.match(run("--agent", "agents", "--global"), /Already installed/);
});

test("repeated selectors deduplicate shared paths without writing other agents", (t) => {
  const { home, project, run } = setup(t);
  run("--project", "--agent=codex", "--agent", "agents", "--agent", "claude");
  assert.deepEqual(fs.readdirSync(home), []);
  assert.deepEqual(fs.readdirSync(project).sort(), [".agents", ".claude"]);
});

test("project --all creates three independent copies, then skips identical content", (t) => {
  const { home, project, run, skill } = setup(t);
  run("install", "--project", "--all");
  assert.deepEqual(fs.readdirSync(home), []);
  for (const dir of [".agents", ".claude", ".cursor"]) {
    assert.ok(fs.statSync(path.join(skill(project, dir), "SKILL.md")).isFile());
  }
  assert.equal(run("--all", "--project").split("Already installed").length - 1, 3);
});

test("preflights every selected destination before making any changes", (t) => {
  const { home, run, reject, skill } = setup(t);
  run("--agent", "cursor");
  const file = path.join(skill(home, ".cursor"), "SKILL.md");
  fs.writeFileSync(file, "My custom skill");
  assert.match(reject("--all"), /Existing files differ/);
  assert.equal(fs.readFileSync(file, "utf8"), "My custom skill");
  assert.deepEqual(fs.readdirSync(home), [".cursor"]);
});

test("rejects invalid flags, conflicting scopes and unknown agents without writing", (t) => {
  const { home, project, reject } = setup(t);
  for (const args of [
    ["--agent"],
    ["--agent", "unknown"],
    ["--agent", "../bad"],
    ["--force"],
    ["--project", "--global"],
    ["--all", "--agent", "cursor"],
  ])
    reject(...args);
  assert.deepEqual(fs.readdirSync(home), []);
  assert.deepEqual(fs.readdirSync(project), []);
});

test("refuses a symlink in a destination ancestor, including in dry run", (t) => {
  const { home, project, reject } = setup(t);
  fs.symlinkSync(home, path.join(project, ".agents"), "junction");
  assert.match(reject("--project"), /symlink/);
  assert.match(reject("--project", "--dry-run"), /symlink/);
  assert.deepEqual(fs.readdirSync(home), []);
});

test("refuses symlinks inside an existing installation", (t) => {
  const { home, project, run, reject, skill } = setup(t);
  run();
  fs.symlinkSync(project, path.join(skill(home), "other"), "junction");
  assert.match(reject("--global"), /symlink/);
  assert.deepEqual(fs.readdirSync(project), []);
});

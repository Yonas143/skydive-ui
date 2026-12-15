#!/usr/bin/env node
"use strict";

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { version } = require("../package.json");

const roots = new Map([
  ["codex", ".agents"],
  ["agents", ".agents"],
  ["claude", ".claude"],
  ["cursor", ".cursor"],
]);
const source = path.join(__dirname, "..", "skills", "skydive");

function help() {
  console.log(
    [
      "Skydive UI skill " + version,
      "",
      "Usage: skydive-ui [install] [--agent NAME ... | --all] [--global | --project] [--dry-run]",
      "",
      "  --agent NAME   codex (default), claude, cursor or agents. Repeat to select more.",
      "  --all          Install to all three distinct skill directories.",
      "  --global       Install under your home directory (default).",
      "  --project      Install under the current directory.",
      "  --dry-run      Check destinations and show the plan without writing files.",
      "  -h, --help     Show this help.",
      "  -v, --version  Show the installer version.",
      "",
      "  Codex and shared agents   .agents/skills/skydive",
      "  Claude Code               .claude/skills/skydive",
      "  Cursor                    .cursor/skills/skydive",
      "",
      "Existing files are never overwritten. Move a different version aside before upgrading.",
      "To try the skill, ask your agent to use Skydive to review the main UI flow.",
    ].join("\n"),
  );
}

function parse(args) {
  const selected = new Set();
  let all = false,
    dryRun = false,
    scope;
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "install" && !i) continue;
    if (arg === "--dry-run") dryRun = true;
    else if (arg === "--all") all = true;
    else if (arg === "--project" || arg === "--global") {
      if (scope && scope !== arg) throw Error("Choose --global or --project.");
      scope = arg;
    } else if (arg === "--agent" || arg.startsWith("--agent=")) {
      const name = arg === "--agent" ? args[++i] : arg.slice("--agent=".length);
      if (!roots.has(name)) throw Error("Choose --agent codex, claude, cursor or agents.");
      selected.add(name);
    } else throw Error("Unknown argument " + arg + ". Run with --help to see available options.");
  }
  if (all && selected.size) throw Error("Choose --all or individual --agent options.");
  const agents = all ? [...roots.keys()] : selected.size ? [...selected] : ["codex"];
  const base = scope === "--project" ? process.cwd() : os.homedir();
  if (!path.isAbsolute(base)) throw Error("Cannot locate the installation directory.");
  return { base, dirs: [...new Set(agents.map((name) => roots.get(name)))], dryRun };
}

// Read only regular files and real directories. This also rejects broken links.
function stat(file) {
  const entry = fs.lstatSync(file, { throwIfNoEntry: false });
  if (entry?.isSymbolicLink()) throw Error("Refusing to follow a symlink at " + file);
  return entry;
}

function directory(file) {
  const entry = stat(file);
  if (entry && !entry.isDirectory()) throw Error("Expected a directory at " + file);
  return Boolean(entry);
}

function contents(folder) {
  const files = new Map();
  function walk(relative) {
    for (const name of fs.readdirSync(path.join(folder, relative))) {
      const key = path.join(relative, name);
      const file = path.join(folder, key);
      const entry = stat(file);
      if (entry.isDirectory()) walk(key);
      else if (entry.isFile()) files.set(key, entry.size);
      else throw Error("Unexpected file type at " + file);
    }
  }
  directory(folder);
  walk("");
  return files;
}

function preflight(base, dir, files) {
  const parent = path.join(base, dir);
  const skills = path.join(parent, "skills");
  const target = path.join(skills, "skydive");
  const present = directory(parent) && directory(skills) && directory(target);
  if (present) {
    const current = contents(target);
    const same =
      current.size === files.size &&
      [...files].every(
        ([key, size]) =>
          current.get(key) === size &&
          fs.readFileSync(path.join(target, key)).equals(fs.readFileSync(path.join(source, key))),
      );
    if (!same)
      throw Error(
        "Existing files differ at " +
          target +
          ". Review and move that directory aside before installing. No files changed.",
      );
  }
  return { parent, skills, target, present };
}

function install({ parent, skills, target }) {
  for (const dir of [parent, skills]) {
    if (!directory(dir)) fs.mkdirSync(dir);
  }
  // Build the copy off to the side so agents never discover a partial skill.
  const staging = fs.mkdtempSync(path.join(skills, ".skydive-"));
  try {
    fs.cpSync(source, staging, { recursive: true, force: false, errorOnExist: true });
    if (stat(target)) throw Error("Destination appeared during install at " + target);
    fs.renameSync(staging, target);
  } catch (err) {
    fs.rmSync(staging, { recursive: true, force: true });
    throw err;
  }
}

function main(args) {
  if (args.includes("--help") || args.includes("-h")) return help();
  if (args.includes("--version") || args.includes("-v")) return console.log(version);
  const { base, dirs, dryRun } = parse(args);
  if (!directory(base)) throw Error("Installation directory does not exist at " + base);
  const files = contents(source);
  if (!files.has("SKILL.md")) throw Error("Missing bundled SKILL.md.");
  const plan = dirs.map((dir) => preflight(base, dir, files));
  for (const item of plan) {
    if (item.present) console.log("Already installed at " + item.target);
    else if (dryRun) console.log("Would install to " + item.target);
    else {
      install(item);
      console.log("Installed Skydive at " + item.target);
    }
  }
  if (!dryRun)
    console.log(
      "Start a new agent session and ask “Use Skydive to review my UI and build a scoreboard.”",
    );
}

try {
  main(process.argv.slice(2));
} catch (err) {
  console.error("Skydive: " + err.message);
  process.exitCode = 1;
}

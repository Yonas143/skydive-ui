# Skydive UI/UX skill for AI coding agents

Skydive is an independent UI/UX review skill for Codex, Claude Code and Cursor. It helps an AI coding agent test real tasks, identify design issues, suggest fixes and retest changes using 32 checks and an interactive scoreboard.

[Website](https://yonas143.github.io/skydive-ui/) · [GitHub](https://github.com/Yonas143/skydive-ui) · [UI/UX guides](https://yonas143.github.io/skydive-ui/guides/)

## How do I install Skydive?

Use Git and npm with Node.js >=18.3.0. Run one of these commands in your terminal.

- Codex or shared skills — `npx -y github:Yonas143/skydive-ui#v1.0.0`
- Claude Code — `npx -y github:Yonas143/skydive-ui#v1.0.0 --agent claude`
- Cursor — `npx -y github:Yonas143/skydive-ui#v1.0.0 --agent cursor`
- All three — `npx -y github:Yonas143/skydive-ui#v1.0.0 --all`

Add `--project` to install only in the current project. Add `--dry-run` to preview installation paths.

For manual installation, extract the [skill ZIP](https://yonas143.github.io/skydive-ui/downloads/skydive.zip) into your agent’s skills directory. The [npm package](https://github.com/Yonas143/skydive-ui/releases/download/v1.0.0/skydive-ui-skill-1.0.0.tgz) is also available from GitHub Releases.

## What should I ask my coding agent?

Start a new session in the project and try this prompt.

> Use Skydive to test whether a keyboard user can find an invoice and save a note in the demo app. Check that the note survives a reload. Show me the scoreboard, the first blocked step and a proposed fix. Leave the code unchanged.

[Sample scoreboard](https://yonas143.github.io/skydive-ui/scoreboard.html) · [Blank review](https://yonas143.github.io/skydive-ui/blank.html)

## Common questions

### What is the Skydive UI/UX skill?

Skydive is a free skill for Codex, Claude Code and Cursor. It gives your coding agent 32 design checks, a browser scanner and a scoreboard for auditing websites and apps. It helps the agent suggest code changes and retest the parts you ask it to fix.

### How do I run a UI/UX audit with an AI agent?

Install the skill, open your project in a fresh agent session and give it a task to try. For example, ask it to find an order and edit a delivery note with demo data. Request the failing step, a suggested fix and a repeatable test for each issue.

### Is this the Skydive app from OpenAI?

This is an independent community skill. It helps you design interfaces for people, OpenAI’s Skydive and other computer-use agents. It does not install or control OpenAI’s desktop feature. A browser test cannot certify performance in Skydive.

### Can I use it on an app or a screenshot?

Yes. Your agent can review a running web app, inspect an accessible native app or evaluate layouts from screenshots. Static images only support visual findings. Keyboard access and saved changes need a running interface.

### Do I need Playwright?

Only the optional browser scanner requires Playwright 1.51 or newer and Chromium. Your agent can also inspect the available browser or device directly. The HTML scoreboard runs offline in a browser.

### Does Skydive upload my project?

The installer copies files locally. The renderer has no network dependency. A browser scan loads the pages you specify and their normal resources. Your coding agent uses its own permissions and data settings. Review exported reports before sharing.

### How do I update or remove it?

Locate the skill folder shown in the installer above. To remove it, move that folder out of the skills directory. For an update, keep your existing copy as a backup and run the installer for the new release. Start a new session to pick up the change.

[Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [Complete guides](https://yonas143.github.io/skydive-ui/llms-full.txt)

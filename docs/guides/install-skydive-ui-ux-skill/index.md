# How do you install the Skydive UI/UX skill?

Choose your coding agent, run its NPX command and start a fresh session. Ask the agent to use Skydive to review one real task. You can also download the skill folder as a ZIP.

## [When should I use Skydive?](https://yonas143.github.io/skydive-ui/guides/install-skydive-ui-ux-skill/#when)

Use this independent skill when a screen looks finished but you need to know if people or computer-use agents can finish a task. It gives your coding agent design guidance, end-to-end test steps and a 32-check scoreboard. The agent needs a running preview or device to verify interactions.

Installing the skill adds review instructions and scripts. OpenAI’s Skydive desktop feature is separate. Your agent keeps its existing permissions.

## [Which NPX command do I run?](https://yonas143.github.io/skydive-ui/guides/install-skydive-ui-ux-skill/#npx)

Use Node.js 18.3 or later, npm with NPX and Git. Pick one command below. The installer fetches the versioned release from GitHub. By default it installs in your home directory, so you can use the skill across projects.

To install for one project, run the command in the project root with --project added. Use --all in place of an agent option for all three folders. Append --dry-run to preview destinations without copying the skill.

### Codex or shared agent skills

```
npx -y github:Yonas143/skydive-ui#v1.0.0
```

### Claude Code

```
npx -y github:Yonas143/skydive-ui#v1.0.0 --agent claude
```

### Cursor

```
npx -y github:Yonas143/skydive-ui#v1.0.0 --agent cursor
```

## [Can I install from a ZIP instead?](https://yonas143.github.io/skydive-ui/guides/install-skydive-ui-ux-skill/#zip)

Download the ZIP and extract the skydive folder, keeping the scripts, assets and references together. Move the folder into your agent’s skills directory. Check the final path for your agent below. For a project installation, replace ~ with the project root.

```
~/.agents/skills/skydive/SKILL.md
~/.claude/skills/skydive/SKILL.md
~/.cursor/skills/skydive/SKILL.md
```

[Download the Skydive skill ZIP](https://yonas143.github.io/skydive-ui/downloads/skydive.zip)

The first path is for Codex, the second for Claude Code and the third for Cursor. The instructions are readable without Node. Running the bundled scripts requires Node.

## [How do I know it worked?](https://yonas143.github.io/skydive-ui/guides/install-skydive-ui-ux-skill/#verify)

Start a new session and ask for a blank Skydive scoreboard. Open the HTML report. Look for eight areas, 32 untested checks and an empty score. Then try the prompt below in a project with a running demo.

If the agent cannot find the skill, check the directory and look for an extra nested skydive folder. If the installer reports different existing files, review and preserve your changes before moving that copy aside and retrying.

## Try this prompt

> Use Skydive to review the demo checkout on desktop and a narrow screen. Find where I can change a delivery note. Stop at order review, keep the code unchanged and show me the top three issues with evidence.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read the installation instructions on GitHub](https://github.com/Yonas143/skydive-ui#quick-start)

## Related guides

- [End-to-end UI testing with a coding agent](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/)
- [How to score a UI/UX audit with Skydive](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/install-skydive-ui-ux-skill/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

[![Skydive. Give your AI agent 32 UI checks to find where people get stuck, fix the code and retest the flow.](docs/media/skydive-ui-ux-skill.jpg)](https://yonas143.github.io/skydive-ui/)

# Skydive · UI/UX skill for Codex, Claude Code and Cursor

**[Website](https://yonas143.github.io/skydive-ui/) · [Download the skill ZIP](https://yonas143.github.io/skydive-ui/downloads/skydive.zip) · [Try the scoreboard](https://yonas143.github.io/skydive-ui/scoreboard.html) · [Design guidelines](skills/skydive/references/design.md) · [Release files](https://github.com/Yonas143/skydive-ui/releases/tag/v1.0.0)**

Skydive teaches a coding agent to review an interface by trying the jobs people actually do. Give it a goal, a project and a starting screen. It looks for steps where users hesitate, choose the wrong item, lose work or cannot tell whether an action succeeded. You get a prioritized list of fixes, the evidence behind them and an interactive report you can keep offline.

Use it while designing a screen, before releasing a new workflow or when a computer-use agent keeps getting stuck. It works with **Codex, Claude Code, Cursor** and tools that load compatible `SKILL.md` folders. The browser and device actions available depend on your agent and its permissions.

> This is an independent community skill. It is designed with human users and computer-use tools such as [OpenAI Skydive](https://help.openai.com/en/articles/20001745-using-skydive-on-your-mac) in mind. Installing it adds instructions and review tools to your coding agent. It does not install OpenAI's desktop feature or grant access to your screen.

## UI/UX guides and examples

[Search the 32 checks](https://yonas143.github.io/skydive-ui/#checks) or choose a question from the [guide library](https://yonas143.github.io/skydive-ui/guides/).

- [How do I design a UI that AI agents can navigate?](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/)
- [How do I test keyboard navigation in a dialog?](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/)
- [How do I test a complete task from start to finish?](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/)
- [How do I score an audit when some checks are untested?](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/)

Each guide has a Markdown copy. Use the [agent documentation index](https://yonas143.github.io/skydive-ui/llms.txt) to load individual topics or [read all the guides together](https://yonas143.github.io/skydive-ui/llms-full.txt).

## Quick start

Use Node.js 18.3 or later, npm with NPX, and Git. A current Node.js LTS release is recommended. Run **one** command for your preferred agent. The commands fetch this repository at the specified release tag.

| Destination | Command |
| --- | --- |
| Codex / shared skills | `npx -y github:Yonas143/skydive-ui#v1.0.0` |
| Claude Code | `npx -y github:Yonas143/skydive-ui#v1.0.0 --agent claude` |
| Cursor | `npx -y github:Yonas143/skydive-ui#v1.0.0 --agent cursor` |
| All three | `npx -y github:Yonas143/skydive-ui#v1.0.0 --all` |
| Only the current project | `npx -y github:Yonas143/skydive-ui#v1.0.0 --project --agent codex` |

If you already use the [skills CLI](https://www.skills.sh/yonas143/skydive-ui/skydive), you can install the current skill from GitHub with `npx skills add Yonas143/skydive-ui --skill skydive`. The commands above pin a specific release.

Start a fresh agent session in the project you want to review. Try this prompt.

> Use Skydive to test how a new customer finds an order and changes a delivery note. Check desktop and narrow screens, including keyboard navigation. Use demo data. Give me the UI scoreboard, evidence for blocked steps and the first three changes you recommend. Leave the code unchanged.

In Codex you can explicitly invoke `$skydive`. In clients that expose skills as slash commands, look for `/skydive`. An agent with source access can propose edits. A running preview or device is needed to verify behavior.

<details>
<summary><strong>Preview the install, use a package tarball or install manually</strong></summary>

### Preview and select a location

The default scope is your user account. `--project` puts the directories under the current working directory, so run it from the intended project root. Use `--dry-run` to inspect destinations without copying files. NPX may still fetch and cache the package.

```sh
npx -y github:Yonas143/skydive-ui#v1.0.0 --all --dry-run
npx -y github:Yonas143/skydive-ui#v1.0.0 --agent claude --agent cursor --project
```

| Agent | User installation | Project installation |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) or shared `--agent agents` | `~/.agents/skills/skydive` | `.agents/skills/skydive` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/skydive` | `.claude/skills/skydive` |
| [Cursor](https://cursor.com/docs/context/skills) | `~/.cursor/skills/skydive` | `.cursor/skills/skydive` |

The [installer](bin/skydive-ui.cjs) checks the selected destinations before copying. It skips an identical installation, stops if files differ and rejects symbolic links at the checked paths. It never runs as an npm postinstall hook. Project-level files can be committed if your team wants to share the same review instructions.

### Install without a Git clone

The [release](https://github.com/Yonas143/skydive-ui/releases/tag/v1.0.0) includes a standard npm tarball. You can run the package from its HTTPS address, or download it and run the local command from the containing folder.

```sh
npx -y https://github.com/Yonas143/skydive-ui/releases/download/v1.0.0/skydive-ui-skill-1.0.0.tgz --agent cursor
```

```sh
npx -y --package=./skydive-ui-skill-1.0.0.tgz skydive-ui --agent claude
```

If you prefer the npm CLI, install the versioned tarball and run its executable separately.

```sh
npm install --global https://github.com/Yonas143/skydive-ui/releases/download/v1.0.0/skydive-ui-skill-1.0.0.tgz
skydive-ui --all --dry-run
skydive-ui --all
```

This release is distributed through GitHub. The commands above do not require a public npm registry entry for the project.

### Manual ZIP installation

1. [Download skydive.zip](https://yonas143.github.io/skydive-ui/downloads/skydive.zip) and extract it. The archive contains a single folder named `skydive`.
2. Place that folder inside your agent's `skills` directory using the table above. For example, the result for Claude Code should be `~/.claude/skills/skydive/SKILL.md`. Avoid nesting an extra `skydive` folder.
3. Start a fresh session. Ask the agent to explain the Skydive rubric or create a blank scoreboard. The instructions can be read without Node. The included scripts require Node.

</details>

## Why a UI review needs a real task

A component test can show that a button clears a search. A person looking at a page still has to find the button, know which search it clears and understand what happened. For an agent following a spoken instruction, those same decisions have to be made from the screen and the controls available to it.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/audit-static.svg">
  <img src="docs/media/audit.gif" width="100%" alt="Illustration of check E1. Give an unnamed × button the name Clear search, then activate it and confirm that the query clears.">
</picture>

**Example.** A search field shows an × only after typing. The person who built it knows what it means. A keyboard user may never reach it. An agent selecting controls by name may find an unnamed button next to two other unnamed buttons. Adding a name is a start. The retest should also check that the query clears, the category stays selected and the expected results return.

```html
<button type="button" aria-label="Clear search" onclick="clearSearch()">
  <span aria-hidden="true">×</span>
</button>
```

Use your framework's usual event handling. If the action is uncommon or the consequence is unclear, give it visible text as well. A hidden label alone cannot help someone looking at the screen decide which action to take.

## How a review works

1. **Define success.** Start with a user goal, role and screen. “Change the date on draft 1042, leave 1043 alone and keep both unpublished” gives the agent a result it can verify. Specify allowed actions and where to stop.
2. **Observe the interface.** The agent first uses visible words, layout and state. It can compare what is visible with the names, roles and states exposed to keyboard and assistive tools.
3. **Exercise the workflow.** Where a safe preview exists, the agent tries the main task and a recovery case. It checks focus, retries, unnecessary steps, reloads and saved outcomes. It records the method and what it could not test.
4. **Trace the issue.** With code access, the agent looks for the component behind each symptom. A menu used on twelve screens may need one shared correction.
5. **Record evidence.** The agent creates a review JSON and renders it to a self-contained HTML scoreboard. A missing name or a small target is a lead until the context and the actual effect are checked.
6. **Fix and retest when requested.** Keep the original report, reproduce the failure, make a focused change, add an appropriate regression test and repeat the task under the same conditions. Check another use of any shared component that changed.

The skill provides the review method. The host agent supplies reasoning and the tools that operate the app. The optional scanner inspects rendered pages. The scoring script calculates results from reviewed evidence. Neither script independently runs an end-to-end agent session.

## What the 32 checks cover

Each area contains four checks. The [full rubric](skills/skydive/assets/checks.json) gives a design guideline and a test for every check. The [design guide](skills/skydive/references/design.md) includes examples of type scales, layout, form states, responsive behavior and platform conventions.

| Area | Four checks | A question to ask |
| --- | --- | --- |
| A · Visual hierarchy | Purpose, primary action, grouping, consistent components | Can I tell which workspace I'm in and what to do next? |
| B · Type and color | Reading order, text contrast, state cues, text scaling | Is the selected item still obvious without color? |
| C · Layout and spacing | Alignment, reflow, hit areas, obstruction and motion | Can I reach Save after the mobile keyboard opens? |
| D · Navigation and search | Destinations, filters, restoration, repeat tasks | Does clearing a filter still work after a reload? |
| E · Controls and forms | Action names, labels, correction, input alternatives | Can I correct one error without retyping valid fields? |
| F · Keyboard and focus | Focus visibility, traversal, dialogs, control state | Does Tab stay inside the active dialog and return on dismissal? |
| G · Feedback and recovery | Progress, empty results, persistence, failure recovery | Can I tell whether retrying a failed save is safe? |
| H · Agent navigation | Spoken intent, object identity, handoff, consequential actions | Can someone taking over identify the recipient before sending? |

## Read the scoreboard

[Open the example](https://yonas143.github.io/skydive-ui/scoreboard.html) · [Start blank](https://yonas143.github.io/skydive-ui/blank.html) · [View the example JSON](docs/example.json)

The **fictional Atlas invoice editor** illustrates the calculation. Its 17 passes, 4 friction results and 3 failures earn 19 points out of 24 reviewed checks. That rounds to **79/100**, with **24 of 31 applicable checks reviewed**. Seven remain untested and one is excluded. The Edit invoice dialog still blocks keyboard use, so it comes first in the repair list.

| Result | Points | Evidence needed |
| --- | --- | --- |
| Pass | 1 | A specific observed result within the stated scope |
| Friction | 0.5 | Completion with a detour, ambiguity or extra effort |
| Fail | 0 | A demonstrated failure and proposed correction |
| Untested | Excluded from score | The check remains visible in remaining coverage |
| N/A | Excluded from score and coverage | A reason the check does not apply to this scope |

The overall score uses all reviewed checks equally. Each area uses the same calculation within its own set. A dash means there is no score yet. A blocker can remain at any score. For a fair before-and-after comparison, use the same tasks, input methods and reviewed IDs. Keep changes in coverage separate.

Select an area or status to filter. Expand a result for its evidence, implementation guidance and suggested retest. Edit results as the work progresses. **Export** saves the current report as interactive HTML, JSON or a printout. Unsaved edits live in the page until you close it. The rubric is an independent assessment. Accessibility certification and actual Skydive performance require separate evaluations.

## Useful prompts

**Design before implementation**

> Use Skydive to design the invoice editor. Show the layout, control names, error states, narrow-screen behavior and keyboard order. Give me acceptance tests for saving a draft and canceling an edit.

**Audit without edits**

> Use Skydive to inspect this preview as a first-time visitor. Try finding an invoice by customer, clearing a search and returning from a detail page. Test pointer and keyboard separately. Record any retries. Return the scoreboard and leave all source files unchanged.

**Repair a confirmed blocker**

> Use Skydive to fix F3 in the invoice editor. Reproduce the focus problem first, add a regression test and check the other dialogs using that component. Keep unrelated code intact. Retest and show me what changed.

**Review a native app or mockup**

> Use Skydive to review these screens for a spoken request to rename a folder. Call out ambiguous targets, state and layout. Leave any behavior you cannot observe untested.

## Run the tools yourself

Use the installed path from the table above, or set `SKYDIVE_DIR` to the absolute path of `skills/skydive` in this checkout. The following examples use a POSIX shell.

### Scan a rendered website

From a trusted web project with Playwright or `@playwright/test` 1.51+ and a compatible Chromium binary, run the following against safe routes in your local preview.

```sh
SKYDIVE_DIR="$HOME/.agents/skills/skydive"
node "$SKYDIVE_DIR/scripts/scan.cjs" --narrow --ready "main" \
  http://localhost:3000/ http://localhost:3000/invoices > scan.json
```

Use a selector that becomes visible when your screen is ready. Each URL is opened in a fresh context at 1440 × 900. The optional narrow run uses 390 × 844. This is a browser viewport test. Actual touch, native screen readers, and software keyboards require separate testing.

The [scanner](skills/skydive/scripts/scan.cjs) compares rendered controls and Chromium accessibility names. It can flag hidden or ambiguous controls, repeated names, covered centers, small targets and modal focus. It returns indices and geometry without printing form values or page text as normal findings. Pages still execute their ordinary scripts and network requests. Use safe test pages and keep secrets out of URLs.

For a dialog, menu, authenticated test session or state that only appears after typing, use the exported `inspect(page)` inside an approved Chromium test. See [the UI testing guide](skills/skydive/references/testing.md). Inspect frames, custom drawing, shadow trees, keyboard behavior and motion separately. A successful scan means the sample ran. It does not establish that a task passed.

### Render a report

Run these commands from this repository. The renderer needs only Node.js. It refuses to overwrite an existing report.

```sh
node skills/skydive/scripts/score.cjs docs/example.json --html my-example.html
node skills/skydive/scripts/score.cjs --blank --html my-review.html
```

For your own review, open the blank page, edit the scope and enter observations. Export JSON for future retesting. You can also write a review file using the [schema and worked example](skills/skydive/references/scoreboard.md). Use a unique output name for each run.

```sh
node skills/skydive/scripts/score.cjs review.json --html reviewed.html
```

Scanner output and review JSON have different purposes. Review the flagged controls in context before assigning any result. Missing IDs remain untested.

## Scope, privacy and care

- Use demo accounts and disposable records for write tests. Stop at review before real payments, messages, deletion or publishing unless the user specifically authorizes the action.
- The local installer and scoring script do not send review data to a hosted Skydive service. NPX downloads the package. The optional scanner loads the requested pages. Your agent and its integrations follow their own permissions and data policies.
- HTML and JSON exports contain the evidence you enter. Remove names, account details, credentials and sensitive source locations before sharing.
- A screenshot supports a visual assessment. It cannot establish focus behavior, saved state or a successful user journey. Identify browser automation, native-device testing and an actual computer-use agent run separately.

## Troubleshooting and maintenance

| Symptom | Next step |
| --- | --- |
| Skill missing in the agent | Check the destination with `--dry-run`, look for `skydive/SKILL.md`, check the active project root and start a fresh session. |
| GitHub shorthand fails | Use the HTTPS release tarball or manual ZIP instructions above. |
| Existing files differ | Compare your local changes. Move the old folder aside, install the desired release and reapply your edits deliberately. |
| Browser scan is incomplete | Check the HTTP status, redirect, login state and readiness selector. Retry the known state in an approved test session. |
| No score appears | Record evidence for at least one applicable check. A completely untested review has no numeric score. |
| Want to remove the skill | Move the installed `skydive` folder out of each selected skills directory. Restart your agent. If you also installed the CLI globally, run `npm uninstall --global skydive-ui-skill`. |

### Repository map

- [Skill entry point](skills/skydive/SKILL.md) and [discovery metadata](skills/skydive/agents/openai.yaml)
- [Installer](bin/skydive-ui.cjs) and [tests](tests)
- [Scoring script](skills/skydive/scripts/score.cjs) and [offline template](skills/skydive/assets/scoreboard.html)
- [Static site](docs) and [sample generator](tools/build.cjs)

Run `npm test` to check the installer, reports, guide links and search metadata. Run `npm run build` to refresh the example scoreboard, blank board, score preview, reduced-motion illustration, guides, Markdown, structured data and sitemap. Serve `docs/` with a local static web server to preview the landing page.

The bundled typefaces are [Archivo](docs/media/archivo-license.txt) and [DM Sans](docs/media/dm-sans-license.txt). The cursor artwork was generated for this project. Questions and reproducible issues are welcome in [GitHub Issues](https://github.com/Yonas143/skydive-ui/issues).

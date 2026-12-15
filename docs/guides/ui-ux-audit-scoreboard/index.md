# How do you score a UI/UX audit?

Skydive gives one point for a pass, half a point for friction and zero for a failure. Divide the points by the number of reviewed checks, multiply by 100 and round once. Always show coverage and blockers alongside the score.

## [What counts as reviewed?](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/#evidence)

Choose the task, screens, role, devices and inputs before testing. For each check, record the worst result you verified in that sample. A pass needs evidence. Friction means a person got there after a detour or uncertainty. A failure means the check broke down.

Leave a check untested when you lack access or evidence. It still counts toward the coverage target. Exclude a check as inapplicable only when it falls outside the stated task, and record why.

## [What does 79 out of 100 mean?](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/#example)

In the fictional Atlas invoice review, 17 checks pass, four show friction and three fail. That gives 19 points across 24 reviewed checks. The example excludes one check and leaves seven untested, so coverage is 24 of 31 applicable checks.

```
(17 + 4 × 0.5 + 3 × 0) ÷ 24 × 100 ≈ 79
```

[Inspect the Atlas example scoreboard](https://yonas143.github.io/skydive-ui/scoreboard.html)

One failure blocks keyboard users from reaching Save draft. Fix that before polishing the spacing. The score describes this sample of checks. It cannot predict an agent’s success rate or certify accessibility.

## [How do I create an offline report?](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/#report)

Open the blank scoreboard. Expand a check, choose Record result and describe what you observed. Add a fix and a retest for each issue. Use Export before closing the tab to keep a new HTML or JSON copy. Edits stay in memory until you export.

[Open a blank UI/UX scoreboard](https://yonas143.github.io/skydive-ui/blank.html)

If you already have a completed review.json file, run this command from its folder. The example uses a user-level Codex installation and a fresh output filename. The renderer expects a scored review with evidence. Raw scanner results need human or agent review first.

### Render a saved review

```
node "$HOME/.agents/skills/skydive/scripts/score.cjs" review.json --html scoreboard.html
```

## [How do I compare two reviews?](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/#retest)

Keep the original report and repeat the same task, conditions and check IDs after the fix. Compare the same reviewed set in both reports. List newly tested checks separately so wider coverage does not hide a regression.

## Try this prompt

> Use Skydive to score the invoice editor. Report each keyboard blocker, show reviewed and applicable counts, and explain the evidence for each failure. Export a separate report after the retest.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read the scoring rules and review JSON example](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/scoreboard.md)

## Related guides

- [Keyboard navigation and dialog focus checklist](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/)
- [End-to-end UI testing with a coding agent](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

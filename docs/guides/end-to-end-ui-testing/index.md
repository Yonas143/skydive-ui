# How do you run an end-to-end UI test with an AI agent?

Give the agent a goal and a safe starting point. Let it find the controls, complete the task and verify the result after reopening the screen. Check a similar item too, so a change to the wrong record cannot pass.

## [What makes a useful test task?](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/#setup)

In a disposable local demo, create two drafts named Atlas. Make one due Friday and the other due Monday. Ask the agent to rename Friday’s draft to “May report” and keep both unpublished. Avoid giving click-by-click directions on the first attempt.

Record the starting screen, role, window size, expected change and things that must stay unchanged. For a live send, purchase or deletion, choose a test environment or stop at a clearly defined review step.

## [Which paths should the agent exercise?](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/#exercise)

Start with the visible UI. Count detours, repeated searches and any hints the agent needs. Repeat the important steps with the keyboard and at a narrow width. In a separate run, simulate an invalid title or a failed save and check that the draft survives.

A rendered web scan can suggest where to look. Skydive’s optional Chromium scanner loads the pages you name without scripting clicks or submissions. A clean scan still leaves the save and recovery paths untested.

## [What proves that the right draft changed?](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/#assertions)

After saving, reload the list. Check the Friday title, its draft status and the Monday row. Here is a Playwright assertion example for a test that has already edited the Friday draft and returned to the list. Adapt the row labels to your fixture.

```
await page.reload()
const rows = page.getByRole('row')
const friday = rows.filter({ hasText: 'Friday' })
const monday = rows.filter({ hasText: 'Monday' })
await expect(friday).toContainText('May report')
await expect(friday).toContainText('Draft')
await expect(monday).toContainText('Atlas')
await expect(monday).toContainText('Draft')
```

Keep both the original prompt and the regression test. The first checks whether someone can discover the route. The second verifies the same expected result on future builds.

## [How do I verify a fix?](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/#fix)

Reproduce the failure before changing the component. After the edit, restore the fixture, repeat the original goal and test a nearby flow that uses the same component. State where the test ran and name any mocked integrations. Label browser automation and direct Skydive use separately.

## Try this prompt

> Use Skydive in the local demo. Rename the Atlas draft due Friday to May report and leave it unpublished. Reopen the list and show that Monday’s draft is unchanged. Report the test method, retries and anything you could not verify.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read the complete testing guide and scanner instructions](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/testing.md)

## Related guides

- [How to design a UI for AI agents and people](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/)
- [How to score a UI/UX audit with Skydive](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

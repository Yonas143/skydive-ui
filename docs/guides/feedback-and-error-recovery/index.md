# What should a UI show when a save fails?

Say what happened, what the app kept and how to recover. Preserve the draft. If the server may have saved it before the connection dropped, check the stored result before offering another attempt.

## [Should the user retry or check the draft?](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/#example)

A confirmed rejection and a lost connection can look identical. If the server rejected the update, show “Draft 1042 was not saved. Your edits are still here.” Offer a retry after the problem clears.

If the outcome is unknown, show “We couldn’t confirm the save.” Offer a way to check the current version while preserving the local text. In a test environment, simulate both failures and verify that only one final update is stored.

## [G1 · Progress feedback](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/#G1)

Acknowledge activation immediately. Show pending work near the action, provide feedback for slow steps and prevent duplicate commits.

**Try it** Delay a response in a disposable test. Check that the pending state is visible and repeat activation cannot duplicate the result.

## [G2 · Empty results](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/#G2)

Distinguish an empty collection from no matches, loading and failure. Explain what happened and provide a relevant next step.

**Try it** Trigger a no-match or empty state. Read the message and use its recovery action. Check the immediate result.

## [G3 · Success & persistence](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/#G3)

Confirm what changed and keep the outcome available after temporary notices disappear. Make saved work easy to find again.

**Try it** Verify the intended result by returning to the same item or reopening the app. Check that a save survives reload.

## [G4 · Failure recovery](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/#G4)

Keep work intact after a failure. Explain which step failed, whether anything changed, and how to retry or resume safely.

**Try it** Simulate a failed save or offline state. Confirm the draft survives and a retry or cancellation leaves a predictable result.

## Try this prompt

> Use Skydive in the local demo. Delay a save, then simulate a confirmed rejection. Verify that the note survives. Retry once and reopen the same draft to check that the saved note appears exactly once.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Navigation, search and filter UX checklist](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/)
- [End-to-end UI testing with a coding agent](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

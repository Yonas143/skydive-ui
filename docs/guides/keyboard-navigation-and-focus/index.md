# How do you test keyboard navigation in a dialog?

Open a modal with the keyboard. Track focus forward and backward, activate its controls and dismiss it. Focus should move inside on open, stay inside while the modal is active and return to a useful control on close.

## [Why does Tab skip the edit form?](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/#example)

In the fictional Atlas review, Edit opens an invoice dialog but leaves focus on the list behind it. Pressing Tab moves to the next row. A person using a pointer can still save, so a pointer-only test misses the blocker.

Give the dialog its visible heading as a name. Put focus on the first useful element and keep background controls out of the modal’s tab sequence. Close with Escape and confirm that the original Edit button regains focus.

## [F1 · Visible focus](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/#F1)

Give the focused element a strong, unobscured indicator. Distinguish focus from selection. Preserve native focus styling unless there is an effective replacement.

**Try it** Use Tab without a mouse. Locate focus at each stop, including links, icon controls and fields under sticky bars.

## [F2 · Traversal & activation](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/#F2)

Follow a logical focus order. Use platform roles with standard Enter, Space and arrow behavior. Keep unrelated background controls out of the active route.

**Try it** Move forward and backward through a screen and activate controls using the keyboard. Check composite widgets using the expected keys.

## [F3 · Dialog focus](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/#F3)

Name the dialog from its heading, move focus into it, contain modal navigation and restore focus to the opener on dismissal.

**Try it** Open the modal, press Tab and Shift+Tab, then Escape if supported. Check where focus lands each time.

## [F4 · Control state](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/#F4)

Expose selected, expanded, checked, busy and disabled state consistently to people and accessibility tools. Use native state where possible.

**Try it** Change a selection or open a menu. Compare visual changes with the exposed role and state before and after.

## Try this prompt

> Use Skydive to open draft 1042 from the list using only the keyboard. Reach Save draft without submitting. Trace Tab and Shift+Tab, dismiss the dialog and name the control that now has focus.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Accessible buttons and form labels checklist](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/)
- [How to score a UI/UX audit with Skydive](https://yonas143.github.io/skydive-ui/guides/ui-ux-audit-scoreboard/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

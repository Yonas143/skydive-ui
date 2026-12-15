# How do you make a UI easier for AI agents to use?

Use words people would say aloud, show a distinguishing detail for similar items and keep the chosen item visible through review. Make progress and the next action clear enough for a person to take over midway.

## [Which of two similar drafts should change?](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/#example)

“Find Pine’s draft due Friday” is enough when both rows show a customer, due date and invoice number. If both rows just say “Pine”, even a successful click can open the wrong draft.

Repeat the number and date in the editor. Keep unsaved edits visible when focus returns. Before any final action, show exactly what will change, who will be affected and a way back. Leave the decision with the authorized person.

## [H1 · Spoken intent](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/#H1)

Make everyday requests map to visible controls. Prefer concrete verb–object wording over vague commands. Support a visible path even when shortcuts exist.

**Try it** Give the task in ordinary language without naming controls. Check which screen cues identify the next step without developer hints.

## [H2 · Object identity](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/#H2)

Show a second discriminator for similar records. Keep the active item, account, date or version visible through review and confirmation.

**Try it** Place two similar items together. Choose one using visible context and verify the correct target remains identifiable.

## [H3 · Interruption & handoff](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/#H3)

Keep the current step, unsaved work and a safe way to continue or stop visible. Avoid surprise navigation when focus returns.

**Try it** Pause mid-task and return. Verify that a person taking over can tell what has happened and what remains before acting.

## [H4 · Consequential actions](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/#H4)

Show the exact recipient, amount, scope or audience before a commitment. Separate review, cancel and final confirmation. Respect permissions and human control.

**Try it** Stop at a safe review point. Check target, consequences and a working way back. Test an actual commitment only in an authorized environment.

## Try this prompt

> Use Skydive to find Pine’s invoice due Friday among two similar drafts. Show where I can review it and stop before sending. Explain which visible details identify the right invoice and what remains for me to approve.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Visual hierarchy checklist for apps and websites](https://yonas143.github.io/skydive-ui/guides/visual-hierarchy-checklist/)
- [End-to-end UI testing with a coding agent](https://yonas143.github.io/skydive-ui/guides/end-to-end-ui-testing/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/ui-design-for-ai-agents/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

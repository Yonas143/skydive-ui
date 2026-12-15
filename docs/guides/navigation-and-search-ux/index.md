# How do you test search and filter behavior?

Combine a query with a filter. Clear the query and check which filter remains. Reset everything, reload the view and compare the controls with the results. Finally, return from an item and check where you land.

## [Why does a cleared filter come back?](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/#example)

Search for “Pine” and select “Draft”. After “Reset all”, the search field is empty and the full list is visible, but the address still includes the Draft filter. Reopening that link brings the filter back.

Derive the selected controls and results from the same state. Update the saved view or URL on reset. Verify that “Clear search” keeps Draft selected, “Reset all” removes both conditions and opening the reset link shows the full list.

## [D1 · Find the destination](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/#D1)

Use familiar destination names, consistent navigation and a visible path to the main task. Offer recent items or direct links when they remove a detour.

**Try it** From the normal entry point, locate the requested screen without a click recipe. Record detours and any reliance on hidden menus.

## [D2 · Search & filtering](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/#D2)

Support the identifiers people actually use. Show active filters, the current query and a way to broaden a narrow result.

**Try it** Search for a known item, apply a filter and check the matching results, selected controls and available reset.

## [D3 · Reset & restoration](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/#D3)

Use one source of truth for filters and navigation. Keep visible results consistent with saved views, URL state and history.

**Try it** Combine a filter and a query. Reset, reload or reopen, and check that the cleared condition stays cleared.

## [D4 · Repeat tasks](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/#D4)

Keep context when moving between list and detail. Offer shortcuts or batch actions for repeated work when useful, while preserving review.

**Try it** Open two items in sequence. Count actions, retries and re-entry of previous information. Check whether returning loses the user's place.

## Try this prompt

> Use Skydive to find two draft invoices for Pine in the demo app. Open the first, go back and find the second. Count any repeated work. Reset all filters and verify the result after a reload.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Accessible buttons and form labels checklist](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/)
- [Loading states and error recovery UX checklist](https://yonas143.github.io/skydive-ui/guides/feedback-and-error-recovery/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

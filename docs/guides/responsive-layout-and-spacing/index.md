# How do you test a responsive layout?

Repeat one task at wide and narrow widths, then resize while content loads. Check whether the final field, its error message and the action you need stay within reach. Measure the full clickable area of small icons.

## [Can you reach the last field on a phone?](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/#example)

A checkout looks fine in a narrow browser screenshot. On a phone, focusing “Delivery note” opens the keyboard. A sticky order summary now hides the final line and the validation message.

Make room for the summary in the scrolling region or let the summary scroll with the form. With the keyboard open on a real device or simulator, enter a long note and correct an error. Stop at review. Record a narrow desktop window as a separate test.

## [C1 · Alignment](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/#C1)

Align headings, fields, rows and actions to common edges. Use a small spacing scale. Keep repeated card dimensions predictable without hiding content.

**Try it** Compare two adjacent groups and a repeated row. Check gutters, baselines, label-to-control spacing and accidental gaps.

## [C2 · Responsive layout](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/#C2)

Reflow around the content. Let toolbars wrap or expose an obvious overflow menu. Preserve the main task when a sidebar collapses.

**Try it** Compare wide and narrow windows. Look for page-wide sideways scrolling, cut-off labels, unreachable columns and missing actions.

## [C3 · Target spacing](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/#C3)

Give frequent controls an adequate hit area and space from competing actions. Enlarge the hit area around a small icon without distorting it.

**Try it** Inspect the clickable rectangle and neighboring targets. Check the whole label, spacing and exceptions before flagging a size issue.

## [C4 · Obstruction & motion](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/#C4)

Keep actions stable as data arrives. Reserve space for images and banners. Avoid covering controls with sticky UI, floating tools or the on-screen keyboard.

**Try it** Scroll and resize during a delayed load. Check the last field and action, reduced motion and whether a target moves under the pointer.

## Try this prompt

> Use Skydive to compare the checkout at 1440 and 390 pixels. Try a long address and delayed product images. Show which controls move or disappear. Stop before placing an order.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [UI typography and color contrast checklist](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/)
- [Accessible buttons and form labels checklist](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

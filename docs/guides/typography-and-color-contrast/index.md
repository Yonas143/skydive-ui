# How do you check UI text and color contrast?

Read the screen in order, measure text contrast against the actual background, then remove color and enlarge the text. The same labels, numbers and states should still be understandable.

## [Can you tell which invoice is paid?](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/#example)

A desktop table shows “Draft” and “Paid” next to amber and green dots. Its narrow layout hides the words. In a grayscale screenshot both invoices now look alike, even if every visible letter has good contrast.

Keep each short status label next to its invoice. Let the due date wrap onto a second line. Measure the rendered text and surface in each theme, including any opacity. Then try a long customer name and 200% text size.

## [B1 · Reading order](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/#B1)

Use a clear type scale to separate titles, section labels, body copy and metadata. Align columns of numbers and retain meaningful units.

**Try it** Read the screen at its normal size. Check whether labels, supporting copy and key values are distinguishable without zoom.

## [B2 · Text contrast](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/#B2)

Keep functional text readable on the actual background, including muted descriptions, placeholders and image overlays. Check each theme in scope.

**Try it** Measure representative foreground and background pairs, including their opacity. Compare unrounded ratios with the applicable thresholds.

## [B3 · State cues](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/#B3)

Use a checkmark, border, icon or words when color conveys selection, validation or status. Give required shape and state cues enough contrast.

**Try it** Remove hue mentally or in a grayscale view. Verify the selected item and any error, and measure necessary boundaries against adjacent colors.

## [B4 · Text scaling](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/#B4)

Allow labels and messages to wrap as text grows. Avoid fixed-height text boxes and cropped numbers. Use the platform's scalable text styles.

**Try it** Try 200% text size on the web or a large native text setting. Check wrapping, overlap, clipped descenders and access to actions.

## Try this prompt

> Use Skydive to compare the invoice list at normal and enlarged text sizes. Check whether I can distinguish paid invoices without color. Record the actual color pairs you measure and leave unavailable measurements untested.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Responsive layout and spacing checklist](https://yonas143.github.io/skydive-ui/guides/responsive-layout-and-spacing/)
- [Keyboard navigation and dialog focus checklist](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/typography-and-color-contrast/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

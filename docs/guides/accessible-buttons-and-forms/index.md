# How do you label buttons and form fields?

Name buttons for the action they perform, keep field labels visible after entry and connect each label to its control. Verify that a person using the keyboard can reach, identify and operate every control.

## [What does the × beside a search field do?](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/#example)

A small × appears when a visitor types a query. It could close the search panel, remove a filter or erase the text. Give the button a specific name such as “Clear search”. Show the words when the meaning is unclear.

```
<label for="customer">Customer</label>
<input id="customer" type="search">
<button type="button" aria-label="Clear search">
  <span aria-hidden="true">×</span>
</button>
```

This markup supplies the names. Connect the button to the app’s query reset, return focus to the input when the button disappears and verify that unrelated filters stay active.

## [E1 · Action names](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/#E1)

Give controls clear, speakable names that include their visible words. Give icon buttons an accessible name and make unfamiliar actions visible as text.

**Try it** Compare the visible label with the platform name. Find each control by role and name, including controls that appear after typing.

## [E2 · Field labels](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/#E2)

Keep labels visible after entry. Show units, constraints and required choices near the field. Provide programmatic associations and appropriate input types.

**Try it** Fill representative fields. Check that you can still identify the meaning of each value and that its name matches the visible label.

## [E3 · Correction & retry](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/#E3)

Describe errors beside their fields, identify the first problem and preserve valid input. Explain how to proceed when an action is unavailable.

**Try it** Submit safe invalid data in a test environment. Check the error, focus, retained values and successful correction.

## [E4 · Input alternatives](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/#E4)

Allow typing, paste and autofill where appropriate. Provide an accessible alternative to custom gestures, dragging and hover-only interactions.

**Try it** Complete the same step without precise pointing. Check conventional input behavior or the equivalent platform command.

## Try this prompt

> Use Skydive to find the customer search by label. Enter Pine, select Draft and clear only the search using the keyboard. Check the remaining filter, matches and focus location.

[Install Skydive](https://yonas143.github.io/skydive-ui/#install)

[Read Skydive’s UI design guidelines](https://github.com/Yonas143/skydive-ui/blob/main/skills/skydive/references/design.md)

## Related guides

- [Keyboard navigation and dialog focus checklist](https://yonas143.github.io/skydive-ui/guides/keyboard-navigation-and-focus/)
- [Navigation, search and filter UX checklist](https://yonas143.github.io/skydive-ui/guides/navigation-and-search-ux/)

[Read this page on the web](https://yonas143.github.io/skydive-ui/guides/accessible-buttons-and-forms/) · [Skydive UI skill](https://yonas143.github.io/skydive-ui/) · [Documentation index](https://yonas143.github.io/skydive-ui/llms.txt) · [GitHub repository](https://github.com/Yonas143/skydive-ui)

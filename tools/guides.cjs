"use strict";

// Build readable HTML and Markdown from the same content, including the skill's own tests.
const fs = require("node:fs");
const path = require("node:path");
const areas = require("../skills/skydive/assets/checks.json");
const { version, homepage } = require("../package.json");
const repo = "https://github.com/Yonas143/skydive-ui";
const source = repo + "/blob/main/skills/skydive/";
const guidesURL = homepage + "guides/";
const image = homepage + "media/skydive-ui-ux-skill.jpg";
const out = path.resolve(__dirname, "../docs/guides");
const cli = "npx -y github:Yonas143/skydive-ui#v" + version;

const checklist = [
  {
    id: "A",
    slug: "visual-hierarchy-checklist",
    title: "Visual hierarchy checklist for apps and websites",
    description: "Check whether someone can identify a screen, spot its main action and match each control to the right item. Try a draft editor example.",
    question: "How do you test visual hierarchy in a UI?",
    answer: "Show someone a screen without explaining it. Ask what they’re looking at, which action comes next and which item that action affects. If two answers seem equally likely, check the labels, spacing and emphasis.",
    example: "Which draft will this button save?",
    scenario: "Imagine a customer workspace with a list of drafts on the left and an editor on the right. The editor says “Details” and the page has two identical “Save” buttons. Even a bright, perfectly legible button can leave the target unclear.",
    change: "Put “Draft 1042” and the customer name above the editor. Keep “Save draft” inside that group. If the list has its own saved view, label that action “Save filters” and keep it beside the filters.",
    prompt: "Use Skydive to review a screenshot of the invoice editor. Identify the selected draft, the primary action and anything that could be mistaken for it. Flag what you need a running app to verify.",
    next: ["B", "H"]
  },
  {
    id: "B",
    slug: "typography-and-color-contrast",
    title: "UI typography and color contrast checklist",
    description: "Test the reading order, text contrast, status cues and text scaling of a screen. Learn how to keep invoice status legible on a narrow card.",
    question: "How do you check UI text and color contrast?",
    answer: "Read the screen in order, measure text contrast against the actual background, then remove color and enlarge the text. The same labels, numbers and states should still be understandable.",
    example: "Can you tell which invoice is paid?",
    scenario: "A desktop table shows “Draft” and “Paid” next to amber and green dots. Its narrow layout hides the words. In a grayscale screenshot both invoices now look alike, even if every visible letter has good contrast.",
    change: "Keep each short status label next to its invoice. Let the due date wrap onto a second line. Measure the rendered text and surface in each theme, including any opacity. Then try a long customer name and 200% text size.",
    prompt: "Use Skydive to compare the invoice list at normal and enlarged text sizes. Check whether I can distinguish paid invoices without color. Record the actual color pairs you measure and leave unavailable measurements untested.",
    next: ["C", "F"]
  },
  {
    id: "C",
    slug: "responsive-layout-and-spacing",
    title: "Responsive layout and spacing checklist",
    description: "Check a responsive page for clipped actions, crowded tap targets and layout shifts. Try a narrow checkout with a sticky footer and an on-screen keyboard.",
    question: "How do you test a responsive layout?",
    answer: "Repeat one task at wide and narrow widths, then resize while content loads. Check whether the final field, its error message and the action you need stay within reach. Measure the full clickable area of small icons.",
    example: "Can you reach the last field on a phone?",
    scenario: "A checkout looks fine in a narrow browser screenshot. On a phone, focusing “Delivery note” opens the keyboard. A sticky order summary now hides the final line and the validation message.",
    change: "Make room for the summary in the scrolling region or let the summary scroll with the form. With the keyboard open on a real device or simulator, enter a long note and correct an error. Stop at review. Record a narrow desktop window as a separate test.",
    prompt: "Use Skydive to compare the checkout at 1440 and 390 pixels. Try a long address and delayed product images. Show which controls move or disappear. Stop before placing an order.",
    next: ["B", "E"]
  },
  {
    id: "D",
    slug: "navigation-and-search-ux",
    title: "Navigation, search and filter UX checklist",
    description: "Test search, active filters, Back navigation and reset behavior. Catch filters that silently return after a page reload or an app restart.",
    question: "How do you test search and filter behavior?",
    answer: "Combine a query with a filter. Clear the query and check which filter remains. Reset everything, reload the view and compare the controls with the results. Finally, return from an item and check where you land.",
    example: "Why does a cleared filter come back?",
    scenario: "Search for “Pine” and select “Draft”. After “Reset all”, the search field is empty and the full list is visible, but the address still includes the Draft filter. Reopening that link brings the filter back.",
    change: "Derive the selected controls and results from the same state. Update the saved view or URL on reset. Verify that “Clear search” keeps Draft selected, “Reset all” removes both conditions and opening the reset link shows the full list.",
    prompt: "Use Skydive to find two draft invoices for Pine in the demo app. Open the first, go back and find the second. Count any repeated work. Reset all filters and verify the result after a reload.",
    next: ["E", "G"]
  },
  {
    id: "E",
    slug: "accessible-buttons-and-forms",
    title: "Accessible buttons and form labels checklist",
    description: "Name icon buttons, associate labels with inputs and test form errors. See how to make a clear-search control usable by keyboard and by name.",
    question: "How do you label buttons and form fields?",
    answer: "Name buttons for the action they perform, keep field labels visible after entry and connect each label to its control. Verify that a person using the keyboard can reach, identify and operate every control.",
    example: "What does the × beside a search field do?",
    scenario: "A small × appears when a visitor types a query. It could close the search panel, remove a filter or erase the text. Give the button a specific name such as “Clear search”. Show the words when the meaning is unclear.",
    code: '<label for="customer">Customer</label>\n<input id="customer" type="search">\n<button type="button" aria-label="Clear search">\n  <span aria-hidden="true">×</span>\n</button>',
    change: "This markup supplies the names. Connect the button to the app’s query reset, return focus to the input when the button disappears and verify that unrelated filters stay active.",
    prompt: "Use Skydive to find the customer search by label. Enter Pine, select Draft and clear only the search using the keyboard. Check the remaining filter, matches and focus location.",
    next: ["F", "D"]
  },
  {
    id: "F",
    slug: "keyboard-navigation-and-focus",
    title: "Keyboard navigation and dialog focus checklist",
    description: "Test Tab order, visible focus, keyboard activation and modal dismissal. Trace a lost focus indicator from an Edit button through a dialog and back.",
    question: "How do you test keyboard navigation in a dialog?",
    answer: "Open a modal with the keyboard. Track focus forward and backward, activate its controls and dismiss it. Focus should move inside on open, stay inside while the modal is active and return to a useful control on close.",
    example: "Why does Tab skip the edit form?",
    scenario: "In the fictional Atlas review, Edit opens an invoice dialog but leaves focus on the list behind it. Pressing Tab moves to the next row. A person using a pointer can still save, so a pointer-only test misses the blocker.",
    change: "Give the dialog its visible heading as a name. Put focus on the first useful element and keep background controls out of the modal’s tab sequence. Close with Escape and confirm that the original Edit button regains focus.",
    prompt: "Use Skydive to open draft 1042 from the list using only the keyboard. Reach Save draft without submitting. Trace Tab and Shift+Tab, dismiss the dialog and name the control that now has focus.",
    next: ["E", "score"]
  },
  {
    id: "G",
    slug: "feedback-and-error-recovery",
    title: "Loading states and error recovery UX checklist",
    description: "Design useful messages for loading, empty results, failed saves and success. Test whether a draft survives an interruption without creating a duplicate.",
    question: "What should a UI show when a save fails?",
    answer: "Say what happened, what the app kept and how to recover. Preserve the draft. If the server may have saved it before the connection dropped, check the stored result before offering another attempt.",
    example: "Should the user retry or check the draft?",
    scenario: "A confirmed rejection and a lost connection can look identical. If the server rejected the update, show “Draft 1042 was not saved. Your edits are still here.” Offer a retry after the problem clears.",
    change: "If the outcome is unknown, show “We couldn’t confirm the save.” Offer a way to check the current version while preserving the local text. In a test environment, simulate both failures and verify that only one final update is stored.",
    prompt: "Use Skydive in the local demo. Delay a save, then simulate a confirmed rejection. Verify that the note survives. Retry once and reopen the same draft to check that the saved note appears exactly once.",
    next: ["D", "test"]
  },
  {
    id: "H",
    slug: "ui-design-for-ai-agents",
    title: "How to design a UI for AI agents and people",
    description: "Make apps easier for computer-use agents to navigate with clear action names, distinct records, visible progress and a safe handoff before confirmation.",
    question: "How do you make a UI easier for AI agents to use?",
    answer: "Use words people would say aloud, show a distinguishing detail for similar items and keep the chosen item visible through review. Make progress and the next action clear enough for a person to take over midway.",
    example: "Which of two similar drafts should change?",
    scenario: "“Find Pine’s draft due Friday” is enough when both rows show a customer, due date and invoice number. If both rows just say “Pine”, even a successful click can open the wrong draft.",
    change: "Repeat the number and date in the editor. Keep unsaved edits visible when focus returns. Before any final action, show exactly what will change, who will be affected and a way back. Leave the decision with the authorized person.",
    prompt: "Use Skydive to find Pine’s invoice due Friday among two similar drafts. Show where I can review it and stop before sending. Explain which visible details identify the right invoice and what remains for me to approve.",
    next: ["A", "test"]
  }
];

const tutorials = [
  {
    id: "install",
    slug: "install-skydive-ui-ux-skill",
    title: "Install Skydive for Codex, Claude Code or Cursor",
    name: "Install the UI/UX skill",
    description: "Set up the Skydive UI/UX skill with NPX or a ZIP file. Choose a global or project installation, check the folder and run your first review.",
    question: "How do you install the Skydive UI/UX skill?",
    answer: "Choose your coding agent, run its NPX command and start a fresh session. Ask the agent to use Skydive to review one real task. You can also download the skill folder as a ZIP.",
    sections: [
      {
        anchor: "when", heading: "When should I use Skydive?",
        text: "Use this independent skill when a screen looks finished but you need to know if people or computer-use agents can finish a task. It gives your coding agent design guidance, end-to-end test steps and a 32-check scoreboard. The agent needs a running preview or device to verify interactions.",
        more: "Installing the skill adds review instructions and scripts. OpenAI’s Skydive desktop feature is separate. Your agent keeps its existing permissions."
      },
      {
        anchor: "npx", heading: "Which NPX command do I run?",
        text: "Use Node.js 18.3 or later, npm with NPX and Git. Pick one command below. The installer fetches the versioned release from GitHub. By default it installs in your home directory, so you can use the skill across projects.",
        snippets: [
          ["Codex or shared agent skills", cli],
          ["Claude Code", cli + " --agent claude"],
          ["Cursor", cli + " --agent cursor"]
        ],
        more: "To install for one project, run the command in the project root with --project added. Use --all in place of an agent option for all three folders. Append --dry-run to preview destinations without copying the skill."
      },
      {
        anchor: "zip", heading: "Can I install from a ZIP instead?",
        text: "Download the ZIP and extract the skydive folder, keeping the scripts, assets and references together. Move the folder into your agent’s skills directory. Check the final path for your agent below. For a project installation, replace ~ with the project root.",
        code: "~/.agents/skills/skydive/SKILL.md\n~/.claude/skills/skydive/SKILL.md\n~/.cursor/skills/skydive/SKILL.md",
        link: ["Download the Skydive skill ZIP", homepage + "downloads/skydive.zip"],
        more: "The first path is for Codex, the second for Claude Code and the third for Cursor. The instructions are readable without Node. Running the bundled scripts requires Node."
      },
      {
        anchor: "verify", heading: "How do I know it worked?",
        text: "Start a new session and ask for a blank Skydive scoreboard. Open the HTML report. Look for eight areas, 32 untested checks and an empty score. Then try the prompt below in a project with a running demo.",
        more: "If the agent cannot find the skill, check the directory and look for an extra nested skydive folder. If the installer reports different existing files, review and preserve your changes before moving that copy aside and retrying."
      }
    ],
    prompt: "Use Skydive to review the demo checkout on desktop and a narrow screen. Find where I can change a delivery note. Stop at order review, keep the code unchanged and show me the top three issues with evidence.",
    reference: ["Read the installation instructions on GitHub", repo + "#quick-start"],
    next: ["test", "score"]
  },
  {
    id: "score",
    slug: "ui-ux-audit-scoreboard",
    title: "How to score a UI/UX audit with Skydive",
    name: "Score a UI/UX audit",
    description: "Calculate a UI/UX score from passes, friction and failures. See how coverage and blockers change the meaning of a score, then export an offline report.",
    question: "How do you score a UI/UX audit?",
    answer: "Skydive gives one point for a pass, half a point for friction and zero for a failure. Divide the points by the number of reviewed checks, multiply by 100 and round once. Always show coverage and blockers alongside the score.",
    sections: [
      {
        anchor: "evidence", heading: "What counts as reviewed?",
        text: "Choose the task, screens, role, devices and inputs before testing. For each check, record the worst result you verified in that sample. A pass needs evidence. Friction means a person got there after a detour or uncertainty. A failure means the check broke down.",
        more: "Leave a check untested when you lack access or evidence. It still counts toward the coverage target. Exclude a check as inapplicable only when it falls outside the stated task, and record why."
      },
      {
        anchor: "example", heading: "What does 79 out of 100 mean?",
        text: "In the fictional Atlas invoice review, 17 checks pass, four show friction and three fail. That gives 19 points across 24 reviewed checks. The example excludes one check and leaves seven untested, so coverage is 24 of 31 applicable checks.",
        code: "(17 + 4 × 0.5 + 3 × 0) ÷ 24 × 100 ≈ 79",
        more: "One failure blocks keyboard users from reaching Save draft. Fix that before polishing the spacing. The score describes this sample of checks. It cannot predict an agent’s success rate or certify accessibility.",
        link: ["Inspect the Atlas example scoreboard", homepage + "scoreboard.html"]
      },
      {
        anchor: "report", heading: "How do I create an offline report?",
        text: "Open the blank scoreboard. Expand a check, choose Record result and describe what you observed. Add a fix and a retest for each issue. Use Export before closing the tab to keep a new HTML or JSON copy. Edits stay in memory until you export.",
        link: ["Open a blank UI/UX scoreboard", homepage + "blank.html"],
        more: "If you already have a completed review.json file, run this command from its folder. The example uses a user-level Codex installation and a fresh output filename. The renderer expects a scored review with evidence. Raw scanner results need human or agent review first.",
        snippets: [["Render a saved review", 'node "$HOME/.agents/skills/skydive/scripts/score.cjs" review.json --html scoreboard.html']]
      },
      {
        anchor: "retest", heading: "How do I compare two reviews?",
        text: "Keep the original report and repeat the same task, conditions and check IDs after the fix. Compare the same reviewed set in both reports. List newly tested checks separately so wider coverage does not hide a regression."
      }
    ],
    prompt: "Use Skydive to score the invoice editor. Report each keyboard blocker, show reviewed and applicable counts, and explain the evidence for each failure. Export a separate report after the retest.",
    reference: ["Read the scoring rules and review JSON example", source + "references/scoreboard.md"],
    next: ["F", "test"]
  },
  {
    id: "test",
    slug: "end-to-end-ui-testing",
    title: "End-to-end UI testing with a coding agent",
    name: "Test a workflow end to end",
    description: "Give your coding agent a realistic task, test keyboard and recovery paths, then verify the outcome after reload. Includes a Playwright regression test example.",
    question: "How do you run an end-to-end UI test with an AI agent?",
    answer: "Give the agent a goal and a safe starting point. Let it find the controls, complete the task and verify the result after reopening the screen. Check a similar item too, so a change to the wrong record cannot pass.",
    sections: [
      {
        anchor: "setup", heading: "What makes a useful test task?",
        text: "In a disposable local demo, create two drafts named Atlas. Make one due Friday and the other due Monday. Ask the agent to rename Friday’s draft to “May report” and keep both unpublished. Avoid giving click-by-click directions on the first attempt.",
        more: "Record the starting screen, role, window size, expected change and things that must stay unchanged. For a live send, purchase or deletion, choose a test environment or stop at a clearly defined review step."
      },
      {
        anchor: "exercise", heading: "Which paths should the agent exercise?",
        text: "Start with the visible UI. Count detours, repeated searches and any hints the agent needs. Repeat the important steps with the keyboard and at a narrow width. In a separate run, simulate an invalid title or a failed save and check that the draft survives.",
        more: "A rendered web scan can suggest where to look. Skydive’s optional Chromium scanner loads the pages you name without scripting clicks or submissions. A clean scan still leaves the save and recovery paths untested."
      },
      {
        anchor: "assertions", heading: "What proves that the right draft changed?",
        text: "After saving, reload the list. Check the Friday title, its draft status and the Monday row. Here is a Playwright assertion example for a test that has already edited the Friday draft and returned to the list. Adapt the row labels to your fixture.",
        code: [
          "await page.reload()",
          "const rows = page.getByRole('row')",
          "const friday = rows.filter({ hasText: 'Friday' })",
          "const monday = rows.filter({ hasText: 'Monday' })",
          "await expect(friday).toContainText('May report')",
          "await expect(friday).toContainText('Draft')",
          "await expect(monday).toContainText('Atlas')",
          "await expect(monday).toContainText('Draft')"
        ].join("\n"),
        more: "Keep both the original prompt and the regression test. The first checks whether someone can discover the route. The second verifies the same expected result on future builds."
      },
      {
        anchor: "fix", heading: "How do I verify a fix?",
        text: "Reproduce the failure before changing the component. After the edit, restore the fixture, repeat the original goal and test a nearby flow that uses the same component. State where the test ran and name any mocked integrations. Label browser automation and direct Skydive use separately."
      }
    ],
    prompt: "Use Skydive in the local demo. Rename the Atlas draft due Friday to May report and leave it unpublished. Reopen the list and show that Monday’s draft is unchanged. Report the test method, retries and anything you could not verify.",
    reference: ["Read the complete testing guide and scanner instructions", source + "references/testing.md"],
    next: ["H", "score"]
  }
];


const hub = {
  title: "UI/UX guides for coding agents",
  description: "Explore Skydive’s UI/UX skill for Codex, Claude Code and Cursor. Get 32 design checks, end-to-end testing examples and a practical scoring guide."
};
const html = value => String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const quote = value => JSON.stringify(value).replaceAll("<","\\u003c");
const url = item => guidesURL + (item.slug ? item.slug + "/" : "");
const linkMD = ([label, href]) => `[${label}](${href})`;
const arrow = '<svg class="arrow" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>';
const link = ([label, href]) => `<a class="line" href="${html(href)}">${html(label)} ${arrow}</a>`;
const formatLinks = '<div class="formats"><a class="md" type="text/markdown" href="./index.md">View Markdown ' + arrow + '</a><button type="button" hidden>Copy Markdown</button><span role="status"></span></div>';
const articles = checklist.concat(tutorials);
for (const entry of checklist) {
  const area = areas.find(area => area.checks[0].id[0] === entry.id);
  entry.name = area.name;
  entry.sections = [
    {anchor: "example", heading: entry.example, text: entry.scenario, code: entry.code, more: entry.change},
    ...area.checks.map(c => ({anchor: c.id, check: true, heading: c.title, text: c.guide, test: c.test}))
  ];
  entry.reference = ["Read Skydive’s UI design guidelines", source + "references/design.md"];
}

function page(item, body) {
  const article = Boolean(item.slug);
  const home = article ? "../../" : "../";
  const prefix = article ? "../" : "./";
  const canonical = url(item);
  const title = html(item.title + " | Skydive");
  const description = html(item.description);
  const trail = [["Skydive", homepage], ["UI/UX guides", guidesURL]];
  if (article) trail.push([item.title, canonical]);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: trail.map(([name, item], index) => ({"@type":"ListItem", position: index + 1, name, item}))
      },
      {
        "@type": article ? "Article" : "CollectionPage",
        url: canonical,
        name: item.title,
        headline: item.question || item.title,
        description: item.description,
        image,
        inLanguage: "en",
        ...(article ? { mainEntityOfPage: canonical, articleSection: item.name, isPartOf: {"@id":guidesURL} }
          : { "@id":guidesURL, hasPart: articles.map(a => ({"@type":"Article", name:a.title, url:url(a)})) })
      }
    ]
  };
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" type="text/markdown" title="Markdown" href="${canonical}index.md">
  <meta property="og:type" content="${article ? "article" : "website"}">
  <meta property="og:site_name" content="Skydive">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" href="${home}media/mark.svg" type="image/svg+xml">
  <link rel="preload" href="${home}media/sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${prefix}guides.css">
  <script src="${prefix}guides.js" defer></script>
  <script type="application/ld+json">${quote(schema)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <a href="${home}" class="brand" aria-label="Skydive home"><svg viewBox="0 0 40 32" width="36" height="32" aria-hidden="true"><path fill="currentColor" d="M0 0 20 9 40 0 35.8 9.7 20 17 4.2 9.7Z M5.8 15.8 20 22l14.2-6.2-4.4 10.1L20 30.7l-9.8-4.8Z"/></svg>Skydive</a>
  <nav aria-label="Main"><a href="${home}#checks">Explore checks</a><a href="${prefix}"${article ? "" : ' aria-current="page"'}>Guides</a><a href="${home}scoreboard.html">Scoreboard</a></nav>
  <div class="actions"><a href="${repo}">GitHub</a><a href="${home}#install" class="install">Install</a></div>
</header>
<main id="main">
${body}
</main>
<footer>
  <a href="${home}">Skydive home</a>
  <a href="${prefix}">All guides</a>
  <a href="${home}#checks">Explore checks</a>
  <a href="${home}scoreboard.html">Scoreboard</a>
  <a href="${repo}">GitHub</a>
  <a href="${home}llms.txt">llms.txt</a>
</footer>
</body>
</html>
`;
}

function section(s) {
  const snippets = s.snippets || [];
  return `<section id="${s.anchor}">
    <h2><a href="#${s.anchor}">${s.check ? '<span class="id">' + s.anchor + '</span> ' : ''}${html(s.heading)}</a></h2>
    <p>${html(s.text)}</p>
    ${s.test ? '<p class="test"><strong>Try it</strong> ' + html(s.test) + '</p>' : ''}
    ${s.code ? '<pre><code>' + html(s.code) + '</code></pre>' : ''}
    ${s.link ? link(s.link) : ''}
    ${s.more ? '<p>' + html(s.more) + '</p>' : ''}
    ${snippets.map(([label, code]) => `<h3>${html(label)}</h3><pre><code>${html(code)}</code></pre>`).join("\n")}
  </section>`;
}

function renderGuide(item, related) {
  const toc = item.sections.map(s => `<a href="#${s.anchor}">${s.check ? s.anchor + ' · ' : ''}${html(s.heading)}</a>`).join("\n    ");
  return `<article>
  <div class="crumbs">
    <nav aria-label="Breadcrumb"><a href="../">Guides</a><span aria-hidden="true">/</span>${html(item.name)}</nav>
    ${formatLinks}
  </div>
  <h1>${html(item.question)}</h1>
  <p class="lead">${html(item.answer)}</p>
  <div class="columns">
  <nav class="toc" aria-label="In this guide">
    <strong>In this guide</strong>
    ${toc}
    <a href="#prompt">Agent prompt</a>
  </nav>
  <div class="body">
  ${item.sections.map(section).join("\n  ")}
  <section id="prompt" class="prompt">
    <h2>Try this prompt</h2>
    <blockquote>${html(item.prompt)}</blockquote>
    <a href="../../#install">Install Skydive <span>${arrow}</span></a>
  </section>
  ${link(item.reference)}
  <section class="related">
    <h2>Related guides</h2>
    ${related.map(a => link([a.title, "../" + a.slug + "/"])).join("\n    ")}
  </section>
  </div>
  </div>
</article>`;
}

function markdownFooter(item) {
  return [
    ["Read this page on the web", url(item)],
    ["Skydive UI skill", homepage],
    ["Documentation index", homepage + "llms.txt"],
    ["GitHub repository", repo]
  ].map(linkMD).join(" · ") + "\n";
}

function markdownGuide(item, related) {
  const code = value => "```\n" + value + "\n```";
  const content = ["# " + item.question, item.answer];
  for (const s of item.sections) {
    const heading = (s.check ? s.anchor + " · " : "") + s.heading;
    content.push("## " + linkMD([heading, url(item) + "#" + s.anchor]), s.text);
    if (s.test) content.push("**Try it** " + s.test);
    if (s.code) content.push(code(s.code));
    if (s.link) content.push(linkMD(s.link));
    if (s.more) content.push(s.more);
    for (const [label, value] of s.snippets || []) content.push("### " + label, code(value));
  }
  content.push("## Try this prompt", "> " + item.prompt, linkMD(["Install Skydive", homepage + "#install"]),
    linkMD(item.reference), "## Related guides",
    related.map(a => "- " + linkMD([a.title, url(a)])).join("\n"), markdownFooter(item));
  return content.join("\n\n");
}


function renderHub() {
  const tutorialsHTML = tutorials.map((a, i) => `<a href="./${a.slug}/">
      <span aria-hidden="true">0${i+1} ${arrow}</span><h3>${html(a.name)}</h3><p>${html(a.description)}</p>
    </a>`).join("\n    ");
  const checklistHTML = checklist.map(a => `<a href="./${a.slug}/">
      <span class="id">${a.id}</span><div><h3>${html(a.name)}</h3><p>${html(a.question)}</p></div>${arrow}
    </a>`).join("\n    ");
  return `<div class="intro">
  <h1>UI/UX guides for <span>coding agents<svg viewBox="0 0 160 18" aria-hidden="true"><path d="M4 14Q64 -2 154 9" fill="none" stroke="#91ef31" stroke-width="7" stroke-linecap="round"/></svg></span></h1>
  <p class="lead">Use Skydive to check how people and AI agents navigate your app. Start with a task or explore all 32 design checks.</p>
  ${formatLinks}
</div>
<div class="directory">
  <section id="tutorials">
    <h2>Get started</h2>
    <div class="cards">
    ${tutorialsHTML}
    </div>
  </section>
  <section id="checklist">
    <h2>UI design checklist</h2>
    <div class="topics">
    ${checklistHTML}
    </div>
  </section>
</div>`;
}

function markdownHub() {
  const entries = group => group.map(a => "- " + linkMD([a.title, url(a) + "index.md"]) + " — " + a.description).join("\n");
  return ["# " + hub.title, hub.description, "## Get started", entries(tutorials),
    "## UI design checklist", entries(checklist), markdownFooter(hub)].join("\n\n");
}

function write(item, body, md) {
  const folder = path.join(out, item.slug || "");
  fs.mkdirSync(folder, {recursive:true});
  fs.writeFileSync(path.join(folder, "index.html"), page(item, body).replaceAll(/^[ \t]+$/gm, "").replaceAll(/\n{2,}/g, "\n"));
  fs.writeFileSync(path.join(folder, "index.md"), md);
}

for (const item of articles) {
  const related = item.next.map(id => articles.find(a => a.id === id));
  write(item, renderGuide(item, related), markdownGuide(item, related));
}
write(hub, renderHub(), markdownHub());

module.exports = articles.map(({slug, title, description}) => ({slug, title, description}));

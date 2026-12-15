"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { homepage, version, name, engines } = require("../package.json");

const docs = path.resolve(__dirname, "../docs");
const read = file => fs.readFileSync(path.join(docs, file), "utf8");
const write = (file, content) => fs.writeFileSync(path.join(docs, file), content);
const repo = "https://github.com/Yonas143/skydive-ui";
const overview = "Skydive is an independent UI/UX review skill for Codex, Claude Code and Cursor. It helps an AI coding agent test real tasks, identify design issues, suggest fixes and retest changes using 32 checks and an interactive scoreboard.";

// Read only the questions and answers visible in the homepage FAQ.
function extractFAQ(html) {
  const section = html.match(/<section\b[^>]*\bid=["']faq["'][^>]*>([\s\S]*?)<\/section>/i)?.[1];
  if (!section) throw Error("Missing homepage FAQ");
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’" };
  const plain = fragment => fragment.replace(/<svg\b[\s\S]*?<\/svg>/gi, "")
    .replace(/<br\s*\/?>|<\/p>/gi, " ").replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|apos|nbsp|rsquo|#\d+|#x[0-9a-fA-F]+);/g,
      (_, key) => entities[key] ?? String.fromCodePoint(Number(key.slice(1).replace(/^x/, "0x"))))
    .replace(/\s+/g, " ").trim();
  const questions = [...section.matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/gi)]
    .map(([, question, answer]) => ({ question: plain(question), answer: plain(answer) }));
  if (!questions.length || questions.length !== (section.match(/<details\b/gi) || []).length
    || questions.some(q => !q.question || !q.answer)) throw Error("Missing FAQ question or answer");
  return questions;
}

function withSchema(html, faq) {
  const block = /<!--SCHEMA-->[\s\S]*?<!--END-SCHEMA-->/;
  if (!block.test(html)) throw Error("Missing schema markers");
  const website = { "@id": homepage + "#website" };
  const skill = { "@id": homepage + "#skill" };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", ...website, name: "Skydive UI", url: homepage, inLanguage: "en" },
      {
        "@type": "SoftwareApplication", ...skill, name: "Skydive", alternateName: "Skydive UI/UX Skill",
        url: homepage, sameAs: repo, description: overview, softwareVersion: version,
        author: { "@type": "Person", name: "Yonas143", url: "https://github.com/Yonas143" },
        image: homepage + "media/skydive-ui-ux-skill.jpg", applicationCategory: "DeveloperApplication",
        downloadUrl: homepage + "downloads/skydive.zip", installUrl: homepage + "#install",
        isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
      },
      {
        "@type": "FAQPage", "@id": homepage + "#faq", url: homepage + "#faq",
        name: "Common questions about Skydive", isPartOf: website, about: skill, inLanguage: "en",
        mainEntity: faq.map(({ question, answer }) => ({
          "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer }
        }))
      }
    ]
  };
  const json = JSON.stringify(schema, null, 2).replaceAll("<", "\\u003c");
  return html.replace(block, () => '<!--SCHEMA-->\n  <script type="application/ld+json">\n' + json +
    '\n  </script>\n  <!--END-SCHEMA-->');
}

module.exports = function discovery(guides) {
  const html = read("index.html");
  const faq = extractFAQ(html);
  const updated = withSchema(html, faq);
  const command = "npx -y github:Yonas143/skydive-ui#v" + version;
  const tarball = repo + "/releases/download/v" + version + "/" + name + "-" + version + ".tgz";
  const pages = [
    { slug: "", title: "Skydive UI/UX guides", description: "Browse the design checklist and testing guides." },
    ...guides
  ].map(({ slug, title, description }) => {
    if (slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw Error("Invalid guide slug " + slug);
    const route = "guides/" + (slug ? slug + "/" : "");
    return { route, title, description, markdown: read(route + "index.md").trim() };
  });
  const urls = [homepage, ...pages.map(p => homepage + p.route)];
  if (new Set(urls).size !== urls.length) throw Error("Duplicate sitemap URL");

  const home = [
    "# Skydive UI/UX skill for AI coding agents", "", overview, "",
    "[Website](" + homepage + ") · [GitHub](" + repo + ") · [UI/UX guides](" + homepage + "guides/)", "",
    "## How do I install Skydive?", "",
    "Use Git and npm with Node.js " + engines.node + ". Run one of these commands in your terminal.", "",
    "- Codex or shared skills — `" + command + "`",
    "- Claude Code — `" + command + " --agent claude`",
    "- Cursor — `" + command + " --agent cursor`",
    "- All three — `" + command + " --all`", "",
    "Add `--project` to install only in the current project. Add `--dry-run` to preview installation paths.", "",
    "For manual installation, extract the [skill ZIP](" + homepage + "downloads/skydive.zip) into your agent’s skills directory. The [npm package](" + tarball + ") is also available from GitHub Releases.", "",
    "## What should I ask my coding agent?", "",
    "Start a new session in the project and try this prompt.", "",
    "> Use Skydive to test whether a keyboard user can find an invoice and save a note in the demo app. Check that the note survives a reload. Show me the scoreboard, the first blocked step and a proposed fix. Leave the code unchanged.", "",
    "[Sample scoreboard](" + homepage + "scoreboard.html) · [Blank review](" + homepage + "blank.html)", "",
    "## Common questions", "",
    ...faq.flatMap(({ question, answer }) => ["### " + question, "", answer, ""]),
    "[Documentation index](" + homepage + "llms.txt) · [Complete guides](" + homepage + "llms-full.txt)", ""
  ].join("\n");

  const index = [
    "# Skydive UI", "", "> " + overview, "",
    "## Getting started", "",
    "- [Overview, installation and answers](" + homepage + "index.md)",
    "- [Code and releases](" + repo + ")",
    "- [All documentation in one file](" + homepage + "llms-full.txt)", "",
    "## Guides", "",
    ...pages.map(p => "- [" + p.title + "](" + homepage + p.route + "index.md) — " + p.description), ""
  ].join("\n");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(url => "  <url><loc>" + url + "</loc></url>"), "</urlset>", ""
  ].join("\n");

  write("sitemap.xml", xml);
  write("index.md", home);
  write("llms.txt", index);
  write("llms-full.txt", [home.trim(), ...pages.map(p => p.markdown)].join("\n\n---\n\n") + "\n");
  write("index.html", updated);
};

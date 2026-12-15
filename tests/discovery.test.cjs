const test = require("node:test");
const assert = require("node:assert/strict");
const {readFileSync, existsSync} = require("node:fs");
const {join} = require("node:path");
const {homepage} = require("../package.json");
const checks = require("../skills/skydive/assets/checks.json").flatMap(a=>a.checks);
const folder = join(__dirname,"../docs");
const read = file=>readFileSync(join(folder,file),"utf8");
const home = read('index.html');
const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);

test("Every public guide and the homepage have matching HTML, Markdown, metadata and local links",()=>{
  assert.equal(urls.length,13);
  assert.equal(new Set(urls).size, urls.length);
  const titles = new Set(), descriptions = new Set();
  const index = read("llms.txt"), full = read("llms-full.txt");
  for(const url of urls){
    assert.ok(url.startsWith(homepage) && url.endsWith('/'),url);
    const base=url.slice(homepage.length);
    const page=read(base+"index.html");
    const markdown=read(base+"index.md").trim();
    assert.ok(page.includes('rel="canonical" href="'+url+'"'),url);
    assert.ok(page.includes('type="text/markdown"'),url);
    titles.add(page.match(/<title>(.+)<\/title>/)[1]);
    descriptions.add(page.match(/name="description" content="([^"]+)"/)[1]);
    assert.ok(index.includes(url+'index.md') && full.includes(markdown),url);
    const graphs = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    assert.ok(graphs.length,url);
    graphs.forEach(m=>JSON.parse(m[1]));
    for (const [,href] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
      const dest = new URL(href.replaceAll('&amp;', '&'),url);
      if(!dest.href.startsWith(homepage))continue;
      const route=dest.pathname.slice(new URL(homepage).pathname.length);
      const file=dest.pathname.endsWith('/') ? route+'index.html' : route;
      assert.ok(existsSync(join(folder,file)),url+" → "+file);
      if(dest.hash && file.endsWith(".html"))assert.ok(read(file).includes('id="'+dest.hash.slice(1)+'"'),dest.href);
    }
  }
  assert.equal(titles.size,urls.length);
  assert.equal(descriptions.size,urls.length);
});

test("Each audit check is directly linked to the correct test from the home page",()=>{
  for(const {id,guide,test:instruction} of checks){
    const link = home.match(new RegExp('href="\\./(guides/[^"]+/)#'+id+'"'));
    assert.ok(link,id);
    const page=read(link[1]+'index.md');
    assert.ok(page.includes(guide) && page.includes(instruction),id);
  }
});

test("Structured answers match visible FAQs",()=>{
  const data = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const questions=data['@graph'].find(n=>n['@type']==='FAQPage').mainEntity;
  const body=home.slice(home.indexOf('<section id="faq"'));
  for(const q of questions){
    assert.ok(body.includes(q.name));
    assert.ok(body.includes(q.acceptedAnswer.text));
  }
});

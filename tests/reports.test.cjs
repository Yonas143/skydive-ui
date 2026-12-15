const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {score,validate,render,areas} = require('../skills/skydive/scripts/score.cjs');
const sample = require('../docs/example.json');
const docs = file => readFileSync(join(__dirname,'../docs',file),'utf8');
test('example totals, scope, exclusions and blocker stay in sync with the website',()=>{
  const review=validate(areas,sample);
  const {total,groups,rows}=score(areas,review);
  assert.equal(rows.length,32);
  assert.equal(groups.length,8);
  assert.equal(total.tested,24);
  assert.equal(total.applicable,31);
  assert.equal(total.score,79);
  assert.equal(total.blockers,1);
  assert.equal(docs('scoreboard.html'),render(review));
  assert.ok(docs('index.html').includes(total.tested+' of '+total.applicable+' checks reviewed'));
});
test('untested reviews show no score, even in the blank download',()=>{
  const blank=validate(areas,{...sample,checks:{}});
  const total=score(areas,blank).total;
  assert.equal(total.score,null);
  assert.equal(total.untested,32);
  assert.equal(total.tested,0);
  const data=JSON.parse(docs('blank.html').split('<script id="payload" type="application/json">')[1].split('</script>')[0]);
  assert.deepEqual(data.review.checks,{});
});
test('reviewed checks require evidence and failures need proposed fixes',()=>{
  const put=item=>validate(areas,{...sample,checks:{A1:item}});
  assert.throws(()=>put({status:'pass'}),/evidence/);
  assert.throws(()=>put({status:'fail',evidence:'Title is missing.'}),/proposed change/);
  assert.throws(()=>put({status:'na'}),/reason/);
  assert.throws(()=>put({status:'pass',evidence:'Visible',blocker:true}),/blocker/);
  assert.throws(()=>validate(areas,[]),/Scanner flags/);
});
test('offline HTML safely preserves markup in quoted evidence as text',()=>{
  const evidence='</script><b>Save</b> & <strong>Cancel</strong>';
  const review={...sample,checks:{A1:{status:'pass',evidence}}};
  const html=render(review);
  assert.ok(!html.includes(evidence));
  assert.ok(html.includes('\\u003cb\\u003eSave'));
});

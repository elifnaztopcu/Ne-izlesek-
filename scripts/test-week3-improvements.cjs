const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
function extract(start, end) {
  const begin = source.indexOf(start);
  const finish = source.indexOf(end, begin);
  assert(begin >= 0 && finish > begin);
  return source.slice(begin, finish);
}
const pick = vm.runInNewContext(extract('function selectRecommendationPicks(', 'function renderRecommendation(') + '\nselectRecommendationPicks;');
const matches = Array.from({length: 6}, (_, j) => ({film:{title:`Film ${j}`, year:2020}, score:10-j}));
const keys = results => Array.from(results, x => `${x.film.title} (${x.film.year})`);
const first = new Set(keys(matches.slice(0, 3)));
const all = new Set(keys(matches));
const next = keys(pick(matches, all, first, () => .5));
assert.equal(next.length, 3);
assert(next.every(key => !first.has(key)), 'With six matches, no immediately repeated title');
const partial = keys(pick(matches.slice(0, 4), all, first, () => .5));
assert.equal(partial.length, 3);
assert.equal(partial.filter(key => !first.has(key)).length, 1, 'Use the one available non-repeating title');
assert.equal(new Set(partial).size, 3);
assert.equal(pick(matches.slice(0, 2), all, first, () => .5).length, 2);
assert.equal(pick([], all, first).length, 0);

async function testTranslation() {
  const paragraph = {dataset:{filmKey:'Test (2020)', state:'loading'}, textContent:''};
  const context = {document:{querySelector:()=>paragraph}, language:'tr', translatedPlots: new Map(), URLSearchParams, AbortSignal,
    fetch: async()=>{throw new Error('simulated translation failure');}, t:key=>key==='plotFallback'?'Original English synopsis:':'Unavailable', localStorage:{setItem(){}}};
  const translate = vm.runInNewContext(extract('async function translatePlot(', 'function getMatches(') + '\ntranslatePlot;', context);
  await translate({title:'Test',year:2020,why:'Original plot.'},0);
  assert.equal(paragraph.dataset.state,'fallback');
  assert.equal(paragraph.textContent,'Original English synopsis: Original plot.');
  context.language='en';
  await translate({title:'Test',year:2020,why:'Original plot.'},0);
  assert.equal(paragraph.dataset.state,'ready');
  assert.equal(paragraph.textContent,'Original plot.');
  console.log('PASS: recommendation diversity (6, 4, 2, 0 candidates); translation failure fallback; English mode.');
}
testTranslation().catch(error=>{console.error(error);process.exitCode=1;});

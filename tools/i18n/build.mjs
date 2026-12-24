// Builds js/i18n/id/<level>.json from the translator files in i18n/id/*.json.
// Usage: node tools/i18n/build.mjs [--check i18n/id/p1-unit1.json]   (--check validates one file and writes nothing)
// i18n/id/catalog.json (level and topic titles, English -> Indonesian) and i18n/id/art.json (words in diagrams)
// are not built: the site fetches them as they are.
// Each output entry is key -> [hash of current English, Indonesian]. The browser drops an entry whose hash no longer
// matches the English, so a later English edit falls back to English instead of showing a stale translation.
import fs from 'fs';
import path from 'path';
import { walk, hash } from './walk.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { TOPICS } = await import(ROOT + '/js/content/index.js');
const en = {};
for (const [tid, t] of Object.entries(TOPICS)) for (const [p, s] of walk(t, '', [])) en[tid + '|' + p] = s;
const levelOf = tid => (tid.match(/^(p[1-6])/) || [, 'p4'])[1];
const tokens = s => [
  ...(s.match(/\{[^}]*\}/g) || []).map(x => x.replace(/(\d)[.,](?=\d)/g, '$1')), // {9.86} = {9,86}
  ...(s.match(/\[\[[^\]]*\]\]/g) || []),
  ...(s.match(/<\/?([a-z0-9]+)/gi) || []).map(x => x.toLowerCase()),
  ...(s.match(/\*\*/g) || []),
].sort().join(' ');
const nums = s => (s.replace(/<[^>]*>/g, '').match(/\d+(?:[.,]\d+)*/g) || []).map(x => x.replace(/[.,]/g, '')).sort().join(' '); // 12,500 = 12.500; 2.5 = 2,5
const args = process.argv.slice(2);
const check = args[0] === '--check' ? args[1] : null;
const files = check ? [check] : fs.readdirSync(ROOT + '/i18n/id').filter(f => f.endsWith('.json') && f !== 'catalog.json' && f !== 'art.json').map(f => 'i18n/id/' + f);
const out = {}; let ok = 0, bad = 0, warn = 0, missing = 0;
for (const f of files) {
  const tr = JSON.parse(fs.readFileSync(path.resolve(ROOT, f), 'utf8'));
  const tids = new Set();
  for (const [k, tx] of Object.entries(tr)) {
    const e = en[k];
    tids.add(k.split('|')[0]);
    if (e === undefined) { bad++; console.log(`UNKNOWN KEY ${f}: ${k}`); continue; }
    if (typeof tx !== 'string' || !tx.trim()) { bad++; console.log(`EMPTY ${f}: ${k}`); continue; }
    if (tokens(e) !== tokens(tx)) { bad++; console.log(`MARKUP MISMATCH ${f}: ${k}\n  en: ${tokens(e)}\n  id: ${tokens(tx)}`); continue; }
    if (nums(e) !== nums(tx)) { warn++; if (check) console.log(`NUMBERS DIFFER (check) ${k}\n  en: ${nums(e)}\n  id: ${nums(tx)}`); }
    ok++;
    (out[levelOf(k)] ||= {})[k] = [hash(e), tx];
  }
  for (const k of Object.keys(en)) if (tids.has(k.split('|')[0]) && !(k in tr)) { missing++; if (check) console.log(`MISSING ${k}`); }
}
if (!check) {
  fs.mkdirSync(ROOT + '/js/i18n/id', { recursive: true });
  for (const [lv, o] of Object.entries(out)) fs.writeFileSync(`${ROOT}/js/i18n/id/${lv}.json`, JSON.stringify(o));
  const total = Object.keys(en).length;
  console.log(`coverage: ${ok} of ${total} strings translated (${(100 * ok / total).toFixed(1)}%)`);
}
console.log(`${ok} ok, ${bad} rejected, ${warn} number warnings, ${missing} missing`);
process.exit(bad ? 1 : 0);

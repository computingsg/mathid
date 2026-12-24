import { t } from './i18n.js?v=20261224b';
// Units a pupil may type after (or, for money, before) a number.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// English and Indonesian words are both accepted in both languages ("20 menit", "20 minutes").
export const UNITS = {
  rp: ['rp', 'idr', 'rupiah'], $: ['$', 'us$', 'dollar', 'dollars', 'dolar'], cents: ['¢', 'cent', 'cents', 'sen'], '%': ['%', 'percent', 'per cent', 'persen'],
  mm: ['mm', 'millimetre', 'millimetres', 'millimeter', 'millimeters', 'milimeter'], cm: ['cm', 'centimetre', 'centimetres', 'centimeter', 'centimeters', 'sentimeter', 'senti'], dm: ['dm', 'desimeter'],
  m: ['m', 'metre', 'metres', 'meter', 'meters'], km: ['km', 'kilometre', 'kilometres', 'kilometer', 'kilometers'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'cm³': ['cm³'], 'dm³': ['dm³'], 'm³': ['m³'],
  g: ['g', 'gr', 'gram', 'grams'], kg: ['kg', 'kilo', 'kilogram', 'kilograms'],
  ml: ['ml', 'millilitre', 'millilitres', 'milliliter', 'milliliters', 'mililiter'], l: ['l', 'litre', 'litres', 'liter', 'liters'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'detik', 'dtk'], min: ['min', 'mins', 'minute', 'minutes', 'menit', 'mnt'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'jam'],
  days: ['day', 'days', 'hari'], weeks: ['week', 'weeks', 'minggu', 'pekan'], months: ['month', 'months', 'bulan'], years: ['year', 'years', 'tahun'],
  'km/h': ['km/h', 'kmh', 'kph', 'km/jam', 'km/j'], 'm/s': ['m/s', 'm/detik', 'm/dtk'], 'm/min': ['m/min', 'm/menit', 'm/mnt'], 'cm/s': ['cm/s', 'cm/detik'], 'km/min': ['km/min', 'km/menit'],
  '°': ['°', 'degree', 'degrees', 'derajat'], '°c': ['°c'],
};
const MONEY_BEFORE = /^([-−–]?)\s*(rp|idr|(?:us)?\$)\.?\s*/;
// English names; showUnit() gives them in the language of the page.
export const SHOW = { rp: 'rupiah', l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', $: 'dollars', 'km/h': 'km/h', 'm/s': 'm/s', 'm/min': 'm/min', 'cm/s': 'cm/s', 'km/min': 'km/min' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const tidy = s => s.toLowerCase()
  .replace(/\b(sentimeter|kilometer|milimeter|desimeter|meter|[cdkm]?m)\s+(persegi|kubik)(?!\p{L})/gu, (_, w, p) => ALIAS.get(w) + (p === 'persegi' ? '²' : '³'))
  .replace(/(?:sq\.?|square)\s+([cdkm]?m)(?![a-z])/g, '$1²').replace(/(?:cu\.?|cubic)\s+([cdkm]?m)(?![a-z])/g, '$1³')
  .replace(/(?:sq\.?|square)\s+(centimetre|kilometre|metre|centimeter|kilometer|meter)s?/g, (_, w) => ALIAS.get(w) + '²')
  .replace(/(?<![a-z])([cdkm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/g, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/\s*\/\s*(?=[a-z])/g, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "$4.50" -> { num: '4.50', unit: '$' }   "8 tins" -> { num: '8', word: 'tins' }
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  if (unit === 'rp' || !unit) s = s.replace(/^(\d{1,3})\s*(?:ribu|rb)\b\s*/, '$1000'); // "8 ribu" is 8000
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '' };
  const word = m[2].replace(/[\s.]+$/, ''), known = ALIAS.get(word);
  if (unit && known !== unit) return { num: s, unit, word };
  return { num: m[1], unit: known || '', word: known ? '' : word };
}

const plain = s => s.replace(/\s+/g, ' ').replace(/ ?<br *\/?> ?/g, '\n').replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit, thousands } by blank number.
// `after` stops at a wide gap or a line break, where the next part begins: in "{0} &nbsp; <b>m</b> = {1}", m is not a unit.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((t, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, t.index)), after = plain(tpl.slice(t.index + t[0].length, toks[k + 1]?.index ?? tpl.length).split(/&nbsp;|<(?!\/?sup)/)[0]);
    // "five {0}s" is a plural, not seconds
    const w = tidy(after).match(/^\s*([a-z°¢²³/%]+)/);
    const unit = /\brp\.?\s*$/i.test(before) ? 'rp' : (w && !/^s\b/.test(after) && ALIAS.get(w[1])) || '';
    for (const i of t[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit, thousands: unit === 'rp' && /^[.,]000(?!\d)/.test(after) };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.word) {
    const one = s => s.toLowerCase().trim().split(/[^\p{L}\p{M}'-]+/u)[0].replace(/s$/, '');
    return one(box.after || '') && one(typed.word) === one(box.after) ? '' : 'word';
  }
  return typed.unit && typed.unit !== box.unit ? 'unit' : '';
}

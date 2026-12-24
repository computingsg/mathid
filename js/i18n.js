// Language: English (default) or Bahasa Indonesia.
//  - The choice is kept in localStorage ('idmt-lang'); ?lang=id or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Indonesian version of a UI string in Indonesian mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/id/catalog.json (English → Indonesian), applied once at startup.
//  - Topic content: js/i18n/id/<level>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Indonesian]; a stale or missing entry leaves the English in place.
//  - Words inside diagrams (SVG labels, step tables): i18n/id/art.json (English → Indonesian; "<topicId>|English" wins for that topic).
import { walk, hash } from './walk.js';
import { numId } from './format.js';

const KEY = 'idmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'id' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'id' ? 'id' : 'en';
}
export const LANG = detect();
export const isId = LANG === 'id';
if (browser) document.documentElement.lang = isId ? 'id' : 'en-ID';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isId && ID[s] !== undefined ? ID[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Komo the Komodo dragon', 'Pupils and Komo the Komodo dragon in an Indonesian neighbourhood'];
export function artLabel(html) {
  if (!isId) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${ID[s]}"`).split(`<title>${s}</title>`).join(`<title>${ID[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isId) return;
  let d;
  try { const r = await fetch('i18n/id/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadLevel = level => (files[level] ||= fetch(`js/i18n/id/${level}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isId || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// ---------- words inside diagrams ----------
let artMap;
const loadArt = () => (artMap ||= fetch('i18n/id/art.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})));
const plain = s => s.replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const safe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PLACE = { TTh: 'PRb', Th: 'Rb', H: 'Rt', T: 'P', O: 'S' };
// One drawing (SVG or table) → the same drawing with Indonesian labels and number style. A label that is not in the
// list keeps its words; only its numbers and units (min, h, km/h) change.
export function artToId(html, map, id = '') {
  const pv = />\s*H\s*<[\s\S]*?>\s*T\s*<[\s\S]*?>\s*O\s*</.test(html); // a place-value chart: its H, T, O become Rt, P, S
  const one = s => {
    const key = plain(s).replace(/\s+/g, ' ').trim();
    if (!key) return s;
    const to = map[id + '|' + key] ?? (pv ? PLACE[key] : undefined) ?? map[key];
    if (typeof to === 'string') return s.match(/^\s*/)[0] + safe(to) + s.match(/\s*$/)[0];
    return numId(s).replace(/km\/h\b/g, 'km/jam').replace(/\bmin\b/g, 'menit').replace(/(\d) h\b/g, '$1 jam');
  };
  return String(html).replace(/<[^>]*>|[^<]+/g, m => (m[0] !== '<' ? one(m) : m.replace(/(\s(?:aria-label|alt|title)=")([^"]*)"/g, (_, a, v) => a + one(v) + '"')));
}
// Wrap every drawing in a topic: functions (art) and ready-made SVG strings.
function translateArt(o, map, id) {
  for (const [k, v] of Object.entries(o)) {
    if (typeof v === 'function') { if (k === 'art') o[k] = (...a) => { const s = v.apply(o, a); return typeof s === 'string' ? artToId(s, map, id) : s; }; }
    else if (typeof v === 'string') { if (k === 'art' || v.trimStart().startsWith('<svg')) o[k] = artToId(v, map, id); }
    else if (v && typeof v === 'object') translateArt(v, map, id);
  }
}

// Swap the Indonesian into one topic object (once). Resolves quietly to English if the file is missing.
export async function translateTopic(id, topic, level) {
  if (!isId || !topic || done.has(id)) return;
  const [map, art] = await Promise.all([loadLevel(level), loadArt()]);
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  translateArt(topic, art, id);
  done.add(id);
}

// ---------- the Indonesian dictionary for the site shell ----------
export const ID = {
  // top bar, footer, levels
  'Skip to content': 'Langsung ke isi',
  'ID Maths Thinkers home': 'Beranda ID Maths Thinkers',
  'Home': 'Beranda',
  'My Stars': 'Bintang Saya',
  'For Adults': 'Orang Tua & Guru',
  'Language': 'Bahasa',
  'Grade 1 to 6': 'Kelas 1 sampai 6',
  'Grade 1': 'Kelas 1', 'Grade 2': 'Kelas 2', 'Grade 3': 'Kelas 3', 'Grade 4': 'Kelas 4', 'Grade 5': 'Kelas 5', 'Grade 6': 'Kelas 6',
  'Grade 1 to Grade 6': 'Kelas 1 sampai Kelas 6',
  'Free maths-thinking practice for Indonesian pupils from Grade 1 to Grade 6, built on Kurikulum Merdeka. Questions and stories are set in Indonesia. Scene illustrations are AI-generated; Komo and all maths diagrams are hand-drawn SVG.':
    'Latihan bernalar matematika gratis untuk murid SD di Indonesia, Kelas 1 sampai Kelas 6, berdasarkan Kurikulum Merdeka. Soal dan ceritanya berlatar di Indonesia. Ilustrasi pemandangan dibuat dengan AI; Komo dan semua diagram matematika digambar dengan SVG.',
  'Adapted from {0} by ComputingSG, via {1} · Progress is saved on this device only.':
    'Diadaptasi dari {0} karya ComputingSG, melalui {1} · Kemajuan hanya disimpan di perangkat ini.',
  'Choose a grade': 'Pilih kelas',
  'All grades': 'Semua kelas',
  'Loading…': 'Memuat…',
  // lists
  'Coming soon': 'Segera hadir',
  '{0} of 3 stars': '{0} dari 3 bintang',
  'Unit {0}': 'Unit {0}',
  'Curriculum Core': 'Inti Kurikulum',
  'Part {0}': 'Bagian {0}',
  'Topic {0}': 'Topik {0}',
  'Topic {0}: {1}': 'Topik {0}: {1}',
  'Maths in Life': 'Matematika dalam Kehidupan',
  'Maths Story': 'Cerita Matematika',
  'Method': 'Metode',
  'Investigation': 'Penyelidikan',
  'Challenge': 'Tantangan',
  // all-levels index
  'ID Maths Thinkers · Grade 1 to Grade 6': 'ID Maths Thinkers · Pemikir Matematika · Kelas 1 sampai Kelas 6',
  'Choose a cloth.': 'Pilih kainmu.',
  'Start thinking!': 'Ayo bernalar!',
  'Maths-thinking practice for Grade 1 to Grade 6, set around Indonesia and built on Kurikulum Merdeka. Every grade has its own batik pattern.':
    'Latihan bernalar matematika untuk Kelas 1 sampai Kelas 6, berlatar kehidupan di Indonesia dan berdasarkan Kurikulum Merdeka. Setiap kelas punya motif batiknya sendiri.',
  'Sari, Hendra, Made and Rina walk past rice terraces and joglo houses below a volcano, drawn in batik style':
    'Sari, Hendra, Made, dan Rina berjalan melewati sawah berundak dan rumah joglo di kaki gunung api, digambar dengan gaya batik',
  'Batik kawung from Yogyakarta: four seeds meet at every cross.': 'Batik kawung dari Yogyakarta: empat biji bertemu di setiap tanda silang.',
  'Batik truntum from Surakarta: every tiny flower has eight rays.': 'Batik truntum dari Surakarta: setiap bunga kecil punya delapan garis sinar.',
  'Batik mega mendung from Cirebon: clouds inside clouds, each one smaller.': 'Batik mega mendung dari Cirebon: awan di dalam awan, makin lama makin kecil.',
  'Batik parang from Java: the same blade repeats along slanting rows.': 'Batik parang dari Jawa: bentuk bilah yang sama berulang di sepanjang baris miring.',
  'Batik ceplok from Java: one flower in every square.': 'Batik ceplok dari Jawa: satu bunga di setiap persegi.',
  'Batik tambal from Java: triangles patched together into squares.': 'Batik tambal dari Jawa: segitiga-segitiga disatukan menjadi persegi.',
  'Or go straight to a topic': 'Atau langsung ke satu topik',
  'Maths across the islands': 'Matematika di berbagai pulau',
  'Travel from west to east. Every stop is a page to try.': 'Jelajahi dari barat ke timur. Setiap perhentian adalah halaman yang bisa kamu coba.',
  'West Sumatra': 'Sumatera Barat',
  'Central Java': 'Jawa Tengah',
  'Sumatra to Papua': 'Sumatera sampai Papua',
  'On this page': 'Di halaman ini',
  'Grade': 'Kelas',
  'Topic': 'Topik',
  'Start here →': 'Mulai di sini →',
  'For parents & teachers': 'Untuk orang tua & guru',
  '{0} pages': '{0} halaman',
  // level homes
  'Start with Topic {0} →': 'Mulai dari Topik {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Periksa jawabanmu langsung, dapatkan petunjuk, dan lihat pembahasan langkah demi langkah.',
  'Komo the Komodo dragon': 'Komo si komodo',
  'Pupils and Komo the Komodo dragon in an Indonesian neighbourhood': 'Murid-murid dan Komo si komodo di sebuah lingkungan permukiman di Indonesia',
  "Hello, I'm ": 'Halo, aku ',
  'Komo!': 'Komo!',
  "Let's think with ": 'Ayo berpikir bersama ',
  'Puzzle time with ': 'Waktunya teka-teki bersama ',
  'Think like a ': 'Berpikirlah seperti ',
  'maths detective!': 'detektif matematika!',
  'Level up your ': 'Tingkatkan ',
  'maths thinking!': 'kemampuan bernalar matematikamu!',
  'Ready for the ': 'Siap untuk ',
  'big leagues?': 'tantangan besar?',
  'Grade 1 is here! Komo the Komodo dragon brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Indonesia.':
    'Kelas 1 sudah hadir! Komo si komodo membawa puluhan dan satuan, timbangan dan lomba lari, bangun datar dan pola, teka-teki membilang, dan masih banyak lagi, semuanya berlatar di Indonesia.',
  'Grade 2 is here! Komo the Komodo dragon brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Indonesia.':
    'Kelas 2 sudah hadir! Komo si komodo membawa bilangan ganjil dan genap, persegi ajaib, teka-teki kubus, soal menanam pohon, model batang, dan masih banyak lagi, semuanya berlatar di Indonesia.',
  'Grade 3 is here! Komo the Komodo dragon brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Indonesia.':
    'Kelas 3 sudah hadir! Komo si komodo membawa cara cerdik menjumlah dan mengali, bangun bilangan ajaib, soal kejar-kejaran, trik membilang, dan masih banyak lagi, semuanya berlatar di Indonesia.',
  'Join Komo the Komodo dragon and friends for Grade 4 puzzles set around Indonesia: the warung, the KRL train, the pasar malam and more.':
    'Ayo bergabung dengan Komo si komodo dan teman-temannya untuk teka-teki Kelas 4 yang berlatar di Indonesia: warung, kereta KRL, pasar malam, dan masih banyak lagi.',
  'Grade 5 is here! Komo the Komodo dragon is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Indonesia.':
    'Kelas 5 sudah hadir! Komo si komodo kembali dengan teka-teki baru tentang faktor, luas, perjalanan, cara membilang yang cerdik, dan masih banyak lagi, semuanya berlatar di Indonesia.',
  'Grade 6 is here! Komo the Komodo dragon brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Indonesia.':
    'Kelas 6 sudah hadir! Komo si komodo membawa bilangan di bawah nol, jalan pintas lingkaran yang cerdik, susunan, jarum jam, soal kerja sama, dan masih banyak lagi, semuanya berlatar di Indonesia.',
  'Sari, Hendra, Made and Rina play congklak on the wooden veranda of a joglo house in Yogyakarta':
    'Sari, Hendra, Made, dan Rina bermain congklak di beranda kayu sebuah rumah joglo di Yogyakarta',
  'Sari, Hendra, Made and Rina measure a string line and lay out shape blocks on the lawn at Prambanan temple':
    'Sari, Hendra, Made, dan Rina mengukur bentangan tali dan menata balok bangun di halaman rumput Candi Prambanan',
  'Sari, Hendra, Made and Rina sort colourful bicycles with clipboards on the old town square of Kota Tua, Jakarta':
    'Sari, Hendra, Made, dan Rina membawa papan klip dan mengelompokkan sepeda warna-warni di alun-alun Kota Tua, Jakarta',
  'Sari, Hendra, Made and Rina solve a puzzle on a picnic mat at Merdeka Square, with Monas behind them':
    'Sari, Hendra, Made, dan Rina memecahkan teka-teki di atas tikar piknik di Lapangan Merdeka, dengan Monas di belakang mereka',
  'Sari, Hendra, Made and Rina draw a grid plan on a jetty by Lake Toba, with Batak houses and hills behind':
    'Sari, Hendra, Made, dan Rina menggambar denah berpetak di dermaga tepi Danau Toba, dengan rumah adat Batak dan perbukitan di belakangnya',
  'Sari, Hendra, Made and Rina plan a boat route on a sea chart on a pier in Labuan Bajo, with phinisi boats in the bay':
    'Sari, Hendra, Made, dan Rina merencanakan rute perahu di peta laut di atas dermaga Labuan Bajo, dengan kapal pinisi di teluk',
  // topic page
  "That page isn't ready yet": 'Halaman itu belum siap',
  'Back to all grades': 'Kembali ke semua kelas',
  "Let's Explore": 'Ayo Jelajahi',
  'Remember': 'Ingat',
  'Practise': 'Latihan',
  'Next step ▶': 'Langkah berikutnya ▶',
  'Show all': 'Tampilkan semua',
  'Step {0} of {1}': 'Langkah {0} dari {1}',
  'All done ✓': 'Selesai ✓',
  'Notes for parents & teachers': 'Catatan untuk orang tua & guru',
  'Back to all topics': 'Kembali ke semua topik',
  '{0} of {1} questions solved': '{0} dari {1} soal terjawab benar',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'Jawab soal dengan benar untuk mendapat bintang. Jawaban benar pada percobaan pertama paling besar nilainya, dan membuka pembahasan tidak menghasilkan bintang. ★★★ = 90% atau lebih.',
  'Start again': 'Ulangi dari awal',
  'Clear your answers for this topic?': 'Hapus jawabanmu untuk topik ini?',
  // progress page
  'My Stars · ID Maths Thinkers': 'Bintang Saya · ID Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'Sejauh ini kamu sudah mengumpulkan {0} bintang. Terus semangat!',
  'You have collected {0} stars so far. Keep going!': 'Sejauh ini kamu sudah mengumpulkan {0} bintang. Terus semangat!',
  'Solved': 'Benar',
  'Stars': 'Bintang',
  'Clear all my progress': 'Hapus semua kemajuanku',
  'Clear ALL progress on this device?': 'Hapus SEMUA kemajuan di perangkat ini?',
  // about page title
  'For Parents & Teachers · ID Maths Thinkers': 'Untuk Orang Tua & Guru · ID Maths Thinkers',
  // lesson.js: links that stay in view on a lesson page
  'Example': 'Contoh',
  'Key idea': 'Gagasan pokok',
  // engine.js: questions
  'Question {0}': 'Soal {0}',
  'Question {0}, choices': 'Soal {0}, pilihan jawaban',
  'answer': 'jawaban',
  'answer {0} of {1}': 'jawaban {0} dari {1}',
  'in {0}': 'dalam {0}',
  'in thousands of rupiah': 'dalam ribuan rupiah',
  'whole number': 'bilangan bulat',
  'numerator': 'pembilang',
  'denominator': 'penyebut',
  'Warm-up': 'Pemanasan',
  'Practice': 'Latihan',
  'Check what you typed': 'Periksa ketikanmu',
  'That is the same answer as before': 'Jawabannya sama seperti tadi',
  'It has not used up your second try. What would you like to do?': 'Kesempatan keduamu belum terpakai. Kamu mau apa sekarang?',
  'Try a different answer': 'Coba jawaban lain',
  'See the working': 'Lihat caranya',
  'Have another go': 'Coba sekali lagi',
  '✓ Solved with help': '✓ Benar dengan bantuan',
  'Solution opened': 'Pembahasan dibuka',
  'Not solved yet': 'Belum terjawab',
  '<b>Choose all</b> that are correct.': '<b>Pilih semua</b> jawaban yang benar.',
  'is less than': 'kurang dari',
  'is equal to': 'sama dengan',
  'is greater than': 'lebih dari',
  'Write your working or proof here': 'Tulis cara pengerjaan atau buktimu di sini',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Tulis alasanmu di sini dulu. Lalu buka contoh jawaban dan centang bagian yang sudah kamu tulis.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Jika jawabannya lebih dari satu, ketik semuanya, misalnya <code>3 or -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Ketik pasangan seperti <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Ketik pertidaksamaan seperti <code>m &lt; 2</code> atau <code>-1 &lt;= x &lt; 3</code> (pakai &lt;= untuk ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Ketik bentuk aljabar seperti <code>3x - 4</code> atau <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Tampilkan contoh jawaban',
  'Check my answer': 'Periksa jawabanku',
  'Show me how': 'Tunjukkan caranya',
  '↻ Try it again': '↻ Coba lagi',
  'Finish first!': 'Selesaikan dulu!',
  'Pick an answer, then press <b>Check</b>.': 'Pilih satu jawaban, lalu tekan <b>Periksa</b>.',
  'Fill in every answer first.': 'Isi semua jawaban dulu.',
  'Nearly there!': 'Hampir benar!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Nilai pecahanmu sudah benar, tetapi belum dalam <b>bentuk paling sederhana</b>. Bagilah pembilang dan penyebutnya dengan faktor persekutuannya, lalu periksa lagi.',
  '<b>Hint:</b> {0}': '<b>Petunjuk:</b> {0}',
  'Read the question again carefully.': 'Baca lagi soalnya dengan teliti.',
  'Model answer': 'Contoh jawaban',
  '<b>Check your own answer:</b>': '<b>Periksa jawabanmu sendiri:</b>',
  'Hide solution': 'Sembunyikan pembahasan',
  'Show solution': 'Tampilkan pembahasan',
  "Let's look at it together": 'Ayo kita lihat bersama',
  "Here's how to do it": 'Begini caranya',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Baca langkah-langkahnya, lalu tekan <b>Coba lagi</b> untuk mencoba sekali lagi.',
  'Worked solution': 'Pembahasan',
  'Self-check': 'Periksa sendiri',
  'Not tried': 'Belum dicoba',
  '✓ Self-checked': '✓ Sudah diperiksa sendiri',
  '✓ First try!': '✓ Langsung benar!',
  // marking.js: what is wrong with an answer ({box}, {typed}, {unit} and {n} are filled in there)
  '{box} is not right yet.': '{box} belum tepat.',
  '{typed} does not have the right value.': 'Nilai {typed} belum tepat.',
  '{box}: {typed} does not have the right value.': '{box}: nilai {typed} belum tepat.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': 'Nilai {box} sudah benar, tetapi belum dalam <b>bentuk paling sederhana</b>.',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'Pecahanmu senilai dengan jawabannya, tetapi soal meminta bentuk lain. Baca lagi soalnya.',
  '{box} is equal to the answer, but the question asks for another form.': '{box} senilai dengan jawabannya, tetapi soal meminta bentuk lain.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'Bentuk aljabarmu senilai dengan jawabannya, tetapi masih memakai tanda kurung. Jabarkan dan sederhanakan.',
  '{box} is equal to the answer, but it still has brackets.': '{box} senilai dengan jawabannya, tetapi masih memakai tanda kurung.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'Periksa <b>satuannya</b>. Jawaban ini dalam <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'Periksa <b>satuan</b> {box}. Satuannya <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'Periksa <b>satuannya</b>. Jawaban ini tidak memakai satuan yang kamu ketik.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'Periksa <b>satuan</b> {box}. Jawabannya tidak memakai satuan yang kamu ketik.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'Penyebut tidak boleh <b>0</b>: tidak ada yang bisa dibagi menjadi nol bagian sama besar.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: penyebut tidak boleh <b>0</b>, karena tidak ada yang bisa dibagi menjadi nol bagian sama besar.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Aku belum bisa membaca jawaban itu. Ketik bilangannya saja, seperti <b>12</b>, <b>0,5</b>, atau <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Aku belum bisa membaca {box}. Ketik bilangannya saja, seperti <b>12</b>, <b>0,5</b>, atau <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'Aku belum bisa membaca jawaban itu. Lihat contoh di bawah kotaknya.',
  'I cannot read {box}. Look at the example under the boxes.': 'Aku belum bisa membaca {box}. Lihat contoh di bawah kotak-kotaknya.',
  '{box} is right.': '{box} sudah benar.',
  'Answer {n}': 'Jawaban {n}',
  // units.js: names of units
  'litres': 'liter',
  'mL': 'mL',
  'degrees': 'derajat',
  '°C': '°C',
  'seconds': 'detik',
  'minutes': 'menit',
  'hours': 'jam',
  'days': 'hari',
  'weeks': 'minggu',
  'months': 'bulan',
  'years': 'tahun',
  'dollars': 'dolar',
  'rupiah': 'rupiah',
  'km/h': 'km/jam',
  'm/s': 'm/detik',
  'm/min': 'm/menit',
  'cm/s': 'cm/detik',
  'km/min': 'km/menit',
  // store.js and My Stars
  '{0} on your own': '{0} dijawab sendiri',
  '{0} with help': '{0} dengan bantuan',
  '{0} solution opened': '{0} pembahasan dibuka',
  '{0} solutions opened': '{0} pembahasan dibuka',
  '{0} left': 'sisa {0}',
  'This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.': 'Ini adalah hasil yang tersimpan di peramban ini. Jika beberapa anak memakai perangkat yang sama, hasil mereka tercampur di sini, jadi jangan gunakan bintang ini sebagai laporan kemampuan satu anak.',
  // engine.js: thinking-skill labels
  'Spot the error': 'Temukan kesalahannya',
  'Explain your thinking': 'Jelaskan pemikiranmu',
  'Compare methods': 'Bandingkan cara',
  'Read the data': 'Baca datanya',
  'Work it out together': 'Kerjakan bersama',
  'Around the world': 'Keliling dunia',
  'Invent your own': 'Buat soalmu sendiri',
  'Does it make sense?': 'Masuk akal tidak?',
  // explorer.js
  'Explore': 'Jelajahi',
  'Play with it': 'Coba mainkan',
  'Both {0}': 'Keduanya {0}',
  'School': 'Sekolah',
  'Graph': 'Grafik',
  'Track': 'Lintasan',
  'Progress bar': 'Bilah kemajuan',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isId
  ? ['Hebat!', 'Tepat sekali!', 'Cara berpikir yang keren!', 'Pintar! Benar!', 'Luar biasa!', 'Benar, kerja bagus!', 'Mantap! Jawabanmu benar!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Mantap! You got it!', 'Brilliant!', 'Correct, great work!', 'Keren! Correct!'];
export const TRY = isId
  ? ['Belum tepat…', 'Hampir! Coba sekali lagi.', 'Hmm, periksa lagi.', 'Usaha yang bagus! Lihat petunjuknya.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];

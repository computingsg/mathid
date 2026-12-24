import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS } from './content/index.js';
import { fmt } from './format.js';
// The ?v= makes returning visitors load a matching set of files. Change it whenever engine.js, store.js or i18n.js changes.
import { renderQuestion } from './engine.js?v=20261224b';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261224b';
import { t as tr, isId, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261224b';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261224b';
import * as A from './art.js';

const main = document.getElementById('main');
const SITE = 'ID Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade / Kelas.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Indonesian titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('ID Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isId ? 'Bahasa / Language' : 'Language / Bahasa');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['id', 'ID', 'Bahasa Indonesia', 'id']].map(([code, short, name, lang]) => {
    const on = (code === 'id') === isId;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for Indonesian pupils from Grade 1 to Grade 6, built on Kurikulum Merdeka. Questions and stories are set in Indonesia. Scene illustrations are AI-generated; Komo and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG, via {1} · Progress is saved on this device only.', '<a href="https://github.com/computingsg/mathsg" rel="noopener">SG Maths Thinkers</a>', '<a href="https://github.com/computingsg/mathmy" rel="noopener">MY Maths Thinkers</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}><i data-level="${L.key}"></i><span>${L.label}</span></a>`).join('')}<a class="all" href="#/"><i></i><span>${tr('All grades')}</span></a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  const no = ++routeNo;
  clearSectionNav();
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !isTranslated(arg)) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      await translateTopic(arg, TOPICS[arg], m ? m.level : (arg.match(/^(p[1-6])/) || [, 'p4'])[1]);
      main.removeAttribute('aria-busy');
      if (no !== routeNo) return; // the reader has moved on
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);

// Each grade has its own batik cloth (img/batik/*.svg, set as --cloth in css/style.css by data-level).
const CLOTHS = {
  p1: { name: 'Kawung', note: tr('Batik kawung from Yogyakarta: four seeds meet at every cross.') },
  p2: { name: 'Truntum', note: tr('Batik truntum from Surakarta: every tiny flower has eight rays.') },
  p3: { name: 'Mega Mendung', note: tr('Batik mega mendung from Cirebon: clouds inside clouds, each one smaller.') },
  p4: { name: 'Parang', note: tr('Batik parang from Java: the same blade repeats along slanting rows.') },
  p5: { name: 'Ceplok', note: tr('Batik ceplok from Java: one flower in every square.') },
  p6: { name: 'Tambal', note: tr('Batik tambal from Java: triangles patched together into squares.') },
};
// Catalog colours, redrawn as natural dyes that keep white lettering readable.
const DYES = { '#0f9d94': '#26395c', '#3dbb6b': '#4c6234', '#4aa8ff': '#3a6586', '#7b61ff': '#6b2f4d', '#f2a516': '#8a5a12', '#ff6b5b': '#a8452b' };
const dye = c => DYES[c] || c;

const glyph = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const FEAT = {
  Core: glyph('<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7zM12 14c0-4 3-6 8-6 0 4-3 6-8 6z"/>'),
  Life: glyph('<path d="M4 11l8-7 8 7M6 10v10h12V10M10 20v-6h4v6"/>'),
  Story: glyph('<path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'),
  Method: glyph('<path d="M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"/>'),
  Explore: glyph('<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>'),
  Challenge: glyph('<path d="M12 3l2.700 6 6.300.700-4.700 4.300 1.300 6.500L12 17.300 6.400 20.500l1.300-6.500L3 9.700 9.300 9z"/>'),
};
const FEAT_LABEL = { Core: tr('Curriculum Core'), Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}">${t.feature ? (FEAT[t.n] || FEAT.Challenge) : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Indonesian).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Cerita Matematika|Matematika dalam Kehidupan|Metode|Penyelidikan): /, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = (style = '') => `<a class="btn alt" href="#/about"${style ? ` style="${style}"` : ''}>${tr('For parents & teachers')}</a>`;

// The front page: a cloth for each grade, a picker for any topic, and pages set across the islands, listed from west to east.
const TRIP = [['p6K2', tr('West Sumatra')], ['p1S1', 'Jakarta'], ['p3L5', tr('Central Java')], ['p5S3', 'Surabaya'], ['p6K6', 'Makassar'], ['p5L4', tr('Sumatra to Papua')]];
function renderIndex() {
  document.title = tr('ID Maths Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  const stars = topics => topics.reduce((n, t) => n + topicScore(TOPICS[t.id]).stars, 0);
  main.innerHTML = `
  <section class="stage wide">
    <img src="img/stage.webp" width="1600" height="900" alt="${tr('Sari, Hendra, Made and Rina walk past rice terraces and joglo houses below a volcano, drawn in batik style')}">
    <div class="stage-panel">
      <div class="stage-komo">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Komo the Komodo dragon'))}</div>
      <h1>${tr('Choose a cloth.')} <span>${tr('Start thinking!')}</span></h1>
      <p>${tr('Maths-thinking practice for Grade 1 to Grade 6, set around Indonesia and built on Kurikulum Merdeka. Every grade has its own batik pattern.')}</p>
    </div>
  </section>
  <nav class="rail" aria-label="${tr('Choose a grade')}">${ready.map(({ L, topics }) => `
    <a class="kain" href="${L.home}" data-level="${L.key}"><span class="kain-cloth"></span>
      <span class="kain-label"><b>${L.label}</b><span class="kain-name">${CLOTHS[L.key].name}</span><span>${tr('{0} pages', topics.length)}</span><span>${stars(topics)}/${topics.length * 3} ★</span></span></a>`).join('')}
  </nav>
  <section class="jump wide">
    <div class="jump-in">
      <h2>${tr('Or go straight to a topic')}</h2>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn coral" type="submit">${tr('Start here →')}</button>
      </form>
    </div>
  </section>
  <div class="trip-head"><h2>${tr('Maths across the islands')}</h2><p>${tr('Travel from west to east. Every stop is a page to try.')}</p></div>
  <div class="trip">${TRIP.map(([id, place]) => { const t = allTopics.find(x => x.id === id); return `
    <a href="#/t/${id}"><img src="${TOPICS[id].img.src}" alt="" loading="lazy" width="1200" height="675"><b>${bareTitle(t.title)}</b><small>${place} · ${LEVELS[t.level].label}</small></a>`; }).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Level home heroes. img: an AI scene (P1 and P2 scenes showed the old lion mascot, so they use the SVG scene instead).
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Komo!'], p: 'Grade 1 is here! Komo the Komodo dragon brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Indonesia.',
    img: { src: 'img/p1/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina play congklak on the wooden veranda of a joglo house in Yogyakarta' } },
  p2: { h: ["Let's think with ", 'Komo!'], p: 'Grade 2 is here! Komo the Komodo dragon brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Indonesia.',
    img: { src: 'img/p2/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina measure a string line and lay out shape blocks on the lawn at Prambanan temple' } },
  p3: { h: ['Puzzle time with ', 'Komo!'], p: 'Grade 3 is here! Komo the Komodo dragon brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Indonesia.',
    img: { src: 'img/p3/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina sort colourful bicycles with clipboards on the old town square of Kota Tua, Jakarta' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Komo the Komodo dragon and friends for Grade 4 puzzles set around Indonesia: the warung, the KRL train, the pasar malam and more.',
    img: { src: 'img/p4/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina solve a puzzle on a picnic mat at Merdeka Square, with Monas behind them' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Grade 5 is here! Komo the Komodo dragon is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Indonesia.',
    img: { src: 'img/p5/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina draw a grid plan on a jetty by Lake Toba, with Batak houses and hills behind' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here! Komo the Komodo dragon brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Indonesia.',
    img: { src: 'img/p6/hero-batik.webp', h: 675, alt: 'Sari, Hendra, Made and Rina plan a boat route on a sea chart on a pier in Labuan Bajo, with phinisi boats in the bay' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const komo = `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Komo the Komodo dragon'))}</div>`;
  const art = H.img
    ? `<div class="hero-art hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}">${komo}</div>`
    : `<div class="hero-art">${artLabel(A.heroScene())}</div>`;
  main.innerHTML = `
  <section class="banner wide"><div class="banner-in">
    <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
    <p>${CLOTHS[L.key].note}</p>
  </div></section>
  <div class="grade">
    <aside class="side">
      <h2>${tr('Grade')}</h2>${levelSwitch()}
      <h2>${tr('On this page')}</h2>
      <nav class="part-links" aria-label="${tr('On this page')}">${L.parts.map(p => `<a href="${L.home}" data-part="${p.id}">${p.title}</a>`).join('')}</nav>
    </aside>
    <div>
      <section class="grade-hero">
        ${art}
        <div><p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
        ${first ? `<a class="btn coral" href="#/t/${first.id}">${first.n === 'Core' ? tr('Start here →') : tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}
        ${btnAdults()}</div>
      </section>
      ${L.parts.map(p => `<section class="part" id="part-${p.id}">
        <div class="part-head"><span class="tag" style="background:${dye(p.color)}">${p.tag || tr('Part {0}', p.id)}</span><h2>${p.title}</h2><p>${p.blurb}</p></div>
        ${L.units.filter(u => u.part === p.id).map(u => `
        <section class="unit" style="--u:${dye(u.color)}">
          <div class="unit-top"><span>${A.UNIT_ICONS[u.icon]()}</span><div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
          <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
        </section>`).join('')}</section>`).join('')}
    </div>
  </div>`;
  main.querySelectorAll('.part-links a').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.getElementById('part-' + a.dataset.part).scrollIntoView(); }));
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero" style="--u:${dye(u.color)}">
    <div>
      <div class="kicker">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : ''}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico"></div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : ''}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico"></div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#26395c', '#a8452b', '#6b2f4d', '#8a5a12'][j % 4]; return `<div class="key" style="border-color:${c}"><h4 style="color:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico"></div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  update();
  // the section links go to the first question that still needs an answer
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Key idea'), el: main.querySelector('#keys') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status));
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · ID Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--sun);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--teal)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Komo the Komodo dragon'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Indonesian versions) ----------
const PISA_LINK = 'https://databoks.katadata.co.id/en/education/statistics/6aa3d11e93641/pisa-2025-indonesian-students-mathematics-skills-decline';
const MERDEKA_DOC = 'https://github.com/computingsg/mathid/blob/main/docs/MERDEKA-ALIGNMENT.md';
const ORIGINAL = 'https://github.com/computingsg/mathsg';
const MALAYSIAN = 'https://github.com/computingsg/mathmy';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathid/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>ID Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Grade 1</b> to <b>Grade 6</b> (Kelas 1 to 6 SD) in Indonesia. It is in English, with a <b>Bahasa Indonesia</b> version of every page: press <b>ID</b> at the top. Questions and stories are set in everyday Indonesian life, from the warung and the pasar to Lebaran mudik, lomba 17-an on Independence Day, the KRL and the angkot, Bali, Kalimantan and Papua. Pupils meet Komo, a young Komodo dragon from Komodo Island, and four friends: Sari, Hendra, Made and Rina.</p>
  <h3>Why this site</h3>
  <p>Indonesia scored <b>364</b> in mathematics in PISA 2025, <b>2 points</b> lower than in 2022, even though reading and science scores improved (<a href="${PISA_LINK}" rel="noopener">Databoks/Katadata, 11 September 2026</a>). Maths is the subject where pupils most need to understand <b>why</b> a method works, not only which steps to follow. Kurikulum Merdeka names <b>bernalar kritis</b> (critical reasoning) as one of the aims of every pupil's learning. These pages are <b>HOTS</b> (higher-order thinking skills) problem solving designed to build exactly that: children reason, draw a bar model, make a guess and test it, work backwards and explain, instead of memorising steps.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Kurikulum Merdeka alignment</h3>
  <p>The topics are mapped to the <b>Kurikulum Merdeka</b> mathematics learning outcomes (Capaian Pembelajaran, BSKAP 032/H/KR/2024) for <b>Fase A</b> (Grades 1–2), <b>Fase B</b> (Grades 3–4) and <b>Fase C</b> (Grades 5–6), across its five elements: Bilangan (numbers), Aljabar (algebra), Pengukuran (measurement), Geometri (geometry) and Analisis Data dan Peluang (data and chance).</p>
  <p>Many pages are <b>enrichment (HOTS)</b>: they use the grade's content in non-routine problems. Some go <b>beyond SD</b> on purpose for curious pupils, for example recurring decimals, negative numbers, circles, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems; Indonesian schools usually meet these in SMP. Each topic has a "Notes for parents &amp; teachers" box saying where it fits in Kurikulum Merdeka, common mistakes and a tip. The full topic-by-topic map is in <a href="${MERDEKA_DOC}" rel="noopener">docs/MERDEKA-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. Decimals can be typed with a point or a comma. You can leave the unit out. If your child types one, in English or in Indonesian, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres.</p>
  <h3>Credits and licence</h3>
  <p>ID Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition, <a href="${MALAYSIAN}" rel="noopener">MY Maths Thinkers</a>. The Primary 1 to 6 pages were localised for Indonesia and translated into Bahasa Indonesia. Each grade's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Komo the Komodo dragon and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_ID = `
  <h1>Untuk orang tua &amp; guru</h1>
  <p><b>ID Maths Thinkers</b> (Pemikir Matematika) adalah latihan bernalar matematika interaktif yang gratis untuk murid <b>Kelas 1</b> sampai <b>Kelas 6 SD</b> di Indonesia. Situs ini berbahasa Inggris, dengan versi <b>Bahasa Indonesia</b> untuk setiap halaman: tekan <b>ID</b> atau <b>EN</b> di bagian atas. Soal dan ceritanya berlatar kehidupan sehari-hari di Indonesia, dari warung dan pasar sampai mudik Lebaran, lomba 17-an pada Hari Kemerdekaan, KRL dan angkot, Bali, Kalimantan, dan Papua. Murid akan bertemu Komo, seekor komodo muda dari Pulau Komodo, dan empat sahabatnya: Sari, Hendra, Made, dan Rina.</p>
  <h3>Mengapa situs ini dibuat</h3>
  <p>Skor matematika Indonesia dalam PISA 2025 adalah <b>364</b>, turun <b>2 poin</b> dibandingkan tahun 2022, padahal skor membaca dan sains naik (<a href="${PISA_LINK}" rel="noopener">Databoks/Katadata, 11 September 2026</a>). Dalam matematika, murid sangat perlu memahami <b>mengapa</b> suatu cara berhasil, bukan hanya menghafal langkah-langkahnya. Kurikulum Merdeka menjadikan <b>bernalar kritis</b> sebagai salah satu tujuan belajar setiap murid. Halaman-halaman ini berisi pemecahan masalah <b>HOTS</b> (keterampilan berpikir tingkat tinggi) yang dirancang untuk melatih kemampuan itu: anak bernalar, menggambar model batang, menebak lalu menguji tebakannya, bekerja mundur, dan menjelaskan pemikirannya, bukan sekadar menghafal langkah.</p>
  <h3>Cara kerjanya</h3>
  <ul>
    <li><b>Ayo Jelajahi</b>: satu contoh soal lengkap yang dibuka langkah demi langkah, supaya anak berpikir dulu sebelum melihat langkah berikutnya.</li>
    <li><b>Ingat</b>: gagasan-gagasan pokok dalam beberapa kalimat.</li>
    <li><b>Latihan</b>: soal bertanda Pemanasan, Latihan, atau Tantangan. Jawaban salah pada percobaan pertama memunculkan <i>petunjuk</i>; jawaban salah yang berbeda pada percobaan kedua menampilkan <i>pembahasan</i>, lalu anak dapat mencoba lagi. Anak juga dapat menekan "Tunjukkan caranya" kapan saja.</li>
    <li><b>Bintang</b>: diperoleh di setiap topik untuk soal yang berhasil dijawab (★★★ untuk 90% atau lebih, dan jawaban benar pada percobaan pertama paling besar nilainya). Membuka pembahasan tidak menghasilkan bintang, dan soal yang dijawab benar setelah melihat petunjuk atau pembahasan dihitung terpisah sebagai "dengan bantuan". Bintang adalah penyemangat, bukan penilaian: untuk memeriksa pemahaman, mintalah anak menjelaskan jawabannya atau mengerjakan soal serupa dengan bilangan yang berbeda. Kemajuan hanya disimpan di peramban ini, jadi tidak ada data yang dikirim ke mana pun, dan anak-anak yang memakai perangkat yang sama berbagi satu catatan.</li>
  </ul>
  <h3>Keselarasan dengan Kurikulum Merdeka</h3>
  <p>Topik-topik dipetakan ke Capaian Pembelajaran matematika <b>Kurikulum Merdeka</b> (BSKAP 032/H/KR/2024) untuk <b>Fase A</b> (Kelas 1–2), <b>Fase B</b> (Kelas 3–4), dan <b>Fase C</b> (Kelas 5–6), pada kelima elemennya: Bilangan, Aljabar, Pengukuran, Geometri, serta Analisis Data dan Peluang.</p>
  <p>Banyak halaman merupakan <b>pengayaan (HOTS)</b>: materi kelas itu dipakai dalam soal-soal yang tidak rutin. Beberapa halaman sengaja melampaui <b>materi SD</b> untuk murid yang penasaran, misalnya desimal berulang, bilangan bulat negatif, lingkaran, volume tabung dan kerucut, susunan, prinsip sarang merpati, dan soal jarum jam; di Indonesia materi ini biasanya dipelajari di SMP. Setiap topik memiliki kotak "Catatan untuk orang tua &amp; guru" yang menjelaskan posisinya dalam Kurikulum Merdeka, kesalahan yang sering terjadi, dan satu tips. Peta lengkap per topik ada di <a href="${MERDEKA_DOC}" rel="noopener">docs/MERDEKA-ALIGNMENT.md</a>.</p>
  <h3>Mengetik jawaban</h3>
  <p>Kotak jawaban menerima bilangan cacah, desimal (<code>0,625</code>), pecahan (<code>7/4</code>), pecahan campuran (<code>1 3/4</code>), dan bilangan negatif (<code>-5</code>). Pecahan harus dalam <b>bentuk paling sederhana</b>: pecahan yang nilainya sama tetapi belum disederhanakan, seperti <code>10/24</code>, akan mendapat pengingat lembut untuk menyederhanakannya. Desimal boleh diketik dengan koma atau titik. Satuan tidak perlu diketik. Jika anak mengetik satuan, dalam bahasa Inggris atau Indonesia, satuannya harus sesuai dengan yang diminta soal, jadi <code>80 kg</code> tidak diterima untuk panjang dalam sentimeter.</p>
  <h3>Penghargaan dan lisensi</h3>
  <p>ID Maths Thinkers diadaptasi dari <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> karya ComputingSG, sebuah situs Singapura untuk Primary 1 sampai Secondary 1, melalui edisi Malaysia-nya, <a href="${MALAYSIAN}" rel="noopener">MY Maths Thinkers</a>. Halaman Primary 1 sampai 6 telah disesuaikan untuk Indonesia dan diterjemahkan ke dalam Bahasa Indonesia. Urutan topik setiap kelas mengikuti daftar isi sebuah buku latihan bernalar matematika; tidak ada teks atau gambar dari buku-buku itu yang disalin. <b>Ilustrasi pemandangan dibuat dengan AI</b>; Komo si komodo dan semua diagram matematika digambar dengan kode SVG, dan setiap diagram digambar sesuai dengan bilangan dalam soalnya. Isi dan ilustrasi dibagikan dengan lisensi <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; kodenya berlisensi MIT.</p>
  <p class="note">Menemukan kesalahan atau punya ide? Beri tahu kami melalui <a href="${ISSUES}" rel="noopener">halaman proyek GitHub</a>.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · ID Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isId ? 'id' : 'en-ID'}">${isId ? ABOUT_ID : ABOUT_EN}</div>`;
}

route();

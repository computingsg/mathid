# ID Maths Thinkers · Grade 1 to Grade 6

Free, interactive maths-thinking (HOTS) practice for Indonesian primary pupils from Grade 1 to Grade 6 (Kelas 1–6 SD),
mapped to Kurikulum Merdeka. In English, with a **Bahasa Indonesia** toggle on every page.
**Live site:** https://computingsg.github.io/mathid/ (the home page lists every grade; pick any grade and jump straight to any topic)

- 🔍 **Let's Explore** (Ayo Jelajahi): worked examples revealed one step at a time
- 💡 **Remember** (Ingat): the key ideas in a few sentences
- ✏️ **Practise** (Latihan): questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

## Why
Indonesia scored 364 in mathematics in PISA 2025, 2 points lower than in 2022, even as reading and science improved
([Databoks/Katadata, 11 Sep 2026](https://databoks.katadata.co.id/en/education/statistics/6aa3d11e93641/pisa-2025-indonesian-students-mathematics-skills-decline)).
These pages are higher-order-thinking problem solving that builds the reasoning behind the steps (bernalar kritis), set
in everyday Indonesian life: the warung and the pasar, angkot and KRL rides, Lebaran, Imlek, Nyepi and the 17 August
races, from Aceh to Papua. Pupils meet Komo the young Komodo dragon and four friends: Sari (Yogyakarta), Hendra (Medan),
Made (Denpasar) and Rina (Pontianak).

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1), by way of its Malaysian edition [MY Maths Thinkers](https://github.com/computingsg/mathmy): the Primary 1
to 6 pages were localised for Indonesia (rupiah, names, places, food, festivals) and freshly translated into Bahasa
Indonesia. Questions and stories are **original**. Each grade's topic sequence is modelled on the contents list of a
maths-thinking workbook; no text or images from those books are reproduced. Scene illustrations are **AI-generated**;
Komo the mascot and all maths diagrams are hand-coded SVG drawn to match each question.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`), and progress is stored by topic id.

| Grade | Route | Pages | Questions | Topics include |
|---|---|---|---|---|
| Grade 1 | `#/p1` | 32 | 262 | place value to 100, comparing length, mass and speed, missing signs, < and >, making tens, solids and flat shapes, patterns, counting shapes, queues, sum and difference, undoing number sentences |
| Grade 2 | `#/p2` | 33 | 297 | odd and even, length and mass, the meaning of × and ÷, brackets, perimeter and area on grids, cube puzzles, missing digits, patterns, trees and intervals, sum and times, difference and times, working backwards |
| Grade 3 | `#/p3` | 34 | 306 | decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, calendars, meeting and catching up, bar models, age problems, counting, overlapping groups |
| Grade 4 | `#/p4` | 32 | 283 | number sense, calculation power, seeing shapes, logical thinking, maths modelling, draw a model, work backwards, make a supposition, addition and multiplication principles, overlapping groups, the worst case |
| Grade 5 | `#/p5` | 34 | 299 | factors and primes, area and surface area, logical thinking, journey graphs, diagrams, supposition, equations, counting routes, colouring maps, overlapping, the worst case and the pigeonhole principle |
| Grade 6 | `#/p6` | 29 | 261 | clever calculation, recurring decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements, clock hands, work problems, equations, biggest and smallest |

Each grade ends with a Challenge Zone, and has Maths Stories and Maths in Life pages along the way.

**Kurikulum Merdeka fit.** Topics are mapped to the CP Matematika (BSKAP 032/H/KR/2024) for Fase A (Grades 1–2),
Fase B (Grades 3–4) and Fase C (Grades 5–6). The maths sequence comes from Singapore and runs ahead of the Indonesian CP:
many pages are HOTS enrichment, and some go beyond SD (negative numbers, recurring decimals, circles, cylinders and
cones, the pigeonhole principle, clock-hand problems). Each topic's "Notes for parents & teachers" says where it fits;
the summary and the main gaps are in [docs/MERDEKA-ALIGNMENT.md](docs/MERDEKA-ALIGNMENT.md) (per-unit tables in
`docs/merdeka/`).

**Money** is in rupiah. The rupiah has no cents, so every amount from the Malaysian edition was multiplied by 1 000
(a few by 10 000 for realism) and every answer that depends on it was recomputed and re-verified.

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution.

## English and Bahasa Indonesia
The **EN | ID** switch in the top bar saves the choice in `localStorage` (`idmt-lang`) and reloads the page; a link with
`?lang=id` (or `?lang=en`) sets it once. `<html lang>` is `en-ID` or `id`. Answer checking is the same in both
languages and accepts both number styles: `2.5` or `2,5`, `12500`, `12,500` or `12.500`, with or without `Rp`, and
units such as `cm`, `jam`, `menit` and `detik` are ignored. A comma or dot followed by exactly three digits can mean
thousands or a decimal; any other one is a decimal mark, so `2,5` is never read as 25. In a box printed as `Rp{0},000`
the full amount is accepted too.

How the Indonesian text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary in `js/i18n.js`; `t('English')`
   returns the Indonesian in Indonesian mode.
2. **Catalog** (grade, part and unit titles, blurbs, topic titles): `i18n/id/catalog.json`, English → Indonesian, fetched at startup.
3. **Topic content**: translators write `i18n/id/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/id/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                  # build js/i18n/id/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, Indonesian]`. Before a topic is shown in Indonesian mode, the browser
   fetches that grade's file once, walks the topic with `js/walk.js` (the same walker as `tools/i18n/walk.mjs`) and swaps
   in each string whose English hash still matches. A missing, stale or unreachable translation simply stays in English.
4. **Words in diagrams** (SVG labels and step tables): `i18n/id/art.json`, English → Indonesian, fetched as it is. A key
   `<topicId>|English` wins for that topic. Numbers and units (`km/h`, `min`, `h`) change by themselves. `node
   tools/i18n/test.mjs` lists any label that has no entry.

See `LOCALISE.md` for the localisation and translation rules.

## Develop
A plain static site, with no build step (only the Indonesian content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # Indonesian layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has Indonesian
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Grade 4) and `js/content/p1/` … `js/content/p6/` (the other grades); each folder
has a `catalog.js` course map. SVG drawings (Komo, the pupils and the maths diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg) via [computingsg/mathmy](https://github.com/computingsg/mathmy).

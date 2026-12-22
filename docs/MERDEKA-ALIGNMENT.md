# ID Maths Thinkers and Kurikulum Merdeka: alignment map

**Reference:** Capaian Pembelajaran (CP) Matematika, Keputusan Kepala BSKAP No. 032/H/KR/2024. The 2025 CP revision
(No. 046/H/KR/2025) changed only Pendidikan Agama dan Budi Pekerti, so the maths CP below still applies.
Phases: **Fase A** = Grades 1–2, **Fase B** = Grades 3–4, **Fase C** = Grades 5–6. Elements: Bilangan, Aljabar,
Pengukuran, Geometri, Analisis Data dan Peluang.

The site's pages started life as Singapore Primary 1–6 maths-thinking (HOTS) problems, adapted first for Malaysia and
now for Indonesia. The settings, names, money and language are Indonesian. The **maths sequence is still the
Singapore one**, and Singapore teaches most topics earlier and with bigger numbers than the Indonesian CP. This
document says where each topic fits so that teachers and parents can pick pages for a child, and so the gaps are clear.

Per-unit tables (one row per topic, with notes): [`docs/merdeka/`](merdeka/), e.g. `p4-unit6b.md`.
Each topic's "Notes for parents & teachers" box on the site says the same thing in a sentence.

## Summary

Fit: **Core** = the topic's maths is in the CP for that grade's fase. **Partly** = some questions are in the fase, others
go further (bigger numbers, an operation from a later fase). **Enrichment** = uses in-fase maths in non-routine HOTS
problems that the CP does not name. **Beyond SD** = needs maths that Indonesia teaches in SMP or later.

| Site level | Fase | Topics | Core | Partly | Enrichment | Beyond SD |
|---|---|---|---|---|---|---|
| Grade 1 (`#/p1`) | A | 32 | 10 | 10 | 10 | 2 |
| Grade 2 (`#/p2`) | A | 38 | 5 | 12 | 20 | 1 |
| Grade 3 (`#/p3`) | B | 35 | 8 | 10 | 10 | 7 |
| Grade 4 (`#/p4`) | B | 32 | 1 | 11 | 13 | 7 |
| Grade 5 (`#/p5`) | C | 35 | 4 | 10 | 20 | 1 |
| Grade 6 (`#/p6`) | C | 37 | 7 | 6 | 5 | 19 |
| **Total** | | **209** | **35** | **59** | **78** | **37** |

So about 4 in 10 topics sit at least partly inside the CP for their grade, about 4 in 10 are HOTS enrichment, and about
2 in 10 (mostly Grade 6) go beyond SD. That is by design for a problem-solving site, but it means **the site is a
supplement, not a replacement for the textbook sequence**.

## The main gaps

### 1. Pace and number range (the biggest gap)
The CP number ranges are much smaller than the Singapore-derived content:

| | CP range | Site uses |
|---|---|---|
| Fase A (Grades 1–2) | numbers to 100; + and − to 20 | Grade 1: 3-digit numbers, 2-digit + with regrouping. Grade 2: × and ÷, numbers to 1 000 |
| Fase B (Grades 3–4) | numbers to 10 000; + and − to 1 000; × and ÷ to 100 | products and sums to 100 000, long multiplication and division |
| Fase C (Grades 5–6) | numbers to 1 000 000; four operations to 100 000 | mostly within range |

Grade 2 is the clearest case: almost every page after the first section needs × or ÷, which Indonesia starts in Fase B.
Since December 2026 Grade 2 opens with five gentle pages inside Fase A (**Grade 2 Basics**, `p2K1`–`p2K5`), and Grade 6
opens with seven pages inside Fase C (**Grade 6 Core**, `p6K1`–`p6K7`). A Grade 2 pupil can do these and the Grade 1
pages first; a Grade 3 pupil may find the rest of Grade 2 a good fit.

### 2. Topics taught later in Indonesia
- **Fractions:** improper fractions and mixed numbers (site Grade 4) are Fase C. Fraction × fraction and ÷ by a fraction
  (site Grades 5–6) go beyond Fase C, which only multiplies and divides fractions by whole numbers.
- **Decimals:** Fase B stops at hundredths; Fase C compares decimals with **one** decimal place. Site pages compare 2 to 6
  places, multiply decimals and use recurring decimals (SMP).
- **Perimeter and area:** perimeter and area of composite shapes are Fase C; the site has them in Grades 2–4.
- **Measurement:** speed, distance and time (site Grades 1, 4, 5) are SMP. Measuring angles is Fase C; angle facts
  (angles in a triangle, around a point, tessellations) are SMP.
- **Geometry:** building cube arrangements and front/top/side views are Fase C (site Grade 1–2). Circles
  (circumference and area) are not in the Fase C CP and are taught in SMP; many schools still use older Grade 6
  textbooks that include them. Surface area (site Grade 5) and cylinder/cone volume (site Grade 6) are SMP.
- **Data:** the CP has tallies, pictographs, bar charts and frequency tables. Mean, median and mode (site Grades 4–6)
  are SMP.
- **Coordinates:** positions on a grid map are Fase C; site Grade 4 uses them.
- **Social arithmetic:** discount, profit and loss (site Grade 6) are usually Grade 7 (aritmetika sosial).

### 3. Not in SD at all (kept as HOTS enrichment, marked on each page)
Negative numbers; recurring decimals; letters as variables and equations; inequalities; powers and Pythagoras; defined
operations; permutations, combinations and round tables; the pigeonhole principle and worst-case problems; Venn
diagrams with three sets; chickens-and-rabbits supposition; work rates; clock-hand angles; route counting, map colouring
and the bridges of Königsberg; binary numbers; Pick's rule.

### 4. Where the site fits the CP well
- **Fase A:** place value to 100, comparing and ordering, the "=" sign and missing numbers in + and −, making ten,
  flat and solid shapes, non-numeric patterns, comparing length and mass directly, pictographs.
- **Fase B:** money problems in **thousands of rupiah** (the CP's "satuan ribuan": many money answer boxes are
  `Rp□.000`), multiples and factors, equivalent fractions, number patterns, properties of quadrilaterals and
  triangles, bar charts.
- **Fase C:** KPK and FPB, larger numbers, money problems, unit ratios and proportion, time durations, perimeter and
  area of polygons, likelihood ("which is more likely").

### 5. What changed in the maths for Indonesia
- **Money:** the rupiah has no cents, so every ringgit amount was multiplied by 1 000 (RM2.50 → Rp2.500) and every
  dependent answer, option, hint, solution and diagram label was recomputed and re-verified (`tools/verify/`). A few
  questions used × 10 000 for realism (a car park, a restaurant set meal, a coach hire), and some items were swapped
  for cheaper ones (a bicycle became sports shoes or a school bag). Money answers are now whole rupiah.
- **Side effect:** money no longer practises decimals (e.g. the Grade 3 question ordering RM4.09, RM4.1, RM4.19, RM4.90
  now orders Rp4.090, Rp4.100, Rp4.190, Rp4.900). The decimals topics themselves are unchanged.
- **Decimal comma:** Indonesian text uses 2,5 and 12.500. Answer boxes accept both styles (2,5 or 2.5; 12.500 or
  12,500 or 12500). Numbers drawn inside SVG diagrams still use the decimal point in both languages.

## Suggestions for a later round
1. Add a "Fase" filter or badge on the level pages so pupils can find pages that match their grade.
2. Have an Indonesian SD teacher review the Bahasa Indonesia wording and the realism of prices.

# Localising ID Maths Thinkers (Indonesia)

This repo is a copy of `computingsg/mathmy` (the Malaysian Year 1 to 6 adaptation), which itself came from
`computingsg/mathsg` (Singapore). We are turning it into an **Indonesian** site for Grade 1 to Grade 6 (Kelas 1 to 6 SD):
English first, with a **Bahasa Indonesia** toggle. Read `AUTHORING.md` for how a topic object is built.
This file says what to change and how to translate.

Why: Indonesia scored 364 in mathematics in PISA 2025, 2 points lower than in 2022, while reading and science improved
(Databoks/Katadata, 11 Sep 2026). These pages are HOTS (higher-order thinking) problem solving set in Indonesian life,
built to give pupils the reasoning behind the steps (bernalar kritis), the aim of Kurikulum Merdeka.

The starting English is **Malaysian** (RM, ringgit, sen, Rimau, Aisyah, KSSR, mamak, Hari Merdeka 31 Aug…). Every
Malaysian (and any leftover Singapore) detail must become Indonesian.

## 1. The cast (already changed in `js/art.js`; keep the `who:` keys)
| key | name | who they are |
|---|---|---|
| `leo` | **Komo** | the mascot, a young Komodo dragon from Komodo Island, NTT (was Rimau the tiger cub). "Rimau" → "Komo", "tiger cub" → "Komodo dragon" / "little Komodo". |
| `aisyah` | **Sari** | Javanese girl from Yogyakarta, wears a jilbab (was Aisyah) |
| `weiming` | **Hendra** | Chinese-Indonesian boy from Medan (was Wei Ming) |
| `arjun` | **Made** | Balinese boy from Denpasar (was Arjun) |
| `chloe` | **Rina** | Dayak girl from Pontianak, West Kalimantan (was Dayang). Dayang's → Rina's. |

Watch the grammar after renaming (his/her: Sari and Rina are girls, Hendra and Made are boys, Komo is "he").

## 2. Money: Rupiah has no cents, so numbers change (the one place where maths numbers change)
Rule: **multiply every ringgit amount by 1 000.** RM1 → Rp1,000 · RM12.50 → Rp12,500 · 50 sen → Rp500 · 20 sen → Rp200 ·
10 sen → Rp100 · 5 sen → Rp50. This maps onto real Indonesian money: coins Rp100, Rp200, Rp500, Rp1,000; notes
Rp1,000, Rp2,000, Rp5,000, Rp10,000, Rp20,000, Rp50,000, Rp100,000. (Rp50 coins exist but are rarely used: fine to keep,
or reword the item.)
- **Write** amounts as `Rp12,500` in English (no space, comma for thousands) and `Rp12.500` in Indonesian (dot for
  thousands). "ringgit" → "rupiah". "sen"/"cents" disappear. "RM0.85" → "Rp850".
- **Recompute everything that depends on the amount**: blank answers, MCQ options (keep the option order and which index
  is correct), `show:` texts, hints, solutions, explore/master steps, tables, SVG labels and any number drawn in the art,
  and the unit's verification script in `tools/verify/`. Things that are **not** money amounts stay the same: how many
  coins/items, ratios, fractions of an amount, percentages, ages, lengths.
- Answer boxes: `template: 'RM{0}'` → `'Rp{0}'` with the answer × 1000 (`answer: 8` → `answer: 8000`;
  `answer: 2.35` → `answer: 2350`). Decimal money answers become whole numbers; that is intended.
- **Thousands as the unit (Fase B says "satuan ribuan").** In Grades 1 to 3, or wherever a × 1000 answer would be far
  bigger than the numbers the topic is about, you may keep the small answer and put the thousands in the template:
  English `template: 'Rp{0},000'`, Indonesian `"Rp{0}.000"`, with `answer: 8` meaning Rp8,000. Only when the amount is a
  whole number of thousands. In prose still write the full amount (Rp8,000).
- **Realism:** after × 1000 some prices are too cheap (a bicycle for Rp120,000). If so, change the *item* to something
  that costs about that much (a kite, a ball, a book), or, only if needed, use × 10 000 for that whole question and
  recompute. Never use different factors inside one question or story. List each such choice in your report.
- Exact division must still work: e.g. sharing Rp12,500 among 4 is Rp3,125. That is fine; if a × 1000 amount gives an
  answer that is not a whole rupiah, choose a nearby setting and recompute, and report it.
- Foreign currency (KSSR Year 3 to 4 had it): Malaysian ringgit ↔ another currency becomes rupiah ↔ e.g. Singapore dollar
  or US dollar; recompute or keep the foreign side as is.

## 3. Localise the English (edit the unit `.js` files in place)
Apart from §2, do **not** change any number, answer, option order, question id or the maths. Change words and settings.
- **Levels and school:** Year 4 / Tahun 4 → Grade 4 (Kelas 4 in Indonesian). Form 1 → Grade 7 (Kelas 7, SMP).
  Teacher: "Bu Ani", "Pak Budi", "Bu Guru". Co-curricular → extracurricular (ekstrakurikuler), Pramuka (scouts).
  School canteen (kantin), Monday flag ceremony (upacara bendera), class leader (ketua kelas), school sports day (class
  meet / lomba olahraga). End of Year 6 / KPM → end of Grade 6; ministry: Kemendikdasmen. KBAT → HOTS.
- **Names:** keep the mix from all over Indonesia. Javanese (Budi, Siti, Joko, Wulan, Bayu, Dewi, Pak Slamet, Bu Sri),
  Sundanese (Asep, Euis, Cecep, Neng Lilis), Minang (Rizky, Fadli, Uni Mira), Batak (Togar, Rotua,
  Pak Simanjuntak, Butet), Bugis/Makassar (Andi, Daeng Rani), Betawi (Bang Mamat, Mpok Ijah), Acehnese (Teuku Rizal,
  Cut Nyak Rini), Balinese (Wayan, Ketut, Nyoman, Putu), Chinese-Indonesian (Kevin, Felicia, Ko Hendrik, Ci Mei, Om Liem),
  Dayak (Lewis, Juita, Pak Ilai), Manado (Nona, Rio), Ambon (Maria, Johanis), NTT (Yosef, Ina, Bu Maria), Papua (Yohana,
  Elias, Martha, Pak Wenda), Sasak (Lalu Ahmad, Baiq Nurul). Malaysian-only names (e.g. Dayang, Nurul Ain, Wei Ming,
  Puan Zainab, Encik) → Indonesian ones. Many Malay names (Siti, Farid, Hafiz) are also Indonesian: may stay.
  Titles: Pak, Bu, Kak, Mas, Mbak, Om, Tante.
- **Places:** Malaysia → Indonesia (or a city). Use places across the islands: Jakarta, Bandung, Surabaya, Semarang,
  Yogyakarta, Solo, Malang, Medan, Banda Aceh, Padang, Palembang, Pekanbaru, Pontianak, Balikpapan, Banjarmasin,
  Samarinda, Makassar, Manado, Palu, Kendari, Ambon, Ternate, Kupang, Labuan Bajo, Mataram, Denpasar, Jayapura, Sorong,
  Merauke, Nusantara (IKN). Housing: rumah, kompleks perumahan, kampung, rusun (flats), apartemen; unit "B-05-12" may
  stay. Transport: MRT Jakarta, KRL Commuter Line, TransJakarta bus, LRT Jabodebek, Whoosh fast train (Jakarta–Bandung),
  angkot, ojek, becak, ferry (kapal feri, Pelni ship). Touch 'n Go → e-money card. KLCC/Petronas Towers → Monas.
  Langkawi/Redang → Bali, Lombok, Labuan Bajo, Raja Ampat, Pulau Seribu. Zoo Negara → Ragunan Zoo / Taman Safari.
  Petrosains → Taman Pintar (Yogyakarta). KLIA → Soekarno–Hatta Airport. Penang Hill / Cameron → Puncak, Bromo, Dieng.
  Perdana Botanical Garden → Kebun Raya Bogor. Also Borobudur, Prambanan, Lake Toba, TMII, Kota Tua.
- **Food and shops:** warung, warteg, kantin, pasar (traditional market), pasar malam, toko kelontong, food carts (gerobak
  bakso). Roti canai → martabak / roti bakar. Nasi lemak → nasi uduk / nasi kuning. Teh tarik → es teh manis. Kuih → kue
  (klepon, onde-onde, kue lapis, kue cubit, nastar). Also nasi goreng, mie ayam, bakso, sate, soto, gado-gado, rendang,
  nasi padang, pempek, coto Makassar, papeda, gorengan, pisang goreng, tempe, tahu, kerupuk, es cendol / es dawet,
  martabak manis, salak, rambutan, mangga, durian. Mamak stall → warung. Kopitiam → warung kopi.
- **Festivals and events:** Hari Merdeka 31 Aug / Merdeka parade → Independence Day 17 August (HUT RI) with lomba
  17-an (sack race, kerupuk-eating race, panjat pinang) and the flag ceremony. Malaysia Day → Sumpah Pemuda (28 Oct) or
  Hari Pancasila (1 June). Hari Raya → Lebaran (Idulfitri): mudik, ketupat, THR / salam tempel money, open house,
  halalbihalal. Ang pau → angpao (Imlek). Also Iduladha, Nyepi and Galungan (Bali), Waisak (Borobudur), Christmas
  (Natal), Easter, Cap Go Meh, Hari Kartini (21 Apr), Hari Batik (2 Oct), Hari Pendidikan Nasional (2 May), Hari
  Pahlawan (10 Nov), Gawai Dayak / Naik Dango (Kalimantan), Pasola (Sumba), Tabuik (Pariaman).
- **Values (light touch, never preachy):** gotong royong, musyawarah, toleransi and Bhinneka Tunggal Ika, sopan santun,
  saving in a celengan, sharing, caring for nature (sampah, banjir, mangroves), respect for elders, Pancasila.
- **Weather:** tropical: rainy season (musim hujan) and dry season (musim kemarau), floods, haze. No snow.
- **Time zones:** Indonesia has WIB (UTC+7), WITA (UTC+8) and WIT (UTC+9): great for time puzzles.
- **Adult notes (`adult`):** replace KSSR references with Kurikulum Merdeka (Capaian Pembelajaran, BSKAP 032/H/KR/2024,
  unchanged for maths in 046/H/KR/2025). Say e.g. "Within Kurikulum Merdeka Fase B (Grades 3–4), Bilangan: equivalent
  fractions" or "Enrichment (HOTS): beyond Fase C" using §6. Keep the common-mistakes and tip parts. "bar model" stays
  "bar model" (Indonesian: model batang).
- **Images:** each `img` has `alt` text. Update names/places in the alt when the picture still fits (a girl, a classroom,
  flats, a market). **Delete the whole `img` property** (the SVG `art` then shows) when the picture shows something only
  Singapore or Malaysia has (Merlion, Marina Bay, Petronas Towers, a Malaysian/Singapore flag or signage, ringgit or
  dollar notes with readable values) or a lion/tiger mascot.
- **SVG text** inside drawings: change Malaysian words and every money label ("RM5" → "Rp5,000").
- Code comments at the top of unit files: "Malaysian context" → "Indonesian context".

## 4. Translate to Bahasa Indonesia (a JSON file, not the JS)
This is a fresh translation into **Bahasa Indonesia**, not Malay. Do not look at or reuse any Bahasa Melayu file.
After your English edits, for each unit file run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<name>.en.json`
and write `i18n/id/<level>-<unitfile>.json` (e.g. `i18n/id/p1-unit1.json`; Grade 4 files are `i18n/id/p4-unit4b.json`)
with **the same keys** and the Indonesian text as values. Translate every key. Check it with
`node tools/i18n/build.mjs --check i18n/id/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line.
NUMBERS DIFFER lines are warnings: a number may differ only if it is written in words on one side, or by separator style.

Rules:
- Standard Indonesian (KBBI, EYD V), as in Kemendikdasmen maths books for SD: warm, simple, for children. Address the
  pupil as "kamu". Avoid Malay words: use *uang* (not wang), *kamu bisa* / *dapat* (not boleh for ability), *berapa banyak*,
  *menit* (not minit), *detik* (not saat), *derajat* (not darjah), *halaman* (not muka surat), *pensil*, *sepeda* (not
  basikal), *mobil* (not kereta), *kereta* = train, *bus*, *kantor*, *karena*, *harus*, *pertama kali*, *sama dengan*,
  *bilangan* (not nombor), *angka* (digit), *selisih*, *jumlah*, *kali/dikali*, *dibagi*.
- **Number style in Indonesian text:** decimal comma (2,5 kg; 0,75), dot for thousands (10.000; Rp12.500). Do **not**
  change numbers inside `[[...]]` markup (keep `[[r:0.1(6)]]` exactly), inside HTML tags/attributes, or inside `<svg>`.
  Years and times: 2026, 07.30 (Indonesian time style uses a dot: pukul 07.30) is fine in prose.
- Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML tag
  and attribute, names, symbols (+ − × ÷ = < >), units (cm, m, km, kg, g, l, ml). "km/h" → "km/jam" in prose and in
  templates.
- Maths terms (Kurikulum Merdeka / SD books): nilai tempat; satuan, puluhan, ratusan, ribuan; bilangan cacah; bilangan
  ganjil/genap; jumlah; selisih; hasil kali; hasil bagi; sisa; pecahan; pembilang; penyebut; pecahan senilai; pecahan
  biasa; pecahan campuran; pecahan tidak sejati; desimal; persen; faktor; kelipatan; KPK; FPB; bilangan prima; keliling;
  luas; volume; sudut (lancip, siku-siku, tumpul); persegi; persegi panjang; segitiga; jajar genjang; trapesium;
  lingkaran; jari-jari; diameter; keliling lingkaran; kubus; balok; prisma; tabung; kerucut; limas; bola; jaring-jaring;
  rata-rata; modus; median; jangkauan; perbandingan; skala; kecepatan; debit; diagram batang (bar chart); diagram
  lingkaran (pie chart); piktogram; turus (tally); tabel; pola bilangan; taksiran; pembulatan; model batang (bar model);
  coba-coba (guess and check); bekerja mundur; pengandaian (supposition); prinsip sarang merpati; diagram Venn; kasus
  terburuk; bilangan bulat negatif; desimal berulang; susunan (permutations); kemungkinan / peluang.
- Titles: short and child-friendly. A hint stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the English answer. If its answer is an English
  word, add the Indonesian word to the JS answer as an array, e.g. `answer: ['even', 'genap']`.

**Labels in diagrams** (SVG text, step tables) are not in the unit files. Add each new label to `i18n/id/art.json`, and keep it
about as short as the English, because it has to fit the same space. `node tools/i18n/test.mjs` lists the missing ones.

## 5. Check, then report
- `node tests.mjs` must print `0 problems` for your files (another helper may be mid-edit in other files; ignore theirs).
- Run your unit's verify scripts in `tools/verify/` and update them for every money change so they print no BAD/problems.
- `grep -niE "malaysia|ringgit|\bRM ?[0-9]|\bsen\b|rimau|tiger|aisyah|wei ming|arjun|dayang|kssr|kbat|year [1-6]|tahun [1-6]|mamak|merdeka|singapore|hdb|\\$[0-9]|leo\b|chloe" <your files>`
  should only show things you decided to keep on purpose (code keys `who: 'aisyah'` etc. stay).
- Write `docs/merdeka/<level>-<unitfile>.md`: one table row per topic:
  `| topic id | English title | Kurikulum Merdeka fase, grade and element (or "Enrichment (HOTS)") | fit: Core / Partly / Enrichment / Beyond SD | note |`
  Flag anything taught in a different grade in Indonesia (often later: Indonesian ranges are smaller), or not in SD at all.
- Do not edit `catalog.js`, `app.js`, `engine.js`, `format.js`, `art.js`, `i18n.js`, `css`, other helpers' files, and do not run git.

## 6. Kurikulum Merdeka Mathematics (CP, BSKAP 032/H/KR/2024) at a glance
Elements: Bilangan, Aljabar, Pengukuran, Geometri, Analisis Data dan Peluang.
- **Fase A (Grades 1–2):** whole numbers to 100 (read, write, place value, compare, order, compose/decompose); add and
  subtract with objects up to 20; halves and quarters. The "=" sign in + and − sentences up to 20; non-numeric patterns.
  Compare length, mass and duration directly; measure length with non-standard units. Flat shapes (triangle,
  quadrilateral, polygon, circle) and solids (cuboid, cube, cone, sphere); compose/decompose flat shapes; position words.
  Sort and present data with tallies and pictographs (up to 4 categories).
- **Fase B (Grades 3–4):** whole numbers to 10 000; money problems in thousands; add and subtract to 1 000; multiply and
  divide to 100; multiples and factors; compare fractions with numerator 1 or the same denominator; equivalent fractions;
  tenths and hundredths as decimals; hundredths and percent. Unknowns in + and − sentences to 100; number patterns with
  + and − to 100. Length and mass in standard units (cm ↔ m); area and volume with non-standard and whole standard
  units. Properties of quadrilaterals, triangles, polygons; compose/decompose shapes. Tables, pictographs and bar charts
  (scale of one).
- **Fase C (Grades 5–6):** whole numbers to 1 000 000; money problems; four operations to 100 000; LCM (KPK) and HCF (FPB);
  compare and order fractions incl. mixed numbers; + and − of fractions; × and ÷ of fractions by whole numbers; fractions
  ↔ decimals; compare decimals with one decimal place. Unknowns in the four operations to 1 000; patterns with × and ÷;
  proportional reasoning with unit ratios. Perimeter and area of triangles, quadrilaterals, polygons and composite
  shapes; time durations; measuring angles. Build and take apart cubes, cuboids and combinations; front/top/side views;
  positions on a grid map. Pictographs, bar charts, frequency tables; which events are more likely.
- **Not in SD (say "Beyond SD" or "Enrichment (HOTS)"):** negative numbers, recurring decimals, letters as variables in
  equations, powers beyond squares/cubes, circle area and circumference (not in the Fase C CP; taught in SMP), volume
  of cylinders/cones, mean/median/mode as formal statistics (SMP), ratio problems beyond unit rates, speed formulas
  (SMP), permutations and combinations, pigeonhole principle, chickens-and-rabbits supposition, clock-hand angles, work
  rates, defined operations, inequalities. They stay as HOTS enrichment: say so in `adult` and the table.

## The batik look

- Colours, fonts and layout live in `css/style.css`. The palette follows Javanese batik dyes: cream cloth, sogan brown, terracotta, indigo, turmeric, leaf green and plum. Headings use Laila and text uses Andika, a typeface made for new readers.
- Each grade has its own cloth in `img/batik/`: kawung (1), truntum (2), mega mendung (3), parang (4), ceplok (5) and tambal (6). `CLOTHS` in `js/app.js` holds the names and notes.
- Diagram colours are changed only in shade by the rules at the end of `css/style.css`, so a bar that a question calls red is still red.
- Pictures drawn in the batik style have names ending in `-batik.webp`. Any other picture gets a light brown wash from the stylesheet.

// P2 (Grade 2) Unit 4 · Calculation Power — original content, Indonesian context.
// Topics: split and make tens/hundreds; how multiplication works (split the tens and ones);
// how division works (split into easy parts); Maths Story: the magic square lantern; Maths in Life: did Pak Ravi really earn Rp15,000?
import { svg, T, INK } from './draw.js';

// a number split into parts: top number, then branches to parts
export function split(n, parts, { label = '' } = {}) {
  const W = Math.max(140, parts.length * 70 + 20), cx = W / 2;
  let g = `<rect x="${cx - 34}" y="6" width="68" height="30" rx="8" fill="#fff4d1" stroke="${INK}" stroke-width="2"/>` + T(cx, 27, n, { size: 17, font: 'Baloo 2, sans-serif' });
  parts.forEach((p, i) => {
    const x = (W / (parts.length + 1)) * (i + 1);
    g += `<line x1="${cx}" y1="36" x2="${x}" y2="58" stroke="${INK}" stroke-width="2"/><rect x="${x - 28}" y="58" width="56" height="28" rx="8" fill="#e2f6ff" stroke="${INK}" stroke-width="2"/>` + T(x, 78, p, { size: 16, font: 'Baloo 2, sans-serif' });
  });
  return svg(`0 0 ${W} 92`, g, label || `${n} split into ${parts.join(' and ')}`, `style="max-width:${W}px"`);
}
// an area-style split for multiplication: (tens + ones) × m drawn as two boxes
function areaSplit(tens, ones, m, { label = '' } = {}) {
  const s = 9, w1 = tens * s, w2 = Math.max(ones * s, 30), h = 60, W = w1 + w2 + 40;
  let g = `<rect x="20" y="24" width="${w1}" height="${h}" fill="#ffd27a" stroke="${INK}" stroke-width="2"/><rect x="${20 + w1}" y="24" width="${w2}" height="${h}" fill="#b8e6ff" stroke="${INK}" stroke-width="2"/>`;
  g += T(20 + w1 / 2, 18, tens, { size: 14 }) + T(20 + w1 + w2 / 2, 18, ones, { size: 14 }) + T(10, 24 + h / 2 + 5, m, { size: 14 });
  g += T(20 + w1 / 2, 24 + h / 2 + 6, `${tens} × ${m} = ${tens * m}`, { size: 13 }) + T(20 + w1 + w2 / 2, 24 + h / 2 + 6, `${ones * m}`, { size: 13 });
  return svg(`0 0 ${W} ${h + 30}`, g, label || `A rectangle ${tens + ones} by ${m} split into a ${tens} by ${m} part and a ${ones} by ${m} part`, `style="max-width:${Math.min(W, 380)}px"`);
}
// a 3 by 3 magic square; cells: array of 9 values, null for a blank, string label for a lettered blank
export function magic(cells, { label = '', hl = [] } = {}) {
  const s = 52, W = 3 * s + 16;
  let g = '';
  cells.forEach((v, i) => {
    const x = 8 + (i % 3) * s, y = 8 + Math.floor(i / 3) * s, blank = v === null || typeof v === 'string';
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${hl.includes(i) ? '#fff4d1' : blank ? '#f3f6fb' : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== null) g += T(x + s / 2, y + s / 2 + 8, v, { size: 22, font: 'Baloo 2, sans-serif', fill: typeof v === 'string' ? '#ff6b5b' : INK });
  });
  return svg(`0 0 ${W} ${W}`, g, label || `A 3 by 3 square with the numbers ${cells.map(v => (v === null ? 'blank' : v)).join(', ')}`, `style="max-width:${W + 20}px"`);
}
// a trade chain: rows of [buy/sell, amount]
function trades(rows, { label = '' } = {}) {
  const h = 34, W = 300;
  let g = '';
  rows.forEach(([kind, amt], i) => {
    const y = 6 + i * h, buy = kind === 'buy';
    g += `<rect x="8" y="${y}" width="90" height="${h - 6}" rx="8" fill="${buy ? '#ffe3ec' : '#e3fbf4'}" stroke="${INK}" stroke-width="1.6"/>` + T(53, y + 19, buy ? 'buys for' : 'sells for', { size: 13, fill: buy ? '#d8473a' : '#1a9e5a' });
    g += T(130, y + 20, `Rp${amt},000`, { size: 17, font: 'Baloo 2, sans-serif', anchor: 'start' });
  });
  return svg(`0 0 ${W} ${rows.length * h + 8}`, g, label, 'style="max-width:260px"');
}

// ---------- t06 · Split and make tens ----------
const t06 = {
  id: 'p2t06',
  title: 'Split and Make Tens',
  intro: 'Numbers that end in <b>0</b> are easy to add and subtract. So <b>split</b> a number into easy parts, or <b>round</b> it to a nearby ten or hundred and then fix the difference. For example, 98 is 100 − 2, so <b>438 + 98 = 438 + 100 − 2</b>.',
  skills: ['Split into hundreds, tens and ones', 'Round, then fix', 'Make tens'],
  img: { src: 'img/p2/t06-banner.webp', alt: 'In a bright school library a man carries in a box of new books to the librarian while pupils read on beanbags.' },
  explore: {
    setup: 'The school library has <b>438</b> books. A parent donates <b>98</b> more. How many books are there now? Can you do it in your head?',
    img: { src: 'img/p2/t06-explore.webp', alt: 'Hendra unpacks a box of new picture books while Sari puts them on the library shelf.' },
    art: () => split(98, ['100', '− 2'], { label: '98 shown as 100 take away 2' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '438 + 98… I need to carry twice. That\'s hard in my head.' },
      { who: 'leo', mood: 'teach', text: '98 is very close to <b>100</b>. Add 100 instead: 438 + 100 = 538.' },
      { who: 'aisyah', text: 'But we added 2 too many, so take 2 away: 538 − 2 = <b>536</b>.' },
      { who: 'leo', mood: 'teach', text: 'You can also <b>split</b> a number. 226 + 305 = 226 + 300 + 5 = 526 + 5 = <b>531</b>.' },
      { who: 'chloe', mood: 'happy', text: 'And for taking away: 352 − 99 = 352 − 100 + 1 = <b>253</b>. Take away 1 too many, so give 1 back!' },
    ],
  },
  keys: [
    { title: 'Split', text: '226 + 305 = 226 + 300 + 5. Add the hundreds first, then the rest.' },
    { title: 'Round up, then fix', text: '+ 98 is the same as + 100 − 2.' },
    { title: 'Subtract and give back', text: '− 99 is the same as − 100 + 1.' },
    { title: 'Make tens', text: '37 + 48 + 3: add 37 + 3 = 40 first, then 40 + 48 = 88.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split the second number to add.',
      template: '245 + 302 = 245 + 300 + 2 = {0}', blanks: [{ answer: 547 }],
      hint: '245 + 300 = 545.', solution: ['245 + 300 = 545, then 545 + 2 = <b>547</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Round up, then fix.',
      template: '167 + 99 = 167 + 100 − 1 = {0}', blanks: [{ answer: 266 }],
      hint: '167 + 100 = 267.', solution: ['267 − 1 = <b>266</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Make a ten first.',
      template: '26 + 38 + 4 = {0}', blanks: [{ answer: 68 }],
      hint: '26 + 4 = 30.', solution: ['26 + 4 = 30, then 30 + 38 = <b>68</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Subtract and give back.',
      template: '453 − 98 = {0}', blanks: [{ answer: 355 }],
      hint: 'Take away 100, then give back 2.', solution: ['453 − 100 = 353.', 'We took away 2 too many, so 353 + 2 = <b>355</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find a clever way.',
      template: '199 + 199 = {0}', blanks: [{ answer: 398 }],
      hint: 'Each 199 is 200 − 1.', solution: ['200 + 200 = 400.', 'Each was 1 too many: 400 − 2 = <b>398</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Group the numbers to make tens.',
      template: '17 + 25 + 13 + 5 = {0}', blanks: [{ answer: 60 }],
      hint: '17 + 13 = 30 and 25 + 5 = 30.', solution: ['(17 + 13) + (25 + 5) = 30 + 30 = <b>60</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Made has saved <b>Rp500,000</b> in his celengan (piggy bank). He buys a pair of school shoes for <b>Rp198,000</b> and a school bag for <b>Rp49,000</b>. How much money is left?',
      template: 'Rp{0},000', blanks: [{ answer: 253 }],
      hint: 'Rp198,000 is Rp200,000 − Rp2,000 and Rp49,000 is Rp50,000 − Rp1,000.', solution: ['Rp198,000 + Rp49,000 = Rp200,000 + Rp50,000 − Rp3,000 = Rp247,000.', 'Rp500,000 − Rp247,000 = <b>Rp253,000</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add them all.',
      template: '9 + 99 + 999 = {0}', blanks: [{ answer: 1107 }],
      hint: 'Each number is 1 less than 10, 100 and 1000.', solution: ['10 + 100 + 1000 = 1110.', 'We added 3 too many: 1110 − 3 = <b>1107</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Find a clever way.',
      template: '600 − 297 − 103 = {0}', blanks: [{ answer: 200 }],
      hint: 'Taking away 297 and then 103 is the same as taking away 297 + 103.', solution: ['297 + 103 = 400.', '600 − 400 = <b>200</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> Kurikulum Merdeka Fase A (Grades 1–2) adds and subtracts within 20 and works with numbers to 100; addition and subtraction within 1 000 is <b>Fase B</b> (Grades 3–4, Bilangan), so this page runs ahead of the Grade 2 CP. The money question uses thousands as the unit (Rp253 thousand), as Fase B does. "Round and adjust" means adding or subtracting a nearby ten or hundred, then fixing the difference.<br><b>Common mistakes:</b> fixing in the wrong direction (+ 98 → + 100 + 2 instead of − 2).<br><b>Tip:</b> ask "did I add too much or too little?" before fixing.',
};

// ---------- t07 · How multiplication works ----------
const t07 = {
  id: 'p2t07',
  title: 'How Multiplication Works',
  intro: 'To multiply a bigger number, <b>split</b> it into tens and ones, multiply each part, then <b>add</b>. For example, 14 × 3 = 10 × 3 + 4 × 3 = 30 + 12 = 42. This is how the written method works too.',
  skills: ['Split into tens and ones', 'Multiply each part', 'Add the parts'],
  img: { src: 'img/p2/t07-banner.webp', alt: 'A teacher with a clipboard waves as pupils with backpacks queue and climb aboard yellow school buses at the school gate.' },
  explore: {
    setup: 'Sari\'s class is going to Ragunan Zoo in Jakarta. <b>3</b> buses each carry <b>14</b> pupils. How many pupils are going? She only knows her tables up to 10 × 3.',
    img: { src: 'img/p2/t07-explore.webp', alt: 'Sari, holding a clipboard, points along a line of eight pupils waiting beside the school buses.' },
    art: () => areaSplit(10, 4, 3, { label: 'A rectangle 14 wide and 3 tall split into a 10 by 3 part making 30 and a 4 by 3 part making 12' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '14 × 3 isn\'t in my tables. Do I have to add 14 + 14 + 14?' },
      { who: 'leo', mood: 'teach', text: 'You could, but here\'s a faster way. Split 14 into <b>10</b> and <b>4</b>.' },
      { who: 'arjun', text: '10 × 3 = 30. And 4 × 3 = 12.' },
      { who: 'leo', mood: 'teach', text: 'Now add the two parts: 30 + 12 = <b>42</b> pupils. The picture shows both parts.' },
      { who: 'chloe', mood: 'happy', text: 'It works for bigger numbers too: 23 × 4 = 20 × 4 + 3 × 4 = 80 + 12 = <b>92</b>.' },
    ],
  },
  keys: [
    { title: 'Split the big number', text: '14 = 10 + 4. Keep the small number whole.' },
    { title: 'Multiply each part', text: '10 × 3 = 30 and 4 × 3 = 12.' },
    { title: 'Add the parts', text: '30 + 12 = 42, so 14 × 3 = 42.' },
    { title: 'Tens are easy', text: '20 × 4 is 2 tens × 4 = 8 tens = 80.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and multiply.',
      template: '12 × 4 = 10 × 4 + 2 × 4 = {0} + {1} = {2}', blanks: [{ answer: 40 }, { answer: 8 }, { answer: 48 }],
      hint: '10 × 4 = 40.', solution: ['10 × 4 = 40 and 2 × 4 = 8.', '40 + 8 = <b>48</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '30 × 5 = {0} &nbsp;&nbsp; 40 × 2 = {1}', blanks: [{ answer: 150 }, { answer: 80 }],
      hint: '30 × 5 is 3 tens × 5.', solution: ['3 tens × 5 = 15 tens = <b>150</b>.', '4 tens × 2 = 8 tens = <b>80</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out by splitting.',
      template: '13 × 3 = {0}', blanks: [{ answer: 39 }],
      hint: '10 × 3 + 3 × 3.', solution: ['30 + 9 = <b>39</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A packet has <b>24</b> crayons. How many crayons are in <b>5</b> packets?',
      template: '{0} crayons', blanks: [{ answer: 120 }],
      hint: '20 × 5 and 4 × 5.', solution: ['20 × 5 = 100 and 4 × 5 = 20.', '100 + 20 = <b>120</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '16 × 2 = 10 × 2 + {0} × 2', blanks: [{ answer: 6 }],
      hint: '16 = 10 + ?', solution: ['16 = 10 + 6, so the missing number is <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Each box of pastel (fried pastries) costs <b>Rp15,000</b>. Rina buys <b>4</b> boxes. How much does she pay?',
      template: 'Rp{0},000', blanks: [{ answer: 60 }],
      hint: '10 × 4 and 5 × 4.', solution: ['Rp40,000 + Rp20,000 = <b>Rp60,000</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '123 × 3 = {0}', blanks: [{ answer: 369 }],
      hint: '100 × 3 + 20 × 3 + 3 × 3.', solution: ['300 + 60 + 9 = <b>369</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Hendra says: "19 × 5 is 20 fives take away one five." Use his idea.',
      template: '19 × 5 = {0}', blanks: [{ answer: 95 }],
      hint: '20 × 5 = 100.', solution: ['20 × 5 = 100, and one five less: 100 − 5 = <b>95</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The hall has <b>4</b> sections. Each section has <b>12</b> rows of <b>5</b> chairs. How many chairs are there?',
      template: '{0} chairs', blanks: [{ answer: 240 }],
      hint: 'First find the chairs in one section: 12 × 5.', solution: ['One section: 12 × 5 = 50 + 10 = 60 chairs.', '4 sections: 60 × 4 = <b>240</b> chairs.'] },
  ],
  adult: '<b>Curriculum link:</b> multiplication is <b>Kurikulum Merdeka Fase B</b> (Grades 3–4, Bilangan: multiply within 100); Fase A (Grades 1–2) only adds and subtracts. Products such as 123 × 3 = 369 go beyond 100, so for Grade 2 this page is enrichment that prepares for Fase B. The "split into tens and ones" idea is the reason the written method works.<br><b>Common mistakes:</b> multiplying only the ones (14 × 3 = 12); forgetting to add the parts.<br><b>Tip:</b> draw the rectangle. Each part of the rectangle is one easy multiplication.',
};

// ---------- t08 · How division works ----------
const t08 = {
  id: 'p2t08',
  title: 'How Division Works',
  intro: 'To divide a bigger number, <b>split</b> it into parts that are easy to divide, divide each part, then <b>add</b> the answers. For example, 48 ÷ 2 = 40 ÷ 2 + 8 ÷ 2 = 20 + 4 = 24. Check by multiplying back: 24 × 2 = 48.',
  skills: ['Split into easy parts', 'Divide each part', 'Check by multiplying'],
  img: { src: 'img/p2/t08-banner.webp', alt: 'Pupils in PE shirts skip with ropes on the school field while their PE teacher watches.' },
  explore: {
    setup: '<b>2</b> classes share <b>48</b> skipping ropes equally for PE. How many ropes does each class get?',
    img: { src: 'img/p2/t08-explore.webp', alt: 'In the school hall a girl hands out skipping ropes from a big basket to classmates while others start skipping.' },
    art: () => split(48, ['40', '8'], { label: '48 split into 40 and 8' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '48 ÷ 2 is bigger than my tables go. Hmm.' },
      { who: 'leo', mood: 'teach', text: 'Split 48 into <b>40</b> and <b>8</b>. Both are easy to share by 2.' },
      { who: 'weiming', text: '40 ÷ 2 = 20 (4 tens shared by 2 is 2 tens). 8 ÷ 2 = 4.' },
      { who: 'leo', mood: 'teach', text: 'Add them: 20 + 4 = <b>24</b> ropes each. Check: 24 × 2 = 48 ✓' },
      { who: 'arjun', mood: 'happy', text: 'Sometimes a different split works better: 52 ÷ 4 = 40 ÷ 4 + 12 ÷ 4 = 10 + 3 = <b>13</b>.' },
    ],
  },
  keys: [
    { title: 'Split', text: 'Choose parts that divide easily, like 40 and 8 for ÷ 2.' },
    { title: 'Divide each part', text: '40 ÷ 2 = 20 and 8 ÷ 2 = 4.' },
    { title: 'Add', text: '20 + 4 = 24, so 48 ÷ 2 = 24.' },
    { title: 'Check', text: 'Multiply back: 24 × 2 = 48 ✓' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Split and divide.',
      template: '64 ÷ 2 = 60 ÷ 2 + 4 ÷ 2 = {0} + {1} = {2}', blanks: [{ answer: 30 }, { answer: 2 }, { answer: 32 }],
      hint: '6 tens shared by 2 is 3 tens.', solution: ['30 + 2 = <b>32</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Tens are easy.',
      template: '80 ÷ 4 = {0} &nbsp;&nbsp; 90 ÷ 3 = {1}', blanks: [{ answer: 20 }, { answer: 30 }],
      hint: '8 tens ÷ 4 = 2 tens.', solution: ['8 tens ÷ 4 = 2 tens = <b>20</b>.', '9 tens ÷ 3 = 3 tens = <b>30</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>36</b> pupils line up in <b>3</b> equal lines. How many pupils are in each line?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: '30 ÷ 3 + 6 ÷ 3.', solution: ['10 + 2 = <b>12</b> pupils.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Choose a good split.',
      template: '56 ÷ 4 = {0}', blanks: [{ answer: 14 }],
      hint: 'Try 40 and 16.', solution: ['40 ÷ 4 = 10 and 16 ÷ 4 = 4.', '10 + 4 = <b>14</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number.',
      template: '{0} ÷ 5 = 12', blanks: [{ answer: 60 }],
      hint: 'Multiply back: 12 × 5.', solution: ['12 × 5 = 60, so the missing number is <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandma has <b>75</b> angpao envelopes for Imlek (Chinese New Year). She puts them into bundles of <b>5</b>. How many bundles does she make?',
      template: '{0} bundles', blanks: [{ answer: 15 }],
      hint: '50 ÷ 5 + 25 ÷ 5.', solution: ['10 + 5 = <b>15</b> bundles.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Split into hundreds, tens and ones.',
      template: '248 ÷ 2 = {0}', blanks: [{ answer: 124 }],
      hint: '200 ÷ 2 + 40 ÷ 2 + 8 ÷ 2.', solution: ['100 + 20 + 4 = <b>124</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> friends share <b>Rp51,000</b> equally. How much does each friend get?',
      template: 'Rp{0},000', blanks: [{ answer: 17 }],
      hint: 'Try Rp30,000 and Rp21,000.', solution: ['Rp30,000 ÷ 3 = Rp10,000 and Rp21,000 ÷ 3 = Rp7,000.', 'Rp10,000 + Rp7,000 = <b>Rp17,000</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A number divided by 4 is <b>23</b>. What is the number divided by 2?',
      template: '{0}', blanks: [{ answer: 46 }],
      hint: 'First find the number: 23 × 4.', solution: ['The number is 23 × 4 = 92.', '92 ÷ 2 = <b>46</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> division is <b>Kurikulum Merdeka Fase B</b> (Grades 3–4, Bilangan: divide within 100); Fase A (Grades 1–2) only adds and subtracts. 248 ÷ 2 goes beyond 100, so for Grade 2 this page is enrichment that prepares for Fase B. Splitting the dividend is the idea behind long division.<br><b>Common mistakes:</b> splitting into parts that do not divide exactly (50 and 6 for ÷ 4); forgetting to add the answers.<br><b>Tip:</b> always check by multiplying back.',
};

// ---------- S1 · Maths Story: the magic square lantern ----------
const S1 = {
  id: 'p2S1',
  title: 'The Magic Square Lantern',
  intro: 'A <b>magic square</b> is a grid of numbers where every <b>row</b>, every <b>column</b> and both <b>diagonals</b> add up to the <b>same total</b>. People have loved them for more than 2000 years. In a 3 × 3 square using 1 to 9, the magic total is <b>15</b> and the middle number is <b>5</b>.',
  skills: ['Find the magic total', 'Fill in missing numbers', 'Check every line'],
  img: { src: 'img/p2/s1-banner.webp', alt: 'A Mid-Autumn night street of shophouses hung with lanterns and a big glowing fish lantern; families stroll past a mooncake stall carrying rabbit and dragon lanterns.' },
  explore: {
    setup: 'At the Mid-Autumn Festival (Festival Kue Bulan) in Medan, Hendra\'s grandpa hangs a lantern with a number puzzle on it. "Put 1 to 9 in the grid so that every row, column and diagonal adds up to the same number." Some numbers are already there. What are A, B and C?',
    img: { src: 'img/p2/s1-explore.webp', alt: 'On the corridor of a block of flats at night, Hendra\'s grandpa points up at a round paper lantern marked with a 3 by 3 grid of squares, with mooncakes and tea on a small table and a full moon above.' },
    art: () => magic([8, 'A', 6, 3, 5, 'B', 4, 'C', 2], { label: 'A 3 by 3 magic square: top row 8, A, 6; middle row 3, 5, B; bottom row 4, C, 2' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'First I need to know the magic total.' },
      { who: 'leo', mood: 'teach', text: 'Look for a full line. The diagonal 8, 5, 2 adds up to <b>15</b>. So every line must make 15.' },
      { who: 'weiming', text: 'Top row: 8 + A + 6 = 15, so A = <b>1</b>.' },
      { who: 'aisyah', text: 'Middle row: 3 + 5 + B = 15, so B = <b>7</b>. Bottom row: 4 + C + 2 = 15, so C = <b>9</b>.' },
      { who: 'leo', mood: 'happy', text: 'Check a column: 1 + 5 + 9 = 15 ✓. Every number 1 to 9 is used once. Grandpa will be proud!' },
    ],
  },
  keys: [
    { title: 'Magic total', text: 'Find one full line and add it up. Every line has the same total.' },
    { title: 'One blank at a time', text: 'Choose a line with only one missing number. Total − the others = the missing number.' },
    { title: '1 to 9 square', text: 'The total of 1 to 9 is 45. Three rows share it, so each row is 45 ÷ 3 = 15.' },
    { title: 'Check', text: 'Check every row, column and diagonal at the end.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In this magic square, every line adds up to <b>15</b>. What is A?',
      art: magic([2, 7, 6, 9, 5, 1, 4, 'A', 8], { label: 'Magic square: 2, 7, 6; 9, 5, 1; 4, A, 8' }),
      template: 'A = {0}', blanks: [{ answer: 3 }],
      hint: 'Bottom row: 4 + A + 8 = 15.', solution: ['4 + 8 = 12, and 15 − 12 = <b>3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the magic total of this square?',
      art: magic([4, 9, 2, 3, 5, 7, 8, 1, 6], { label: 'Magic square: 4, 9, 2; 3, 5, 7; 8, 1, 6' }),
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Add any row.', solution: ['4 + 9 + 2 = <b>15</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Find A and B.',
      art: magic([6, 1, 8, 'A', 5, 3, 2, 'B', 4], { label: 'Magic square: 6, 1, 8; A, 5, 3; 2, B, 4' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 9, label: 'B' }],
      hint: 'Middle row for A, bottom row for B.', solution: ['A + 5 + 3 = 15, so A = <b>7</b>.', '2 + B + 4 = 15, so B = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This square uses 2 to 10. Every line has the same total. Find the total, then A.',
      art: magic([9, 'A', 7, 4, 6, 8, 5, 10, 3], { label: 'Magic square: 9, A, 7; 4, 6, 8; 5, 10, 3' }),
      template: 'total = {0}, A = {1}', blanks: [{ answer: 18, label: 'total' }, { answer: 2, label: 'A' }],
      hint: 'Add the middle row to get the total.', solution: ['4 + 6 + 8 = 18.', '9 + A + 7 = 18, so A = <b>2</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Every line adds up to <b>15</b>. Fill in the missing numbers A, B and C.',
      art: magic([8, 3, 'A', 1, 'B', 9, 'C', 7, 2], { label: 'Magic square: 8, 3, A; 1, B, 9; C, 7, 2' }),
      template: 'A = {0}, B = {1}, C = {2}', blanks: [{ answer: 4, label: 'A' }, { answer: 5, label: 'B' }, { answer: 6, label: 'C' }],
      hint: 'Top row gives A. Middle row gives B.', solution: ['8 + 3 + A = 15, so A = 4.', '1 + B + 9 = 15, so B = 5.', 'C + 7 + 2 = 15, so C = 6. Check the diagonal 4 + 5 + 6 = 15 ✓'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Is this a magic square? Check every row, column and diagonal.',
      art: magic([2, 9, 4, 7, 5, 3, 6, 1, 8], { label: 'Square: 2, 9, 4; 7, 5, 3; 6, 1, 8' }),
      options: ['Yes', 'No'], answer: 0,
      hint: 'Rows, then columns, then the two diagonals.', solution: ['Rows: 15, 15, 15. Columns: 15, 15, 15.', 'Diagonals: 2 + 5 + 8 = 15 and 4 + 5 + 6 = 15. <b>Yes</b>, it is magic.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A magic square uses 1 to 9. The total of 1 + 2 + 3 + … + 9 is 45. Each row adds up to the same number. What is it?',
      template: '{0}', blanks: [{ answer: 15 }],
      hint: 'Three rows share 45 equally.', solution: ['45 ÷ 3 = <b>15</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rina adds <b>10</b> to every number in a 1-to-9 magic square. It is still magic! What is the new magic total?',
      template: '{0}', blanks: [{ answer: 45 }],
      hint: 'Each line has 3 numbers, and each number got 10 bigger.', solution: ['Each line gets 3 × 10 = 30 bigger.', '15 + 30 = <b>45</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Only three numbers are given, and every line adds up to <b>15</b>. Find A (top right).',
      art: magic([2, null, 'A', null, 5, null, null, 3, null], { label: 'Square with 2 in the top left, 5 in the middle, 3 in the bottom middle, and A in the top right' }),
      template: 'A = {0}', blanks: [{ answer: 6 }],
      hint: 'First find the top middle number, using the middle column.',
      solution: ['Middle column: top middle + 5 + 3 = 15, so the top middle is 7.', 'Top row: 2 + 7 + A = 15, so A = <b>6</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> Enrichment (HOTS): magic squares are not in the Kurikulum Merdeka CP. They practise adding three numbers (totals up to 45, beyond the Fase A range of 20) and checking, and the "=" idea of balancing totals.<br><b>Where the idea comes from:</b> the 3 × 3 magic square is called the <i>Lo Shu</i> in Chinese legend, said to have been seen on the back of a turtle.<br><b>Common mistakes:</b> checking only the rows; forgetting the diagonals.<br><b>Tip:</b> 1 to 9 can only be arranged in one magic square (and its turns and flips), with 5 always in the middle.',
};

// ---------- L1 · Maths in Life: did Pak Ravi really earn Rp15,000? ----------
const L1 = {
  id: 'p2L1',
  title: 'Did Pak Ravi Really Earn Rp15,000?',
  intro: 'When someone buys and sells the same thing several times, it is easy to get muddled. The trick is to add up <b>all the money that came in</b> and take away <b>all the money that went out</b>. Then the answer is clear.',
  skills: ['Money in, money out', 'Count each trade', 'Check with a table'],
  img: { src: 'img/p2/l1-banner.webp', alt: 'A busy weekend flea market under striped awnings: an old man shows a boy a wooden toy beside toy robots, and families browse old books, bowls and bicycles.' },
  explore: {
    setup: 'At a weekend pasar loak (flea market) in Medan, Pak Ravi <b>buys</b> an old toy robot for <b>Rp30,000</b> and <b>sells</b> it for <b>Rp35,000</b>. Then he wants it back, so he <b>buys</b> it again for <b>Rp40,000</b> and finally <b>sells</b> it for <b>Rp45,000</b>. Pak Ravi says he earned Rp15,000. His wife, Bu Ravi, says he only earned Rp5,000. Who is right?',
    img: { src: 'img/p2/l1-explore.webp', alt: 'At a flea-market stall Pak Ravi proudly holds up an old toy robot while Bu Ravi frowns over the notes in her hand and a boy looks up, puzzled.' },
    art: () => trades([['buy', 30], ['sell', 35], ['buy', 40], ['sell', 45]], { label: 'Pak Ravi buys for Rp30,000, sells for Rp35,000, buys for Rp40,000, sells for Rp45,000' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Pak Ravi thinks: Rp45,000 − Rp30,000 = Rp15,000. Bu Ravi thinks the first Rp5,000 was lost when he paid Rp40,000.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s count the money. Money <b>out</b>: Rp30,000 + Rp40,000 = <b>Rp70,000</b>. Money <b>in</b>: Rp35,000 + Rp45,000 = <b>Rp80,000</b>.' },
      { who: 'aisyah', text: 'Rp80,000 − Rp70,000 = <b>Rp10,000</b>. So they are both wrong!' },
      { who: 'leo', mood: 'teach', text: 'Another way: the first trade earned Rp35,000 − Rp30,000 = Rp5,000. The second trade earned Rp45,000 − Rp40,000 = Rp5,000. Altogether <b>Rp10,000</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Pak Ravi forgot he paid Rp40,000, not Rp30,000, the second time. Bu Ravi forgot the second Rp5,000!' },
    ],
  },
  keys: [
    { title: 'Money in − money out', text: 'Add all the selling prices and all the buying prices, then subtract.' },
    { title: 'Trade by trade', text: 'Each buy-then-sell pair earns (sell − buy). Add the pairs.' },
    { title: 'A loss', text: 'If you sell for less than you paid, that trade loses money.' },
    { title: 'Write it down', text: 'A table of buys and sells stops you mixing things up.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Rina buys a used storybook for <b>Rp6,000</b> and sells it for <b>Rp9,000</b>. How much does she earn?',
      template: 'Rp{0},000', blanks: [{ answer: 3 }], hint: 'Selling price − buying price.', solution: ['Rp9,000 − Rp6,000 = <b>Rp3,000</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In the story, how much money did Pak Ravi <b>pay out</b> altogether?',
      template: 'Rp{0},000', blanks: [{ answer: 70 }], hint: 'He bought the robot twice.', solution: ['Rp30,000 + Rp40,000 = <b>Rp70,000</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How much money did Pak Ravi <b>take in</b> altogether?',
      template: 'Rp{0},000', blanks: [{ answer: 80 }], hint: 'He sold the robot twice.', solution: ['Rp35,000 + Rp45,000 = <b>Rp80,000</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Made buys a toy car for <b>Rp20,000</b>, sells it for <b>Rp25,000</b>, buys it back for <b>Rp28,000</b> and sells it for <b>Rp30,000</b>. How much does he earn altogether?',
      art: trades([['buy', 20], ['sell', 25], ['buy', 28], ['sell', 30]], { label: 'Buys for Rp20,000, sells for Rp25,000, buys for Rp28,000, sells for Rp30,000' }),
      template: 'Rp{0},000', blanks: [{ answer: 7 }], hint: 'Money in − money out.', solution: ['Money in: Rp25,000 + Rp30,000 = Rp55,000. Money out: Rp20,000 + Rp28,000 = Rp48,000.', 'Rp55,000 − Rp48,000 = <b>Rp7,000</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Hendra buys a trading card for <b>Rp5,000</b> and sells it for <b>Rp8,000</b>. He buys it back for <b>Rp10,000</b> and sells it for <b>Rp9,000</b>. Did he earn or lose money, and how much?',
      options: ['Earned Rp2,000', 'Earned Rp4,000', 'Lost Rp1,000', 'Lost Rp2,000'], answer: 0,
      hint: 'First trade: Rp8,000 − Rp5,000. Second trade: Rp9,000 − Rp10,000.', solution: ['First trade: earned Rp3,000.', 'Second trade: lost Rp1,000.', 'Altogether: Rp3,000 − Rp1,000 = <b>earned Rp2,000</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Sari sells cupcakes at the school bazaar (bazar sekolah). She pays <b>Rp12,000</b> for the ingredients and sells <b>10</b> cupcakes at <b>Rp2,000</b> each. How much does she earn?',
      template: 'Rp{0},000', blanks: [{ answer: 8 }], hint: 'Money in: 10 × Rp2,000.', solution: ['Money in: 10 × Rp2,000 = Rp20,000.', 'Rp20,000 − Rp12,000 = <b>Rp8,000</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Pak Ravi buys an old lamp for <b>Rp40,000</b>. He sells it for <b>Rp50,000</b>, buys it back for <b>Rp45,000</b> and sells it again for <b>Rp60,000</b>. How much does he earn?',
      template: 'Rp{0},000', blanks: [{ answer: 25 }], hint: 'Two trades: Rp50,000 − Rp40,000 and Rp60,000 − Rp45,000.', solution: ['Rp10,000 + Rp15,000 = <b>Rp25,000</b>.', 'Check: money in Rp110,000, money out Rp85,000, Rp110,000 − Rp85,000 = Rp25,000 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Rina bought a second-hand school bag, sold it for <b>Rp80,000</b> and earned <b>Rp15,000</b>. How much did she pay for it?',
      template: 'Rp{0},000', blanks: [{ answer: 65 }], hint: 'Buying price + earnings = selling price.', solution: ['Rp80,000 − Rp15,000 = <b>Rp65,000</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A stall owner buys <b>3</b> umbrellas at <b>Rp15,000</b> each. She sells <b>2</b> of them at <b>Rp20,000</b> each, and the last one at <b>Rp10,000</b>. How much does she earn?',
      template: 'Rp{0},000', blanks: [{ answer: 5 }], hint: 'Money out: 3 × Rp15,000.', solution: ['Money out: 3 × Rp15,000 = Rp45,000.', 'Money in: 2 × Rp20,000 + Rp10,000 = Rp50,000.', 'Rp50,000 − Rp45,000 = <b>Rp5,000</b>.'] },
  ],
  adult: '<b>Curriculum link:</b> Kurikulum Merdeka names money problems in <b>Fase B</b> (Grades 3–4, Bilangan: money in thousands of rupiah). In Grade 2 (Fase A) children add and subtract within 20, so this page works with amounts counted in thousands (Rp30,000 is 30 thousand) and the sums stay within 120 thousand. The buy-and-sell-twice reasoning is enrichment (HOTS).<br><b>Where the idea comes from:</b> this is a classic "buy and sell twice" puzzle that has confused adults for generations.<br><b>Common mistakes:</b> subtracting the first buying price from the last selling price; thinking the second purchase "cancels" the first profit.<br><b>Tip:</b> act it out with play money: give each trade a turn and count the notes at the end.',
};

export default { p2t06: t06, p2t07: t07, p2t08: t08, p2S1: S1, p2L1: L1 };

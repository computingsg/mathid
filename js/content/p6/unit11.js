// Grade 6 Core: seven pages inside Fase C (numbers to 1 000 000, fractions, one-place decimals, ratio,
// polygons, solids and maps, data and chance). Original content, Indonesian context.
import { dataTable } from '../../datatable.js';
import { svg, T, INK, fig, numberLine } from './draw.js';
import { isoCubes, towers } from '../p2/unit5.js';

const S = `stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"`;
const tbl = (head, rows) => `<div style="overflow-x:auto"><table class="tbl"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

const K1 = {
  id: 'p6K1',
  title: 'Big Numbers at the Port',
  intro: 'A cargo ship can carry hundreds of thousands of kilograms. To compare numbers up to <b>one million</b>, look at the place of each digit, starting from the left.',
  skills: ['Place value to 1,000,000', 'Compare and round', 'Large calculations'],
  img: { src: 'img/p6/k1-batik.webp', alt: 'Workers load sacks onto a wooden cargo ship at a busy Indonesian harbour in the early morning' },
  explore: {
    setup: 'Two ships are loading rice at Tanjung Perak port in Surabaya. In this story, Ship A carries <b>348,500 kg</b> and Ship B carries <b>384,050 kg</b>. Which ship carries more, and by how much?',
    art: () => tbl(['Place', 'Ship A', 'Ship B'], [['Hundred thousands', 3, 3], ['Ten thousands', 4, 8], ['Thousands', 8, 4], ['Hundreds', 5, 0], ['Tens', 0, 5], ['Ones', 0, 0]]),
    steps: [
      { who: 'weiming', text: 'Both numbers have six digits, and both start with 3 hundred thousands.' },
      { who: 'chloe', text: 'So look at the next place. A has <b>4</b> ten thousands and B has <b>8</b> ten thousands. Ship B carries more.' },
      { who: 'arjun', mood: 'think', text: 'But A has 5 in the hundreds and B has 0. Does that matter?' },
      { who: 'leo', mood: 'teach', text: 'No. The first place that is <b>different</b> decides. One ten thousand is already worth more than all the places to its right put together.' },
      { who: 'chloe', text: '384,050 − 348,500 = <b>35,550</b>. Ship B carries 35,550 kg more.' },
      { who: 'leo', mood: 'happy', text: 'Check with rounding: about 380,000 − 350,000 = 30,000. The answer 35,550 makes sense.' },
    ],
  },
  keys: [
    { title: 'Ten times each step', text: 'Moving one place to the left makes a digit worth 10 times as much.' },
    { title: 'First difference decides', text: 'Compare from the left. Stop at the first place where the digits differ.' },
    { title: 'Zero holds a place', text: 'Six hundred thousand and forty is 600,040, not 60,040.' },
    { title: 'Estimate first', text: 'Round the numbers to see roughly how big the answer should be.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What is the value of the digit <b>7</b> in <b>472,615</b>?',
      template: '{0}', blanks: [{ answer: 70000 }], hint: 'Name the places from the right: ones, tens, hundreds, thousands, …', solution: ['The 7 is in the ten thousands place.', '7 × 10,000 = <b>70,000</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write in digits: <b>six hundred and five thousand and forty</b>.',
      template: '{0}', blanks: [{ answer: 605040 }], hint: 'Write the thousands first: 605 thousand. Then fill three more places.', solution: ['605 thousand is 605,000.', '605,000 + 40 = <b>605,040</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Put in <, = or >.', pairs: [['398,999', '401,000', '<'], ['250,050', '250,005', '>'], ['1,000,000', '999,999', '>']],
      hint: 'Count the digits first, then compare from the left.', solution: ['3 hundred thousands is less than 4 hundred thousands: 398,999 < 401,000.', 'The tens differ, 5 and 0: 250,050 > 250,005.', '1,000,000 has seven digits: 1,000,000 > 999,999.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A ferry company sold <b>746,380</b> tickets last year. Round this to the nearest <b>ten thousand</b>.',
      template: '{0} tickets', blanks: [{ answer: 750000 }], hint: 'Is 746,380 closer to 740,000 or to 750,000?', solution: ['746,380 is between 740,000 and 750,000. Halfway is 745,000.', '746,380 is past halfway, so it rounds to <b>750,000</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Bu Maria buys dried fish for <b>Rp45,750</b> and salt for <b>Rp28,600</b>. She pays with a <b>Rp100,000</b> note. How much change does she get?',
      template: 'Rp{0}', blanks: [{ answer: 25650 }], hint: 'Find the total first.', solution: ['Rp45,750 + Rp28,600 = Rp74,350.', 'Rp100,000 − Rp74,350 = <b>Rp25,650</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A boat carries <b>1,250</b> sacks of rice. Each sack is <b>48 kg</b>. What is the total mass of the rice?',
      template: '{0} kg', blanks: [{ answer: 60000 }], hint: '1,250 × 48 = 1,250 × 50 − 1,250 × 2.', solution: ['1,250 × 50 = 62,500.', '1,250 × 2 = 2,500.', '62,500 − 2,500 = <b>60,000</b> kg.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A warehouse has <b>18,900</b> kg of copra. It is packed into sacks of <b>45 kg</b>. A truck takes <b>70</b> sacks each trip. How many trips are needed?',
      template: '{0} trips', blanks: [{ answer: 6 }], hint: 'First find the number of sacks.', solution: ['18,900 ÷ 45 = 420 sacks.', '420 ÷ 70 = <b>6</b> trips.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Use each of the digits <b>0, 2, 5, 6, 8, 9</b> once. Make the six-digit number that is <b>closest to 600,000</b>.',
      template: '{0}', blanks: [{ answer: 598620 }], hint: 'Try the smallest number above 600,000 and the largest number below it.', solution: ['Smallest above: 602,589. It is 2,589 away.', 'Largest below: 598,620. It is 1,380 away.', 'The closest is <b>598,620</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Bilangan: reading, comparing and ordering whole numbers to 1,000,000, and calculating with numbers to 100,000. This page is <b>Core</b>. The last question is a HOTS stretch.<br><b>Common mistakes:</b> dropping a zero (65,040 for 605,040); comparing the last digits first.<br><b>Tip:</b> population figures for your kecamatan or kabupaten are good real numbers to read aloud and compare. The amounts on this page are made up.',
};

// bar cut into equal parts, some shaded
const bar = (n, k, label) => svg('0 0 320 50', Array.from({ length: n }, (_, i) => `<rect x="${10 + i * 300 / n}" y="8" width="${300 / n}" height="34" fill="${i < k ? '#ffb347' : '#fff'}" ${S}/>`).join(''), label, 'style="max-width:320px"');

const K2 = {
  id: 'p6K2',
  title: 'Fractions in the Rendang Kitchen',
  intro: 'Cooking for a big family means adding, multiplying and sharing fractions. Uni Mira\'s kitchen in Padang is the perfect place to practise!',
  skills: ['Add and subtract fractions', 'Fraction × whole number', 'Fraction ÷ whole number'],
  img: { src: 'img/p6/k2-batik.webp', alt: 'A woman in a headscarf stirs a big pan of rendang over a fire while two children bring grated coconut' },
  explore: {
    setup: 'Uni Mira is cooking rendang for a wedding in Padang. One pan needs [[f:3/4]] kg of grated coconut. She will cook <b>5 pans</b>. How much coconut does she need?',
    art: () => bar(4, 3, 'A bar cut into 4 equal parts with 3 shaded'),
    steps: [
      { who: 'chloe', text: '5 pans means 5 lots of [[f:3/4]]. That is [[f:3/4]] + [[f:3/4]] + [[f:3/4]] + [[f:3/4]] + [[f:3/4]].' },
      { who: 'weiming', text: 'Each one is 3 quarters. 5 × 3 = 15, so we have <b>15 quarters</b>: [[f:15/4]].' },
      { who: 'leo', mood: 'teach', text: '4 quarters make 1 whole. 15 ÷ 4 = 3 remainder 3, so [[f:15/4]] = [[m:3 3/4]]. She needs <b>[[m:3 3/4]] kg</b>.' },
      { who: 'arjun', text: 'There is also [[f:1/2]] kg of chilli to share equally between <b>4</b> bowls.' },
      { who: 'aisyah', mood: 'think', text: 'Cut the half into 4 equal parts. The whole would then have 8 of those parts. So each bowl gets [[f:1/8]] kg.' },
      { who: 'leo', mood: 'happy', text: 'Right! Dividing by a whole number makes the parts smaller: [[f:1/2]] ÷ 4 = [[f:1/8]].' },
    ],
  },
  keys: [
    { title: 'Same denominator first', text: 'To add or subtract, change both fractions to the same size of part.' },
    { title: 'Fraction × whole number', text: 'Multiply only the numerator: 5 × [[f:3/4]] = [[f:15/4]].' },
    { title: 'Fraction ÷ whole number', text: 'Multiply the denominator: [[f:1/2]] ÷ 4 = [[f:1/8]].' },
    { title: 'Simplify at the end', text: 'Give the answer in simplest form, as a mixed number if it is more than 1.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Uni Mira uses [[f:2/3]] kg of shallots in the morning and [[f:1/4]] kg in the afternoon. How much does she use altogether?',
      template: '{f:0,1} kg', blanks: [{ answer: 11 }, { answer: 12 }], hint: 'Change both fractions to twelfths.', solution: ['[[f:2/3]] = [[f:8/12]] and [[f:1/4]] = [[f:3/12]].', '[[f:8/12]] + [[f:3/12]] = <b>[[f:11/12]]</b> kg.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'One tray of lemang needs [[f:3/8]] kg of sticky rice. How much do <b>6</b> trays need?',
      template: '{m:0,1,2} kg', blanks: [{ answer: 2 }, { answer: 1 }, { answer: 4 }], hint: '6 × 3 eighths is how many eighths?', solution: ['6 × [[f:3/8]] = [[f:18/8]].', '[[f:18/8]] = [[f:9/4]] = <b>[[m:2 1/4]]</b> kg.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which jug has the <b>most</b> coconut milk?', options: ['[[f:2/3]] litre', '[[f:3/5]] litre', '[[f:7/10]] litre', '[[f:1/2]] litre'], answer: 2,
      hint: 'Change them all to thirtieths.', solution: ['[[f:2/3]] = [[f:20/30]], [[f:3/5]] = [[f:18/30]], [[f:7/10]] = [[f:21/30]], [[f:1/2]] = [[f:15/30]].', '<b>[[f:7/10]]</b> is the greatest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A pan holds [[m:2 1/2]] litres of coconut milk. Uni Mira pours out [[f:3/4]] litre. How much is left?',
      template: '{m:0,1,2} litres', blanks: [{ answer: 1 }, { answer: 3 }, { answer: 4 }], hint: '[[m:2 1/2]] is the same as 10 quarters.', solution: ['[[m:2 1/2]] = [[f:5/2]] = [[f:10/4]].', '[[f:10/4]] − [[f:3/4]] = [[f:7/4]] = <b>[[m:1 3/4]]</b> litres.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '[[f:4/5]] kg of rendang is shared equally between <b>2</b> boxes. How much goes in each box?', art: bar(5, 4, 'A bar cut into 5 equal parts with 4 shaded'),
      template: '{f:0,1} kg', blanks: [{ answer: 2 }, { answer: 5 }], hint: 'Share the 4 shaded parts between 2 boxes.', solution: ['4 fifths ÷ 2 = 2 fifths.', 'Each box gets <b>[[f:2/5]]</b> kg.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '[[f:3/4]] litre of sauce is poured equally into <b>5</b> small bottles. How much is in each bottle?',
      template: '{f:0,1} litre', blanks: [{ answer: 3 }, { answer: 20 }], hint: 'Cut each quarter into 5 equal parts. How many parts make 1 litre?', solution: ['Cutting quarters into 5 makes twentieths: [[f:3/4]] = [[f:15/20]].', '[[f:15/20]] ÷ 5 = <b>[[f:3/20]]</b> litre.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Uni Mira has <b>5 kg</b> of beef. She cooks [[m:1 3/4]] kg on Saturday and [[m:2 1/2]] kg on Sunday. How much is left?',
      template: '{f:0,1} kg', blanks: [{ answer: 3 }, { answer: 4 }], hint: 'Add what she cooks first.', solution: ['[[m:1 3/4]] + [[m:2 2/4]] = [[m:3 5/4]] = [[m:4 1/4]] kg.', '5 − [[m:4 1/4]] = <b>[[f:3/4]]</b> kg.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'There is <b>5 kg</b> of rice. A family cooks [[f:2/3]] kg each day for <b>4 days</b>. The rest is shared equally between <b>7</b> neighbours. How much does each neighbour get?',
      template: '{f:0,1} kg', blanks: [{ answer: 1 }, { answer: 3 }], hint: 'Work in thirds. 5 kg is 15 thirds.', solution: ['4 × [[f:2/3]] = [[f:8/3]] kg is cooked.', '[[f:15/3]] − [[f:8/3]] = [[f:7/3]] kg is left.', '[[f:7/3]] ÷ 7 = <b>[[f:1/3]]</b> kg each.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Bilangan: comparing and ordering fractions, adding and subtracting them, and multiplying and dividing a fraction by a whole number. This page is <b>Core</b>. Multiplying a fraction by a fraction is not needed here.<br><b>Common mistakes:</b> adding the denominators ([[f:2/3]] + [[f:1/4]] = [[f:3/7]]); multiplying both numerator and denominator by the whole number.<br><b>Tip:</b> double or halve a family recipe together and write the new amounts.',
};

const K3 = {
  id: 'p6K3',
  title: 'One Decimal Place at the Long Jump',
  intro: 'In sport, a tenth of a metre can win a medal. One decimal place tells you how many <b>tenths</b> there are after the whole number.',
  skills: ['Tenths', 'Compare decimals', 'Fractions to decimals'],
  img: { src: 'img/p6/k3-banner-batik.webp', alt: 'A boy leaps into a sandpit at a school long jump event while friends cheer under coconut palms' },
  explore: {
    setup: 'It is the school long jump. Rina jumps <b>3.1 m</b>, Made jumps <b>3.4 m</b>, Sari jumps <b>3.5 m</b> and Hendra jumps [[m:3 3/5]] m. Who jumps the furthest?',
    art: () => numberLine(3, 4, { step: 1, minor: .1, points: [{ v: 3.1, label: '3.1', color: '#ff6b5b' }, { v: 3.4, label: '3.4', color: '#0f9d94' }, { v: 3.5, label: '3.5', color: '#7b61ff', below: true }], label: 'Number line from 3 to 4 in tenths, with 3.1, 3.4 and 3.5 marked' }),
    steps: [
      { who: 'arjun', text: 'Between 3 and 4 there are 10 equal steps. Each step is one <b>tenth</b>, or 0.1.' },
      { who: 'chloe', text: 'I am 1 step past 3, Made is 4 steps past and Sari is 5 steps past.' },
      { who: 'weiming', mood: 'think', text: 'My jump is written as a fraction. How do I put it on the line?' },
      { who: 'leo', mood: 'teach', text: 'Change it to tenths: [[f:3/5]] = [[f:6/10]] = 0.6. So [[m:3 3/5]] = <b>3.6</b>.' },
      { who: 'weiming', mood: 'happy', text: '3.6 is past 3.5. I jumped the furthest!' },
      { who: 'aisyah', text: 'Only one tenth of a metre more than me. That is 10 cm. Well done!' },
    ],
  },
  keys: [
    { title: 'Tenths', text: '0.1 is [[f:1/10]]. Ten tenths make 1.' },
    { title: 'Wholes first', text: '3.1 is more than 2.8, because 3 wholes is more than 2 wholes.' },
    { title: 'Then tenths', text: '3.6 is more than 3.5, because 6 tenths is more than 5 tenths.' },
    { title: 'Fraction to decimal', text: 'Make the denominator 10: [[f:1/2]] = [[f:5/10]] = 0.5 and [[f:2/5]] = [[f:4/10]] = 0.4.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'compare', prompt: 'Put in <, = or >.', pairs: [['2.7', '2.4', '>'], ['0.9', '1.1', '<'], ['3.0', '3', '=']],
      hint: 'Compare the whole numbers first, then the tenths.', solution: ['7 tenths is more than 4 tenths: 2.7 > 2.4.', '0 wholes is less than 1 whole: 0.9 < 1.1.', '3.0 has no tenths, so it equals 3.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Which number does the red point show?', art: numberLine(5, 6, { step: 1, minor: .1, points: [{ v: 5.3, label: '?', color: '#ff6b5b' }], label: 'Number line from 5 to 6 in tenths. A red point is on the third small mark after 5' }),
      template: '{0}', blanks: [{ answer: 5.3 }], hint: 'Count the small steps after 5.', solution: ['The point is 3 tenths past 5.', 'It shows <b>5.3</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write each length as a decimal.',
      template: '[[f:7/10]] m = {0} m and [[m:4 1/2]] m = {1} m', blanks: [{ answer: .7 }, { answer: 4.5 }], hint: 'How many tenths is one half?', solution: ['7 tenths is <b>0.7</b>.', '[[f:1/2]] = [[f:5/10]], so [[m:4 1/2]] = <b>4.5</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Four pupils run 60 metres. Their times in seconds are: Wulan <b>9.8</b>, Togar <b>10.2</b>, Yohana <b>9.5</b> and Rizky <b>10.1</b>. Who wins?', options: ['Wulan', 'Togar', 'Yohana', 'Rizky'], answer: 2,
      hint: 'In a race, is a bigger time better or worse?', solution: ['The winner has the <b>smallest</b> time.', '9.5 < 9.8 < 10.1 < 10.2, so <b>Yohana</b> wins.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Togar says, "2.8 is more than 3.1, because 8 is more than 1." What is the best reply?',
      options: ['You are right', 'No. Compare the whole numbers first: 2 is less than 3', 'No. They are equal', 'You are right, because 28 is more than 31'], answer: 1, think: 'error',
      hint: 'Where are 2.8 and 3.1 on a number line?', solution: ['2.8 comes before 3 and 3.1 comes after 3.', 'So 2.8 < 3.1. The whole numbers are compared first.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many numbers with <b>one decimal place</b> are there between 2.6 and 3.2? Do not count 2.6 and 3.2. Count 3.0 as one of them.',
      template: '{0} numbers', blanks: [{ answer: 5 }], hint: 'Start at 2.7 and count in tenths.', solution: ['2.7, 2.8, 2.9, 3.0, 3.1.', 'There are <b>5</b> numbers.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Which list goes from <b>smallest to largest</b>?', options: ['1.2, [[m:1 2/5]], 1.5, [[m:1 7/10]]', '1.2, 1.5, [[m:1 2/5]], [[m:1 7/10]]', '[[m:1 2/5]], 1.2, 1.5, [[m:1 7/10]]', '1.2, [[m:1 2/5]], [[m:1 7/10]], 1.5'], answer: 0,
      hint: 'Change every fraction to tenths.', solution: ['[[m:1 2/5]] = 1.4 and [[m:1 7/10]] = 1.7.', 'In order: 1.2, 1.4, 1.5, 1.7. That is the <b>first</b> list.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Wulan\'s long jump has one decimal place. It is more than [[m:3 1/2]] m and less than 4 m. Its tenths digit is <b>even</b>. It is <b>not</b> [[m:3 3/5]] m. How far does she jump?',
      template: '{0} m', blanks: [{ answer: 3.8 }], hint: 'List the numbers from 3.6 to 3.9.', solution: ['More than 3.5 and less than 4: 3.6, 3.7, 3.8, 3.9.', 'Even tenths: 3.6 and 3.8. But [[m:3 3/5]] = 3.6.', 'She jumps <b>3.8</b> m.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Bilangan: changing fractions to decimals, and comparing and ordering decimals with <b>one</b> decimal place. This page is <b>Core</b>.<br><b>Writing decimals:</b> Indonesian uses a comma (3,6). The answer boxes accept 3,6 and 3.6.<br><b>Common mistakes:</b> reading 2.8 as larger than 3.1; thinking the biggest time wins a race.<br><b>Tip:</b> measure family long jumps with a tape and round each one to a tenth of a metre.',
};

const cups = (a, b, label) => svg(`0 0 ${(a + b) * 34 + 26} 54`, Array.from({ length: a + b }, (_, i) => { const x = 10 + i * 34 + (i >= a ? 14 : 0); return `<path d="M${x} 10 h26 l-4 34 h-18z" fill="${i < a ? '#3b5fc0' : '#cfe9ff'}" ${S}/>`; }).join(''), label, `style="max-width:${(a + b) * 34 + 26}px"`);

const K4 = {
  id: 'p6K4',
  title: 'Ratio in the Batik Dye Pot',
  intro: 'To get the same blue every time, a batik maker must keep the <b>ratio</b> of indigo to water the same. Ratios help with recipes, prices and patterns too.',
  skills: ['Ratio in simplest form', 'Amount for one unit', 'Missing numbers and patterns'],
  img: { src: 'img/p6/k4-batik.webp', alt: 'A batik maker lifts blue cloth from an indigo dye pot in a workshop yard while two pupils watch' },
  explore: {
    setup: 'Sari\'s aunt dyes batik in Imogiri, near Yogyakarta. In this story she mixes <b>2 cups</b> of indigo with <b>5 cups</b> of water. Today she needs a bigger pot and uses <b>6 cups</b> of indigo. How much water should she add?',
    art: () => cups(2, 5, '2 cups of indigo and 5 cups of water'),
    steps: [
      { who: 'arjun', text: 'The indigo went up by 4 cups. So add 4 cups to the water too: 9 cups?' },
      { who: 'aisyah', mood: 'think', text: 'Hmm. 6 cups of indigo with 9 cups of water would be much darker. The colour would change.' },
      { who: 'leo', mood: 'teach', text: 'Think in <b>batches</b>. One batch is 2 indigo and 5 water. 6 cups of indigo is <b>3 batches</b>.',
        art: () => tbl(['Batches', 'Indigo (cups)', 'Water (cups)'], [[1, 2, 5], [2, 4, 10], [3, 6, 15]]) },
      { who: 'aisyah', text: 'So she needs 3 × 5 = <b>15 cups</b> of water. The ratio 6 : 15 is the same as 2 : 5.' },
      { who: 'arjun', mood: 'happy', text: 'I see! In a ratio we <b>multiply</b> both numbers by the same number. We don\'t add.' },
    ],
  },
  keys: [
    { title: 'Order matters', text: 'Indigo to water is 2 : 5. Water to indigo is 5 : 2.' },
    { title: 'Multiply both', text: '2 : 5 = 4 : 10 = 6 : 15.' },
    { title: 'Find one first', text: 'Find the cost or amount for 1, then multiply.' },
    { title: 'Undo to find a missing number', text: '24 × ? = 600 means 600 ÷ 24.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A batik cloth has <b>12</b> flowers and <b>18</b> leaves. Write the ratio of flowers to leaves in simplest form.',
      template: '{0} : {1}', blanks: [{ answer: 2, size: 'sm' }, { answer: 3, size: 'sm' }], hint: 'Divide both numbers by their greatest common factor (FPB).', solution: ['The FPB of 12 and 18 is 6.', '12 ÷ 6 = 2 and 18 ÷ 6 = 3, so the ratio is <b>2 : 3</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>3 kg</b> of shallots cost <b>Rp84,000</b>.',
      template: '1 kg costs Rp{0},000 and 5 kg cost Rp{1},000', blanks: [{ answer: 28 }, { answer: 140 }], hint: 'Divide by 3 to find the cost of 1 kg.', solution: ['Rp84,000 ÷ 3 = <b>Rp28,000</b> for 1 kg.', '5 × Rp28,000 = <b>Rp140,000</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the missing numbers.',
      template: '24 × {0} = 600 and {1} ÷ 12 = 35', blanks: [{ answer: 25 }, { answer: 420 }], hint: 'Use the opposite operation.', solution: ['600 ÷ 24 = <b>25</b>.', '35 × 12 = <b>420</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>4 cups</b> of rice feed <b>6 people</b>. How many cups of rice feed <b>15 people</b>?',
      template: '{0} cups', blanks: [{ answer: 10 }], hint: 'How many cups feed 3 people?', solution: ['6 people need 4 cups, so 3 people need 2 cups.', '15 people is 5 groups of 3: 5 × 2 = <b>10</b> cups.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A batik border grows by a rule. The rows have <b>3, 6, 12, 24</b> dots.',
      template: 'The next two rows have {0} and {1} dots', blanks: [{ answer: 48 }, { answer: 96 }], hint: 'Is each row found by adding or by multiplying?', solution: ['Each row is 2 times the row before.', '24 × 2 = <b>48</b> and 48 × 2 = <b>96</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A batik class has <b>40</b> pupils. The ratio of boys to girls is <b>3 : 5</b>. How many girls are there?',
      template: '{0} girls', blanks: [{ answer: 25 }], hint: 'How many equal parts are there altogether?', solution: ['3 + 5 = 8 parts. 40 ÷ 8 = 5 pupils in each part.', 'Girls: 5 × 5 = <b>25</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Which mix of indigo and water gives the <b>darkest</b> blue?', options: ['2 cups of indigo, 5 cups of water', '3 cups of indigo, 6 cups of water', '1 cup of indigo, 4 cups of water', '4 cups of indigo, 12 cups of water'], answer: 1,
      hint: 'How much water is there for each cup of indigo?', solution: ['Water for each cup of indigo: 5 ÷ 2 = 2.5, 6 ÷ 3 = 2, 4 ÷ 1 = 4, 12 ÷ 4 = 3.', 'The least water for each cup is the darkest: <b>3 cups of indigo, 6 cups of water</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A shop sells the same palm sugar in two packs: <b>250 g for Rp9,000</b> and <b>400 g for Rp13,600</b>. How much cheaper is the big pack for every <b>100 g</b>?',
      template: 'Rp{0}', blanks: [{ answer: 200 }], hint: 'Find the cost of 50 g in the small pack first.', solution: ['Small pack: 50 g costs Rp9,000 ÷ 5 = Rp1,800, so 100 g costs Rp3,600.', 'Big pack: 100 g costs Rp13,600 ÷ 4 = Rp3,400.', 'Rp3,600 − Rp3,400 = <b>Rp200</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Aljabar: reasoning with ratio and proportion using unit ratios, finding missing numbers in × and ÷ sentences, and patterns that grow by multiplying. This page is <b>Core</b>.<br><b>Common mistakes:</b> adding the same number to both sides of a ratio; swapping the order.<br><b>About the dye:</b> real indigo recipes differ from workshop to workshop. The amounts here are made up.<br><b>Tip:</b> mix syrup and water in two glasses, 1 : 4 and 2 : 8. Do they taste the same?',
};

// L-shaped floor plans. (w, h) outside, with a (a, b) corner missing at the top right.
const ell = (w, h, a, b, { scale = 24, label } = {}) => fig({ scale, label, maxw: 340 })
  .poly([[0, 0], [w, 0], [w, h - b], [w - a, h - b], [w - a, h], [0, h]], { fill: '#fff3d6' })
  .len([0, h], [w - a, h], `${w - a} m`).len([w - a, h], [w - a, h - b], `${b} m`, { off: 20 }).len([w - a, h - b], [w, h - b], `${a} m`)
  .len([w, 0], [0, 0], `${w} m`).len([0, 0], [0, h], `${h} m`, { off: 22 }).render();

const K5 = {
  id: 'p6K5',
  title: 'Floor Plan of a Joglo',
  intro: 'A <b>joglo</b> is a traditional Javanese house with a tall roof. To plan one, builders need lengths, areas, angles and time.',
  skills: ['Perimeter and area', 'Cutting shapes into parts', 'Angles and time'],
  img: { src: 'img/p6/k5-batik.webp', alt: 'A carpenter shows two pupils the wooden frame of a new joglo house with a tall roof in a green village' },
  explore: {
    setup: 'Pak Slamet is planning a joglo with a veranda. The floor is a big rectangle, <b>10 m</b> by <b>8 m</b>, with a <b>4 m</b> by <b>3 m</b> corner left open for a garden. How much floor must he tile?',
    art: () => ell(10, 8, 4, 3, { label: 'An L-shaped floor plan: 10 metres by 8 metres with a 4 metre by 3 metre corner missing' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'It is not a rectangle. Which formula should we use?' },
      { who: 'chloe', text: 'Cut it into two rectangles! The left part is 6 × 8 = 48 m². The right part is 4 × 5 = 20 m². Together: <b>68 m²</b>.' },
      { who: 'arjun', text: 'I filled in the corner first. The whole is 10 × 8 = 80 m². Take away the garden, 4 × 3 = 12 m². That is <b>68 m²</b> too!' },
      { who: 'leo', mood: 'teach', text: 'Two ways and one answer: a great check. What about the <b>perimeter</b>, for the edge of the floor?' },
      { who: 'chloe', text: 'Walk all the way round: 6 + 3 + 4 + 5 + 10 + 8 = <b>36 m</b>.' },
      { who: 'leo', mood: 'happy', text: 'That is the same as the full rectangle: 2 × (10 + 8) = 36. Cutting a corner changes the area but not the perimeter!' },
    ],
  },
  keys: [
    { title: 'Cut or fill', text: 'Split a shape into rectangles and triangles, or fill it up and subtract.' },
    { title: 'Triangle', text: 'Area = base × height ÷ 2.' },
    { title: 'Perimeter', text: 'Add every side as you walk round the outside.' },
    { title: 'Units', text: 'Perimeter is in metres (m). Area is in square metres (m²).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A village hall is a rectangle, <b>12 m</b> long and <b>7 m</b> wide.',
      template: 'perimeter {0} m, area {1} m²', blanks: [{ answer: 38 }, { answer: 84 }], hint: 'Perimeter goes round. Area covers.', solution: ['Perimeter: 2 × (12 + 7) = <b>38</b> m.', 'Area: 12 × 7 = <b>84</b> m².'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the area of this floor.', art: ell(9, 6, 4, 2, { label: 'An L-shaped floor: 9 metres by 6 metres with a 4 metre by 2 metre corner missing' }),
      template: '{0} m²', blanks: [{ answer: 46 }], hint: 'Fill in the corner, then subtract it.', solution: ['Full rectangle: 9 × 6 = 54 m².', 'Missing corner: 4 × 2 = 8 m².', '54 − 8 = <b>46</b> m².'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'About how big is this angle?', art: fig({ scale: 22, label: 'An angle wider than a right angle', maxw: 260 }).line([0, 0], [5, 0], { sw: 4 }).line([0, 0], [-2.5, 4.33], { sw: 4 }).dot([0, 0]).render(),
      options: ['30°', '60°', '120°', '180°'], answer: 2, hint: 'Is it smaller or bigger than a right angle (90°)?', solution: ['It is bigger than 90° but not a straight line (180°).', 'So it is about <b>120°</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The front of a house is a rectangle with a triangular roof on top. Find the total area.',
      art: fig({ scale: 24, label: 'A rectangle 8 metres wide and 4 metres high with a triangle on top that is 3 metres high', maxw: 320 }).rect(0, 0, 8, 4, { fill: '#fff3d6' }).poly([[0, 4], [8, 4], [4, 7]], { fill: '#ffb3a3' }).line([4, 4], [4, 7], { dash: '5 5' }).text([4, 5.2], '3 m', { dx: 20 }).len([8, 0], [0, 0], '8 m').len([0, 0], [0, 4], '4 m', { off: 20 }).render(),
      template: '{0} m²', blanks: [{ answer: 44 }], hint: 'Triangle: base × height ÷ 2.', solution: ['Rectangle: 8 × 4 = 32 m².', 'Triangle: 8 × 3 ÷ 2 = 12 m².', '32 + 12 = <b>44</b> m².'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A wooden door is open at <b>90°</b>. Rina pushes it <b>35°</b> further. What is the angle now?',
      template: '{0}°', blanks: [{ answer: 125 }], hint: 'The angle gets wider.', solution: ['90° + 35° = <b>125°</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The builders start at <b>07.45</b> and stop at <b>11.20</b>. They take one break of <b>25 minutes</b>. How long do they work?',
      template: '{0} hours {1} minutes', blanks: [{ answer: 3 }, { answer: 10 }], hint: 'First find the time from 07.45 to 11.20.', solution: ['07.45 to 10.45 is 3 hours. 10.45 to 11.20 is 35 minutes.', '35 − 25 = 10 minutes.', 'They work <b>3 hours 10 minutes</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A <b>square</b> yard has a perimeter of <b>48 m</b>. A fish pond inside it is a rectangle, <b>5 m</b> by <b>4 m</b>. What is the area of the yard without the pond?',
      template: '{0} m²', blanks: [{ answer: 124 }], hint: 'Find one side of the square first.', solution: ['One side: 48 ÷ 4 = 12 m.', 'Yard: 12 × 12 = 144 m². Pond: 5 × 4 = 20 m².', '144 − 20 = <b>124</b> m².'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A floor is <b>6 m</b> by <b>4 m</b>. Pak Slamet covers it with square tiles, each <b>40 cm</b> by <b>40 cm</b>. How many tiles does he need?',
      template: '{0} tiles', blanks: [{ answer: 150 }], hint: 'How many tiles fit along each side? Change metres to centimetres.', solution: ['600 ÷ 40 = 15 tiles along the length.', '400 ÷ 40 = 10 tiles along the width.', '15 × 10 = <b>150</b> tiles.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Pengukuran: perimeter and area of polygons and combined shapes, durations of time, and the size of angles. This page is <b>Core</b>.<br><b>Common mistakes:</b> forgetting to halve for a triangle; mixing metres and centimetres; leaving out the inside edges of an L-shape when finding the perimeter.<br><b>Tip:</b> draw a plan of one room at home on squared paper, with 1 square for 1 floor tile. The plans here are simplified, not real joglo plans.',
};

const STACK = towers([[3, 2, 1], [1, 1, 0]]);
const STACK2 = towers([[2, 2, 1], [1, 0, 0]]);
// small flat views: each is a list of [col, row] squares, row 0 at the bottom
const views = (list, label) => {
  let g = '', x = 14;
  for (const [cells, w, name] of list) {
    for (const [c, r] of cells) g += `<rect x="${x + c * 26}" y="${10 + (2 - r) * 26}" width="26" height="26" fill="#ffd27a" ${S}/>`;
    g += T(x + w * 13, 110, name, { size: 15 });
    x += w * 26 + 42;
  }
  return svg(`0 0 ${x - 20} 120`, g, label, `style="max-width:${x - 20}px"`);
};
const PLACES = [['B', 2, 'Market', '#ff6b5b'], ['C', 5, 'Lighthouse', '#7b61ff'], ['E', 4, 'Pier', '#4aa8ff'], ['F', 1, 'School', '#3dbb6b'], ['A', 6, 'Mosque', '#0f9d94']];
const map = () => {
  const s = 44, X = c => 34 + 'ABCDEF'.indexOf(c) * s, Y = r => 10 + (6 - r) * s;
  let g = '';
  for (const c of 'ABCDEF') for (let r = 1; r <= 6; r++) g += `<rect x="${X(c)}" y="${Y(r)}" width="${s}" height="${s}" fill="${'EF'.includes(c) && r > 3 ? '#d9eeff' : '#f1f9ea'}" stroke="#b8c4d6" stroke-width="1.5"/>`;
  for (const c of 'ABCDEF') g += T(X(c) + s / 2, 10 + 6 * s + 20, c, { size: 16 });
  for (let r = 1; r <= 6; r++) g += T(18, Y(r) + s / 2 + 5, r, { size: 16 });
  for (const [c, r, name, col] of PLACES) g += `<circle cx="${X(c) + s / 2}" cy="${Y(r) + 15}" r="8" fill="${col}" ${S}/>` + T(X(c) + s / 2, Y(r) + 38, name, { size: name.length > 8 ? 8.4 : 10.5 });
  return svg('0 0 306 300', g, 'Map with columns A to F and rows 1 to 6. Market is at B2, Lighthouse at C5, Pier at E4, School at F1 and Mosque at A6', 'style="max-width:340px"');
};

const K6 = {
  id: 'p6K6',
  title: 'Boxes and Maps at the Harbour',
  intro: 'At the harbour, workers must picture a stack of boxes from the <b>front</b>, the <b>top</b> and the <b>side</b>. Visitors must find their way with a <b>grid map</b>. Both need good spatial sense!',
  skills: ['Front, top and side views', 'Counting cubes', 'Places on a grid map'],
  img: { src: 'img/p6/k6-batik.webp', alt: 'Two children look at stacked wooden crates on a harbour pier beside a phinisi sailing ship' },
  explore: {
    setup: 'Hendra and Rina see a stack of boxes at Paotere harbour in Makassar. They stand in different places and each draws what they see. No box is hidden. Why are their drawings different?',
    art: () => isoCubes(STACK, { label: 'A stack of boxes: the back row is 3, 2 and 1 high, and the front row is 1, 1 and 0 high', maxw: 250 }),
    steps: [
      { who: 'weiming', text: 'I am in front. I see three columns: <b>3</b> high, <b>2</b> high and <b>1</b> high.' },
      { who: 'chloe', text: 'I am looking down from the deck. I see the tops of the piles: 3 in the back row and 2 in the front row.' },
      { who: 'aisyah', text: 'From the right side there are only two columns: <b>1</b> high at the front and <b>3</b> high at the back.',
        art: () => views([[[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]], 3, 'front'], [[[0, 1], [1, 1], [2, 1], [0, 0], [1, 0]], 3, 'top'], [[[0, 0], [1, 0], [1, 1], [1, 2]], 2, 'side']], 'Three flat drawings of the stack: front, top and side views') },
      { who: 'leo', mood: 'teach', text: 'All three drawings are correct. From the front or side, you see the <b>tallest</b> pile in each line. From the top, you see <b>where</b> there are piles.' },
      { who: 'weiming', text: 'So to count the boxes, write the height of each pile on the top view: 3 + 2 + 1 + 1 + 1 = <b>8</b> boxes.' },
    ],
  },
  keys: [
    { title: 'Front and side views', text: 'Each column shows the tallest pile in that line.' },
    { title: 'Top view', text: 'It shows where the piles stand, but not how high they are.' },
    { title: 'Count by piles', text: 'Write each height on the top view and add.' },
    { title: 'Grid map', text: 'Say the letter first, then the number: B2 is column B, row 2.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many boxes are in this stack? No box is hidden.', art: isoCubes(STACK2, { label: 'A stack of boxes: the back row is 2, 2 and 1 high, and the front row has 1 box on the left', maxw: 230 }),
      template: '{0} boxes', blanks: [{ answer: 6 }], hint: 'Add the height of each pile.', solution: ['Back row: 2 + 2 + 1 = 5. Front row: 1.', '5 + 1 = <b>6</b> boxes.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What is at <b>C5</b> on the map?', art: map(), options: ['Market', 'Lighthouse', 'Pier', 'Mosque'], answer: 1,
      hint: 'Find column C, then go up to row 5.', solution: ['Column C and row 5 meet at the <b>Lighthouse</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which drawing shows this stack from the <b>top</b>?',
      art: isoCubes(STACK2, { label: 'A stack of boxes: the back row is 2, 2 and 1 high, and the front row has 1 box on the left', maxw: 200 }) + views([[[[0, 1], [1, 1], [2, 1], [2, 0]], 3, 'A'], [[[0, 1], [1, 1], [2, 1], [0, 0]], 3, 'B'], [[[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]], 3, 'C']], 'Three flat drawings, A, B and C'),
      options: ['A', 'B', 'C'], answer: 1, hint: 'Where are the four piles standing?', solution: ['There are 3 piles in the back row and 1 pile at the front on the left.', 'That is drawing <b>B</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'You look at the same stack from the <b>front</b>. How many squares do you see?', art: isoCubes(STACK2, { label: 'A stack of boxes: the back row is 2, 2 and 1 high, and the front row has 1 box on the left', maxw: 230 }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'How tall is each of the three columns?', solution: ['From the front, the columns are 2, 2 and 1 high.', '2 + 2 + 1 = <b>5</b> squares.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Start at the <b>Market</b>. Go <b>4 squares right</b> and <b>1 square down</b>. Write the place on the grid, such as A1.', art: map(),
      template: '{0}', blanks: [{ answer: 'F1', kind: 'text' }], hint: 'The Market is at B2. Going right changes the letter.', solution: ['4 to the right of B is F. 1 down from 2 is 1.', 'You are at <b>F1</b>, the School.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many more boxes are needed to turn this stack into a full block, <b>3 wide, 2 deep and 2 high</b>?', art: isoCubes(STACK2, { label: 'A stack of boxes: the back row is 2, 2 and 1 high, and the front row has 1 box on the left', maxw: 230 }),
      template: '{0} more', blanks: [{ answer: 6 }], hint: 'How many boxes are in the full block?', solution: ['The full block has 3 × 2 × 2 = 12 boxes.', 'The stack has 6 boxes: 12 − 6 = <b>6</b> more.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Each square on the map is <b>100 m</b> wide. Hendra walks from the <b>Market</b> to the <b>Pier</b>. He walks only left, right, up or down, by the shortest way. How far does he walk?', art: map(),
      template: '{0} m', blanks: [{ answer: 500 }], hint: 'How many squares across? How many squares up?', solution: ['From B2 to E4: 3 squares right and 2 squares up.', '3 + 2 = 5 squares, so 5 × 100 = <b>500</b> m.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A stack looks like a full rectangle, <b>3 wide and 2 high</b>, from the <b>front</b>. From the <b>top</b> it looks like a full rectangle, <b>3 wide and 2 deep</b>. What is the <b>smallest</b> number of boxes it can have?',
      template: '{0} boxes', blanks: [{ answer: 9 }], hint: 'The top view needs a pile in all 6 places. How many of them must be 2 high?', solution: ['Top view: 6 places, each with at least 1 box: 6 boxes.', 'Front view: each of the 3 columns needs one pile that is 2 high: 3 more boxes.', '6 + 3 = <b>9</b> boxes.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Geometri: building cubes, cuboids and their combinations, drawing and picturing front, top and side views, and finding places on a map that uses a grid. This page is <b>Core</b>. The last question is a HOTS stretch.<br><b>Common mistakes:</b> adding every pile in a front view instead of taking the tallest; reading the number before the letter on a map.<br><b>Tip:</b> build the stacks with matchboxes or sugar cubes and look at them from each side. The map is made up.',
};

const chart = (rows, max, step, label) => {
  const h = 150, y0 = 20 + h, bw = 48;
  let g = '';
  for (let v = 0; v <= max; v += step) { const y = y0 - v / max * h; g += `<path d="M36 ${y} H${50 + rows.length * 74}" stroke="${v ? '#d5dde9' : INK}" stroke-width="${v ? 1.4 : 2.6}"/>` + T(30, y + 5, v, { size: 13, anchor: 'end' }); }
  rows.forEach(([name, n, c], i) => { const x = 54 + i * 74, H = n / max * h; g += `<rect x="${x}" y="${y0 - H}" width="${bw}" height="${H}" fill="${c}" ${S}/>` + T(x + bw / 2, y0 + 20, name, { size: 12.5 }); });
  return svg(`0 0 ${60 + rows.length * 74} ${y0 + 30}`, g, label, 'style="max-width:380px"') + dataTable(['Weather', 'Number of days'], rows.map(r => r.slice(0, 2)));
};
const RAIN = [['Heavy rain', 8, '#3b5fc0'], ['Light rain', 10, '#4aa8ff'], ['Cloudy', 7, '#b8c4d6'], ['Sunny', 5, '#ffc94a']];
const rainChart = () => chart(RAIN, 10, 2, 'Bar chart of 30 days: Heavy rain 8, Light rain 10, Cloudy 7, Sunny 5');
const bag = (red, blue, label) => svg('0 0 200 110', `<path d="M30 20 q70 -16 140 0 q26 80 -10 84 h-120 q-36 -4 -10 -84z" fill="#fff3d6" ${S}/>` + Array.from({ length: red + blue }, (_, i) => `<circle cx="${52 + (i % 5) * 24}" cy="${46 + Math.floor(i / 5) * 28}" r="10" fill="${i < red ? '#e1484b' : '#4aa8ff'}" ${S}/>`).join(''), label, 'style="max-width:200px"');

const K7 = {
  id: 'p6K7',
  title: 'Data and Chance in the Rain City',
  intro: 'Bogor is famous as <b>Kota Hujan</b>, the Rain City. Collect the data, draw a chart, and then ask: how <b>likely</b> is rain on Sports Day?',
  skills: ['Frequency tables', 'Bar charts', 'More likely, less likely'],
  img: { src: 'img/p6/k7-banner-batik.webp', alt: 'Pupils with bright umbrellas walk past tall trees in the rain near a botanical garden' },
  explore: {
    setup: 'Hendra\'s cousin lives in Bogor. She writes down the weather every day for <b>30 days</b> in the rainy season. Her school will have Sports Day soon. Should they plan for rain?',
    art: rainChart,
    steps: [
      { who: 'weiming', text: 'First we put her notes into a <b>frequency table</b>. Frequency means how many times something happens.',
        art: () => tbl(['Weather', 'Number of days'], [['Heavy rain', 8], ['Light rain', 10], ['Cloudy', 7], ['Sunny', 5]]) },
      { who: 'aisyah', text: 'Check the total: 8 + 10 + 7 + 5 = <b>30</b>. No day is missing.' },
      { who: 'chloe', text: 'It rained on 8 + 10 = <b>18</b> days. It was dry on 7 + 5 = <b>12</b> days.' },
      { who: 'leo', mood: 'teach', text: 'So if the weather stays like this, a rainy day is <b>more likely</b> than a dry day. It is not certain, but the school should have a rain plan.' },
      { who: 'arjun', mood: 'think', text: 'Could it be sunny?' },
      { who: 'leo', mood: 'happy', text: 'Yes, it <b>could</b>. It is just less likely: only 5 days out of 30.' },
    ],
  },
  keys: [
    { title: 'Frequency', text: 'How many times something happens.' },
    { title: 'Read the scale', text: 'Check what one step on the axis stands for.' },
    { title: 'Words for chance', text: 'Impossible, less likely, equally likely, more likely, certain.' },
    { title: 'Compare fairly', text: 'Look at the share of the whole, not only the number.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'On how many days did it <b>not</b> rain?', art: rainChart(),
      template: '{0} days', blanks: [{ answer: 12 }], hint: 'Add the cloudy days and the sunny days.', solution: ['Cloudy: 7. Sunny: 5.', '7 + 5 = <b>12</b> days.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'A bag has <b>6 red</b>, <b>2 blue</b> and <b>1 green</b> marble. Rina takes one without looking. Which colour is <b>most likely</b>?', options: ['red', 'blue', 'green', 'All are equally likely'], answer: 0,
      hint: 'Which colour has the most marbles?', solution: ['There are more red marbles than any other colour.', '<b>Red</b> is the most likely.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'The bag has only red, blue and green marbles. What is the chance of taking a <b>yellow</b> one?', options: ['certain', 'more likely', 'less likely', 'impossible'], answer: 3,
      hint: 'Are there any yellow marbles?', solution: ['There are no yellow marbles in the bag.', 'So it is <b>impossible</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A stall sells <b>35</b> umbrellas in 5 days. One number is wet and cannot be read. How many were sold on <b>Wednesday</b>?',
      art: tbl(['Day', 'Umbrellas sold'], [['Monday', 6], ['Tuesday', 9], ['Wednesday', '?'], ['Thursday', 4], ['Friday', 8]]),
      template: '{0} umbrellas', blanks: [{ answer: 8 }], hint: 'Add the four numbers you can read.', solution: ['6 + 9 + 4 + 8 = 27.', '35 − 27 = <b>8</b> umbrellas.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Look at the weather chart again. What fraction of the 30 days was <b>sunny</b>? Give the simplest form.', art: rainChart(),
      template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 6 }], hint: '5 out of 30 days.', solution: ['[[f:5/30]]: divide both numbers by 5.', '= <b>[[f:1/6]]</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A bag has <b>4 red</b> and <b>6 blue</b> marbles. How many red marbles must you add to make red and blue <b>equally likely</b>?', art: bag(4, 6, 'A bag with 4 red marbles and 6 blue marbles'),
      template: '{0} red marbles', blanks: [{ answer: 2 }], hint: 'Equally likely means the same number of each.', solution: ['There are 6 blue marbles, so there must be 6 red ones.', '6 − 4 = <b>2</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'You win if you take a <b>red</b> marble. Which bag gives you the <b>best chance</b>?', options: ['Bag A: 2 red out of 4', 'Bag B: 3 red out of 8', 'Bag C: 3 red out of 5', 'Bag D: 4 red out of 10'], answer: 2,
      hint: 'Is red more than half of the bag, or less?', solution: ['A is exactly half. B and D are less than half.', 'C has 3 out of 5, which is more than half. <b>Bag C</b> is the best.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'It rained on <b>18</b> of the last 30 days. Made says, "So it will certainly rain on Sports Day." What is wrong?', think: 'explain',
      options: ['Nothing. 18 is more than half, so rain is certain', 'Rain is more likely than not, but it is not certain', 'Rain is impossible, because there were sunny days', 'We can say nothing at all from the data'], answer: 1,
      hint: 'Were there any dry days?', solution: ['12 of the 30 days were dry, so a dry day can happen.', 'Rain is <b>more likely, but not certain</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Analisis Data dan Peluang: presenting and reading data in tables and bar charts, and comparing how likely events are. This page is <b>Core</b>. Averages (mean, median, mode) are left for SMP.<br><b>Common mistakes:</b> saying "likely" means "certain"; choosing the bag with the most red marbles instead of the largest share of red.<br><b>Tip:</b> keep a weather diary for a month and make your own chart. The weather and sales numbers here are made up; BMKG publishes real rainfall data.',
};

export default { p6K1: K1, p6K2: K2, p6K3: K3, p6K4: K4, p6K5: K5, p6K6: K6, p6K7: K7 };

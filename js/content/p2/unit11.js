// Grade 2 Basics: gentle pages inside Fase A (numbers to 100, + and − to 20, halves and quarters,
// measuring with everyday units, picture graphs). Original content, Indonesian context.
import { dataTable } from '../../datatable.js';
import { svg, T, INK } from './draw.js';

const S = `stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"`;

// tens as tied bundles of lidi (palm-leaf sticks), ones as single sticks
const lidi = (tens, ones, label) => {
  let g = '', x = 12;
  for (let i = 0; i < tens; i++, x += 46) {
    for (let k = 0; k < 10; k++) g += `<path d="M${x + k * 3.6} 14 V96" stroke="#c98b3c" stroke-width="2.6" stroke-linecap="round"/>`;
    g += `<rect x="${x - 4}" y="48" width="41" height="12" rx="5" fill="#ff6b5b" ${S}/>`;
  }
  x += 8;
  for (let k = 0; k < ones; k++, x += 12) g += `<path d="M${x} 14 V96" stroke="#c98b3c" stroke-width="4" stroke-linecap="round"/>`;
  return svg(`0 0 ${x + 6} 110`, g, label, `style="max-width:${Math.min(x + 6, 380)}px"`);
};

// two ten-frames: a seeds of one colour, then b of another
const frames = (a, b, label) => {
  let g = '';
  for (let i = 0; i < 20; i++) {
    const x = 10 + (i % 5) * 32 + (i > 9 ? 180 : 0), y = 10 + (Math.floor(i / 5) % 2) * 32;
    g += `<rect x="${x}" y="${y}" width="32" height="32" fill="#fff" ${S}/>`;
    if (i < a + b) g += `<circle cx="${x + 16}" cy="${y + 16}" r="10" fill="${i < a ? '#0f9d94' : '#ffb347'}" ${S}/>`;
  }
  return svg('0 0 360 84', g, label, 'style="max-width:360px"');
};

// a martabak box: widths of the pieces (in quarters of the box) and which are shaded
const cake = (x, widths, shaded, name = '') => {
  let g = '', at = x;
  widths.forEach((w, i) => { g += `<rect x="${at}" y="10" width="${w * 20}" height="66" fill="${shaded.includes(i) ? '#ffb347' : '#fff3d6'}" ${S}/>`; at += w * 20; });
  return g + (name ? T(x + 40, 98, name, { size: 17 }) : '');
};
const cakes = (list, label) => svg(`0 0 ${list.length * 100 + 4} ${list[0][2] ? 106 : 86}`, list.map(([w, s, n], i) => cake(12 + i * 100, w, s, n)).join(''), label, `style="max-width:${list.length * 100}px"`);
const fruit = (n, perRow, label) => svg(`0 0 ${perRow * 34 + 12} ${Math.ceil(n / perRow) * 34 + 12}`,
  Array.from({ length: n }, (_, i) => `<circle cx="${23 + (i % perRow) * 34}" cy="${23 + Math.floor(i / perRow) * 34}" r="12" fill="#e1484b" ${S}/>`).join(''), label, `style="max-width:${perRow * 34 + 12}px"`);
// n equal groups in a row, the first one circled
const groups = (n, each, label) => svg(`0 0 ${n * 78 + 8} ${each * 32 + 24}`, Array.from({ length: n }, (_, i) =>
  `<rect x="${10 + i * 78}" y="6" width="62" height="${each * 32 + 12}" rx="16" fill="${i ? 'none' : '#fff3d6'}" stroke="${INK}" stroke-width="${i ? 1.4 : 3.4}" ${i ? 'stroke-dasharray="4 5"' : ''}/>`
  + Array.from({ length: each }, (_, k) => `<circle cx="${41 + i * 78}" cy="${28 + k * 32}" r="12" fill="${i ? '#ffe2b0' : '#ffb347'}" ${S}/>`).join('')).join(''), label, `style="max-width:${n * 78 + 8}px"`);
// two halves of a bag: n things to see on the left, the same number hidden on the right
const halves = (n, label) => svg('0 0 300 124', `<rect x="8" y="8" width="138" height="108" rx="14" fill="#fff3d6" ${S}/><rect x="154" y="8" width="138" height="108" rx="14" fill="#a5673f" ${S}/>`
  + Array.from({ length: n }, (_, i) => `<circle cx="${29 + (i % 4) * 32}" cy="${44 + Math.floor(i / 4) * 36}" r="12" fill="#8a4b2a" ${S}/>`).join('') + T(223, 76, '?', { size: 38, fill: '#fff' }), label, 'style="max-width:300px"');

// coloured ribbons over a strip of equal blocks; rows: [name, length, colour]
const ribbons = (rows, n, label) => {
  let g = '';
  rows.forEach(([name, len, c], r) => { g += T(8, 28 + r * 34, name, { size: 15, anchor: 'start' }) + `<rect x="70" y="${12 + r * 34}" width="${len * 28}" height="20" rx="4" fill="${c}" ${S}/>`; });
  const y = 14 + rows.length * 34;
  for (let i = 0; i < n; i++) g += `<rect x="${70 + i * 28}" y="${y}" width="28" height="18" fill="${i % 2 ? '#d9e8ff' : '#fff'}" ${S}/>`;
  return svg(`0 0 ${82 + n * 28} ${y + 30}`, g, label, `style="max-width:${82 + n * 28}px"`);
};

// picture graph: one round face stands for one child; n = null leaves a question mark
const FACE = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#ffd27a" ${S}/><circle cx="${x - 4}" cy="${y - 2}" r="1.6" fill="${INK}"/><circle cx="${x + 4}" cy="${y - 2}" r="1.6" fill="${INK}"/><path d="M${x - 4} ${y + 3} q4 4 8 0" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`;
const pictograph = (rows, label) => svg(`0 0 330 ${rows.length * 34 + 12}`, rows.map(([name, n], r) =>
  `<path d="M100 ${6 + r * 34} V${40 + r * 34}" stroke="${INK}" stroke-width="2.4"/>` + T(92, 28 + r * 34, name, { size: 15, anchor: 'end' })
  + (n === null ? T(120, 30 + r * 34, '?', { size: 20, fill: '#d6453a' }) : Array.from({ length: n }, (_, i) => FACE(120 + i * 28, 23 + r * 34)).join(''))).join(''), label, 'style="max-width:380px"')
  + dataTable(['', 'Faces'], rows, 'One face is one child.');
const tally = (n, label) => {
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 14 + Math.floor(i / 5) * 62, k = i % 5;
    g += k < 4 ? `<path d="M${x + k * 11} 10 V50" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M${x - 7} 44 L${x + 41} 16" stroke="#ff6b5b" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  const w = Math.ceil(n / 5) * 62 + 10;
  return svg(`0 0 ${w} 60`, g, label, `style="max-width:${w}px"`);
};
const FRUIT = [['Mango', 5], ['Banana', 7], ['Papaya', 2], ['Rambutan', 4]];
const fruitGraph = () => pictograph(FRUIT, 'Picture graph of favourite fruit: Mango 5, Banana 7, Papaya 2, Rambutan 4. One face is one child');

const K1 = {
  id: 'p2K1',
  title: 'Bundles of Ten',
  intro: 'Counting a big pile one by one is slow. Tie the sticks in <b>tens</b> and you can see the number straight away!',
  skills: ['Tens and ones', 'Compare numbers to 100', 'Number order'],
  img: { src: 'img/p2/k1-batik.webp', alt: 'Two girls tie thin palm-leaf sticks into bundles on a woven mat on a village house veranda' },
  explore: {
    setup: 'Bu Ani asks the class to bring <b>lidi</b>, the thin sticks inside a coconut leaf. Sari and Rina tip theirs into one pile. How many sticks do they have?',
    art: () => lidi(4, 7, '4 bundles of ten sticks and 7 single sticks'),
    steps: [
      { who: 'chloe', text: '1, 2, 3, 4… Oh no, I lost count!' },
      { who: 'aisyah', text: 'Let\'s tie them in <b>tens</b>. Ten sticks make one bundle.' },
      { who: 'chloe', mood: 'happy', text: 'We have <b>4 bundles</b> and <b>7 sticks</b> left over.' },
      { who: 'leo', mood: 'teach', text: '4 tens is 40. 7 ones is 7. 40 and 7 make <b>47</b>.' },
      { who: 'aisyah', text: 'If we find one more bundle, we will have 5 tens and 7 ones. That is <b>57</b>. Only the tens change!' },
    ],
  },
  keys: [
    { title: 'Ten ones make one ten', text: 'Tie 10 sticks together to make 1 bundle.' },
    { title: 'Tens first', text: '47 is 4 tens and 7 ones.' },
    { title: 'Compare the tens', text: '52 is more than 49, because 5 tens is more than 4 tens.' },
    { title: 'Same tens? Look at the ones', text: '68 is more than 63, because 8 ones is more than 3 ones.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many sticks are there?', art: lidi(3, 6, '3 bundles of ten sticks and 6 single sticks'),
      template: '{0} sticks', blanks: [{ answer: 36 }], hint: 'Count the bundles in tens: 10, 20, 30. Then count the single sticks.', solution: ['3 tens is 30.', '30 and 6 more is <b>36</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A seller has <b>58</b> eggs. She puts them in tens.',
      template: '58 is {0} tens and {1} ones', blanks: [{ answer: 5 }, { answer: 8 }], hint: 'The first digit tells you the tens.', solution: ['58 is 50 and 8.', 'That is <b>5</b> tens and <b>8</b> ones.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which number is the biggest?', options: ['39', '93', '63', '36'], answer: 1,
      hint: 'Look at the tens first.', solution: ['The tens are 3, 9, 6 and 3.', '9 tens is the most, so <b>93</b> is the biggest.'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Put in <, = or >.', pairs: [['45', '54', '<'], ['70', '7 tens', '='], ['81', '79', '>']],
      hint: 'Compare the tens first, then the ones.', solution: ['4 tens is less than 5 tens: 45 < 54.', '7 tens is 70: they are equal.', '8 tens is more than 7 tens: 81 > 79.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Houses in a lane are numbered in order.',
      template: 'After 69 comes {0}. Before 80 comes {1}.', blanks: [{ answer: 70 }, { answer: 79 }], hint: 'Count on: 68, 69, …', solution: ['After 69 the ones are full, so we get a new ten: <b>70</b>.', 'One less than 80 is <b>79</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Made has <b>34</b> sticks. Hendra gives him <b>one more bundle of ten</b>. How many does Made have now?', options: ['35', '43', '44', '134'], answer: 2,
      hint: 'Only the tens change.', solution: ['34 is 3 tens and 4 ones.', 'One more ten makes 4 tens and 4 ones: <b>44</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Sari has the number cards <b>2</b>, <b>7</b> and <b>5</b>. She uses two cards to make a number.',
      template: 'biggest: {0}, smallest: {1}', blanks: [{ answer: 75 }, { answer: 25 }], hint: 'Which card should go in the tens place?', solution: ['Biggest: put 7 in the tens and 5 in the ones: <b>75</b>.', 'Smallest: put 2 in the tens and 5 in the ones: <b>25</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'I am between <b>60</b> and <b>70</b>. My two digits add up to <b>9</b>. Who am I?',
      template: '{0}', blanks: [{ answer: 63 }], hint: 'My tens digit is 6.', solution: ['The tens digit is 6.', '6 + 3 = 9, so the ones digit is 3.', 'I am <b>63</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase A (Grades 1–2), Bilangan: reading, writing, comparing and ordering whole numbers to 100 and using place value. This page is <b>Core</b>.<br><b>Common mistakes:</b> reading 63 as 36; writing 610 after 69.<br><b>Tip:</b> bundle lidi, straws or ice-cream sticks with rubber bands and ask your child to show you a number.',
};

const K2 = {
  id: 'p2K2',
  title: 'Congklak Seeds: + and − to 20',
  intro: 'Congklak is a game of counting seeds. Let\'s use the seeds to add and take away in a clever way: <b>make a ten</b> first!',
  skills: ['Make a ten', 'Add and take away to 20', 'Missing numbers'],
  img: { src: 'img/p2/k2-batik.webp', alt: 'A boy and a girl play congklak with small shells on a carved wooden board, sitting on a terrace' },
  explore: {
    setup: 'Made and Sari are playing <b>congklak</b>. Made has <b>8</b> seeds in his store. He wins <b>5</b> more. How many seeds does he have now?',
    art: () => frames(8, 5, '8 green seeds and 5 orange seeds in two ten-frames'),
    steps: [
      { who: 'arjun', text: 'I can count on: 9, 10, 11, 12, 13. That is 13!' },
      { who: 'aisyah', text: 'Good. I know a faster way. Your 8 seeds need <b>2</b> more to make 10.' },
      { who: 'arjun', mood: 'think', text: 'So I take 2 from the 5. That leaves 3.' },
      { who: 'leo', mood: 'teach', text: 'Yes! 8 + 5 is the same as 10 + 3. That is <b>13</b>.' },
      { who: 'aisyah', text: 'It works for taking away too. For 13 − 5, take away 3 to get to 10. Then take away 2 more: <b>8</b>.' },
      { who: 'leo', mood: 'happy', text: '8 + 5 = 13 and 13 − 5 = 8. Adding and taking away undo each other.' },
    ],
  },
  keys: [
    { title: 'Know your pairs for 10', text: '9 and 1, 8 and 2, 7 and 3, 6 and 4, 5 and 5.' },
    { title: 'Make a ten', text: '8 + 5 = 8 + 2 + 3 = 13.' },
    { title: 'Go back through ten', text: '13 − 5 = 13 − 3 − 2 = 8.' },
    { title: 'Check with the opposite', text: 'If 13 − 5 = 8, then 8 + 5 must be 13.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add the seeds. Fill the first frame to make a ten.', art: frames(9, 4, '9 green seeds and 4 orange seeds in two ten-frames'),
      template: '9 + 4 = {0}', blanks: [{ answer: 13 }], hint: '9 needs 1 more to make 10.', solution: ['9 + 1 = 10. There are 3 left.', '10 + 3 = <b>13</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Rina has <b>12</b> seeds. She drops <b>5</b>. How many are left?',
      template: '12 − 5 = {0}', blanks: [{ answer: 7 }], hint: 'Take away 2 to get to 10. How many more must you take away?', solution: ['12 − 2 = 10.', '10 − 3 = <b>7</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which one makes <b>15</b>?', options: ['8 + 6', '9 + 6', '7 + 7', '9 + 5'], answer: 1,
      hint: 'Make a ten each time.', solution: ['8 + 6 = 14, 7 + 7 = 14 and 9 + 5 = 14.', '<b>9 + 6</b> = 15.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Which number is missing?',
      template: '7 + {0} = 16', blanks: [{ answer: 9 }], hint: 'From 7 to 10 is 3. From 10 to 16 is…', solution: ['7 + 3 = 10 and 10 + 6 = 16.', '3 + 6 = <b>9</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Made has <b>14</b> seeds and Rina has <b>9</b>. How many more seeds does Made have?',
      template: '{0} more', blanks: [{ answer: 5 }], hint: 'Count on from 9 to 14.', solution: ['9 to 10 is 1. 10 to 14 is 4.', '1 + 4 = <b>5</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Hendra has <b>6</b> seeds. Sari gives him <b>5</b>. Then Made gives him <b>4</b>. How many does he have now?',
      template: '{0} seeds', blanks: [{ answer: 15 }], hint: 'Look for two numbers that make 10.', solution: ['6 + 4 = 10.', '10 + 5 = <b>15</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Which one gives the same answer as <b>13 − 6</b>?', options: ['13 − 3 − 3', '13 − 10 − 6', '10 − 6', '13 − 6 − 3'], answer: 0,
      hint: 'Split the 6 into two parts.', solution: ['6 is 3 and 3.', '13 − 3 = 10 and 10 − 3 = 7, so <b>13 − 3 − 3</b> is the same.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Sari and Rina have <b>20</b> seeds altogether. Sari has <b>4 more</b> than Rina. How many does Sari have?',
      template: '{0} seeds', blanks: [{ answer: 12 }], hint: 'Try pairs that make 20, starting with 10 and 10.', solution: ['10 and 10: the same. 11 and 9: 2 more.', '12 and 8: 4 more ✓', 'Sari has <b>12</b> seeds.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase A (Grades 1–2), Bilangan: adding and taking away with numbers to 20; Aljabar: the meaning of "=" and missing numbers. This page is <b>Core</b>. The last question compares two unknown amounts and is a small stretch.<br><b>About congklak:</b> the game has many names, such as dakon in Java. Shells, tamarind seeds or pebbles all work.<br><b>Tip:</b> draw two rows of five boxes twice on paper. Let your child fill one ten before starting the next.',
};

const K3 = {
  id: 'p2K3',
  title: 'Half and Quarter of a Martabak',
  intro: 'Sharing is fair when every part is the <b>same size</b>. Two equal parts are <b>halves</b>. Four equal parts are <b>quarters</b>.',
  skills: ['Equal parts', 'Half and quarter', 'Half of a group'],
  img: { src: 'img/p2/k3-banner-batik.webp', alt: 'A street seller cuts a thick sweet martabak on a night food cart while children watch' },
  explore: {
    setup: 'Om Liem sells <b>martabak manis</b>, a thick sweet pancake. Sari and Rina buy one to share. Then Hendra and Made come along. How can they share it fairly?',
    art: () => cakes([[[2, 2], [0]], [[1, 1, 1, 1], [0]]], 'One martabak cut into 2 equal parts and one cut into 4 equal parts'),
    steps: [
      { who: 'aisyah', text: 'For two of us, cut it into <b>2 equal parts</b>. We each get one <b>half</b>.' },
      { who: 'weiming', text: 'Now there are four of us!' },
      { who: 'chloe', mood: 'think', text: 'Then cut each half into two again. That makes <b>4 equal parts</b>.' },
      { who: 'leo', mood: 'teach', text: 'Each part is one <b>quarter</b>. We write one half as [[f:1/2]] and one quarter as [[f:1/4]].' },
      { who: 'arjun', mood: 'think', text: '4 is more than 2. So is a quarter more than a half?' },
      { who: 'leo', mood: 'happy', text: 'No! More people sharing means a <b>smaller</b> piece each. A quarter is smaller than a half.' },
      { who: 'arjun', mood: 'think', text: 'What about <b>12</b> kue lapis on a plate? Can we find a quarter of those?' },
      { who: 'leo', mood: 'teach', text: 'Yes! Now the <b>whole</b> is all 12 cakes. Make <b>4 equal groups</b>. One group is one quarter: 3 cakes.', art: () => groups(4, 3, '12 pieces in 4 equal groups of 3, with one group circled') },
    ],
  },
  keys: [
    { title: 'Equal parts', text: 'Halves and quarters must all be the same size.' },
    { title: 'One half', text: '2 equal parts. Each part is [[f:1/2]].' },
    { title: 'One quarter', text: '4 equal parts. Each part is [[f:1/4]].' },
    { title: 'Groups too', text: 'The whole can be a group of things. Half of 6 sweets is 3 sweets: share all 6 into 2 equal groups.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which martabak has exactly <b>one half</b> shaded?',
      art: cakes([[[1, 1, 1, 1], [1], 'A'], [[1, 3], [0], 'B'], [[2, 2], [1], 'C'], [[3, 1], [0], 'D']], 'Four martabak: A has 1 of 4 equal parts shaded, B has a small part shaded, C has 1 of 2 equal parts shaded, D has a big part shaded'),
      options: ['A', 'B', 'C', 'D'], answer: 2, hint: 'Look for 2 equal parts.', solution: ['B and D have 2 parts, but the parts are not equal.', 'A has 4 equal parts.', '<b>C</b> has 2 equal parts and 1 is shaded.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Two martabak are the same size. Which piece is bigger?', options: ['one half', 'one quarter', 'They are the same'], answer: 0,
      hint: 'Is it better to share with 1 friend or with 3 friends?', solution: ['A half is 1 of 2 equal parts. A quarter is 1 of 4 equal parts.', 'Fewer parts means bigger pieces: <b>one half</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Hendra cuts a cake into <b>2 pieces</b>. One is big and one is small. He says, "Each piece is a half." Is he right?',
      options: ['Yes, because there are 2 pieces', 'No, because the pieces are not equal', 'No, because a half needs 4 pieces', 'Yes, because the big piece is a half'], answer: 1,
      hint: 'What must be true about the parts?', solution: ['Halves are 2 <b>equal</b> parts.', 'His pieces are different sizes, so they are not halves.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A martabak is cut into quarters. Made eats <b>1 quarter</b>. How many quarters are left?',
      template: '{0} quarters', blanks: [{ answer: 3 }], hint: 'How many quarters are there at the start?', solution: ['There are 4 quarters.', '4 − 1 = <b>3</b> quarters.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Rina folds a banana leaf in <b>half</b>. Then she folds it in <b>half again</b>. She opens it. How many equal parts can she see?',
      template: '{0} parts', blanks: [{ answer: 4 }], hint: 'Try it with a sheet of paper!', solution: ['One fold makes 2 equal parts.', 'The next fold cuts each part in two: <b>4</b> parts.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Here are <b>12</b> rambutans. Sari takes <b>half</b> of them. How many does she take?', art: fruit(12, 6, '12 rambutans in 2 rows of 6'),
      template: '{0} rambutans', blanks: [{ answer: 6 }], hint: 'Share them into 2 equal groups.', solution: ['12 shared into 2 equal groups is 6 and 6.', 'Half of 12 is <b>6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Bu Sri has <b>8</b> kue lapis. She gives <b>one quarter</b> of them to Rina. How many does Rina get?', art: fruit(8, 2, '8 pieces in 4 rows of 2'),
      template: '{0} kue lapis', blanks: [{ answer: 2 }], hint: 'The whole is all 8 cakes. Share them into 4 equal groups.', solution: ['8 shared into 4 equal groups is 2, 2, 2 and 2.', 'One quarter of 8 is <b>2</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>Half</b> of the salak in a bag is <b>7</b>. How many salak are in the whole bag?',
      art: halves(7, 'One half shows 7 salak. The other half is covered.'),
      template: '{0} salak', blanks: [{ answer: 14 }], hint: 'You can see one half. How many are in the covered half?', solution: ['The two halves are equal, so the covered half is 7 too.', 'Two halves make the whole bag.', '7 + 7 = <b>14</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase A (Grades 1–2), Bilangan: fractions as parts of a whole, met by sharing one thing or a group of things equally. Only a half and a quarter are introduced. This page is <b>Core</b>.<br><b>Common mistakes:</b> calling any 2 pieces "halves"; thinking a quarter is bigger because 4 is bigger than 2.<br><b>Tip:</b> let your child cut and choose last. It is a good reason to cut equal pieces! For a group, put out 8 counters, make 4 equal groups, circle one and ask, "What is the whole now?" Let your child tell you or draw the answer before typing it.',
};

const K4 = {
  id: 'p2K4',
  title: 'Measuring with Hands and Steps',
  intro: 'No ruler? No problem! A <b>jengkal</b> is a hand span, from your thumb to your little finger. People have measured with hands and steps for a very long time.',
  skills: ['Hand spans and steps', 'Longer and shorter', 'Heavier and lighter'],
  img: { src: 'img/p2/k4-banner-batik.webp', alt: 'A girl and her father measure a long wooden table with their hands outside a village house' },
  explore: {
    setup: 'Sari and her father want to know how long the family table is. Sari measures it with her <b>jengkal</b>. Then her father does too.',
    art: () => ribbons([['Table', 8, '#ffb347']], 8, 'A table that is 8 equal units long'),
    steps: [
      { who: 'aisyah', text: 'I start at one end and put my hands down one after another. The table is <b>8</b> of my jengkal long.' },
      { who: 'weiming', mood: 'think', text: 'Your father counted only <b>6</b>. Did he make a mistake?' },
      { who: 'aisyah', text: 'He started at the end and left no gaps. He did it right too!' },
      { who: 'leo', mood: 'teach', text: 'You are both right. His hand is <b>bigger</b>, so he needs <b>fewer</b> hand spans.' },
      { who: 'weiming', text: 'So to compare two things, we must use the <b>same</b> hand.' },
      { who: 'leo', mood: 'happy', text: 'Exactly! That is why people later made rulers. A centimetre is the same for everyone.' },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Put your first unit right at the edge.' },
    { title: 'No gaps, no overlaps', text: 'Each unit must touch the next one.' },
    { title: 'Use the same unit', text: 'Compare two lengths with the same hand or the same clips.' },
    { title: 'Bigger unit, smaller number', text: 'Long steps need fewer steps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many blocks long is the pencil?', art: ribbons([['Pencil', 6, '#ffd27a']], 9, 'A pencil above a row of 9 blocks. It reaches the end of the 6th block'),
      template: '{0} blocks', blanks: [{ answer: 6 }], hint: 'Count only the blocks under the pencil.', solution: ['The pencil starts at the first block and stops after the 6th.', 'It is <b>6</b> blocks long.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which is best for measuring the length of the <b>school field</b>?', options: ['finger widths', 'hand spans', 'steps', 'paper clips'], answer: 2,
      hint: 'A long thing needs a long unit.', solution: ['The field is very long.', '<b>Steps</b> are the longest unit here, so there is less to count.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How much longer is the blue ribbon than the red ribbon?', art: ribbons([['Red', 7, '#ff6b5b'], ['Blue', 9, '#4aa8ff']], 10, 'A red ribbon 7 blocks long and a blue ribbon 9 blocks long'),
      template: '{0} blocks longer', blanks: [{ answer: 2 }], hint: 'Count the blocks under each ribbon.', solution: ['Red is 7 blocks and blue is 9 blocks.', '9 − 7 = <b>2</b> blocks.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'A papaya is <b>heavier</b> than a mango. The mango is <b>heavier</b> than a salak. Which is the <b>lightest</b>?', options: ['papaya', 'mango', 'salak'], answer: 2,
      hint: 'Put them in order, from heavy to light.', solution: ['Heavy to light: papaya, mango, salak.', 'The <b>salak</b> is the lightest.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Sari\'s desk is <b>7</b> jengkal long. The class shelf is <b>12</b> jengkal long. She uses the same hand. How many jengkal longer is the shelf?',
      template: '{0} jengkal', blanks: [{ answer: 5 }], hint: 'Count on from 7 to 12.', solution: ['12 − 7 = <b>5</b> jengkal.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Pak Budi\'s steps are <b>longer</b> than Made\'s steps. They both walk along the same veranda. Who counts <b>more</b> steps?', options: ['Pak Budi', 'Made', 'They count the same'], answer: 1,
      hint: 'Small steps or big steps: which do you need more of?', solution: ['Made\'s steps are shorter, so he needs more of them.', '<b>Made</b> counts more steps.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Rina lays paper clips along her book, but she leaves <b>gaps</b> between them. She counts <b>5</b> clips. If she leaves no gaps, how many clips will she need?', options: ['fewer than 5', 'exactly 5', 'more than 5'], answer: 2,
      hint: 'What can she put in the gaps?', solution: ['The gaps must be filled with clips too.', 'So she needs <b>more than 5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A mat is <b>6</b> jengkal long. Hendra puts <b>3</b> of these mats in a row, end to end. How long is the row?',
      template: '{0} jengkal', blanks: [{ answer: 18 }], hint: '6 and 6 and 6.', solution: ['6 + 6 = 12.', '12 + 6 = <b>18</b> jengkal.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase A (Grades 1–2), Pengukuran: comparing the length and weight of things directly, and measuring length with everyday units. This page is <b>Core</b>.<br><b>Common mistakes:</b> leaving gaps, or starting away from the end; thinking a bigger number always means a longer thing, even when the units differ.<br><b>Tip:</b> measure the same table with your hand and your child\'s hand, and ask why the numbers differ.',
};

const K5 = {
  id: 'p2K5',
  title: 'Our Favourite Fruit Graph',
  intro: 'What fruit should the class buy? Ask everyone, make <b>tally marks</b> and draw a <b>picture graph</b>. Then the answer is easy to see!',
  skills: ['Tally marks', 'Picture graphs', 'More and fewer'],
  img: { src: 'img/p2/k5-batik.webp', alt: 'Children in a classroom look at baskets of mangoes, bananas, papayas and rambutans on a table' },
  explore: {
    setup: 'Class 2 will have a fruit day. Each child chooses <b>one</b> favourite fruit. Rina asks everyone and makes a picture graph. Each face stands for <b>1 child</b>.',
    art: fruitGraph,
    steps: [
      { who: 'chloe', text: 'I made one mark for each child. The fifth mark goes across, so I can count in <b>fives</b>.', art: () => tally(7, '7 tally marks: one group of five and 2 more') },
      { who: 'arjun', text: 'That is 5 and 2 more. <b>7</b> children chose banana.' },
      { who: 'aisyah', text: 'On the graph, banana has the <b>longest</b> row. So most children like banana.' },
      { who: 'weiming', mood: 'think', text: 'How many more children chose banana than mango?' },
      { who: 'leo', mood: 'teach', text: 'Match the faces one to one. Banana has <b>2</b> extra faces, because 7 − 5 = 2.' },
    ],
  },
  keys: [
    { title: 'One mark, one child', text: 'Make a mark each time so that nobody is missed.' },
    { title: 'Cross on the fifth', text: 'Groups of five are quick to count: 5, 10, 15.' },
    { title: 'Line up the pictures', text: 'Same size and same start, so the longest row has the most.' },
    { title: 'Read the names first', text: 'The names tell you what each row is about.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many children chose <b>rambutan</b>? Each face is 1 child.', art: fruitGraph(),
      template: '{0} children', blanks: [{ answer: 4 }], hint: 'Find the row called Rambutan and count the faces.', solution: ['The rambutan row has <b>4</b> faces.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Look at the same graph. Which fruit was chosen by the <b>fewest</b> children?', options: ['Mango', 'Banana', 'Papaya', 'Rambutan'], answer: 2, art: fruitGraph(),
      hint: 'Look for the shortest row.', solution: ['<b>Papaya</b> has only 2 faces, so its row is the shortest.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many tally marks are there?', art: tally(13, 'Tally marks: two groups of five and 3 more'),
      template: '{0}', blanks: [{ answer: 13 }], hint: 'Count the fives first.', solution: ['5 and 5 make 10.', '10 and 3 more is <b>13</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>more</b> children chose banana than rambutan?', art: fruitGraph(),
      template: '{0} more', blanks: [{ answer: 3 }], hint: 'Banana has 7. Rambutan has 4.', solution: ['7 − 4 = <b>3</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many children chose <b>mango or papaya</b>?', art: fruitGraph(),
      template: '{0} children', blanks: [{ answer: 7 }], hint: 'Add the two rows.', solution: ['5 + 2 = <b>7</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many children are on the graph <b>altogether</b>?', art: fruitGraph(),
      template: '{0} children', blanks: [{ answer: 18 }], hint: 'Add in an easy order. 5 + 7 = 12.', solution: ['5 + 7 = 12 and 12 + 2 = 14.', '14 + 4 = <b>18</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: '<b>Two more</b> children come and both choose papaya. Now papaya has the same number as which fruit?', options: ['Mango', 'Banana', 'Rambutan'], answer: 2, art: fruitGraph(),
      hint: 'How many faces does papaya have now?', solution: ['2 + 2 = 4 faces for papaya.', '<b>Rambutan</b> has 4 faces too.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'There are <b>16</b> children in Made\'s group. The graph shows how they come to school. One row is not done yet. How many children come by <b>bicycle</b>?',
      art: pictograph([['Walking', 6], ['Motorbike', 5], ['Bicycle', null], ['Angkot', 2]], 'Picture graph of how children come to school: Walking 6, Motorbike 5, Bicycle not known, Angkot 2'),
      template: '{0} children', blanks: [{ answer: 3 }], hint: 'Add the three rows you can see. How many more make 16?', solution: ['6 + 5 + 2 = 13.', '16 − 13 = <b>3</b> children.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase A (Grades 1–2), Analisis Data dan Peluang: collecting, sorting and reading data with tallies and picture graphs of up to four categories. This page is <b>Core</b>.<br><b>Common mistakes:</b> forgetting to make the fifth tally mark a crossing line; drawing pictures of different sizes, so that a row looks longer than it should.<br><b>Tip:</b> make a picture graph of your family\'s favourite foods with buttons or bottle tops. The class in this story is made up.',
};

export default { p2K1: K1, p2K2: K2, p2K3: K3, p2K4: K4, p2K5: K5 };

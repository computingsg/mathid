// Grade 3 local life topic: the round terraces of Borobudur (32, 24 and 16 stupas round one large stupa).
import { svg, T, INK } from './draw.js';

const STONE = ['#d9c7a8', '#c9b38e', '#b89f76'];
// Rings seen from above, drawn from the real counts. hl: index of the ring to highlight.
function rings(counts, { hl = -1, label, centre = true, tags = [] } = {}) {
  const c = 150, step = 100 / counts.length, R = i => 130 - i * step;
  let g = '';
  counts.forEach((n, i) => {
    g += `<circle cx="${c}" cy="${c}" r="${(R(i) + step / 2 - 2).toFixed(1)}" fill="${['#f4ead6', '#efe0c4', '#e8d5b0', '#e1c99b', '#dabd86'][i]}" stroke="${INK}" stroke-width="1.5"/>`;
  });
  counts.forEach((n, i) => {
    for (let k = 0; k < n; k++) {
      const a = (k / n) * 2 * Math.PI - Math.PI / 2;
      g += `<circle cx="${(c + R(i) * Math.cos(a)).toFixed(1)}" cy="${(c + R(i) * Math.sin(a)).toFixed(1)}" r="6" fill="${hl === i ? '#ff6b5b' : STONE[i % 3]}" stroke="${INK}" stroke-width="1.5"/>`;
    }
  });
  if (centre) g += `<circle cx="${c}" cy="${c}" r="15" fill="#8f7a55" stroke="${INK}" stroke-width="2"/>`;
  tags.forEach((t, i) => { g += T(300, 62 + i * 44, t, { anchor: 'start', size: 16 }); });
  return svg(`0 0 ${tags.length ? 430 : 300} 300`, g, label, `style="max-width:${tags.length ? 420 : 300}px"`);
}
// Square layers of a sugar-cube model, seen from the side.
function layers(sides) {
  const s = 26, W = sides[0] * s + 40, H = sides.length * s + 20;
  let g = '';
  sides.forEach((n, i) => { for (let k = 0; k < n; k++) g += `<rect x="${W / 2 - n * s / 2 + k * s}" y="${H - 10 - (i + 1) * s}" width="${s}" height="${s}" fill="${STONE[i % 3]}" stroke="${INK}" stroke-width="1.8"/>`; });
  return svg(`0 0 ${W} ${H}`, g, 'A stepped model seen from the side, with square layers 5, 4, 3 and 2 cubes wide', 'style="max-width:220px"');
}

const L5 = {
  id: 'p3L5',
  title: 'The Rings of Borobudur',
  intro: 'Borobudur, a Buddhist temple in Central Java, is more than 1,000 years old. Its top has <b>three round terraces</b> with rings of bell-shaped stone <b>stupas</b>. The builders used numbers with a beautiful pattern. Can you find it?',
  skills: ['Number patterns', 'Groups of 8', 'Adding in a smart order'],
  img: { src: 'img/p3/l5-banner-id.webp', alt: 'Borobudur temple at sunrise, with stepped terraces, bell-shaped stupas and volcanoes in the mist' },
  art: () => rings([32, 24, 16], { label: 'Three rings of stupas seen from above, with one large stupa in the centre' }),
  explore: {
    setup: 'Sari takes Rina to Borobudur, not far from her home in Yogyakarta. The lowest round terrace has <b>32</b> small stupas, the middle one has <b>24</b> and the top one has <b>16</b>. One very large stupa stands in the centre. How many small stupas are there altogether?',
    img: { src: 'img/p3/l5-explore-id.webp', alt: 'Sari and Rina look at a curved row of bell-shaped stone stupas at Borobudur, with a volcano in the distance' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'There are so many! If I walk round counting, I will forget where I started.' },
      { who: 'aisyah', text: 'Look at the three numbers: 32, 24, 16. Each ring has <b>8 fewer</b> than the ring below it.',
        art: () => rings([32, 24, 16], { label: 'Rings of 32, 24 and 16 stupas seen from above', tags: ['32', '24', '16'] }) },
      { who: 'leo', mood: 'teach', text: 'So every ring is made of <b>groups of 8</b>: 32 = 4 × 8, 24 = 3 × 8 and 16 = 2 × 8.' },
      { who: 'chloe', mood: 'happy', text: 'Then there are 4 + 3 + 2 = 9 groups of 8. That is 9 × 8 = <b>72</b> small stupas!' },
      { who: 'aisyah', mood: 'happy', text: 'I can check by adding in a smart order: 24 + 16 = 40, and 40 + 32 = <b>72</b>. It matches!' },
    ],
  },
  keys: [
    { title: 'Look at the differences', text: '32, 24, 16: the numbers go down by 8 each time. That is the pattern.' },
    { title: 'Find the shared group', text: 'If every number is a multiple of 8, count how many eights there are.' },
    { title: 'Add friendly pairs first', text: '24 + 16 makes 40. Adding 32 to 40 is easy.' },
    { title: 'Check another way', text: 'Two different ways that give the same answer make you more sure.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The ring shown in red has 24 stupas and the ring inside it has 16. How many stupas are there in these <b>two</b> rings together?',
      art: rings([32, 24, 16], { hl: 1, label: 'Three rings of stupas with the middle ring of 24 in red' }),
      template: '{0} stupas', blanks: [{ answer: 40 }],
      hint: 'Make a ten with 4 and 6.', solution: ['24 + 16 = <b>40</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the groups of 8.', template: '32 = {0} × 8, 24 = {1} × 8, 16 = {2} × 8',
      blanks: [{ answer: 4, label: 'eights in 32' }, { answer: 3, label: 'eights in 24' }, { answer: 2, label: 'eights in 16' }],
      hint: 'Count in eights: 8, 16, 24, 32.', solution: ['8, 16, 24, 32: that is <b>4</b> eights in 32, <b>3</b> in 24 and <b>2</b> in 16.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Imagine one more ring <b>outside</b> the ring of 32, following the same pattern. How many stupas would it have?',
      options: ['8', '34', '40', '48'], answer: 2,
      hint: 'Going outwards, each ring has 8 more.', solution: ['16, 24, 32, … goes up by 8 each time.', '32 + 8 = <b>40</b>'] },
    { id: 'd', level: 2, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;. Look for groups of 8.', pairs: [['3 × 24', '32 + 24 + 16', '='], ['32 + 16', '2 × 24', '='], ['8 × 8', '32 + 24', '>'], ['32 − 16', '24', '<']],
      hint: 'Write every number as a number of eights.', solution: ['3 × 24 is 9 eights, and 32 + 24 + 16 is 4 + 3 + 2 = 9 eights: <b>equal</b>.', '32 + 16 is 6 eights, and 2 × 24 is 6 eights: <b>equal</b>.', '8 × 8 = 64 and 32 + 24 = 56, so the left side is <b>greater</b>.', '32 − 16 = 16, which is <b>less</b> than 24.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Rina walks once round the ring of <b>24</b> stupas. She draws the first stupa, skips two, draws the next one, skips two, and so on. How many stupas does she draw?',
      template: '{0} stupas', blanks: [{ answer: 8 }],
      hint: 'She draws one stupa in every group of three.', solution: ['One drawn and two skipped makes a group of 3.', '24 ÷ 3 = <b>8</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Sari\'s class builds a stepped model from sugar cubes. The four layers are full squares: 5 by 5, 4 by 4, 3 by 3 and 2 by 2. How many sugar cubes do they use?',
      art: layers([5, 4, 3, 2]),
      template: '{0} sugar cubes', blanks: [{ answer: 54 }],
      hint: 'The bottom layer has 5 × 5 cubes. The picture shows only the front of each layer.', solution: ['5 × 5 = 25, 4 × 4 = 16, 3 × 3 = 9, 2 × 2 = 4.', '25 + 16 + 9 + 4 = <b>54</b>'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'A guide leads visitors round in equal groups. Which group size works for a class of 32, a class of 24 <b>and</b> a class of 16, with nobody left over?',
      options: ['5', '6', '8', '12'], answer: 2,
      hint: 'Test each size on all three numbers.', solution: ['32 ÷ 8 = 4, 24 ÷ 8 = 3 and 16 ÷ 8 = 2, so <b>8</b> works.', '6 and 12 fit 24 only, and 5 fits none of them.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A park in Magelang plans a round garden with <b>5</b> rings of flower pots. The outer ring has 40 pots, and each ring inside it has 8 fewer. How many pots are needed altogether?',
      template: '{0} pots', blanks: [{ answer: 120 }],
      hint: 'Write the five numbers, then count the eights.', solution: ['The rings have 40, 32, 24, 16 and 8 pots.', 'That is 5 + 4 + 3 + 2 + 1 = 15 eights.', '15 × 8 = <b>120</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'For a cleaning rota, the 72 small stupas are numbered 1 to 72. The numbers start on the lowest ring (32 stupas), go on to the middle ring (24) and finish on the top ring (16). Stupa number <b>60</b> is on the top ring. Which place does it have in that ring?',
      template: 'Place {0} in the top ring', blanks: [{ answer: 4 }],
      hint: 'What is the last number on the middle ring?', solution: ['The lowest ring has 1 to 32. The middle ring has 33 to 56, because 32 + 24 = 56.', 'The top ring starts at 57. Number 60 is place 60 − 56 = <b>4</b>.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase B (Grades 3–4): Aljabar (number patterns that grow or shrink by addition and subtraction) and Bilangan (multiplication and division to 100, adding and subtracting whole numbers).<br><b>About the place:</b> Borobudur, near Magelang, was built in the 8th and 9th centuries and is a UNESCO World Heritage Site and a living place of worship for Buddhists. The three round terraces carry 32, 24 and 16 stupas round one large central stupa.<br><b>Common mistakes:</b> counting the large central stupa with the 72 small ones; in question f, adding 5 + 4 + 3 + 2 instead of the full squares.<br><b>Tip:</b> set out bottle caps in rings of 8, 16 and 24 and ask your child to find the total in two ways.',
};

export default { p3L5: L5 };

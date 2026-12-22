// Grade 6 local life topic: weton, the 35-day cycle of the Javanese calendar (7-day week and 5-day market week).
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const PASARAN = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'];
const TINT = ['#fff3c4', '#ffd9cc', '#d6f0e0', '#d9e8ff', '#eadcff'];
// 35 days from Monday Legi, one row per week. hl: day numbers to outline (0 = the first Monday).
const grid = (hl = []) => `<div style="overflow-x:auto"><table class="tbl" style="font-size:13px"><thead><tr>${DAYS.map(d => `<th style="padding:4px 6px">${d}</th>`).join('')}</tr></thead><tbody>${
  [0, 1, 2, 3, 4].map(w => `<tr>${DAYS.map((_, d) => { const n = w * 7 + d, p = n % 5; return `<td style="padding:4px 6px;background:${TINT[p]};${hl.includes(n) ? 'outline:3px solid #ff6b5b;outline-offset:-3px;font-weight:800' : ''}">${PASARAN[p]}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>`;

const L5 = {
  id: 'p6L5',
  title: 'Weton, the 35-Day Birthday',
  intro: 'Many Javanese families follow two weeks at once: the ordinary <b>7-day</b> week and a <b>5-day</b> market week called <b>pasaran</b>. Your day in both weeks together is your <b>weton</b>. How often does it come round? The least common multiple knows!',
  skills: ['Least common multiple (KPK)', 'Cycles and remainders', 'Reading a two-cycle calendar'],
  img: { src: 'img/p6/l5-banner-id.webp', alt: 'A busy traditional market morning in a Javanese village, with sellers of vegetables, clay pots and batik under big trees' },
  art: () => grid(),
  explore: {
    setup: 'Sari\'s baby cousin was born on a <b>Monday Legi</b>. The market week always runs <b>Legi, Pahing, Pon, Wage, Kliwon</b> and then starts again. The family will hold a thanksgiving meal, the <b>selapanan</b>, when Monday Legi comes round for the first time. How many days is that?',
    img: { src: 'img/p6/l5-explore-id.webp', alt: 'A Javanese family gathers round a baby and a cone of yellow rice at a selapanan meal while Sari smiles at her little cousin' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'Next Monday, surely? That is only 7 days.' },
      { who: 'aisyah', text: 'Let\'s see. 5 days after Legi it is Legi again, and 2 days more gives Pon. Next Monday is Monday <b>Pon</b>, not Legi.' },
      { who: 'weiming', text: 'So Monday comes every 7 days and Legi comes every 5 days. I need a number that is in both lists: 7, 14, 21, 28, <b>35</b> and 5, 10, 15, 20, 25, 30, <b>35</b>.' },
      { who: 'leo', mood: 'teach', text: 'That is the <b>least common multiple</b> (KPK) of 5 and 7. They share no factor except 1, so it is simply 5 × 7 = <b>35 days</b>. In this calendar every one of the 35 days is a different pair.',
        art: () => grid([0]) },
      { who: 'aisyah', mood: 'happy', text: 'So the selapanan is <b>35 days</b> after the birth. That is why my grandmother says selapan means 35 days!' },
      { who: 'leo', mood: 'teach', text: 'Remainders tell you any weton. What is 100 days after Monday Legi? 100 = 14 × 7 + 2, so it is a Wednesday. 100 = 20 × 5 + 0, so it is Legi: <b>Wednesday Legi</b>.' },
    ],
  },
  keys: [
    { title: 'Two cycles meet at the KPK', text: 'Cycles of 5 and 7 days start together again after KPK(5, 7) = 35 days.' },
    { title: 'Share no factor? Multiply', text: 'If two numbers have no common factor except 1, their KPK is their product.' },
    { title: 'Share a factor? Take care', text: 'KPK(4, 6) is 12, not 24, because 4 and 6 are both even.' },
    { title: 'Use the remainder', text: 'To move many days ahead, divide by the length of the cycle and count on by the remainder.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Today is <b>Tuesday Pon</b>. What is the pasaran (market day) <b>10 days</b> from now?',
      options: ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'], answer: 2,
      hint: 'The pasaran repeats every 5 days.', solution: ['10 ÷ 5 = 2 with no remainder.', 'After two full market weeks it is <b>Pon</b> again.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In Bali, <b>Galungan</b> comes every <b>210 days</b>. How many 35-day cycles is that?',
      template: '{0} cycles', blanks: [{ answer: 6 }],
      hint: '35 × 2 = 70.', solution: ['210 ÷ 35 = <b>6</b>', 'That is why Galungan always falls on the same day: Wednesday Kliwon.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Today is <b>Sunday Legi</b>. Which weton is it <b>23 days</b> from now?',
      options: ['Monday Wage', 'Tuesday Pon', 'Tuesday Wage', 'Wednesday Kliwon'], answer: 2,
      hint: 'Find the remainder of 23 ÷ 7 and the remainder of 23 ÷ 5.', solution: ['23 = 3 × 7 + 2: two days after Sunday is Tuesday.', '23 = 4 × 5 + 3: three days after Legi is Wage.', 'It is <b>Tuesday Wage</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A village market opens every <b>5 days</b>. The mobile library comes every <b>4 days</b> and the health van comes every <b>6 days</b>. All three are there today. In how many days will all three be there together again?',
      template: '{0} days', blanks: [{ answer: 60 }],
      hint: '4 and 6 share the factor 2.', solution: ['4 = 2 × 2, 5 = 5 and 6 = 2 × 3.', 'KPK = 2 × 2 × 3 × 5 = <b>60</b> days, not 4 × 5 × 6 = 120.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The Balinese pawukon calendar runs several weeks at once, including weeks of <b>5</b>, <b>6</b> and <b>7</b> days. If these three weeks all start today, after how many days will they next start together?',
      template: '{0} days', blanks: [{ answer: 210 }],
      hint: 'Do 5, 6 and 7 share any factors?', solution: ['No two of them share a factor except 1.', '5 × 6 × 7 = <b>210</b> days, which is one full pawukon year.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Dewi was born on a Wednesday Kliwon. How many times will her weton come round in the <b>365 days</b> after the day she was born?',
      template: '{0} times', blanks: [{ answer: 10 }],
      hint: 'How many full groups of 35 days fit into 365?', solution: ['365 = 10 × 35 + 15.', 'Her weton comes round <b>10</b> times.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Galungan falls on <b>17 June 2026</b>, and the next one is 210 days later, in January 2027. What date is it?',
      template: '{0} January 2027', blanks: [{ answer: 13 }],
      hint: 'Count the days left in June, then add whole months.', solution: ['Days from 17 June to 30 June: 13.', 'July to December: 31 + 31 + 30 + 31 + 30 + 31 = 184. So 31 December is 13 + 184 = 197 days later.', '210 − 197 = 13, so it is <b>13 January 2027</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Today is <b>Monday Legi</b>. In how many days is the next <b>Thursday Kliwon</b>?',
      art: grid([0]),
      template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'Thursdays are 3, 10, 17, 24 or 31 days away. Which of these is also a Kliwon?', solution: ['Thursday is 3 days after Monday: 3, 10, 17, 24, 31.', 'Kliwon is 4 days after Legi: 4, 9, 14, 19, 24, 29, 34.', '<b>24</b> is in both lists.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Sari says, "If a market week had <b>6</b> days, a 6-day and a 7-day cycle would meet every 42 days." Rina says, "And if the ordinary week had <b>10</b> days, a 5-day and a 10-day cycle would meet every 50 days." Who is right?',
      options: ['Both of them', 'Only Sari', 'Only Rina', 'Neither of them'], answer: 1,
      hint: 'Check whether each pair shares a factor.', solution: ['6 and 7 share no factor except 1, so KPK = 42. Sari is right.', '10 is already a multiple of 5, so KPK(5, 10) = 10, not 50.', '<b>Only Sari</b> is right.'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Bilangan: solving problems with the least common multiple (KPK). Using remainders to jump ahead in two cycles at once is <b>Enrichment (HOTS)</b>.<br><b>About weton:</b> the Javanese calendar pairs the 7-day week with the 5-day pasaran. Village markets still take their names from it, such as Pasar Kliwon and Pasar Legi. Some families also use weton to choose dates; this page looks only at the counting. In Bali, the 210-day pawukon calendar fixes Galungan and Kuningan. Customs differ from family to family and from region to region.<br><b>Common mistakes:</b> multiplying the numbers when they share a factor (4 × 6 = 24 instead of 12); counting today as day 1.<br><b>Tip:</b> many Indonesian wall calendars print the pasaran under each date. Find your child\'s weton and count 35 days to the next one.',
};

export default { p6L5: L5 };

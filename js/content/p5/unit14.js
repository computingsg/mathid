// Grade 5 local life topic: Indonesia's three time zones (WIB, WITA and WIT).
import { svg, T, INK } from './draw.js';

// Three clocks showing the same moment. h, m: the time in WIB.
function clocks(h, m, { hide = [], label } = {}) {
  const zones = [['WIB', 'Jakarta', '#4aa8ff'], ['WITA', 'Denpasar', '#3dbb6b'], ['WIT', 'Jayapura', '#ff8a5b']];
  let g = '';
  zones.forEach(([z, city, col], i) => {
    const cx = 75 + i * 145, cy = 88, H = h + i, off = hide.includes(i);
    g += `<circle cx="${cx}" cy="${cy}" r="50" fill="#fff" stroke="${col}" stroke-width="7"/>`;
    for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; g += `<line x1="${(cx + 40 * Math.sin(a)).toFixed(1)}" y1="${(cy - 40 * Math.cos(a)).toFixed(1)}" x2="${(cx + 44 * Math.sin(a)).toFixed(1)}" y2="${(cy - 44 * Math.cos(a)).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`; }
    if (off) g += T(cx, cy + 12, '?', { size: 34 });
    else {
      const am = m * Math.PI / 30, ah = ((H % 12) + m / 60) * Math.PI / 6;
      g += `<line x1="${cx}" y1="${cy}" x2="${(cx + 24 * Math.sin(ah)).toFixed(1)}" y2="${(cy - 24 * Math.cos(ah)).toFixed(1)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${(cx + 36 * Math.sin(am)).toFixed(1)}" y2="${(cy - 36 * Math.cos(am)).toFixed(1)}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="4" fill="${INK}"/>`;
    }
    g += T(cx, 24, z, { size: 18, fill: INK }) + T(cx, 162, city, { size: 15 });
  });
  g += `<path d="M118 180 h70 m-10 -6 l10 6 l-10 6 M263 180 h70 m-10 -6 l10 6 l-10 6" fill="none" stroke="${INK}" stroke-width="2"/>` + T(153, 200, '+1 h', { size: 14 }) + T(298, 200, '+1 h', { size: 14 });
  return svg('0 0 440 210', g, label, 'style="max-width:440px"');
}
const CLOCK = 'Three clocks showing the same moment in Jakarta (WIB), Denpasar (WITA) and Jayapura (WIT), each one hour ahead of the one before';

const L4 = {
  id: 'p5L4',
  title: 'One Country, Three Clocks',
  intro: 'When pupils in Jakarta start school at 7 in the morning, it is already 9 o\'clock in Jayapura! Indonesia is so wide that it has <b>three time zones</b>: <b>WIB</b> in the west, <b>WITA</b> in the middle and <b>WIT</b> in the east.',
  skills: ['Changing between time zones', 'Finding how long a trip takes', 'Working with hours and minutes'],
  img: { src: 'img/p5/l4-banner-id.webp', alt: 'A passenger plane flies over green Indonesian islands and blue sea in the early morning' },
  art: () => clocks(7, 0, { label: CLOCK }),
  explore: {
    setup: 'Sari\'s uncle, Om Yusuf, flies from Jakarta to Jayapura in Papua. His plane takes off at <b>07:15 WIB</b> and the flight lasts <b>5 h 20 min</b>. Sari wants to video-call him as soon as he lands. What time will the clocks in <b>Jayapura</b> show then?',
    img: { src: 'img/p5/l4-explore-id.webp', alt: 'Sari in Yogyakarta makes a video call to her uncle, who is standing by Lake Sentani in Papua' },
    steps: [
      { who: 'arjun', mood: 'think', text: '07:15 and 5 h 20 min more makes 12:35. So he lands at 12:35?' },
      { who: 'aisyah', text: 'That is what <b>my</b> clock will say. But the clocks in Jayapura are different from the ones in Java.' },
      { who: 'leo', mood: 'teach', text: 'Going east, each zone is <b>1 hour ahead</b> of the last. WITA = WIB + 1 h, and WIT = WIB + <b>2 h</b>.',
        art: () => clocks(7, 0, { label: CLOCK }) },
      { who: 'arjun', mood: 'happy', text: 'So 12:35 WIB is the same moment as 12:35 + 2 h = <b>14:35 WIT</b>.' },
      { who: 'aisyah', text: 'Check by going back: 14:35 WIT is 12:35 WIB, and 12:35 − 07:15 = 5 h 20 min. Correct!' },
      { who: 'leo', mood: 'teach', text: 'The rule: do the adding and subtracting in <b>one zone</b>, and change the zone as a separate step.' },
    ],
  },
  keys: [
    { title: 'East is ahead', text: 'WITA = WIB + 1 h. WIT = WITA + 1 h = WIB + 2 h.' },
    { title: 'Going west, subtract', text: 'From WIT to WIB, take away 2 h. From WITA to WIB, take away 1 h.' },
    { title: 'One zone at a time', text: 'To find how long a trip takes, first write both times in the same zone.' },
    { title: '60, not 100', text: '60 minutes make 1 hour, so 45 min + 30 min = 1 h 15 min.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'It is <b>10:00 WIB</b> in Jakarta. What time is it in Jayapura?',
      art: clocks(10, 0, { hide: [2], label: 'Clocks for Jakarta at 10 o\'clock and Denpasar at 11 o\'clock; the Jayapura clock shows a question mark' }),
      template: '{0}:00 WIT', blanks: [{ answer: 12 }],
      hint: 'WIT is 2 hours ahead of WIB.', solution: ['10:00 + 2 h = <b>12:00 WIT</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Made is in Denpasar, where it is <b>15:20 WITA</b>. He rings Hendra in Medan (WIB). What time is it in Medan?',
      template: '{0}:{1} WIB', blanks: [{ answer: 14, label: 'hours' }, { answer: 20, label: 'minutes' }],
      hint: 'Going west, take away 1 hour.', solution: ['15:20 − 1 h = <b>14:20 WIB</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A live quiz starts at <b>09:00 WIB</b>. Pupils in one of these cities must join at <b>11:00</b> on their own clocks. Which city?',
      options: ['Medan (WIB)', 'Pontianak (WIB)', 'Makassar (WITA)', 'Ambon (WIT)'], answer: 3,
      hint: 'Which zone is 2 hours ahead of WIB?', solution: ['11:00 is 2 hours after 09:00.', 'WIT is 2 hours ahead of WIB, so the city is <b>Ambon</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A plane leaves Jakarta at <b>09:10 WIB</b> and lands in Denpasar at <b>12:00 WITA</b>. How long is the flight?',
      template: '{0} h {1} min', blanks: [{ answer: 1, label: 'hours' }, { answer: 50, label: 'minutes' }],
      hint: 'Change 12:00 WITA to WIB first.', solution: ['12:00 WITA = 11:00 WIB.', 'From 09:10 to 11:00 is <b>1 h 50 min</b>.', 'It is not 2 h 50 min: one of those hours is only the change of zone.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A plane leaves Makassar at <b>13:45 WITA</b> and flies for <b>3 h 30 min</b> to Jayapura. What is the local time when it lands?',
      template: '{0}:{1} WIT', blanks: [{ answer: 18, label: 'hours' }, { answer: 15, label: 'minutes' }],
      hint: 'Add the flight time first, then move 1 zone east.', solution: ['13:45 + 3 h 30 min = 17:15 WITA.', '17:15 WITA + 1 h = <b>18:15 WIT</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At midnight, Jayapura welcomes the New Year. What time is it in Jakarta at that moment, still on 31 December?',
      template: '{0}:00 WIB', blanks: [{ answer: 22 }],
      hint: 'Midnight is 24:00.', solution: ['24:00 − 2 h = <b>22:00 WIB</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Sari is free from <b>16:00 to 18:00 WIB</b>. Her pen friend Yosef in Merauke is free from <b>16:30 to 19:30 WIT</b>. What is the longest video call they can have?',
      template: '{0} minutes', blanks: [{ answer: 90 }],
      hint: 'Write Yosef\'s times in WIB, then find where the two times overlap.', solution: ['Yosef is free from 14:30 to 17:30 WIB.', 'Both are free from 16:00 to 17:30 WIB.', 'That is 1 h 30 min = <b>90 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A night flight leaves Jakarta at <b>23:30 WIB</b> and takes <b>5 h 15 min</b> to reach Jayapura. What is the local time in Jayapura when it lands the next morning?',
      template: '{0}:{1} WIT', blanks: [{ answer: 6, label: 'hours' }, { answer: 45, label: 'minutes' }],
      hint: '30 minutes after 23:30 it is midnight.', solution: ['23:30 + 30 min = 24:00. There are 4 h 45 min left, so it lands at 04:45 WIB.', '04:45 + 2 h = <b>06:45 WIT</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A plane leaves Jakarta at <b>08:00 WIB</b> and lands in Jayapura at <b>15:20 WIT</b>. The flight back takes just as long and leaves Jayapura at <b>09:00 WIT</b> the next day. What time is it in Jakarta when it lands?',
      template: '{0}:{1} WIB', blanks: [{ answer: 12, label: 'hours' }, { answer: 20, label: 'minutes' }],
      hint: 'First find how long the flight takes.', solution: ['15:20 WIT = 13:20 WIB, so the flight takes 13:20 − 08:00 = 5 h 20 min.', '09:00 WIT = 07:00 WIB.', '07:00 + 5 h 20 min = <b>12:20 WIB</b>'] },
  ],
  adult: '<b>Kurikulum Merdeka link:</b> Fase C (Grades 5–6), Pengukuran: finding and calculating durations of time. The time zones link to IPAS (the geography of Indonesia).<br><b>Good to know:</b> WIB (Waktu Indonesia Barat) is UTC+7 and covers Sumatra, Java, and West and Central Kalimantan. WITA (Waktu Indonesia Tengah) is UTC+8 and covers Bali, Nusa Tenggara, Sulawesi, and the rest of Kalimantan. WIT (Waktu Indonesia Timur) is UTC+9 and covers Maluku and Papua. The flight times here are made up but realistic.<br><b>Common mistakes:</b> subtracting the two local times without changing the zone; treating an hour as 100 minutes; adding when going west.<br><b>Tip:</b> TV programmes often give their times in WIB. Ask your child what a viewer in Bali or Papua would see on the clock.',
};

export default { p5L4: L4 };

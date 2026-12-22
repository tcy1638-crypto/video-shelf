// PAYUNG BOY PART 13: MAJLIS TUNANG (9:16, ~26s). Engagement day. By custom the groom-to-be waits outside, so Adam paces under the
// mango tree by Aisyah's gate while, through the window, his Mak slips the ring on Aisyah's finger: DAH SARUNG! Adam jumps for joy,
// his hands knock the branch, and a mango drops on his head: PLOK! Then the rain comes: HUJAN! and Payung Boy has no umbrella.
// Aisyah runs out with her red one: PAYUNG! 'Payung Boy tak bawa payung?' He offers the mango: 'Untuk hantaran?' Both Maks clap at
// the window. Made-up characters. No kissing; modest, wholesome.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 92, offset: 0.5 });
  const { T, BEAT } = clock;
  const DURATION = T(9) + 2.4;

  const ev = {
    wait: T(1), nervous: T(2), ring: T(3), jump: T(3, 2), plok: T(4), hujan: T(5), walk: T(5, 1.5), payung: T(6), warm: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], wait: [T(1), T(2)], nervous: [T(2), T(3)], ring: [T(3), T(4)], plok: [T(4), T(5)], hujan: [T(5), T(6)], payung: [T(6), T(7)], warm: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C'], [4, 0, 4, 'Gm'], [5, 0, 4, 'Dm'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A5', 0, 2], ['G5', 2, 1], ['F5', 3, 1], ['C5', 4, 3]],
    b: [['Bb5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3)];

  const markers = {
    ring: { t: ev.ring, sync: 'av' }, // the ring goes on: DAH SARUNG!
    plok: { t: ev.plok, sync: 'av' }, // a mango on his head
    hujan: { t: ev.hujan, sync: 'av' }, // thunder, the rain starts
    payung: { t: ev.payung, sync: 'av' }, // Aisyah's umbrella pops open over him
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.3), who: 'adam', text: 'Dah sarung ke belum...?' },
    { t0: T(3, 0.3), t1: T(3, 1.9), who: 'adam', text: 'YES!!' },
    { t0: T(4, 1), t1: T(5, -0.2), who: 'adam', text: 'Aduh... mangga!' },
    { t0: T(5, 0.6), t1: T(6, -0.6), who: 'adam', text: 'Payung tertinggal...' },
    { t0: T(6, 0.8), t1: T(7, -0.3), who: 'aisyah', text: 'Payung Boy tak bawa payung?' },
    { t0: T(7, 0.4), t1: T(8), who: 'adam', text: 'Mangga ni... untuk hantaran?' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'Engagement day. He must wait outside.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"Is the ring on yet...?"' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Inside, his Mum holds out the ring...' },
    { t: T(3, 0.3), end: T(4, -0.2), text: "It's official!" },
    { t: T(4, 1), end: T(5, -0.2), text: '"Ouch... a mango!"' },
    { t: T(5, 0.6), end: T(6, -0.2), text: 'Umbrella Boy forgot his umbrella.' },
    { t: T(6, 0.8), end: T(7, -0.2), text: '"No umbrella, Umbrella Boy?"' },
    { t: T(7, 0.4), end: T(8), text: '"This mango... for the dowry gifts?"' },
  ];
  const stamps = [
    { t: ev.ring, text: 'DAH SARUNG!', size: 112, color: '#F29AB0', d: 1.3 },
    { t: ev.plok, text: 'PLOK!', size: 170, color: '#F2C14E', d: 1.2 },
    { t: ev.hujan, text: 'HUJAN!', size: 160, color: '#9CC8F0', d: 1.2 },
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.5 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// PERANG AIRCOND (9:16, ~27s): a comic escalation on the sofa. Zul is hot, his sister Mira is cold. One remote.
// Round 1: Zul sets 18 (BRRR! Mira shivers). Round 2: Mira snatches it, sets 28 (PANASSS! Zul melts).
// Round 3: Zul sets 16 (Mira turns into an ice block). Freeze: hujung bulan... the electricity bill drops in.
// Twist: RM 888?! Aircond OFF. Both sit sweating in front of an old standing fan: KIPAS JE!
// Scoreboard: BIL ELEKTRIK 1 - ZUL & MIRA 0. All characters are made up.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 128, offset: 0.4 });
  const { T, BEAT } = clock;
  const DURATION = T(13) + 2.2;

  const ev = {
    order: T(1), round1: T(2), grab1: T(3, 2), round2: T(4), grab2: T(5, 2), round3: T(6), wait: T(7, 2),
    freeze: T(8), bill: T(9), fan: T(10), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], bill: [T(9), T(10)], fan: [T(10), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
    Bb: { notes: ['D4', 'F4', 'Bb4'], bass: 'Bb1' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'Dm'], [10, 0, 4, 'Bb'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['E5', 0, 1], ['G5', 1, 1], ['C6', 2, 1], ['G5', 3, 1], ['A5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
    b: [['D5', 0, 1], ['G5', 1, 1], ['B5', 2, 1], ['G5', 3, 1], ['F5', 4, 2], ['D5', 6, 2]],
    c: [['A4', 0, 1], ['D5', 1, 1], ['F5', 2, 1], ['A5', 3, 1], ['G5', 4, 1], ['F5', 5, 1], ['D5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  for (const b of [10, 11]) tune.push(...placeBar(clock, HOOK.c, b));

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  // the aircond's set temperature (null = switched off)
  const temps = [[0, 24], [ev.round1, 18], [ev.round2, 28], [ev.round3, 16], [ev.bill + 0.3, null]];
  const bubbles = [
    { t0: T(1, 0.3), t1: T(2), who: 'zul', text: 'Panasnya! Set 18 la.' },
    { t0: T(2, 1), t1: T(3, 1.8), who: 'mira', text: 'Sejuknya, bang!' },
    { t0: T(3, 2), t1: T(4), who: 'mira', text: 'Bagi sini remote!' },
    { t0: T(4, 1), t1: T(5, 1.8), who: 'zul', text: 'Aku dah jadi sup!' },
    { t0: T(5, 2), t1: T(6), who: 'zul', text: 'OK... 16!' },
    { t0: T(6, 1.5), t1: T(7, 1.8), who: 'mira', text: 'B-b-b-brrr...' },
    { t0: T(7, 2), t1: T(8), who: 'zul', text: 'Ahhh... syoknya.' },
    { t0: T(9, 1.2), t1: T(10), who: 'zul', text: 'TUTUP! Sekarang!' },
    { t0: T(10, 1), t1: T(11, 3), who: 'mira', text: 'Jimat... tapi panas!' },
  ];
  const stamps = [
    { t: ev.round1, text: 'BRRR!', size: 170 },
    { t: ev.round2, text: 'PANASSS!', size: 140 },
    { t: ev.round3, text: '16°C!!', size: 170 },
    { t: ev.bill, text: 'RM 888?!', size: 150 },
    { t: ev.fan, text: 'KIPAS JE!', size: 140 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, temps, bubbles, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

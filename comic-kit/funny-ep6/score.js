// NYAMUK MALAM (9:16, ~27s): a comic escalation at bedtime. Zul wants an early night. A mosquito buzzes.
// Round 1: he slaps his own cheek (PAP!). Round 2: pillow smash, the lamp falls (BUKK!). Round 3: the electric racket... zaps HIM (ZZZAPP!).
// Freeze: 3 AM, the mosquito sits on his nose. Twist: he sleeps under a kelambu, safe at last... the mosquito is INSIDE with him.
// Scoreboard: NYAMUK 1 - ZUL 0. All characters are made up.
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
    order: T(1), round1: T(2), round2: T(4), round3: T(6), wait: T(7, 2),
    freeze: T(8), sedap: T(9), eat: T(10), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], net: [T(9), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'Dm'], [1, 0, 4, 'Am'], [2, 0, 4, 'Dm'], [3, 0, 4, 'E'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Am'],
    [6, 0, 4, 'F'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'Am'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['D5', 0, 1], ['F5', 1, 1], ['A5', 2, 1], ['D6', 3, 1], ['C6', 4, 1], ['A5', 5, 1], ['E5', 6, 2]],
    b: [['D5', 0, 1], ['A5', 1, 1], ['G5', 2, 1], ['F5', 3, 1], ['E5', 4, 2], ['C#5', 6, 2]],
    c: [['C5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['C6', 3, 1], ['A5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  for (const b of [9, 10, 11]) tune.push(...placeBar(clock, HOOK.c, b));

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.3), t1: T(2), who: 'zul', text: 'Esok kerja. Tidur awal!' },
    { t0: T(2, 1), t1: T(3, 0.5), who: 'nyamuk', text: 'Nnnggg~' },
    { t0: T(3, 0.5), t1: T(3, 2.8), who: 'zul', text: 'Jangan cari pasal!' },
    { t0: T(4, 1), t1: T(5, 2), who: 'nyamuk', text: 'Miss! Hehe~' },
    { t0: T(5, 2), t1: T(6), who: 'zul', text: 'OK. Raket keluar!' },
    { t0: T(6, 1.5), t1: T(7, 2), who: 'nyamuk', text: 'Nnnggg~' },
    { t0: T(7, 2), t1: T(8), who: 'zul', text: 'Diam... diam...' },
    { t0: T(9, 1), t1: T(10), who: 'zul', text: 'Selamat malam, nyamuk!' },
    { t0: T(10, 1), t1: T(11, 3), who: 'nyamuk', text: 'Saya dalam ni la, bang~' },
  ];
  const stamps = [
    { t: ev.round1, text: 'PAP!', size: 170 },
    { t: ev.round2, text: 'BUKK!', size: 160 },
    { t: ev.round3, text: 'ZZZAPP!', size: 140 },
    { t: ev.sedap, text: 'KELAMBU!', size: 130 },
    { t: ev.eat, text: 'DALAM?!', size: 150 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, bubbles, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

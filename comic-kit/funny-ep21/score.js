// MAIN WAU! (9:16, ~25s): a comic escalation on a windy padang. Amir flies a kite three times, each bigger: a small diamond kite
// nose-dives onto his head (BUKK!), a bigger kite drags him across the grass and his selipar flies (TARIK!!), the giant wau bulan lifts
// him off the ground (TERBANG!!!). 'Siap! Raja Wau!' Freeze: 'How does he get down...?' PUTUS?! the string snaps, he drops into the
// puddle (there since frame one). His little brother's plastic-bag kite flies perfectly all along: PLASTIK?! The wau floats home onto his
// head: ALAMAK! Scoreboard: ANGIN 1 - AMIR 0. Made-up characters.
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
  const DURATION = T(12) + 2.4;

  const ev = {
    adik: T(4), wau: T(6), r1: T(2, 2), r2: T(4, 2), r3: T(6, 2), siap: T(7, 2), freeze: T(8), stand: T(9), kawan: T(10), smug: T(11), end: T(12),
  };
  const rounds = [
    { t: ev.r1, lvl: 1 },
    { t: ev.r2, lvl: 2 },
    { t: ev.r3, lvl: 3 },
  ];
  // gusts of wind on the 8ths before rounds 2 + 3 (ending before the hit)
  const gusts = [];
  for (const R of rounds) if (R.lvl > 1) for (let k = 3; k >= 1; k--) gusts.push({ t: R.t - BEAT * k * 0.5, lvl: R.lvl });
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], siap: [T(7), T(8)], freeze: [T(8), T(9)], putus: [T(9), T(10)], adik: [T(10), T(11)], smug: [T(11), T(12)], end: [T(12), DURATION] };
  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'F'], [2, 0, 4, 'C'], [3, 0, 4, 'G'], [4, 0, 4, 'Am'], [5, 0, 4, 'F'],
    [6, 0, 4, 'Dm'], [7, 0, 4, 'E'], [9, 0, 4, 'F'], [10, 0, 4, 'G'], [11, 0, 4, 'C'], [12, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['C6', 3, 1], ['B5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
    b: [['F5', 0, 1], ['A5', 1, 1], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 2], ['D5', 6, 2]],
    c: [['E5', 0, 1], ['G5', 1, 1], ['C6', 2, 1], ['G5', 3, 1], ['A5', 4, 1], ['F5', 5, 1], ['D5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9), ...placeBar(clock, HOOK.b, 10));

  const markers = {
    r1: { t: ev.r1, sync: 'av' },
    r3: { t: ev.r3, sync: 'av' },
    stand: { t: ev.stand, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(0, 2.5), t1: T(1, 1.6), who: 'amir', text: 'Petang ni angin kuat!' },
    { t0: T(1, 2), t1: T(2, 1.6), who: 'amir', text: 'Terbang... tinggi!' },
    { t0: T(2, 3), t1: T(3, 3), who: 'amir', text: 'Aduh! Kepala aku!' },
    { t0: T(4, 0.2), t1: T(4, 1.9), who: 'adik', text: 'Bang, nak main!' },
    { t0: T(4, 3), t1: T(5, 3), who: 'amir', text: 'Woi! Selipar aku!!' },
    { t0: T(6, 0.2), t1: T(6, 1.8), who: 'amir', text: 'Wau Bulan!' },
    { t0: T(6, 3), t1: T(7, 1.6), who: 'adik', text: 'Abang terbang!!' },
    { t0: T(7, 2.3), t1: T(8, -0.1), who: 'amir', text: 'Siap! Raja Wau!' },
    { t0: T(9, 0.8), t1: T(10, -0.1), who: 'amir', text: 'Tali... putus?!' },
    { t0: T(10, 0.8), t1: T(11, -0.2), who: 'adik', text: 'Plastik pun boleh, bang!' },
    { t0: T(11, 1.2), t1: T(12, -0.1), who: 'amir', text: 'Esok... main guli je.' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'A windy afternoon. Kite time.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Round 1: a small kite.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Round 2: a bigger kite.' },
    { t: T(6, 2.8), end: T(7, 1.8), text: 'Round 3: the giant wau. (Jangan tiru!)' },
    { t: T(7, 2.2), end: T(8, -0.05), text: 'King of the sky...' },
    { t: T(9, 0.8), end: T(10, -0.1), text: 'Straight into the puddle.' },
    { t: T(10, 0.4), end: T(11, -0.2), text: 'His little brother: a plastic bag kite.' },
    { t: T(11, 0.8), end: T(12), text: 'And the wau comes home.' },
  ];
  const stamps = [
    { t: ev.r1, text: 'BUKK!', size: 170, color: '#F2C14E' },
    { t: ev.r2, text: 'TARIK!!', size: 160, color: '#9CC8F0' },
    { t: ev.r3, text: 'TERBANG!!!', size: 125, color: '#7FD08A' },
    { t: ev.siap, text: 'TINGGI!', size: 150, color: '#F9D560' },
    { t: ev.stand, text: 'PUTUS?!', size: 160, color: '#F2A0B0' },
    { t: ev.kawan, text: 'PLASTIK?!', size: 140, color: '#FFFFFF' },
    { t: ev.smug, text: 'ALAMAK!', size: 160, color: '#E8584A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, gusts, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

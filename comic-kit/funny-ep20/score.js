// BAKAR SATAY! (9:16, ~25s): a comic escalation at a New Year's Eve backyard BBQ. Rizal is 'chef satay' tonight. The charcoal only smokes,
// so he fans harder each round: a little hand fan (PUFF! smoke in his face), a big woven fan (ASAP!! he vanishes in a cloud, sooty),
// the electric stand fan (WHOOSH!!! the smoke river rolls over the fence onto the neighbour). 'Siap!' Freeze: 'Is it cooked...?'
// MENTAH?! still pink: the charcoal never lit. Over the fence Pak Cik (whose grill has glowed since bar 4) holds up a plate of real
// satay: PAK CIK! Midnight fireworks BOOM! 'Tahun depan... beli je.' Scoreboard: ASAP 1 - RIZAL 0. Made-up characters, chicken satay.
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
    jiran: T(4), fan: T(6), r1: T(2, 2), r2: T(4, 2), r3: T(6, 2), siap: T(7, 2), freeze: T(8), stand: T(9), kawan: T(10), smug: T(11), end: T(12),
  };
  // each round: he fans on the 2 beats before the hit; the hit is the smoke burst
  const rounds = [
    { t: ev.r1, fan: 'hand', lvl: 1 },
    { t: ev.r2, fan: 'woven', lvl: 2 },
    { t: ev.r3, fan: 'electric', lvl: 3 },
  ];
  const flaps = [];
  for (const R of rounds) if (R.lvl < 3) for (let k = 4; k >= 1; k--) flaps.push({ t: R.t - BEAT * k * 0.5, lvl: R.lvl });
  const fireworks = [
    { t: ev.smug, launch: 0.42, size: 1.0, seed: 3, color: '#F9D560', color2: '#E8584A', x: 150, y: 560 },
    { t: ev.smug + BEAT, launch: 0.42, size: 0.8, seed: 7, color: '#9CC8F0', color2: '#FFFFFF', x: 730, y: 500 },
    { t: ev.smug + BEAT * 2.5, launch: 0.42, size: 0.9, seed: 11, color: '#E0476A', color2: '#F2C14E', x: 520, y: 340 },
  ];
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], siap: [T(7), T(8)], freeze: [T(8), T(9)], mentah: [T(9), T(10)], jiran: [T(10), T(11)], boom: [T(11), T(12)], end: [T(12), DURATION] };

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
    { t0: T(0, 2.5), t1: T(1, 1.6), who: 'rizal', text: 'Malam ni aku chef satay!' },
    { t0: T(1, 2), t1: T(2, 1.6), who: 'rizal', text: 'Kipas sikit... siap!' },
    { t0: T(2, 3), t1: T(3, 3), who: 'rizal', text: 'Uhuk! Uhuk!' },
    { t0: T(4, 0.2), t1: T(4, 1.9), who: 'jiran', text: 'Asap apa tu, Rizal?' },
    { t0: T(4, 3), t1: T(5, 3), who: 'rizal', text: 'Tak nampak apa-apa!' },
    { t0: T(6, 0.2), t1: T(6, 1.8), who: 'rizal', text: 'Kipas besar!' },
    { t0: T(6, 3), t1: T(7, 1.6), who: 'jiran', text: 'Uhuk! Asap!!' },
    { t0: T(7, 2.3), t1: T(8, -0.1), who: 'rizal', text: 'Siap! Satay Chef Rizal!' },
    { t0: T(9, 0.6), t1: T(10, -0.1), who: 'rizal', text: 'Arang tak menyala pun?!' },
    { t0: T(10, 0.8), t1: T(11, -0.2), who: 'jiran', text: 'Nah, satay Pak Cik!' },
    { t0: T(11, 1.2), t1: T(12, -0.1), who: 'rizal', text: 'Tahun depan... beli je.' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: "New Year's Eve. He's the BBQ chef." },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Round 1: a little fan.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Round 2: a bigger fan.' },
    { t: T(6, 2.8), end: T(7, 1.8), text: 'Round 3: the electric fan.' },
    { t: T(7, 2.2), end: T(8, -0.05), text: 'So much smoke. Must be cooked?' },
    { t: T(9, 0.8), end: T(10, -0.1), text: 'Still raw. The charcoal never lit.' },
    { t: T(10, 0.4), end: T(11, -0.2), text: 'The neighbour had a real fire.' },
    { t: T(11, 0.8), end: T(12), text: 'Selamat Tahun Baru!' },
  ];
  const stamps = [
    { t: ev.r1, text: 'PUFF!', size: 160, color: '#D8D8D8' },
    { t: ev.r2, text: 'ASAP!!', size: 160, color: '#B8B8C0' },
    { t: ev.r3, text: 'WHOOSH!!!', size: 130, color: '#9CC8F0' },
    { t: ev.siap, text: 'SIAP!', size: 140, color: '#7FD08A' },
    { t: ev.stand, text: 'MENTAH?!', size: 150, color: '#F2A0B0' },
    { t: ev.kawan, text: 'PAK CIK!', size: 150, color: '#F2C14E' },
    { t: ev.smug, text: 'BOOM!', size: 170, color: '#F9D560' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, flaps, fireworks, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

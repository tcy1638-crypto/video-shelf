// LIF PENUH! (9:16, ~27s): a comic escalation in a flat/office lift lobby. Fahmi must reach the office on floor 15 by 9:00. The lift
// counts down 3-2-1-G and DINGs open three times, fuller each round: 4 squashed office workers (PENUH!), a Mak Cik with a trolley of
// groceries (PENUH LAGI!!), a family moving house with a whole sofa (SOFA?!!). He takes the stairs: TANGGA! '15 floors later...' he
// staggers into the floor-15 lobby at 8:59. Freeze: 'Made it...?' DING! the lift opens: the sofa family, fresh: 'Lambat, dik!'. His
// phone: 'Bos: hari ni CUTI UMUM!' (CUTI?!). He turns back to the lift and the doors slam shut in his face: ALAMAK!
// Scoreboard: LIF 1 - FAHMI 0. Made-up characters, no brands.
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
    press: T(1, 1), r1: T(2, 2), r2: T(4, 2), r3: T(6, 2), tangga: T(7, 2), floor15: T(7, 3.5), freeze: T(8), stand: T(9), kawan: T(10), smug: T(11), end: T(12),
  };
  // each lift visit: a 3-2-1 countdown on the beats before, DING open ON the hit, doors close later
  const lift = [
    { open: ev.r1, close: ev.r1 + BEAT * 4.4, what: 'workers', lvl: 1 },
    { open: ev.r2, close: ev.r2 + BEAT * 4.4, what: 'makcik', lvl: 2 },
    { open: ev.r3, close: ev.r3 + BEAT * 3, what: 'sofa', lvl: 3 },
    { open: ev.stand, close: ev.smug, what: 'sofa', lvl: 4, slam: true },
  ];
  const counts = [];
  for (const L of lift) for (let k = 3; k >= 1; k--) counts.push({ t: L.open - k * BEAT, n: k, top: L.lvl === 4 });
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], run: [T(7), T(8)], freeze: [T(8), T(9)], ding: [T(9), T(10)], cuti: [T(10), T(11)], smug: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'C'], [3, 0, 4, 'G'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'Dm'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['C5', 2, 1], ['E5', 3, 1], ['G5', 4, 1], ['A5', 5, 1], ['G5', 6, 2]],
    b: [['F5', 0, 1], ['D5', 1, 1], ['B4', 2, 1], ['D5', 3, 1], ['G5', 4, 2], ['B4', 6, 2]],
    c: [['C6', 0, 1], ['G5', 1, 1], ['E5', 2, 1], ['G5', 3, 1], ['F5', 4, 1], ['D5', 5, 1], ['C5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9));

  const markers = {
    r1: { t: ev.r1, sync: 'av' },
    r3: { t: ev.r3, sync: 'av' },
    stand: { t: ev.stand, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 2), t1: T(2, 1), who: 'fahmi', text: 'Cepat, cepat, cepat...' },
    { t0: T(2, 3), t1: T(3, 2.2), who: 'inside', text: 'Sorry bang, penuh!' },
    { t0: T(4, 3), t1: T(5, 2.2), who: 'inside', text: 'Naik yang lain, nak!' },
    { t0: T(6, 3), t1: T(7, 1.2), who: 'inside', text: 'Pindah rumah, dik!' },
    { t0: T(9, 1), t1: T(9, 3.8), who: 'inside', text: 'Lambat, dik!' },
    { t0: T(10, 1.4), t1: T(11, -0.2), who: 'fahmi', text: 'Hari ni... CUTI?!' },
    { t0: T(11, 1), t1: T(12, -0.1), who: 'fahmi', text: 'Turun... tangga lagi?!' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Office: floor 15. Start: 9:00.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Lift #1: full.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Lift #2: fuller.' },
    { t: T(6, 2.8), end: T(7, 1.8), text: 'Lift #3: a whole sofa.' },
    { t: T(7, 2.2), end: T(7, 3.4), text: 'Plan B: the stairs.' },
    { t: T(7, 3.6), end: T(8, -0.05), text: '15 floors later...' },
    { t: T(9, 0.8), end: T(9, 3.8), text: 'Same lift. Zero sweat.' },
    { t: T(10, 0.4), end: T(11, -0.2), text: 'Then his boss texted.' },
    { t: T(11, 0.8), end: T(12), text: 'And the lift is full again.' },
  ];
  const stamps = [
    { t: ev.r1, text: 'PENUH!', size: 130, color: '#F2C14E' },
    { t: ev.r2, text: 'PENUH LAGI!!', size: 100, color: '#F2A65A' },
    { t: ev.r3, text: 'SOFA?!!', size: 140, color: '#E8584A' },
    { t: ev.tangga, text: 'TANGGA!', size: 140, color: '#7FD08A' },
    { t: ev.stand, text: 'DING!', size: 170, color: '#9CC8F0' },
    { t: ev.kawan, text: 'CUTI?!', size: 160, color: '#F2C14E' },
    { t: ev.smug, text: 'ALAMAK!', size: 150, color: '#E8584A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, lift, counts, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

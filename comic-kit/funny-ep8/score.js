// MONYET CURI (9:16, ~27s): a comic escalation at a park picnic. Hafiz on a bench, a cheeky monkey in the tree.
// Round 1: he peels a banana, the monkey swoops down: SAMBAR! Round 2: he hides his keropok behind his back: KRUP KRUP!
// Round 3: he hugs his tiffin carrier (mangkuk tingkat), the monkey grabs the handle: TARIK! Tug of war.
// Freeze: siapa menang...? (a baby monkey tiptoes behind the bench with a nasi lemak). He wins: MENANG!
// Opens it: KOSONG?! Up in the tree the monkey family is eating his lunch. Scoreboard: MONYET 1 - HAFIZ 0.
// All characters are made up.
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
    peel: T(1), round1: T(2), hide: T(3, 2), round2: T(4), hug: T(5, 2), round3: T(6),
    freeze: T(8), win: T(9), empty: T(10), reveal: T(11), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], win: [T(9), T(10)], empty: [T(10), T(11)], reveal: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'Dm'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['C6', 3, 1], ['B5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
    b: [['F5', 0, 1], ['D5', 1, 1], ['F5', 2, 1], ['B5', 3, 1], ['A5', 4, 2], ['G5', 6, 2]],
    c: [['C5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['E5', 3, 1], ['F5', 4, 1], ['D5', 5, 1], ['B4', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.a, 9));
  tune.push(...placeBar(clock, HOOK.c, 11));

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.3), t1: T(2), who: 'hafiz', text: 'Piknik! Pisang dulu...' },
    { t0: T(2, 1), t1: T(3, 1.8), who: 'hafiz', text: 'EH! Pisang aku!' },
    { t0: T(3, 2), t1: T(4), who: 'hafiz', text: 'Keropok... sorok!' },
    { t0: T(4, 1), t1: T(5, 1.8), who: 'hafiz', text: 'Monyet ni!!' },
    { t0: T(5, 2), t1: T(6), who: 'hafiz', text: 'Yang ni jangan!' },
    { t0: T(6, 1.5), t1: T(7, 3.5), who: 'hafiz', text: 'LEPAS! LEPAS!' },
    { t0: T(9, 1), t1: T(9, 3.6), who: 'hafiz', text: 'Hah! Aku menang!' },
    { t0: T(10, 1), t1: T(10, 3.6), who: 'hafiz', text: 'Mana nasi lemak aku?' },
    { t0: T(11, 0.6), t1: T(12), who: 'monkey', text: 'Sedap, bang!' },
  ];
  const stamps = [
    { t: ev.round1, text: 'SAMBAR!', size: 150, color: '#F2D060' },
    { t: ev.round2, text: 'KRUP KRUP!', size: 120, color: '#F2A65A' },
    { t: ev.round3, text: 'TARIK!', size: 160, color: '#E8718D' },
    { t: ev.win, text: 'MENANG!', size: 150, color: '#9CCBB8' },
    { t: ev.empty, text: 'KOSONG?!', size: 150, color: '#F2D08A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, bubbles, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

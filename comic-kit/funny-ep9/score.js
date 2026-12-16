// SIKIT JE, MAK CIK! (9:16, ~27s): a comic escalation in the kenduri rice line. Amin wants 'sikit je' (just a little).
// Round 1: one ladle, PAP! a hill. Round 2: three ladles and chicken, PAP PAP PAP! Round 3: Mak Cik climbs a stool and
// pours out the WHOLE pot: SATU PERIUK! Freeze: boleh habis ke...? (one last papadom floats down on top: tik.)
// 30 minutes later: HABIS! 'Eh, dah habis? TAMBAH!' Then the take-away packets: TAPAU! Scoreboard: MAK CIK 1 - AMIN 0.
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
    ask: T(1), round1: T(2), enough: T(3, 2), round2: T(4), flings: [T(4), T(4, 1), T(4, 2)], plea: T(5, 1), round3: T(6), poured: T(7, 2),
    freeze: T(8), papadom: T(8, 2), win: T(9), more: T(10), reveal: T(11), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], win: [T(9), T(10)], more: [T(10), T(11)], reveal: [T(11), T(12)], end: [T(12), DURATION] };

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
    { t0: T(1, 0.2), t1: T(1, 3.4), who: 'amin', text: 'Nasi sikit je, mak cik!' },
    { t0: T(2, 1), t1: T(3, 1.6), who: 'makcik', text: 'Kurus sangat kamu ni!' },
    { t0: T(3, 2), t1: T(3, 3.8), who: 'amin', text: 'Cukup, cukup!' },
    { t0: T(4, 2.6), t1: T(5, 0.6), who: 'makcik', text: 'Ayam pun mesti tambah!' },
    { t0: T(5, 1), t1: T(5, 2.4), who: 'amin', text: 'CUKUP, MAK CIK!' },
    { t0: T(6, 2.5), t1: T(7, 3.3), who: 'makcik', text: 'Sikit je ni, sayang!', up: true },
    { t0: T(9, 1), t1: T(9, 3.6), who: 'amin', text: 'Burp... kenyang...' },
    { t0: T(10, 1), t1: T(10, 3.6), who: 'makcik', text: 'Eh, dah habis? Lagi!' },
    { t0: T(11, 0.8), t1: T(12), who: 'makcik', text: 'Ni untuk mak kamu!' },
  ];
  // what happens, in English, on a taped strip at the bottom
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Kenduri. "Just a little rice, auntie!"' },
    { t: T(2, 1), end: T(3, 1.6), text: '"You\'re too skinny!"' },
    { t: T(3, 2), end: T(3, 3.8), text: '"Enough, enough!"' },
    { t: T(4, 2.6), end: T(5, 0.6), text: 'Extra chicken too!' },
    { t: T(5, 1), end: T(5, 3.4), text: '"STOP, auntie!"' },
    { t: T(6, 1), end: T(7, 3.6), text: 'The WHOLE pot?!' },
    { t: T(9, 0.5), end: T(9, 3.6), text: '30 minutes later...' },
    { t: T(10, 1), end: T(10, 3.6), text: '"Finished? Have some more!"' },
    { t: T(11, 0.8), end: T(12), text: '"And these are for your mum!"' },
  ];
  const stamps = [
    { t: ev.round1, text: 'PAP!', size: 170, color: '#F2D060' },
    { t: ev.round2, text: 'PAP PAP PAP!', size: 100, color: '#F2A65A' },
    { t: ev.round3, text: 'SATU PERIUK!', size: 102, color: '#E8718D' },
    { t: ev.win, text: 'HABIS!', size: 160, color: '#9CCBB8' },
    { t: ev.more, text: 'TAMBAH!', size: 150, color: '#F2D08A' },
    { t: ev.reveal, text: 'TAPAU!', size: 160, color: '#F2A65A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

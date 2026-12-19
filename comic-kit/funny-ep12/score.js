// POTONG QUEUE! (9:16, ~27s): a comic escalation at the school canteen. Irfan has 15 minutes of recess and wants one karipap.
// Round 1: a prefect slips in front of him, POTONG! Round 2: the teacher, LAGI?! Round 3: the whole football team, four of them,
// POTONG x4!! Cut: 15 minutes later he is finally at the counter: 'Karipap satu!' Freeze on the last karipap... HABIS?!
// 'Yang tu contoh je, dik!' (it's only the display one). He opens his bag: Mak packed nasi lemak all along (the tiffin peeked out
// of his bag from frame one): BEKAL MAK! ... KRINGGG! the bell. Recess is over. Scoreboard: LOCENG 1 - IRFAN 0. Made-up characters.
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
    round1: T(2), round2: T(4), round3: T(6), later: T(7), freeze: T(8), habis: T(9), bekal: T(10), bell: T(11), end: T(12),
  };
  const ENTER = BEAT * 1.5; // cutters scurry in from the right and land in the queue on the downbeat
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], later: [T(7), T(8)], freeze: [T(8), T(9)], habis: [T(9), T(10)], bekal: [T(10), T(11)], bell: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'C'], [9, 0, 4, 'Dm'], [10, 0, 4, 'F'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['C5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['E5', 3, 1], ['A5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
    b: [['D5', 0, 1], ['G5', 1, 1], ['B5', 2, 1], ['G5', 3, 1], ['A5', 4, 2], ['G5', 6, 2]],
    c: [['F5', 0, 1], ['A5', 1, 1], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 1], ['E5', 5, 1], ['D5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 10));

  // who is in the queue, front (by the counter) to back
  const queue = [
    { t: -99, q: ['mei', 'irfan'] },
    { t: ev.round1, q: ['mei', 'prefect', 'irfan'] },
    { t: ev.round2, q: ['mei', 'prefect', 'cikgu', 'irfan'] },
    { t: ev.round3, q: ['mei', 'prefect', 'cikgu', 'f1', 'f2', 'f3', 'f4', 'irfan'] },
    { t: ev.later, q: ['irfan'] },
  ];
  // the wall clock, in minutes after 10:00 (the bell goes at 10:30)
  const clockMin = [[0, 0], [ev.later - 0.01, 13], [ev.later, 27], [ev.freeze, 28], [ev.habis, 28], [ev.bell, 30]];

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.8), t1: T(2, -0.5), who: 'irfan', text: 'Karipap, tunggu aku!' },
    { t0: T(2, 1), t1: T(3, 1.6), who: 'prefect', text: 'Prefect dulu, dik.' },
    { t0: T(4, 1), t1: T(5, 1.6), who: 'cikgu', text: 'Cikgu lapar sikit ya...' },
    { t0: T(5, 2), t1: T(6, -0.4), who: 'irfan', text: 'Sabar... sabar...' },
    { t0: T(6, 1), t1: T(7, -0.4), who: 'team', text: 'Kami ada latihan!' },
    { t0: T(7, 0.6), t1: T(8, -0.2), who: 'irfan', text: 'Akhirnya! Karipap satu!' },
    { t0: T(9, 1), t1: T(10, -0.3), who: 'makcik', text: 'Yang tu contoh je, dik!' },
    { t0: T(10, 1.2), t1: T(11, -0.3), who: 'irfan', text: 'Mak bekalkan rupanya!' },
    { t0: T(11, 1), t1: T(12), who: 'irfan', text: 'Belum makan lagi!!' },
  ];
  // what happens, in English, on a taped strip at the bottom
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Recess. One karipap. Easy.' },
    { t: T(2, 1), end: T(3, 1.6), text: 'Someone cuts the queue.' },
    { t: T(4, 1), end: T(5, 1.6), text: 'Then the teacher.' },
    { t: T(6, 1), end: T(6, 3.8), text: 'Then the whole football team!' },
    { t: T(7, 0.2), end: T(7, 3.8), text: '15 minutes later...' },
    { t: T(9, 1), end: T(10, -0.3), text: '"That one is just for display!"' },
    { t: T(10, 1.2), end: T(11, -0.3), text: 'Mum packed his lunch all along.' },
    { t: T(11, 1), end: T(12), text: 'Recess is over.' },
  ];
  const stamps = [
    { t: ev.round1, text: 'POTONG!', size: 140, color: '#F2D060' },
    { t: ev.round2, text: 'LAGI?!', size: 160, color: '#F2A65A' },
    { t: ev.round3, text: 'POTONG x4!!', size: 104, color: '#E8584A' },
    { t: ev.habis, text: 'HABIS?!', size: 150, color: '#E8718D' },
    { t: ev.bekal, text: 'BEKAL MAK!', size: 104, color: '#9CCBB8' },
    { t: ev.bell, text: 'KRINGGG!', size: 130, color: '#9CC8F0' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, ENTER, markers, tune, queue, clockMin, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

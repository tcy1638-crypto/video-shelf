// POWER KIDS · EP 1 · REWIND (9:16, ~37s). Adam can rewind time 10 seconds.
// Comic escalation: the bad report card three times, Mama's anger meter climbing each time,
// then the twist: Mama remembers every rewind. All characters are original and made up.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, makeChords } = MU;

  const FPS = 30;
  const FORMAT = '9:16';
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 120, offset: 0.3 });
  const { T, BEAT } = clock;
  const DURATION = T(18) + 0.6;

  const ev = {
    kitchen: T(2), report: T(4), adamRw: T(5), rewind1: T(5, 2), back1: T(6, 2), anger2: T(8),
    rewind2: T(9), back2: T(10), anger3: T(12, 1), remember: T(13, 1), rule: T(14, 2), run: T(15, 2), end: T(16),
  };
  const anger = [ev.report, ev.anger2, ev.anger3, ev.rule]; // each jump of Mama's anger meter (it never goes down)
  const rewinds = [[ev.rewind1, ev.back1], [ev.rewind2, ev.back2]];
  const S = { hook: [0, T(2)], ask: [T(2), T(4)], fail1: [T(4), ev.rewind1], rw1: [ev.rewind1, ev.back1], hide: [ev.back1, ev.rewind2], rw2: [ev.rewind2, ev.back2], tea: [ev.back2, ev.anger3], twist: [ev.anger3, ev.rule], rule: [ev.rule, ev.end], end: [ev.end, DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' }, G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'C'], [3, 0, 4, 'F'], [4, 0, 4, 'Dm'], [5, 0, 4, 'E'],
    [6, 0, 4, 'C'], [7, 0, 4, 'F'], [8, 0, 4, 'Dm'], [9, 0, 4, 'E'], [10, 0, 4, 'C'], [11, 0, 4, 'F'],
    [12, 0, 4, 'Dm'], [13, 0, 4, 'E'], [14, 0, 4, 'Am'], [15, 0, 4, 'E'], [16, 0, 4, 'C'], [17, 0, 4, 'G'],
  ]);

  // voices: espeak-ng MBROLA (us1 = woman, us3 = boy-ish man). `who` drives lip-sync.
  const A = { who: 'adam', voice: 'mb-us3', rate: 165 }, M = { who: 'mama', voice: 'mb-us1', rate: 160 };
  const vo = [
    { at: T(0, 0.25), text: 'I can rewind time. Ten seconds.', ...A },
    { at: T(1, 1.6), text: 'But there is one rule.', ...A },
    { at: T(2, 1.5), text: 'Adam! Show me your exam results!', ...M },
    { at: T(4, 1), text: 'Forty five?!', ...M, rate: 150 },
    { at: T(5, 0.3), text: 'Rewind!', ...A },
    { at: T(6, 3), text: 'Adam. Where is your report card?', ...M },
    { at: T(8, 0.4), text: 'What report card?', ...A },
    { at: T(10, 0.4), text: 'Mama! Teh tarik for you!', ...A },
    { at: T(11, 0.5), text: 'Forty five. Math. Adam.', ...M, rate: 140 },
    { at: T(12, 2.4), text: 'How do you know?!', ...A },
    { at: T(13, 1.4), text: 'Mama remembers everything.', ...M, rate: 140 },
    { at: T(15, 1.5), text: 'Rewind! Rewind!', ...A, rate: 185 },
  ];

  const markers = {
    report: { t: ev.report, sync: 'av' }, rewind1: { t: ev.rewind1, sync: 'av' }, anger2: { t: ev.anger2, sync: 'av' },
    rewind2: { t: ev.rewind2, sync: 'av' }, anger3: { t: ev.anger3, sync: 'av' }, rule: { t: ev.rule, sync: 'av' }, end: { t: ev.end, sync: 'a' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, anger, rewinds, vo, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

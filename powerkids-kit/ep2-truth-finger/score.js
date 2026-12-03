// POWER KIDS · EP 2 · THE TRUTH FINGER (9:16, ~33s). Whoever Aisyah points at must tell the truth.
// Comic escalation in the classroom: Arjun confesses, then Cikgu confesses, then the twist: it works
// both ways, and Mei Ling points back. All characters are original and made up.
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
  const DURATION = T(16) + 0.6;

  const ev = {
    class: T(2), zap1: T(4), arjun: T(4, 1), zap2: T(6, 2), cikgu: T(6, 3), laugh: T(8, 2),
    meiling: T(9), zap3: T(10), confess: T(10, 1), angry: T(11, 2), rule: T(12, 2), end: T(14),
  };
  const zaps = [
    { t: ev.zap1, from: 'aisyah', to: 'arjun' },
    { t: ev.zap2, from: 'aisyah', to: 'cikgu' },
    { t: ev.zap3, from: 'meiling', to: 'aisyah' },
  ];
  const S = { hook: [0, T(2)], ask: [T(2), ev.zap1], z1: [ev.zap1, ev.zap2], z2: [ev.zap2, ev.laugh], laugh: [ev.laugh, ev.meiling], twist: [ev.meiling, ev.rule], rule: [ev.rule, ev.end], end: [ev.end, DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' }, C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' },
    Bb: { notes: ['D4', 'F4', 'Bb4'], bass: 'Bb1' }, A: { notes: ['C#4', 'E4', 'A4'], bass: 'A1' }, G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'C'], [2, 0, 4, 'Dm'], [3, 0, 4, 'A'], [4, 0, 4, 'F'], [5, 0, 4, 'C'], [6, 0, 4, 'Bb'], [7, 0, 4, 'C'],
    [8, 0, 4, 'F'], [9, 0, 4, 'Dm'], [10, 0, 4, 'A'], [11, 0, 4, 'Dm'], [12, 0, 4, 'Bb'], [13, 0, 4, 'C'], [14, 0, 4, 'F'], [15, 0, 4, 'C'],
  ]);

  const AI = { who: 'aisyah', voice: 'mb-us1', rate: 170 }, AR = { who: 'arjun', voice: 'mb-us3', rate: 175 };
  const CK = { who: 'cikgu', voice: 'mb-us2', rate: 150 }, ML = { who: 'meiling', voice: 'en-us+f4', rate: 165 };
  const vo = [
    { at: T(0, 0.25), text: 'Whoever I point at...', ...AI },
    { at: T(1, 0.6), text: 'must tell the truth.', ...AI },
    { at: T(2, 1), text: 'Who did not do their homework?', ...CK },
    { at: T(4, 1.2), text: "I copied Mei Ling's homework!", ...AR },
    { at: T(6, 3.2), text: "I have not marked last week's homework.", ...CK },
    { at: T(9, 0.4), text: 'Aisyah. Your turn.', ...ML },
    { at: T(10, 1.2), text: "I ate Arjun's nasi lemak!", ...AI },
    { at: T(11, 2.2), text: 'Aisyah!', ...AR, rate: 150 },
  ];

  const markers = {
    zap1: { t: ev.zap1, sync: 'av' }, zap2: { t: ev.zap2, sync: 'av' }, laugh: { t: ev.laugh, sync: 'av' },
    zap3: { t: ev.zap3, sync: 'av' }, rule: { t: ev.rule, sync: 'av' }, end: { t: ev.end, sync: 'av' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, zaps, vo, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

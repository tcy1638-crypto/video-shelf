// POWER KIDS · EP 4 · THE NUMBER ABOVE YOUR HEAD (9:16, ~37s). Mei Ling sees a "homework done %" over everyone.
// Comic escalation: Adam "all done" -> 12%, Arjun "almost done" -> 2%, Mei Ling herself -> 99% (panic!),
// then the twist: Cikgu says he'll mark them tonight... his number is 0%.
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
    class: T(2), adam: T(4), adamHit: T(5), arjun: T(6), arjunHit: T(7), self: T(8), selfHit: T(9, 1),
    cikgu: T(10), zero: T(12), laugh: T(13), rule: T(14, 2), end: T(16),
  };
  const S = { hook: [0, T(2)], ask: [T(2), ev.adam], adam: [ev.adam, ev.arjun], arjun: [ev.arjun, ev.self], self: [ev.self, ev.cikgu], cikgu: [ev.cikgu, ev.rule], rule: [ev.rule, ev.end], end: [ev.end, DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['C4', 'F4', 'A4'], bass: 'F2' }, C: { notes: ['C4', 'E4', 'G4'], bass: 'C2' }, Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' },
    Bb: { notes: ['D4', 'F4', 'A#4'], bass: 'A#1' }, Gm: { notes: ['D4', 'G4', 'A#4'], bass: 'G2' },
  }, [
    [0, 0, 4, 'Dm'], [1, 0, 4, 'Bb'], [2, 0, 4, 'F'], [3, 0, 4, 'C'], [4, 0, 4, 'F'], [5, 0, 4, 'Bb'], [6, 0, 4, 'F'], [7, 0, 4, 'C'],
    [8, 0, 4, 'Dm'], [9, 0, 4, 'Bb'], [10, 0, 4, 'F'], [11, 0, 4, 'C'], [12, 0, 4, 'Gm'], [13, 0, 4, 'Bb'], [14, 0, 4, 'F'], [15, 0, 4, 'C'],
    [16, 0, 4, 'F'], [17, 0, 4, 'C'],
  ]);

  const ML = { who: 'meiling', voice: 'en-us+f4', rate: 165 }, CK = { who: 'cikgu', voice: 'mb-us2', rate: 150 };
  const AD = { who: 'adam', voice: 'mb-us3', rate: 170 }, AR = { who: 'arjun', voice: 'mb-us3', rate: 160 };
  const vo = [
    { at: T(0, 0.25), text: "I can see everyone's homework score.", ...ML },
    { at: T(1, 0.7), text: 'Right above their heads!', ...ML },
    { at: T(2, 0.6), text: 'Okay class, pass up your homework!', ...CK },
    { at: T(4, 0.3), text: 'All done, Cikgu!', ...AD },
    { at: T(6, 0.3), text: 'Almost done, Cikgu!', ...AR },
    { at: T(8, 0.1), text: 'Mine is one hundred, of course.', ...ML },
    { at: T(9, 2.2), text: 'Ninety nine?!', ...ML, display: 'Ninety-nine?!' },
    { at: T(10, 0.4), text: "Good! I'll mark them tonight.", ...CK },
    { at: T(11, 0.4), text: 'And yours, Cikgu?', ...ML },
    { at: T(12, 2), text: 'Er... next week lah.', ...CK, rate: 135 },
  ];

  const markers = {
    adam: { t: ev.adamHit, sync: 'av' }, arjun: { t: ev.arjunHit, sync: 'av' }, self: { t: ev.selfHit, sync: 'av' },
    zero: { t: ev.zero, sync: 'av' }, rule: { t: ev.rule, sync: 'av' }, end: { t: ev.end, sync: 'a' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, vo, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

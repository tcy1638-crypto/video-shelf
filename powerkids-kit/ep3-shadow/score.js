// POWER KIDS · EP 3 · MY SHADOW HAS A MIND (9:16, ~37s). Arjun's shadow does what he REALLY wants.
// Comic escalation: he volunteers to clean (shadow runs away), praises a burnt cookie (shadow gags),
// then the twist: Aisyah asks if they're best friends, he says "ok lah"... and his shadow dances with hearts.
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
    class: T(2), volunteer: T(4), run: T(5), cookie: T(6, 2), eat: T(8), gag: T(9), friend: T(10, 2),
    shy: T(12), hearts: T(13), rule: T(14, 2), end: T(16),
  };
  const S = { hook: [0, T(2)], ask: [T(2), ev.volunteer], clean: [ev.volunteer, ev.cookie], cookie: [ev.cookie, ev.friend], friend: [ev.friend, ev.rule], rule: [ev.rule, ev.end], end: [ev.end, DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, D: { notes: ['D4', 'F#4', 'A4'], bass: 'D2' }, Em: { notes: ['E4', 'G4', 'B4'], bass: 'E2' },
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
  }, [
    [0, 0, 4, 'Em'], [1, 0, 4, 'C'], [2, 0, 4, 'G'], [3, 0, 4, 'D'], [4, 0, 4, 'G'], [5, 0, 4, 'C'], [6, 0, 4, 'G'], [7, 0, 4, 'D'],
    [8, 0, 4, 'Em'], [9, 0, 4, 'C'], [10, 0, 4, 'G'], [11, 0, 4, 'D'], [12, 0, 4, 'Am'], [13, 0, 4, 'C'], [14, 0, 4, 'G'], [15, 0, 4, 'D'],
    [16, 0, 4, 'G'], [17, 0, 4, 'D'],
  ]);

  const AR = { who: 'arjun', voice: 'mb-us3', rate: 170 }, CK = { who: 'cikgu', voice: 'mb-us2', rate: 150 };
  const ML = { who: 'meiling', voice: 'en-us+f4', rate: 165 }, AI = { who: 'aisyah', voice: 'mb-us1', rate: 165 };
  const vo = [
    { at: T(0, 0.25), text: 'My shadow does what I really want.', ...AR },
    { at: T(1, 1.6), text: "Even when I don't.", ...AR },
    { at: T(2, 1), text: 'Who wants to clean the class after school?', ...CK },
    { at: T(4, 0.4), text: 'Me, Cikgu!', ...AR },
    { at: T(6, 2.5), text: 'I baked cookies! Try one!', ...ML },
    { at: T(8, 0.3), text: 'Mmm... delicious!', ...AR },
    { at: T(9, 1), text: 'Arjun... your shadow?!', ...ML },
    { at: T(10, 3), text: 'Arjun, are we best friends?', ...AI },
    { at: T(12, 0.5), text: 'Ok... lah.', ...AR, rate: 140 },
  ];

  const markers = {
    run: { t: ev.run, sync: 'av' }, gag: { t: ev.gag, sync: 'av' }, hearts: { t: ev.hearts, sync: 'av' },
    rule: { t: ev.rule, sync: 'av' }, end: { t: ev.end, sync: 'a' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, vo, markers };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

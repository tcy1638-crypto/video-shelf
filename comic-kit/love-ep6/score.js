// PAYUNG BOY PART 6: NASI GORENG HANGUS (9:16, ~26s). Date 3, a Sunday picnic in the park.
// Adam cooked for Aisyah for the first time. He peeks under the lid: a wisp of smoke. Peeks again: more smoke.
// Lifts the lid: POOF, a black cloud, soot on his face: HANGUS! Aisyah laughs, tastes it anyway: SEDAP!
// Then she opens her own tiffin of nasi lemak to share: 'Esok kita masak sama-sama.' All characters are made up.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 92, offset: 0.5 });
  const { T, BEAT } = clock;
  const DURATION = T(9) + 2.6;

  const ev = {
    point: T(1), heart1: T(2), heart2: T(2, 2), lid1: T(3), lid2: T(4), lid3: T(4, 2), hit: T(5),
    scoop: T(6), win: T(6, 2), give: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], point: [T(1), T(2)], heart: [T(2), T(3)], peek: [T(3), T(5)], hit: [T(5), T(6)], taste: [T(6), T(7)], give: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'C'], [2, 0, 4, 'Dm'], [3, 0, 4, 'Bb'], [4, 0, 4, 'Gm'], [5, 0, 4, 'Am'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'F'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 2], ['E5', 4, 3]],
    b: [['D5', 0, 2], ['C5', 2, 1], ['A4', 3, 1], ['C5', 4, 4]],
    c: [['A4', 0, 2], ['C5', 2, 1], ['F5', 3, 1], ['A5', 4, 4]],
    d: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['F5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12), ...placeBar(clock, HOOK.b, 3, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.c, 8), { t: T(9), dur: 2.4, midi: m('F5') }];
  const steps = [];

  const markers = {
    heart: { t: ev.heart1, sync: 'av' }, // thump + a heart pops over Adam
    hit: { t: ev.hit, sync: 'av' }, // the lid comes off: POOF black smoke + flash
    win: { t: ev.win, sync: 'av' }, // she tastes it: SEDAP! + flash
    give: { t: ev.give, sync: 'av' }, // her nasi lemak opens: hearts burst
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.6), who: 'adam', text: 'Saya masak untuk awak!' },
    { t0: T(2, 0.5), t1: T(3), who: 'aisyah', text: 'Awak masak sendiri?!' },
    { t0: T(5, 1.5), t1: T(6, 1), who: 'aisyah', text: 'Hahaha! Meh saya rasa...' },
    { t0: T(7, 0.4), t1: T(7, 3.6), who: 'aisyah', text: 'Esok kita masak sama-sama.' },
  ];
  const captions = [
    { t: T(1, 0), end: T(2), text: 'Date 3. Taman. Petang Ahad.', size: 56, rot: -0.03 },
    { t: T(3, 0), end: T(4, 3), text: 'First time masak...', size: 58, rot: 0.03 },
    { t: T(6, 0), end: T(6, 1.7), text: 'Dia rasa juga...', size: 58, rot: -0.03 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, steps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

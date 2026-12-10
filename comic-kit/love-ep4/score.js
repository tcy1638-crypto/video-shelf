// PAYUNG BOY PART 4: FIRST DATE AT THE MAMAK (9:16, ~26s). Adam insists he'll pay. The bill comes,
// he opens his wallet... moths fly out: KOSONG. Aisyah laughs and pays, and writes on the receipt: 'Date 2?'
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
  const clock = makeClock({ bpm: 92, offset: 0.5 });
  const { T, BEAT } = clock;
  const DURATION = T(9) + 2.6;

  const ev = {
    walk: T(1), arrive: T(2), heart1: T(2, 0), heart2: T(2, 2), offer: T(3), give: T(4),
    achoo: T(5, 2), share: T(6), rainbow: T(7), end: T(8), sniff1: T(0, 3), sniff2: T(1, 1),
  };
  const S = { rain: [0, T(1)], walk: [T(1), T(2)], heart: [T(2), T(3)], offer: [T(3), T(4)], give: [T(4), T(5, 2)], achoo: [T(5, 2), T(6)], share: [T(6), T(7)], rainbow: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'Dm'], [1, 0, 4, 'Bb'], [2, 0, 4, 'F'], [3, 0, 4, 'C'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Am'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'F'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A4', 0, 2], ['C5', 2, 2], ['D5', 4, 3]],
    b: [['F5', 0, 2], ['E5', 2, 1], ['D5', 3, 1], ['C5', 4, 4]],
    c: [['C5', 0, 2], ['D5', 2, 1], ['F5', 3, 1], ['A5', 4, 4]],
    d: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['F5', 4, 4]],
  };
  // music box in the rain, e-piano melody once she smiles, everything warm after the rainbow
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12), ...placeBar(clock, HOOK.b, 3, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.c, 8), { t: T(9), dur: 2.4, midi: m('F5') }];
  // the walk: one pizzicato step per beat
  const steps = []; for (let b = 0; b < 4; b++) steps.push(T(1, b));

  const markers = {
    heart: { t: ev.heart1, sync: 'av' }, // thump + a heart pops over Adam
    give: { t: ev.give, sync: 'av' }, // the bill lands: ding + flash
    achoo: { t: ev.achoo, sync: 'av' }, // the wallet opens: moths fly out, KOSONG!
    rainbow: { t: ev.rainbow, sync: 'av' }, // the receipt note: Date 2? + hearts burst
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.5), t1: T(2), who: 'adam', text: 'Dia datang... dia datang!' },
    { t0: T(3, 0.2), t1: T(4), who: 'adam', text: 'Hari ni saya belanja!' },
    { t0: T(6, 0.3), t1: T(6, 3.4), who: 'aisyah', text: 'Hahaha! Takpe, saya belanja.' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1), text: 'First date. Mamak. 9 PM.', size: 56, rot: -0.03 },
    { t: T(2, 1), end: T(3), text: 'dup-dup... dup-dup...', size: 58, rot: 0.03 },
    { t: T(4, 1), end: T(5, 1.5), text: 'The bill: RM 12.50', size: 58, rot: -0.03 },
    { t: T(7, 0.5), end: T(8), text: 'On the receipt: "Date 2?"', size: 56, rot: -0.02 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, steps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// PAYUNG BOY PART 9: HARI JADI AISYAH (9:16, ~26s). Adam plans a birthday surprise at the running park.
// He ties on more and more balloons (pop, pop, pop). Aisyah arrives, his heart thumps, 'Selamat hari ja...' and the
// balloons lift him off the ground: ALAMAK! Aisyah hooks his ankle with the red umbrella: DAPAT! and reels him in.
// The balloons float away, he gives her the cake: SELAMAT HARI JADI! 'Surprise paling tinggi!' Made-up characters.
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
    adds: [T(1), T(1, 1), T(1, 2)], arrive: T(1, 3), heart1: T(2), heart2: T(2, 2), lift: T(3), hook: T(5), land: T(6), give: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], balloons: [T(1), T(2)], heart: [T(2), T(3)], float: [T(3), T(5)], hook: [T(5), T(6)], land: [T(6), T(7)], give: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Gm'], [3, 0, 4, 'C7'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Am'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'F'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 2], ['A5', 4, 3]],
    b: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['G5', 0, 2], ['A5', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.c, 8), { t: T(9), dur: 2.4, midi: m('F5') }];

  const markers = {
    heart: { t: ev.heart1, sync: 'av' }, // a heart pops over Adam when he sees her
    lift: { t: ev.lift, sync: 'av' }, // the balloons carry him off: ALAMAK!
    hook: { t: ev.hook, sync: 'av' }, // the umbrella handle catches his ankle: DAPAT!
    give: { t: ev.give, sync: 'av' }, // the cake and the confetti
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.2), t1: T(1, 3.2), who: 'adam', text: 'Tambah belon lagi...' },
    { t0: T(2, 0.4), t1: T(2, 1.9), who: 'aisyah', text: 'Adam? Apa ni?' },
    { t0: T(2, 2.2), t1: T(3), who: 'adam', text: 'Selamat hari ja...' },
    { t0: T(3, 1.6), t1: T(4, 0.8), who: 'adam', text: 'TOLONG!' },
    { t0: T(4, 1), t1: T(4, 3.6), who: 'aisyah', text: 'Jangan gerak! Payung!' },
    { t0: T(5, 1.6), t1: T(6), who: 'aisyah', text: 'Giliran payung saya!' },
    { t0: T(6, 0.5), t1: T(6, 3.4), who: 'adam', text: 'Fuh... selamat.' },
    { t0: T(7, 0.8), t1: T(8), who: 'aisyah', text: 'Surprise paling TINGGI!' },
  ];
  const captions = [
    { t: 0.5, end: T(1, 0) - 0.2, text: "Aisyah's birthday. Adam has a plan." },
    { t: T(1, 0.2), end: T(1, 3.6), text: 'More balloons...' },
    { t: T(3, 0.8), end: T(4, 0.8), text: 'Too many balloons!' },
    { t: T(4, 1), end: T(4, 3.7), text: '"Hold still! Umbrella!"' },
    { t: T(5, 1), end: T(6), text: '"My umbrella\'s turn!"' },
    { t: T(7, 0.8), end: T(8), text: '"The HIGHEST surprise ever!"' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// PAYUNG BOY PART 20: OYEN DATANG RUMAH (9:16, ~26s). A rainy evening on Adam & Aisyah's porch. Oyen, the neighbour's orange cat, sits
// soaked at their gate. 'Saya tak suka kucing,' says Adam. 'Ye ke?' He grabs the red umbrella, runs out and opens it over the cat: PAYUNG!
// The overflowing gutter drips... plik, plik... BYURR! a gush lands on Adam. Oyen stays dry. Five minutes later: Adam on the porch with a
// towel on his head and Oyen in his arms. 'Kata tak suka kucing...' The cat nuzzles him: PURRR! 'Dia... jiran kita.' 'Rumah kita makin
// penuh.' Made-up characters; wholesome, modest, no kissing.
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
  const DURATION = T(9) + 2.4;

  const ev = {
    oyen: T(1), lari: T(3), payung: T(3, 2), plik: T(4), byur: T(4, 2), masuk: T(6), sweet: T(7), end: T(9),
  };
  const meows = [T(1), T(1, 2), T(2, 1)]; // a soaked little meow
  const pliks = [T(4), T(4, 1)]; // gutter drips on his head before the gush
  const heartbeats = [T(7, 1), T(7, 2), T(7, 3), T(8)];
  const S = { intro: [0, T(1)], oyen: [T(1), T(2)], tak: [T(2), T(3)], payung: [T(3), T(4)], byur: [T(4), T(5)], basah: [T(5), T(6)], towel: [T(6), T(7)], sweet: [T(7), T(9)], outro: [T(9), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'Dm'], [1, 0, 4, 'Bb'], [2, 0, 4, 'Gm'], [3, 0, 4, 'C7'], [4, 0, 4, 'Am'], [5, 0, 4, 'Dm'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A5', 0, 2], ['F5', 2, 1], ['D5', 3, 1], ['E5', 4, 4]],
    b: [['F5', 0, 2], ['D5', 2, 1], ['Bb4', 3, 1], ['C5', 4, 4]],
    c: [['A5', 0, 2], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];

  const markers = {
    payung: { t: ev.payung, sync: 'av' }, // the umbrella snaps open over the cat
    byur: { t: ev.byur, sync: 'av' }, // the gutter gush lands on Adam
    sweet: { t: ev.sweet, sync: 'av' }, // the cat nuzzles him
    end: { t: ev.end, sync: 'av' }, // the end card snaps in
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.4), who: 'adam', text: 'Saya tak suka kucing.' },
    { t0: T(2, 0.2), t1: T(2, 1.7), who: 'aisyah', text: 'Ye ke?' },
    { t0: T(2, 2.0), t1: T(3, -0.2), who: 'adam', text: '...Kesian pulak.' },
    { t0: T(3, 3.0), t1: T(4, 1.4), who: 'aisyah', text: 'Payung Boy datang!' },
    { t0: T(5, 0.3), t1: T(5, 1.9), who: 'adam', text: '...Basah.' },
    { t0: T(5, 2.1), t1: T(6, -0.2), who: 'aisyah', text: 'Hahaha! Hero kucing!' },
    { t0: T(6, 0.3), t1: T(6, 3.6), who: 'aisyah', text: 'Kata tak suka kucing...' },
    { t0: T(7, 0.8), t1: T(7, 3.7), who: 'adam', text: 'Dia... jiran kita.' },
    { t0: T(8, 0.2), t1: T(9, -0.2), who: 'aisyah', text: 'Rumah kita makin penuh.' },
  ];
  const captions = [
    { t: 0.6, end: T(1, -0.2), text: 'A rainy evening at home.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: 'Oyen from next door. Soaked.' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Adam is "not a cat person".' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'The umbrella goes to... the cat.' },
    { t: T(4, 0.3), end: T(5, -0.2), text: 'The gutter had other plans.' },
    { t: T(5, 0.3), end: T(6, -0.2), text: 'Oyen: dry. Adam: not.' },
    { t: T(6, 0.3), end: T(7, -0.2), text: 'Five minutes later.' },
    { t: T(7, 0.3), end: T(8, -0.2), text: 'Not a cat person. Sure.' },
    { t: T(8, 0.3), end: T(9), text: 'A full little home.' },
  ];
  const stamps = [
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.2 },
    { t: ev.byur, text: 'BYURR!', size: 170, color: '#9CC8F0', d: 1.3 },
    { t: ev.sweet, text: 'PURRR!', size: 160, color: '#F2A65A', d: 1.3 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, meows, pliks, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

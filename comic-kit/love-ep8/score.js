// PAYUNG BOY PART 8: MAIN DAM DENGAN AYAH (9:16, ~26s). Adam meets Aisyah's father.
// Ayah, stern, in his white kopiah, sets up a game of dam (checkers) on the low table: 'Kamu pandai main dam?'
// Heartbeats. Ayah jumps three of Adam's pieces in a row (tik tik tik). 'Giliran kamu.' Adam reaches, his knee
// bumps the table: ALAMAK! The board flips, pieces rain down, one lands on Ayah's kopiah. Silence... then Ayah
// bursts out laughing: HAHAHA! 'Macam Ayah dulu jumpa atuk!' Thumbs up: DITERIMA! All characters are made up.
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
    ask: T(1), heart1: T(2), heart2: T(2, 2), jumps: [T(3), T(3, 1), T(3, 2)], turn: T(4), reach: T(4, 3),
    hit: T(5), laugh: T(6), give: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], ask: [T(1), T(2)], heart: [T(2), T(3)], game: [T(3), T(5)], hit: [T(5), T(6)], laugh: [T(6), T(7)], give: [T(7), T(8)], outro: [T(8), DURATION] };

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
    heart: { t: ev.heart1, sync: 'av' }, // nervous thump + a heart pops over Adam
    hit: { t: ev.hit, sync: 'av' }, // his knee bumps the table: ALAMAK! the board flips
    laugh: { t: ev.laugh, sync: 'av' }, // Ayah bursts out laughing: HAHAHA!
    give: { t: ev.give, sync: 'av' }, // thumbs up: DITERIMA! hearts burst
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.6), who: 'ayah', text: 'Kamu pandai main dam?' },
    { t0: T(2, 0.5), t1: T(3), who: 'adam', text: 'S-sikit-sikit, pakcik...' },
    { t0: T(4, 0.2), t1: T(4, 2.8), who: 'ayah', text: 'Giliran kamu.' },
    { t0: T(5, 1.4), t1: T(6), who: 'aisyah', text: 'Alamak...' },
    { t0: T(6, 0.8), t1: T(7), who: 'ayah', text: 'Macam Ayah dulu jumpa atuk!' },
    { t0: T(7, 0.4), t1: T(7, 3.6), who: 'ayah', text: 'Esok datang, main lagi!' },
  ];
  const captions = [
    { t: T(1, 0), end: T(2), text: 'Ruang tamu. Ayah Aisyah.', size: 56, rot: -0.03 },
    { t: T(3, 0), end: T(4), text: '10 minit kemudian...', size: 56, rot: 0.03 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

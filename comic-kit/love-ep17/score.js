// PAYUNG BOY PART 17: MAJLIS BERSANDING (9:16, ~26s). Adam & Aisyah sit on the pelamin; Adam whispers to himself 'Duduk diam...
// senyum...'. A little flower girl sprinkles petals (renjis, renjis). Then cheerful Atuk arrives with a whole bowl of rose water: 'Biar
// Atuk renjis!' His walking stick slips and the WHOLE bowl splashes over Adam: BASAH! Aisyah opens the red umbrella that leaned on her
// chair all along: PAYUNG! 'Tetamu seterusnya... sila!' Atuk tries again ('Sikit je kali ni!') and it all runs off the umbrella:
// SELAMAT! The photographer's flash freezes the best wedding photo ever: KLIK! Made-up characters. No kissing; modest, wholesome.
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
    nervous: T(1), girl: T(1, 2), atuk: T(3), fling: T(4, -0.3), splash: T(4), payung: T(5), again: T(6, 2), klik: T(7), end: T(8),
  };
  const sprinkles = [T(2), T(2, 1), T(2, 2)]; // the flower girl's petals land on these beats
  const heartbeats = [T(1), T(1, 1), T(1, 2), T(1, 3)];
  const S = { intro: [0, T(1)], nervous: [T(1), T(2)], girl: [T(2), T(3)], atuk: [T(3), T(4)], splash: [T(4), T(5)], payung: [T(5), T(6)], again: [T(6), T(7)], klik: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Gm'], [5, 0, 4, 'F'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'F'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A5', 0, 2], ['G5', 2, 1], ['F5', 3, 1], ['C5', 4, 3]],
    b: [['Bb5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12), ...placeBar(clock, HOOK.e, 3, 12)];
  const melody = [...placeBar(clock, HOOK.c, 5), ...placeBar(clock, HOOK.d, 6), ...placeBar(clock, HOOK.a, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];

  const markers = {
    splash: { t: ev.splash, sync: 'av' }, // the whole bowl lands on Adam
    payung: { t: ev.payung, sync: 'av' }, // Aisyah's umbrella pops open over both
    klik: { t: ev.klik, sync: 'av' }, // the photographer's flash
    end: { t: ev.end, sync: 'av' }, // the end card snaps in
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.4), who: 'adam', text: 'Duduk diam... senyum...' },
    { t0: T(2, 2.6), t1: T(3, -0.1), who: 'aisyah', text: 'Comelnya!' },
    { t0: T(3, 0.6), t1: T(4, -0.5), who: 'atuk', text: 'Biar Atuk renjis!' },
    { t0: T(4, 1), t1: T(5, -0.3), who: 'adam', text: 'Atuk... basah...' },
    { t0: T(5, 0.8), t1: T(6, -0.2), who: 'aisyah', text: 'Tetamu seterusnya... sila!' },
    { t0: T(6, 0.1), t1: T(6, 1.8), who: 'atuk', text: 'Sikit je kali ni!' },
    { t0: T(7, 0.6), t1: T(7, 2.1), who: 'adam', text: 'Bawah payung lagi?' },
    { t0: T(7, 2.2), t1: T(8), who: 'aisyah', text: 'Selamanya, Payung Boy.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'The bersanding. All eyes on them.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"Sit still... smile..."' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Renjis: a sprinkle of blessings.' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'Atuk brought the whole bowl.' },
    { t: T(4, 0.3), end: T(5, -0.2), text: 'A LOT of blessings.' },
    { t: T(5, 0.3), end: T(6, -0.2), text: 'Payung to the rescue. Again.' },
    { t: T(6, 0.3), end: T(7, -0.2), text: 'Round 2: they came prepared.' },
    { t: T(7, 0.3), end: T(8), text: 'The best wedding photo ever.' },
  ];
  const stamps = [
    { t: ev.splash, text: 'BASAH!', size: 170, color: '#9CC8F0', d: 1.3 },
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.5 },
    { t: ev.again, text: 'SELAMAT!', size: 140, color: '#7FD08A', d: 1.2 },
    { t: ev.klik, text: 'KLIK!', size: 190, color: '#F2C14E', d: 1.2 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, sprinkles, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// PAYUNG BOY PART 15: BAJU NIKAH (9:16, ~26s). Adam's wedding-clothes fitting at a little tailor's shop. The tailor Mak Cik measures
// him: 'Tarik nafas...' He puffs up proudly. Aisyah steps out from the fitting curtain in her baju kurung (heartbeats) and he holds his
// breath even harder... 'CANTIK!!' he gasps: PUP! his button shoots off, flies across the shop and lands in the tailor's teacup: PLUP!
// 'Hmm... besarkan sikit.' Aisyah comes over with needle and thread: 'Biar saya jahit.' JAHIT! a little red button, a heart. Then the
// tailor reveals the wedding theme: red cloth with tiny white umbrellas for both of them: SEDONDON! Made-up characters. No kissing;
// modest, wholesome.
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
    show: T(1), touch: T(2), pop: T(3), plink: T(4), step: T(4, 2), jahit: T(5), sedondon: T(6), warm: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], show: [T(1), T(2)], touch: [T(2), T(3)], pop: [T(3), T(4)], plink: [T(4), T(5)], jahit: [T(5), T(6)], sedondon: [T(6), T(7)], warm: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Am'], [5, 0, 4, 'Gm'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A5', 0, 1], ['G5', 1, 1], ['F5', 2, 2], ['C5', 4, 1], ['F5', 5, 3]],
    b: [['D5', 0, 1], ['F5', 1, 1], ['A5', 2, 2], ['G5', 4, 4]],
    c: [['C6', 0, 2], ['A5', 2, 1], ['F5', 3, 1], ['G5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['E5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3)];

  const markers = {
    pop: { t: ev.pop, sync: 'av' }, // the button shoots off: PUP!
    plink: { t: ev.plink, sync: 'av' }, // into the teacup: PLUP!
    jahit: { t: ev.jahit, sync: 'av' }, // a new red button sewn on
    sedondon: { t: ev.sedondon, sync: 'av' }, // matching umbrella cloth for both
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.3), who: 'tailor', text: 'Tarik nafas...' },
    { t0: T(2, 0.8), t1: T(3, -0.2), who: 'aisyah', text: 'Cantik tak?' },
    { t0: T(3, 0.5), t1: T(4, -0.3), who: 'adam', text: 'CANTIK!!' },
    { t0: T(4, 0.8), t1: T(5, -0.3), who: 'tailor', text: 'Hmm... besarkan sikit.' },
    { t0: T(5, 0.8), t1: T(6, -0.3), who: 'aisyah', text: 'Biar saya jahit.' },
    { t0: T(6, 2.2), t1: T(7, -0.2), who: 'tailor', text: 'Tema kahwin: PAYUNG!' },
    { t0: T(7, 0.4), t1: T(8), who: 'adam', text: 'Sedondon... selamanya.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'Fitting the wedding clothes.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"Breathe in..."' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'She steps out. He holds his breath...' },
    { t: T(3, 0.5), end: T(4, -0.2), text: '"Beautiful!!" ...and the button flies.' },
    { t: T(4, 0.8), end: T(5, -0.2), text: '"Hmm... let it out a little."' },
    { t: T(5, 0.8), end: T(6, -0.2), text: '"Let me sew it."' },
    { t: T(6, 2.2), end: T(7, -0.2), text: '"Wedding theme: UMBRELLAS!"' },
    { t: T(7, 0.4), end: T(8), text: '"Matching... forever."' },
  ];
  const stamps = [
    { t: ev.pop, text: 'PUP!', size: 170, color: '#F2C14E', d: 1.1 },
    { t: ev.plink, text: 'PLUP!', size: 160, color: '#9CC8F0', d: 1.2 },
    { t: ev.jahit, text: 'JAHIT!', size: 160, color: '#F29AB0', d: 1.2 },
    { t: ev.sedondon, text: 'SEDONDON!', size: 120, color: '#E0476A', d: 1.5 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

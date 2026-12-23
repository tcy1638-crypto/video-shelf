// PAYUNG BOY PART 14: BARANG HANTARAN (9:16, ~26s). Adam and Aisyah wrap the hantaran gift trays together. Aisyah's tray is neat; her
// gift is a closed red umbrella with a bow (it sits on her tray from the first frame). Adam: 'Senang je! Tengok saya.' Their hands touch
// over the ribbon roll (heartbeats). To impress her he yanks the ribbon: ZRRRT! he spins... and wraps himself up like a present: BALUT!
// 'Tolong...!' Laughing, she ties a big bow on his head: REBEN! 'Hantaran paling istimewa!' Then she opens her gift over them both:
// PAYUNG! 'Hantaran wajib: payung!' Made-up characters. No kissing; modest, wholesome.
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
    show: T(1), touch: T(2), pull: T(3), balut: T(4), step: T(4, 2), bow: T(5), payung: T(6), warm: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], show: [T(1), T(2)], touch: [T(2), T(3)], pull: [T(3), T(4)], balut: [T(4), T(5)], bow: [T(5), T(6)], payung: [T(6), T(7)], warm: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Am'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Gm'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 1], ['F5', 1, 1], ['A5', 2, 2], ['G5', 4, 1], ['F5', 5, 3]],
    b: [['A5', 0, 1], ['C6', 1, 1], ['A5', 2, 2], ['G5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.b, 1, 12), ...placeBar(clock, HOOK.a, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3)];

  const markers = {
    pull: { t: ev.pull, sync: 'av' }, // he yanks the ribbon: ZRRRT!
    balut: { t: ev.balut, sync: 'av' }, // all wrapped up
    bow: { t: ev.bow, sync: 'av' }, // a big bow on his head
    payung: { t: ev.payung, sync: 'av' }, // her gift pops open over them both
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.3), who: 'adam', text: 'Senang je! Tengok saya.' },
    { t0: T(2, 0.6), t1: T(3, -0.3), who: 'aisyah', text: 'Pelan-pelan...' },
    { t0: T(4, 1), t1: T(5, -0.3), who: 'adam', text: 'Tolong...!' },
    { t0: T(5, 1), t1: T(6, -0.3), who: 'aisyah', text: 'Hantaran paling istimewa!' },
    { t0: T(6, 2.4), t1: T(7, -0.2), who: 'aisyah', text: 'Hantaran wajib: payung!' },
    { t0: T(7, 0.4), t1: T(8), who: 'adam', text: 'Payung kita... selamanya.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'Wrapping the wedding gift trays.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"Easy! Watch me."' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Their hands touch over the ribbon...' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'He pulls the ribbon. Fast.' },
    { t: T(4, 1), end: T(5, -0.2), text: 'He wrapped himself.' },
    { t: T(5, 1), end: T(6, -0.2), text: '"The most special gift!"' },
    { t: T(6, 2.4), end: T(7, -0.2), text: '"A must-have gift: an umbrella!"' },
    { t: T(7, 0.4), end: T(8), text: '"Our umbrella... forever."' },
  ];
  const stamps = [
    { t: ev.pull, text: 'ZRRRT!', size: 150, color: '#F29AB0', d: 1.2 },
    { t: ev.balut, text: 'BALUT!', size: 170, color: '#E8718D', d: 1.3 },
    { t: ev.bow, text: 'REBEN!', size: 160, color: '#F2C14E', d: 1.2 },
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.5 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

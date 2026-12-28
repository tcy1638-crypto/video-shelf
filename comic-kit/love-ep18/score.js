// PAYUNG BOY PART 18: RUMAH PERTAMA (9:16, ~26s). Adam & Aisyah's first home: an empty living room, a pile of boxes. 'Rumah kita...'
// heartbeats. Adam sets his boxes down. Thunder: the first rain. 'Nasib dalam rumah!' ...plik... plik... then the ceiling gives way and a
// gush of water lands on Adam: BOCOR! Aisyah opens the red umbrella INDOORS over both: PAYUNG! 'Payung dalam rumah pun jadi!' Adam
// slides a pail under the drip off the umbrella's rim: TING! the drips play the tune on the beats. The rain stops, the sun comes out,
// a rainbow in their window: PELANGI! 'Rumah bocor... sorry.' 'Ada awak, cukup.' Made-up characters; wholesome, modest, no kissing.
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
    nervous: T(1), boxes: T(2), thunder: T(3), bocor: T(4), payung: T(5), baldi: T(6, 2), pelangi: T(7), end: T(8),
  };
  const heartbeats = [T(1), T(1, 1), T(1, 2), T(1, 3)];
  const plik = [T(3, 2), T(3, 3)]; // two little drips land on his head before the gush
  const tings = []; // drips off the umbrella rim into the pail, on the beats
  for (let k = 1; k <= 3; k++) tings.push(ev.baldi + k * BEAT * 0.5);
  const S = { intro: [0, T(1)], nervous: [T(1), T(2)], boxes: [T(2), T(3)], rain: [T(3), T(4)], bocor: [T(4), T(5)], payung: [T(5), T(6)], baldi: [T(6), T(7)], pelangi: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Am'], [2, 0, 4, 'Bb'], [3, 0, 4, 'Gm'], [4, 0, 4, 'C7'], [5, 0, 4, 'F'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'F'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 1], ['G5', 3, 1], ['A5', 4, 3]],
    b: [['Bb5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
    c: [['A5', 0, 2], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 5), ...placeBar(clock, HOOK.d, 6), ...placeBar(clock, HOOK.a, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const tingNotes = ['C6', 'A5', 'F5'];

  const markers = {
    bocor: { t: ev.bocor, sync: 'av' }, // the gush lands on Adam
    payung: { t: ev.payung, sync: 'av' }, // the umbrella pops open indoors
    pelangi: { t: ev.pelangi, sync: 'av' }, // the sun + rainbow flash
    end: { t: ev.end, sync: 'av' }, // the end card snaps in
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.4), who: 'aisyah', text: 'Rumah kita...' },
    { t0: T(2, 0.4), t1: T(2, 3.6), who: 'adam', text: 'Rumah KITA!' },
    { t0: T(3, 0.4), t1: T(3, 1.9), who: 'adam', text: 'Nasib dalam rumah!' },
    { t0: T(4, 1), t1: T(5, -0.3), who: 'adam', text: 'Bocor... rumah kita...' },
    { t0: T(5, 0.8), t1: T(6, 0.2), who: 'aisyah', text: 'Payung dalam rumah pun jadi!' },
    { t0: T(6, 0.5), t1: T(6, 2.3), who: 'adam', text: 'Kejap! Saya ada idea!' },
    { t0: T(7, 0.6), t1: T(7, 2.1), who: 'adam', text: 'Rumah bocor... sorry.' },
    { t0: T(7, 2.2), t1: T(8), who: 'aisyah', text: 'Ada awak, cukup.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'Their first home. Finally.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: 'Holding the key together.' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Unpacking: day one.' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'Then the first rain came.' },
    { t: T(4, 0.3), end: T(5, -0.2), text: 'Surprise: the roof leaks.' },
    { t: T(5, 0.3), end: T(6, -0.2), text: 'Payung. Indoors. Of course.' },
    { t: T(6, 0.3), end: T(7, -0.2), text: 'Problem solved. Sort of.' },
    { t: T(7, 0.3), end: T(8), text: 'Their first home. First rainbow.' },
  ];
  const stamps = [
    { t: ev.bocor, text: 'BOCOR!', size: 170, color: '#9CC8F0', d: 1.3 },
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.5 },
    { t: ev.baldi, text: 'TING!', size: 170, color: '#7FD08A', d: 1.1 },
    { t: ev.pelangi, text: 'PELANGI!', size: 140, color: '#F2C14E', d: 1.3 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, plik, tings, tingNotes, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

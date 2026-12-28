// PAYUNG BOY PART 19: JIRAN BARU (9:16, ~26s). Adam & Aisyah carry a tray of home-made karipap to the new neighbour's gate. 'Harap jiran
// baik...' heartbeats. Ding-dong. An orange cat on the gate pillar has its eyes on the karipap... it leaps onto the tray: SAMBAR! The
// karipaps fly; Aisyah flips her red umbrella open upside down and catches every one: TANGKAP! The cat ends up sitting on Adam's head
// with the last karipap. The gate slides open: the neighbour is the cheerful Atuk from the fun run (Part 10): 'Eh! Budak maraton!'
// (ATUK?!). 'Masuk! Minum teh dulu!' The cat curls up in Adam's arms: JIRAN BAIK! Made-up characters; wholesome, modest, no kissing.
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
    nervous: T(1), loceng: T(2), eyes: T(3), lompat: T(4), buka: T(4, 1), tangkap: T(4, 2), head: T(4, 1), atuk: T(6), sweet: T(7), end: T(8),
  };
  const heartbeats = [T(1), T(1, 1), T(1, 2), T(1, 3)];
  const swish = [T(3), T(3, 1), T(3, 2), T(3, 3)]; // the cat's tail swishes, eyes on the karipap
  // 5 karipaps launched from the tray ON the leap, landing in the upside-down umbrella ON tangkap
  const karipaps = [0, 1, 2, 3, 4].map((i) => ({ i, dx: (i - 2) * 34, h: 280 + (i % 3) * 70 }));
  const S = { intro: [0, T(1)], nervous: [T(1), T(2)], loceng: [T(2), T(3)], eyes: [T(3), T(4)], sambar: [T(4), T(5)], head: [T(5), T(6)], atuk: [T(6), T(7)], sweet: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Gm'], [5, 0, 4, 'C7'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 1], ['A5', 3, 1], ['G5', 4, 3]],
    b: [['Bb5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
    c: [['A5', 0, 2], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];

  const markers = {
    lompat: { t: ev.lompat, sync: 'av' }, // the cat lands on the tray
    tangkap: { t: ev.tangkap, sync: 'av' }, // the karipaps land in the upside-down umbrella
    atuk: { t: ev.atuk, sync: 'av' }, // the gate slides open on Atuk
    end: { t: ev.end, sync: 'av' }, // the end card snaps in
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.4), who: 'aisyah', text: 'Harap jiran baik...' },
    { t0: T(2, 0.4), t1: T(2, 3.5), who: 'adam', text: 'Assalamualaikum!' },
    { t0: T(3, 0.3), t1: T(3, 3.3), who: 'aisyah', text: 'Kucing tu... tengok karipap...' },
    { t0: T(4, 2.6), t1: T(5, 1.8), who: 'aisyah', text: 'Payung selamatkan lagi!' },
    { t0: T(5, 2), t1: T(6, -0.2), who: 'adam', text: 'Ada kucing atas kepala saya...' },
    { t0: T(6, 0.5), t1: T(6, 3.5), who: 'atuk', text: 'Eh! Budak maraton!' },
    { t0: T(7, 0.2), t1: T(7, 1.9), who: 'atuk', text: 'Masuk! Minum teh dulu!' },
    { t0: T(7, 2.1), t1: T(8), who: 'aisyah', text: 'Jiran baru... macam keluarga.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'New house. New neighbours.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: 'Home-made karipap to say hello.' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Ding-dong...' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'Someone else smelled the karipap.' },
    { t: T(4, 0.3), end: T(5, -0.2), text: 'Karipap in the air!' },
    { t: T(5, 0.3), end: T(6, -0.2), text: 'Every karipap saved. Almost.' },
    { t: T(6, 0.3), end: T(7, -0.2), text: 'The neighbour: a familiar face.' },
    { t: T(7, 0.3), end: T(8), text: 'New home. Good neighbours.' },
  ];
  const stamps = [
    { t: ev.lompat, text: 'SAMBAR!', size: 160, color: '#F2A65A', d: 1.1 },
    { t: ev.tangkap, text: 'TANGKAP!', size: 140, color: '#E0476A', d: 1.4 },
    { t: ev.atuk, text: 'ATUK?!', size: 170, color: '#9CC8F0', d: 1.3 },
    { t: ev.sweet, text: 'JIRAN BAIK!', size: 120, color: '#F2C14E', d: 1.4 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, swish, karipaps, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

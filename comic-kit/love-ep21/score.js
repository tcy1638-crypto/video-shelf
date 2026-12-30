// PAYUNG BOY PART 21: ATUK CARI OYEN (9:16, ~26s). A sunny morning. Adam stands on the porch with Oyen in his arms, Aisyah beside
// him. At the gate Atuk next door calls 'Oyen! Oyen!' Oyen is his cat. Adam carries her to the gate and hands her over the bars to Atuk.
// LOMPAT! Oyen leaps straight back onto Adam's head. HAHAHA! 'Dia dah pilih!' Atuk hands over Oyen's bowl: 'Jaga Oyen elok-elok.' Aisyah
// joins them, Oyen purrs: KELUARGA! 'Keluarga kita... makin besar.' Made-up characters; wholesome, modest, no kissing.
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
    atuk: T(1), lari: T(3), give: T(3, 2), lompat: T(4, 2), haha: T(5, 2), bowl: T(6), sweet: T(7), end: T(9),
  };
  const calls = [T(1, 0.3), T(1, 1.3)]; // 'Oyen! Oyen!'
  const meows = [T(4, 1), T(5)];
  const heartbeats = [T(7, 1), T(7, 2), T(7, 3), T(8)];
  const S = { intro: [0, T(1)], atuk: [T(1), T(2)], kena: [T(2), T(3)], give: [T(3), T(4)], lompat: [T(4), T(5)], haha: [T(5), T(6)], bowl: [T(6), T(7)], sweet: [T(7), T(9)], outro: [T(9), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Am'], [5, 0, 4, 'Dm'],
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
    give: { t: ev.give, sync: 'av' }, // Oyen goes over the gate into Atuk's arms
    lompat: { t: ev.lompat, sync: 'av' }, // Oyen lands back on Adam's head
    sweet: { t: ev.sweet, sync: 'av' }, // the family moment
    end: { t: ev.end, sync: 'av' }, // the end card snaps in
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(1, 3.5), who: 'atuk', text: 'Oyen! Oyen! Mana kamu?' },
    { t0: T(2, 0.2), t1: T(2, 1.8), who: 'adam', text: 'Alamak... Atuk cari.' },
    { t0: T(2, 2.0), t1: T(3, -0.2), who: 'aisyah', text: 'Kena pulangkan, sayang.' },
    { t0: T(3, 2.4), t1: T(4, 1.6), who: 'atuk', text: 'Terima kasih, nak!' },
    { t0: T(4, 3.0), t1: T(5, 1.7), who: 'adam', text: 'Eh?! Oyen...?' },
    { t0: T(5, 2.4), t1: T(6, -0.2), who: 'atuk', text: 'Dia dah pilih kamu!' },
    { t0: T(6, 0.4), t1: T(6, 3.6), who: 'atuk', text: 'Jaga Oyen elok-elok, ya.' },
    { t0: T(7, 0.8), t1: T(7, 3.7), who: 'adam', text: 'Janji, Atuk!' },
    { t0: T(8, 0.2), t1: T(9, -0.2), who: 'aisyah', text: 'Keluarga kita makin besar.' },
  ];
  const captions = [
    { t: 0.6, end: T(1, -0.2), text: 'A quiet morning with Oyen.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: 'Then Atuk from next door...' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Oyen is his cat, after all.' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'Time to give her back.' },
    { t: T(4, 0.3), end: T(5, -0.2), text: 'Oyen had other plans.' },
    { t: T(5, 0.3), end: T(6, -0.2), text: 'Cats choose their people.' },
    { t: T(6, 0.3), end: T(7, -0.2), text: "Oyen's bowl moves next door." },
    { t: T(7, 0.3), end: T(8, -0.2), text: 'One cat, two homes.' },
    { t: T(8, 0.3), end: T(9), text: 'A bigger little family.' },
  ];
  const stamps = [
    { t: ev.lompat, text: 'LOMPAT!', size: 160, color: '#E0476A', d: 1.2 },
    { t: ev.haha, text: 'HAHAHA!', size: 150, color: '#F2C14E', d: 1.2 },
    { t: ev.sweet, text: 'KELUARGA!', size: 130, color: '#F2A65A', d: 1.3 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, calls, meows, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

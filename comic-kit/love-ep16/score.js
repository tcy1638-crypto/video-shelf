// PAYUNG BOY PART 16: HARI NIKAH (9:16, ~26s). Wedding day. Adam waits at Aisyah's gate in his baju Melayu, practising: 'Jangan
// gagap...'. Thunder: HUJAN! 'Nasib bawa payung!' he opens his red umbrella... and a gust flips it inside out: TERBALIK! Soaked. The door
// opens: Ayah walks out with Aisyah's red umbrella: 'Aisyah suruh bagi!' PAYUNG! Ten minutes later, through the window, Adam and Ayah
// shake hands: SAH! The sun comes out with a rainbow; the newly-weds step out under one red umbrella. Made-up characters. No kissing;
// modest, wholesome; the ceremony itself is kept off-screen and respectful.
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
    wait: T(1), nervous: T(2), hujan: T(3), buka: T(3, 1.5), terbalik: T(4), walk: T(4, 2), payung: T(5), later: T(6), sah: T(6, 2), keluar: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], wait: [T(1), T(2)], nervous: [T(2), T(3)], hujan: [T(3), T(4)], terbalik: [T(4), T(5)], payung: [T(5), T(6)], sah: [T(6), T(7)], keluar: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Dm'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C'], [4, 0, 4, 'Gm'], [5, 0, 4, 'Dm'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['A5', 0, 2], ['G5', 2, 1], ['F5', 3, 1], ['C5', 4, 3]],
    b: [['Bb5', 0, 2], ['A5', 2, 1], ['G5', 3, 1], ['F5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
    e: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.e, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3)];

  const markers = {
    hujan: { t: ev.hujan, sync: 'av' }, // thunder, the rain starts
    terbalik: { t: ev.terbalik, sync: 'av' }, // the gust flips his umbrella inside out
    payung: { t: ev.payung, sync: 'av' }, // Ayah's (Aisyah's) umbrella pops open over him
    sah: { t: ev.sah, sync: 'av' }, // SAH!
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, 1.4), who: 'adam', text: 'Jangan gagap... jangan gagap...' },
    { t0: T(3, 1.9), t1: T(4, -0.2), who: 'adam', text: 'Nasib bawa payung!' },
    { t0: T(4, 0.9), t1: T(4, 2.6), who: 'adam', text: 'Alamak... basah!' },
    { t0: T(5, 0.6), t1: T(6, -0.6), who: 'ayah', text: 'Aisyah suruh bagi payung ni!' },
    { t0: T(7, 0.4), t1: T(7, 2.4), who: 'aisyah', text: 'Payung Boy... suami saya.' },
    { t0: T(7, 2.5), t1: T(8), who: 'adam', text: 'Hujan atau panas, saya payungkan.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'The wedding day. The akad nikah.' },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"Don\'t stutter... don\'t stutter..."' },
    { t: T(2, 0.3), end: T(3, -0.2), text: 'Minutes to go. Heart racing.' },
    { t: T(3, 0.3), end: T(4, -0.2), text: 'Rain! Good thing he brought...' },
    { t: T(4, 0.3), end: T(5, -0.2), text: '...an umbrella. Inside out.' },
    { t: T(5, 0.3), end: T(6, -0.2), text: '"Aisyah told me to bring you this!"' },
    { t: T(6, 0.1), end: T(7, -0.2), text: 'Ten minutes later...' },
    { t: T(7, 0.3), end: T(8), text: 'Rain or shine, under one umbrella.' },
  ];
  const stamps = [
    { t: ev.hujan, text: 'HUJAN!', size: 160, color: '#9CC8F0', d: 1.2 },
    { t: ev.terbalik, text: 'TERBALIK!', size: 128, color: '#F2C14E', d: 1.3 },
    { t: ev.payung, text: 'PAYUNG!', size: 150, color: '#E0476A', d: 1.5 },
    { t: ev.sah, text: 'SAH!', size: 200, color: '#7FD08A', d: 1.2 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

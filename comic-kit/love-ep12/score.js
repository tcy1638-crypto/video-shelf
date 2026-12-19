// PAYUNG BOY PART 12: MAJLIS MERISIK (9:16, ~26s). Adam and his Mak visit Aisyah's family to ask, formally. Everyone sits on the
// carpet; Ayah is stern: 'Adam bawa apa?' Heartbeats. Adam stands up proudly with the kek lapis he baked himself... his legs have
// gone numb from sitting cross-legged: KEBAS! He wobbles, tips over, GEDEBUK! flat on the carpet, but the cake tray stays perfectly
// level in his raised hand. Silence... HAHAHA! the whole room laughs. 'Jatuh pun jaga kek. LULUS!' Aisyah (peeking from the doorway
// all along) steps out: RESTU! Made-up characters. No kissing; modest, wholesome.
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
    ask: T(1), stern: T(2), stand: T(3, 2), kebas: T(4), tip: T(4, 2), fall: T(5), laugh: T(6), restu: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], ask: [T(1), T(2)], stern: [T(2), T(3)], stand: [T(3), T(4)], kebas: [T(4), T(5)], fall: [T(5), T(6)], laugh: [T(6), T(7)], restu: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Bb'], [2, 0, 4, 'Dm'], [3, 0, 4, 'C7'], [4, 0, 4, 'Gm'], [5, 0, 4, 'C7'],
    [6, 0, 4, 'F'], [7, 0, 4, 'Bb'], [8, 0, 4, 'C'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 2], ['A5', 4, 3]],
    b: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['D6', 0, 2], ['C6', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 3, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.d, 7), ...placeBar(clock, HOOK.b, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3), T(3), T(3, 1)];

  const markers = {
    kebas: { t: ev.kebas, sync: 'av' }, // his legs go numb: KEBAS!
    fall: { t: ev.fall, sync: 'av' }, // GEDEBUK! flat on the carpet, cake still level
    laugh: { t: ev.laugh, sync: 'av' }, // the whole room bursts out laughing
    restu: { t: ev.restu, sync: 'av' }, // Aisyah steps out, Ayah's blessing
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.3), who: 'makadam', text: 'Kami datang nak merisik...' },
    { t0: T(2, 0.3), t1: T(3, -0.3), who: 'ayah', text: 'Hmm... Adam bawa apa?' },
    { t0: T(3, 0.3), t1: T(4, -0.4), who: 'adam', text: 'Kek lapis! Saya buat sendiri!' },
    { t0: T(4, 0.6), t1: T(5, -0.3), who: 'adam', text: 'Kaki... KEBAS...!' },
    { t0: T(5, 1), t1: T(6, -0.3), who: 'adam', text: 'Kek... selamat!' },
    { t0: T(6, 1), t1: T(7, -0.3), who: 'ayah', text: 'Jatuh pun jaga kek. LULUS!' },
    { t0: T(7, 1), t1: T(8), who: 'aisyah', text: 'Terima kasih, Payung Boy.' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: "Today: Adam's family comes to ask." },
    { t: T(1, 0.3), end: T(2, -0.2), text: '"We have come to ask for her hand..."' },
    { t: T(2, 0.3), end: T(3, -0.2), text: '"Hmm... and what did Adam bring?"' },
    { t: T(3, 0.3), end: T(4, -0.3), text: '"Layer cake! I baked it myself!"' },
    { t: T(4, 0.6), end: T(5, -0.2), text: 'Sat cross-legged way too long...' },
    { t: T(5, 1), end: T(6, -0.2), text: '"The cake... is safe!"' },
    { t: T(6, 1), end: T(7, -0.2), text: '"Fell, but saved the cake. PASSED!"' },
    { t: T(7, 1), end: T(8), text: '"Thank you, Umbrella Boy."' },
  ];
  const stamps = [
    { t: ev.kebas, text: 'KEBAS!', size: 160, color: '#F2D060', d: 1.4 },
    { t: ev.fall, text: 'GEDEBUK!', size: 140, color: '#F2A65A', d: 1.2 },
    { t: ev.laugh, text: 'HAHAHA!', size: 150, color: '#9CC8F0', d: 1.2 },
    { t: ev.restu, text: 'RESTU!', size: 160, color: '#F29AB0', d: 1.6 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

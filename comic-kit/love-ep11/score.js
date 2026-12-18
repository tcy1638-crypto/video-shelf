// PAYUNG BOY PART 11: SOALAN PENTING (9:16, ~26s). Sunset at the park, by the bench where it all started. Adam hides a little
// box behind his back. Aisyah arrives with her red umbrella. Heartbeats. 'Aisyah... sudi tak awak...' a falling leaf tickles his
// nose: ACHOO! (the sneeze that started Part 1). The box flies up. Aisyah flips her umbrella open upside down: TANGKAP! The box
// drops in. She opens it: a ring and a tiny note 'Sudi?'. 'Kena tanya Ayah dulu!' ... and Ayah pops up from behind the hedge:
// 'Ayah SETUJU!' Made-up characters. No kissing; modest, wholesome.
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
    arrive: T(1), ask: T(2), leaf: T(3), achoo: T(4), flip: T(4, 2), catch: T(5), open: T(6), ayah: T(7), end: T(8),
  };
  const S = { intro: [0, T(1)], arrive: [T(1), T(2)], ask: [T(2), T(3)], leaf: [T(3), T(4)], achoo: [T(4), T(5)], catch: [T(5), T(6)], open: [T(6), T(7)], ayah: [T(7), T(8)], outro: [T(8), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'Am'], [2, 0, 4, 'Bb'], [3, 0, 4, 'C7'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Bb'],
    [6, 0, 4, 'F'], [7, 0, 4, 'C'], [8, 0, 4, 'Bb'], [9, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 2], ['A5', 4, 3]],
    b: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['G5', 0, 2], ['A5', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.d, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.b, 7), ...placeBar(clock, HOOK.d, 8), { t: T(9), dur: 2.2, midi: m('F5') }];
  const heartbeats = [T(2), T(2, 1), T(2, 2), T(2, 3), T(3), T(3, 1)];

  const markers = {
    achoo: { t: ev.achoo, sync: 'av' }, // ACHOO! the box flies
    catch: { t: ev.catch, sync: 'av' }, // the box lands in the upside-down umbrella
    open: { t: ev.open, sync: 'av' }, // the lid pops: a ring
    ayah: { t: ev.ayah, sync: 'av' }, // Ayah pops up: SETUJU!
    end: ev.end,
  };

  const bubbles = [
    { t0: T(0, 1.2), t1: T(1, -0.2), who: 'adam', text: 'Tenang, Adam... tenang...' },
    { t0: T(1, 0.8), t1: T(2, -0.3), who: 'aisyah', text: 'Ada apa, Adam?' },
    { t0: T(2, 0.6), t1: T(3, -0.2), who: 'adam', text: 'Aisyah... saya nak tanya...' },
    { t0: T(3, 0.3), t1: T(4, -0.4), who: 'adam', text: 'Sudi tak awak...' },
    { t0: T(5, 1), t1: T(6, -0.3), who: 'aisyah', text: 'Payung selamatkan lagi!' },
    { t0: T(6, 1.4), t1: T(7, -0.3), who: 'aisyah', text: 'Kena tanya Ayah dulu!' },
    { t0: T(7, 1), t1: T(8), who: 'ayah', text: 'Ayah SETUJU!' },
  ];
  const captions = [
    { t: 0.4, end: T(1, -0.2), text: 'Adam has an important question.' },
    { t: T(1, 0.8), end: T(2, -0.2), text: '"What is it, Adam?"' },
    { t: T(2, 0.6), end: T(3, -0.2), text: '"Aisyah... I want to ask..."' },
    { t: T(3, 0.3), end: T(4, -0.3), text: '"Would you..."' },
    { t: T(4, 0.6), end: T(5, -0.2), text: 'The famous sneeze. Again.' },
    { t: T(5, 1), end: T(6, -0.2), text: '"The umbrella saves the day!"' },
    { t: T(6, 1.4), end: T(7, -0.2), text: '"You have to ask my dad first!"' },
    { t: T(7, 1), end: T(8), text: '"Dad says YES!"' },
  ];
  const stamps = [
    { t: ev.achoo, text: 'ACHOO!', size: 160, color: '#F2A65A', d: 1.4 },
    { t: ev.catch, text: 'TANGKAP!', size: 140, color: '#9CC8F0', d: 1.2 },
    { t: ev.open, text: 'SUDI?', size: 150, color: '#F29AB0', d: 1.2 },
    { t: ev.ayah, text: 'SETUJU!', size: 150, color: '#F9D560', d: 1.6 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, heartbeats, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

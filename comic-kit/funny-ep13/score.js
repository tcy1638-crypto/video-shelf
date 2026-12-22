// GPS KATA 5 MINIT! (9:16, ~27s): a comic escalation in a little car. Amir is late for his friend's wedding kenduri and trusts the
// GPS: '5 min'. Round 1: 'Belok kiri' -> a cow in the middle of the road, MOOO! Round 2: 'Pusing balik' -> a traffic jam, JAM!!
// Round 3: 'Terus!' -> straight into a padi field, LUMPUR!!! (the GPS still says 5 min every time). Cut: 1 hour later. Freeze:
// 'Anda telah sampai!' ... he is back at his own house; the wedding tent was next door all along (it sat at the right edge of the
// first shot): SEBELAH?! Mak: 'Jalan kaki 1 minit je!' The kenduri is over: DAH HABIS?! He drops his head on the wheel:
// PONNNN! Scoreboard: GPS 1 - AMIR 0. Made-up characters, no brands.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 128, offset: 0.4 });
  const { T, BEAT } = clock;
  const DURATION = T(13) + 2.2;

  const ev = {
    go: T(1, 2), cow: T(2), jam: T(4), mud: T(6), later: T(7), freeze: T(8), sebelah: T(9), habis: T(10), honk: T(11), end: T(12),
  };
  // which set is on screen
  const shots = [[0, 'home'], [T(2), 'cow'], [T(4), 'jam'], [T(6), 'mud'], [T(7), 'drive'], [T(8), 'home']];
  const S = { intro: [0, T(2)], cow: [T(2), T(4)], jam: [T(4), T(6)], mud: [T(6), T(7)], later: [T(7), T(8)], freeze: [T(8), T(9)], sebelah: [T(9), T(10)], habis: [T(10), T(11)], honk: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'C'], [9, 0, 4, 'Dm'], [10, 0, 4, 'F'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['C5', 2, 1], ['E5', 3, 1], ['G5', 4, 1], ['A5', 5, 1], ['G5', 6, 2]],
    b: [['F5', 0, 1], ['D5', 1, 1], ['B4', 2, 1], ['D5', 3, 1], ['G5', 4, 2], ['F5', 6, 2]],
    c: [['A5', 0, 1], ['F5', 1, 1], ['D5', 2, 1], ['F5', 3, 1], ['E5', 4, 1], ['D5', 5, 1], ['C5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9));

  // what the GPS card says, with the ETA that never changes
  const gps = [
    { t: 0, text: 'Mula perjalanan', eta: '5 min', arrow: 'up' },
    { t: T(1, 2), text: 'Belok kiri', eta: '5 min', arrow: 'left' },
    { t: T(3, 2), text: 'Pusing balik', eta: '5 min', arrow: 'u' },
    { t: T(5, 2), text: 'Terus!', eta: '5 min', arrow: 'up' },
    { t: T(7), text: 'Mengira semula...', eta: '5 min', arrow: 'spin' },
    { t: T(8), text: 'Anda telah sampai!', eta: '0 min', arrow: 'flag' },
  ];
  const beeps = gps.slice(1).map((g) => g.t);

  const markers = {
    cow: { t: ev.cow, sync: 'av' },
    jam: { t: ev.jam, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.5), who: 'amir', text: 'GPS kata 5 minit je!' },
    { t0: T(2, 1.2), t1: T(3, 1.8), who: 'cow', text: 'Mooo...' },
    { t0: T(4, 1.2), t1: T(5, 1.8), who: 'amir', text: 'Kata 5 minit?!' },
    { t0: T(6, 1.2), t1: T(7, -0.4), who: 'amir', text: 'GPS ni main-main ke?!' },
    { t0: T(9, 1), t1: T(10, -0.3), who: 'mak', text: 'Jalan kaki 1 minit je!' },
    { t0: T(10, 1), t1: T(11, -0.3), who: 'host', text: 'Pengantin dah balik, nak!' },
    { t0: T(11, 1.4), t1: T(12), who: 'amir', text: 'Esok aku jalan kaki...' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: "Late for a friend's wedding." },
    { t: T(2, 1.2), end: T(3, 3.6), text: 'GPS: turn left. Into a cow.' },
    { t: T(4, 1.2), end: T(5, 3.6), text: 'GPS: turn back. Into a jam.' },
    { t: T(6, 1.2), end: T(6, 3.8), text: 'GPS: straight on!' },
    { t: T(7, 0.2), end: T(7, 3.8), text: '1 hour later...' },
    { t: T(9, 1), end: T(10, -0.3), text: 'The wedding was NEXT DOOR.' },
    { t: T(10, 1), end: T(11, -0.3), text: 'And it is already over.' },
    { t: T(11, 1.4), end: T(12), text: 'Tomorrow he walks.' },
  ];
  const stamps = [
    { t: ev.cow, text: 'MOOO!', size: 150, color: '#F2D060' },
    { t: ev.jam, text: 'JAM!!', size: 160, color: '#F2A65A' },
    { t: ev.mud, text: 'LUMPUR!!!', size: 120, color: '#C98A4B' },
    { t: ev.sebelah, text: 'SEBELAH?!', size: 130, color: '#E8718D' },
    { t: ev.habis, text: 'DAH HABIS?!', size: 108, color: '#9CC8F0' },
    { t: ev.honk, text: 'PONNNN!', size: 130, color: '#F2D060' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, shots, markers, tune, gps, beeps, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// MAKAN LAGI! (9:16, ~27s): a comic escalation at a Raya open house. Hafiz is already full ('Sikit je, Mak Cik...'), but Mak Cik Ros
// keeps bringing food, bigger each round: a plate of rendang (MAKAN LAGI!), ketupat + lemang (TAMBAH LAGI!!), a whole dulang of nasi
// minyak (SATU DULANG!!!). His belly grows above the table each time. He finishes it all: HABIS! Freeze: 'Can he still stand up...?'
// BOING! he stands. Then his friend bursts in the door: 'Jom! Ada 10 rumah lagi!' (10 LAGI?!) and Mak Cik hands him a jar of kuih raya
// to take along (ALAMAK!). Scoreboard: RAYA 1 - HAFIZ 0. Made-up characters, no brands.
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
    r1: T(2, 2), r2: T(4, 2), r3: T(6, 2), chomp: T(7), habis: T(7, 2), freeze: T(8), stand: T(9), kawan: T(10), smug: T(11), end: T(12),
  };
  // each round Mak Cik lifts the dish 1.5 beats before the hit and sets it down ON the hit
  const rounds = [{ t0: ev.r1 - BEAT * 1.5, hit: ev.r1, lvl: 1 }, { t0: ev.r2 - BEAT * 1.5, hit: ev.r2, lvl: 2 }, { t0: ev.r3 - BEAT * 1.5, hit: ev.r3, lvl: 3 }];
  // chews between rounds (every beat after each hit for 1 bar) and the big gobble before HABIS
  const chews = [];
  for (const r of rounds) for (let k = 1; k <= 4; k++) if (r.hit + k * BEAT < ev.chomp - 0.05) chews.push(r.hit + k * BEAT);
  for (let k = 0; k < 4; k++) chews.push(ev.chomp + k * BEAT * 0.5);
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], chomp: [T(7), T(8)], freeze: [T(8), T(9)], stand: [T(9), T(10)], kawan: [T(10), T(11)], smug: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'C'], [2, 0, 4, 'F'], [3, 0, 4, 'G'], [4, 0, 4, 'Dm'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'F'], [10, 0, 4, 'Dm'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['C5', 0, 1], ['F5', 1, 1], ['A5', 2, 1], ['F5', 3, 1], ['G5', 4, 1], ['A5', 5, 1], ['C6', 6, 2]],
    b: [['A5', 0, 1], ['G5', 1, 1], ['E5', 2, 1], ['G5', 3, 1], ['F5', 4, 2], ['D5', 6, 2]],
    c: [['F5', 0, 1], ['A5', 1, 1], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 1], ['E5', 5, 1], ['F5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9));

  const markers = {
    r1: { t: ev.r1, sync: 'av' },
    r3: { t: ev.r3, sync: 'av' },
    stand: { t: ev.stand, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.2), t1: T(2, -0.5), who: 'hafiz', text: 'Sikit je, Mak Cik. Dah kenyang...' },
    { t0: T(2, 3.1), t1: T(3, 3.4), who: 'makcik', text: 'Makan lagi! Kurus sangat!' },
    { t0: T(4, 3.1), t1: T(5, 3.4), who: 'hafiz', text: 'Mak Cik... perut dah penuh...' },
    { t0: T(6, 3), t1: T(7, 1.6), who: 'makcik', text: 'Tak baik tolak rezeki!' },
    { t0: T(7, 2.6), t1: T(8, -0.3), who: 'hafiz', text: 'Habis! Terima kasih...' },
    { t0: T(9, 1.2), t1: T(10, -0.3), who: 'hafiz', text: 'Okay... balik tidur...' },
    { t0: T(10, 0.6), t1: T(11, 0.2), who: 'kawan', text: 'Jom! Ada 10 rumah lagi!' },
    { t0: T(11, 0.8), t1: T(12), who: 'makcik', text: 'Bawa kuih raya ni sekali!' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Raya open house. House #5.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Plate 2: rendang.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Plate 3: ketupat + lemang.' },
    { t: T(6, 2.8), end: T(7, 1.8), text: 'Plate 4: the WHOLE tray.' },
    { t: T(7, 2.4), end: T(7, 3.8), text: 'He finished. All of it.' },
    { t: T(9, 0.8), end: T(9, 3.6), text: 'He stood up. Barely.' },
    { t: T(10, 0.6), end: T(11, -0.2), text: '...but the day is not over.' },
    { t: T(11, 0.8), end: T(12), text: 'Raya: a whole month of this.' },
  ];
  const stamps = [
    { t: ev.r1, text: 'MAKAN LAGI!', size: 108, color: '#F2C14E' },
    { t: ev.r2, text: 'TAMBAH LAGI!!', size: 100, color: '#F2A65A' },
    { t: ev.r3, text: 'SATU DULANG!!!', size: 90, color: '#E8584A' },
    { t: ev.habis, text: 'HABIS!', size: 160, color: '#7FD08A' },
    { t: ev.stand, text: 'BOING!', size: 160, color: '#9CC8F0' },
    { t: ev.kawan, text: '10 LAGI?!', size: 150, color: '#F2C14E' },
    { t: ev.smug, text: 'ALAMAK!', size: 150, color: '#E8584A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, chews, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

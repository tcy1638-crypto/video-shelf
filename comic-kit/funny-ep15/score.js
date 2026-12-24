// ISTANA PASIR! (9:16, ~27s): a comic escalation on the beach in the school holidays. Danish builds a sandcastle; each round the sea
// beats him, bigger every time: a little wave melts castle 1 (SPLASH!), a bigger wave flattens castle 2 and soaks him (BUSHH!!), so he
// builds castle 3 with a big sand wall in front (TEMBOK!!!). A giant wave rises. Freeze: 'Will the wall hold...?' It crashes on the wall:
// the castle is SAFE! He jumps for joy... and lands right on his own castle: PENYEK!! A little crab climbs out of the ruins: 'Rumah aku!'
// and pinches his toe: ADOI! Scoreboard: LAUT 1 - DANISH 0. Made-up characters, no brands.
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
    w1: T(2, 2), w2: T(4, 2), tembok: T(6, 2), rise: T(7), freeze: T(8), selamat: T(9), jump: T(9, 2), penyek: T(10), crab: T(10, 2), adoi: T(11), end: T(12),
  };
  // each round he builds for 2 beats (castle grows), then the wave (or the wall) lands on the hit
  const rounds = [{ t0: T(2), hit: ev.w1, lvl: 1, wave: 190 }, { t0: T(4), hit: ev.w2, lvl: 2, wave: 360 }, { t0: T(6), hit: ev.tembok, lvl: 3, wave: 0 }];
  const S = { intro: [0, T(2)], w1: [T(2), T(4)], w2: [T(4), T(6)], tembok: [T(6), T(7)], rise: [T(7), T(8)], freeze: [T(8), T(9)], selamat: [T(9), T(10)], penyek: [T(10), T(11)], adoi: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'F'], [2, 0, 4, 'C'], [3, 0, 4, 'G'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'Dm'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['C5', 2, 1], ['E5', 3, 1], ['G5', 4, 1], ['A5', 5, 1], ['G5', 6, 2]],
    b: [['F5', 0, 1], ['A5', 1, 1], ['C6', 2, 1], ['A5', 3, 1], ['G5', 4, 2], ['D5', 6, 2]],
    c: [['E5', 0, 1], ['G5', 1, 1], ['C6', 2, 1], ['G5', 3, 1], ['E5', 4, 1], ['D5', 5, 1], ['C5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9));
  // spade pats while he builds (8ths for 2 beats each round)
  const pats = [];
  for (const r of rounds) for (let k = 0; k < 4; k++) pats.push(r.t0 + k * BEAT * 0.5);

  const markers = {
    w1: { t: ev.w1, sync: 'av' },
    tembok: { t: ev.tembok, sync: 'av' },
    selamat: { t: ev.selamat, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.2), t1: T(2, -0.4), who: 'danish', text: 'Istana paling hebat!' },
    { t0: T(2, 3), t1: T(3, 3.4), who: 'danish', text: 'Takpe, buat lagi!' },
    { t0: T(4, 3), t1: T(5, 3.4), who: 'danish', text: 'Kali ni lagi BESAR!' },
    { t0: T(6, 3), t1: T(7, -0.3), who: 'danish', text: 'Cuba lah, ombak!' },
    { t0: T(7, 0.6), t1: T(8, -0.3), who: 'danish', text: 'Err... besar sangat...' },
    { t0: T(9, 0.8), t1: T(9, 2), who: 'danish', text: 'SELAMAT! Yeay!' },
    { t0: T(10, 2.2), t1: T(11, -0.2), who: 'crab', text: 'Rumah aku!!' },
    { t0: T(11, 1.2), t1: T(12), who: 'danish', text: 'Esok buat lagi...' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'School holidays. One big plan.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Castle 1: gone.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Castle 2: bigger. Gone.' },
    { t: T(6, 2.8), end: T(7, -0.2), text: 'Castle 3: with a WALL.' },
    { t: T(7, 0.2), end: T(7, 3.8), text: 'Then the big one comes...' },
    { t: T(9, 0.8), end: T(9, 3.6), text: 'The wall holds! Castle safe!' },
    { t: T(10, 0.6), end: T(11, -0.2), text: '...until he celebrates.' },
    { t: T(11, 0.8), end: T(12), text: 'The castle had a tenant.' },
  ];
  const stamps = [
    { t: ev.w1, text: 'SPLASH!', size: 150, color: '#9CC8F0' },
    { t: ev.w2, text: 'BUSHH!!', size: 150, color: '#5FA8E0' },
    { t: ev.tembok, text: 'TEMBOK!!!', size: 124, color: '#F2C14E' },
    { t: ev.selamat, text: 'SELAMAT!', size: 140, color: '#7FD08A' },
    { t: ev.penyek, text: 'PENYEK!!', size: 140, color: '#F2A65A' },
    { t: ev.adoi, text: 'ADOI!', size: 170, color: '#E8584A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, markers, tune, pats, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

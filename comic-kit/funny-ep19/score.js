// KEDAI GUNTING! (9:16, ~27s): a comic escalation in a small barber shop. Haziq has a family photo tomorrow: 'Kemas sikit je, bang!'
// He dozes off in the chair. The barber keeps one eye on the football on the shop TV, and every big moment makes him jump, clippers in
// hand: a near miss (ZZZT! curly -> short), a penalty (ZZZT LAGI!! -> buzz), a GOAL (GOLLL!!! -> bald). 'Siap! Tengok cermin.'
// Freeze: 'Just a trim...?' He wakes: BOTAK?! 'Sikit je kan, bang?!' 'Sikit je... yang tinggal!' His little brother on the bench
// jumps up: 'Adik pun nak botak!' (ADIK?!). KLIK! the family photo: Ayah, Haziq and adik all bald, Mak laughing: sedondon.
// Scoreboard: TUKANG GUNTING 1 - HAZIQ 0. Made-up characters, no brands, no real teams.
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
    sleep: T(1, 2), r1: T(2, 2), r2: T(4, 2), r3: T(6, 2), siap: T(7, 2), freeze: T(8), stand: T(9), kawan: T(10), smug: T(11), end: T(12),
  };
  // each TV moment: the ball runs at the goal on the 2 beats before, the barber jumps ON the hit and the clippers sweep across
  const rounds = [
    { t: ev.r1, tv: 'HAMPIR!', hair: 'curlytop', lvl: 1 },
    { t: ev.r2, tv: 'PENALTI!', hair: 'buzz', lvl: 2 },
    { t: ev.r3, tv: 'GOL!!!', hair: 'bald', lvl: 3 },
  ];
  const snips = []; // gentle trims on the off-beats between rounds
  for (const [a, b] of [[T(1, 2), ev.r1 - BEAT * 2], [ev.r1 + BEAT * 3, ev.r2 - BEAT * 2], [ev.r2 + BEAT * 3, ev.r3 - BEAT * 2]]) for (let t = a; t < b - 0.01; t += BEAT) snips.push(t + BEAT * 0.5);
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(7)], siap: [T(7), T(8)], freeze: [T(8), T(9)], botak: [T(9), T(10)], adik: [T(10), T(11)], photo: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'C'], [2, 0, 4, 'F'], [3, 0, 4, 'G'], [4, 0, 4, 'Dm'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'F'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['A5', 0, 1], ['F5', 1, 1], ['C5', 2, 1], ['F5', 3, 1], ['A5', 4, 1], ['C6', 5, 1], ['A5', 6, 2]],
    b: [['G5', 0, 1], ['E5', 1, 1], ['C5', 2, 1], ['E5', 3, 1], ['G5', 4, 2], ['B4', 6, 2]],
    c: [['C6', 0, 1], ['G5', 1, 1], ['E5', 2, 1], ['G5', 3, 1], ['F5', 4, 1], ['D5', 5, 1], ['C5', 6, 2]],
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
    { t0: T(0, 2.5), t1: T(1, 1.6), who: 'haziq', text: 'Kemas sikit je, bang!' },
    { t0: T(1, 2), t1: T(2, 1.6), who: 'barber', text: 'Beres! Tidur je.' },
    { t0: T(2, 3), t1: T(3, 3), who: 'barber', text: 'Alamak... HAMPIR!' },
    { t0: T(4, 3), t1: T(5, 3), who: 'barber', text: 'Penalti! Jangan gerak!' },
    { t0: T(6, 3), t1: T(7, 1.6), who: 'barber', text: 'GOOOL! Menang!' },
    { t0: T(7, 2.3), t1: T(8, -0.1), who: 'barber', text: 'Siap! Tengok cermin.' },
    { t0: T(9, 0.6), t1: T(9, 2.1), who: 'haziq', text: 'SIKIT JE kan, bang?!' },
    { t0: T(9, 2.3), t1: T(10, -0.1), who: 'barber', text: 'Sikit je... yang tinggal!' },
    { t0: T(10, 1), t1: T(11, -0.2), who: 'adik', text: 'Adik pun nak botak!' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Family photo tomorrow. Just a trim.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Round 1: a near miss.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Round 2: a penalty.' },
    { t: T(6, 2.8), end: T(7, 1.8), text: 'Round 3: GOAL.' },
    { t: T(7, 2.2), end: T(8, -0.05), text: 'He slept through all of it.' },
    { t: T(9, 0.8), end: T(10, -0.1), text: 'Just a trim. Allegedly.' },
    { t: T(10, 0.4), end: T(11, -0.2), text: 'Then his little brother saw it.' },
    { t: T(11, 0.8), end: T(12), text: 'Family photo: sedondon.' },
  ];
  const stamps = [
    { t: ev.r1, text: 'ZZZT!', size: 150, color: '#F2C14E' },
    { t: ev.r2, text: 'ZZZT LAGI!!', size: 110, color: '#F2A65A' },
    { t: ev.r3, text: 'GOLLL!!!', size: 140, color: '#E8584A' },
    { t: ev.siap, text: 'SIAP!', size: 140, color: '#7FD08A' },
    { t: ev.stand, text: 'BOTAK?!', size: 160, color: '#9CC8F0' },
    { t: ev.kawan, text: 'ADIK?!', size: 160, color: '#F2C14E' },
    { t: ev.smug, text: 'KLIK!', size: 160, color: '#FFFFFF' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, snips, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

// PARKING PENUH! (9:16, ~27s): a comic escalation on a shop street. Hafiz must buy Mak's birthday cake before the kedai kek shuts
// at 6:00. Every time he reverses into a spot someone beats him to it, each round bigger: a motorbike zips in (VROOM!), a tiny car
// with a fast Mak Cik noses in (SAMBAR!!), and a Pak Cik plonks a plastic chair in the last spot right outside the shop: ADA ORANG!!!
// He parks 1 km away and runs back. Freeze: 'Sempat ke...?' The shutter slams down: TUTUP?! The Pak Cik folds his chair: 'Orang tu tak
// jadi datang!' KOSONG?! Then his phone: Mak has bought the cake herself. MAK?! Scoreboard: PARKING 1 - HAFIZ 0.
// Made-up characters, no brands.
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
    moto: T(2, 2), kancil: T(4, 2), chop: T(6, 2), run: T(7), freeze: T(8), tutup: T(9), kosong: T(10), mak: T(11), end: T(12),
  };
  // each round he reverses for 2 beats before the spot is stolen
  const rounds = [{ t0: T(2), hit: ev.moto }, { t0: T(4), hit: ev.kancil }, { t0: T(6), hit: ev.chop }];
  const shots = [[0, 'drive'], [T(2), 'gap1'], [T(4), 'gap2'], [T(6), 'shop'], [T(7), 'run'], [T(8), 'shop']];
  const S = { intro: [0, T(2)], moto: [T(2), T(4)], kancil: [T(4), T(6)], chop: [T(6), T(7)], run: [T(7), T(8)], freeze: [T(8), T(9)], tutup: [T(9), T(10)], kosong: [T(10), T(11)], mak: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'G'], [2, 0, 4, 'C'], [3, 0, 4, 'Am'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'E'], [7, 0, 4, 'Am'], [9, 0, 4, 'Dm'], [10, 0, 4, 'F'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['C5', 0, 1], ['F5', 1, 1], ['A5', 2, 1], ['F5', 3, 1], ['G5', 4, 1], ['E5', 5, 1], ['C5', 6, 2]],
    b: [['B4', 0, 1], ['D5', 1, 1], ['G5', 2, 1], ['D5', 3, 1], ['F5', 4, 2], ['E5', 6, 2]],
    c: [['D5', 0, 1], ['F5', 1, 1], ['A5', 2, 1], ['F5', 3, 1], ['E5', 4, 1], ['D5', 5, 1], ['C5', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.c, 9));

  // the dashboard clock: it keeps ticking towards 6:00
  const clockCard = [
    { t: 0, text: '5:50' }, { t: T(2), text: '5:53' }, { t: T(4), text: '5:56' }, { t: T(6), text: '5:58' }, { t: T(7), text: '5:59' },
  ];
  // reverse-sensor beeps while he backs into each spot (8ths, then faster)
  const beeps = [];
  for (const r of rounds) for (let k = 0; k < 6; k++) beeps.push(r.t0 + (k < 3 ? k * BEAT * 0.5 : BEAT * 1.5 + (k - 3) * BEAT * 0.15));

  const markers = {
    moto: { t: ev.moto, sync: 'av' },
    chop: { t: ev.chop, sync: 'av' },
    tutup: { t: ev.tutup, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.3), t1: T(2, -0.4), who: 'hafiz', text: 'Kedai tutup pukul 6!' },
    { t0: T(2, 3), t1: T(3, 3.4), who: 'rider', text: 'Sorry bang!' },
    { t0: T(4, 3), t1: T(5, 3.4), who: 'makcik', text: 'Siapa cepat, dia dapat!' },
    { t0: T(6, 2.9), t1: T(7, -0.3), who: 'pakcik', text: 'Ada orang!' },
    { t0: T(7, 0.4), t1: T(8, -0.4), who: 'hafiz', text: 'Parking 1 km jauh...' },
    { t0: T(9, 1), t1: T(10, -0.3), who: 'hafiz', text: '5 saat je lambat!' },
    { t0: T(10, 1), t1: T(11, -0.3), who: 'pakcik', text: 'Orang tu tak jadi datang!' },
    { t0: T(11, 1), t1: T(12), who: 'phone', text: 'Mak dah beli kek sendiri!' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: "Mum's birthday cake. Shop shuts at 6." },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Spot 1: a motorbike.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Spot 2: a faster aunty.' },
    { t: T(6, 2.8), end: T(7, -0.2), text: 'Spot 3: a chair.' },
    { t: T(7, 0.2), end: T(7, 3.8), text: 'He parks 1 km away and runs.' },
    { t: T(9, 1), end: T(10, -0.3), text: 'Closed. 6:00 sharp.' },
    { t: T(10, 1), end: T(11, -0.3), text: 'NOW the spot is free.' },
    { t: T(11, 1), end: T(12), text: 'Mum already bought the cake.' },
  ];
  const stamps = [
    { t: ev.moto, text: 'VROOM!', size: 150, color: '#F2D060' },
    { t: ev.kancil, text: 'SAMBAR!!', size: 140, color: '#F29AB0' },
    { t: ev.chop, text: 'ADA ORANG!!!', size: 104, color: '#F2A65A' },
    { t: ev.tutup, text: 'TUTUP?!', size: 150, color: '#E8584A' },
    { t: ev.kosong, text: 'KOSONG?!', size: 140, color: '#9CC8F0' },
    { t: ev.mak, text: 'MAK?!', size: 170, color: '#F2D060' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, shots, markers, tune, clockCard, beeps, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

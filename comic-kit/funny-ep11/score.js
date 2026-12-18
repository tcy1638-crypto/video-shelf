// TAK PEDAS PUN! (9:16, ~27s): a comic escalation at a warung. Danial, self-declared sambal champion, keeps asking for more.
// Round 1: a dab of sambal, PEDAS SIKIT! (red cheeks, a bead of sweat). Round 2: Mak Cik flings a whole ladle onto his rice,
// BERASAP! (steam from his ears). Round 3: a fresh cili padi, API!! he breathes fire. Freeze. He grabs the glass beside him:
// GLUP! ... it is TEH PANAS (it has been steaming since the first frame). PANAS!! Meanwhile his little adik, who has been eating
// sambal straight from the bowl the whole time: 'Tak pedas pun, bang.' Scoreboard: SAMBAL 1 - DANIAL 0. Made-up characters.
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
    order: T(1), round1: T(2), fling2: T(3, 2), round2: T(4), round3: T(6), wobble: T(7), freeze: T(8), gulp: T(9), hot: T(10), adik: T(11), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], gulp: [T(9), T(10)], hot: [T(10), T(11)], adik: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'Am'], [1, 0, 4, 'E'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'Dm'], [10, 0, 4, 'E'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['A5', 0, 1], ['E5', 1, 1], ['A5', 2, 1], ['C6', 3, 1], ['B5', 4, 1], ['A5', 5, 1], ['E5', 6, 2]],
    b: [['G#5', 0, 1], ['E5', 1, 1], ['G#5', 2, 1], ['B5', 3, 1], ['A5', 4, 2], ['E5', 6, 2]],
    c: [['C5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['E5', 3, 1], ['F5', 4, 1], ['D5', 5, 1], ['B4', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.a, 9));
  tune.push(...placeBar(clock, HOOK.c, 11));
  // the three spoonfuls reach his mouth exactly on the round's downbeat
  const bites = [ev.round1, ev.round2, ev.round3];

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.2), t1: T(2, -0.6), who: 'danial', text: 'Mak Cik, sambal lebih!' },
    { t0: T(2, 1.4), t1: T(3, 1.2), who: 'danial', text: 'Tak pedas pun!' },
    { t0: T(3, 1.6), t1: T(4, -0.4), who: 'makcik', text: 'Nak lagi? Nah!' },
    { t0: T(4, 1.4), t1: T(5, 2), who: 'danial', text: 'Biasa je... hehe' },
    { t0: T(5, 2.2), t1: T(6, -0.3), who: 'danial', text: 'Cili padi pun boleh!' },
    { t0: T(10, 1.4), t1: T(11, -0.2), who: 'danial', text: 'TEH PANASSS!' },
    { t0: T(11, 0.6), t1: T(12), who: 'adik', text: 'Tak pedas pun, bang.' },
  ];
  // what happens, in English, on a taped strip at the bottom
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Danial: "sambal champion".' },
    { t: T(2, 1), end: T(3, 1.4), text: 'A little sambal. Fine. Fine!' },
    { t: T(4, 1), end: T(5, 2), text: 'A whole ladle. Still "fine".' },
    { t: T(6, 1), end: T(7, 3.4), text: 'One fresh chilli... uh oh.' },
    { t: T(9, 0.5), end: T(9, 3.6), text: 'Water! Any drink! Quick!' },
    { t: T(10, 1.4), end: T(11, -0.2), text: 'That was HOT tea.' },
    { t: T(11, 0.6), end: T(12), text: '"Not spicy at all, bro."' },
  ];
  const stamps = [
    { t: ev.round1, text: 'PEDAS SIKIT!', size: 112, color: '#F2D060' },
    { t: ev.round2, text: 'BERASAP!', size: 140, color: '#F2A65A' },
    { t: ev.round3, text: 'API!!', size: 190, color: '#E8584A' },
    { t: ev.gulp, text: 'GLUP GLUP!', size: 124, color: '#9CC8F0' },
    { t: ev.hot, text: 'PANAS!!', size: 160, color: '#E8718D' },
    { t: ev.adik, text: 'ADIK?!', size: 160, color: '#9CCBB8' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, bites, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

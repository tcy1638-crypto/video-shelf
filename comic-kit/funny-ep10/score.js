// WIFI HILANG! (9:16, ~27s): a comic escalation. The WiFi drops and Farid climbs for a signal.
// Round 1: a chair, HUP! 1 bar. Round 2: a table under the chair, 2 bars. Round 3: a biscuit tin and books on top, BUKK! his head
// meets the ceiling, 3 bars. Freeze: one little cicak drops onto his arm (tik)... GEDEBUK! Then Mak, who has been ironing the
// whole time, holds up the router's plug: 'Mak cabut. Nak gosok baju!' WiFi comes back, but now his phone is at 0%: BATERI HABIS!
// The clue is in plain sight from the first frame: the router's plug dangles by the socket. Scoreboard: MAK 1 - FARID 0.
// All characters are made up.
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
    lost: T(1), round1: T(2), drop1: T(3, 2), round2: T(4), drop2: T(5, 2), round3: T(6), wobble: T(7), freeze: T(8), cicak: T(8, 2),
    fall: T(9), plug: T(10), back: T(10, 3), dead: T(11), end: T(12),
  };
  const S = { intro: [0, T(2)], r1: [T(2), T(4)], r2: [T(4), T(6)], r3: [T(6), T(8)], freeze: [T(8), T(9)], fall: [T(9), T(10)], plug: [T(10), T(11)], dead: [T(11), T(12)], end: [T(12), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    C: { notes: ['E4', 'G4', 'C5'], bass: 'C2' }, F: { notes: ['F4', 'A4', 'C5'], bass: 'F2' },
    G: { notes: ['D4', 'G4', 'B4'], bass: 'G2' }, Am: { notes: ['E4', 'A4', 'C5'], bass: 'A1' },
    Dm: { notes: ['D4', 'F4', 'A4'], bass: 'D2' }, E: { notes: ['E4', 'G#4', 'B4'], bass: 'E2' },
  }, [
    [0, 0, 4, 'C'], [1, 0, 4, 'G'], [2, 0, 4, 'Am'], [3, 0, 4, 'E'], [4, 0, 4, 'F'], [5, 0, 4, 'G'],
    [6, 0, 4, 'Am'], [7, 0, 4, 'E'], [9, 0, 4, 'C'], [10, 0, 4, 'Dm'], [11, 0, 4, 'G'], [12, 0, 4, 'C'], [13, 0, 4, 'C'],
  ]);
  const HOOK = {
    a: [['G5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['C6', 3, 1], ['B5', 4, 1], ['G5', 5, 1], ['E5', 6, 2]],
    b: [['F5', 0, 1], ['D5', 1, 1], ['F5', 2, 1], ['B5', 3, 1], ['A5', 4, 2], ['G5', 6, 2]],
    c: [['C5', 0, 1], ['E5', 1, 1], ['G5', 2, 1], ['E5', 3, 1], ['F5', 4, 1], ['D5', 5, 1], ['B4', 6, 2]],
  };
  const tune = [];
  for (const b of [0, 1, 2, 3, 4, 5, 6, 7]) tune.push(...placeBar(clock, b % 2 ? HOOK.b : HOOK.a, b));
  tune.push(...placeBar(clock, HOOK.a, 9));
  tune.push(...placeBar(clock, HOOK.c, 11));

  const markers = {
    round1: { t: ev.round1, sync: 'av' },
    round2: { t: ev.round2, sync: 'av' },
    freeze: { t: ev.freeze, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.2), t1: T(2, -0.8), who: 'farid', text: 'Eh? WiFi hilang?!' },
    { t0: T(2, 1.4), t1: T(3, 1.4), who: 'farid', text: 'Satu bar! Yes!' },
    { t0: T(3, 2), t1: T(4, -0.6), who: 'farid', text: 'Alaa... hilang!' },
    { t0: T(4, 1.4), t1: T(5, 1.6), who: 'farid', text: 'Dua bar! Lagi!' },
    { t0: T(6, 1.8), t1: T(7, 3.2), who: 'farid', text: 'Tiga bar! Sikit lagi!' },
    { t0: T(10, 0.7), t1: T(11, -0.15), who: 'mak', text: 'Mak cabut. Nak gosok baju!' },
    { t0: T(11, 1.2), t1: T(12), who: 'farid', text: 'TIDAKKK!' },
  ];
  // what happens, in English, on a taped strip at the bottom
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'The WiFi is gone. Panic!' },
    { t: T(2, 1), end: T(3, 1.6), text: 'On the chair: one bar!' },
    { t: T(4, 1), end: T(5, 1.6), text: 'Add a table: two bars!' },
    { t: T(6, 1), end: T(7, 3.4), text: 'Higher! Almost there...' },
    { t: T(9, 0.5), end: T(9, 3.6), text: 'So close. So painful.' },
    { t: T(10, 0.7), end: T(11, -0.1), text: '"I unplugged it. I\'m ironing!"' },
    { t: T(11, 0.8), end: T(12), text: 'WiFi: full. Battery: 0%.' },
  ];
  const stamps = [
    { t: ev.round1, text: 'HUP!', size: 170, color: '#F2D060' },
    { t: ev.round2, text: 'NAIK LAGI!', size: 118, color: '#F2A65A' },
    { t: ev.round3, text: 'BUKK!', size: 160, color: '#E8718D' },
    { t: ev.fall, text: 'GEDEBUK!', size: 130, color: '#F2D060' },
    { t: ev.plug, text: 'CABUT?!', size: 140, color: '#9CCBB8' },
    { t: ev.dead, text: 'BATERI HABIS!', size: 94, color: '#E8718D' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, tune, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

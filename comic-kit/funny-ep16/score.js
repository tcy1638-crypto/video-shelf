// AYAM JIRAN! (9:16, ~27s): a comic escalation in a bedroom on a Saturday morning. Zaki plans to sleep till noon; the neighbour's
// rooster crows 3 times, closer and louder each round: from the fence (KUKURUYUK!) he hides under the pillow; from the window sill
// (KUKURUYUKK!!) he sits up and puts on earmuffs; from his own headboard (KUKURUYUKKK!!!) he's blasted out of bed. He shoos it out,
// shuts the window, back to bed. Freeze: 'Peace at last...?' Then his OWN alarm clock rings: a rooster ringtone (ALARM?!). Mak bursts
// in with a broom: 'Gotong-royong pukul 7!' (BANGUN!) and the rooster pops up at the window, smug. Scoreboard: AYAM 1 - ZAKI 0.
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
    c1: T(2, 2), c2: T(4, 2), c3: T(6, 2), shoo: T(7), shut: T(7, 2), freeze: T(8), alarm: T(9), look: T(9, 2), mak: T(10), smug: T(11), end: T(12),
  };
  // each round the rooster lands a beat before the hit, then crows ON the hit
  const rounds = [{ t0: T(2), hit: ev.c1, lvl: 1 }, { t0: T(4), hit: ev.c2, lvl: 2 }, { t0: T(6), hit: ev.c3, lvl: 3 }];
  const crows = [{ t: ev.c1, g: 0.35 }, { t: ev.c2, g: 0.6 }, { t: ev.c3, g: 0.95 }, { t: ev.alarm, g: 0.7, tinny: true }, { t: ev.smug + BEAT * 0.5, g: 0.3 }];
  const S = { intro: [0, T(2)], c1: [T(2), T(4)], c2: [T(4), T(6)], c3: [T(6), T(7)], shoo: [T(7), T(8)], freeze: [T(8), T(9)], alarm: [T(9), T(10)], mak: [T(10), T(11)], smug: [T(11), T(12)], end: [T(12), DURATION] };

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
  // the rooster's footsteps / flaps as it arrives each round (8ths for 2 beats)
  const pats = [];
  for (const r of rounds) for (let k = 0; k < 4; k++) pats.push(r.t0 + k * BEAT * 0.5);

  const markers = {
    c1: { t: ev.c1, sync: 'av' },
    c3: { t: ev.c3, sync: 'av' },
    alarm: { t: ev.alarm, sync: 'av' },
    end: { t: ev.end, sync: 'av' },
  };
  const bubbles = [
    { t0: T(1, 0.2), t1: T(2, -0.4), who: 'zaki', text: 'Zzz... Sabtu... tidur lama...' },
    { t0: T(2, 3.2), t1: T(3, 3.4), who: 'zaki', text: 'Ugh... diam lah, ayam!' },
    { t0: T(4, 3.2), t1: T(5, 3.4), who: 'zaki', text: 'Haha! Pakai earmuff!' },
    { t0: T(6, 3), t1: T(7, -0.2), who: 'zaki', text: 'AYAMMM!!!' },
    { t0: T(7, 0.4), t1: T(8, -0.3), who: 'zaki', text: 'Keluar! Akhirnya... tidur.' },
    { t0: T(9, 1.2), t1: T(10, -0.2), who: 'zaki', text: 'Eh... ringtone aku sendiri?!' },
    { t0: T(10, 0.6), t1: T(11, 0.2), who: 'mak', text: 'Zaki! Gotong-royong pukul 7!' },
    { t0: T(11, 0.8), t1: T(12), who: 'ayam', text: 'Kukuruyuk~ hehe.' },
  ];
  const captions = [
    { t: T(0, 1), end: T(1, 3.6), text: 'Saturday. Plan: sleep till noon.' },
    { t: T(2, 2.8), end: T(3, 3.6), text: 'Rooster 1: on the fence.' },
    { t: T(4, 2.8), end: T(5, 3.6), text: 'Rooster 2: on the window.' },
    { t: T(6, 2.8), end: T(7, -0.2), text: 'Rooster 3: on his BED.' },
    { t: T(7, 0.2), end: T(7, 3.8), text: 'Window shut. Back to sleep.' },
    { t: T(9, 0.8), end: T(9, 3.6), text: 'His own alarm. Rooster ringtone.' },
    { t: T(10, 0.6), end: T(11, -0.2), text: '...and Mak has plans.' },
    { t: T(11, 0.8), end: T(12), text: 'Saturday: cancelled.' },
  ];
  const stamps = [
    { t: ev.c1, text: 'KUKURUYUK!', size: 112, color: '#F2C14E' },
    { t: ev.c2, text: 'KUKURUYUKK!!', size: 104, color: '#F2A65A' },
    { t: ev.c3, text: 'KUKURUYUKKK!!!', size: 94, color: '#E8584A' },
    { t: ev.alarm, text: 'ALARM?!', size: 150, color: '#9CC8F0' },
    { t: ev.mak, text: 'BANGUN!', size: 150, color: '#7FD08A' },
    { t: ev.smug, text: 'ADOI!', size: 170, color: '#E8584A' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, rounds, crows, markers, tune, pats, bubbles, captions, stamps };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

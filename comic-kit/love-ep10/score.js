// PAYUNG BOY PART 10: LARI SAMA-SAMA (9:16, ~27s). Fun run day. 'Senang je ni!' Adam sprints off and leaves Aisyah behind.
// Next shot: SEMPUT! (out of breath), 4 km to go, and an atuk with a walking stick strolls past him. Then HUJAN! Aisyah jogs up
// with the red umbrella: PAYUNG! 'Awak tunggu saya?' They walk the rest together and cross the line dead last, side by side:
// SAMPAI! Atuk is already there, clapping. Made-up characters.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const clock = makeClock({ bpm: 100, offset: 0.5 });
  const { T, BEAT } = clock;
  const DURATION = T(10) + 2.4;

  const ev = {
    start: T(1), dash: T(2), puff: T(3), atuk: T(4), rain: T(5), open: T(6), walk: T(7), finish: T(8), medal: T(8, 1), end: T(9),
  };
  const S = { intro: [0, T(1)], run: [T(1), T(2)], dash: [T(2), T(3)], puff: [T(3), T(4)], atuk: [T(4), T(5)], rain: [T(5), T(6)], umbrella: [T(6), T(7)], walk: [T(7), T(8)], finish: [T(8), T(9)], outro: [T(9), DURATION] };

  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' }, Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Am: { notes: ['A3', 'C4', 'E4'], bass: 'A1' }, Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
    Gm: { notes: ['G3', 'Bb3', 'D4'], bass: 'G1' }, C7: { notes: ['G3', 'Bb3', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'F'], [1, 0, 4, 'F'], [2, 0, 4, 'C'], [3, 0, 4, 'Dm'], [4, 0, 4, 'Gm'], [5, 0, 4, 'C7'],
    [6, 0, 4, 'Bb'], [7, 0, 4, 'C'], [8, 0, 4, 'F'], [9, 0, 4, 'Bb'], [10, 0, 4, 'Fmaj9'],
  ]);

  const HOOK = {
    a: [['C5', 0, 2], ['F5', 2, 2], ['A5', 4, 3]],
    b: [['G5', 0, 2], ['F5', 2, 1], ['E5', 3, 1], ['C5', 4, 4]],
    c: [['F5', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['A5', 4, 4]],
    d: [['G5', 0, 2], ['A5', 2, 1], ['Bb5', 3, 1], ['A5', 4, 4]],
  };
  const musicbox = [...placeBar(clock, HOOK.a, 0, 12), ...placeBar(clock, HOOK.c, 1, 12), ...placeBar(clock, HOOK.b, 2, 12)];
  const melody = [...placeBar(clock, HOOK.c, 6), ...placeBar(clock, HOOK.b, 7), ...placeBar(clock, HOOK.d, 8), ...placeBar(clock, HOOK.c, 9), { t: T(10), dur: 2.2, midi: m('F5') }];
  // atuk's easy steps and walking stick, one per beat
  const steps = [0, 1, 2, 3].map((b) => T(4, b));

  const markers = {
    puff: { t: ev.puff, sync: 'av' }, // cut: Adam is out of breath
    rain: { t: ev.rain, sync: 'av' }, // thunder: HUJAN!
    open: { t: ev.open, sync: 'av' }, // the red umbrella opens over both of them
    finish: { t: ev.finish, sync: 'av' }, // over the line, together
    end: ev.end,
  };

  const bubbles = [
    { t0: T(1, 0.6), t1: T(1, 3.6), who: 'adam', text: 'Senang je ni!' },
    { t0: T(2, 0.8), t1: T(2, 3.8), who: 'aisyah', text: 'Adam! Perlahan-lahan!' },
    { t0: T(3, 1.3), t1: T(3, 3.8), who: 'adam', text: 'Berapa... jauh... lagi...?' },
    { t0: T(4, 0.9), t1: T(4, 3.5), who: 'atuk', text: 'Jauh lagi, nak!' },
    { t0: T(5, 0.9), t1: T(5, 3), who: 'adam', text: 'Hujan pula...' },
    { t0: T(6, 0.9), t1: T(6, 2.5), who: 'aisyah', text: 'Payung, Adam?' },
    { t0: T(6, 2.7), t1: T(7, 0.7), who: 'adam', text: 'Awak tunggu saya?' },
    { t0: T(7, 1), t1: T(8, -0.5), who: 'aisyah', text: 'Menang sorang tak best.' },
    { t0: T(8, 1.4), t1: T(9), who: 'atuk', text: 'Tempat terakhir! Tahniah!' },
  ];
  const captions = [
    { t: 0.5, end: T(1, 0) - 0.2, text: 'Fun run day. Adam feels fast.' },
    { t: T(1, 0.6), end: T(1, 3.7), text: '"This is easy!"' },
    { t: T(2, 0.8), end: T(2, 3.8), text: '"Adam! Slow down!"' },
    { t: T(3, 0.6), end: T(3, 3.8), text: 'Two minutes later...' },
    { t: T(4, 0.6), end: T(4, 3.7), text: 'Overtaken. By grandpa.' },
    { t: T(5, 0.9), end: T(5, 3.6), text: 'And now... rain.' },
    { t: T(6, 0.9), end: T(6, 2.5), text: '"Umbrella, Adam?"' },
    { t: T(6, 2.7), end: T(7, 0.7), text: '"You waited for me?"' },
    { t: T(7, 1), end: T(8, -0.4), text: '"Winning alone is no fun."' },
    { t: T(8, 1), end: T(9), text: '"Last place! Congratulations!"' },
  ];
  const stamps = [
    { t: ev.start, text: 'MULA!', size: 150, color: '#F9D560', d: 1 },
    { t: ev.puff, text: 'SEMPUT!', size: 140, color: '#F2A65A', d: 1.5 },
    { t: ev.atuk, text: 'ATUK POTONG!', size: 94, color: '#9CCBB8', d: 1.5 },
    { t: ev.rain, text: 'HUJAN!', size: 150, color: '#9CC8F0', d: 1.3 },
    { t: ev.open, text: 'PAYUNG!', size: 140, color: '#F29AB0', d: 1.2 },
    { t: ev.finish, text: 'SAMPAI!', size: 150, color: '#F9D560', d: 2 },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, DURATION, clock, T, BEAT, S, m, chords, chordAt, ev, markers, musicbox, melody, steps, stamps, bubbles, captions };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();

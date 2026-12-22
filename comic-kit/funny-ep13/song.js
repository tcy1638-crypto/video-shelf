// THE SONG (GPS Kata 5 Minit!): bouncy road-trip comedy; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.sebelah) || (t >= ev.honk && t < ev.end); // freeze + the long horn

// drums: light in the intro, fuller each round, none in the freeze
const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); return; }
  if (s % 4 === 0) { drums.addMono(I.kick({ punch: 0.6 }), t, 0.7); kicks.push(t); }
  if (s % 4 === 2) drums.addMono(I.snare({ snap: 0.7 }), t, 0.3 + 0.05 * lvl);
  drums.addMono(I.hat(false, 20 + s), t, s % 2 ? 0.1 : 0.16, 0.25);
  if (lvl >= 3 && s % 2 === 1) drums.addMono(I.woodTick(1.2), t, 0.15, -0.3);
});
clock.eachStep(2, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const c = sc.chordAt(t); if (!c) return;
  if (s % 2 === 0) bass.addMono(I.bass(c.bass + 12 + (s % 4 === 2 ? 7 : 0), BEAT * 0.4, { bright: 0.5 }), t, 0.55);
});
for (const c of sc.chords) {
  clock.eachStep(0, 14, 4, (t) => { if (t >= c.t0 && t < c.t1 && !quiet(t)) for (const n of c.notes) keys.addMono(I.pluck(n, { decay: 0.18 }), t + BEAT * 0.5, 0.08); });
}
for (const n of sc.tune) { if (quiet(n.t)) continue; const x = I.pizz(n.midi); lead.addMono(x, n.t, 0.5); verb.addMono(x, n.t, 0.1); const y = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(y, n.t, 0.25); }

// ---------- fx ----------
const horn = (t, len, g, lo = 'F4', hi = 'A4') => { fx.addMono(I.pulse(m(lo), len, { duty: 0.5 }), t, g); fx.addMono(I.pulse(m(hi), len, { duty: 0.4 }), t, g * 0.8); };
const screech = (t) => fx.addMono(I.noiseSweep(0.4, 5000, 3000, { q: 6 }), t - 0.4, 0.12);
// the GPS beeps every time it gives an order
for (const t of sc.beeps) { fx.addMono(I.ting(m('A6')), t, 0.15); fx.addMono(I.ting(m('E7')), t + 0.12, 0.12); }
// off he goes
fx.addMono(I.noiseSweep(0.9, 200, 900, { q: 0.8, pink: true }), ev.go - 0.2, 0.2); fx.addMono(I.noiseSweep(0.5, 600, 5000, { q: 1.2, pink: true }), T(2) - 0.5, 0.15);
// round 1: a cow in the road
screech(ev.cow); fx.addMono(I.thud(90, 0.08), ev.cow, 0.9); fx.addMono(I.woodTick(1.1), ev.cow, 0.9);
fx.addMono(I.pulse(m('A2'), 0.9, { duty: 0.3, slide: -4, vib: 0.3 }), T(2, 1.2), 0.18); // mooo
// round 2: the jam, a chorus of horns
fx.addMono(I.thud(80, 0.1), ev.jam, 1); fx.addMono(I.woodTick(1.0), ev.jam, 1); fx.addMono(I.snare({ snap: 0.8 }), ev.jam, 0.3);
horn(ev.jam, 0.35, 0.08); horn(ev.jam + BEAT, 0.2, 0.06, 'C4', 'E4'); horn(ev.jam + BEAT * 1.5, 0.2, 0.06, 'G4', 'B4'); horn(T(5), 0.3, 0.06, 'D4', 'F#4');
// round 3: SPLASH into the padi field
screech(ev.mud); fx.addMono(I.thud(60, 0.15), ev.mud, 1); fx.addMono(I.woodTick(0.8), ev.mud, 1); fx.addMono(I.crash(9), ev.mud, 0.3); fx.addMono(I.subBoom(1.0), ev.mud, 0.45);
fx.addMono(I.noiseSweep(0.6, 3000, 400, { q: 0.7, pink: true }), ev.mud, 0.3);
// 1 hour later
fx.addMono(I.noiseSweep(0.5, 600, 5000, { q: 1.2, pink: true }), ev.later - 0.45, 0.2); fx.addMono(I.woodTick(1.5), ev.later, 0.5);
fx.addMono(I.noiseSweep(BEAT * 2, 300, 4000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7, 1.5), 0.12);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
// SEBELAH?! a slide-whistle double take
fx.addMono(I.thud(90, 0.06), ev.sebelah, 0.9); fx.addMono(I.woodTick(1.4), ev.sebelah, 0.9);
fx.addMono(I.pulse(m('C5'), 0.35, { duty: 0.3, slide: 14 }), ev.sebelah + 0.05, 0.08);
// DAH HABIS?! wah wah wah
fx.addMono(I.thud(80, 0.1), ev.habis, 1); fx.addMono(I.woodTick(0.9), ev.habis, 0.9);
[['G4', 0.25, 0], ['F#4', 0.25, 0.3], ['F4', 0.8, 0.6]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.habis + BEAT + o, 0.12));
// PONNNN! head on the horn
fx.addMono(I.thud(70, 0.12), ev.honk, 1); fx.addMono(I.woodTick(0.9), ev.honk, 1); horn(ev.honk + 0.01, 1.5, 0.1, 'E4', 'G#4');
fx.addMono(I.subBoom(1.2), ev.end, 0.4); fx.addMono(I.crash(9), ev.end, 0.25); fx.addMono(I.woodTick(1.2), ev.end, 0.6);
['C5', 'E5', 'G5', 'C6'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.end + i * 0.07, 0.4));
for (const b of sc.bubbles) fx.addMono(I.pop(1.1), b.t0, 0.25);

MIX.sidechain([bass, keys], kicks, { depth: 0.25 });
const stems = { drums, bass, keys, lead, fx, verb: reverb(verb, { room: 0.6, damp: 0.4 }) };
const GAIN = { drums: 0.7, bass: 0.7, keys: 1, lead: 1.2, fx: 1, verb: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.8, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);

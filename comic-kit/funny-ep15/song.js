// THE SONG (Istana Pasir!): bouncy beach comedy; spade pats, the waves, the wall, the crash, the squash and the crab are events from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.selamat) || (t >= ev.adoi && t < ev.adoi + BEAT * 2); // freeze + the pinch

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
const surf = (t, len, g, f0 = 300, f1 = 2400) => fx.addMono(I.noiseSweep(len, f0, f1, { q: 0.7, pink: true }), t, g);
surf(0.2, 2.5, 0.08, 200, 600); surf(T(1), 2.2, 0.06, 200, 600); // the sea, gently
for (const t of sc.pats) fx.addMono(I.thud(180, 0.04), t, 0.35); // spade pats
// round 1: a little wave
surf(ev.w1 - 0.45, 0.5, 0.12); fx.addMono(I.thud(110, 0.06), ev.w1, 0.9); fx.addMono(I.woodTick(1.3), ev.w1, 1); fx.addMono(I.noiseSweep(0.6, 3000, 600, { q: 0.8, pink: true }), ev.w1 + 0.01, 0.18);
// round 2: a bigger wave
surf(ev.w2 - 0.45, 0.5, 0.16); fx.addMono(I.thud(80, 0.1), ev.w2, 1); fx.addMono(I.woodTick(1.0), ev.w2, 1); fx.addMono(I.crash(9), ev.w2, 0.25); fx.addMono(I.noiseSweep(0.9, 3500, 400, { q: 0.7, pink: true }), ev.w2 + 0.01, 0.25);
[['E4', 0.2, 0.35], ['D#4', 0.2, 0.6], ['D4', 0.6, 0.85]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.w2 + o, 0.08));
// round 3: TEMBOK! the sand wall slams up
fx.addMono(I.thud(70, 0.12), ev.tembok, 1); fx.addMono(I.woodTick(0.9), ev.tembok, 1); fx.addMono(I.subBoom(0.6), ev.tembok, 0.35);
['C5', 'E5', 'G5'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.tembok + 0.04 + i * 0.06, 0.3));
// the giant rises
fx.addMono(I.noiseSweep(BEAT * 4, 150, 2500, { q: 0.9, shape: (x) => x * x, pink: true }), ev.rise, 0.22);
fx.addMono(I.subBoom(BEAT * 4, 40, 70), ev.rise, 0.3);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
for (let k = 0; k < 4; k++) fx.addMono(I.woodTick(1.6), ev.freeze + BEAT * (0.5 + k), 0.25); // tick... tick...
// SELAMAT! the wave crashes on the wall
fx.addMono(I.thud(60, 0.14), ev.selamat, 1); fx.addMono(I.woodTick(0.8), ev.selamat, 1); fx.addMono(I.crash(9), ev.selamat, 0.35); fx.addMono(I.subBoom(1), ev.selamat, 0.35);
fx.addMono(I.noiseSweep(1.2, 4000, 300, { q: 0.6, pink: true }), ev.selamat + 0.01, 0.3);
['C6', 'E6', 'G6', 'C7'].forEach((n, i) => fx.addMono(I.ting(m(n)), ev.selamat + 0.3 + i * 0.06, 0.1));
// the jump and PENYEK!
fx.addMono(I.whistle(0.4), ev.jump + 0.05, 0.12);
fx.addMono(I.thud(55, 0.16), ev.penyek, 1); fx.addMono(I.woodTick(0.8), ev.penyek, 1); fx.addMono(I.bwomp(), ev.penyek + 0.05, 0.3);
// the crab pops out, snip snip, then ADOI!
fx.addMono(I.pop(1600), ev.crab, 0.4);
for (let k = 0; k < 4; k++) fx.addMono(I.woodTick(2.2), ev.crab + BEAT * (1 + k * 0.5), 0.3);
fx.addMono(I.thud(100, 0.05), ev.adoi, 0.9); fx.addMono(I.woodTick(1.9), ev.adoi, 1); fx.addMono(I.boing(), ev.adoi + 0.03, 0.35);
[['G4', 0.25, 0.9], ['F#4', 0.25, 1.2], ['F4', 0.8, 1.5]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.adoi + o, 0.1));
fx.addMono(I.subBoom(1.2), ev.end, 0.4); fx.addMono(I.crash(9), ev.end, 0.25); fx.addMono(I.woodTick(1.2), ev.end, 0.6);
['C5', 'E5', 'G5', 'C6'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.end + i * 0.07, 0.4));
for (const b of sc.bubbles) fx.addMono(I.pop(2200), b.t0, 0.2);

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

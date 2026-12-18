// THE SONG (Tak Pedas Pun!): bouncy cartoon comedy with a hot-pepper twang; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const frozen = (t) => t >= ev.freeze && t < ev.gulp;

// drums: light in the intro, fuller each round, none in the freeze
const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (frozen(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); return; }
  if (s % 4 === 0) { drums.addMono(I.kick({ punch: 0.6 }), t, 0.7); kicks.push(t); }
  if (s % 4 === 2) drums.addMono(I.snare({ snap: 0.7 }), t, 0.3 + 0.05 * lvl);
  drums.addMono(I.hat(false, 20 + s), t, s % 2 ? 0.1 : 0.16, 0.25);
  if (lvl >= 3 && s % 2 === 1) drums.addMono(I.woodTick(1.2), t, 0.15, -0.3);
});
clock.eachStep(2, 13, 8, (t, b, s) => {
  if (frozen(t) || t >= ev.end + BEAT * 4) return;
  const c = sc.chordAt(t); if (!c) return;
  if (s % 2 === 0) bass.addMono(I.bass(c.bass + 12 + (s % 4 === 2 ? 7 : 0), BEAT * 0.4, { bright: 0.5 }), t, 0.55);
});
for (const c of sc.chords) {
  if (frozen(c.t0)) continue;
  clock.eachStep(0, 14, 4, (t) => { if (t >= c.t0 && t < c.t1 && !frozen(t)) for (const n of c.notes) keys.addMono(I.pluck(n, { decay: 0.18 }), t + BEAT * 0.5, 0.08); });
}
for (const n of sc.tune) { if (frozen(n.t)) continue; const x = I.pizz(n.midi); lead.addMono(x, n.t, 0.5); verb.addMono(x, n.t, 0.1); const y = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(y, n.t, 0.25); }

// fx
const whoosh = (t, d = 0.45, g = 0.25) => fx.addMono(I.noiseSweep(d, 800, 4000, { q: 1.2, pink: true }), t - d, g);
const chomp = (t, g) => { fx.addMono(I.woodTick(1.3), t, g); fx.addMono(I.thud(140, 0.05), t, g * 0.9); fx.addMono(I.pop(0.8), t + 0.12, g * 0.4); };
const splat = (t, g = 0.5) => { fx.addMono(I.thud(90, 0.08), t, g); fx.addMono(I.noiseSweep(0.12, 2500, 600, { q: 0.8, pink: true }), t, g * 0.6); };
const hiss = (t, d, g) => fx.addMono(I.noiseSweep(d, 5000, 7000, { q: 0.6 }), t, g); // steam
// order
fx.addMono(I.ting(m('E6')), ev.order, 0.2);
// round 1: chomp + a little 'boing' of heat
for (const e of sc.bites) whoosh(e - 0.02, 0.2, 0.12);
chomp(ev.round1, 0.9); fx.addMono(I.pulse(m('A5'), 0.3, { duty: 0.25, slide: 5 }), ev.round1 + BEAT, 0.08);
// the ladle flies (round 2)
whoosh(T(3, 2.9), 0.4, 0.2); splat(T(3, 3), 0.6);
chomp(ev.round2, 0.95); fx.addMono(I.snare({ snap: 0.8 }), ev.round2, 0.25);
for (let t = ev.round2 + BEAT; t < ev.round3 - BEAT; t += BEAT * 2) hiss(t, BEAT * 1.4, 0.06); // ears steaming, kettle-style
fx.addMono(I.pulse(m('C6'), BEAT * 1.6, { duty: 0.25, slide: 7 }), ev.round2 + BEAT, 0.05);
// the chilli flies (round 3), then FIRE
whoosh(T(5, 2.9), 0.4, 0.2); fx.addMono(I.pop(1.3), T(5, 3), 0.4);
fx.addMono(I.thud(60, 0.15), ev.round3, 1); fx.addMono(I.woodTick(0.9), ev.round3, 1); fx.addMono(I.crash(9), ev.round3, 0.3); fx.addMono(I.subBoom(1.0), ev.round3, 0.4);
for (let t = ev.round3 + 0.05; t < ev.freeze - 0.35; t += 0.3) fx.addMono(I.noiseSweep(0.4, 400, 1600, { q: 0.7, pink: true }), t, 0.18); // the roar of the fire
fx.addMono(I.noiseSweep(BEAT * 2, 300, 4000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7, 1.5), 0.15);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6); // freeze
// GLUP GLUP
fx.addMono(I.thud(120, 0.06), ev.gulp, 0.9); fx.addMono(I.woodTick(1.4), ev.gulp, 0.8);
for (let i = 0; i < 4; i++) fx.addMono(I.pulse(m('C4') + i * 2, 0.1, { duty: 0.5, slide: -4 }), ev.gulp + 0.15 + i * BEAT * 0.5, 0.12);
// PANAS!! a kettle whistle + a big steam burst
fx.addMono(I.thud(60, 0.15), ev.hot, 1); fx.addMono(I.woodTick(0.8), ev.hot, 0.9); fx.addMono(I.crash(9), ev.hot, 0.3);
fx.addMono(I.whistle(0.8), ev.hot + 0.05, 0.18); hiss(ev.hot, 0.9, 0.2);
// ADIK?! calm little music-box shrug
fx.addMono(I.woodTick(1.6), ev.adik, 0.9); fx.addMono(I.thud(130, 0.05), ev.adik, 0.7);
['E6', 'C6', 'G5'].forEach((n, i) => fx.addMono(I.musicBox(m(n)), ev.adik + BEAT * (1 + i * 0.5), 0.2));
[['G4', 0.25, 0], ['F#4', 0.25, 0.3], ['F4', 0.7, 0.6]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.adik + BEAT * 2.6 + o, 0.12)); // wah wah wah
fx.addMono(I.subBoom(1.2), ev.end, 0.4); fx.addMono(I.crash(9), ev.end, 0.25); fx.addMono(I.woodTick(1.2), ev.end, 0.6);
['A4', 'C5', 'E5', 'A5'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.end + i * 0.07, 0.4));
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

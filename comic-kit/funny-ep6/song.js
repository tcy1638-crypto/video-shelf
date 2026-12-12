// THE SONG (Nyamuk Malam): bouncy cartoon comedy; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const frozen = (t) => t >= ev.freeze && t < ev.sedap;

// drums: light in round 1, fuller each round, none in the freeze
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
// bass: bouncy root-fifth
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
const wob = (t, n) => { for (let i = 0; i < n; i++) fx.addMono(I.bwomp(), t + i * BEAT * 0.5, 0.3 - i * 0.04); };
// the mosquito's whine: a thin buzzing sweep whenever it flies near
const buzz = (t, d, g) => fx.addMono(I.noiseSweep(d, 2400, 3200, { q: 18 }), t, g);
for (const e of [ev.round1, ev.round2, ev.round3]) buzz(e - BEAT * 1.6, BEAT * 1.4, 0.10);
buzz(T(0, 1), BEAT * 2, 0.07); buzz(T(10) + 0.02, BEAT * 3, 0.10);
fx.addMono(I.thud(140, 0.05), ev.round1, 0.8); fx.addMono(I.woodTick(1.6), ev.round1, 0.7); wob(ev.round1, 1); // PAP!
fx.addMono(I.thud(55, 0.15), ev.round2, 0.8); fx.addMono(I.woodTick(1.0), ev.round2, 0.6); fx.addMono(I.subBoom(0.9), ev.round2, 0.4); fx.addMono(I.glass ? I.glass() : I.crash(5), ev.round2 + 0.22, 0.2); wob(ev.round2, 2); // pillow + lamp
fx.addMono(I.woodTick(0.9), ev.round3, 0.8); fx.addMono(I.thud(50, 0.2), ev.round3, 0.6); fx.addMono(I.crash(5), ev.round3, 0.2);
for (let i = 0; i < 6; i++) fx.addMono(I.noiseSweep(0.06, 5000, 2000, { q: 3 }), ev.round3 + i * 0.09, 0.25); // zzzapp crackle
wob(ev.round3, 3);
fx.addMono(I.noiseSweep(BEAT * 4, 300, 5000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7), 0.25);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.5);
buzz(ev.freeze + 0.15, BEAT * 3, 0.09);
fx.addMono(I.crash(9), ev.sedap, 0.3); fx.addMono(I.subBoom(1), ev.sedap, 0.4); fx.addMono(I.woodTick(1.2), ev.sedap, 0.6);
fx.addMono(I.woodTick(1.5), ev.eat, 0.7); fx.addMono(I.thud(80, 0.08), ev.eat, 0.6); fx.addMono(I.bwomp(), ev.eat + 0.05, 0.4); // DALAM?!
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

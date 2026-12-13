// THE SONG (Perang Aircond): bouncy cartoon comedy; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const frozen = (t) => t >= ev.freeze && t < ev.bill;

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
const wob = (t, n) => { for (let i = 0; i < n; i++) fx.addMono(I.bwomp(), t + i * BEAT * 0.5, 0.3 - i * 0.04); };
const beep = (t, g = 0.22) => fx.addMono(I.pulse(m('A6'), 0.09, { duty: 0.5 }), t, g);
const wind = (t, d, g, f0 = 4500, f1 = 1200) => fx.addMono(I.noiseSweep(d, f0, f1, { q: 0.9, pink: true }), t, g);
// the remote beeps a beat before each round, then the blast lands on the downbeat
for (const e of [ev.round1, ev.round2, ev.round3]) beep(e - BEAT);
beep(ev.round3 - BEAT * 0.5);
fx.addMono(I.thud(120, 0.05), ev.round1, 0.8); fx.addMono(I.woodTick(1.6), ev.round1, 0.7); wind(ev.round1, 1.2, 0.35); wob(ev.round1, 1); // BRRR!
fx.addMono(I.thud(60, 0.12), ev.round2, 0.8); fx.addMono(I.woodTick(1.0), ev.round2, 0.6); fx.addMono(I.subBoom(0.9), ev.round2, 0.35);
fx.addMono(I.noiseSweep(1.0, 3000, 5000, { q: 2 }), ev.round2 + 0.1, 0.08); wob(ev.round2, 2); // PANASSS! sizzle
fx.addMono(I.woodTick(0.9), ev.round3, 0.8); fx.addMono(I.thud(50, 0.2), ev.round3, 0.6); fx.addMono(I.glass(3), ev.round3 + 0.05, 0.3);
wind(ev.round3, 1.6, 0.45, 6000, 800); wob(ev.round3, 3); // 16°C, ice block
fx.addMono(I.noiseSweep(BEAT * 4, 300, 5000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7), 0.22);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.5); fx.addMono(I.paperFwip(0.4, 3), ev.freeze + 0.05, 0.3); // the bill lands
fx.addMono(I.crash(9), ev.bill, 0.3); fx.addMono(I.subBoom(1), ev.bill, 0.45); fx.addMono(I.woodTick(1.2), ev.bill, 0.6); fx.addMono(I.bwomp(), ev.bill + 0.1, 0.35);
beep(ev.bill + 0.3, 0.18); fx.addMono(I.pulse(m('E6'), 0.25, { duty: 0.5, slide: -12 }), ev.bill + 0.4, 0.12); // aircond powers down
fx.addMono(I.tvClick(), ev.fan, 0.6); fx.addMono(I.woodTick(1.5), ev.fan, 0.7); fx.addMono(I.thud(80, 0.08), ev.fan, 0.6);
for (let t = ev.fan + 0.1; t < ev.end - 0.2; t += 0.5) fx.addMono(I.noiseSweep(0.55, 500, 520, { q: 3, pink: true }), t, 0.05); // the fan's hum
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

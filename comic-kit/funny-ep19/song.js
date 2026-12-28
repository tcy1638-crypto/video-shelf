// THE SONG (Kedai Gunting!): bouncy barber-shop comedy; the clipper snips, the TV crowd swells, every ZZZT on the hits, the mirror,
// the freeze, the shiny TING, the boing and the camera KLIK are events from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.stand) || (t >= ev.smug && t < ev.smug + BEAT * 2);

const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); if (s === 0) drums.addMono(I.woodTick(0.8), t, 0.12); return; }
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
// "Kemas sikit je": the cape whips on
fx.addMono(I.paperFwip(0.9), T(0, 1), 0.3);
// gentle trims between rounds: a short clipper buzz + a snip
for (const t of sc.snips) { fx.addMono(I.pulse(m('A2'), 0.12, { duty: 0.3 }), t, 0.05); fx.addMono(I.woodTick(2.4), t, 0.12); }
// each TV moment: the crowd swells on the 2 beats before (ending a beat early), then ON the hit the barber jumps + ZZZT!
for (const R of sc.rounds) {
  fx.addMono(I.noiseSweep(BEAT * 1.4, 600, 2400, { q: 0.6, pink: true }), R.t - BEAT * 2, 0.05 + 0.02 * R.lvl);
  fx.addMono(I.thud(140 - 20 * R.lvl, 0.05), R.t, 0.8); fx.addMono(I.woodTick(1.6), R.t, 1);
  fx.addMono(I.pulse(m('A1'), 0.25 + 0.15 * R.lvl, { duty: 0.25 }), R.t + 0.02, 0.18); fx.addMono(I.pulse(m('A2'), 0.25 + 0.15 * R.lvl, { duty: 0.4 }), R.t + 0.02, 0.1);
  if (R.lvl === 1) fx.addMono(I.noiseSweep(0.8, 1800, 500, { q: 0.6, pink: true }), R.t + 0.1, 0.12); // the crowd: ohhh
  if (R.lvl === 2) fx.addMono(I.whistle(0.4), R.t + 0.05, 0.25); // referee whistle
  if (R.lvl === 3) { fx.addMono(I.crash(9), R.t, 0.25); fx.addMono(I.subBoom(0.8), R.t, 0.35); fx.addMono(I.noiseSweep(1.6, 900, 3500, { q: 0.4, pink: true }), R.t + 0.05, 0.2); }
}
// SIAP! the mirror comes up
fx.addMono(I.paperFwip(0.8), ev.siap, 0.3); fx.addMono(I.bell(1760, 0.3, 1.4), ev.siap, 0.15); fx.addMono(I.woodTick(1.4), ev.siap, 0.6);
// the freeze: record scratch
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
// BOTAK?! the reveal: a shiny TING on the bald head
fx.addMono(I.thud(100, 0.07), ev.stand, 1); fx.addMono(I.woodTick(1.9), ev.stand, 1);
fx.addMono(I.ting(m('E7')), ev.stand + 0.05, 0.2); fx.addMono(I.bell(2637, 0.4, 1.2), ev.stand + 0.05, 0.12);
// ADIK?! the little brother jumps up
fx.addMono(I.boing(), ev.kawan, 0.25); fx.addMono(I.thud(120, 0.05), ev.kawan, 0.8); fx.addMono(I.woodTick(1.2), ev.kawan, 0.8);
// KLIK! the family photo
fx.addMono(I.tvClick(), ev.smug, 0.8); fx.addMono(I.woodTick(2.2), ev.smug, 1); fx.addMono(I.thud(110, 0.05), ev.smug, 0.6);
fx.addMono(I.noiseSweep(0.3, 5000, 2000, { q: 0.6, pink: true }), ev.smug, 0.12);
[['G4', 0.25, 0.6], ['F#4', 0.25, 0.9], ['F4', 0.8, 1.2]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.smug + o, 0.08));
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

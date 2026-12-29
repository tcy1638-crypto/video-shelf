// THE SONG (Bakar Satay!): bouncy backyard comedy; the fan flaps, PUFF, the big ASAP whoomph, the fan switch + WHOOSH, the mirror-bright
// SIAP, the freeze scratch, the MENTAH sad trombone, the PAK CIK ding, the midnight fireworks: every one an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.stand) || (t >= ev.stand && t < ev.stand + BEAT * 2);

const kicks = [];
clock.eachStep(0, 12, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); if (s === 0) drums.addMono(I.woodTick(0.8), t, 0.12); return; }
  if (s % 4 === 0) { drums.addMono(I.kick({ punch: 0.6 }), t, 0.7); kicks.push(t); }
  if (s % 4 === 2) drums.addMono(I.snare({ snap: 0.7 }), t, 0.3 + 0.05 * lvl);
  drums.addMono(I.hat(false, 20 + s), t, s % 2 ? 0.1 : 0.16, 0.25);
  if (lvl >= 3 && s % 2 === 1) drums.addMono(I.woodTick(1.2), t, 0.15, -0.3);
});
clock.eachStep(2, 12, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const c = sc.chordAt(t); if (!c) return;
  if (s % 2 === 0) bass.addMono(I.bass(c.bass + 12 + (s % 4 === 2 ? 7 : 0), BEAT * 0.4, { bright: 0.5 }), t, 0.55);
});
for (const c of sc.chords) clock.eachStep(0, 13, 4, (t) => { if (t >= c.t0 && t < c.t1 && !quiet(t)) for (const n of c.notes) keys.addMono(I.pluck(n, { decay: 0.18 }), t + BEAT * 0.5, 0.08); });
for (const n of sc.tune) { if (quiet(n.t)) continue; const x = I.pizz(n.midi); lead.addMono(x, n.t, 0.5); verb.addMono(x, n.t, 0.1); const y = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(y, n.t, 0.25); }

// ---------- fx ----------
// the wet charcoal hisses quietly now and then
for (let t = 0.5; t < ev.siap; t += 2.3) fx.addMono(I.noiseSweep(0.9, 2500, 4000, { q: 0.5, pink: true }), t, 0.025);
// fan flaps on the 8ths before each round (ending before the hit)
for (const f of sc.flaps) fx.addMono(I.paperFwip(f.lvl === 2 ? 0.6 : 1.0), f.t, f.lvl === 2 ? 0.28 : 0.18);
for (const R of sc.rounds) {
  fx.addMono(I.thud(150 - 25 * R.lvl, 0.05), R.t, 0.8); fx.addMono(I.woodTick(1.6), R.t, 1);
  if (R.lvl === 1) { fx.addMono(I.pop(900), R.t, 0.5); fx.addMono(I.noiseSweep(0.5, 1200, 400, { q: 0.6, pink: true }), R.t + 0.02, 0.18); fx.addMono(I.pulse(m('E4'), 0.12, { duty: 0.3 }), R.t + 0.35, 0.06); fx.addMono(I.pulse(m('E4'), 0.12, { duty: 0.3 }), R.t + 0.6, 0.06); }
  if (R.lvl === 2) { fx.addMono(I.subBoom(0.6), R.t, 0.4); fx.addMono(I.noiseSweep(1.2, 900, 250, { q: 0.5, pink: true }), R.t + 0.02, 0.3); fx.addMono(I.bwomp(), R.t + 0.1, 0.12); }
  if (R.lvl === 3) { fx.addMono(I.tvClick(), R.t, 0.7); fx.addMono(I.crash(9), R.t, 0.22); fx.addMono(I.noiseSweep(1.6, 500, 3200, { q: 0.4, pink: true }), R.t + 0.04, 0.3); fx.addMono(I.pulse(m('A2'), 1.6, { duty: 0.4 }), R.t + 0.05, 0.04); }
}
fx.addMono(I.pop(1400), ev.fan, 0.3);
// SIAP!
fx.addMono(I.bell(1760, 0.3, 1.4), ev.siap, 0.15); fx.addMono(I.woodTick(1.4), ev.siap, 0.6);
// freeze: record scratch
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
// MENTAH?! a sad trombone
fx.addMono(I.thud(100, 0.07), ev.stand, 1); fx.addMono(I.woodTick(1.9), ev.stand, 1);
[['G3', 0.3, 0.15], ['F#3', 0.3, 0.5], ['F3', 0.3, 0.85], ['E3', 0.9, 1.2]].forEach(([n, d, o]) => fx.addMono(I.brassNote(m(n), d), ev.stand + o, 0.25));
// PAK CIK! the plate of real satay
fx.addMono(I.thud(120, 0.05), ev.kawan, 0.8); fx.addMono(I.woodTick(1.2), ev.kawan, 0.8); fx.addMono(I.ting(m('C7')), ev.kawan + 0.04, 0.2);
// BOOM! midnight fireworks
for (const f of sc.fireworks) { fx.addMono(I.launchWhistle(f.launch * 0.8, f.seed), f.t - f.launch, 0.05); fx.addMono(I.fireworkBurst(f.seed, f.size), f.t, 0.5); }
fx.addMono(I.thud(90, 0.08), ev.smug, 1); fx.addMono(I.woodTick(1.5), ev.smug, 0.9); fx.addMono(I.subBoom(0.8), ev.smug, 0.4);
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

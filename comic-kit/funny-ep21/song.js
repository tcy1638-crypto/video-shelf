// THE SONG (Main Wau!): bouncy padang comedy; a falling whistle into BUKK, wind gusts before each bigger round, the TARIK zip, the
// TERBANG rising whoosh, the SIAP bell, the freeze scratch, the PUTUS snap + puddle splash + sad trombone, the PLASTIK ding and the
// ALAMAK bwomp: every one an event from score.js.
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
// a breezy wind bed now and then
for (let t = 0.5; t < ev.stand; t += 2.3) fx.addMono(I.noiseSweep(1.4, 600, 1400, { q: 0.4, pink: true, shape: (x) => Math.sin(Math.PI * x) }), t, 0.03);
// round 1: the kite whistles down onto his head (ends before the hit)
fx.addMono(I.pulse(m('C6'), BEAT * 0.9, { duty: 0.4, slide: -0.6 }), ev.r1 - BEAT, 0.05);
// gusts on the 8ths before rounds 2 + 3
for (const g of sc.gusts) fx.addMono(I.paperFwip(g.lvl === 3 ? 0.6 : 0.9), g.t, g.lvl === 3 ? 0.3 : 0.2);
for (const R of sc.rounds) {
  fx.addMono(I.thud(150 - 25 * R.lvl, 0.05), R.t, 0.8); fx.addMono(I.woodTick(1.6), R.t, 1);
  if (R.lvl === 1) { fx.addMono(I.pop(700), R.t, 0.5); fx.addMono(I.pulse(m('E4'), 0.12, { duty: 0.3 }), R.t + 0.35, 0.06); fx.addMono(I.pulse(m('C4'), 0.12, { duty: 0.3 }), R.t + 0.6, 0.06); }
  if (R.lvl === 2) { fx.addMono(I.noiseSweep(0.5, 800, 3000, { q: 0.6, pink: true }), R.t + 0.02, 0.3); fx.addMono(I.pulse(m('G4'), 0.4, { duty: 0.3, slide: 0.8 }), R.t + 0.03, 0.05); fx.addMono(I.pop(1800), R.t + 0.35, 0.3); }
  if (R.lvl === 3) { fx.addMono(I.crash(9), R.t, 0.22); fx.addMono(I.noiseSweep(1.6, 400, 3500, { q: 0.4, pink: true }), R.t + 0.04, 0.35); fx.addMono(I.pulse(m('C5'), 0.9, { duty: 0.4, slide: 1.0 }), R.t + 0.05, 0.05); }
}
fx.addMono(I.pop(1400), ev.wau, 0.3); fx.addMono(I.pop(1100), sc.T(3, 2), 0.25);
// SIAP!
fx.addMono(I.bell(1760, 0.3, 1.4), ev.siap, 0.15); fx.addMono(I.woodTick(1.4), ev.siap, 0.6);
// freeze: record scratch
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
// PUTUS?! the string snaps, then the puddle splash and a sad trombone
fx.addMono(I.thud(100, 0.07), ev.stand, 1); fx.addMono(I.woodTick(1.9), ev.stand, 1);
fx.addMono(I.thud(80, 0.1), ev.stand + 0.22, 0.8); fx.addMono(I.noiseSweep(0.6, 2500, 500, { q: 0.5, pink: true }), ev.stand + 0.23, 0.3);
[['G3', 0.3, 0.55], ['F#3', 0.3, 0.85], ['F3', 0.3, 1.15], ['E3', 0.8, 1.45]].forEach(([n, d, o]) => fx.addMono(I.brassNote(m(n), d), ev.stand + o, 0.25));
// PLASTIK?! a bright ding
fx.addMono(I.thud(120, 0.05), ev.kawan, 0.8); fx.addMono(I.woodTick(1.2), ev.kawan, 0.8); fx.addMono(I.ting(m('C7')), ev.kawan + 0.04, 0.2);
// ALAMAK! the wau lands on his head
fx.addMono(I.thud(90, 0.08), ev.smug, 1); fx.addMono(I.woodTick(1.5), ev.smug, 0.9); fx.addMono(I.bwomp(), ev.smug + 0.05, 0.15);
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

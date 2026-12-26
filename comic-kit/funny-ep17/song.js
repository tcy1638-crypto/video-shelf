// THE SONG (Makan Lagi!): bouncy Raya comedy; the three dish plonks, the chews, the big gulp, the stack of plates, the BOING, the door
// and the sad trombone are events from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.stand) || (t >= ev.smug && t < ev.smug + BEAT * 2); // freeze + the facepalm

const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); if (s === 0) drums.addMono(I.tabla ? I.woodTick(0.8) : I.woodTick(0.8), t, 0.12); return; }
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
// each round: a little whoosh as the dish lifts, then the PLONK on the table, bigger each time
for (const r of sc.rounds) {
  fx.addMono(I.paperFwip(0.4 + 0.2 * r.lvl), r.t0, 0.2);
  fx.addMono(I.thud(140 - 25 * r.lvl, 0.05 + 0.03 * r.lvl), r.hit, 0.6 + 0.15 * r.lvl);
  fx.addMono(I.woodTick(1.6 - 0.2 * r.lvl), r.hit, 1);
  if (r.lvl >= 2) fx.addMono(I.glass ? I.bell(1800, 0.08, 1.4) : I.pop(1800), r.hit + 0.02, 0.25);
  if (r.lvl === 3) { fx.addMono(I.crash(9), r.hit, 0.22); fx.addMono(I.subBoom(0.8), r.hit, 0.35); }
  fx.addMono(I.boing ? I.boing() : I.pop(900), r.hit + 0.05, 0.12 + 0.05 * r.lvl); // the belly inflates
}
// chewing: soft mouth pops (nom nom)
for (const t of sc.chews) fx.addMono(I.pop(t >= ev.chomp ? 700 : 500), t, 0.18);
// HABIS! the gulp + plates clatter
fx.addMono(I.bwomp(), ev.habis - BEAT * 0.5, 0.25);
fx.addMono(I.thud(110, 0.06), ev.habis, 0.8); fx.addMono(I.woodTick(1.4), ev.habis, 0.9);
for (let k = 0; k < 6; k++) fx.addMono(I.bell(2600 + 180 * k, 0.04, 1.8), ev.habis + 0.02 + k * 0.05, 0.12);
// the freeze: record scratch + a belly rumble
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
fx.addMono(I.noiseSweep(BEAT * 2.5, 60, 180, { q: 2, pink: true }), ev.freeze + BEAT * 0.8, 0.18); // grumble
// BOING! he stands
fx.addMono(I.boing(), ev.stand, 0.5); fx.addMono(I.thud(100, 0.05), ev.stand, 0.9); fx.addMono(I.woodTick(1.1), ev.stand, 1);
// the friend bursts through the door
fx.addMono(I.thud(70, 0.1), ev.kawan, 1); fx.addMono(I.woodTick(0.9), ev.kawan, 1); fx.addMono(I.subBoom(0.6), ev.kawan, 0.3);
// ALAMAK! the jar lands, he flops back down, sad trombone
fx.addMono(I.paperFwip(0.5), ev.smug - BEAT * 1.5, 0.2);
fx.addMono(I.thud(120, 0.05), ev.smug, 0.9); fx.addMono(I.woodTick(1.9), ev.smug, 1); fx.addMono(I.bell(2000, 0.06, 1.4), ev.smug + 0.01, 0.2);
[['G4', 0.25, 0.9], ['F#4', 0.25, 1.2], ['F4', 0.8, 1.5]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.smug + o, 0.1));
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

// THE SONG (Monyet Curi): bouncy cartoon comedy; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const frozen = (t) => t >= ev.freeze && t < ev.win;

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
const whoosh = (t, d = 0.45, g = 0.25) => fx.addMono(I.noiseSweep(d, 800, 4000, { q: 1.2, pink: true }), t - d, g);
const ook = (t, g = 0.2) => { fx.addMono(I.pulse(m('A5'), 0.08, { duty: 0.3, slide: 5 }), t, g); fx.addMono(I.pulse(m('D6'), 0.1, { duty: 0.3, slide: -4 }), t + 0.11, g); };
const crunch = (t, g) => { for (let i = 0; i < 4; i++) fx.addMono(I.noiseSweep(0.05, 3500 - i * 400, 1800, { q: 1.5 }), t + i * 0.07, g); };
// the monkey swoops down a beat before each round and snatches on the downbeat
for (const e of [ev.round1, ev.round2, ev.round3]) { whoosh(e); ook(e - BEAT * 1.5, 0.12); }
fx.addMono(I.thud(120, 0.05), ev.round1, 0.8); fx.addMono(I.woodTick(1.6), ev.round1, 0.7); fx.addMono(I.pop(1.4), ev.round1 + 0.02, 0.4); wob(ev.round1, 1); // SAMBAR!
fx.addMono(I.thud(80, 0.08), ev.round2, 0.8); fx.addMono(I.woodTick(1.2), ev.round2, 0.7); crunch(ev.round2 + 0.05, 0.35); wob(ev.round2, 2); // KRUP KRUP!
for (let t = ev.round2 + 0.7; t < ev.round3 - BEAT * 1.5; t += BEAT) crunch(t, 0.12); // munching up in the tree
fx.addMono(I.woodTick(0.9), ev.round3, 0.8); fx.addMono(I.thud(60, 0.12), ev.round3, 0.7); fx.addMono(I.boing(), ev.round3 + 0.05, 0.3); // TARIK!
for (let t = ev.round3 + BEAT; t < ev.freeze - 0.4; t += BEAT) { fx.addMono(I.noiseSweep(0.2, 400, 900, { q: 3 }), t, 0.12); if ((t - ev.round3) / BEAT % 2 < 1) ook(t, 0.08); } // the tug, strain
fx.addMono(I.noiseSweep(BEAT * 4, 300, 5000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7), 0.2);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6); // freeze
for (let i = 0; i < 4; i++) fx.addMono(I.pizz(m('E5') + (i % 2 ? 3 : 0)), ev.freeze + BEAT * (0.5 + i), 0.18); // the baby tiptoes in the silence
fx.addMono(I.crash(9), ev.win, 0.3); fx.addMono(I.woodTick(1.2), ev.win, 0.6); fx.addMono(I.thud(90, 0.08), ev.win, 0.6); whoosh(ev.win + 0.45, 0.4, 0.15); // MENANG!
fx.addMono(I.pop(0.8), ev.empty, 0.5); fx.addMono(I.woodTick(1.0), ev.empty, 0.7); fx.addMono(I.thud(70, 0.1), ev.empty, 0.6); // the lid pops
fx.addMono(I.pulse(m('G4'), 0.25, { duty: 0.5, slide: -1 }), ev.empty + 0.3, 0.14); fx.addMono(I.pulse(m('F#4'), 0.25, { duty: 0.5, slide: -1 }), ev.empty + 0.6, 0.14); fx.addMono(I.pulse(m('F4'), 0.7, { duty: 0.5, slide: -3 }), ev.empty + 0.9, 0.14); // wah wah wah
fx.addMono(I.woodTick(1.4), ev.reveal, 0.6); ook(ev.reveal + 0.1, 0.2); ook(ev.reveal + BEAT * 2, 0.15);
for (let t = ev.reveal + BEAT; t < ev.end - 0.3; t += BEAT) crunch(t, 0.1);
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

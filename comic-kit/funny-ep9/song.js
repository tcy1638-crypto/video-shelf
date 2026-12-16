// THE SONG (Sikit Je, Mak Cik): bouncy cartoon comedy; every SFX is an event from score.js.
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
const clank = (t, g) => { fx.addMono(I.ting(m('E6')), t, g); fx.addMono(I.woodTick(2), t, g); };
// a ladle of rice: whoosh through the air, then a wet PAP on the plate
const pap = (t, g, p = 1) => { fx.addMono(I.thud(110 * p, 0.06), t, g); fx.addMono(I.woodTick(1.3 * p), t, g * 0.85); fx.addMono(I.noiseSweep(0.07, 3000, 900, { q: 0.8 }), t, g * 0.4); };
for (const e of [ev.round1, ev.more]) { clank(e - BEAT * 1.5, 0.12); whoosh(e, 0.3, 0.2); }
pap(ev.round1, 0.85); wob(ev.round1 + 0.04, 1);
clank(ev.round2 - BEAT * 1.5, 0.12); whoosh(ev.round2, 0.3, 0.2);
ev.flings.forEach((t, i) => pap(t, 0.85, 1 + i * 0.15)); wob(ev.flings[2] + 0.04, 2); // PAP PAP PAP!
// round 3: the whole pot, a bang and then a long rattle of rice
fx.addMono(I.woodTick(0.9), ev.round3, 0.85); fx.addMono(I.thud(60, 0.14), ev.round3, 0.8); fx.addMono(I.boing(), ev.round3 + 0.05, 0.3); clank(ev.round3 + 0.02, 0.2);
fx.addMono(I.noiseSweep(ev.poured - ev.round3, 2600, 1400, { q: 0.6, pink: true }), ev.round3 + 0.1, 0.16);
for (let t = ev.round3 + BEAT, i = 0; t < ev.poured; t += BEAT * 0.5, i++) fx.addMono(I.pizz(m('C4') + i * 2), t, 0.22); // the tower climbs
fx.addMono(I.noiseSweep(BEAT * 2, 300, 4000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7, 1.5), 0.15);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6); // freeze
fx.addMono(I.noiseSweep(BEAT * 1.6, 1800, 700, { q: 3 }), ev.freeze + BEAT * 0.4, 0.06); clank(ev.papadom, 0.35); // one papadom floats down: tik
fx.addMono(I.crash(9), ev.win, 0.3); fx.addMono(I.woodTick(1.2), ev.win, 0.6); fx.addMono(I.thud(90, 0.08), ev.win, 0.6); // HABIS!
fx.addMono(I.pulse(m('G2'), 0.35, { duty: 0.5, slide: -4 }), ev.win + BEAT, 0.2); // burp
pap(ev.more, 0.9);
fx.addMono(I.pulse(m('G4'), 0.25, { duty: 0.5, slide: -1 }), ev.more + 0.5, 0.12); fx.addMono(I.pulse(m('F#4'), 0.25, { duty: 0.5, slide: -1 }), ev.more + 0.8, 0.12); fx.addMono(I.pulse(m('F4'), 0.6, { duty: 0.5, slide: -3 }), ev.more + 1.1, 0.12); // wah wah wah
for (let i = 0; i < 6; i++) { fx.addMono(I.thud(120 + i * 12, 0.05), ev.reveal + i * BEAT * 0.5, i ? 0.4 : 0.8); fx.addMono(I.woodTick(1.2 + i * 0.12), ev.reveal + i * BEAT * 0.5, i ? 0.3 : 0.7); } // packets stack up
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

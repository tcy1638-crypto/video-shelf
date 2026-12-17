// THE SONG (WiFi Hilang): bouncy cartoon comedy; every SFX is an event from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const frozen = (t) => t >= ev.freeze && t < ev.fall;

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
const beeps = (t, n, g = 0.16) => { for (let i = 0; i < n; i++) fx.addMono(I.pulse(m('C6') + i * 4, 0.09, { duty: 0.25 }), t + i * 0.1, g); }; // one beep per signal bar
const lose = (t) => { fx.addMono(I.pulse(m('E5'), 0.14, { duty: 0.5 }), t, 0.12); fx.addMono(I.pulse(m('A4'), 0.3, { duty: 0.5, slide: -3 }), t + 0.15, 0.12); };
const land = (t, g, p = 1) => { fx.addMono(I.woodTick(1.1 * p), t, g); fx.addMono(I.thud(100 * p, 0.07), t, g * 0.9); };
lose(ev.lost); lose(ev.drop1); lose(ev.drop2);
for (const e of [ev.round1, ev.round2]) { fx.addMono(I.boing(), e - BEAT * 0.9, 0.2); whoosh(e - 0.03, 0.25, 0.16); } // he jumps, the furniture slides in
land(ev.round1, 0.9); beeps(ev.round1 + BEAT, 1);
land(ev.round2, 0.95, 0.85); beeps(ev.round2 + BEAT, 2);
whoosh(ev.round3 - 0.03, 0.3, 0.2);
fx.addMono(I.thud(70, 0.12), ev.round3, 0.9); fx.addMono(I.woodTick(0.8), ev.round3, 1); fx.addMono(I.snare({ snap: 0.8 }), ev.round3, 0.3); beeps(ev.round3 + BEAT * 1.3, 3);
for (let t = ev.wobble, i = 0; t < ev.freeze - BEAT; t += BEAT * 0.5, i++) fx.addMono(I.woodTick(0.7 + (i % 2) * 0.2), t, 0.25 + i * 0.03); // the tower creaks
fx.addMono(I.noiseSweep(BEAT * 2, 300, 4000, { q: 1.2, shape: (x) => x * x, pink: true }), T(7, 1.5), 0.15);
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6); // freeze
fx.addMono(I.pulse(m('C6'), BEAT * 1.4, { duty: 0.5, slide: -9 }), ev.cicak - BEAT * 1.4, 0.05); fx.addMono(I.ting(m('E6')), ev.cicak, 0.3); fx.addMono(I.woodTick(2), ev.cicak, 0.4); // one tiny cicak: tik
// GEDEBUK! everything comes down
fx.addMono(I.thud(50, 0.2), ev.fall, 1); fx.addMono(I.woodTick(0.7), ev.fall, 0.9); fx.addMono(I.crash(9), ev.fall, 0.35);
for (let i = 0; i < 5; i++) { fx.addMono(I.woodTick(0.8 + i * 0.2), ev.fall + 0.14 + i * 0.1, 0.45 - i * 0.07); }
fx.addMono(I.ting(m('A5')), ev.fall + BEAT * 1.5, 0.22); // the tin lid settles
for (let i = 0; i < 4; i++) fx.addMono(I.musicBox(m('E6') + (i % 2) * 2), ev.fall + BEAT * (1.5 + i * 0.5), 0.12); // birds round his head
fx.addMono(I.woodTick(1.4), ev.plug, 0.9); fx.addMono(I.thud(110, 0.06), ev.plug, 0.7); fx.addMono(I.ting(m('G5')), ev.plug, 0.2);
fx.addMono(I.tvClick(), ev.back, 0.5); beeps(ev.back + 0.04, 4, 0.14); // plugged in again: four bars
fx.addMono(I.thud(80, 0.1), ev.dead, 0.9); fx.addMono(I.woodTick(1), ev.dead, 0.8);
[['G4', 0.25, 0], ['F#4', 0.25, 0.3], ['F4', 0.7, 0.6]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.dead + 0.25 + o, 0.13)); // wah wah wah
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

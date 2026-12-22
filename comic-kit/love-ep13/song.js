// THE SONG (Payung Boy Part 13): a garden music box, heartbeats, a ring sparkle, a mango PLOK!, thunder and rain, then the warm theme
// under the umbrella; every effect is tied to score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// birds in the garden, then rain
for (let i = 0; i < 6; i++) { const t = 0.3 + i * 0.7; if (t < ev.hujan) amb.addMono(I.ting(m(['E7', 'G7'][i % 2])), t, 0.03); }
for (let t = ev.hujan; t < DURATION - 1.5; t += 0.5) amb.addMono(I.noiseSweep(0.7, 3000, 5000, { q: 0.4, shape: () => 1 }), t, 0.04);

const hush = (t) => t >= T(4) && t < ev.hujan + BEAT * 2; // the PLOK and the dazed beat after it
for (const c of sc.chords) {
  const warm = c.t0 >= ev.payung;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(3)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.11); } // pacing pizzicato
  if (c.t0 >= T(6)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
clock.eachStep(7, 9, 8, (t, b, s) => {
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.5); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.12);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.12, 0.3);
});

// ---------- fx ----------
for (const t of sc.heartbeats) fx.addMono(I.heartbeat(), t, 0.55);
// DAH SARUNG! a bright sparkle
fx.addMono(I.woodTick(1.8), ev.ring, 0.9); fx.addMono(I.thud(140, 0.04), ev.ring, 0.6);
['C6', 'E6', 'G6', 'C7', 'E7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.ring + 0.05 + i * 0.07, 0.3); verb.addMono(b, ev.ring + i * 0.07, 0.25); });
// he jumps: boing; the branch shakes; the mango falls (a short whistle down)
fx.addMono(I.pulse(m('C5'), 0.3, { duty: 0.3, slide: 12 }), ev.jump, 0.08); fx.addMono(I.paperFwip(1.2), ev.jump + BEAT * 0.5, 0.4);
fx.addMono(I.pulse(m('E6'), ev.plok - ev.jump - BEAT * 0.6, { duty: 0.5, slide: -10 }), ev.jump + BEAT * 0.6, 0.05);
// PLOK!
fx.addMono(I.thud(150, 0.05), ev.plok, 1); fx.addMono(I.woodTick(1.0), ev.plok, 1); fx.addMono(I.pop(1.3), ev.plok, 0.5);
for (let i = 0; i < 3; i++) fx.addMono(I.ting(m(['E7', 'C7', 'G6'][i])), ev.plok + BEAT * (0.6 + i * 0.4), 0.1); // dizzy stars
// HUJAN! a thunder crack
fx.addMono(I.thud(60, 0.12), ev.hujan, 1); fx.addMono(I.woodTick(0.7), ev.hujan, 0.9); fx.addMono(I.crash(9), ev.hujan, 0.35); fx.addMono(I.subBoom(1.6), ev.hujan, 0.5);
// her footsteps splash over
for (let t = ev.walk; t < ev.payung - 0.1; t += BEAT * 0.5) fx.addMono(I.thud(200, 0.03), t, 0.15);
// PAYUNG! the umbrella pops open
fx.addMono(I.thud(110, 0.05), ev.payung, 0.8); fx.addMono(I.woodTick(1.6), ev.payung, 1); fx.addMono(I.pop(1.4), ev.payung, 0.5); fx.addMono(I.paperFwip(0.8), ev.payung, 0.5);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.payung + i * 0.08, 0.35); verb.addMono(b, ev.payung + i * 0.08, 0.3); });
for (const b of sc.bubbles) fx.addMono(I.pop(1.2), b.t0, 0.22);

MIX.sidechain([pad, bass], kicks, { depth: 0.3 });
const stems = { pad, keys, lead, bass, drums, fx, amb, verb: reverb(verb, { room: 0.86, damp: 0.35 }), dly: pingpong(dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { pad: 2.4, keys: 1, lead: 3.2, bass: 0.8, drums: 0.5, fx: 1, amb: 1, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.8, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);

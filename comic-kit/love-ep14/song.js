// THE SONG (Payung Boy Part 14): a cosy music box, heartbeats, a ribbon ZRRRT and spin, a BALUT thump, a bow sparkle, the umbrella pop,
// then the warm theme; every effect is tied to score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), verb = bus(), dly = bus(), drums = bus();

const hush = (t) => t >= ev.balut && t < ev.balut + BEAT * 2; // the wrapped-up beat
for (const c of sc.chords) {
  const warm = c.t0 >= ev.payung;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(3)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.11); }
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
// ZRRRT! the ribbon whips off the roll, then a spinning whirr
fx.addMono(I.woodTick(1.7), ev.pull, 1); fx.addMono(I.thud(160, 0.04), ev.pull, 0.6);
fx.addMono(I.noiseSweep(0.5, 1500, 6000, { q: 2 }), ev.pull + 0.01, 0.12);
for (let k = 0; k < 6; k++) fx.addMono(I.paperFwip(1 + k * 0.1), ev.pull + BEAT * 0.6 + k * BEAT * 0.5, 0.25);
// BALUT! a soft cartoon thump
fx.addMono(I.thud(120, 0.06), ev.balut, 1); fx.addMono(I.woodTick(1.0), ev.balut, 1); fx.addMono(I.pop(0.9), ev.balut, 0.5);
fx.addMono(I.pulse(m('G4'), 0.5, { duty: 0.3, slide: -5 }), ev.balut + BEAT, 0.07);
// her footsteps over to him
for (let t = ev.step; t < ev.bow - 0.15; t += BEAT * 0.5) fx.addMono(I.thud(220, 0.03), t, 0.12);
// REBEN! a bow sparkle
fx.addMono(I.woodTick(1.8), ev.bow, 0.9); fx.addMono(I.thud(140, 0.04), ev.bow, 0.6); fx.addMono(I.pop(1.4), ev.bow, 0.4);
['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.bow + 0.05 + i * 0.07, 0.28); verb.addMono(b, ev.bow + i * 0.07, 0.2); });
// PAYUNG! the umbrella pops open
fx.addMono(I.thud(110, 0.05), ev.payung, 0.8); fx.addMono(I.woodTick(1.6), ev.payung, 1); fx.addMono(I.pop(1.4), ev.payung, 0.5); fx.addMono(I.paperFwip(0.8), ev.payung, 0.5);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.payung + i * 0.08, 0.35); verb.addMono(b, ev.payung + i * 0.08, 0.3); });
for (const b of sc.bubbles) fx.addMono(I.pop(1.2), b.t0, 0.22);

MIX.sidechain([pad, bass], kicks, { depth: 0.3 });
const stems = { pad, keys, lead, bass, drums, fx, verb: reverb(verb, { room: 0.86, damp: 0.35 }), dly: pingpong(dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { pad: 2.4, keys: 1, lead: 3.2, bass: 0.8, drums: 0.5, fx: 1, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.8, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);

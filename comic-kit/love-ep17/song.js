// THE SONG (Payung Boy Part 17): a wedding music box, kompang-like taps, heartbeats, petal tings, the big SPLASH, the umbrella pop,
// the second splash running off, the camera KLIK, then the warm theme; every effect is tied to score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// a soft hall murmur
for (let t = 0.2; t < ev.end; t += 1.2) amb.addMono(I.noiseSweep(1.4, 300, 900, { q: 0.5, pink: true }), t, 0.025);

const hush = (t) => t >= T(4) && t < ev.payung; // the soaked beat
for (const c of sc.chords) {
  const warm = c.t0 >= ev.payung;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(4)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.1); }
  if (c.t0 >= T(5)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(5)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

// kompang-style frame-drum taps in the intro, and a light groove for the warm ending
clock.eachStep(0, 1, 8, (t, b, s) => { if ([0, 3, 4, 6].includes(s)) drums.addMono(I.dholak ? I.woodTick(0.7) : I.woodTick(0.7), t, s === 0 ? 0.16 : 0.1); });
const kicks = [];
clock.eachStep(5, 8, 8, (t, b, s) => {
  if (t >= ev.again - BEAT * 0.5 && t < ev.again + BEAT * 0.5) return;
  if (t >= ev.klik - BEAT * 0.5 && t < ev.klik + 0.05) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.45); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.1);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.1, 0.3);
});

// ---------- fx ----------
for (const t of sc.heartbeats) fx.addMono(I.heartbeat(), t, 0.55);
// the flower girl's petals: little tings
for (const t of sc.sprinkles) ['E7', 'G7', 'B6'].forEach((n, i) => fx.addMono(I.ting(m(n)), t + i * 0.03, 0.07));
// Atuk shuffles in (stick taps)
for (let k = 0; k < 3; k++) fx.addMono(I.woodTick(1.8), ev.atuk + k * BEAT * 0.5, 0.25);
// the stick slips (a whoop) ... SPLASH! the whole bowl
fx.addMono(I.whistle(0.3), ev.fling, 0.07);
fx.addMono(I.thud(90, 0.08), ev.splash, 1); fx.addMono(I.woodTick(1.2), ev.splash, 1); fx.addMono(I.crash(9), ev.splash, 0.3);
fx.addMono(I.noiseSweep(0.6, 4000, 900, { q: 0.6, pink: true }), ev.splash, 0.35); // the water
[['E4', 0.25, 0.5], ['D#4', 0.25, 0.8], ['D4', 0.7, 1.1]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.splash + o, 0.07));
for (let k = 0; k < 6; k++) fx.addMono(I.ting(m(['C7', 'A6', 'F6'][k % 3])), ev.splash + 0.9 + k * BEAT * 0.5, 0.04); // drip drip
// PAYUNG! the umbrella pops open
fx.addMono(I.thud(110, 0.05), ev.payung, 0.8); fx.addMono(I.woodTick(1.6), ev.payung, 1); fx.addMono(I.pop(1400), ev.payung, 0.5); fx.addMono(I.paperFwip(0.8), ev.payung, 0.5);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.payung + i * 0.08, 0.35); verb.addMono(b, ev.payung + i * 0.08, 0.3); });
// round 2: the water drums on the umbrella and runs off: SELAMAT!
fx.addMono(I.thud(160, 0.04), ev.again, 0.7); fx.addMono(I.woodTick(1.5), ev.again, 0.8); fx.addMono(I.noiseSweep(0.5, 3000, 1200, { q: 0.6, pink: true }), ev.again, 0.25);
['C6', 'E6', 'G6'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.again + 0.1 + i * 0.07, 0.3));
// KLIK! the camera shutter + a flash whine, then chimes
fx.addMono(I.tvClick ? I.tvClick() : I.woodTick(2.2), ev.klik, 0.9); fx.addMono(I.woodTick(2.2), ev.klik, 1); fx.addMono(I.thud(140, 0.04), ev.klik, 0.6);
['C6', 'E6', 'G6', 'C7', 'E7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.klik + 0.15 + i * 0.07, 0.3); verb.addMono(b, ev.klik + i * 0.07, 0.3); });
// the end card snaps in
fx.addMono(I.woodTick(1.4), ev.end, 0.8); fx.addMono(I.thud(120, 0.04), ev.end, 0.5); fx.addMono(I.bell(1760, 0.3, 1.4), ev.end, 0.12);
for (const b of sc.bubbles) fx.addMono(I.pop(2200), b.t0, 0.22);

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

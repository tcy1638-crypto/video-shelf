// THE SONG (Payung Boy Part 15): a cosy music box, heartbeats, a held breath, the button PUP, a teacup PLUP, a sewing sparkle, SEDONDON,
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

const hush = (t) => t >= ev.plink && t < ev.plink + BEAT * 2; // the deadpan teacup beat
for (const c of sc.chords) {
  const warm = c.t0 >= ev.sedondon;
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
// the held breath: a rising whistle while he puffs up
fx.addMono(I.noiseSweep(BEAT * 1.5, 400, 1800, { q: 4 }), ev.show, 0.05);
fx.addMono(I.noiseSweep(BEAT * 2.5, 600, 2600, { q: 5, shape: (x) => x }), ev.touch + BEAT, 0.05);
// PUP! the button shoots off, then flies (a little whistle)
fx.addMono(I.woodTick(1.9), ev.pop, 1); fx.addMono(I.thud(170, 0.04), ev.pop, 0.7); fx.addMono(I.pop(2600), ev.pop, 0.5);
fx.addMono(I.noiseSweep(0.4, 300, 80, { q: 1, pink: true }), ev.pop + 0.02, 0.12); // his breath out
fx.addMono(I.whistle(0.9), ev.pop + 0.15, 0.08);
// PLUP! into the teacup
fx.addMono(I.thud(140, 0.05), ev.plink, 0.9); fx.addMono(I.woodTick(1.4), ev.plink, 1); fx.addMono(I.pop(900), ev.plink + 0.01, 0.5);
fx.addMono(I.ting(m('E6')), ev.plink + 0.04, 0.12);
fx.addMono(I.pulse(m('G4'), 0.5, { duty: 0.3, slide: -5 }), ev.plink + BEAT, 0.06);
// her footsteps over to him
for (let t = ev.step; t < ev.jahit - 0.15; t += BEAT * 0.5) fx.addMono(I.thud(220, 0.03), t, 0.12);
// JAHIT! a sewing sparkle
fx.addMono(I.woodTick(1.8), ev.jahit, 0.9); fx.addMono(I.thud(140, 0.04), ev.jahit, 0.6); fx.addMono(I.pop(1800), ev.jahit, 0.4);
['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.jahit + 0.05 + i * 0.07, 0.28); verb.addMono(b, ev.jahit + i * 0.07, 0.2); });
// SEDONDON! the umbrella cloth reveal
fx.addMono(I.thud(110, 0.05), ev.sedondon, 0.8); fx.addMono(I.woodTick(1.6), ev.sedondon, 1); fx.addMono(I.pop(1500), ev.sedondon, 0.5); fx.addMono(I.paperFwip(0.8), ev.sedondon, 0.5);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.sedondon + i * 0.08, 0.35); verb.addMono(b, ev.sedondon + i * 0.08, 0.3); });
for (const b of sc.bubbles) fx.addMono(I.pop(2200), b.t0, 0.18);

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

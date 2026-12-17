// THE SONG (Payung Boy Part 10): a bright jog, a wheeze, rain, then the warm theme; every effect is tied to an event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// a bright morning in the park: soft breeze and a few birds
for (let t = 0; t < DURATION - 2; t += 1.5) amb.addMono(I.noiseSweep(1.6, 1400, 900, { q: 0.5, pink: true }), t, 0.022);
for (const t of [T(0, 1), T(8, 3)]) for (let i = 0; i < 3; i++) amb.addMono(I.musicBox(m('E7') + (i % 2) * 3), t + i * 0.09, 0.05);

for (const c of sc.chords) {
  const warm = c.t0 >= ev.open;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(5) && c.t0 !== T(3)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.12); } // tiptoe pizzicato
  if (c.t0 >= T(6)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
const groove = (from, to) => clock.eachStep(from, to, 8, (t, b, s) => {
  if (t >= ev.finish - BEAT && t < ev.finish) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.5); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.12);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.12, 0.3);
});
groove(1, 3); groove(7, 9);

// ---------- fx ----------
fx.addMono(I.whistle(0.35), ev.start - 0.02, 0.22); fx.addMono(I.woodTick(1.2), ev.start, 0.5); // MULA!
for (let i = 0; i < 8; i++) fx.addMono(I.thud(120, 0.04), T(1) + i * BEAT * 0.5, 0.16); // running feet
fx.addMono(I.noiseSweep(0.8, 600, 3800, { q: 1.4, pink: true }), ev.dash, 0.28); fx.addMono(I.pulse(m('C5'), 0.5, { duty: 0.5, slide: 12 }), ev.dash, 0.05); // zoom!
// SEMPUT: a bump, then he pants on the beat
fx.addMono(I.thud(80, 0.1), ev.puff, 0.9); fx.addMono(I.woodTick(0.9), ev.puff, 0.9); fx.addMono(I.pulse(m('F4'), 0.6, { duty: 0.5, slide: -7 }), ev.puff + 0.08, 0.1);
for (let i = 1; i < 8; i++) { if (i > 5 && i % 2) continue; fx.addMono(I.noiseSweep(0.2, i % 2 ? 900 : 1500, i % 2 ? 1500 : 800, { q: 1.6, pink: true }), T(3, i * 0.5 + 0.5), 0.14); }
// atuk strolls by: tok, tok, tok, tok
sc.steps.forEach((t, i) => { fx.addMono(I.woodTick(i % 2 ? 1.5 : 1.3), t, 0.55); fx.addMono(I.marimba(m(['C4', 'E4', 'G4', 'C5'][i]), { thock: 0.3 }), t, 0.3); });
// HUJAN! thunder, then rain that fades as the sun comes back
fx.addMono(I.thud(50, 0.3), ev.rain, 1); fx.addMono(I.woodTick(0.7), ev.rain, 0.9); fx.addMono(I.crash(9), ev.rain, 0.25); fx.addMono(I.subBoom(1.4), ev.rain, 0.5);
for (let t = ev.rain + 0.1; t < T(7, 2); t += 0.5) amb.addMono(I.noiseSweep(0.9, 3200, 2600, { q: 0.4, pink: true }), t, (t < ev.open ? 0.1 : 0.06) * Math.min(1, (T(7, 3) - t) / 1.5));
for (let i = 0; i < 5; i++) fx.addMono(I.thud(130, 0.04), T(5, 1.5) + i * BEAT * 0.5, 0.18); // she jogs up
// the umbrella opens: FWUP
fx.addMono(I.paperFwip(0.8), ev.open, 0.8); fx.addMono(I.woodTick(1.3), ev.open, 0.9); fx.addMono(I.thud(110, 0.06), ev.open, 0.8); fx.addMono(I.pop(0.9), ev.open, 0.4);
['F5', 'A5', 'C6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.open + 0.12 + i * 0.1, 0.3); verb.addMono(b, ev.open + 0.12 + i * 0.1, 0.3); });
for (const t of [T(6, 2), T(7)]) fx.addMono(I.heartbeat(), t, 0.5);
// SAMPAI!
fx.addMono(I.thud(90, 0.06), ev.finish, 0.8); fx.addMono(I.woodTick(1.6), ev.finish, 0.8); fx.addMono(I.crash(9), ev.finish, 0.25); fx.addMono(I.pop(1.4), ev.finish, 0.5);
for (let i = 0; i < 4; i++) fx.addMono(I.pop(1.2 + i * 0.15), ev.finish + 0.2 + i * 0.11, 0.2);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.finish + i * 0.08, 0.35); verb.addMono(b, ev.finish + i * 0.08, 0.3); });
fx.addMono(I.ting(m('C6')), ev.medal, 0.25); fx.addMono(I.ting(m('F6')), ev.medal + 0.12, 0.2); // two medals
for (let i = 0; i < 8; i++) fx.addMono(I.clap({ decay: 0.06 }), T(8, 1.5) + i * BEAT * 0.25, 0.1); // atuk claps
for (const b of sc.bubbles) fx.addMono(I.pop(1.2), b.t0, 0.25);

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

// THE SONG (Payung Boy Part 18): a music-box "new home" theme, heartbeats, the boxes set down, thunder + rain, two little pliks, the
// big BOCOR gush, the umbrella pop, the pail tings that play the tune, the sunny rainbow chime, then the warm theme; all from score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// rain on the roof from the thunder until the sun comes out
for (let t = ev.thunder; t < ev.pelangi - 0.4; t += 0.9) amb.addMono(I.noiseSweep(1.2, 2500, 5000, { q: 0.4, pink: true }), t, 0.05);

const hush = (t) => t >= T(4) && t < ev.payung; // the soaked beat
for (const c of sc.chords) {
  const warm = c.t0 >= ev.payung;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(3)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.1); }
  if (c.t0 >= T(5)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(5)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { if (n.t >= ev.baldi && n.t < ev.pelangi) continue; const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
clock.eachStep(7, 9, 8, (t, b, s) => {
  if (t < ev.pelangi + 0.05 || t >= ev.end - BEAT * 0.5) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.45); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.1);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.1, 0.3);
});

// ---------- fx ----------
for (const t of sc.heartbeats) fx.addMono(I.heartbeat(), t, 0.55);
// the boxes set down on the pile
fx.addMono(I.thud(120, 0.06), ev.boxes, 0.8); fx.addMono(I.woodTick(1.2), ev.boxes, 0.6);
// thunder, then rain
fx.addMono(I.subBoom(1.4), ev.thunder, 0.4); fx.addMono(I.noiseSweep(1.2, 400, 120, { q: 0.5, pink: true }), ev.thunder, 0.3);
// plik... plik...
for (const t of sc.plik) { fx.addMono(I.pop(1600), t, 0.35); fx.addMono(I.ting(m('E6')), t, 0.08); }
// BOCOR! the gush
fx.addMono(I.thud(90, 0.08), ev.bocor, 1); fx.addMono(I.woodTick(1.2), ev.bocor, 1); fx.addMono(I.crash(9), ev.bocor, 0.25);
fx.addMono(I.noiseSweep(0.9, 4000, 800, { q: 0.6, pink: true }), ev.bocor, 0.35);
[['E4', 0.25, 0.5], ['D#4', 0.25, 0.8], ['D4', 0.7, 1.1]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.bocor + o, 0.07));
// PAYUNG! the umbrella pops open
fx.addMono(I.thud(110, 0.05), ev.payung, 0.8); fx.addMono(I.woodTick(1.6), ev.payung, 1); fx.addMono(I.pop(1400), ev.payung, 0.5); fx.addMono(I.paperFwip(0.8), ev.payung, 0.5);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.payung + i * 0.08, 0.35); verb.addMono(b, ev.payung + i * 0.08, 0.3); });
// the pail slides in (clank), then the drips play the tune
fx.addMono(I.bell(880, 0.2, 2.2), ev.baldi, 0.25); fx.addMono(I.woodTick(1.8), ev.baldi, 0.8); fx.addMono(I.thud(150, 0.04), ev.baldi, 0.5);
sc.tings.forEach((t, i) => { const b = I.musicBox(m(sc.tingNotes[i])); fx.addMono(b, t, 0.45); verb.addMono(b, t, 0.3); fx.addMono(I.ting(m(sc.tingNotes[i]) + 12), t, 0.06); });
// PELANGI! the sun: a bright chime + shaker sparkle
fx.addMono(I.woodTick(2.0), ev.pelangi, 1); fx.addMono(I.thud(140, 0.05), ev.pelangi, 1); fx.addMono(I.crash(9), ev.pelangi, 0.15);
['C6', 'E6', 'G6', 'C7', 'E7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.pelangi + 0.06 + i * 0.07, 0.3); verb.addMono(b, ev.pelangi + i * 0.07, 0.3); });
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

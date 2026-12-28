// THE SONG (Payung Boy Part 19): a music-box "new neighbour" theme, heartbeats, the ding-dong, the cat's tail plucks, the SAMBAR clang,
// the umbrella pop + TANGKAP chime, the gate slide on Atuk, the warm chime + purr, then the warm theme; all from score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// a quiet street: a soft breeze now and then
for (let t = 0.3; t < ev.end; t += 3.1) amb.addMono(I.noiseSweep(2.0, 800, 1600, { q: 0.4, pink: true }), t, 0.02);

const hush = (t) => false;
for (const c of sc.chords) {
  const warm = c.t0 >= ev.atuk;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(3)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.1); }
  if (c.t0 >= T(6)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
clock.eachStep(6, 9, 8, (t, b, s) => {
  if (t < ev.sweet + 0.05 || t >= ev.end - BEAT * 0.5) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.45); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.1);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.1, 0.3);
});

// ---------- fx ----------
for (const t of sc.heartbeats) fx.addMono(I.heartbeat(), t, 0.55);
// ding-dong at the gate
fx.addMono(I.woodTick(2.0), ev.loceng, 0.5); fx.addMono(I.bell(1568, 0.5, 1.2), ev.loceng + 0.05, 0.3); fx.addMono(I.bell(1245, 0.7, 1.2), ev.loceng + 0.4, 0.28);
// the cat's tail swishes, eyes on the karipap (soft plucks, ending a beat before the leap)
sc.swish.forEach((t, i) => { if (i < 3) fx.addMono(I.pizz(m(['E5', 'F5', 'F#5'][i])), t, 0.18); });
// SAMBAR! the cat lands on the tray: a meow-ish slide, a clang, the tray flips
fx.addMono(I.pulse(m('A5'), 0.18, { duty: 0.3, slide: 0.5 }), ev.lompat - 0.35, 0.06);
fx.addMono(I.thud(110, 0.06), ev.lompat, 1); fx.addMono(I.woodTick(1.6), ev.lompat, 1); fx.addMono(I.bell(660, 0.3, 2.4), ev.lompat, 0.25);
fx.addMono(I.paperFwip(0.9), ev.lompat + 0.05, 0.3); fx.addMono(I.thud(160, 0.05), ev.lompat + 0.5, 0.5);
// the karipaps whistle up... (ends early) then TANGKAP! the umbrella flips open and catches them all
fx.addMono(I.launchWhistle(0.6), ev.lompat + 0.1, 0.08);
fx.addMono(I.pop(1400), ev.buka, 0.4); fx.addMono(I.paperFwip(0.8), ev.buka, 0.35);
fx.addMono(I.thud(120, 0.05), ev.tangkap, 0.9); fx.addMono(I.woodTick(1.8), ev.tangkap, 1);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.tangkap + i * 0.08, 0.35); verb.addMono(b, ev.tangkap + i * 0.08, 0.3); });
// the cat hops onto his head
fx.addMono(I.boing(), ev.head + 0.02, 0.15);
// ATUK?! the gate slides open
fx.addMono(I.noiseSweep(0.12, 3000, 900, { q: 0.7, pink: true }), ev.atuk - 0.1, 0.15);
fx.addMono(I.thud(100, 0.07), ev.atuk, 1); fx.addMono(I.woodTick(1.4), ev.atuk, 1); fx.addMono(I.crash(9), ev.atuk, 0.15);
// JIRAN BAIK! a warm chime + purr
fx.addMono(I.woodTick(2.0), ev.sweet, 0.8); fx.addMono(I.thud(140, 0.05), ev.sweet, 0.8);
['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.sweet + 0.06 + i * 0.07, 0.3); verb.addMono(b, ev.sweet + i * 0.07, 0.3); });
for (let k = 0; k < 6; k++) fx.addMono(I.noiseSweep(0.18, 150, 260, { q: 1.5, pink: true }), ev.sweet + 0.6 + k * 0.22, 0.08);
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

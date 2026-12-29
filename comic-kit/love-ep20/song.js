// THE SONG (Payung Boy Part 20): a rainy music-box theme over soft rain, little meows, the umbrella pop, the gutter plik-plik and the
// BYURR splash, a gentle 'basah' tuba, then the warm theme with a purr and heartbeats; all from score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// steady rain the whole way (softer once they're inside)
for (let t = 0; t < DURATION - 0.5; t += 1.5) amb.addMono(I.noiseSweep(2.0, 2500, 3500, { q: 0.3, pink: true, shape: (x) => Math.sin(Math.PI * x) ** 0.4 }), t, t >= ev.masuk ? 0.025 : 0.045);

for (const c of sc.chords) {
  const warm = c.t0 >= ev.masuk;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(3) && c.t0 < T(6)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.09); }
  if (c.t0 >= T(6)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
clock.eachStep(7, 9, 8, (t, b, s) => {
  if (t < ev.sweet + 0.05 || t >= ev.end - BEAT * 0.5) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.4); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.1);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.1, 0.3);
});

// ---------- fx ----------
// little wet meows: a soft sliding pulse
for (const t of sc.meows) { fx.addMono(I.pulse(m('A5'), 0.32, { duty: 0.3, slide: -0.4 }), t, 0.05); fx.addMono(I.pizz(m('E6')), t, 0.08); }
// he runs out: quick footsteps on the wet porch
for (let k = 0; k < 4; k++) fx.addMono(I.woodTick(1.1 + 0.1 * (k % 2)), ev.lari + k * BEAT * 0.5, 0.25);
// PAYUNG! the umbrella snaps open over the cat
fx.addMono(I.pop(1400), ev.payung, 0.5); fx.addMono(I.paperFwip(0.8), ev.payung, 0.35); fx.addMono(I.thud(130, 0.05), ev.payung, 0.8); fx.addMono(I.woodTick(1.8), ev.payung, 0.9);
['F5', 'A5', 'C6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.payung + 0.05 + i * 0.08, 0.3); verb.addMono(b, ev.payung + i * 0.08, 0.25); });
// plik... plik... (ending a beat before the gush)
for (const t of sc.pliks) { fx.addMono(I.ting(m('G6')), t, 0.18); fx.addMono(I.pizz(m('D6')), t, 0.12); }
// BYURR! the gush
fx.addMono(I.thud(90, 0.08), ev.byur, 1); fx.addMono(I.woodTick(1.5), ev.byur, 1); fx.addMono(I.subBoom(0.6), ev.byur, 0.3);
fx.addMono(I.noiseSweep(1.0, 3000, 600, { q: 0.4, pink: true }), ev.byur + 0.01, 0.35);
[['D3', 0.3, 0.9], ['C#3', 0.3, 1.25], ['C3', 0.8, 1.6]].forEach(([n, d, o]) => fx.addMono(I.brassNote(m(n), d), ev.byur + o, 0.18)); // ...basah
// five minutes later: a soft cut chime
fx.addMono(I.bell(1568, 0.4, 1.2), ev.masuk, 0.15); fx.addMono(I.paperFwip(0.7), ev.masuk, 0.2);
// PURRR! the nuzzle: a warm chime + purr, then heartbeats
fx.addMono(I.woodTick(2.0), ev.sweet, 0.8); fx.addMono(I.thud(140, 0.05), ev.sweet, 0.8);
['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.sweet + 0.06 + i * 0.07, 0.3); verb.addMono(b, ev.sweet + i * 0.07, 0.3); });
for (let k = 0; k < 6; k++) fx.addMono(I.noiseSweep(0.18, 150, 260, { q: 1.5, pink: true }), ev.sweet + 0.3 + k * 0.22, 0.09);
for (const t of sc.heartbeats) fx.addMono(I.heartbeat(), t, 0.45);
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

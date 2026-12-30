// THE SONG (Payung Boy Part 21): a sunny music-box theme with birdsong, Atuk's calls, footsteps to the gate, the hand-over pop, the
// LOMPAT boing, Atuk's HAHAHA trumpet, the bowl chime, then the warm theme with a purr and heartbeats; all from score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// morning birdsong now and then
for (let t = 0.8; t < ev.end; t += 3.1) [0, 0.12, 0.24].forEach((o, i) => amb.addMono(I.pulse(m(i === 1 ? 'E7' : 'C7'), 0.07, { duty: 0.2, slide: 0.3 }), t + o, 0.02));

for (const c of sc.chords) {
  const warm = c.t0 >= ev.bowl;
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
// Atuk calls 'Oyen! Oyen!': a two-note call on a soft reed
for (const t of sc.calls) { fx.addMono(I.brassNote(m('A4'), 0.18), t, 0.08); fx.addMono(I.brassNote(m('F4'), 0.3), t + 0.22, 0.08); }
// little meows
for (const t of sc.meows) { fx.addMono(I.pulse(m('A5'), 0.32, { duty: 0.3, slide: -0.4 }), t, 0.05); fx.addMono(I.pizz(m('E6')), t, 0.08); }
// footsteps to the gate
for (let k = 0; k < 4; k++) fx.addMono(I.woodTick(1.1 + 0.1 * (k % 2)), ev.lari + k * BEAT * 0.5, 0.2);
// the hand-over: a soft pop
fx.addMono(I.pop(1400), ev.give, 0.5); fx.addMono(I.thud(130, 0.05), ev.give, 0.7); fx.addMono(I.woodTick(1.8), ev.give, 0.8);
// LOMPAT! a rising boing (ends before the landing), then the landing
fx.addMono(I.pulse(m('C5'), 0.34, { duty: 0.4, slide: 1.0 }), ev.lompat - 0.42, 0.05);
fx.addMono(I.thud(110, 0.06), ev.lompat, 1); fx.addMono(I.woodTick(1.5), ev.lompat, 1); fx.addMono(I.pop(900), ev.lompat, 0.4);
['G5', 'C6', 'E6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.lompat + 0.08 + i * 0.07, 0.25); verb.addMono(b, ev.lompat + i * 0.07, 0.2); });
// HAHAHA! Atuk's laugh: three bouncy brass notes
[['C4', 0], ['C4', 0.18], ['E4', 0.36]].forEach(([n, o]) => fx.addMono(I.brassNote(m(n), 0.14), ev.haha + o, 0.14)); fx.addMono(I.woodTick(1.3), ev.haha, 0.5);
// the bowl: a warm chime
fx.addMono(I.bell(1568, 0.4, 1.2), ev.bowl, 0.15); fx.addMono(I.ting(m('G6')), ev.bowl + 0.05, 0.12);
// KELUARGA! a warm chime + purr, then heartbeats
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

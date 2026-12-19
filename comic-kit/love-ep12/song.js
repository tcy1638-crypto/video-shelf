// THE SONG (Payung Boy Part 12): a polite living-room music box, heartbeats, pins and needles, GEDEBUK!, a room full of laughter,
// then the warm theme; every effect is tied to score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// a quiet house: a ceiling fan hum and a clock ticking
for (let t = 0; t < DURATION - 2; t += 1.5) amb.addMono(I.noiseSweep(1.6, 700, 500, { q: 0.5, pink: true }), t, 0.015);
for (let t = 0.5; t < ev.kebas - 0.2; t += BEAT) amb.addMono(I.woodTick(2.2), t, 0.03);

const hush = (t) => t >= T(4, 2) && t < ev.laugh; // the fall and the silence after it
for (const c of sc.chords) {
  const warm = c.t0 >= ev.laugh;
  for (const n of c.notes) { if (hush(c.t0)) continue; const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(1) && c.t0 < T(4)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.11); } // polite tiptoe pizzicato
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
// he stands up proudly: a little rising boing
fx.addMono(I.pulse(m('C5'), 0.3, { duty: 0.3, slide: 12 }), ev.stand, 0.07); fx.addMono(I.pop(1.1), ev.stand, 0.3);
// KEBAS! a sharp hit, then a fizzing pins-and-needles tremolo
fx.addMono(I.thud(120, 0.05), ev.kebas, 0.9); fx.addMono(I.woodTick(1.4), ev.kebas, 1);
for (let t = ev.kebas + 0.12; t < ev.tip; t += 0.05) fx.addMono(I.pulse(m('A5') + ((t * 40) % 3), 0.03, { duty: 0.2 }), t, 0.03);
// he tips over... a falling slide whistle
fx.addMono(I.pulse(m('C6'), ev.fall - ev.tip, { duty: 0.5, slide: -14 }), ev.tip, 0.06);
fx.addMono(I.noiseSweep(ev.fall - ev.tip - 0.08, 600, 3000, { q: 1.2, pink: true }), ev.tip, 0.1);
// GEDEBUK!
fx.addMono(I.thud(55, 0.2), ev.fall, 1); fx.addMono(I.woodTick(0.8), ev.fall, 1); fx.addMono(I.subBoom(1.0), ev.fall, 0.4); fx.addMono(I.crash(9), ev.fall, 0.15);
fx.addMono(I.ting(m('E7')), ev.fall + BEAT, 0.15); fx.addMono(I.ting(m('A6')), ev.fall + BEAT * 1.3, 0.12); // the cake: still perfect
// HAHAHA! a burst of laughter in marimba hiccups
fx.addMono(I.woodTick(1.6), ev.laugh, 1); fx.addMono(I.thud(100, 0.05), ev.laugh, 0.7); fx.addMono(I.pop(1.3), ev.laugh, 0.4);
for (let i = 0; i < 8; i++) fx.addMono(I.marimba(m(['C6', 'A5', 'C6', 'A5', 'D6', 'Bb5', 'C6', 'A5'][i])), ev.laugh + 0.12 + i * 0.16, 0.22);
// RESTU!
fx.addMono(I.thud(90, 0.06), ev.restu, 0.8); fx.addMono(I.woodTick(1.6), ev.restu, 0.9); fx.addMono(I.crash(9), ev.restu, 0.25); fx.addMono(I.pop(1.4), ev.restu, 0.5);
for (let i = 0; i < 4; i++) fx.addMono(I.pop(1.2 + i * 0.15), ev.restu + 0.2 + i * 0.11, 0.2);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.restu + i * 0.08, 0.35); verb.addMono(b, ev.restu + i * 0.08, 0.3); });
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

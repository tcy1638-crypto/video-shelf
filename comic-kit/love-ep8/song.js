// THE SONG (Payung Boy Part 8): a tender, nervous meet-the-dad theme; every effect is tied to an event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), amb = bus(), verb = bus(), dly = bus(), drums = bus();

// a quiet Sunday afternoon: soft breeze and a few birds
for (let t = 0; t < DURATION - 2; t += 1.5) amb.addMono(I.noiseSweep(1.6, 1400, 900, { q: 0.5, pink: true }), t, 0.022);
for (const t of [T(0, 1), T(7, 2)]) for (let i = 0; i < 3; i++) amb.addMono(I.musicBox(m('E7') + (i % 2) * 3), t + i * 0.09, 0.05);

for (const c of sc.chords) {
  const warm = c.t0 >= ev.give;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(2) && c.t0 < T(4)) for (let b = 0; b < 4; b++) { const t = c.t0 + b * BEAT; for (const n of c.notes) keys.addMono(I.pizz(n + 12), t + 0.01 * (n % 3), 0.12); } // tiptoe pizzicato
  if (c.t0 >= T(6)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }

const kicks = [];
clock.eachStep(7, 9, 8, (t, b, s) => {
  if (t >= ev.give - BEAT && t < ev.give) return;
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.5); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.12);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.12, 0.3);
});

// ---------- fx ----------
for (const t of [ev.heart1, ev.heart2]) fx.addMono(I.heartbeat(), t, 0.9);
// tik tik tik: Ayah jumps three pieces, each click a step higher
ev.jumps.forEach((t, i) => { fx.addMono(I.woodTick(1.4 + i * 0.2), t, 0.5); fx.addMono(I.woodTick(1.6 + i * 0.2), t + 0.12, 0.35); fx.addMono(I.pizz(m('C6') + i * 2), t, 0.12); });
fx.addMono(I.noiseSweep(0.4, 900, 600, { q: 2 }), ev.turn, 0.06); // the clock ticks on
for (let t = ev.turn; t < ev.hit - BEAT * 0.5; t += BEAT) fx.addMono(I.woodTick(2.2), t, 0.12);
// the knee bumps the table: ALAMAK!
fx.addMono(I.thud(70, 0.1), ev.hit, 0.85); fx.addMono(I.woodTick(1.0), ev.hit, 0.7); fx.addMono(I.subBoom(0.8), ev.hit, 0.3); fx.addMono(I.bwomp(), ev.hit + 0.1, 0.3);
for (let i = 0; i < 9; i++) fx.addMono(I.woodTick(1.8 + (i % 3) * 0.3), ev.hit + 0.7 + i * 0.06 + (i % 2) * 0.03, 0.18); // pieces rain down
fx.addMono(I.ting(m('A6')), ev.hit + 0.95, 0.2); // one lands on the kopiah
// Ayah bursts out laughing: HAHAHA!
fx.addMono(I.thwack ? I.thwack() : I.thud(120, 0.05), ev.laugh, 0.6); fx.addMono(I.woodTick(1.4), ev.laugh, 0.6); fx.addMono(I.crash(9), ev.laugh, 0.15);
for (let i = 0; i < 5; i++) fx.addMono(I.pulse(m('A4') - i, 0.09, { duty: 0.4 }), ev.laugh + 0.15 + i * 0.13, 0.07); // ha-ha-ha
fx.addMono(I.thud(90, 0.06), ev.give, 0.5); fx.addMono(I.woodTick(1.6), ev.give, 0.4); fx.addMono(I.crash(9), ev.give, 0.25);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.give + i * 0.08, 0.35); verb.addMono(b, ev.give + i * 0.08, 0.3); });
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

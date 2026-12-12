// THE SONG (Payung Boy Part 6): a tender picnic theme, every effect tied to an event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const pad = bus(), keys = bus(), lead = bus(), bass = bus(), fx = bus(), rain = bus(), verb = bus(), dly = bus(), drums = bus();

// night-market murmur (filtered pink noise in overlapping slices)
for (let t = 0; t < DURATION - 2; t += 1.5) rain.addMono(I.noiseSweep(1.6, 1400, 900, { q: 0.5, pink: true }), t, 0.025); // a soft park breeze
for (const t of [T(0, 1), T(1, 3), T(3, 2.5), T(7, 2)]) for (let i = 0; i < 3; i++) rain.addMono(I.musicBox(m('E7') + (i % 2) * 3), t + i * 0.09, 0.05); // little birds


// pads + soft e-piano chords
for (const c of sc.chords) {
  const warm = c.t0 >= ev.give;
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, { cutoff: warm ? 2200 : 1100, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
  if (c.t0 >= T(2)) for (let b = 0; b < 4; b += 2) { const t = c.t0 + b * BEAT; if (t < c.t1) for (const n of c.notes) { const e = I.epiano(n + 12, BEAT * 1.8, { decay: 1.2 }); keys.addMono(e, t + 0.01 * (n % 3), 0.12); verb.addMono(e, t, 0.06); } }
  if (c.t0 >= T(6)) bass.addMono(I.bass(c.bass + 12, (c.t1 - c.t0) * 0.9, { bright: 0.2, sub: 0.6 }), c.t0, 0.45);
}
for (const n of sc.musicbox) { const x = I.musicBox(n.midi); keys.addMono(x, n.t, 0.2); verb.addMono(x, n.t, 0.2); dly.addMono(x, n.t, 0.08); }
for (const n of sc.melody) { const x = I.guitar(n.midi, n.dur, { bright: 0.55, sustain: 0.996 }); lead.addMono(x, n.t, 1); verb.addMono(x, n.t, 0.3); }
for (const t of sc.steps) keys.addMono(I.pizz(m('F3') + [0, 4, 7, 12][Math.round((t - ev.walk) / BEAT) % 4]), t, 0.35);

// soft brushes once she wins
const kicks = [];
clock.eachStep(6, 9, 8, (t, b, s) => {
  if ((t >= ev.give - BEAT && t < ev.give) || (t >= ev.win - BEAT * 0.5 && t < ev.win)) return; // breaths before the hits
  if (s === 0 || s === 5) { drums.addMono(I.kick({ punch: 0.3 }), t, 0.5); kicks.push(t); }
  if (s === 4) drums.addMono(I.snare({ decay: 0.12 }), t, 0.12);
  drums.addMono(I.shaker(s % 2 ? 0 : 1, 20 + s), t, 0.12, 0.3);
});

// ---------- fx ----------
for (const t of [ev.heart1, ev.heart2]) fx.addMono(I.heartbeat(), t, 0.9);
// the peeks: a lid clink and a sizzle each time, darker each time
for (const t of [ev.lid1, ev.lid2]) { fx.addMono(I.woodTick(2.0), t, 0.25); fx.addMono(I.noiseSweep(0.8, 4000, 2500, { q: 1.5 }), t + 0.05, 0.06); }
fx.addMono(I.bwomp(), ev.lid2 + BEAT, 0.25);
// the lid comes off: POOF
fx.addMono(I.thud(70, 0.1), ev.hit, 0.8); fx.addMono(I.woodTick(1.0), ev.hit, 0.6); fx.addMono(I.subBoom(0.8), ev.hit, 0.4);
fx.addMono(I.noiseSweep(0.7, 2500, 300, { q: 0.8, pink: true }), ev.hit, 0.3); fx.addMono(I.bwomp(), ev.hit + 0.1, 0.4);
fx.addMono(I.paperFwip(0.6, 7), ev.scoop, 0.15);
fx.addMono(I.ting(m('E6')), ev.win, 0.5); fx.addMono(I.woodTick(1.4), ev.win, 0.6); fx.addMono(I.crash(9), ev.win, 0.15);
fx.addMono(I.thud(90, 0.06), ev.give, 0.5); fx.addMono(I.woodTick(1.6), ev.give, 0.4); fx.addMono(I.crash(9), ev.give, 0.25);
['F5', 'A5', 'C6', 'F6'].forEach((n, i) => { const b = I.musicBox(m(n)); fx.addMono(b, ev.give + i * 0.08, 0.35); verb.addMono(b, ev.give + i * 0.08, 0.3); });
for (const b of sc.bubbles) fx.addMono(I.pop(1.2), b.t0, 0.25);

MIX.sidechain([pad, bass], kicks, { depth: 0.3 });
const stems = { pad, keys, lead, bass, drums, fx, rain, verb: reverb(verb, { room: 0.86, damp: 0.35 }), dly: pingpong(dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { pad: 2.4, keys: 1, lead: 3.2, bass: 0.8, drums: 0.5, fx: 1, rain: 1, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.8, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);

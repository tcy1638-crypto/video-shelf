// THE SONG (Ayam Jiran!): bouncy morning comedy; the rooster's flaps, three crows, the fall, the window slam, the alarm, Mak's door
// and the smug last crow are events from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.alarm) || (t >= ev.smug && t < ev.smug + BEAT * 2); // freeze + the facepalm

const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); return; }
  if (s % 4 === 0) { drums.addMono(I.kick({ punch: 0.6 }), t, 0.7); kicks.push(t); }
  if (s % 4 === 2) drums.addMono(I.snare({ snap: 0.7 }), t, 0.3 + 0.05 * lvl);
  drums.addMono(I.hat(false, 20 + s), t, s % 2 ? 0.1 : 0.16, 0.25);
  if (lvl >= 3 && s % 2 === 1) drums.addMono(I.woodTick(1.2), t, 0.15, -0.3);
});
clock.eachStep(2, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const c = sc.chordAt(t); if (!c) return;
  if (s % 2 === 0) bass.addMono(I.bass(c.bass + 12 + (s % 4 === 2 ? 7 : 0), BEAT * 0.4, { bright: 0.5 }), t, 0.55);
});
for (const c of sc.chords) {
  clock.eachStep(0, 14, 4, (t) => { if (t >= c.t0 && t < c.t1 && !quiet(t)) for (const n of c.notes) keys.addMono(I.pluck(n, { decay: 0.18 }), t + BEAT * 0.5, 0.08); });
}
for (const n of sc.tune) { if (quiet(n.t)) continue; const x = I.pizz(n.midi); lead.addMono(x, n.t, 0.5); verb.addMono(x, n.t, 0.1); const y = I.marimba(n.midi, { thock: 0.2 }); lead.addMono(y, n.t, 0.25); }

// ---------- fx ----------
// a rooster crow: a nasal reed line ku-ku-ru-YUUK, sliding down at the end; tinny = from a little alarm-clock speaker
const crow = (t, g, tinny) => {
  const notes = [{ t: 0, dur: 0.11, midi: m('A5') }, { t: 0.11, dur: 0.11, midi: m('D6') }, { t: 0.22, dur: 0.12, midi: m('B5') }, { t: 0.34, dur: 0.5, midi: m('F#6'), slide: 0.05 }, { t: 0.84, dur: 0.2, midi: m('C#6'), slide: 0.12 }];
  const x = I.shehnaiLine(notes, { vib: 0.5, vibRate: 7, glide: 0.04, bright: tinny ? 1.3 : 1, seed: 7 });
  fx.addMono(x, t, g * (tinny ? 0.35 : 0.5)); verb.addMono(x, t, g * 0.12);
  fx.addMono(I.woodTick(1.5), t, Math.min(1, g + 0.2));
};
for (const c of sc.crows) crow(c.t, c.g, c.tinny);
for (const t of sc.pats) fx.addMono(I.paperFwip(0.3), t, 0.25); // flap flap
// the alarm clock rings for a bar (16th bell hits) under the tinny crow
for (let k = 0; k < 16; k++) fx.addMono(I.bell(2400, 0.06, 1.6), ev.alarm + k * BEAT * 0.25, 0.22);
fx.addMono(I.thud(90, 0.06), ev.alarm, 0.8);
// sleepy snores in the intro and in the freeze
for (const t of [0.3, T(1)]) fx.addMono(I.noiseSweep(1.2, 200, 500, { q: 1.2, pink: true }), t, 0.06);
// round 2: curtains flap, the earmuffs go on
fx.addMono(I.thud(100, 0.06), ev.c2, 0.6); fx.addMono(I.pop(1200), ev.c2 + BEAT * 3, 0.3);
// round 3: blasted out of bed and onto the floor
fx.addMono(I.whistle(0.35), ev.c3 + 0.1, 0.1); fx.addMono(I.thud(60, 0.14), ev.c3 + BEAT, 1); fx.addMono(I.crash(9), ev.c3, 0.2);
[['E4', 0.2, 1.4], ['D#4', 0.2, 1.7], ['D4', 0.6, 2.0]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.c3 + o * BEAT, 0.07));
// shoo! the rooster flaps out; the window slams
for (let k = 0; k < 4; k++) fx.addMono(I.paperFwip(0.4), ev.shoo + k * BEAT * 0.25, 0.3);
fx.addMono(I.thud(80, 0.08), ev.shut, 0.9); fx.addMono(I.woodTick(1.1), ev.shut, 0.8);
// the freeze
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
for (let k = 0; k < 4; k++) fx.addMono(I.noiseSweep(BEAT * 0.8, 200, 450, { q: 1.2, pink: true }), ev.freeze + BEAT * (0.3 + k * 1.0), 0.07); // zzz
// Mak's door bangs open: BANGUN!
fx.addMono(I.thud(70, 0.1), ev.mak, 1); fx.addMono(I.woodTick(0.9), ev.mak, 1); fx.addMono(I.subBoom(0.6), ev.mak, 0.3);
// ADOI! the facepalm and a sad trombone
fx.addMono(I.thud(120, 0.05), ev.smug, 0.9); fx.addMono(I.woodTick(1.9), ev.smug, 1);
[['G4', 0.25, 0.9], ['F#4', 0.25, 1.2], ['F4', 0.8, 1.5]].forEach(([n, d, o]) => fx.addMono(I.pulse(m(n), d, { duty: 0.5, slide: -1 }), ev.smug + o, 0.1));
fx.addMono(I.subBoom(1.2), ev.end, 0.4); fx.addMono(I.crash(9), ev.end, 0.25); fx.addMono(I.woodTick(1.2), ev.end, 0.6);
['C5', 'E5', 'G5', 'C6'].forEach((n, i) => fx.addMono(I.marimba(m(n)), ev.end + i * 0.07, 0.4));
for (const b of sc.bubbles) fx.addMono(I.pop(2200), b.t0, 0.2);

MIX.sidechain([bass, keys], kicks, { depth: 0.25 });
const stems = { drums, bass, keys, lead, fx, verb: reverb(verb, { room: 0.6, damp: 0.4 }) };
const GAIN = { drums: 0.7, bass: 0.7, keys: 1, lead: 1.2, fx: 1, verb: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22);
MIX.fadeOut(mix, DURATION - 1.8, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: -14 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s, ${M.lufs.toFixed(1)} LUFS)`);

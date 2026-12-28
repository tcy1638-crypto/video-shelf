// THE SONG (Lif Penuh!): bouncy office-comedy; the lift's 3-2-1 blips, every DING-dong + door slide, the stairs dash, the freeze, the
// phone buzz and the door slam are events from score.js.
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), keys = bus(), lead = bus(), fx = bus(), verb = bus();
const quiet = (t) => (t >= ev.freeze && t < ev.stand) || (t >= ev.smug && t < ev.smug + BEAT * 2);

const kicks = [];
clock.eachStep(0, 13, 8, (t, b, s) => {
  if (quiet(t) || t >= ev.end + BEAT * 4) return;
  const lvl = b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3;
  if (lvl === 0) { if (s % 2 === 0) drums.addMono(I.shaker(s % 4 === 0 ? 1 : 0, 10 + s), t, 0.15); if (s === 0) drums.addMono(I.woodTick(0.8), t, 0.12); return; }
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
// the call-button press
fx.addMono(I.woodTick(2.2), ev.press, 0.5); fx.addMono(I.pop(1800), ev.press, 0.25);
// the floor countdown blips (3-2-1)
for (const c of sc.counts) fx.addMono(I.bell(c.n === 1 ? 1320 : 990, 0.06, 1.6), c.t, 0.14);
// every visit: DING-dong + the doors whoosh open; the reveal gets bigger each round
for (const L of sc.lift) {
  fx.addMono(I.bell(1568, 0.5, 1.2), L.open, 0.35); fx.addMono(I.bell(1245, 0.6, 1.2), L.open + 0.22, 0.3);
  fx.addMono(I.thud(140 - 20 * Math.min(L.lvl, 3), 0.05), L.open, 0.7); fx.addMono(I.woodTick(1.6), L.open, 1);
  fx.addMono(I.noiseSweep(0.25, 1200, 3000, { q: 0.7, pink: true }), L.open, 0.12);
  if (L.lvl >= 2 && L.lvl < 4) fx.addMono(I.boing(), L.open + 0.05, 0.12 + 0.05 * L.lvl);
  if (L.lvl === 3) { fx.addMono(I.crash(9), L.open, 0.22); fx.addMono(I.subBoom(0.8), L.open, 0.35); }
  if (!L.slam) fx.addMono(I.noiseSweep(0.35, 3000, 900, { q: 0.7, pink: true }), L.close, 0.1); // doors slide shut
}
// TANGGA! the dash: whoosh + running steps
fx.addMono(I.paperFwip(0.8), ev.tangga, 0.3); fx.addMono(I.woodTick(1.3), ev.tangga, 0.8); fx.addMono(I.thud(120, 0.04), ev.tangga, 0.6);
for (let k = 0; k < 6; k++) fx.addMono(I.woodTick(1.0 + (k % 2) * 0.3), ev.tangga + 0.1 + k * BEAT * 0.25, 0.18);
fx.addMono(I.paperFwip(0.8), ev.floor15, 0.25);
for (let k = 0; k < 4; k++) fx.addMono(I.woodTick(1.0 + (k % 2) * 0.3), ev.floor15 + 0.05 + k * BEAT * 0.12, 0.15);
// the freeze: record scratch + panting
fx.addMono(I.scratch(), ev.freeze - 0.3, 0.4);
fx.addMono(I.thud(70, 0.1), ev.freeze, 0.8); fx.addMono(I.woodTick(1.3), ev.freeze, 0.6);
for (let k = 0; k < 4; k++) fx.addMono(I.noiseSweep(0.2, 900, 2200, { q: 1, pink: true }), ev.freeze + 0.3 + k * BEAT * 0.9, 0.08);
// the phone buzzes
for (let k = 0; k < 3; k++) fx.addMono(I.pulse(m('A2'), 0.09, { duty: 0.5 }), ev.kawan + k * 0.12, 0.25);
fx.addMono(I.thud(90, 0.06), ev.kawan, 0.9); fx.addMono(I.woodTick(1.1), ev.kawan, 0.9);
// ALAMAK! the doors slam in his face, sad trombone
fx.addMono(I.thud(110, 0.08), ev.smug, 1); fx.addMono(I.woodTick(1.9), ev.smug, 1); fx.addMono(I.subBoom(0.6), ev.smug, 0.3);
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

// EP 2 soundtrack: a bouncy marimba/chiptune groove, an electric ZAP for every truth zap,
// a laugh track, a record scratch for the twist, the drop on THE RULE.  node song.js
const path = require('path');
const { SR, Bus, reverb } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const Genre = require('./engine/audio/genres');
const Voice = require('./engine/audio/voice');
const U = require('./engine/util');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock, chordAt } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), brass = bus(), fx = bus(), crowd = bus();
const B = { drums, bass, pad, keys };
const rng = U.mulberry32(9);

Genre.play('chiptune', { clock, from: 0, to: 2, chordAt, buses: B, gain: 0.5, drums: false });
Genre.play('chiptune', { clock, from: 2, to: 9, chordAt, buses: B, gain: 0.6 });
Genre.play('chiptune', { clock, from: 11.5, to: 12.5, chordAt, buses: B, gain: 0.5, drums: false });
Genre.play('chiptune', { clock, from: 12.5, to: 14, chordAt, buses: B, gain: 0.95 });
Genre.play('chiptune', { clock, from: 14, to: 16, chordAt, buses: B, gain: 0.7 });

// the hook: a magic shimmer on the finger
for (let i = 0; i < 10; i++) keys.addMono(I.musicBox(m('C6') + [0, 4, 7, 11, 12][i % 5], { decay: 0.6 }), T(0, 1) + i * 0.12, 0.12);

// ZAP: a falling square + noise crack + sub, then a rising chime of truth
const zap = (t, k) => {
  fx.addMono(I.pulse(m('C6'), 0.35, { duty: 0.5, decay: 0.35, slide: -24 }), t, 0.28);
  fx.addMono(I.noiseSweep(0.25, 8000, 600, { q: 1.5 }), t, 0.35);
  fx.addMono(I.thud(80, 0.25), t, 0.5);
  drums.addMono(I.crash(k + 2), t, 0.25);
  for (let i = 0; i < 5; i++) keys.addMono(I.musicBox(m('G5') + [0, 2, 4, 7, 12][i], { decay: 0.4 }), t + 0.15 + i * 0.07, 0.1);
};
sc.zaps.forEach((z, k) => zap(z.t, k));
// the class laughs at Cikgu: short bright shouts
for (let i = 0; i < 30; i++) {
  const t = ev.laugh + rng() * 1.6;
  crowd.addMono(I.voice(m('A4') + Math.floor(rng() * 7), 0.12 + rng() * 0.12, { syl: rng() < 0.5 ? 'a' : 'e', type: 'alto', seed: 50 + i, glide: 1 + rng() * 2, breath: 0.25 }), t, 0.06, (rng() - 0.5) * 1.4);
}
drums.addMono(I.clap({ spread: 1.4 }), ev.laugh, 0.6);
fx.addMono(I.boing(), ev.laugh + 0.1, 0.25);
// the twist: a record scratch, music stops under Mei Ling
fx.addMono(I.scratch(0.34), ev.meiling, 0.45);
fx.addMono(I.heartbeat(), T(9, 1.5), 0.45);
fx.addMono(I.bwomp(), ev.confess + 0.1, 0.3);
fx.addMono(I.thud(60, 0.35), ev.angry, 0.5);
// THE RULE: the drop
drums.addMono(I.crash(7), ev.rule, 0.6);
fx.addMono(I.subBoom(1.2, 80, 34), ev.rule, 0.6);
drums.addMono(I.clap({ spread: 1.2 }), ev.rule, 0.5);
for (const beat of [0, 1.5, 3]) for (const n of ['Bb3', 'D4', 'F4']) { const { L, R } = I.brassNote(m(n), BEAT * 0.4, { stab: true, bright: 1.2, seed: m(n) + beat }); brass.addStereo(L, R, ev.rule + beat * BEAT, 0.08); }
// the end card
drums.addMono(I.crash(9), ev.end, 0.45);
fx.addMono(I.pop(1), ev.end, 0.5);
for (const n of ['F4', 'A4', 'C5', 'F5']) { const { L, R } = I.brassNote(m(n), 1.2, { bright: 1, seed: m(n) }); brass.addStereo(L, R, ev.end, 0.07); }

const vo = Voice.speak(sc.vo, { out: path.join(__dirname, 'out'), length: DURATION });
const music = [drums, bass, pad, keys, brass, crowd];
MIX.gate(drums, ev.meiling + 0.02, T(11, 2), 0.01); MIX.gate(bass, ev.meiling + 0.02, T(11, 2), 0.01); MIX.gate(pad, ev.meiling + 0.02, T(11, 2), 0.01);
MIX.duck(music, vo.bus, { depth: 0.6 });
const room = reverb(brass, { room: 0.5, damp: 0.5 });
const stems = { drums, bass, pad, keys, brass, crowd, fx, voice: vo.bus, verb: room };
const GAIN = { drums: 0.9, bass: 0.7, pad: 1, keys: 0.8, brass: 2, crowd: 1.6, fx: 1, voice: 2.2, verb: 0.3 };
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? path.join(__dirname, 'out') : null });
MIX.highpass(mix, 28);
MIX.fadeOut(mix, DURATION - 0.6, DURATION);
const res = MIX.master(mix, 0.8, undefined, { lufs: process.env.LUFS ? +process.env.LUFS : -14 });
MIX.writeWav(path.join(__dirname, 'out', 'music.wav'), mix);
console.log(`out/music.wav  ${DURATION.toFixed(1)}s  ${res.lufs.toFixed(1)} LUFS  voice: ${vo.engine} (${vo.lines.length} lines)`);
for (const l of vo.lines) console.log(`  ${l.t.toFixed(2)}-${l.end.toFixed(2)} ${l.who}: ${l.text}`);

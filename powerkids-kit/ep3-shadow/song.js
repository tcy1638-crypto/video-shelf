// EP 3 soundtrack: sneaky pizzicato-style chiptune groove; a zip-whoosh when the shadow runs,
// a boing + gag sting for the cookie, a sparkle-chime heart burst + crowd "aww" for the twist, drop on THE RULE.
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
const rng = U.mulberry32(33);

Genre.play('chiptune', { clock, from: 0, to: 2, chordAt, buses: B, gain: 0.5, drums: false });
Genre.play('chiptune', { clock, from: 2, to: 12.5, chordAt, buses: B, gain: 0.6 });
Genre.play('chiptune', { clock, from: 13, to: 14.5, chordAt, buses: B, gain: 0.55, drums: false });
Genre.play('chiptune', { clock, from: 14.5, to: 16, chordAt, buses: B, gain: 0.95 });
Genre.play('chiptune', { clock, from: 16, to: 18, chordAt, buses: B, gain: 0.7 });

// hook: a spooky-cute descending shadow motif
for (let i = 0; i < 8; i++) keys.addMono(I.musicBox(m('E6') - [0, 3, 7, 10, 12, 10, 7, 3][i], { decay: 0.5 }), T(0, 1) + i * 0.18, 0.12);

// RUN: the shadow zips away
fx.addMono(I.noiseSweep(0.45, 900, 7000, { q: 2 }), ev.run, 0.35);
fx.addMono(I.pop(1.3), ev.run, 0.45);
drums.addMono(I.crash(2), ev.run, 0.25);
// GAG: boing + low bwomp
fx.addMono(I.boing(), ev.gag, 0.45);
fx.addMono(I.thud(70, 0.25), ev.gag, 0.5);
fx.addMono(I.bwomp(), ev.gag + 0.25, 0.3);
drums.addMono(I.crash(3), ev.gag, 0.25);
// HEARTS: sparkle chime burst + crowd "awww"
fx.addMono(I.pop(1), ev.hearts, 0.5);
drums.addMono(I.crash(4), ev.hearts, 0.3);
for (let i = 0; i < 8; i++) keys.addMono(I.musicBox(m('C6') + [0, 4, 7, 12, 16, 19, 24, 19][i], { decay: 0.6 }), ev.hearts + 0.05 + i * 0.07, 0.12);
for (let i = 0; i < 24; i++) {
  const t = ev.hearts + 0.25 + rng() * 0.5;
  crowd.addMono(I.voice(m('A4') - Math.floor(rng() * 5), 0.9 + rng() * 0.4, { syl: 'a', type: 'alto', seed: 90 + i, glide: -2 - rng() * 2, breath: 0.3 }), t, 0.05, (rng() - 0.5) * 1.4);
}
// a beat of silence before "ok lah"
MIX.gate(drums, T(12, 0.02), ev.hearts - 0.01, 0.01);
// THE RULE
drums.addMono(I.crash(7), ev.rule, 0.6);
fx.addMono(I.subBoom(1.2, 80, 34), ev.rule, 0.6);
drums.addMono(I.clap({ spread: 1.2 }), ev.rule, 0.5);
for (const beat of [0, 1.5, 3]) for (const n of ['G3', 'B3', 'D4']) { const { L, R } = I.brassNote(m(n), BEAT * 0.4, { stab: true, bright: 1.2, seed: m(n) + beat }); brass.addStereo(L, R, ev.rule + beat * BEAT, 0.08); }
// end card
drums.addMono(I.crash(9), ev.end, 0.45);
fx.addMono(I.pop(1), ev.end, 0.5);
for (const n of ['G3', 'B3', 'D4', 'G4']) { const { L, R } = I.brassNote(m(n), 1.2, { bright: 1, seed: m(n) }); brass.addStereo(L, R, ev.end, 0.07); }

const vo = Voice.speak(sc.vo, { out: path.join(__dirname, 'out'), length: DURATION });
const music = [drums, bass, pad, keys, brass, crowd];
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

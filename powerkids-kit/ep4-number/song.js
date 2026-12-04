// EP 4 soundtrack: bouncy chiptune; a counting "ticker" while the numbers roll, then a cartoon hit as each number lands:
// slide-whistle fall (12%), boing + bwomp (2%), record scratch + alarm (99%), and a big boom + crowd laugh for Cikgu's 0%.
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
const rng = U.mulberry32(44);

Genre.play('chiptune', { clock, from: 0, to: 2, chordAt, buses: B, gain: 0.5, drums: false });
Genre.play('chiptune', { clock, from: 2, to: 11.75, chordAt, buses: B, gain: 0.6 });
Genre.play('chiptune', { clock, from: 12, to: 14.5, chordAt, buses: B, gain: 0.5, drums: false });
Genre.play('chiptune', { clock, from: 14.5, to: 16, chordAt, buses: B, gain: 0.95 });
Genre.play('chiptune', { clock, from: 16, to: 18, chordAt, buses: B, gain: 0.7 });

// hook: a rising "number counter" sparkle
for (let i = 0; i < 8; i++) keys.addMono(I.musicBox(m('F5') + [0, 2, 4, 5, 7, 9, 11, 12][i], { decay: 0.45 }), T(0, 1) + i * 0.16, 0.12);

// rolling counters: soft ticks for the bar before each hit, stopping an 8th early
for (const hit of [ev.adamHit, ev.arjunHit, ev.selfHit, ev.zero]) {
  for (let k = 0; k < 10; k++) { const t = hit - 1.35 + k * 0.11; fx.addMono(I.woodTick ? I.woodTick() : I.pop(2), t, 0.06); }
}

// 12%: number crashes down — slide whistle fall
drums.addMono(I.crash(2), ev.adamHit, 0.25);
fx.addMono(I.thud(80, 0.25), ev.adamHit, 0.5);
fx.addMono(I.whistle(0.6), ev.adamHit + 0.05, 0.28);
// 2%: boing + bwomp
drums.addMono(I.crash(3), ev.arjunHit, 0.25);
fx.addMono(I.boing(), ev.arjunHit, 0.45);
fx.addMono(I.thud(70, 0.25), ev.arjunHit, 0.5);
fx.addMono(I.bwomp(), ev.arjunHit + 0.25, 0.3);
// 99%: record scratch + alarm tings
fx.addMono(I.pop(1.3), ev.selfHit, 0.5);
drums.addMono(I.crash(4), ev.selfHit, 0.3);
fx.addMono(I.scratch(0.32), ev.selfHit, 0.35);
for (let i = 0; i < 4; i++) fx.addMono(I.ting(91, { seed: i }), ev.selfHit + 0.3 + i * 0.22, 0.14);
// a held breath before Cikgu's number
MIX.gate(drums, T(11, 3.5), ev.zero - 0.01, 0.01);
// 0%: big boom + brass "wah-wah" + crowd giggle
drums.addMono(I.crash(7), ev.zero, 0.5);
fx.addMono(I.subBoom(1.2, 80, 34), ev.zero, 0.55);
fx.addMono(I.pop(1), ev.zero, 0.5);
for (const [k, n] of ['A#3', 'A3', 'G#3', 'G3'].entries()) { const { L, R } = I.brassNote(m(n), k === 3 ? 0.9 : 0.3, { bright: 0.8, seed: 50 + k }); brass.addStereo(L, R, ev.zero + 0.35 + k * 0.32, 0.08); }
for (let i = 0; i < 30; i++) {
  const t = ev.laugh + rng() * 1.6;
  crowd.addMono(I.voice(m('C5') + Math.floor(rng() * 5), 0.12 + rng() * 0.08, { syl: 'a', type: 'alto', seed: 120 + i, breath: 0.4 }), t, 0.06, (rng() - 0.5) * 1.4);
}
// THE RULE
drums.addMono(I.crash(8), ev.rule, 0.6);
fx.addMono(I.subBoom(1.2, 80, 34), ev.rule, 0.6);
drums.addMono(I.clap({ spread: 1.2 }), ev.rule, 0.5);
for (const beat of [0, 1.5, 3]) for (const n of ['F3', 'A3', 'C4']) { const { L, R } = I.brassNote(m(n), BEAT * 0.4, { stab: true, bright: 1.2, seed: m(n) + beat }); brass.addStereo(L, R, ev.rule + beat * BEAT, 0.08); }
// end card
drums.addMono(I.crash(9), ev.end, 0.45);
fx.addMono(I.pop(1), ev.end, 0.5);
for (const n of ['F3', 'A3', 'C4', 'F4']) { const { L, R } = I.brassNote(m(n), 1.2, { bright: 1, seed: m(n) }); brass.addStereo(L, R, ev.end, 0.07); }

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

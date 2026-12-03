// POWER KIDS · EP 1 · REWIND. Every frame is a pure function of t; mouths follow out/voice.json.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Subs = globalThis.Subs, Shots = globalThis.Shots, S = globalThis.SCORE, Studio = globalThis.Studio, PK = globalThis.PK;
  const { clamp, lerp, ease } = U;
  const { T, ev, BEAT } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CAST = globalThis.CAST;
  let VO = null, SUBS = [];

  const mouthOf = (who, t) => { const mm = Subs.mouth(VO, t, who); return mm && mm.talking ? mm : null; };
  const level = (t) => S.anger.filter((a) => a <= t).length;
  const inRewind = (t) => S.rewinds.find(([a, b]) => t >= a && t < b);
  const capY = (t) => t < ev.kitchen ? 1460 : t >= ev.report && t < ev.adamRw ? 1310 : t >= ev.adamRw && t < ev.rewind1 ? 1460 : t >= ev.remember && t < ev.run ? 1000 : t >= ev.run ? 960 : 1060;
  const BIG = { fam: 'Bungee', weight: 400 };

  // ---------- props ----------
  function rwIcon(ctx, x, y, s, color) {
    for (const dx of [0, 0.9]) G.poly(ctx, [[x + (dx + 0.9) * s, y - 0.6 * s], [x + (dx + 0.9) * s, y + 0.6 * s], [x + dx * s, y]], { fill: color, lw: 5, seed: 40 + dx * 10, step: 12 });
  }
  function card(ctx, x, y, s, rot, circled) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.rrect(ctx, -170, -220, 340, 440, 14, { fill: '#FBFAF4', lw: 6, seed: 60 });
    G.rrect(ctx, -170, -220, 340, 70, 14, { fill: '#2F57A8', lw: 6, seed: 61 });
    G.decor(() => {
      G.text(ctx, 'REPORT CARD', 0, -172, { size: 34, align: 'center', ...BIG, color: '#FFFFFF' });
      [['B. MELAYU', 'A'], ['ENGLISH', 'B'], ['SCIENCE', 'B'], ['MATH', '45']].forEach(([sub, g], i) => {
        const yy = -90 + i * 78;
        G.text(ctx, sub, -140, yy, { size: 34, fam: 'Inter', weight: 800, color: '#2A2320' });
        G.text(ctx, g, 130, yy, { size: 44, align: 'right', fam: 'Permanent Marker', weight: 400, color: g === '45' ? '#D62E2E' : '#2A2320' });
      });
    });
    if (circled > 0) { // the red circle draws on
      const pts = []; const n = Math.ceil(40 * circled);
      for (let i = 0; i <= n; i++) { const a = -2.6 + (i / 40) * Math.PI * 2.2; pts.push([95 + Math.cos(a) * 70, 136 + Math.sin(a) * 46]); }
      G.line(ctx, pts, { color: '#D62E2E', lw: 9, seed: 62 });
    }
    ctx.restore();
  }
  function tehTarik(ctx, x, y, s) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.poly(ctx, [[-34, -110], [34, -110], [26, 0], [-26, 0]], { fill: '#C68B59', lw: 4, seed: 70, step: 20 });
    G.poly(ctx, [[-34, -110], [34, -110], [32, -86], [-32, -86]], { fill: '#F3E3C7', lw: 3, seed: 71, step: 20 });
    ctx.restore();
  }
  // the wall clock: hands spin backwards during a rewind
  function wallClock(ctx, x, y, r, t) {
    const rw = inRewind(t);
    let a = t * 0.6;
    if (rw) a = rw[0] * 0.6 - (t - rw[0]) * 9;
    G.ellipse(ctx, x, y, r, r, { fill: '#FFFDF6', lw: 6, seed: 80 });
    for (let k = 0; k < 12; k++) { const q = (k / 12) * Math.PI * 2; G.line(ctx, [[x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8], [x + Math.cos(q) * r * 0.9, y + Math.sin(q) * r * 0.9]], { color: '#2A2320', lw: 4, seed: 81 + k }); }
    G.line(ctx, [[x, y], [x + Math.cos(a - 1.57) * r * 0.75, y + Math.sin(a - 1.57) * r * 0.75]], { color: '#2A2320', lw: 6, seed: 95 });
    G.line(ctx, [[x, y], [x + Math.cos(a / 12 - 1.57) * r * 0.5, y + Math.sin(a / 12 - 1.57) * r * 0.5]], { color: '#2A2320', lw: 9, seed: 96 });
  }
  function kitchen(ctx, t) {
    ctx.fillStyle = '#F9E3B0'; ctx.fillRect(-300, -300, W + 600, H + 600);
    // window with curtains and a blue sky
    G.rrect(ctx, 90, 420, 420, 420, 10, { fill: '#9FD3EA', lw: 6, seed: 100 });
    G.line(ctx, [[300, 424], [300, 836]], { color: '#2A2320', lw: 5, seed: 101 });
    G.poly(ctx, [[70, 400], [210, 400], [150, 860], [70, 860]], { fill: '#E84A8A', lw: 5, seed: 102, step: 30 });
    G.poly(ctx, [[530, 400], [390, 400], [450, 860], [530, 860]], { fill: '#E84A8A', lw: 5, seed: 103, step: 30 });
    wallClock(ctx, 800, 520, 120, t);
    // tiles, counter, rice cooker, a jug
    G.rrect(ctx, -20, 960, W + 40, 300, 0, { fill: '#BFE6DF', lw: 4, seed: 110, hatch: { color: 'rgba(40,90,80,0.12)', gap: 60, angle: 0 } });
    G.rrect(ctx, -20, 1250, W + 40, 300, 6, { fill: '#B98A5E', lw: 5, seed: 111, hatch: { color: 'rgba(90,50,20,0.15)', gap: 14 } });
    G.rrect(ctx, -30, 1230, W + 60, 40, 6, { fill: '#EDE6D8', lw: 5, seed: 112 });
    G.rrect(ctx, 660, 1080, 180, 150, 40, { fill: '#F4F4F0', lw: 5, seed: 113 });
    G.rrect(ctx, 690, 1060, 120, 34, 14, { fill: '#D62E2E', lw: 4, seed: 114 });
    G.poly(ctx, [[900, 1230], [1010, 1230], [990, 1090], [920, 1090]], { fill: '#C9C9D1', lw: 5, seed: 115, step: 20 });
    G.rrect(ctx, -20, 1540, W + 40, 500, 0, { fill: '#D9C7A8', lw: 4, seed: 116, hatch: { color: 'rgba(90,60,30,0.12)', gap: 18 } });
  }
  // Mama's anger meter: four segments that only ever go UP
  function meter(ctx, t) {
    const lv = level(t), last = S.anger[lv - 1];
    const pop = last !== undefined ? 1 + 0.25 * U.pulse(t, last, 6) : 1;
    const x = SAFE.x + 40, y = SAFE.y + 30, w = 620;
    ctx.save(); ctx.translate(x + w / 2, y + 80); ctx.scale(pop, pop); ctx.translate(-(x + w / 2), -(y + 80));
    G.rrect(ctx, x, y, w, 160, 18, { fill: 'rgba(255,255,255,0.92)', lw: 5, seed: 130 });
    G.text(ctx, 'MAMA ANGER', x + 24, y + 48, { size: 38, ...BIG, color: '#2A2320' });
    const cols = ['#4CAF50', '#FFC107', '#FF7043', '#D62E2E'];
    for (let k = 0; k < 4; k++) G.rrect(ctx, x + 24 + k * 146, y + 72, 132, 64, 10, { fill: k < lv ? cols[k] : '#E6E1D6', lw: 4, seed: 131 + k });
    const word = ['CALM', 'HMM...', 'ANGRY', 'VOLCANO', 'MAX!!!'][Math.min(lv, 4)];
    G.text(ctx, word, x + w - 24, y + 48, { size: 34, ...BIG, align: 'right', color: cols[Math.max(0, Math.min(lv, 4) - 1)] || '#4CAF50' });
    ctx.restore();
  }
  function steam(ctx, x, y, t, k) {
    for (let i = 0; i < 5; i++) {
      const u = ((t * 1.4 + i / 5) % 1);
      ctx.save(); ctx.globalAlpha = (1 - u) * 0.8 * k;
      G.ellipse(ctx, x + (i % 2 ? 1 : -1) * (60 + u * 80), y - u * 260, 30 + u * 40, 26 + u * 30, { fill: '#FFFFFF', lw: 4, seed: 140 + i });
      ctx.restore();
    }
  }

  // ---------- shots ----------
  function hook(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5B2A86'); g.addColorStop(1, '#1E88E5');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1100, { n: 24, r0: 200, r1: 1600, color: 'rgba(255,255,255,0.12)', lw: 26, seed: 1, spin: -t * 0.6 });
    // a giant clock spinning backwards behind Adam
    ctx.save(); ctx.globalAlpha = 0.9; wallClock(ctx, 540, 1020, 260, ev.rewind1 + (t % 1.6)); ctx.restore();
    const am = mouthOf('adam', t);
    Ch.person(ctx, { x: 540, y: 2400, s: 2.3, pose: 'stand', style: CAST.adam, gesture: t < T(1, 1.6) ? 'thumbsUp' : 'shrug', eyes: 'normal', brows: t < T(1, 1.6) ? 'determined' : 'worried', mouth: am || 'smirk', seed: 200 });
    const p1 = ease.outBack(clamp((t - 0.35) / 0.3), 2.4);
    ctx.save(); ctx.translate(540, 470); ctx.rotate(-0.05); ctx.scale(p1, p1);
    rwIcon(ctx, -450, -10, 80, '#FFD23F');
    G.text(ctx, 'REWIND', 70, 30, { size: 140, align: 'center', ...BIG, color: '#FFD23F', stroke: '#2A2320', strokeW: 14 });
    G.text(ctx, '10 SECONDS', 0, 160, { size: 86, align: 'center', ...BIG, color: '#FFFFFF', stroke: '#2A2320', strokeW: 10 });
    ctx.restore();
    if (t >= T(1, 1.6)) {
      const p2 = ease.outBack(clamp((t - T(1, 1.6)) / 0.3), 2.4);
      ctx.save(); ctx.translate(540, 790); ctx.rotate(0.04); ctx.scale(p2, p2);
      G.rrect(ctx, -380, -70, 760, 120, 20, { fill: '#D62E2E', lw: 6, seed: 210 });
      G.text(ctx, "BUT ONE RULE...", 0, 20, { size: 72, align: 'center', ...BIG, color: '#FFFFFF' });
      ctx.restore();
    }
  }
  function twoShot(ctx, t, { adamPose = 'card', mamaMood = 'ask' } = {}) {
    kitchen(ctx, t);
    const mm = mouthOf('mama', t), am = mouthOf('adam', t), lv = level(t);
    const mama = { x: 300, y: 1760, s: 1.45 }, adam = { x: 790, y: 1760, s: 1.1 };
    const mBrows = lv >= 2 ? 'determined' : mamaMood === 'shock' ? 'up' : 'neutral';
    Ch.person(ctx, { ...mama, pose: 'stand', style: CAST.mama, gesture: mamaMood === 'point' ? 'point' : 'akimbo', look: 0.6, eyes: mamaMood === 'shock' ? 'wide' : 'normal', brows: mBrows, mouth: mm || (lv >= 2 ? 'flat' : 'smile'), sweat: 0, seed: 300 });
    if (lv >= 3) steam(ctx, mama.x, mama.y - 760, t, 1);
    if (adamPose === 'card') {
      const hR = [70, -250];
      Ch.person(ctx, { ...adam, pose: 'stand', style: CAST.adam, handR: hR, look: -0.6, brows: 'worried', mouth: am || 'wavy', sweat: 0.6, seed: 320 });
      card(ctx, adam.x + hR[0] * adam.s, adam.y + hR[1] * adam.s - 40, 0.32, 0.15, 0);
    } else if (adamPose === 'hide') {
      Ch.person(ctx, { ...adam, pose: 'stand', style: CAST.adam, crossArms: true, look: -0.6, eyes: 'normal', brows: 'up', mouth: am || 'smirk', sweat: lv >= 2 ? 0.8 : 0, seed: 320 });
    } else if (adamPose === 'tea') {
      const hR = [-110, -260];
      Ch.person(ctx, { ...adam, pose: 'stand', style: CAST.adam, handR: hR, handL: [-90, -230], look: -0.6, eyes: 'happy', mouth: am || 'grin', blush: 0.6, seed: 320 });
      tehTarik(ctx, adam.x + hR[0] * adam.s, adam.y + hR[1] * adam.s + 20, 1.2);
    } else if (adamPose === 'shock') {
      Ch.person(ctx, { ...adam, pose: 'stand', style: CAST.adam, gesture: 'facepalm', look: -0.6, eyes: 'wide', brows: 'worried', mouth: am || 'o', sweat: 1, seed: 320 });
    }
    meter(ctx, t);
  }
  const ask = (ctx, t) => twoShot(ctx, t, { adamPose: 'card' });
  const hide = (ctx, t) => twoShot(ctx, t, { adamPose: 'hide' });
  const tea = (ctx, t) => twoShot(ctx, t, { adamPose: 'tea' });

  function report(ctx, t) {
    const a = t - ev.report;
    ctx.fillStyle = '#FFF4D6'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 900, { n: 28, r0: 160, r1: 1600, color: 'rgba(214,46,46,0.25)', lw: 18, seed: 3, spin: a * 0.4 });
    const slam = lerp(1.6, 1, ease.outBack(clamp(a / 0.18), 2));
    card(ctx, 600, 900, 1.45 * slam, -0.06, clamp((a - 0.1) / 0.35));
    // Mama pops up from the bottom left, shocked
    const mm = mouthOf('mama', t);
    Ch.person(ctx, { x: 250, y: 2350 - 90 * ease.outBack(clamp(a / 0.3)), s: 2.0, pose: 'stand', style: CAST.mama, eyes: 'wide', brows: 'up', mouth: mm || 'o', look: 0.5, seed: 300 });
    meter(ctx, t);
  }
  function adamRw(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5B2A86'); g.addColorStop(1, '#1E88E5');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 900, { n: 20, r0: 160, r1: 1500, color: 'rgba(255,210,63,0.3)', lw: 30, seed: 4, spin: -t });
    Ch.person(ctx, { x: 540, y: 2200, s: 2.3, pose: 'stand', style: CAST.adam, gesture: 'cheer', eyes: 'closed', brows: 'determined', mouth: mouthOf('adam', t) || 'grin', seed: 200 });
  }
  // the rewind: the kitchen plays backwards under VHS lines, the counter runs 10 → 0
  function rewind(ctx, t, s, second) {
    const rw = inRewind(t) || S.rewinds[second ? 1 : 0];
    const u = clamp((t - rw[0]) / (rw[1] - rw[0]));
    ctx.save();
    ctx.translate(Math.sin(t * 70) * 10, 0);
    twoShot(ctx, t, { adamPose: second ? 'hide' : 'card', mamaMood: 'ask' });
    ctx.restore();
    ctx.save();
    ctx.fillStyle = 'rgba(40,20,90,0.35)'; ctx.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 12) { ctx.fillStyle = `rgba(255,255,255,${0.05 + 0.05 * G.rnd(y, Math.floor(t * 30))})`; ctx.fillRect(0, y, W, 3); }
    const band = ((1 - u) * 1.7 % 1) * H; ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, band, W, 60);
    ctx.restore();
    const p = ease.outBack(clamp((t - rw[0]) / 0.2), 2);
    ctx.save(); ctx.translate(540, 760); ctx.scale(p, p);
    rwIcon(ctx, -420, -20, 80, '#FFFFFF');
    G.text(ctx, 'REWIND', 70, 20, { size: 130, align: 'center', ...BIG, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
    const sec = Math.ceil(10 * (1 - u));
    G.text(ctx, `00:${String(sec).padStart(2, '0')}`, 0, 190, { size: 110, align: 'center', ...BIG, color: '#FFD23F', stroke: '#2A2320', strokeW: 10 });
    if (second) G.text(ctx, 'meter did NOT reset?!', 0, 300, { size: 54, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#FF7043', stroke: '#2A2320', strokeW: 8 });
    ctx.restore();
  }
  // the twist: Mama steams, Adam realises
  function twist(ctx, t) {
    const red = U.pulse(t, ev.anger3, 3);
    twoShot(ctx, t, { adamPose: t >= T(12, 2) ? 'shock' : 'tea', mamaMood: 'point' });
    ctx.save(); ctx.globalAlpha = 0.25 + 0.35 * red; ctx.fillStyle = '#D62E2E'; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
  function remember(ctx, t) {
    const a = t - ev.remember;
    ctx.fillStyle = '#2A0E14'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1000, { n: 24, r0: 200, r1: 1700, color: 'rgba(214,46,46,0.45)', lw: 30, seed: 6, spin: a * 0.3 });
    // memories of every rewind floating behind her
    ['RW #1', 'RW #2'].forEach((s, i) => {
      ctx.save(); ctx.globalAlpha = clamp((a - i * 0.2) / 0.3) * 0.85; ctx.translate([210, 870, 540][i], [640, 600, 420][i] - a * 20); ctx.rotate([-0.15, 0.12, -0.04][i]);
      G.rrect(ctx, -150, -60, 300, 120, 12, { fill: '#FBFAF4', lw: 5, seed: 150 + i });
      G.text(ctx, s, 0, 18, { size: 50, align: 'center', ...BIG, color: '#2A2320' });
      ctx.restore();
    });
    Ch.person(ctx, { x: 540, y: 2500, s: 2.6, pose: 'stand', style: CAST.mama, crossArms: true, eyes: 'normal', brows: 'determined', mouth: mouthOf('mama', t) || 'smirk', seed: 300 });
    steam(ctx, 540, 1030, t, 1);
    meter(ctx, t);
  }
  function rule(ctx, t) {
    const a = t - ev.rule;
    remember(ctx, t);
    ctx.fillStyle = `rgba(20,10,30,${0.55})`; ctx.fillRect(0, 0, W, H);
    const p = ease.outBack(clamp(a / 0.22), 2.6);
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.05); ctx.scale(p, p);
    G.rrect(ctx, -440, -240, 880, 470, 26, { fill: '#FFD23F', lw: 8, seed: 160 });
    G.text(ctx, 'THE RULE:', 0, -140, { size: 80, align: 'center', ...BIG, color: '#D62E2E' });
    G.text(ctx, 'MAMA', 0, -20, { size: 110, align: 'center', ...BIG, color: '#2A2320' });
    G.text(ctx, 'REMEMBERS', 0, 90, { size: 96, align: 'center', ...BIG, color: '#2A2320' });
    G.text(ctx, 'EVERY REWIND', 0, 190, { size: 74, align: 'center', ...BIG, color: '#2A2320' });
    ctx.restore();
  }
  function run(ctx, t, noBanner) {
    kitchen(ctx, t);
    const a = t - ev.run;
    const w = Ch.walk(t, { x0: 560, speed: 620, t0: ev.run, stride: 260, s: 1.1 });
    const wm = Ch.walk(t, { x0: 60, speed: 520, t0: ev.run + 0.3, stride: 300, s: 1.45 });
    Ch.person(ctx, { x: wm.x, y: 1760, s: 1.45, pose: 'walk', walk: Math.abs(wm.walk), style: CAST.mama, gesture: 'point', eyes: 'normal', brows: 'determined', mouth: 'open', seed: 300 });
    steam(ctx, wm.x, 1000, t, 1);
    Ch.person(ctx, { x: w.x, y: 1760, s: 1.1, pose: 'walk', walk: Math.abs(w.walk), style: CAST.adam, gesture: 'shrug', eyes: 'wide', brows: 'worried', mouth: mouthOf('adam', t) || 'open', sweat: 1, seed: 320 });
    // his power fails: REWIND ✗
    const p = ease.outBack(clamp((a - 0.5) / 0.25), 2);
    if (p > 0 && !noBanner) {
      ctx.save(); ctx.translate(540, 780); ctx.rotate(0.05); ctx.scale(p, p);
      G.rrect(ctx, -400, -80, 800, 150, 20, { fill: '#2A2320', lw: 6, seed: 170 });
      G.text(ctx, 'REWIND: BLOCKED', 0, 25, { size: 66, align: 'center', ...BIG, color: '#FF5252' });
      ctx.restore();
    }
    meter(ctx, t);
  }
  function end(ctx, t) {
    run(ctx, t, true);
    PK.title(ctx, t, 1, 'REWIND', 'NEXT: THE TRUTH FINGER', ev.end);
  }

  const film = Shots.film([
    { at: 0, draw: hook, cam: Shots.push(1, 1.06) },
    { at: ev.kitchen, draw: ask, in: 'whip', cam: Shots.push(1, 1.05) },
    { at: ev.report, draw: report, in: 'cut', cam: Shots.shake(24, ev.report, 6) },
    { at: ev.adamRw, draw: adamRw, in: 'cut', cam: Shots.push(1, 1.1) },
    { at: ev.rewind1, draw: (c, t, s) => rewind(c, t, s, false), in: 'flash' },
    { at: ev.back1, draw: hide, in: 'cut', cam: Shots.push(1, 1.05) },
    { at: ev.anger2, draw: hide, in: 'cut', cam: Shots.combine(Shots.shake(18, ev.anger2, 6), Shots.push(1.15, 1.2)) },
    { at: ev.rewind2, draw: (c, t, s) => rewind(c, t, s, true), in: 'flash' },
    { at: ev.back2, draw: tea, in: 'cut', cam: Shots.push(1, 1.06) },
    { at: ev.anger3, draw: twist, in: 'cut', cam: Shots.combine(Shots.shake(26, ev.anger3, 5), Shots.push(1.1, 1.18)) },
    { at: ev.remember, draw: remember, in: 'cut', cam: Shots.push(1, 1.1) },
    { at: ev.rule, draw: rule, in: 'flash', cam: Shots.shake(22, ev.rule, 5) },
    { at: ev.run, draw: run, in: 'cut' },
    { at: ev.end, draw: end, in: 'cut' },
  ]);

  Studio.film({
    post: { vignette: 0.22, grain: 0.04, paper: 0.3 },
    fadeOut: 0.6,
    async init() {
      VO = await Studio.loadJSON('out/voice.json');
      SUBS = Subs.fromVoice(VO, { maxWords: 4 });
    },
    draw(ctx, t) {
      film(ctx, t);
      if (t < ev.end) Subs.draw(ctx, t, SUBS, { style: 'pop', size: 76, y: capY(t) });
    },
  });
})();

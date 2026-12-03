// POWER KIDS · EP 2 · THE TRUTH FINGER. Every frame is a pure function of t; mouths follow out/voice.json.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Subs = globalThis.Subs, Shots = globalThis.Shots, S = globalThis.SCORE, Studio = globalThis.Studio, PK = globalThis.PK;
  const { clamp, lerp, ease } = U;
  const { T, ev } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CAST = globalThis.CAST;
  let VO = null, SUBS = [];
  const BIG = { fam: 'Bungee', weight: 400 };
  const mouthOf = (who, t) => { const mm = Subs.mouth(VO, t, who); return mm && mm.talking ? mm : null; };
  const capY = (t) => (t >= ev.class && t < ev.arjun) || (t >= ev.zap2 && t < ev.cikgu) || (t >= ev.laugh && t < ev.meiling) || (t >= ev.zap3 && t < ev.confess) ? 1120 : 960;
  const zapCount = (t) => S.zaps.filter((z) => z.t <= t).length;

  // ---------- the classroom ----------
  // where everyone is in the wide shot (sitting kids: origin = hips on the seat)
  const POS = {
    cikgu: { x: 800, y: 1400, s: 1.2, pose: 'stand' },
    aisyah: { x: 190, y: 1690, s: 1.12, pose: 'sit' },
    arjun: { x: 540, y: 1690, s: 1.12, pose: 'sit' },
    meiling: { x: 890, y: 1690, s: 1.12, pose: 'sit' },
  };
  const headOf = (who) => { const p = POS[who]; return [p.x, p.y - p.s * (p.pose === 'sit' ? 260 : 410)]; };
  function fan(ctx, x, y, t) { // the ceiling fan every Malaysian classroom has
    G.line(ctx, [[x, 0], [x, y]], { color: '#2A2320', lw: 6, seed: 500 });
    for (let k = 0; k < 3; k++) {
      const a = t * 9 + (k * Math.PI * 2) / 3, sx = Math.cos(a), sy = Math.sin(a) * 0.22;
      G.poly(ctx, [[x, y], [x + sx * 230 - sy * 30, y + sy * 230 + 8], [x + sx * 230 + sy * 30, y + sy * 230 - 8]], { fill: '#E6E1D6', lw: 4, seed: 501 + k, step: 30 });
    }
    G.ellipse(ctx, x, y, 34, 20, { fill: '#BDB6A8', lw: 4, seed: 505 });
  }
  function room(ctx, t) {
    ctx.fillStyle = '#F4E9C8'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, -20, 1180, W + 40, 900, 0, { fill: '#D7C3A0', lw: 4, seed: 510, hatch: { color: 'rgba(90,60,30,0.1)', gap: 18 } });
    // the green board
    G.rrect(ctx, 60, 470, 960, 470, 14, { fill: '#8E6444', lw: 6, seed: 511 });
    G.rrect(ctx, 85, 495, 910, 420, 8, { fill: '#2E5E4A', lw: 4, seed: 512, hatch: { color: 'rgba(255,255,255,0.04)', gap: 10 } });
    G.decor(() => {
      G.text(ctx, 'HOMEWORK', 130, 580, { size: 56, fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
      G.text(ctx, 'Math p. 45', 130, 670, { size: 46, fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
      G.text(ctx, '1/12', 920, 580, { size: 40, align: 'right', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    });
    fan(ctx, 540, 300, t);
  }
  function desk(ctx, x, y) {
    G.rrect(ctx, x - 170, y - 40, 340, 36, 6, { fill: '#C89B66', lw: 5, seed: 520 + x });
    G.rrect(ctx, x - 150, y - 8, 300, 300, 4, { fill: '#B5865A', lw: 5, seed: 521 + x, hatch: { color: 'rgba(90,50,20,0.15)', gap: 14 } });
  }
  function glow(ctx, x, y, r, a, color = '#FFE45C') {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,228,92,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.restore();
  }
  function bolt(ctx, A, B, t, seed, color) {
    const pts = [A]; const n = 9;
    for (let i = 1; i < n; i++) { const u = i / n; const j = (G.rnd(seed, i, Math.floor(t * 20)) - 0.5) * 70; pts.push([lerp(A[0], B[0], u) + j, lerp(A[1], B[1], u) + j * 0.6]); }
    pts.push(B);
    G.line(ctx, pts, { color: 'rgba(255,255,255,0.9)', lw: 26, seed, amp: 0 });
    G.line(ctx, pts, { color, lw: 12, seed: seed + 1, amp: 0 });
  }
  // the wide shot. `zap` = an active zap (draws a lightning bolt between the two people)
  function classroom(ctx, t, { mood = 'quiet', zap = null } = {}) {
    room(ctx, t);
    const za = zap ? t - zap.t : -1;
    const lit = (who) => zap && zap.to === who && za >= 0 && za < 1.4;
    // Cikgu at the front
    const cg = POS.cikgu;
    glow(ctx, cg.x, cg.y - 400, 380, lit('cikgu') ? 0.9 * (1 - za / 1.4) : 0);
    Ch.person(ctx, { ...cg, style: CAST.cikgu, gesture: mood === 'laugh' ? 'facepalm' : 'akimbo', look: -0.4, eyes: lit('cikgu') ? 'wide' : 'normal', brows: lit('cikgu') || mood === 'laugh' ? 'worried' : 'neutral', mouth: mouthOf('cikgu', t) || (lit('cikgu') ? 'o' : 'flat'), sweat: mood === 'laugh' ? 1 : 0, seed: 600 });
    for (const who of ['aisyah', 'arjun', 'meiling']) {
      const p = POS[who];
      const pointer = zap && zap.from === who && za >= -0.2 && za < 1.4;
      glow(ctx, p.x, p.y - 260 * p.s, 300, lit(who) ? 0.9 * (1 - za / 1.4) : 0);
      let gesture = mood === 'laugh' && who !== 'aisyah' ? 'clap' : null, sx = 1;
      if (pointer) { gesture = 'point'; sx = zap.to === 'aisyah' ? -1 : 1; }
      if (mood === 'laugh' && who === 'aisyah') gesture = 'thumbsUp';
      Ch.person(ctx, { ...p, sx, style: CAST[who], gesture, look: who === 'aisyah' ? 0.6 : who === 'meiling' ? -0.6 : 0, eyes: lit(who) ? 'wide' : mood === 'laugh' ? 'happy' : 'normal', brows: lit(who) ? 'worried' : pointer ? 'determined' : 'neutral', mouth: mouthOf(who, t) || (mood === 'laugh' ? 'grin' : lit(who) ? 'o' : 'smile'), blush: mood === 'laugh' ? 0.5 : 0, seed: 620 + p.x, shadow: false });
      desk(ctx, p.x, p.y + 30);
    }
    if (zap && za >= 0 && za < 0.9) {
      const fp = POS[zap.from], dir = zap.to === 'aisyah' ? -1 : 1;
      const A = [fp.x + dir * 150 * fp.s, fp.y - 190 * fp.s], Bp = headOf(zap.to);
      ctx.save(); ctx.globalAlpha = za < 0.6 ? 1 : 1 - (za - 0.6) / 0.3;
      bolt(ctx, A, [Bp[0], Bp[1] + 60], t, 700 + zap.t * 10, zap.from === 'meiling' ? '#B388FF' : '#FFD23F');
      ctx.restore();
      const p = ease.outBack(clamp(za / 0.18), 2.5);
      ctx.save(); ctx.translate(540, 880); ctx.rotate(-0.06); ctx.scale(p, p);
      G.text(ctx, 'TRUTH ZAP!', 0, 0, { size: 120, align: 'center', ...BIG, color: '#FFD23F', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    // the counter
    const n = zapCount(t);
    if (n > 0) {
      G.rrect(ctx, SAFE.x + 40, SAFE.y + 30, 470, 110, 18, { fill: 'rgba(255,255,255,0.92)', lw: 5, seed: 720 });
      G.text(ctx, `TRUTH ZAPS: ${n}`, SAFE.x + 70, SAFE.y + 105, { size: 52, ...BIG, color: '#2A2320' });
    }
  }
  // a close-up: one person, big, on rays; `lit` = they've just been zapped
  function close(ctx, t, who, { bg = '#3EC1F3', lit = false, gesture = null, sx = 1, eyes, brows, mouth, sweat = 0, text = null, textColor = '#FFD23F', tText = 0 } = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg); g.addColorStop(1, G.tint(bg, -0.35));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1300, { n: 24, r0: 200, r1: 1700, color: 'rgba(255,255,255,0.16)', lw: 26, seed: 7, spin: t * 0.4 });
    if (lit) glow(ctx, 540, 1400, 700, 0.75 + 0.15 * Math.sin(t * 20));
    const st = who === 'cikgu' ? 2.0 : 2.3;
    Ch.person(ctx, { x: 540, y: 2280, s: st, sx, pose: 'stand', style: CAST[who], gesture, eyes, brows, mouth: mouthOf(who, t) || mouth, sweat, seed: 800 + who.length });
    if (text) {
      const p = ease.outBack(clamp((t - tText) / 0.25), 2.4);
      ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(p, p);
      for (const [i, line] of text.entries()) G.text(ctx, line, 0, i * 130, { size: 110, align: 'center', ...BIG, color: i ? '#FFFFFF' : textColor, stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  // ---------- shots ----------
  function hook(ctx, t) {
    close(ctx, t, 'aisyah', { bg: '#14A38B', gesture: 'point', eyes: 'normal', brows: 'determined', mouth: 'smirk', text: ['TRUTH', 'FINGER'], tText: 0.3 });
    // sparkles on her fingertip
    for (let i = 0; i < 6; i++) { const a = t * 3 + i; G.star(ctx, 960 + Math.cos(a) * 70, 1420 + Math.sin(a) * 60, 18 + 8 * Math.sin(t * 6 + i), { fill: '#FFE45C', rot: a }); }
    if (t > T(1, 0.6)) {
      const p = ease.outBack(clamp((t - T(1, 0.6)) / 0.25), 2.4);
      ctx.save(); ctx.translate(540, 830); ctx.scale(p, p);
      G.rrect(ctx, -400, -60, 800, 110, 20, { fill: '#D62E2E', lw: 6, seed: 900 });
      G.text(ctx, "THEY CAN'T LIE", 0, 20, { size: 70, align: 'center', ...BIG, color: '#FFFFFF' });
      ctx.restore();
    }
  }
  const ask = (ctx, t) => classroom(ctx, t);
  const z1 = (ctx, t) => classroom(ctx, t, { zap: S.zaps[0] });
  const arjunC = (ctx, t) => close(ctx, t, 'arjun', { bg: '#FFB300', lit: true, gesture: 'facepalm', eyes: 'wide', brows: 'worried', mouth: 'o', sweat: 1, text: ['CONFESSION', '#1'], textColor: '#D62E2E', tText: ev.arjun });
  const z2 = (ctx, t) => classroom(ctx, t, { zap: S.zaps[1] });
  const cikguC = (ctx, t) => close(ctx, t, 'cikgu', { bg: '#FF7043', lit: true, gesture: 'shrug', eyes: 'wide', brows: 'worried', mouth: 'wavy', sweat: 1, text: ['CIKGU', 'TOO?!'], textColor: '#FFD23F', tText: ev.cikgu });
  const laugh = (ctx, t) => classroom(ctx, t, { mood: 'laugh' });
  const meiC = (ctx, t) => close(ctx, t, 'meiling', { bg: '#7E57C2', gesture: 'point', sx: -1, eyes: 'normal', brows: 'determined', mouth: 'smirk', text: ['YOUR', 'TURN'], textColor: '#B388FF', tText: ev.meiling + 0.2 });
  const z3 = (ctx, t) => classroom(ctx, t, { zap: S.zaps[2] });
  const aisyahC = (ctx, t) => close(ctx, t, 'aisyah', { bg: '#E84A8A', lit: true, gesture: 'facepalm', eyes: 'wide', brows: 'worried', mouth: 'o', sweat: 1, text: ['NASI', 'LEMAK?!'], textColor: '#FFD23F', tText: ev.confess + 0.6 });
  function angry(ctx, t) {
    close(ctx, t, 'arjun', { bg: '#D62E2E', gesture: 'point', sx: -1, eyes: 'normal', brows: 'determined', mouth: 'open' });
    // the empty nasi lemak wrap on his desk
    ctx.save(); ctx.translate(540, 1650); ctx.rotate(0.08);
    G.poly(ctx, [[-150, 0], [150, -20], [170, 90], [-160, 100]], { fill: '#7CB342', lw: 6, seed: 950, step: 30 });
    G.decor(() => G.text(ctx, 'EMPTY!', 0, 60, { size: 60, align: 'center', ...BIG, color: '#FFFFFF', stroke: '#2A2320', strokeW: 8 }));
    ctx.restore();
  }
  function rule(ctx, t) {
    const a = t - ev.rule;
    laugh(ctx, t);
    ctx.fillStyle = 'rgba(20,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
    const p = ease.outBack(clamp(a / 0.22), 2.6);
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.05); ctx.scale(p, p);
    G.rrect(ctx, -440, -230, 880, 440, 26, { fill: '#FFD23F', lw: 8, seed: 960 });
    G.text(ctx, 'THE RULE:', 0, -120, { size: 80, align: 'center', ...BIG, color: '#D62E2E' });
    G.text(ctx, 'IT WORKS', 0, 10, { size: 120, align: 'center', ...BIG, color: '#2A2320' });
    G.text(ctx, 'BOTH WAYS', 0, 140, { size: 120, align: 'center', ...BIG, color: '#2A2320' });
    ctx.restore();
  }
  function end(ctx, t) {
    laugh(ctx, t);
    PK.title(ctx, t, 2, 'TRUTH FINGER', 'NEXT: MY SHADOW HAS A MIND', ev.end);
  }

  const film = Shots.film([
    { at: 0, draw: hook, cam: Shots.push(1, 1.06) },
    { at: ev.class, draw: ask, in: 'whip', cam: Shots.push(1, 1.04) },
    { at: ev.zap1, draw: z1, in: 'flash', cam: Shots.shake(22, ev.zap1, 6) },
    { at: ev.arjun, draw: arjunC, in: 'cut', cam: Shots.push(1, 1.08) },
    { at: ev.zap2, draw: z2, in: 'flash', cam: Shots.shake(22, ev.zap2, 6) },
    { at: ev.cikgu, draw: cikguC, in: 'cut', cam: Shots.push(1, 1.08) },
    { at: ev.laugh, draw: laugh, in: 'cut', cam: Shots.shake(12, ev.laugh, 4) },
    { at: ev.meiling, draw: meiC, in: 'cut', cam: Shots.push(1.05, 1.15) },
    { at: ev.zap3, draw: z3, in: 'flash', cam: Shots.shake(26, ev.zap3, 6) },
    { at: ev.confess, draw: aisyahC, in: 'cut', cam: Shots.push(1, 1.08) },
    { at: ev.angry, draw: angry, in: 'cut', cam: Shots.shake(16, ev.angry, 6) },
    { at: ev.rule, draw: rule, in: 'flash', cam: Shots.shake(22, ev.rule, 5) },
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

// THE FILM: Payung Boy Part 20, Oyen datang rumah. One porch on a rainy evening, an overflowing gutter, a soaked orange cat at the gate,
// the red umbrella opened over the cat instead of Adam, a towel and a purr. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const YX = 200, YS = 0.86, YHEAD = GROUND - 404 * YS; // Aisyah
  const AX0 = 430, AX1 = 715, AS = 0.9, AHEAD = GROUND - 404 * AS; // Adam: on the porch, then out in the rain
  const CX = 855, CS = 0.6; // Oyen at the gate
  const EDGE = 690, ROOF = 840; // the porch roof's edge + its gutter
  const SPOUT = [EDGE - 6, ROOF + 18];
  const UX = CX, UR = 105, UTOP = 1085, URIM = 1150; // the umbrella open over the cat
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'tee', shirt: '#7FB8E0', sleeves: 'long', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#B9A0D8', sleeves: 'long', bottoms: 'pants', shorts: '#B9A0D8', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#F6E7C8', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const inside = (t) => t >= ev.masuk;
  const soaked = (t) => t >= ev.byur;
  const adamX = (t) => { if (inside(t)) return AX0; if (t < ev.lari) return AX0; return lerp(AX0, AX1, ease.inOutQuad(clamp((t - ev.lari) / (ev.payung - ev.lari - 0.12)))); };

  function drop(ctx, x, y, k, seed) { G.poly(ctx, [[x, y - 14 * k], [x + 7 * k, y], [x, y + 6 * k], [x - 7 * k, y]], { fill: '#9CC8F0', lw: 2.5, seed, step: 6 }); }
  function rain(ctx, t) {
    for (let i = 0; i < 70; i++) {
      const x = -150 + G.rnd(i, 1) * (W + 300), sp = 900 + G.rnd(i, 2) * 300, y = ((t * sp + G.rnd(i, 3) * 2000) % 1800) - 200;
      if (x < EDGE && y > 560) continue; // under the house + porch roof
      G.line(ctx, [[x, y], [x - 8, y + 34]], { color: 'rgba(200,225,245,0.75)', lw: 3, seed: 900 + i });
    }
  }
  function scene(ctx, t) {
    ctx.fillStyle = '#5E6E86'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    G.hatch(ctx, [-200, -200, W + 400, 900], { color: 'rgba(255,255,255,0.04)', gap: 18 });
    // the yard + a neighbour's fence beyond the gate
    G.rrect(ctx, EDGE - 20, 1150, W + 300, GROUND - 1150, 0, { fill: '#7A8A70', lw: 3, seed: 5 });
    // the gate post + gate
    G.rrect(ctx, 930, 1110, 56, GROUND - 1110, 4, { fill: '#D8CDB4', lw: 5, seed: 6 });
    for (let i = 0; i < 5; i++) G.line(ctx, [[986 + i * 34, 1150], [986 + i * 34, GROUND - 10]], { color: '#3A3A44', lw: 7, seed: 7 + i });
    G.line(ctx, [[986, 1150], [1200, 1150]], { color: '#3A3A44', lw: 9, seed: 13 });
    // the house: upper wall + tiled roof, then the porch
    G.rrect(ctx, -200, 560, EDGE + 200, GROUND - 560, 0, { fill: '#F2E3C4', lw: 5, seed: 20, hatch: { color: 'rgba(120,90,40,0.06)', gap: 18 } });
    G.poly(ctx, [[-220, 600], [-100, 470], [EDGE + 20, 470], [EDGE + 60, 600]], { fill: '#B5463E', lw: 5, seed: 21, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14 } });
    // the door + a warm lit window
    G.rrect(ctx, 20, 1010, 150, GROUND - 1010, 6, { fill: '#8A5A36', lw: 5, seed: 22 });
    G.ellipse(ctx, 145, 1210, 8, 8, { fill: '#F2C14E', lw: 2, seed: 23 });
    G.rrect(ctx, 470, 980, 160, 140, 6, { fill: '#F9D98A', lw: 5, seed: 24 });
    G.line(ctx, [[550, 980], [550, 1120]], { lw: 4, seed: 25 }); G.line(ctx, [[470, 1050], [630, 1050]], { lw: 4, seed: 26 });
    // the porch roof edge + gutter
    G.rrect(ctx, -200, ROOF - 50, EDGE + 200, 50, 0, { fill: '#9C3A33', lw: 5, seed: 27 });
    G.rrect(ctx, -200, ROOF, EDGE + 200, 22, 6, { fill: '#8E9AA2', lw: 4, seed: 28 });
    // porch tiles
    G.rrect(ctx, -200, GROUND - 14, EDGE + 200, 600, 0, { fill: '#D8B89A', lw: 4, seed: 29 });
    for (let i = 0; i < 10; i++) G.line(ctx, [[-200 + i * 100, GROUND - 14], [-230 + i * 100, GROUND + 520]], { color: 'rgba(90,60,30,0.18)', lw: 3, seed: 30 + i });
    G.rrect(ctx, EDGE - 10, GROUND - 14, W + 300, 600, 0, { fill: '#8A9A80', lw: 4, seed: 41 });
    for (let i = 0; i < 6; i++) { const u = ((t * 0.7 + i / 6) % 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - u); G.ellipse(ctx, EDGE + 60 + i * 70, GROUND + 30 + (i % 2) * 30, 10 + 30 * u, 3 + 8 * u, { fill: null, lw: 2.5, color: '#D8E8F2', seed: 42 + i }); ctx.restore(); } // ripples in puddles
    // the gutter overflows a little all along (a steady trickle), then gushes
    if (!inside(t)) for (let i = 0; i < 3; i++) { const u = ((t * 1.8 + i / 3) % 1); drop(ctx, SPOUT[0], SPOUT[1] + u * 420, 0.8, 50 + i); }
  }

  // ---------- the red umbrella ----------
  function openUmb(ctx, x, hand, k) {
    for (const [c, w] of [['#2A2320', 16], ['#B5793F', 10]]) G.line(ctx, [[x, UTOP + 10], [x, hand[1] + 10], [x - 4, hand[1] + 30], [x - 22, hand[1] + 38], [x - 36, hand[1] + 24]], { color: c, lw: w, seed: 840, step: 10 });
    const R = UR * k, pts = [];
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, URIM + Math.sin(a) * (URIM - UTOP) * k]); }
    for (let i = 0; i < 6; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / 6; pts.push([x + R - u * 2 * R, URIM - Math.sin(Math.PI * j / 5) * 16]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 5, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    for (const u of [-0.6, -0.2, 0.2, 0.6]) G.line(ctx, [[x, UTOP + 2], [x + u * R, URIM - 4]], { color: '#A82E4C', lw: 3.5, seed: 842 + u * 10 });
    G.line(ctx, [[x, UTOP], [x, UTOP - 20]], { color: '#2A2320', lw: 9, seed: 849 });
    for (let i = 0; i < 2; i++) { const u = ((t0g * 1.6 + i / 2) % 1); drop(ctx, x - R + 6 + i * (2 * R - 12), URIM + 4 + u * 90, 0.8, 850 + i); } // rain runs off the rims
  }
  let t0g = 0;
  function closedUmb(ctx, A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---------- the gush ----------
  function gush(ctx, t) {
    const ax = adamX(t);
    for (const p of S.pliks) { const a = t - (p - 0.25); if (a >= 0 && a < 0.3) drop(ctx, lerp(SPOUT[0], ax, a / 0.25), lerp(SPOUT[1], AHEAD - 60, clamp(a / 0.25)), 1.2, 860); }
    const a = t - ev.byur;
    if (a >= -0.06 && a < 0.9) {
      const top = SPOUT[1], bot = a < 0 ? lerp(top, AHEAD - 60, (a + 0.06) / 0.06) : AHEAD - 60, w = a < 0.5 ? 46 : 46 * (1 - (a - 0.5) / 0.4);
      ctx.save(); ctx.globalAlpha = 0.9;
      G.poly(ctx, [[SPOUT[0] - w * 0.5, top], [SPOUT[0] + w * 0.5, top], [ax + w, bot], [ax - w, bot]], { fill: '#8FC2EC', lw: 3, color: '#4A86B8', seed: 870, hatch: { color: 'rgba(255,255,255,0.4)', gap: 10 } });
      ctx.restore();
      for (let i = 0; i < 10; i++) { const u = clamp(a / 0.6); const ang = -Math.PI * (0.1 + 0.8 * G.rnd(i, 4)); drop(ctx, ax + Math.cos(ang) * 150 * u, AHEAD - 60 + Math.sin(ang) * 90 * u + 200 * u * u, 1.1, 880 + i); }
    }
  }

  // ---------- the cat (Oyen) ----------
  function cat(ctx, t) {
    if (inside(t)) return;
    const meow = S.meows.reduce((m, x) => Math.max(m, t >= x && t < x + 0.4 ? Math.sin(Math.PI * (t - x) / 0.4) : 0), 0);
    const dry = t >= ev.payung;
    Ch.cat(ctx, { x: CX, y: GROUND, s: CS, color: '#E89A50', look: -0.8, happy: dry ? 0.9 : 0, meow, seed: 740, t });
    if (!dry) for (let k = 0; k < 3; k++) { const u = ((t * 1.4 + k / 3) % 1); drop(ctx, CX - 30 + k * 30, GROUND - 120 + u * 100, 0.6, 760 + k); }
    if (t >= ev.byur + BEAT * 2) for (let i = 0; i < 2; i++) heartAt(ctx, CX + 10, GROUND - 150, 18, ev.byur + BEAT * 2 + i * 0.7, t);
  }

  // ---------- the people ----------
  function towel(ctx, x, y) { // a striped towel round his shoulders, wet hair still dripping
    G.rrect(ctx, x - 86, y, 172, 46, 22, { fill: '#9CC8F0', lw: 4, seed: 400 });
    for (const dx of [-50, 0, 50]) G.line(ctx, [[x + dx - 6, y + 4], [x + dx + 6, y + 42]], { color: '#F6F2E8', lw: 6, seed: 401 + dx });
    G.rrect(ctx, x + 40, y + 30, 40, 90, 10, { fill: '#9CC8F0', lw: 4, seed: 405 });
  }
  function people(ctx, t) {
    t0g = t;
    const ax = adamX(t);
    const a = { x: ax, y: GROUND, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'normal', mouth: 'flat', brows: 'neutral', look: 0.6, blush: 0 };
    const b = { x: YX, y: GROUND, s: YS, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.6, blush: 0.3 };
    const toA = (px, py) => [(px - ax) / AS, (py - GROUND) / AS];
    const run = t >= ev.lari && t < ev.payung;
    if (t >= ev.oyen && t < T(2)) { a.look = 0.2; a.mouth = 'flat'; a.brows = 'neutral'; b.look = 0.8; }
    if (t >= T(2) && t < T(2, 2)) { b.eyes = 'happy'; b.mouth = 'smirk'; a.look = 0.9; a.sweat = true; }
    if (t >= T(2, 2) && t < ev.lari) { a.eyes = 'normal'; a.mouth = 'wavy'; a.brows = 'worried'; a.look = 0.9; }
    if (run) { a.eyes = 'normal'; a.mouth = 'grin'; a.brows = 'determined'; a.y = GROUND - 16 * Math.abs(Math.sin((t - ev.lari) / BEAT * Math.PI)); a.handR = [120, -230]; b.eyes = 'wide'; b.mouth = 'o'; b.look = 0.9; }
    const UH = [UX - 30, 1232];
    if (t >= ev.payung && !inside(t)) { a.handR = toA(UH[0] - 4, UH[1] + 4); a.eyes = 'happy'; a.mouth = 'smile'; a.look = 0.7; a.lookY = 0.4; b.eyes = 'happy'; b.mouth = 'grin'; b.look = 0.9; b.blush = 0.8; }
    if (t >= ev.plik - 0.25 && t < ev.byur) { a.eyes = 'normal'; a.mouth = 'flat'; a.lookY = -0.6; a.look = 0; }
    if (soaked(t) && !inside(t)) { a.eyes = 'closed'; a.mouth = 'wavy'; a.brows = 'worried'; a.lookY = 0; a.sy = 1 - 0.06 * Math.exp(-(t - ev.byur) * 8); }
    if (t >= ev.byur + BEAT * 2 && !inside(t)) { a.eyes = 'normal'; a.look = 0.8; a.lookY = 0.3; }
    if (t >= T(5, 2) && !inside(t)) { b.eyes = 'happy'; b.mouth = 'open'; }
    if (inside(t)) { a.handL = toA(ax - 62, 1250); a.handR = toA(ax + 62, 1250); a.eyes = 'happy'; a.mouth = 'smile'; a.look = -0.4; a.blush = 0.5; b.look = 0.8; b.eyes = 'happy'; b.mouth = 'smirk'; }
    if (t >= ev.sweet) { a.eyes = 'happy'; a.mouth = 'grin'; a.blush = 1; b.mouth = 'smile'; b.blush = 1; }
    if (t >= T(8)) { b.eyes = 'happy'; b.mouth = 'grin'; a.look = -0.6; }
    Ch.person(ctx, b);
    if (t < ev.lari || inside(t)) closedUmb(ctx, [330, GROUND - 240], [360, GROUND - 10]); // propped by the porch since frame one
    Ch.person(ctx, a);
    if (run) closedUmb(ctx, [ax + 120 * AS, GROUND - 230 * AS], [ax + 330 * AS, GROUND - 170 * AS]);
    if (soaked(t) && !inside(t)) {
      for (const [dx, k] of [[-62, 0], [62, 1], [-80, 2], [80, 3]]) { const u = ((t * 1.6 + k * 0.25) % 1); drop(ctx, ax + dx, AHEAD - 10 + u * 160, 1, 240 + k); }
      for (let i = 0; i < 3; i++) G.line(ctx, [[ax - 36 + i * 30, AHEAD - 64], [ax - 40 + i * 30, AHEAD - 36]], { color: 'rgba(110,170,220,0.8)', lw: 5, seed: 250 + i });
    }
    if (t >= ev.payung && !inside(t)) {
      const k = 1 + 0.12 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24);
      openUmb(ctx, UX, UH, k);
      G.ellipse(ctx, UH[0], UH[1], 14, 13, { fill: CAST.adam.skin, lw: 4, seed: 251 });
    }
    if (inside(t)) {
      towel(ctx, ax, AHEAD + 62);
      for (let i = 0; i < 3; i++) G.line(ctx, [[ax - 36 + i * 30, AHEAD - 64], [ax - 40 + i * 30, AHEAD - 36]], { color: 'rgba(110,170,220,0.8)', lw: 5, seed: 260 + i });
      const nuz = t >= ev.sweet && t < ev.sweet + BEAT * 3 ? Math.sin((t - ev.sweet) * 8) * 0.5 : 0;
      Ch.cat(ctx, { x: ax + 4, y: 1290, s: 0.45, color: '#E89A50', look: -0.5 + nuz, happy: 1, seed: 740, t, shadow: false });
    }
    if (t >= ev.sweet) for (let i = 0; i < 4; i++) heartAt(ctx, (ax + YX) / 2 + (i - 1.5) * 70, 905, 22 + 6 * (i % 2), S.heartbeats[i], t);
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70;
      let bx, by = 560, tx, ty;
      if (b.who === 'aisyah') { bx = 360; [tx, ty] = toScreen(YX + 10, YHEAD - 80); }
      else { const ax = adamX(b.t0 + 0.01); bx = ax > 600 ? 620 : 560; [tx, ty] = toScreen(ax + 10, AHEAD - (b.t0 >= ev.masuk ? 100 : 80)); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1440 }, t));
    if (t < ev.oyen) {
      const a = 1 - clamp((t - ev.oyen + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 20', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.08);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Hujan lagi...', 0, 76); B('tapi rumah', 130, 84); B('makin penuh.', 240, 92);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Atuk cari Oyen?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 21 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end + 0.1) { endCard(ctx, t); return; }
      const sh = t >= ev.byur && t < ev.byur + 0.4 ? 10 * Math.exp(-(t - ev.byur) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      scene(ctx, t);
      rain(ctx, t);
      cat(ctx, t);
      people(ctx, t);
      gush(ctx, t);
      ctx.restore();
      let flash = 0;
      for (const [e, k] of [[ev.payung, 0.5], [ev.byur, 0.6], [ev.masuk, 0.8], [ev.sweet, 0.5], [ev.end, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,252,240,${Math.min(0.95, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

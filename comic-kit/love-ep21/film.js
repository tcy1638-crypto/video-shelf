// THE FILM: Payung Boy Part 21, Atuk cari Oyen. A sunny porch, a front gate, Atuk next door calling for his cat, Oyen handed over the
// gate and leaping straight back onto Adam's head, a cat bowl, a little family. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const YX0 = 200, YX1 = 420, YS = 0.86, YHEAD = GROUND - 404 * YS; // Aisyah
  const AX0 = 430, AX1 = 600, AS = 0.9, AHEAD = GROUND - 404 * AS; // Adam
  const KX = 830, KS = 0.86, KHEAD = GROUND - 404 * KS; // Atuk, outside the gate
  const PIL = 715, PTOP = 1110, GTOP = 1200; // gate pillar + gate
  const EDGE = 560, ROOF = 840; // the porch roof
  const CS = 0.45;
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'tee', shirt: '#7FB8E0', sleeves: 'long', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#F2B6C6', sleeves: 'long', bottoms: 'pants', shorts: '#F2B6C6', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#B9A0D8', skin: '#D59B72', shoes: '#F4F1EA' },
    atuk: { outfit: 'kameez', shirt: '#F6F2E8', sleeves: 'long', bottoms: 'pants', shorts: '#F6F2E8', skin: '#B07A55', hairStyle: 'short', hair: '#E8E8E8', facialHair: 'beard', headwear: 'topi', glasses: 'round' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const adamX = (t) => t < ev.lari ? AX0 : lerp(AX0, AX1, ease.inOutQuad(clamp((t - ev.lari) / (ev.give - ev.lari - 0.3))));
  const walking = (t) => t >= ev.lari && t < ev.give - 0.3;
  const aisyahX = (t) => t < ev.bowl ? YX0 : lerp(YX0, YX1, ease.inOutQuad(clamp((t - ev.bowl - BEAT) / (BEAT * 2))));
  const atukX = (t) => lerp(1150, KX, ease.outCubic(clamp((t - (ev.atuk - 0.8)) / 0.8)));
  const atukOn = (t) => t >= ev.atuk - 0.8;

  // where Oyen is
  function catState(t) {
    const ax = adamX(t), headSpot = [ax + 4, AHEAD - 52];
    const arms = [ax + 4, 1290], atuk = [KX - 14, GTOP + 10];
    if (t < ev.give - 0.3) return { x: arms[0], y: arms[1], s: CS, look: -0.5, where: 'adam' };
    if (t < ev.give) { const u = ease.inOutQuad(clamp((t - (ev.give - 0.3)) / 0.3)); return { x: lerp(arms[0], atuk[0], u), y: lerp(arms[1], atuk[1], u) - Math.sin(u * Math.PI) * 50, s: CS, look: 0.6, where: 'air' }; }
    const up = ev.lompat - 0.42;
    if (t < up) return { x: atuk[0], y: atuk[1], s: CS, look: t > up - BEAT * 1.5 ? -0.8 : 0.4, where: 'atuk' };
    if (t < ev.lompat) { const u = clamp((t - up) / 0.42); return { x: lerp(atuk[0], headSpot[0], u), y: lerp(atuk[1], headSpot[1], u) - Math.sin(u * Math.PI) * 190, s: lerp(CS, 0.4, u), look: -0.8, where: 'air' }; }
    if (t < ev.bowl) { const a = t - ev.lompat; return { x: headSpot[0], y: headSpot[1], s: 0.4, look: 0.3, sy: 1 - 0.18 * Math.exp(-a * 9), where: 'head' }; }
    return { x: arms[0], y: arms[1], s: CS, look: t >= ev.sweet ? -0.5 + Math.sin((t - ev.sweet) * 6) * 0.3 * clamp(1 - (t - ev.sweet) / (BEAT * 3)) : -0.5, where: 'adam' };
  }

  // ---------- the set ----------
  function scene(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#7EC4EE'); g.addColorStop(1, '#D8EEF6');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    for (let i = 0; i < 3; i++) { const x = 120 + i * 360 + (t * 8) % 60, y = 340 + (i % 2) * 110; for (let j = 0; j < 4; j++) G.ellipse(ctx, x + j * 32, y - (j % 2) * 16, 32, 22, { fill: '#FFFFFF', lw: 3, color: '#B8D4E6', seed: 2 + i * 5 + j }); }
    // Atuk's house across the lane
    G.poly(ctx, [[EDGE + 120, 1000], [EDGE + 340, 860], [W + 300, 860], [W + 300, 1000]], { fill: '#3D7A74', lw: 5, seed: 3 });
    G.rrect(ctx, EDGE + 140, 1000, W + 200, GROUND - 1000, 0, { fill: '#F2E3B8', lw: 5, seed: 4 });
    G.rrect(ctx, 930, 1060, 120, 130, 6, { fill: '#9CC8F0', lw: 5, seed: 5 });
    G.line(ctx, [[990, 1060], [990, 1190]], { lw: 4, seed: 6 });
    // the lane
    G.rrect(ctx, PIL, GROUND - 14, W + 300, 600, 0, { fill: '#C8C2B4', lw: 4, seed: 7 });
    // our house: wall + tiled roof + porch roof
    G.rrect(ctx, -200, 560, EDGE + 200, GROUND - 560, 0, { fill: '#F6E7C8', lw: 5, seed: 20, hatch: { color: 'rgba(120,90,40,0.06)', gap: 18 } });
    G.poly(ctx, [[-220, 600], [-100, 470], [EDGE + 20, 470], [EDGE + 60, 600]], { fill: '#B5463E', lw: 5, seed: 21, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14 } });
    G.rrect(ctx, 20, 1010, 150, GROUND - 1010, 6, { fill: '#8A5A36', lw: 5, seed: 22 });
    G.ellipse(ctx, 145, 1210, 8, 8, { fill: '#F2C14E', lw: 2, seed: 23 });
    G.rrect(ctx, 360, 990, 150, 130, 6, { fill: '#BFE3F2', lw: 5, seed: 24 });
    G.line(ctx, [[435, 990], [435, 1120]], { lw: 4, seed: 25 }); G.line(ctx, [[360, 1055], [510, 1055]], { lw: 4, seed: 26 });
    G.rrect(ctx, -200, ROOF - 50, EDGE + 200, 50, 0, { fill: '#9C3A33', lw: 5, seed: 27 });
    G.line(ctx, [[EDGE - 10, ROOF], [EDGE - 10, GROUND - 14]], { color: '#8A6A44', lw: 12, seed: 28 }); // porch post
    // porch tiles + our grass yard
    G.rrect(ctx, -200, GROUND - 14, EDGE + 200, 600, 0, { fill: '#D8B89A', lw: 4, seed: 29 });
    G.rrect(ctx, EDGE - 10, GROUND - 14, PIL - EDGE + 10, 600, 0, { fill: '#8CC56E', lw: 4, seed: 41 });
    // flowers in pots on the porch
    for (const [x, c] of [[250, '#E0476A'], [520, '#F2C14E']]) { G.rrect(ctx, x - 22, GROUND - 60, 44, 46, 6, { fill: '#C9733A', lw: 4, seed: 30 + x }); for (let i = 0; i < 3; i++) G.ellipse(ctx, x - 14 + i * 14, GROUND - 76 - (i % 2) * 10, 10, 10, { fill: c, lw: 3, seed: 32 + x + i }); }
  }
  function gate(ctx) {
    G.line(ctx, [[PIL + 30, GTOP], [W + 200, GTOP]], { color: '#3A3A44', lw: 10, seed: 80 });
    G.line(ctx, [[PIL + 30, GROUND - 24], [W + 200, GROUND - 24]], { color: '#3A3A44', lw: 10, seed: 81 });
    for (let i = 0; i <= 12; i++) G.line(ctx, [[PIL + 44 + i * 36, GTOP - 16], [PIL + 44 + i * 36, GROUND - 18]], { color: '#3A3A44', lw: 7, seed: 82 + i });
    for (let i = 0; i < 12; i++) G.ellipse(ctx, PIL + 62 + i * 36, GTOP - 16, 6, 6, { fill: '#F2C14E', lw: 2, seed: 95 + i });
    G.rrect(ctx, PIL - 32, PTOP, 64, GROUND - PTOP, 4, { fill: '#D8CDB4', lw: 5, seed: 70, hatch: { color: 'rgba(0,0,0,0.06)', gap: 12 } });
    G.rrect(ctx, PIL - 40, PTOP - 14, 80, 18, 3, { fill: '#B8AC90', lw: 4, seed: 71 });
  }

  // ---------- props ----------
  function closedUmb(ctx, A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function bowl(ctx, x, y, k = 1) {
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    G.poly(ctx, [[-46, -24], [46, -24], [34, 6], [-34, 6]], { fill: '#E0476A', lw: 4, seed: 600 });
    G.ellipse(ctx, 0, -24, 46, 10, { fill: '#A8743A', lw: 4, seed: 601 });
    G.text(ctx, 'OYEN', 0, -2, { size: 20, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    ctx.restore();
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }
  function drawCat(ctx, t) {
    const c = catState(t);
    const meow = S.meows.reduce((m, x) => Math.max(m, t >= x && t < x + 0.4 ? Math.sin(Math.PI * (t - x) / 0.4) : 0), 0);
    ctx.save(); ctx.translate(c.x, c.y); ctx.scale(1, c.sy || 1); ctx.translate(-c.x, -c.y);
    Ch.cat(ctx, { x: c.x, y: c.y, s: c.s, color: '#E89A50', look: c.look, happy: c.where === 'head' || t >= ev.bowl ? 1 : 0.6, meow, seed: 740, t, shadow: false });
    ctx.restore();
  }

  // ---------- people ----------
  function atuk(ctx, t) {
    if (!atukOn(t)) return;
    const x = atukX(t), c = catState(t);
    const p = { x, y: GROUND, s: KS, pose: 'stand', style: CAST.atuk, seed: 400, eyes: 'normal', mouth: 'open', brows: 'worried', look: -0.8, handR: [90, -150] };
    const toK = (px, py) => [(px - x) / KS, (py - GROUND) / KS];
    if (t < ev.atuk) p.y = GROUND - 10 * Math.abs(Math.sin((t - ev.atuk) * 9));
    if (t >= T(2)) { p.mouth = 'smile'; p.brows = 'neutral'; }
    const holding = t >= ev.give - 0.15 && c.where !== 'head' && t < ev.lompat - 0.3;
    if (holding) { p.handL = toK(KX - 80, GTOP - 20); p.handR = toK(KX + 40, GTOP - 20); p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= ev.lompat - 0.42 && t < ev.haha) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.handL = undefined; p.handR = [90, -150]; }
    if (t >= ev.haha) { p.eyes = 'happy'; p.mouth = 'open'; p.brows = 'neutral'; p.sy = 1 + 0.03 * Math.sin((t - ev.haha) * 30) * clamp(1 - (t - ev.haha) / 1.2); }
    if (t >= ev.bowl && t < ev.sweet) { p.handL = toK(KX - 100, GTOP - 40); p.mouth = 'smile'; }
    if (t >= ev.sweet) { p.gesture = 'wave'; p.handL = undefined; p.mouth = 'grin'; }
    Ch.person(ctx, p);
    if (!holding) G.line(ctx, [[x + 90 * KS, GROUND - 150 * KS - 10], [x + 98 * KS, GROUND - 4]], { color: '#6A4428', lw: 9, seed: 410 }); // walking stick
    else G.line(ctx, [[KX + 120, GTOP - 10], [KX + 140, GROUND - 4]], { color: '#6A4428', lw: 9, seed: 410 }); // leaning on the gate
  }
  function people(ctx, t) {
    const ax = adamX(t), yx = aisyahX(t), c = catState(t);
    const a = { x: ax, y: GROUND, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.3, lookY: 0.3, blush: 0 };
    const b = { x: yx, y: GROUND, s: YS, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.6, blush: 0.3 };
    const toA = (px, py) => [(px - ax) / AS, (py - GROUND) / AS];
    if (c.where === 'adam') { a.handL = toA(ax - 62, 1250); a.handR = toA(ax + 62, 1250); }
    if (t >= ev.atuk && t < T(2, 2)) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.look = 0.9; a.lookY = 0; b.look = 0.9; b.eyes = 'normal'; }
    if (t >= T(2, 2) && t < ev.lari) { a.eyes = 'normal'; a.mouth = 'wavy'; a.brows = 'worried'; a.look = -0.9; b.eyes = 'happy'; b.mouth = 'smile'; }
    if (walking(t)) { a.y = GROUND - 12 * Math.abs(Math.sin((t - ev.lari) / BEAT * Math.PI)); a.eyes = 'normal'; a.mouth = 'flat'; a.brows = 'worried'; a.look = 0.8; a.lookY = 0.2; }
    if (t >= ev.give - 0.3 && t < ev.give + 0.2) { a.handL = undefined; a.handR = toA(ax + 130, GTOP); a.look = 0.8; }
    if (t >= ev.give + 0.2 && t < ev.lompat) { a.handL = undefined; a.handR = undefined; a.eyes = 'normal'; a.mouth = 'wavy'; a.brows = 'worried'; a.look = 0.8; a.lookY = 0; }
    if (c.where === 'head') { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.lookY = -0.7; a.look = 0; a.sy = 1 - 0.06 * Math.exp(-(t - ev.lompat) * 8); b.eyes = 'happy'; b.mouth = 'open'; b.look = 0.9; }
    if (t >= ev.haha && t < ev.bowl) { a.eyes = 'happy'; a.mouth = 'grin'; a.brows = 'neutral'; a.lookY = -0.4; a.blush = 0.5; }
    if (t >= ev.bowl) { a.eyes = 'happy'; a.mouth = 'smile'; a.brows = 'neutral'; a.look = 0.8; a.lookY = 0.2; b.look = 0.9; b.eyes = 'happy'; b.mouth = 'smile'; }
    if (t >= ev.bowl + BEAT && t < ev.bowl + BEAT * 3) b.y = GROUND - 10 * Math.abs(Math.sin((t - ev.bowl) / BEAT * Math.PI));
    if (t >= ev.sweet) { a.eyes = 'happy'; a.mouth = 'grin'; a.blush = 1; a.look = -0.6; b.mouth = 'grin'; b.blush = 1; b.look = 0.7; }
    if (t >= T(8)) { b.eyes = 'happy'; b.mouth = 'grin'; }
    closedUmb(ctx, [300, GROUND - 240], [330, GROUND - 10]); // the red umbrella, propped by the porch since frame one
    Ch.person(ctx, b);
    Ch.person(ctx, a);
    if (t >= ev.sweet) for (let i = 0; i < 4; i++) heartAt(ctx, (ax + yx) / 2 + (i - 1.5) * 60, 905, 22 + 6 * (i % 2), S.heartbeats[i], t);
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    // Atuk's calls ring out
    for (const c of S.calls) { const a = t - c; if (a < 0 || a > 0.6) continue; ctx.save(); ctx.globalAlpha = 1 - a / 0.6; const [sx, sy] = toScreen(atukX(t) - 60, KHEAD - 20); for (let i = 0; i < 3; i++) G.line(ctx, [[sx - 20 - a * 60, sy - 30 + i * 30], [sx - 50 - a * 60, sy - 40 + i * 34]], { lw: 5, seed: 90 + i }); ctx.restore(); }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70, tm = b.t0 + 0.01;
      let bx, by = 560, tx, ty;
      if (b.who === 'aisyah') { const yx = aisyahX(tm); bx = yx < 300 ? 360 : 420; [tx, ty] = toScreen(yx + 10, YHEAD - 80); }
      else if (b.who === 'atuk') { bx = 700; [tx, ty] = toScreen(atukX(tm) - 20, KHEAD - 90); }
      else { const ax = adamX(tm), onHead = catState(tm).where === 'head'; bx = ax > 500 ? 560 : 520; [tx, ty] = toScreen(ax - 30, AHEAD - (onHead ? 150 : 80)); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1440 }, t));
    if (t < ev.atuk) {
      const a = 1 - clamp((t - ev.atuk + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 21', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.08);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Kucing pilih tuan...', 0, 66); B('dan Oyen', 130, 84); B('pilih kita.', 240, 92);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Balik kampung?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 22 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end + 0.1) { endCard(ctx, t); return; }
      const sh = t >= ev.lompat && t < ev.lompat + 0.4 ? 8 * Math.exp(-(t - ev.lompat) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      scene(ctx, t);
      atuk(ctx, t);
      gate(ctx);
      if (t >= ev.bowl && t < ev.sweet) bowl(ctx, KX - 100, GTOP - 30, pop(t, ev.bowl, 0.3));
      if (t >= ev.sweet) bowl(ctx, PIL, PTOP - 18, 0.9);
      people(ctx, t);
      drawCat(ctx, t);
      ctx.restore();
      let flash = 0;
      for (const [e, k] of [[ev.give, 0.4], [ev.lompat, 0.6], [ev.haha, 0.3], [ev.bowl, 0.5], [ev.sweet, 0.5], [ev.end, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,252,240,${Math.min(0.95, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

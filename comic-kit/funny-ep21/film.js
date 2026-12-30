// THE FILM: Main Wau! One windy padang, three kites (a small diamond, a bigger diamond, a giant wau bulan), a puddle in plain sight,
// a little brother with a plastic-bag kite that just keeps flying. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const RS = 1.0; // Amir
  const RX0 = 290, RX1 = 440;
  const JX = 790, JS = 0.66, JHEAD = GROUND - 404 * JS; // adik
  const PUD = [RX1 + 10, GROUND + 26]; // the puddle, there from frame one
  const BAG = [850, 820]; // adik's plastic-bag kite
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    amir: { outfit: 'tee', shirt: '#F2A65A', sleeves: 'short', bottoms: 'shorts', pants: '#3A5A78', shorts: '#3A5A78', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', shoes: '#2A6AB8' },
    adik: { outfit: 'tee', shirt: '#7FD08A', sleeves: 'short', bottoms: 'shorts', pants: '#4A4A58', shorts: '#4A4A58', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', shoes: '#E8584A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.stand;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const lvl = (t) => { let l = 0; for (const R of S.rounds) if (t >= R.t) l = R.lvl; return l; };
  const adikOn = (t) => t >= ev.adik;
  const fallen = (t) => t >= ev.stand + 0.22;

  // ---------- where Amir is ----------
  const amirX = (t) => t < ev.r2 ? RX0 : lerp(RX0, RX1, ease.outCubic(clamp((t - ev.r2) / 0.4)));
  function lift(t) {
    if (t < ev.r3) return 0;
    if (t < ev.stand) { if (frozen(t)) return 210; const u = clamp((t - ev.r3) / 0.5); return 210 * ease.outCubic(u) + 10 * Math.sin((t - ev.r3) * 4) * u; }
    return 210 * (1 - ease.inQuad(clamp((t - ev.stand) / 0.22)));
  }
  const handW = (t) => { const x = amirX(t), y = GROUND - lift(t); return [x + 110 * RS, y - 330 * RS]; };
  const headW = (t) => { const x = amirX(t), y = GROUND - lift(t); return fallen(t) ? [x, y - 254 * RS] : [x, y - 404 * RS]; };

  // ---------- the padang ----------
  function field(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 1250);
    g.addColorStop(0, '#6FB6E8'); g.addColorStop(0.7, '#BFE3F2'); g.addColorStop(1, '#F6E2B0');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    // small puffy clouds high up, drifting with the wind
    for (let i = 0; i < 4; i++) { const x = ((i * 330 + t * 30) % (W + 400)) - 200, y = 330 + (i % 2) * 120; for (let j = 0; j < 4; j++) G.ellipse(ctx, x + j * 34, y - (j % 2) * 18, 34, 24, { fill: '#FFFFFF', lw: 3, color: '#B8D4E6', seed: 10 + i * 5 + j }); }
    // distant kampung roofs + palms
    for (let i = 0; i < 5; i++) { const x = -150 + i * 280; G.poly(ctx, [[x, 1170], [x + 90, 1110], [x + 180, 1170]], { fill: '#B5463E', lw: 4, seed: 30 + i }); G.rrect(ctx, x + 14, 1170, 152, 70, 0, { fill: '#E8D6B0', lw: 4, seed: 40 + i }); }
    for (let i = 0; i < 4; i++) { const x = -60 + i * 340; G.line(ctx, [[x, 1240], [x + 14, 1050]], { color: '#8A6A44', lw: 10, seed: 50 + i }); for (let k = 0; k < 5; k++) { const a = -Math.PI + k * 0.8 + 0.2 * Math.sin(t * 2 + i); G.line(ctx, [[x + 14, 1050], [x + 14 + Math.cos(a) * 80, 1050 + Math.sin(a) * 30 + 30]], { color: '#4E8A3E', lw: 9, seed: 55 + i * 5 + k }); } }
    // grass
    G.rrect(ctx, -200, 1236, W + 400, 700, 0, { fill: '#8CC56E', lw: 4, seed: 70 });
    for (let i = 0; i < 26; i++) { const x = -180 + i * 55, y = 1280 + (i % 4) * 60, sw = 6 * Math.sin(t * 3 + i); G.line(ctx, [[x, y], [x + 6 + sw, y - 18]], { color: 'rgba(40,90,30,0.4)', lw: 3, seed: 71 + i }); }
    // the puddle
    G.ellipse(ctx, PUD[0], PUD[1], 125, 26, { fill: '#8A7A5A', lw: 4, color: '#5A4A30', seed: 99 });
    G.ellipse(ctx, PUD[0] - 30, PUD[1] - 6, 60, 8, { fill: 'rgba(200,225,245,0.5)', lw: 0, seed: 98 });
  }
  function windLines(ctx, t) {
    let k = 0;
    for (const R of S.rounds) { const a = t - R.t; if (a > -BEAT * 1.5 && a < 0.8) k = Math.max(k, R.lvl * (1 - clamp(a / 0.8))); }
    if (k <= 0) return;
    for (let i = 0; i < 5; i++) { const u = ((t * 2.2 + i / 5) % 1), y = 640 + i * 90; ctx.save(); ctx.globalAlpha = 0.7 * Math.min(1, k / 2); G.line(ctx, [[-100 + u * 1300, y], [40 + u * 1300, y - 6], [100 + u * 1300, y + 10]], { color: '#FFFFFF', lw: 5, seed: 110 + i }); ctx.restore(); }
  }

  // ---------- kites ----------
  function string(ctx, A, B, sag = 30) {
    G.line(ctx, [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + sag], B], { color: '#F6F2E8', lw: 2.5, seed: 120, step: 12 });
  }
  function diamond(ctx, x, y, s, rot, c1, c2, seed, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    for (let i = 0; i < 3; i++) { const w = 10 * Math.sin(t * 6 + i); G.line(ctx, [[0, 70 + i * 26], [w, 82 + i * 26]], { color: c2, lw: 5, seed: seed + 20 + i }); G.poly(ctx, [[w - 9, 84 + i * 26], [w + 9, 80 + i * 26], [w + 3, 92 + i * 26]], { fill: c1, lw: 2, seed: seed + 30 + i }); }
    G.poly(ctx, [[0, -70], [48, -10], [0, 70], [-48, -10]], { fill: c1, lw: 4, seed });
    G.poly(ctx, [[0, -70], [48, -10], [0, -10]], { fill: c2, lw: 3, seed: seed + 1 });
    G.poly(ctx, [[0, 70], [-48, -10], [0, -10]], { fill: c2, lw: 3, seed: seed + 2 });
    G.line(ctx, [[0, -70], [0, 70]], { color: '#6A4428', lw: 3, seed: seed + 3 }); G.line(ctx, [[-48, -10], [48, -10]], { color: '#6A4428', lw: 3, seed: seed + 4 });
    ctx.restore();
  }
  function wau(ctx, x, y, s, rot) { // a wau bulan: bow on top, wide wings, a crescent-moon tail
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.line(ctx, [[-120, -96], [0, -122], [120, -96]], { color: '#6A4428', lw: 4, seed: 160 }); // the hummer bow
    G.line(ctx, [[-120, -96], [120, -96]], { color: '#F6F2E8', lw: 2, seed: 161 });
    G.poly(ctx, [[-160, -10], [-110, -64], [-30, -84], [0, -104], [30, -84], [110, -64], [160, -10], [90, 6], [30, -10], [0, 10], [-30, -10], [-90, 6]], { fill: '#E8584A', lw: 5, seed: 162, hatch: { color: 'rgba(0,0,0,0.08)', gap: 12 } });
    G.poly(ctx, [[-120, -24], [-70, -54], [-20, -60], [-30, -20]], { fill: '#F2C14E', lw: 3, seed: 163 });
    G.poly(ctx, [[120, -24], [70, -54], [20, -60], [30, -20]], { fill: '#F2C14E', lw: 3, seed: 164 });
    G.poly(ctx, [[0, 0], [22, 40], [0, 64], [-22, 40]], { fill: '#3D7A74', lw: 4, seed: 165 }); // waist
    const moon = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (i / 12); moon.push([-110 * Math.cos(a), 70 + 60 * Math.sin(a)]); } for (let i = 12; i >= 0; i--) { const a = Math.PI * (i / 12); moon.push([-70 * Math.cos(a), 84 + 30 * Math.sin(a)]); }
    G.poly(ctx, moon, { fill: '#F2C14E', lw: 5, seed: 166 });
    for (const dx of [-60, 0, 60]) G.ellipse(ctx, dx, 116 - Math.abs(dx) * 0.3, 7, 7, { fill: '#E8584A', lw: 2, seed: 167 + dx });
    G.line(ctx, [[0, -104], [0, 120]], { color: '#6A4428', lw: 4, seed: 170 });
    ctx.restore();
  }
  function bagKite(ctx, x, y, t) {
    const b = Math.sin(t * 2.5) * 8;
    ctx.save(); ctx.translate(x, y + b); ctx.rotate(0.1 * Math.sin(t * 1.7));
    G.rrect(ctx, -34, -30, 68, 60, 14, { fill: '#F6F2E8', lw: 4, seed: 180 });
    G.ellipse(ctx, -16, -36, 10, 10, { fill: null, lw: 4, seed: 181 }); G.ellipse(ctx, 16, -36, 10, 10, { fill: null, lw: 4, seed: 182 });
    G.line(ctx, [[-20, 4], [20, 4]], { color: 'rgba(80,80,80,0.3)', lw: 3, seed: 183 });
    ctx.restore();
    return [x, y + b + 28];
  }
  // the small kite (round 1) and the bigger kite (round 2)
  function kites(ctx, t) {
    const hand = handW(t);
    if (t < T(3, 2)) { // small kite: hovers, dives onto his head, slides off to the grass
      const K1 = [560 + 20 * Math.sin(t * 1.6), 860 + 14 * Math.sin(t * 2.3)];
      let pos = K1, rot = 0.2 * Math.sin(t * 1.9), tied = true;
      const a = t - (ev.r1 - BEAT);
      const hd = headW(t);
      if (a >= 0 && t < ev.r1) { const u = ease.inQuad(clamp(a / BEAT)); pos = [lerp(K1[0], hd[0] + 10, u), lerp(K1[1], hd[1] - 80, u) - Math.sin(u * Math.PI) * 60]; rot = u * 3.2; }
      if (t >= ev.r1) { const b = t - ev.r1; pos = [hd[0] + 10, hd[1] - 80]; rot = Math.PI + 0.3 * Math.exp(-b * 6) * Math.sin(b * 30); if (b > BEAT * 2) { const u = ease.inQuad(clamp((b - BEAT * 2) / 0.4)); pos = [lerp(hd[0] + 10, hd[0] - 130, u), lerp(hd[1] - 80, GROUND - 30, u)]; rot = lerp(Math.PI, Math.PI * 1.5, u); tied = false; } }
      if (tied) string(ctx, hand, pos, 20);
      diamond(ctx, pos[0], pos[1], 0.8, rot, '#E0476A', '#F9D560', 130, t);
    } else if (t < ev.wau) {
      const k = pop(t, T(3, 2), 0.3);
      let pos = [600 + 22 * Math.sin(t * 1.4), 830 + 16 * Math.sin(t * 2.1)];
      if (t >= ev.r2 - BEAT * 0.1) { const u = ease.outCubic(clamp((t - (ev.r2 - BEAT * 0.1)) / 0.4)); pos = [lerp(pos[0], 790, u), lerp(pos[1], 760, u)]; }
      string(ctx, hand, pos, 10);
      diamond(ctx, pos[0], pos[1], 1.25 * k, -0.2 + 0.15 * Math.sin(t * 2.4), '#3D7A74', '#9CC8F0', 140, t);
    }
    if (t >= T(3, 2) && t < ev.wau) diamond(ctx, RX0 - 130, GROUND - 30, 0.8, Math.PI * 1.5, '#E0476A', '#F9D560', 130, 0); // the small kite lies on the grass
  }
  function wauPos(t) {
    const L = lift(t);
    if (t < ev.stand) return { x: amirX(t) + 250 + 14 * Math.sin(t * 1.3), y: 840 - L * 0.6 + 12 * Math.sin(t * 2), r: 0.06 * Math.sin(t * 1.7), tied: true };
    if (t < ev.smug - 0.7) { const a = t - ev.stand; return { x: amirX(t) + 250 + a * 260, y: 714 - a * 160, r: 0.2 + a * 0.3, tied: false }; }
    const u = ease.inOutQuad(clamp((t - (ev.smug - 0.7)) / 0.7)), hd = headW(t);
    if (t < ev.smug) return { x: lerp(hd[0] - 300, hd[0], u), y: lerp(620, hd[1] - 20, u) - Math.sin(u * Math.PI) * 50, r: lerp(0.6, 0.05, u), tied: false };
    return { x: hd[0], y: hd[1] - 20 + 4 * Math.exp(-(t - ev.smug) * 6) * Math.sin((t - ev.smug) * 30), r: 0.05, tied: false };
  }
  function bigWau(ctx, t) {
    if (t < ev.wau) return;
    const k = pop(t, ev.wau, 0.3), w = wauPos(t);
    if (w.tied) string(ctx, handW(t), [w.x, w.y + 60], 8);
    if (t >= ev.stand && t < ev.stand + 0.8) { const a = t - ev.stand, h = handW(t); string(ctx, h, [h[0] + 60 + a * 40, h[1] + 40 + a * 100], 0); } // the snapped string
    wau(ctx, w.x, w.y, 0.95 * k, w.r);
  }

  // ---------- people ----------
  function mud(ctx, t) {
    if (!fallen(t)) return;
    const a = t - (ev.stand + 0.22);
    if (a < 0.7) for (let i = 0; i < 9; i++) { const ang = -Math.PI * (0.1 + 0.8 * G.rnd(i, 4)), u = clamp(a / 0.6); G.ellipse(ctx, PUD[0] + Math.cos(ang) * 230 * u, PUD[1] - 20 + Math.sin(ang) * 220 * u + 300 * u * u, 9, 7, { fill: '#7A5A3A', lw: 2, seed: 300 + i }); }
    const hd = headW(t), spots = [[-34, 20], [30, 30], [-6, -40], [44, 2]];
    for (let i = 0; i < spots.length; i++) G.ellipse(ctx, hd[0] + 8 + spots[i][0], hd[1] + spots[i][1], 10, 7, { fill: 'rgba(110,80,50,0.75)', lw: 0, seed: 320 + i });
  }
  function amir(ctx, t) {
    const x = amirX(t), L = lift(t);
    const p = { x, y: GROUND - L, s: RS, pose: 'stand', style: CAST.amir, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6, lookY: -0.4 };
    p.handR = [110, -330];
    if (t >= ev.r1 - BEAT && t < ev.r1) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (t >= ev.r1 && t < ev.r1 + BEAT * 3) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.sy = 1 - 0.07 * Math.exp(-(t - ev.r1) * 8); }
    if (t >= ev.r2 && t < ev.r2 + BEAT * 3) { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.rot = 0.12 * (1 - clamp((t - ev.r2 - 0.4) / 0.6)); }
    if (t >= ev.wau && t < ev.r3) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; }
    if (t >= ev.r3 && t < ev.siap) { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.lookY = 0.5; p.sweat = true; }
    if (t >= ev.siap && t < ev.freeze) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.handL = [-110, -330]; p.lookY = 0; }
    if (frozen(t)) { p.eyes = 'normal'; p.mouth = 'flat'; p.look = 0.3; p.lookY = 0.6; p.handL = null; }
    if (t >= ev.stand) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.lookY = 0; p.handR = [110, -300]; }
    if (fallen(t)) { p.pose = 'floor'; p.handR = undefined; p.handL = undefined; p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'worried'; p.look = 0.8; p.sy = 1 - 0.08 * Math.exp(-(t - ev.stand - 0.22) * 8); }
    if (t >= ev.kawan) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'neutral'; p.look = 0.9; }
    if (t >= ev.smug) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = 0.3; }
    Ch.person(ctx, p);
    mud(ctx, t);
  }
  function sandal(ctx, t) { // his selipar flies off in round 2
    if (t < ev.r2) return;
    const a = clamp((t - ev.r2) / 0.7), x = lerp(RX0 + 20, 150, a), y = lerp(GROUND - 10, GROUND + 20, a) - Math.sin(a * Math.PI) * 260;
    ctx.save(); ctx.translate(x, y); ctx.rotate(a * 8);
    G.rrect(ctx, -34, -10, 68, 20, 10, { fill: '#2A6AB8', lw: 4, seed: 340 }); G.line(ctx, [[-10, -8], [4, 8], [18, -8]], { color: '#F6F2E8', lw: 4, seed: 341 });
    ctx.restore();
  }
  function adik(ctx, t) {
    if (!adikOn(t)) return;
    const k = pop(t, ev.adik, 0.35);
    const p = { x: JX, y: GROUND, s: JS * k, pose: 'stand', style: CAST.adik, seed: 700, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.7, handR: [70, -320] };
    if (t >= ev.r3 && t < ev.siap) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.lookY = -0.4; }
    if (t >= ev.stand) { p.eyes = 'happy'; p.mouth = 'smirk'; }
    if (t >= ev.kawan) { p.eyes = 'happy'; p.mouth = 'grin'; }
    Ch.person(ctx, p);
    const h = [JX + 70 * JS * k, GROUND - 320 * JS * k];
    const kp = [lerp(h[0], BAG[0], k), lerp(h[1], BAG[1], k)];
    const end = bagKite(ctx, kp[0], kp[1], t);
    string(ctx, h, end, 10);
  }

  // ---------- words ----------
  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 30, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70;
      const tm = b.t0 + 0.3, up = lift(tm) > 50 && tm < ev.stand;
      let bx, by = up ? 520 : 600, tx, ty;
      if (b.who === 'adik') { bx = 700; if (up) { by = 900; bx = 770; } [tx, ty] = toScreen(JX - 10, JHEAD - 80); }
      else { const hd = headW(tm); bx = up ? 330 : 380; [tx, ty] = toScreen(hd[0] - 10, hd[1] - 90); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.stand - 0.15, text: '"How does he get down"...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'MAIN', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'WAU!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'ANGIN  1', 0, 0, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#9CC8F0' });
    G.text(ctx, 'AMIR  0', 0, 140, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // a smug wind-cloud mascot, blowing
    const cx = W / 2, cy = SAFE.y + 640 + 8 * Math.sin(t * 5);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.06 * Math.sin(t * 3));
    for (let i = 0; i < 6; i++) { const ang = i * 1.05; G.ellipse(ctx, Math.cos(ang) * 110, Math.sin(ang) * 77, 115, 100, { fill: '#F6F2E8', lw: 4, color: '#9CC8F0', seed: 930 + i }); }
    G.ellipse(ctx, 0, 0, 140, 120, { fill: '#F6F2E8', lw: 0, seed: 937 });
    G.ellipse(ctx, -55, -20, 26, 22, { fill: '#FFFFFF', lw: 4, seed: 940 }); G.ellipse(ctx, 55, -20, 26, 22, { fill: '#FFFFFF', lw: 4, seed: 941 });
    G.ellipse(ctx, -50, -16, 10, 10, { fill: '#2A2320', lw: 0, seed: 942 }); G.ellipse(ctx, 60, -16, 10, 10, { fill: '#2A2320', lw: 0, seed: 943 });
    G.line(ctx, [[-84, -40], [-30, -32]], { lw: 6, seed: 944 }); G.line(ctx, [[30, -32], [84, -40]], { lw: 6, seed: 945 });
    G.ellipse(ctx, 0, 54, 20, 16, { fill: '#2A2320', lw: 0, seed: 946 }); // blowing
    ctx.restore();
    for (let i = 0; i < 3; i++) { const u = ((t * 1.5 + i / 3) % 1); G.line(ctx, [[cx + 60 + u * 220, cy + 40 + i * 24], [cx + 120 + u * 220, cy + 36 + i * 24]], { color: '#9CC8F0', lw: 5, seed: 947 + i }); }
    wau(ctx, cx - 330, cy - 120 + 10 * Math.sin(t * 3), 0.45, -0.2);
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 950 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'selalu main wau!', W / 2, SAFE.y + 1130, { size: 62, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.r1, 6], [ev.r2, 10], [ev.r3, 14], [ev.stand + 0.22, 14], [ev.kawan, 6], [ev.smug, 8]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      field(ctx, t);
      windLines(ctx, t);
      adik(ctx, t);
      sandal(ctx, t);
      kites(ctx, t);
      amir(ctx, t);
      bigWau(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const [e, k] of [[ev.r1, 0.5], [ev.r2, 0.5], [ev.r3, 0.6], [ev.siap, 0.4], [ev.freeze, 0.5], [ev.stand, 0.6], [ev.kawan, 0.5], [ev.smug, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

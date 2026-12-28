// THE FILM: Payung Boy Part 19, jiran baru. One street in front of the neighbour's gate, a tray of karipap, an orange cat on the gate
// pillar, the red umbrella flipped open upside down as a bowl, a sliding gate and a familiar Atuk. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const YX = 235, YS = 0.86, YHEAD = GROUND - 404 * YS; // Aisyah
  const AX = 500, AS = 0.9, AHEAD = GROUND - 404 * AS; // Adam
  const KX = 870, KS = 0.86, KHEAD = GROUND - 404 * KS; // Atuk
  const PIL = 700, PTOP = 1085; // the gate pillar + its top, where the cat sits
  const BELL = [PIL, 1160];
  const TRAY = [AX + 30, GROUND - 175 * AS];
  const UX = 330, UR = 105, URIM = 1205, UD = 85; // the upside-down umbrella bowl
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'tee', shirt: '#7FB8E0', sleeves: 'long', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#E8A0B8', sleeves: 'long', bottoms: 'pants', shorts: '#E8A0B8', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#F6E7C8', skin: '#D59B72', shoes: '#F4F1EA' },
    atuk: { outfit: 'kameez', shirt: '#F6F2E8', sleeves: 'long', bottoms: 'pants', shorts: '#F6F2E8', skin: '#B07A55', hairStyle: 'short', hair: '#E8E8E8', facialHair: 'beard', headwear: 'topi', glasses: 'round' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const umbOpen = (t) => t >= ev.buka;
  const gateF = (t) => clamp((t - (ev.atuk - 0.08)) / 0.08);

  function street(ctx, t) {
    ctx.fillStyle = '#BFE3F2'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    // distant terrace roofs
    for (let i = 0; i < 6; i++) { const x = -100 + i * 220; G.poly(ctx, [[x, 900], [x + 110, 820], [x + 220, 900]], { fill: '#C9584E', lw: 4, seed: 10 + i }); G.rrect(ctx, x + 10, 900, 200, 160, 0, { fill: '#F4EAD8', lw: 4, seed: 20 + i }); }
    // their low wall on the left, grass verge
    G.rrect(ctx, -200, 1150, PIL - 30 + 200, GROUND - 1150, 0, { fill: '#E8DCC4', lw: 4, seed: 30, hatch: { color: 'rgba(120,90,40,0.08)', gap: 18 } });
    // Atuk's house behind the gate: a wall, a door, a pot of flowers
    G.rrect(ctx, PIL + 30, 900, 400, GROUND - 900, 0, { fill: '#F2E3B8', lw: 4, seed: 40 });
    G.rrect(ctx, KX - 70, 1000, 140, 250, 6, { fill: '#8A5A36', lw: 5, seed: 41 });
    G.ellipse(ctx, KX + 45, 1130, 8, 8, { fill: '#F2C14E', lw: 2, seed: 42 });
    G.rrect(ctx, PIL + 30, 1250, 400, 20, 0, { fill: '#C9A06A', lw: 3, seed: 43 });
    // pavement
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#C8C2B4', lw: 4, seed: 50 });
    for (let i = 0; i < 9; i++) G.line(ctx, [[-200 + i * 170, GROUND - 10], [-240 + i * 170, GROUND + 520]], { color: 'rgba(60,60,60,0.15)', lw: 3, seed: 51 + i });
    G.rrect(ctx, -200, 1340, PIL - 30 + 200, 50, 0, { fill: '#7FB86A', lw: 3, seed: 60 });
  }
  function pillar(ctx) {
    G.rrect(ctx, PIL - 32, PTOP, 64, GROUND - PTOP, 4, { fill: '#D8CDB4', lw: 5, seed: 70, hatch: { color: 'rgba(0,0,0,0.06)', gap: 12 } });
    G.rrect(ctx, PIL - 40, PTOP - 14, 80, 18, 3, { fill: '#B8AC90', lw: 4, seed: 71 });
    G.rrect(ctx, BELL[0] - 16, BELL[1] - 20, 32, 40, 5, { fill: '#F6F2E8', lw: 3, seed: 72 });
    G.ellipse(ctx, BELL[0], BELL[1], 7, 7, { fill: '#E8584A', lw: 2, seed: 73 });
  }
  function gate(ctx, t) {
    const off = 400 * gateF(t), x0 = PIL + 32 + off, x1 = x0 + 360;
    if (x0 > W + 100) return;
    G.line(ctx, [[x0, 1080], [x1, 1080]], { color: '#3A3A44', lw: 10, seed: 80 });
    G.line(ctx, [[x0, GROUND - 20], [x1, GROUND - 20]], { color: '#3A3A44', lw: 10, seed: 81 });
    for (let i = 0; i <= 10; i++) G.line(ctx, [[x0 + i * 36, 1060], [x0 + i * 36, GROUND - 14]], { color: '#3A3A44', lw: 7, seed: 82 + i });
    for (let i = 0; i < 10; i++) G.ellipse(ctx, x0 + 18 + i * 36, 1060, 6, 6, { fill: '#F2C14E', lw: 2, seed: 95 + i });
  }

  // ---------- props ----------
  function karipap(ctx, x, y, rot, seed) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI + (i / 12) * Math.PI; pts.push([Math.cos(a) * 30, Math.sin(a) * 22]); }
    G.shape(ctx, pts, { fill: '#E8B04A', lw: 3.5, seed, closed: true });
    for (let i = 0; i < 6; i++) G.line(ctx, [[-26 + i * 10, -12 - Math.sin((i + 0.5) / 6 * Math.PI) * 10], [-22 + i * 10, -18 - Math.sin((i + 0.5) / 6 * Math.PI) * 10]], { lw: 2.5, seed: seed + 1 + i, color: '#A8702A' });
    ctx.restore();
  }
  const kStart = (k) => [TRAY[0] + k.dx, TRAY[1] - 22];
  const kEnd = (k) => [UX + k.dx * 1.1, URIM - 12 - (k.i % 2) * 14];
  function trayPos(t) { // held at the chest, then flips off on the leap and lands at his feet
    if (t < ev.lompat) return [TRAY[0], TRAY[1], 0];
    const u = clamp((t - ev.lompat) / 0.5);
    return [lerp(TRAY[0], AX + 110, u), lerp(TRAY[1], GROUND - 8, ease.inQuad(u)) - 120 * Math.sin(Math.PI * u), u * Math.PI * 1.0];
  }
  function tray(ctx, t) {
    const [x, y, r] = trayPos(t);
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    G.ellipse(ctx, 0, 0, 110, 16, { fill: '#C9A24A', lw: 4, seed: 300 });
    G.ellipse(ctx, 0, -2, 92, 10, { fill: '#F6E7C8', lw: 2, seed: 301 });
    ctx.restore();
    if (t < ev.lompat) S.karipaps.forEach((k) => { const [kx, ky] = kStart(k); karipap(ctx, kx, ky - (k.i % 2) * 18, 0, 310 + k.i * 10); });
  }
  function flying(ctx, t) {
    if (t < ev.lompat || t >= ev.tangkap) return;
    const u = (t - ev.lompat) / (ev.tangkap - ev.lompat);
    S.karipaps.forEach((k) => { const [x0, y0] = kStart(k), [x1, y1] = kEnd(k); karipap(ctx, lerp(x0, x1, ease.inOutQuad(u)), lerp(y0, y1, u) - k.h * 4 * u * (1 - u), u * 6 * (k.i % 2 ? 1 : -1), 310 + k.i * 10); });
  }
  function bowl(ctx, t) { // the umbrella opened upside down: canopy below the rim, shaft up to the handle
    const k = 1 + 0.12 * Math.exp(-(t - ev.buka) * 9) * Math.cos((t - ev.buka) * 24);
    const land = t >= ev.tangkap ? 1 + 0.08 * Math.exp(-(t - ev.tangkap) * 10) * Math.cos((t - ev.tangkap) * 30) : 1;
    const R = UR * k, D = UD * k * land;
    if (t >= ev.tangkap) S.karipaps.forEach((kk) => { const [x, y] = kEnd(kk); karipap(ctx, x, y + (land - 1) * 40, 0.15 * (kk.i - 2), 310 + kk.i * 10); });
    const pts = [];
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push([UX + Math.cos(a) * R, URIM + Math.sin(a) * D]); }
    for (let i = 0; i < 6; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / 6; pts.push([UX - R + u * 2 * R, URIM + Math.sin(Math.PI * j / 5) * 14]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 5, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    for (const u of [-0.6, -0.2, 0.2, 0.6]) G.line(ctx, [[UX, URIM + D - 2], [UX + u * R, URIM + 8]], { color: '#A82E4C', lw: 3.5, seed: 842 + u * 10 });
    for (const [c, w] of [['#2A2320', 16], ['#B5793F', 9]]) G.line(ctx, [[UX, URIM + D], [UX, URIM - 100], [UX - 4, URIM - 122], [UX - 24, URIM - 130], [UX - 40, URIM - 114]], { color: c, lw: w, seed: 845, step: 10 });
  }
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

  // ---------- the cat (Oyen) ----------
  const HEADTOP = AHEAD - 62;
  function catPos(t) {
    const perch = [PIL, PTOP - 4];
    if (t < ev.lompat - 0.35) return { p: perch, s: 0.55, look: t >= ev.eyes ? -0.8 : -0.3, happy: 0.4 };
    if (t < ev.lompat) { const u = (t - (ev.lompat - 0.35)) / 0.35; return { p: [lerp(perch[0], TRAY[0] + 20, u), lerp(perch[1], TRAY[1] - 8, ease.inQuad(u)) - 120 * Math.sin(Math.PI * u)], s: 0.55, look: -0.8, happy: 0.8 }; }
    if (t < ev.head) { const u = clamp((t - ev.lompat - 0.15) / (ev.head - ev.lompat - 0.15)); return { p: [lerp(TRAY[0] + 20, AX, u), lerp(TRAY[1] - 8, HEADTOP, u) - 90 * Math.sin(Math.PI * u)], s: 0.55, look: -0.4, happy: 0.9 }; }
    if (t < ev.sweet) return { p: [AX, HEADTOP], s: 0.5, look: 0.2, happy: 0.9, karipap: true };
    return { p: [AX, TRAY[1] + 30], s: 0.5, look: 0, happy: 1, karipap: false, cuddle: true };
  }
  function cat(ctx, t) {
    const c = catPos(t);
    Ch.cat(ctx, { x: c.p[0], y: c.p[1], s: c.s, color: '#F2A65A', look: c.look, happy: c.happy, seed: 740, shadow: false, t });
    if (c.karipap) karipap(ctx, c.p[0] + 4, c.p[1] - 128 * c.s + 26, 0.2, 380);
  }

  // ---------- the people ----------
  function people(ctx, t) {
    const a = { x: AX, y: GROUND, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.5, blush: 0.3 };
    const b = { x: YX, y: GROUND, s: YS, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.6, blush: 0.4 };
    const toA = (px, py) => [(px - AX) / AS, (py - GROUND) / AS], toB = (px, py) => [(px - YX) / YS, (py - GROUND) / YS];
    if (t < ev.lompat) { a.handL = toA(TRAY[0] - 80, TRAY[1] + 6); a.handR = toA(TRAY[0] + 80, TRAY[1] + 6); }
    if (t >= ev.nervous && t < ev.loceng) { a.blush = 0.8; b.blush = 1; b.eyes = 'normal'; a.look = 0.8; }
    if (t >= ev.loceng - BEAT * 0.5 && t < ev.loceng + BEAT * 1.2) { a.handR = toA(BELL[0] - 12, BELL[1]); a.mouth = 'grin'; a.look = 0.8; }
    if (t >= ev.eyes && t < ev.lompat) { b.eyes = 'wide'; b.mouth = 'o'; b.brows = 'up'; b.look = 0.9; a.look = 0.9; a.eyes = 'normal'; }
    if (t >= ev.lompat) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.blush = 0; a.look = 0; a.lookY = -0.6; a.sx = 1 - 0.07 * Math.exp(-(t - ev.lompat) * 8) * Math.cos((t - ev.lompat) * 30); a.handL = [-110, -330]; a.handR = [110, -330]; b.eyes = 'wide'; b.mouth = 'o'; b.brows = 'up'; b.lookY = -0.6; b.look = 0.4; }
    if (umbOpen(t)) b.handR = toB(UX - 10, URIM - 108);
    if (t >= ev.tangkap) { b.eyes = 'happy'; b.mouth = 'grin'; b.brows = 'neutral'; b.lookY = 0; b.look = 0.6; b.blush = 0.8; }
    if (t >= ev.head) { a.handL = null; a.handR = null; a.eyes = 'normal'; a.mouth = 'wavy'; a.brows = 'worried'; a.lookY = -0.8; a.look = 0; a.sweat = true; }
    if (t >= ev.atuk) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.lookY = 0; a.look = 0.9; a.sweat = false; b.eyes = 'wide'; b.mouth = 'o'; b.look = 0.9; }
    if (t >= ev.atuk + BEAT * 2) { a.eyes = 'happy'; a.mouth = 'grin'; a.brows = 'neutral'; b.eyes = 'happy'; b.mouth = 'grin'; }
    if (t >= ev.sweet) { a.handL = toA(AX - 60, TRAY[1] - 10); a.handR = toA(AX + 60, TRAY[1] - 10); a.blush = 0.8; a.look = 0.3; b.look = 0.5; b.blush = 1; }
    if (t >= ev.sweet + BEAT * 2.2) b.eyes = 'closed';
    Ch.person(ctx, b);
    if (!umbOpen(t)) closedUmb(ctx, [YX - 95, GROUND - 230], [YX - 130, GROUND - 10]); // hooked on her arm since frame one
    Ch.person(ctx, a);
    if (umbOpen(t)) bowl(ctx, t);
    if (t >= ev.nervous && t < ev.loceng) heartAt(ctx, (AX + YX) / 2, GROUND - 330, 26, S.heartbeats.filter((h) => t >= h).pop(), t);
  }
  function atuk(ctx, t) {
    if (gateF(t) <= 0) return;
    const p = { x: KX, y: GROUND, s: KS, pose: 'stand', style: CAST.atuk, seed: 400, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.8, handR: [90, -150] };
    if (t >= ev.atuk && t < ev.atuk + BEAT * 0.6) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (t >= ev.sweet) { p.gesture = 'wave'; p.handR = [90, -150]; }
    Ch.person(ctx, p);
    G.line(ctx, [[KX + 90 * KS, GROUND - 150 * KS - 10], [KX + 98 * KS, GROUND - 4]], { color: '#6A4428', lw: 9, seed: 410 }); // walking stick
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
      let bx, by, tx, ty;
      if (b.who === 'aisyah') { bx = 360; by = 540; [tx, ty] = toScreen(YX + 10, YHEAD - 80); }
      else if (b.who === 'atuk') { bx = 700; by = 540; [tx, ty] = toScreen(KX - 20, KHEAD - 90); }
      else { bx = 560; by = 540; [tx, ty] = toScreen(AX + 10, (b.t0 >= ev.head && b.t0 < ev.sweet ? HEADTOP - 90 : AHEAD - 80)); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1440 }, t));
    if (t < ev.nervous) {
      const a = 1 - clamp((t - ev.nervous + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 19', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.08);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Karipap terbang...', 0, 68); B('tapi dapat', 130, 84); B('jiran baik.', 240, 96);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Oyen datang rumah?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 20 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end + 0.1) { endCard(ctx, t); return; }
      const sh = t >= ev.lompat && t < ev.lompat + 0.4 ? 10 * Math.exp(-(t - ev.lompat) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      street(ctx, t);
      atuk(ctx, t);
      gate(ctx, t);
      pillar(ctx);
      people(ctx, t);
      tray(ctx, t);
      cat(ctx, t);
      flying(ctx, t);
      ctx.restore();
      if (t >= ev.tangkap && t < ev.atuk - BEAT) for (let i = 0; i < 5; i++) heartAt(ctx, 250 + G.rnd(i, 7) * 400, 840 - G.rnd(i, 8) * 60, 24 + G.rnd(i, 9) * 18, ev.tangkap + 0.3 + i * 0.15, t);
      if (t >= ev.sweet) for (let i = 0; i < 5; i++) heartAt(ctx, 380 + i * 80, 830, 22 + 6 * (i % 2), ev.sweet + 0.3 + i * 0.3, t);
      let flash = 0;
      for (const [e, k] of [[ev.loceng, 0.25], [ev.lompat, 0.6], [ev.tangkap, 0.6], [ev.atuk, 0.7], [ev.sweet, 0.5], [ev.end, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,252,240,${Math.min(0.95, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 18, rumah pertama. One empty living room, a pile of boxes, one leaky ceiling, one red umbrella opened
// indoors, one pail that sings, one rainbow in the window. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, CEIL = 720;
  const AX = 430, AS = 0.9, BX = 705, BS = 0.86;
  const AHEAD = GROUND - 404 * AS, BHEAD = GROUND - 404 * BS;
  const LEAK = 445; // the crack in the ceiling, right above Adam
  const UX = 585, UR = 265, UTOP = 770, URIM = 895; // the open umbrella over both
  const UHAND = [600, 1110];
  const PAIL = 318; // where the pail ends up, under the umbrella's left rim
  const WIN = [810, 990, 830, 1110];
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'tee', shirt: '#7FB8E0', sleeves: 'long', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#E8A0B8', sleeves: 'long', bottoms: 'pants', shorts: '#E8A0B8', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#F6E7C8', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const raining = (t) => t >= ev.thunder && t < ev.pelangi;
  const soaked = (t) => t >= ev.bocor;
  const umb = (t) => t >= ev.payung;
  const canopyY = (x) => { const u = (x - UX) / UR; return URIM - (URIM - UTOP) * Math.sqrt(Math.max(0, 1 - u * u)); };

  function room(ctx, t) {
    ctx.fillStyle = '#F4EAD8'; ctx.fillRect(-200, CEIL, W + 400, GROUND - CEIL);
    G.hatch(ctx, [-200, CEIL, W + 400, GROUND - CEIL], { color: 'rgba(150,110,60,0.05)', gap: 20 });
    // the ceiling + its crack and growing water stain
    G.rrect(ctx, -200, -200, W + 400, CEIL + 200, 0, { fill: '#FBF7EE', lw: 0, seed: 1 });
    G.line(ctx, [[-200, CEIL], [W + 200, CEIL]], { lw: 6, seed: 2, color: '#8A6A4A' });
    const st = clamp((t - ev.thunder) / (ev.bocor - ev.thunder)) * (t < ev.pelangi ? 1 : 0.9);
    if (st > 0) G.ellipse(ctx, LEAK, CEIL - 22, 30 + 60 * st, 12 + 10 * st, { fill: 'rgba(150,130,90,0.35)', lw: 0, seed: 3 });
    G.line(ctx, [[LEAK - 60, CEIL - 30], [LEAK - 20, CEIL - 14], [LEAK + 10, CEIL - 26], [LEAK + 50, CEIL - 10]], { lw: 3, seed: 4, color: '#8A6A4A' });
    // skirting + wooden floor
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#C9955E', lw: 4, seed: 7, hatch: { color: 'rgba(90,50,20,0.12)', gap: 30 } });
    G.rrect(ctx, -200, GROUND - 34, W + 400, 26, 0, { fill: '#FFFDF6', lw: 3, seed: 8 });
    // the window: rain, then sun + a rainbow
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); ctx.clip();
    const sun = clamp((t - ev.pelangi) / 0.12);
    ctx.fillStyle = sun > 0 ? '#BFE3F2' : raining(t) ? '#8FA4B4' : '#BFE3F2'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]);
    if (raining(t)) for (let i = 0; i < 14; i++) { const x = WIN[0] + ((i * 37 + t * 60) % 200), y = WIN[2] + ((i * 71 + t * 900) % 300); G.line(ctx, [[x, y], [x - 6, y + 26]], { color: 'rgba(255,255,255,0.8)', lw: 3, seed: 20 + i }); }
    if (sun > 0) {
      ['#E8584A', '#F2A65A', '#F2C14E', '#7FD08A', '#6FA8DC', '#9A7FD0'].forEach((c, i) => { ctx.strokeStyle = c; ctx.globalAlpha = sun; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(900, 1110, 150 - i * 12, Math.PI, 2 * Math.PI); ctx.stroke(); });
      ctx.globalAlpha = 1; G.ellipse(ctx, 960, 870, 26, 26, { fill: '#F9D560', lw: 3, seed: 30 });
    }
    ctx.restore();
    G.rrect(ctx, WIN[0] - 12, WIN[2] - 12, WIN[1] - WIN[0] + 24, WIN[3] - WIN[2] + 24, 4, { fill: null, lw: 10, color: '#8A5A36', seed: 31 });
    G.line(ctx, [[(WIN[0] + WIN[1]) / 2, WIN[2]], [(WIN[0] + WIN[1]) / 2, WIN[3]]], { color: '#8A5A36', lw: 6, seed: 32 });
    if (raining(t) && t < ev.thunder + 0.25) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); }
    // the box pile
    box(ctx, 160, GROUND, 150, 120, 'DAPUR', 40); box(ctx, 160, GROUND - 120, 130, 100, 'BUKU', 41);
    box(ctx, 960, GROUND, 120, 100, 'BAJU', 42);
    if (t >= ev.boxes) { box(ctx, 160, GROUND - 220, 110, 80, '', 43); box(ctx, 160, GROUND - 300, 100, 70, '', 44); }
  }
  function box(ctx, cx, base, w, h, label, seed) {
    G.rrect(ctx, cx - w / 2, base - h, w, h, 3, { fill: '#C9A06A', lw: 4, seed, hatch: { color: 'rgba(90,60,20,0.12)', gap: 14 } });
    G.line(ctx, [[cx - w / 2, base - h + 14], [cx + w / 2, base - h + 14]], { color: '#8A6A3A', lw: 3, seed: seed + 1 });
    if (label) G.text(ctx, label, cx, base - h / 2 + 12, { size: 26, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#5A3A2A' });
  }
  function carried(t) { // Adam's two boxes: at his chest, then set down onto the pile on the beat
    if (t >= ev.boxes) return null;
    const t0 = ev.boxes - 0.45;
    if (t < t0) return [AX, GROUND - 170 * AS];
    const u = ease.inCubic(clamp((t - t0) / 0.45));
    return [lerp(AX, 160, u), lerp(GROUND - 170 * AS, GROUND - 230, u) - 60 * Math.sin(Math.PI * u)];
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }
  function drop(ctx, x, y, s, seed) { G.shape(ctx, [[x, y - 14 * s], [x + 8 * s, y + 2 * s], [x, y + 10 * s], [x - 8 * s, y + 2 * s]], { fill: '#9CC8F0', lw: 2.5, seed, closed: true }); }

  // ---- the red umbrella ----
  function open(ctx, x, hand, k) {
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, UTOP + 10], [x, hand[1] + 30], [x + 4, hand[1] + 52], [x + 24, hand[1] + 60], [x + 40, hand[1] + 44]], { color: c, lw: w, seed: 840, step: 12 });
    const R = UR * k, pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, URIM + Math.sin(a) * (URIM - UTOP) * k]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, URIM - Math.sin(Math.PI * j / 5) * 26]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, UTOP + 2], [x + u * R * 0.75, lerp(UTOP, URIM, 0.38)], [x + u * R, URIM - 4]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, UTOP], [x, UTOP - 26]], { color: '#2A2320', lw: 10, seed: 849 });
  }
  function closedUmb(ctx, A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }

  // ---- the couple ----
  function couple(ctx, t) {
    const a = { x: AX, y: GROUND, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.5, blush: 0.3 };
    const b = { x: BX, y: GROUND, s: BS, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.5, blush: 0.5 };
    const toA = (px, py) => [(px - AX) / AS, (py - GROUND) / AS], toB = (px, py) => [(px - BX) / BS, (py - GROUND) / BS];
    const cb = carried(t);
    if (cb) { a.handL = toA(cb[0] - 70, cb[1] - 10); a.handR = toA(cb[0] + 70, cb[1] - 10); }
    if (t < ev.nervous) { b.handL = toB(BX - 90, GROUND - 300 * BS); } // holding up the key
    if (t >= ev.nervous && t < ev.boxes) { a.blush = 0.8; a.look = 0.7; b.blush = 1; b.eyes = 'normal'; b.look = -0.7; }
    if (t >= ev.thunder && t < ev.thunder + BEAT) { a.eyes = 'wide'; a.mouth = 'o'; b.eyes = 'wide'; b.mouth = 'o'; a.look = 0.9; b.look = 0.8; }
    if (t >= S.plik[0] && t < ev.bocor) { a.eyes = 'wide'; a.mouth = 'flat'; a.brows = 'up'; a.lookY = -0.6; a.look = 0; }
    if (soaked(t)) { a.eyes = 'closed'; a.mouth = 'flat'; a.brows = 'worried'; a.blush = 0; a.look = 0; a.lookY = 0; a.sx = 1 - 0.06 * Math.exp(-(t - ev.bocor) * 8) * Math.cos((t - ev.bocor) * 30); b.eyes = 'wide'; b.mouth = 'o'; b.brows = 'up'; b.look = -0.6; b.blush = 0; }
    if (t >= ev.bocor + BEAT * 2) { b.eyes = 'normal'; b.mouth = 'smile'; b.brows = 'neutral'; }
    if (umb(t)) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.lookY = -0.5; a.look = 0.3; b.handL = toB(UHAND[0], UHAND[1]); }
    if (t >= ev.payung + BEAT * 1.2) { a.eyes = 'happy'; a.mouth = 'grin'; a.brows = 'neutral'; a.blush = 0.9; a.lookY = 0; a.look = 0.6; b.eyes = 'happy'; b.mouth = 'grin'; b.look = -0.6; b.blush = 1; }
    if (t >= ev.baldi - BEAT * 1.5 && t < ev.baldi + BEAT * 2) { a.look = -0.8; a.lookY = 0.4; a.handL = toA(PAIL + 70 + 60 * (1 - pailU(t)), GROUND - 150); a.mouth = 'grin'; }
    if (t >= ev.baldi + BEAT * 2 && t < ev.pelangi) { a.gesture = 'thumbsUp'; }
    if (t >= ev.pelangi) { a.eyes = 'happy'; a.mouth = 'grin'; a.blush = 1; a.look = 0.6; a.lookY = 0; a.gesture = null; b.eyes = 'happy'; b.mouth = 'grin'; b.blush = 1; b.look = -0.6; }
    if (t >= ev.pelangi + BEAT * 2.2) { b.eyes = 'closed'; }
    Ch.person(ctx, b);
    if (!umb(t)) closedUmb(ctx, [BX + 100, GROUND - 230], [BX + 140, GROUND - 10]); // propped by her side since frame one
    if (t < ev.nervous) { const kx = BX - 90, ky = GROUND - 300 * BS; G.ellipse(ctx, kx, ky - 22, 14, 14, { fill: null, lw: 5, color: '#C9A24A', seed: 260 }); G.line(ctx, [[kx, ky - 8], [kx, ky + 26], [kx + 10, ky + 26]], { color: '#C9A24A', lw: 5, seed: 261 }); }
    Ch.person(ctx, a);
    if (cb) { box(ctx, cb[0], cb[1] + 60, 110, 80, '', 43); box(ctx, cb[0], cb[1] - 20, 100, 70, '', 44); }
    if (soaked(t) && t < ev.pelangi) for (const [dx, k] of [[-80, 0], [80, 1], [-98, 2], [98, 3]]) { const u = ((t * 1.6 + k * 0.25) % 1); drop(ctx, AX + dx, AHEAD - 20 + u * 150, 1, 240 + k); }
    if (soaked(t)) for (let i = 0; i < 3; i++) G.line(ctx, [[AX - 40 + i * 30, AHEAD - 70], [AX - 44 + i * 30, AHEAD - 40]], { color: 'rgba(110,170,220,0.7)', lw: 5, seed: 250 + i }); // wet hair streaks
    if (umb(t)) {
      const k = 1 + 0.1 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24);
      open(ctx, UX, UHAND, k);
      G.ellipse(ctx, UHAND[0] + 4, UHAND[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 251 });
    }
    if (t >= ev.nervous && t < ev.boxes) heartAt(ctx, (AX + BX) / 2, GROUND - 330, 26, S.heartbeats.filter((h) => t >= h).pop(), t);
  }

  // ---- the water ----
  function pailU(t) { return clamp((t - (ev.baldi - BEAT * 1.2)) / (BEAT * 1.2)); }
  function pail(ctx, t) {
    const x = lerp(-60, PAIL, ease.outCubic(pailU(t)));
    if (x < -50) return;
    G.poly(ctx, [[x - 50, GROUND - 110], [x + 50, GROUND - 110], [x + 40, GROUND], [x - 40, GROUND]], { fill: '#6FA8DC', lw: 5, seed: 700, hatch: { color: 'rgba(0,0,0,0.08)', gap: 12 } });
    G.ellipse(ctx, x, GROUND - 110, 50, 12, { fill: '#4A7FB0', lw: 4, seed: 701 });
    G.line(ctx, [[x - 46, GROUND - 106], [x, GROUND - 160], [x + 46, GROUND - 106]], { lw: 4, seed: 702 });
    const lvl = S.tings.filter((s) => t >= s).length;
    if (lvl) G.ellipse(ctx, x, GROUND - 108 + 0, 40 - 0 * lvl, 8, { fill: '#BFE0F2', lw: 2, seed: 703 });
  }
  function water(ctx, t) {
    // two little drips on his head
    for (const p of S.plik) { const t0 = p - 0.35; if (t >= t0 && t < p) { const u = ease.inQuad((t - t0) / 0.35); drop(ctx, LEAK - 10, lerp(CEIL, AHEAD - 70, u), 1.2, 400); } if (t >= p && t < p + 0.25) G.ellipse(ctx, LEAK - 10, AHEAD - 74, 20 * (1 + (t - p) * 4), 5, { fill: null, lw: 3, color: '#9CC8F0', seed: 401 }); }
    // the gush: a blob that lands on the beat, then a steady stream
    const g0 = ev.bocor - 0.25;
    if (t >= g0 && t < ev.bocor) { const u = ease.inQuad((t - g0) / 0.25); G.ellipse(ctx, LEAK, lerp(CEIL, AHEAD - 60, u), 46, 34 + 20 * u, { fill: 'rgba(170,215,240,0.9)', lw: 4, seed: 410 }); }
    if (t >= ev.bocor && t < ev.bocor + 0.5) { const a = (t - ev.bocor) / 0.5; for (let j = 0; j < 12; j++) { const ang = -Math.PI * (0.05 + 0.9 * j / 11); const r = 40 + 160 * ease.outCubic(a); G.ellipse(ctx, LEAK + Math.cos(ang) * r, AHEAD - 50 + Math.sin(ang) * r * 0.7 + 240 * a * a, 9 * (1 - a) + 3, 12 * (1 - a) + 4, { fill: '#9CC8F0', lw: 2, seed: 420 + j }); } }
    if (t >= ev.bocor && t < ev.pelangi) {
      const yEnd = umb(t) ? canopyY(LEAK) : AHEAD - 60;
      const wob = (i) => 4 * Math.sin(t * 30 + i);
      G.line(ctx, [[LEAK + wob(0), CEIL], [LEAK + wob(1), lerp(CEIL, yEnd, 0.5)], [LEAK + wob(2), yEnd]], { color: 'rgba(140,195,235,0.85)', lw: 16, seed: 430 });
      if (umb(t)) { // runs down the canopy to the left rim, then drips
        for (let i = 0; i < 4; i++) { const u = ((t * 1.4 + i * 0.25) % 1), x = lerp(LEAK, UX - UR + 12, u); drop(ctx, x, canopyY(x) - 4, 0.9, 440 + i); }
        if (t < ev.baldi) for (let i = 0; i < 3; i++) { const u = ((t * 1.8 + i * 0.33) % 1); drop(ctx, UX - UR + 12, lerp(URIM, GROUND - 10, u * u), 1, 450 + i); }
        else for (const s of S.tings) { const t0 = s - 0.32; if (t >= t0 && t < s) drop(ctx, PAIL, lerp(URIM, GROUND - 112, ease.inQuad((t - t0) / 0.32)), 1.1, 460); if (t >= s && t < s + 0.3) G.ellipse(ctx, PAIL, GROUND - 112, 16 + 60 * (t - s), 5, { fill: null, lw: 3, color: '#FFFFFF', seed: 461 }); }
      }
    }
    if (t >= ev.bocor && t < ev.baldi) G.ellipse(ctx, umb(t) ? UX - UR + 12 : AX, GROUND - 4, 70, 12, { fill: 'rgba(140,195,235,0.6)', lw: 0, seed: 470 }); // a puddle
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70, under = b.t0 >= ev.payung && b.t0 < ev.pelangi + 99;
      let bx, by, tx, ty;
      if (b.who === 'aisyah') { bx = 660; by = 520; [tx, ty] = toScreen(BX - 20, under ? UTOP - 30 : BHEAD - 80); }
      else { bx = 400; by = 520; [tx, ty] = toScreen(AX + 10, under ? UTOP - 30 : AHEAD - 80); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1440 }, t));
    if (t < ev.nervous) {
      const a = 1 - clamp((t - ev.nervous + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 18', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.08);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Rumah bocor...', 0, 76); B('tapi hati', 130, 84); B('penuh.', 240, 100);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Jiran baru?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 19 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end + 0.1) { endCard(ctx, t); return; }
      const sh = t >= ev.bocor && t < ev.bocor + 0.4 ? 10 * Math.exp(-(t - ev.bocor) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      room(ctx, t);
      pail(ctx, t);
      couple(ctx, t);
      water(ctx, t);
      ctx.restore();
      if (t >= ev.payung && t < ev.baldi - BEAT) for (let i = 0; i < 5; i++) heartAt(ctx, 300 + G.rnd(i, 7) * 500, 600 - G.rnd(i, 8) * 60, 24 + G.rnd(i, 9) * 18, ev.payung + 0.3 + i * 0.15, t);
      if (t >= ev.pelangi) { ctx.save(); ctx.globalAlpha = 0.18 * clamp((t - ev.pelangi) / 0.3); ctx.fillStyle = '#FFE9A0'; ctx.beginPath(); ctx.moveTo(W, 560); ctx.lineTo(W, 1100); ctx.lineTo(250, 1420); ctx.lineTo(560, 1420); ctx.closePath(); ctx.fill(); ctx.restore(); for (let i = 0; i < 4; i++) heartAt(ctx, 420 + i * 80, 600, 22 + 6 * (i % 2), ev.pelangi + 0.4 + i * 0.3, t); }
      let flash = 0;
      for (const [e, k] of [[ev.thunder, 0.5], [ev.bocor, 0.6], [ev.payung, 0.6], [ev.baldi, 0.35], [ev.pelangi, 0.9], [ev.end, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,252,240,${Math.min(0.95, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

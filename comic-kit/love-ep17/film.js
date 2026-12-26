// THE FILM: Payung Boy Part 17, majlis bersanding. One pelamin, two thrones, one flower girl, one Atuk with a bowl of rose water, one
// red umbrella, one photo. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, PT = 1290; // floor + pelamin platform top
  const SEAT = 1140, AX = 440, AS = 0.88, BX = 700, BS = 0.84;
  const AHEAD = SEAT - 254 * AS, BHEAD = SEAT - 254 * BS;
  const TX = 190, TS = 0.86; // Atuk
  const GX = 230, GS = 0.58; // the flower girl
  const UX = 570, UR = 275, UTOP = 690, URIM = 830; // the open umbrella over both
  const UHAND = [586, 1045];
  const Z = 1.15; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'pants', shorts: '#F4E9D0', trim: '#C9A24A', skin: '#C98A62', hairStyle: 'short', headwear: 'topi', headwearColor: '#2A2320', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'pants', shorts: '#F4E9D0', trim: '#C9A24A', hairStyle: 'hijab', hijab: '#FFFDF6', skin: '#D59B72', shoes: '#F4F1EA' },
    atuk: { outfit: 'kameez', shirt: '#B98A5E', sleeves: 'long', bottoms: 'shalwar', shorts: '#6A5A4A', skin: '#B07A55', hairStyle: 'short', hair: '#DADADA', headwear: 'topi', headwearColor: '#FFFDF6', facialHair: 'beard', beard: '#EDEDED', glasses: 'round', build: 'slim', shoes: '#5A3A2A' },
    girl: { outfit: 'kameez', shirt: '#F29AB0', sleeves: 'long', bottoms: 'pants', shorts: '#F29AB0', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#FFFDF6', skin: '#C98A62', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const photo = (t) => t >= ev.klik;
  const soaked = (t) => t >= ev.splash;

  function set(ctx, t) {
    ctx.fillStyle = '#F7EEDC'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [-200, 0, W + 400, GROUND], { color: 'rgba(150,110,60,0.05)', gap: 20 });
    // draped fabric swags along the top
    for (let i = 0; i < 6; i++) G.line(ctx, [[i * 220 - 120, 560], [i * 220 - 70, 596], [i * 220 - 10, 610], [i * 220 + 50, 596], [i * 220 + 100, 560]], { lw: 9, color: '#E8C35A', seed: 1 + i });
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#B5463E', lw: 4, seed: 2, hatch: { color: 'rgba(0,0,0,0.08)', gap: 24 } }); // red carpet floor
    // the pelamin backdrop
    G.rrect(ctx, 270, 640, 600, PT - 640, 30, { fill: '#FFF8EA', lw: 6, seed: 10, hatch: { color: 'rgba(200,160,60,0.1)', gap: 16 } });
    G.rrect(ctx, 290, 660, 560, PT - 680, 24, { fill: null, lw: 6, color: '#D9A93A', seed: 11 });
    for (const [x, y] of [[300, 670], [840, 670]]) for (let i = 0; i < 5; i++) G.ellipse(ctx, x + Math.cos(i * 1.26) * 24, y + Math.sin(i * 1.26) * 24, 16, 16, { fill: ['#F29AB0', '#FFFFFF', '#F2C14E'][i % 3], lw: 3, seed: 12 + i + x });
    // the platform
    G.rrect(ctx, 220, PT, 720, GROUND - PT + 4, 6, { fill: '#E8C35A', lw: 5, seed: 20, hatch: { color: 'rgba(120,80,0,0.15)', gap: 14 } });
    for (let x = 240; x < 930; x += 60) G.ellipse(ctx, x, PT + 50, 10, 10, { fill: '#FFF8EA', lw: 2.5, seed: 21 + x });
    // bunga manggar on both sides
    for (const [x, sd] of [[110, 1], [1000, -1]]) {
      G.line(ctx, [[x, GROUND], [x, 820]], { color: '#C9A24A', lw: 10, seed: 30 + x });
      for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.28 + 0.03 * Math.sin(t * 2 + i); G.line(ctx, [[x, 830], [x + Math.cos(a) * 120, 830 + Math.sin(a) * 120], [x + Math.cos(a) * 150, 830 + Math.sin(a) * 150 + 30]], { color: ['#E0476A', '#F2C14E', '#7FD08A', '#9CC8F0'][i % 4], lw: 5, seed: 40 + i + x }); }
    }
    // two thrones
    for (const x of [AX, BX]) { G.rrect(ctx, x - 82, 820, 164, SEAT - 800, 40, { fill: '#D9A93A', lw: 5, seed: 50 + x }); G.rrect(ctx, x - 62, 846, 124, SEAT - 850, 30, { fill: '#B5463E', lw: 4, seed: 51 + x, hatch: { color: 'rgba(0,0,0,0.1)', gap: 12 } }); G.rrect(ctx, x - 90, SEAT - 20, 180, 40, 10, { fill: '#D9A93A', lw: 5, seed: 52 + x }); }
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }
  function petal(ctx, x, y, seed, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); G.ellipse(ctx, 0, 0, 9, 6, { fill: ['#F29AB0', '#E0476A', '#FFFFFF', '#F2C14E'][seed % 4], lw: 2, seed }); ctx.restore(); }
  function drips(ctx, x, y, t, seed) { for (let i = 0; i < 5; i++) { const u = ((t * 1.6 + i * 0.2) % 1); G.ellipse(ctx, x + (i - 2) * 36, y + u * 150, 6, 9, { fill: '#9CC8F0', lw: 2, seed: seed + i }); } }

  // ---- the red umbrella (from Part 16) ----
  function closed(ctx, A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function open(ctx, x, hand, k, o = {}) {
    const rim = o.rim != null ? o.rim : URIM, top = o.top != null ? o.top : UTOP, R0 = o.R || UR;
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, top + 10], [x, hand[1] + 30], [x + 4, hand[1] + 52], [x + 24, hand[1] + 60], [x + 40, hand[1] + 44]], { color: c, lw: w, seed: 840, step: 12 });
    const R = R0 * k, pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, rim + Math.sin(a) * (rim - top) * k]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, rim - Math.sin(Math.PI * j / 5) * 26]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, top + 2], [x + u * R * 0.75, lerp(top, rim, 0.38)], [x + u * R, rim - 4]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, top], [x, top - 26]], { color: '#2A2320', lw: 10, seed: 849 });
  }

  // ---- the couple ----
  function couple(ctx, t) {
    const a = { x: AX, y: SEAT, s: AS, pose: 'sit', style: CAST.adam, seed: 200, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.3, blush: 0.4 };
    const b = { x: BX, y: SEAT, s: BS, pose: 'sit', style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.4, blush: 0.6 };
    if (t >= ev.nervous && t < S.sprinkles[0] - 0.3) { a.mouth = 'wavy'; a.brows = 'worried'; a.sweat = true; a.look = 0; }
    if (t >= S.sprinkles[0] - 0.3 && t < ev.atuk) { a.eyes = 'happy'; a.mouth = 'grin'; a.look = -0.6; b.eyes = 'happy'; b.mouth = 'grin'; b.look = -0.8; }
    if (t >= ev.atuk + BEAT * 1.5 && t < ev.splash) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.look = -0.8; b.look = -0.8; }
    if (soaked(t)) { a.eyes = 'closed'; a.mouth = 'flat'; a.brows = 'worried'; a.blush = 0; a.look = 0; a.sx = 1 - 0.06 * Math.exp(-(t - ev.splash) * 8) * Math.cos((t - ev.splash) * 30); b.eyes = 'wide'; b.mouth = 'o'; b.brows = 'up'; b.look = -0.6; }
    if (t >= ev.splash + BEAT * 2) { b.eyes = 'happy'; b.mouth = 'grin'; b.brows = 'neutral'; }
    if (t >= ev.payung) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.lookY = -0.5; a.look = 0.3; }
    if (t >= ev.payung + BEAT * 1.2) { a.eyes = 'happy'; a.mouth = 'grin'; a.brows = 'neutral'; a.blush = 0.9; a.lookY = 0; a.look = 0.6; b.look = -0.6; b.blush = 1; }
    if (t >= ev.again - BEAT && t < ev.again + BEAT) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; a.look = -0.6; }
    if (photo(t)) { a.eyes = 'happy'; a.mouth = 'grin'; a.look = 0.2; b.eyes = 'happy'; b.mouth = 'grin'; b.look = -0.2; }
    const ux = t >= ev.payung;
    if (ux) b.handL = [(UHAND[0] - BX) / BS, (UHAND[1] - SEAT) / BS];
    Ch.person(ctx, b);
    if (!ux) closed(ctx, [BX + 108, 1080], [BX + 150, PT]); // leaning on her throne since frame one
    Ch.person(ctx, a);
    // petals on his lap from the flower girl
    for (let i = 0; i < 3; i++) if (t >= S.sprinkles[i]) for (let j = 0; j < 3; j++) petal(ctx, AX - 20 + j * 26 + i * 8, SEAT - 30 - i * 6 + (j % 2) * 8, 60 + i * 3 + j, i + j);
    if (soaked(t)) { // petals stuck on the songkok and shoulders + drips
      for (let i = 0; i < 6; i++) { const top = i < 3; petal(ctx, AX - 34 + (i % 3) * 30, top ? AHEAD - 78 - (i % 2) * 8 : AHEAD + 128 + (i % 2) * 10, 80 + i, i); }
      if (t < ev.klik) for (const [dx, k] of [[-82, 0], [84, 1], [-100, 2], [102, 3]]) { const u = ((t * 1.6 + k * 0.25) % 1); G.ellipse(ctx, AX + dx, AHEAD - 20 + u * 150, 6, 9, { fill: '#9CC8F0', lw: 2, seed: 240 + k }); }
    }
    if (ux) {
      const k = 1 + 0.1 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24);
      open(ctx, UX, UHAND, k);
      G.ellipse(ctx, UHAND[0] + 4, UHAND[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 251 });
    }
    if (t >= ev.nervous && t < S.sprinkles[0]) heartAt(ctx, AX + 40, SEAT - 130 * AS, 26, S.heartbeats.filter((h) => t >= h).pop(), t);
  }

  // ---- the flower girl ----
  function girlX(t) {
    if (photo(t)) return 280;
    if (t < ev.girl - BEAT * 2 || t >= ev.atuk + BEAT) return null;
    if (t < ev.girl) return lerp(-120, GX, clamp((t - (ev.girl - BEAT * 2)) / (BEAT * 2)));
    if (t < T(2, 3)) return GX;
    return lerp(GX, -140, clamp((t - T(2, 3)) / (BEAT * 2)));
  }
  function girl(ctx, t) {
    const x = girlX(t); if (x == null) return;
    const still = photo(t) || (t >= ev.girl && t < T(2, 3));
    const p = { x, y: GROUND, s: GS, pose: still ? 'stand' : 'walk', walk: x / 90, style: CAST.girl, seed: 600, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.8, blush: 0.6 };
    if (photo(t)) p.gesture = 'cheer';
    else { const hand = [x + 60, GROUND - 230 * GS]; p.handR = [(hand[0] - x) / GS, (hand[1] - GROUND) / GS]; }
    Ch.person(ctx, p);
    if (!photo(t)) { const bx = x + 64, by = GROUND - 220 * GS; G.ellipse(ctx, bx, by + 14, 30, 18, { fill: '#C9A06A', lw: 3.5, seed: 610 }); G.line(ctx, [[bx - 26, by + 6], [bx, by - 26], [bx + 26, by + 6]], { color: '#8A5A36', lw: 4, seed: 611 }); for (let i = 0; i < 4; i++) petal(ctx, bx - 18 + i * 12, by + 2, 612 + i, i); }
    // petals in flight, landing on the beats
    for (const ts of S.sprinkles) { const u = (t - (ts - 0.4)) / 0.4; if (u < 0 || u >= 1) continue; for (let j = 0; j < 6; j++) { const sx = GX + 64, sy = GROUND - 240 * GS, ex = AX - 30 + j * 14, ey = SEAT - 40 - (j % 3) * 20; petal(ctx, lerp(sx, ex, u) + j * 4, lerp(sy, ey, u) - 160 * Math.sin(Math.PI * u) - j * 6, 700 + j, u * 6 + j); } }
  }

  // ---- Atuk ----
  function atukX(t) { if (photo(t)) return TX; if (t < ev.atuk) return null; return lerp(-150, TX, ease.outCubic(clamp((t - ev.atuk) / (BEAT * 1.5)))); }
  function flingK(t, t0) { return t >= t0 && t < t0 + 0.3 ? Math.sin(Math.PI * (t - t0) / 0.3) : 0; }
  function atuk(ctx, t) {
    const x = atukX(t); if (x == null) return;
    const walking = t < ev.atuk + BEAT * 1.5;
    const f1 = flingK(t, ev.fling), f2 = flingK(t, ev.again - 0.3), f = Math.max(f1, f2);
    const p = { x, y: GROUND, s: TS, pose: walking ? 'walk' : 'stand', walk: x / 120, style: CAST.atuk, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.8, rot: 0.22 * f1 };
    if (t >= ev.splash && t < ev.payung) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (photo(t)) { p.gesture = 'thumbsUp'; Ch.person(ctx, p); return; }
    const hy = GROUND - 250 * TS - 60 * f, hxp = x + 80 + 30 * f;
    p.handR = [(hxp - x) / TS, (hy - GROUND) / TS];
    p.handL = [-70, -200];
    Ch.person(ctx, p);
    // walking stick (slips out at the first fling)
    const sl = clamp((t - ev.fling) / 0.25) * (t < ev.payung ? 1 : 0);
    const sx = x - 70 * TS, sy = GROUND - 200 * TS;
    G.line(ctx, [[sx, sy - 14], [sx - 6 - 60 * sl, GROUND - 4]], { color: '#6A4428', lw: 9, seed: 520 });
    // the bowl of rose water (tips over at each fling)
    const empty = (t >= ev.splash && t < ev.again - BEAT * 2) || t >= ev.again;
    const tilt = (t >= ev.fling && t < ev.splash + 0.6) || (t >= ev.again - 0.3 && t < ev.again + 0.6) ? 1.6 * clamp((Math.max(t - ev.fling < 0.9 ? t - ev.fling : 0, t - ev.again + 0.3)) / 0.15) : 0;
    ctx.save(); ctx.translate(hxp + 10, hy); ctx.rotate(-Math.min(tilt, 1.6));
    G.shape(ctx, [[-40, -10], [40, -10], [28, 22], [-28, 22]], { fill: '#D9A93A', lw: 4, seed: 530, closed: true });
    if (!empty && tilt < 0.5) { G.ellipse(ctx, 0, -10, 38, 8, { fill: '#BFE0F2', lw: 3, seed: 531 }); for (let i = 0; i < 3; i++) petal(ctx, -16 + i * 16, -14, 532 + i, i); }
    ctx.restore();
    G.ellipse(ctx, hxp, hy, 14, 13, { fill: CAST.atuk.skin, lw: 4, seed: 540 });
  }
  // the water in flight: the first lands on Adam, the second on the umbrella
  function water(ctx, t) {
    const legs = [[ev.fling, ev.splash, [TX + 140, 1060], [AX - 10, AHEAD - 20]], [ev.again - 0.3, ev.again, [TX + 140, 1060], [UX - 150, UTOP + 40]]];
    for (const [t0, t1, A, B] of legs) {
      if (t >= t0 && t < t1) { const u = ease.inQuad((t - t0) / (t1 - t0)); const x = lerp(A[0], B[0], u), y = lerp(A[1], B[1], u) - 120 * Math.sin(Math.PI * u); G.ellipse(ctx, x, y, 50 + 40 * u, 30 + 10 * u, { fill: 'rgba(170,215,240,0.9)', lw: 4, seed: 560 }); for (let j = 0; j < 4; j++) petal(ctx, x - 30 + j * 20, y - 10 + (j % 2) * 14, 570 + j, j); }
      if (t >= t1 && t < t1 + 0.6) { const a = (t - t1) / 0.6; for (let j = 0; j < 12; j++) { const ang = -Math.PI * (0.05 + 0.9 * j / 11); const r = 40 + 170 * ease.outCubic(a); G.ellipse(ctx, B[0] + Math.cos(ang) * r, B[1] + Math.sin(ang) * r * 0.8 + 260 * a * a, 9 * (1 - a) + 3, 12 * (1 - a) + 4, { fill: '#9CC8F0', lw: 2, seed: 580 + j }); } }
    }
    if (t >= ev.again && t < ev.again + 1.2) for (let i = 0; i < 5; i++) { const u = clamp((t - ev.again - i * 0.08) / 0.8); G.ellipse(ctx, UX - UR + 10 - 30 * u, URIM + 400 * u * u, 7, 10, { fill: '#9CC8F0', lw: 2, seed: 590 + i }); } // runs off the rim
  }

  function polaroid(ctx, t) {
    if (!photo(t)) return;
    const a = clamp((t - ev.klik) / 0.12), r = [70, 440, 1010, 1320];
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(30,20,20,0.55)'; ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.rect(r[0] - 26, r[1] - 26, r[2] - r[0] + 52, r[3] - r[1] + 120); ctx.fill('evenodd');
    ctx.lineWidth = 0; ctx.fillStyle = '#FFFDF6';
    ctx.fillRect(r[0] - 26, r[1] - 26, r[2] - r[0] + 52, 26); ctx.fillRect(r[0] - 26, r[1], 26, r[3] - r[1]); ctx.fillRect(r[2], r[1], 26, r[3] - r[1]); ctx.fillRect(r[0] - 26, r[3], r[2] - r[0] + 52, 94);
    G.rrect(ctx, r[0] - 26, r[1] - 26, r[2] - r[0] + 52, r[3] - r[1] + 120, 4, { fill: null, lw: 4, seed: 900 });
    G.text(ctx, 'Adam & Aisyah', W / 2 - 60, r[3] + 58, { size: 54, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#D94A6A' });
    G.heart(ctx, W / 2 + 190, r[3] + 44, 1.1);
    ctx.restore();
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70, under = b.t0 >= ev.payung;
      let bx, by, tx, ty;
      if (b.who === 'atuk') { bx = 380; by = 520; [tx, ty] = toScreen(TX + 30, GROUND - 404 * TS - 80); }
      else if (b.who === 'aisyah') { bx = 640; by = under ? 500 : 620; [tx, ty] = toScreen(BX - 10, under ? UTOP - 30 : BHEAD - 80); }
      else { bx = 420; by = under ? 500 : 620; [tx, ty] = toScreen(AX + 10, under ? UTOP - 30 : AHEAD - 80); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1440 }, t));
    if (t < ev.nervous) {
      const a = 1 - clamp((t - ev.nervous + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 17', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.08);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Basah lagi...', 0, 76); B('tapi kali ni', 130, 80); B('berdua.', 240, 96);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Rumah pertama?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 18 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end + 0.1) { endCard(ctx, t); return; }
      const sh = t >= ev.splash && t < ev.splash + 0.4 ? 10 * Math.exp(-(t - ev.splash) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      set(ctx, t);
      couple(ctx, t);
      girl(ctx, t);
      atuk(ctx, t);
      water(ctx, t);
      ctx.restore();
      if (t >= ev.payung && t < ev.again - BEAT) for (let i = 0; i < 5; i++) heartAt(ctx, 300 + G.rnd(i, 7) * 500, 560 - G.rnd(i, 8) * 60, 24 + G.rnd(i, 9) * 18, ev.payung + 0.3 + i * 0.15, t);
      if (photo(t)) for (let i = 0; i < 4; i++) heartAt(ctx, 420 + i * 80, 560, 22 + 6 * (i % 2), ev.klik + 0.4 + i * 0.3, t);
      polaroid(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.splash, 0.6], [ev.payung, 0.6], [ev.again, 0.4], [ev.klik, 1], [ev.end, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,252,240,${Math.min(0.95, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 11, the important question. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, SC = 1.06;
  const YX = 300, AX = 630, PX = 935; // Aisyah, Adam, Ayah (behind the hedge)
  const HC = 404 * SC;
  const HEDGE = 1095;

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#F4F1EA', sleeves: 'long', bottoms: 'pants', shorts: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', sleeves: 'long', bottoms: 'pants', shorts: '#4A4270', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
    ayah: { outfit: 'kameez', shirt: '#3F5A8A', sleeves: 'long', bottoms: 'shalwar', shorts: '#4A3F3A', skin: '#B97A55', hairStyle: 'short', hair: '#8A8A8A', headwear: 'topi', headwearColor: '#F6F3EA', facialHair: 'mustache', build: 'heavy', shoes: '#B97A55' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const arc = (a, b, u, peak) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * peak];

  function bg(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#F2A07A'); g.addColorStop(0.55, '#F8CFA0'); g.addColorStop(1, '#FBEBD0');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.ellipse(ctx, 760, 760, 130, 130, { fill: '#FCE3A6', lw: 0, seed: 3 });
    for (let i = 0; i < 3; i++) { const x = 140 + i * 360 + Math.sin(t * 0.2 + i) * 20, y = 560 + (i % 2) * 110; G.ellipse(ctx, x, y, 110, 30, { fill: '#FBD9C4', lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 50, y - 20, 60, 26, { fill: '#FBD9C4', lw: 3, seed: 8 + i }); }
    G.ellipse(ctx, 300, 1130, 520, 180, { fill: '#93C483', lw: 4, seed: 12 }); G.ellipse(ctx, 900, 1140, 480, 160, { fill: '#A7D193', lw: 4, seed: 13 });
    // the big tree the leaf falls from
    G.line(ctx, [[120, 1250], [130, 820]], { color: '#7A5236', lw: 44, seed: 20 });
    G.ellipse(ctx, 140, 700, 220, 190, { fill: '#5DAA60', lw: 5, seed: 21 }); G.ellipse(ctx, 60, 790, 120, 100, { fill: '#4F9C5A', lw: 5, seed: 22 });
    G.rrect(ctx, -20, 1180, W + 40, H, 0, { fill: '#86BC72', lw: 4, seed: 30, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
    G.poly(ctx, [[-20, 1330], [W + 20, 1300], [W + 20, 1500], [-20, 1520]], { fill: '#E3CFA4', lw: 4, seed: 31 }); // the path
    // the bench where it all started
    G.rrect(ctx, 250, 1160, 360, 22, 6, { fill: '#B5793F', lw: 4.5, seed: 40 }); G.rrect(ctx, 250, 1100, 360, 22, 6, { fill: '#B5793F', lw: 4.5, seed: 41 });
    for (const x of [280, 580]) G.line(ctx, [[x, 1090], [x, 1300]], { color: '#4A4A4A', lw: 12, seed: 42 + x });
    // lamp post
    G.line(ctx, [[1010, 1300], [1010, 640]], { color: '#3A3F4A', lw: 16, seed: 50 }); G.rrect(ctx, 980, 600, 60, 60, 10, { fill: '#FCE3A6', lw: 5, seed: 51 });
  }
  function hedge(ctx) {
    G.rrect(ctx, 790, HEDGE, 320, 320, 40, { fill: '#4F9C5A', lw: 5, seed: 60, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    for (let i = 0; i < 6; i++) G.ellipse(ctx, 810 + i * 56, HEDGE + 8, 40, 30, { fill: '#5DAA60', lw: 4, seed: 61 + i });
  }

  // ---- props ----
  function box(ctx, x, y, a, lid, t) { // a little red box; lid 0..1 opens it
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    G.rrect(ctx, -30, -18, 60, 40, 6, { fill: '#C8344E', lw: 4, seed: 700 });
    if (lid > 0) { // ring + note
      G.ellipse(ctx, 0, -18, 26, 7, { fill: '#7A1E30', lw: 3, seed: 701 });
      const k = ease.outBack(clamp(lid), 2);
      ctx.save(); ctx.translate(0, -24 - 22 * k); ctx.scale(k, k);
      ctx.strokeStyle = '#2A2320'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
      G.poly(ctx, [[-9, -16], [9, -16], [0, -30]], { fill: '#CFF2FF', lw: 3, seed: 703 });
      ctx.restore();
      ctx.save(); ctx.translate(-4, -30); ctx.rotate(-1.9 * Math.min(1, lid * 1.5)); G.rrect(ctx, -2, -6, 64, 14, 5, { fill: '#D9475A', lw: 4, seed: 704 }); ctx.restore();
      if (lid >= 1) for (let i = 0; i < 4; i++) { const b = t * 3 + i * 1.57; G.star(ctx, Math.cos(b) * 50, -60 + Math.sin(b) * 26, 9, { fill: '#F9D560' }); }
    } else G.rrect(ctx, -33, -28, 66, 16, 5, { fill: '#D9475A', lw: 4, seed: 704 });
    ctx.restore();
  }
  function leaf(ctx, x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1.6, 1.6); G.poly(ctx, [[-18, 0], [-6, -9], [12, -7], [20, 0], [12, 7], [-6, 9]], { fill: '#E8A33A', lw: 3, seed: 710 }); G.line(ctx, [[-22, 0], [16, 0]], { color: '#9A5A20', lw: 2.5, seed: 711 }); ctx.restore(); }
  function closedU(ctx, A, B) { // J handle at A, tip at B
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  const BOWL = [470, 770], BR = 170, BD = 110;
  function upsideDown(ctx, k, hand) { // an open umbrella flipped over: a bowl in the air
    const [x, y] = BOWL, R = BR * k;
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, y + BD * k], hand, [hand[0] - 14, hand[1] + 30], [hand[0] + 6, hand[1] + 48], [hand[0] + 26, hand[1] + 36]], { color: c, lw: w, seed: 850, step: 12 });
    const pts = [];
    for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, y + Math.sin(a) * BD * k]); }
    for (let i = 0; i < 6; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / 6; pts.push([x - R + u * 2 * R, y + Math.sin(Math.PI * j / 5) * 22]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 851, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0.33, 0.67]) G.line(ctx, [[x, y + BD * k - 2], [x + u * R * 0.75, lerp(y + BD * k, y, 0.38)], [x + u * R, y + 4]], { color: '#A82E4C', lw: 4, seed: 852 + u * 10 });
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- timing helpers ----
  const LEAF_ON = T(4, -0.6); // the leaf settles on his nose
  const nose = [AX + 12, GROUND - HC + 12];
  function leafPos(t) {
    if (t < ev.leaf) return null;
    if (t < LEAF_ON) { const u = (t - ev.leaf) / (LEAF_ON - ev.leaf); return [lerp(230, nose[0], u) + Math.sin(u * 9) * 60 * (1 - u), lerp(640, nose[1], ease.inOutQuad(u)), Math.sin(u * 9) * 0.8]; }
    if (t < ev.achoo) return [nose[0], nose[1] + 2 * Math.sin(t * 20), 0.3];
    const a = t - ev.achoo; if (a > 1.4) return null; return [nose[0] + a * 520, nose[1] - a * 300 + a * a * 120, a * 12];
  }
  const handBox = [AX - 40, GROUND - 255 * SC]; // in front of his chest, toward her
  function boxPos(t) {
    if (t < ev.ask) return null;
    if (t < ev.achoo) return { p: handBox, a: 0, lid: 0, held: true };
    if (t < ev.catch) { const u = (t - ev.achoo) / (ev.catch - ev.achoo); const p = arc(handBox, [BOWL[0], BOWL[1] + 40], u, 620); return { p, a: u * 10, lid: 0 }; }
    if (t < ev.open - BEAT) return { p: [BOWL[0], BOWL[1] + 40 - 30 * Math.exp(-(t - ev.catch) * 10) * Math.abs(Math.cos((t - ev.catch) * 20))], a: 0.1, lid: 0 };
    const bh = [YX + 70, GROUND - 260 * SC]; // in her hands
    if (t < ev.open) { const u = ease.inOutQuad((t - ev.open + BEAT) / BEAT); return { p: [lerp(BOWL[0], bh[0], u), lerp(BOWL[1] + 40, bh[1], u)], a: 0, lid: 0 }; }
    return { p: bh, a: 0, lid: clamp((t - ev.open) / 0.18), hers: true };
  }
  const flipK = (t) => (t < ev.flip ? 0 : t < ev.open - BEAT ? 1 + 0.12 * Math.exp(-(t - ev.flip) * 9) * Math.cos((t - ev.flip) * 24) : 0);

  function ayah(ctx, t) {
    const peek = GROUND + 80 + 6 * Math.sin(t * 2.5), up = GROUND - 120;
    let y = peek;
    if (t < T(1, 2)) return; // he sneaks in during bar 1 (only the kopiah)
    if (t >= ev.ayah) y = lerp(peek, up, ease.outBack(clamp((t - ev.ayah) / 0.22), 2));
    const p = { x: PX, y, s: 0.9, pose: 'stand', style: CAST.ayah, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.7, blush: 0.3 };
    if (t < ev.ayah) { p.eyes = 'normal'; p.mouth = 'smile'; p.look = -0.9; }
    else p.gesture = 'thumbsUp';
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, HEDGE + 280); ctx.clip(); Ch.person(ctx, p); ctx.restore();
  }

  function people(ctx, t) {
    // ---- Aisyah ----
    const ya = { x: YX, y: GROUND, s: SC * 0.96, pose: 'stand', style: CAST.aisyah, seed: 300, look: 0.6, eyes: 'happy', brows: 'neutral', mouth: 'smile', blush: 0.4 };
    const YS = ya.s;
    let x = YX;
    if (t < ev.arrive) { x = lerp(-200, YX, ease.outQuad(clamp((t - T(0, 1)) / (ev.arrive - T(0, 1))))); ya.pose = 'walk'; ya.walk = (x + 200) / 200; ya.x = x; }
    if (t >= ev.ask) { ya.blush = 0.8; ya.eyes = 'normal'; }
    if (t >= ev.achoo) { ya.eyes = 'wide'; ya.mouth = 'o'; ya.brows = 'up'; ya.look = 0.7; ya.lookY = -0.8; }
    const k = flipK(t), hand = [YX + 128, GROUND - 300 * SC];
    if (k > 0) { ya.handR = [(hand[0] - YX) / YS, (hand[1] - GROUND) / YS]; ya.handL = [(hand[0] - 30 - YX) / YS, (hand[1] + 40 - GROUND) / YS]; if (t >= ev.catch) { ya.eyes = 'happy'; ya.mouth = 'grin'; ya.brows = 'neutral'; ya.lookY = -0.4; } }
    const bp = boxPos(t);
    if (bp && bp.hers) { ya.handL = [(bp.p[0] - 40 - YX) / YS, (bp.p[1] + 14 - GROUND) / YS]; ya.handR = [(bp.p[0] + 40 - YX) / YS, (bp.p[1] + 14 - GROUND) / YS]; ya.eyes = 'happy'; ya.mouth = 'grin'; ya.blush = 1; ya.look = 0.2; ya.lookY = 0.5; ya.brows = 'neutral'; }
    if (t >= ev.open + BEAT * 1.3) { ya.look = 0.6; ya.lookY = 0; ya.mouth = 'smile'; }
    if (t >= ev.ayah) { ya.look = 0.9; ya.mouth = 'grin'; }
    const holding = k === 0 && !(bp && bp.hers) && t < ev.open - BEAT;
    if (holding) ya.handR = [92, -215];
    Ch.person(ctx, ya);
    if (k > 0) { upsideDown(ctx, k, hand); for (const h of [hand, [hand[0] - 30, hand[1] + 40]]) G.ellipse(ctx, h[0], h[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 180 + h[1] }); }
    else if (holding) { const h = [x + 92 * YS, GROUND - 215 * YS]; closedU(ctx, [h[0], h[1] - 14], [h[0] + 10, GROUND - 8]); G.ellipse(ctx, h[0], h[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 182 }); }
    else if (t >= ev.open - BEAT) closedU(ctx, [180, 1210], [235, GROUND - 6]); // leaning by the bench

    // ---- Adam ----
    const ad = { x: AX, y: GROUND, s: SC, pose: 'stand', style: CAST.adam, seed: 200, look: -0.6, eyes: 'happy', brows: 'neutral', mouth: 'smile', blush: 0.4 };
    if (t < ev.arrive) { ad.x = AX + 40 * Math.sin((t / BEAT) * Math.PI * 0.5); ad.pose = 'walk'; ad.walk = t / (BEAT * 2); ad.look = 0; ad.eyes = 'normal'; ad.brows = 'worried'; ad.mouth = 'wavy'; ad.sweat = true; ad.handL = [-40, -150]; ad.handR = [40, -150]; }
    if (t >= ev.ask) { ad.blush = 1; ad.eyes = 'normal'; ad.mouth = 'smile'; ad.brows = 'worried'; ad.sweat = true; }
    if (t >= ev.leaf) { ad.eyes = 'normal'; ad.look = -0.3; ad.lookY = 0.4; }
    if (t >= T(3, 2.2) && t < ev.achoo) { ad.eyes = 'closed'; ad.mouth = 'o'; ad.headRot = -0.12 * clamp((t - T(3, 2.2)) / (BEAT * 1.5)); ad.brows = 'up'; } // ah... ah...
    if (t >= ev.achoo && t < ev.achoo + BEAT) { ad.eyes = 'closed'; ad.mouth = 'open'; ad.headRot = 0.15; ad.sy = 1 - 0.1 * Math.exp(-(t - ev.achoo) * 9); }
    if (t >= ev.achoo + BEAT) { ad.eyes = 'wide'; ad.mouth = 'o'; ad.brows = 'up'; ad.look = -0.5; ad.lookY = -0.9; }
    if (t >= ev.catch) { ad.lookY = -0.3; ad.mouth = 'smile'; ad.eyes = 'happy'; }
    if (t >= ev.open + BEAT * 1.3) { ad.eyes = 'wide'; ad.mouth = 'wavy'; ad.brows = 'worried'; ad.sweat = true; ad.lookY = 0; ad.look = -0.6; } // tanya Ayah?!
    if (t >= ev.ayah) { ad.gesture = 'cheer'; ad.eyes = 'happy'; ad.mouth = 'grin'; ad.brows = 'neutral'; ad.sweat = false; ad.look = 0.5; }
    if (bp && bp.held) ad.handL = [(handBox[0] - AX) / SC, (handBox[1] + 14 - GROUND) / SC];
    if (t >= ev.achoo && t < ev.achoo + BEAT) ad.handL = [-90, -330];
    Ch.person(ctx, ad);
    if (t >= ev.ask && t < ev.leaf + BEAT * 2) heartAt(ctx, AX + 60, GROUND - HC + 160, 30, S.heartbeats.filter((h) => t >= h).pop(), t);
    if (t >= ev.achoo && t < ev.achoo + 0.8) for (let i = 0; i < 6; i++) { const a = t - ev.achoo; ctx.save(); ctx.globalAlpha = 1 - a / 0.8; G.ellipse(ctx, AX - 20 - a * (180 + i * 40), GROUND - HC + 20 - i * 18 + a * i * 30, 10 + a * 24, 8 + a * 18, { fill: '#FFFFFF', lw: 3, seed: 170 + i }); ctx.restore(); } // the sneeze cloud
    if (bp) { box(ctx, bp.p[0], bp.p[1], bp.a, bp.lid, t); if (bp.held) G.ellipse(ctx, bp.p[0], bp.p[1] + 14, 15, 14, { fill: CAST.adam.skin, lw: 4, seed: 190 }); if (bp.hers) for (const d of [-40, 40]) G.ellipse(ctx, bp.p[0] + d, bp.p[1] + 14, 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 191 + d }); }
    const lp = leafPos(t); if (lp) leaf(ctx, lp[0], lp[1], lp[2]);
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'adam') { bx = AX; by = 700; tx = AX + 10; ty = GROUND - HC - 100; }
      else if (b.who === 'aisyah') { bx = YX + 60; by = b.t0 >= ev.catch && b.t0 < ev.open ? 560 : 700; tx = YX + 10; ty = GROUND - HC - 90; if (b.t0 >= ev.catch && b.t0 < ev.open) { bx = YX + 60; tx = YX - 30; ty = GROUND - HC - 80; } }
      else { bx = PX - 120; by = 780; tx = PX - 20; ty = GROUND - 404 * 0.9 - 90; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1425 }, t));
    if (t < ev.arrive) {
      const a = 1 - clamp((t - ev.arrive + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 11', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Satu bersin...', 0, 70); B('satu soalan...', 110, 70); B('satu jawapan:', 220, 70); B('YA.', 350, 120);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 500, 5 * k);
    G.text(ctx, 'Next: Majlis merisik?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 12 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      bg(ctx, t);
      ayah(ctx, t);
      hedge(ctx);
      people(ctx, t);
      if (t >= ev.open) heartAt(ctx, YX + 165, GROUND - 260 * SC - 40, 40, ev.open + 0.1, t);
      if (t >= ev.ayah) { G.confetti(ctx, t, ev.ayah, { n: 90, seed: 5, x0: 0, x1: W }); for (let i = 0; i < 7; i++) heartAt(ctx, 160 + G.rnd(i, 7) * 640, 860 - G.rnd(i, 8) * 140, 30 + G.rnd(i, 9) * 26, ev.ayah + i * 0.12, t); }
      let flash = 0;
      for (const [e, k] of [[ev.achoo, 0.7], [ev.catch, 0.6], [ev.open, 0.6], [ev.ayah, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.85, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

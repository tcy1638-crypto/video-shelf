// THE FILM: Payung Boy Part 16, hari nikah. One garden gate, one house, one window, two red umbrellas (one inside out). Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, AX = 300, AS = 0.9, YS = 0.86;
  const WIN = [620, 880, 820, 1000]; // window x0, x1, y0, y1
  const DOORX = 975, YX = 560; // Ayah walks from the door to beside Adam
  const UX = 440, UR = 250, UTOP = 790, URIM = 930;
  const AUX = 395, AUR = 230; // Adam's own umbrella
  const HEAD = GROUND - 404 * AS;

  const CAST = {
    adam: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'pants', shorts: '#F4E9D0', trim: '#C9A24A', skin: '#C98A62', hairStyle: 'short', headwear: 'topi', headwearColor: '#2A2320', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'pants', shorts: '#F4E9D0', trim: '#C9A24A', hairStyle: 'hijab', hijab: '#FFFDF6', skin: '#D59B72', shoes: '#F4F1EA' },
    ayah: { outfit: 'kameez', shirt: '#3F5A8A', sleeves: 'long', bottoms: 'shalwar', shorts: '#4A3F3A', skin: '#B97A55', hairStyle: 'short', hair: '#8A8A8A', headwear: 'topi', headwearColor: '#F6F3EA', facialHair: 'mustache', build: 'heavy', shoes: '#B97A55' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const wet = (t) => clamp((t - ev.hujan) / 0.4) * (1 - clamp((t - ev.later) / 0.3));
  const sunny = (t) => clamp((t - ev.later) / 0.6);
  const inside = (t) => t >= ev.later && t < ev.keluar; // Adam + Ayah are in the house
  const shelter = (t) => t >= ev.payung ? [UX, UR] : t >= ev.buka && t < ev.terbalik ? [AUX, AUR] : null;
  const doorOpen = (t) => (t >= ev.walk - 0.25 && t < ev.payung) || (t >= ev.keluar - 0.2 && t < ev.keluar + BEAT * 1.6);

  function set(ctx, t) {
    const r = wet(t), sn = sunny(t);
    ctx.fillStyle = r > 0.01 ? '#9FB3C2' : '#BFE3F2'; ctx.fillRect(-200, -200, W + 400, H + 400);
    if (r > 0.01) for (let i = 0; i < 3; i++) for (const [dx, dy, rr] of [[-60, 10, 40], [0, -10, 56], [60, 10, 40]]) G.ellipse(ctx, 200 + i * 340 + dx, 470 + (i % 2) * 40 + dy, rr * 1.4, rr, { fill: '#7F8C99', lw: 0, seed: 5 + i + dx });
    if (sn > 0) { // the rainbow and the sun after the rain
      ctx.save(); ctx.globalAlpha = sn;
      ['#E8584A', '#F2A65A', '#F2C14E', '#7FD08A', '#5FA8E0', '#8C6AB0'].forEach((c, i) => { ctx.strokeStyle = c; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(700, 900, 420 - i * 22, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); });
      G.ellipse(ctx, 160, 470, 56, 56, { fill: '#F9D560', lw: 5, seed: 6 });
      ctx.restore();
    }
    // the house
    G.rrect(ctx, 560, 770, 510, 440, 6, { fill: '#F6EBD2', lw: 5, seed: 10, hatch: { color: 'rgba(120,80,40,0.07)', gap: 18 } });
    G.poly(ctx, [[520, 780], [815, 580], [1110, 780]], { fill: '#3D7A74', lw: 5, seed: 11 });
    // wedding lights along the roof
    for (let i = 0; i <= 10; i++) { const u = i / 10, x = lerp(530, 1100, u), y = (u < 0.5 ? lerp(785, 600, u * 2) : lerp(600, 785, (u - 0.5) * 2)) + 14; const on = (Math.floor(t * 3) + i) % 2; G.ellipse(ctx, x, y, 9, 11, { fill: ['#F2C14E', '#F29AB0', '#9CC8F0'][i % 3], lw: 2.5, seed: 15 + i, alpha: on ? 1 : 0.55 }); }
    G.rrect(ctx, WIN[0] - 12, WIN[2] - 12, WIN[1] - WIN[0] + 24, WIN[3] - WIN[2] + 24, 6, { fill: '#B5793F', lw: 5, seed: 12 });
    ctx.fillStyle = '#F6DDB8'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]);
    if (doorOpen(t)) { G.rrect(ctx, DOORX - 55, 870, 110, 340, 6, { fill: '#5A3A2A', lw: 5, seed: 13 }); G.rrect(ctx, DOORX + 40, 870, 26, 340, 4, { fill: '#8A5A36', lw: 4, seed: 16 }); }
    else { G.rrect(ctx, DOORX - 55, 870, 110, 340, 6, { fill: '#8A5A36', lw: 5, seed: 13 }); G.ellipse(ctx, DOORX + 34, 1050, 7, 7, { fill: '#F2C14E', lw: 2, seed: 14 }); }
    // garden + street
    G.rrect(ctx, -20, 1200, W + 40, 400, 0, { fill: '#8FC06A', lw: 4, seed: 20 });
    G.rrect(ctx, -20, GROUND - 30, W + 40, 400, 0, { fill: '#A8A29A', lw: 4, seed: 21 });
    if (r > 0.01 || (t >= ev.later && t < ev.later + 3)) for (let i = 0; i < 4; i++) G.ellipse(ctx, 120 + i * 260, GROUND + 60 + (i % 2) * 40, 70, 14, { fill: '#8FB6D0', lw: 3, seed: 26 + i }); // puddles
    // the picket fence with the gate open
    for (let x = 470; x < 1080; x += 46) { if (x > 890 && x < 1060) continue; G.poly(ctx, [[x, 1220], [x, 1140], [x + 16, 1120], [x + 32, 1140], [x + 32, 1220]], { fill: '#FFFDF6', lw: 3.5, seed: 30 + x }); }
    G.rrect(ctx, 460, 1160, 440, 14, 3, { fill: '#FFFDF6', lw: 3, seed: 25 });
    // a tree
    G.poly(ctx, [[120, GROUND - 20], [126, 700], [170, 700], [180, GROUND - 20]], { fill: '#8A5A36', lw: 5, seed: 40 });
    const gust = t >= ev.terbalik - BEAT && t < ev.terbalik + BEAT * 2 ? 14 * Math.sin(t * 20) : 0;
    G.ellipse(ctx, 220 + gust, 640, 250, 150, { fill: '#4F8F4A', lw: 5, seed: 42, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (let i = 0; i < 5; i++) G.ellipse(ctx, 120 + i * 60 + gust, 690 + (i % 2) * 24, 12, 12, { fill: '#F29AB0', lw: 2.5, seed: 44 + i }); // little flowers
  }
  function mango(ctx, x, y, s, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    G.ellipse(ctx, 0, 0, 22, 30, { fill: '#E8C35A', lw: 3.5, seed: 50, hatch: { color: 'rgba(120,160,40,0.25)', gap: 8 } });
    G.ellipse(ctx, -6, -10, 6, 9, { fill: 'rgba(255,255,255,0.5)', lw: 0, seed: 51 });
    G.line(ctx, [[0, -30], [4, -42]], { color: '#5A3A2A', lw: 4, seed: 52 }); G.ellipse(ctx, 14, -40, 12, 5, { fill: '#5E9E5A', lw: 2.5, seed: 53 });
    ctx.restore();
  }
  function rain(ctx, t) {
    const r = wet(t); if (r <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.7 * r; ctx.strokeStyle = '#E6F0F8'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < 120; i++) { const sp = 1500 + 500 * G.rnd(i, 1, 7), y = ((G.rnd(i, 2, 7) * 2000 + t * sp) % 2000) - 80, sl = t >= ev.terbalik - BEAT * 0.5 && t < ev.terbalik + BEAT ? 0.3 : 0.06, x = G.rnd(i, 3, 7) * (W + 200) - 100 - y * sl, sh = shelter(t); if (sh && Math.abs(x - sh[0]) < sh[1] && y > UTOP - 30 && y < GROUND + 10) continue; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 44); }
    ctx.stroke(); ctx.restore();
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- through the window: Aisyah watches; later Adam and Ayah shake hands: SAH! ----
  function windowScene(ctx, t) {
    if (t >= ev.keluar - 0.2) return;
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); ctx.clip();
    const s = 0.5, y = 1060, hx = (px, py, x) => [(px - x) / s, (py - y) / s];
    if (!inside(t)) {
      const a = { x: 750, y, s, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.7, blush: 0.6 };
      if (t >= ev.terbalik) { a.eyes = 'wide'; a.mouth = 'o'; a.brows = 'up'; }
      if (t >= ev.payung) { a.eyes = 'happy'; a.mouth = 'grin'; a.brows = 'neutral'; a.gesture = 'wave'; }
      Ch.person(ctx, a);
    } else {
      const hand = [750, 975], k = ease.outCubic(clamp((t - ev.later - BEAT) / BEAT));
      const happy = t >= ev.sah;
      Ch.person(ctx, { x: 680, y, s, pose: 'stand', style: CAST.adam, seed: 200, eyes: happy ? 'happy' : 'normal', mouth: happy ? 'grin' : 'flat', brows: happy ? 'neutral' : 'worried', look: 0.6, sweat: !happy, handR: hx(lerp(705, hand[0] - 6, k), hand[1], 680) });
      Ch.person(ctx, { x: 820, y, s, pose: 'stand', style: CAST.ayah, seed: 500, eyes: happy ? 'happy' : 'normal', mouth: happy ? 'grin' : 'flat', brows: 'neutral', look: -0.6, handL: hx(lerp(795, hand[0] + 6, k), hand[1], 820) });
    }
    ctx.restore();
    if (t >= ev.sah - 0.02 && t < ev.keluar) { const k = pop(t, ev.sah, 0.2); for (let i = 0; i < 3; i++) G.star(ctx, 750 + (i - 1) * 90, 850 - (i % 2) * 20, 22 * k, { fill: '#F9D560' }); }
  }

  // ---- Adam ----
  function drips(ctx, x, y, t, seed) { for (let i = 0; i < 4; i++) { const u = ((t * 1.6 + i * 0.25) % 1); G.ellipse(ctx, x + (i - 1.5) * 44, y + u * 150, 6, 9, { fill: '#9CC8F0', lw: 2, seed: seed + i }); } }
  function coupleX(t) { return lerp(DOORX - 180, 380, ease.inOutQuad(clamp((t - ev.keluar) / (BEAT * 1.6)))); }
  function adam(ctx, t) {
    if (inside(t)) { brokenOnGrass(ctx); return; }
    if (t >= ev.keluar) return couple(ctx, t);
    const y = GROUND, hx = (px, py) => [(px - AX) / AS, (py - y) / AS];
    const p = { x: AX, y, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'normal', mouth: 'wavy', brows: 'worried', look: 0.7, sweat: true, blush: 0.4 };
    if (t < ev.wait) { p.mouth = 'smile'; p.sweat = false; p.gesture = 'akimbo'; }
    if (t >= ev.hujan) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.lookY = -0.5; p.sweat = false; }
    let um = null;
    if (t >= ev.buka && t < ev.payung) { const hand = [AUX + 16, 1130]; p.handR = hx(hand[0], hand[1]); um = hand; if (t < ev.terbalik) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.lookY = 0; } }
    if (t >= ev.terbalik) { p.eyes = 'closed'; p.mouth = 'flat'; p.brows = 'worried'; p.blush = 0; p.look = 0; p.sx = 1 - 0.06 * Math.exp(-(t - ev.terbalik) * 8) * Math.cos((t - ev.terbalik) * 30); }
    if (t >= ev.walk + BEAT) { p.eyes = 'normal'; p.look = 0.8; }
    if (t >= ev.payung) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.8; p.lookY = -0.3; }
    if (t >= ev.payung + BEAT * 1.2) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.blush = 0.9; }
    if (t < ev.buka || t >= ev.payung) { if (t >= ev.hujan && t < ev.buka) p.gesture = 'shrug'; }
    if (t >= ev.payung) brokenOnGrass(ctx);
    Ch.person(ctx, p);
    if (um) {
      const inv = clamp((t - ev.terbalik) / 0.07), fl = t >= ev.terbalik ? 0.06 * Math.sin(t * 30) * Math.exp(-(t - ev.terbalik) * 1.5) : 0;
      open(ctx, AUX, um, 1, { R: AUR, inv, rot: fl });
      G.ellipse(ctx, um[0] + 4, um[1], 16, 15, { fill: CAST.adam.skin, lw: 4, seed: 251 });
    }
    if (t >= ev.terbalik && t < ev.payung) drips(ctx, AX, HEAD - 30, t, 240);
    if (t >= ev.nervous && t < ev.hujan) heartAt(ctx, AX + 40, GROUND - 260 * AS, 28, S.heartbeats.filter((h) => t >= h).pop(), t);
    if (t >= ev.payung + BEAT) heartAt(ctx, AX + 80, HEAD - 90, 30, ev.payung + BEAT, t);
  }
  function brokenOnGrass(ctx) { // the inside-out umbrella left on the grass
    ctx.save(); ctx.translate(150, GROUND - 6); ctx.rotate(-0.25); ctx.scale(0.45, 0.45);
    open(ctx, 0, [16, 200], 1, { R: 220, inv: 1, top: 0, rim: 140 }); ctx.restore();
  }
  function couple(ctx, t) {
    const ax = coupleX(t), walking = t < ev.keluar + BEAT * 1.6, yx = ax + 200;
    const hand = [ax + 116, 1130];
    const p = { x: ax, y: GROUND, s: AS, pose: walking ? 'walk' : 'stand', walk: ax / 140, style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6, blush: 0.8, handR: [(hand[0] - ax) / AS, (hand[1] - GROUND) / AS] };
    const q = { x: yx, y: GROUND, s: YS, pose: walking ? 'walk' : 'stand', walk: yx / 140 + 0.5, style: CAST.aisyah, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.6, blush: 1 };
    if (t >= T(7, 2.5)) { p.eyes = 'normal'; p.mouth = 'smile'; q.eyes = 'happy'; q.mouth = 'grin'; }
    brokenOnGrass(ctx);
    Ch.person(ctx, q);
    Ch.person(ctx, p);
    open(ctx, ax + 100, hand, 1, {});
    G.ellipse(ctx, hand[0] + 4, hand[1], 16, 15, { fill: CAST.adam.skin, lw: 4, seed: 252 });
    if (!walking) for (let i = 0; i < 4; i++) heartAt(ctx, ax + 40 + i * 70, UTOP - 30, 22 + 6 * (i % 2), ev.keluar + BEAT * 1.6 + i * 0.35, t);
  }

  // ---- the red umbrella ----
  function closed(ctx, A, B) { // J handle at A, tip at B
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  // an open umbrella over x; o.inv 0..1 flips the canopy inside out (mirrored about the hub), o.rot tilts it about the hand
  function open(ctx, x, hand, k, o = {}) {
    const rim = o.rim != null ? o.rim : URIM, top = o.top != null ? o.top : UTOP, inv = o.inv || 0, R0 = o.R || UR;
    const fy = (y) => lerp(y, 2 * top - y, inv);
    ctx.save(); if (o.rot) { ctx.translate(hand[0], hand[1]); ctx.rotate(o.rot); ctx.translate(-hand[0], -hand[1]); }
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, top + 10], [x, hand[1] + 30], [x + 4, hand[1] + 52], [x + 24, hand[1] + 60], [x + 40, hand[1] + 44]], { color: c, lw: w, seed: 840, step: 12 });
    const R = R0 * k * (1 - 0.15 * inv), pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, fy(rim + Math.sin(a) * (rim - top))]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, fy(rim - Math.sin(Math.PI * j / 5) * 26)]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, fy(top + 2)], [x + u * R * 0.75, fy(lerp(top, rim, 0.38))], [x + u * R, fy(rim - 4)]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, top], [x, top - 26]], { color: '#2A2320', lw: 10, seed: 849 });
    ctx.restore();
  }
  function ayahX(t) { if (t < ev.walk || t >= ev.later) return null; return lerp(DOORX, YX, clamp((t - ev.walk) / (ev.payung - ev.walk))); }
  function ayah(ctx, t) {
    const x = ayahX(t); if (x == null) return;
    const walking = t < ev.payung, hx = (px, py) => [(px - x) / YS, (py - GROUND) / YS];
    const p = { x, y: GROUND, s: YS, pose: walking ? 'walk' : 'stand', walk: x / 140, style: CAST.ayah, seed: 500, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.8 };
    let h;
    if (walking) { h = [x - 86, GROUND - 210 * YS]; p.handL = hx(h[0], h[1]); }
    else { h = [UX + 16, 1130]; p.handL = hx(h[0], h[1]); p.eyes = 'happy'; p.mouth = 'grin'; }
    Ch.person(ctx, p);
    if (walking) { closed(ctx, [h[0], h[1] - 20], [h[0] - 90, GROUND - 30]); G.ellipse(ctx, h[0], h[1], 15, 14, { fill: CAST.ayah.skin, lw: 4, seed: 180 }); }
    else { open(ctx, UX, h, 1 + 0.1 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24)); G.ellipse(ctx, h[0] + 4, h[1], 16, 15, { fill: CAST.ayah.skin, lw: 4, seed: 181 }); }
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 48, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'ayah') { bx = 640; by = 670; tx = YX; ty = UTOP - 10; }
      else if (b.who === 'aisyah') { bx = 660; by = 670; tx = 580; ty = UTOP - 10; }
      else if (b.t0 >= ev.keluar) { bx = 420; by = 670; tx = 380; ty = UTOP - 10; }
      else if (b.t0 >= ev.terbalik) { bx = AX + 160; by = 500; tx = AX + 40; ty = 620; }
      else if (b.t0 >= ev.buka) { bx = AX + 120; by = 660; tx = AX; ty = UTOP - 10; }
      else { bx = AX + 180; by = 560; tx = AX + 20; ty = HEAD - 80; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1420 }, t));
    if (t < ev.wait) {
      const a = 1 - clamp((t - ev.wait + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 16', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Payung terbalik...', 0, 66); B('tapi jodoh', 130, 80); B('tetap sampai.', 240, 84);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Majlis bersanding?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 17 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.terbalik && t < ev.terbalik + 0.4 ? 8 * Math.exp(-(t - ev.terbalik) * 8) * Math.sin(t * 70) : t >= ev.hujan && t < ev.hujan + 0.5 ? 12 * Math.exp(-(t - ev.hujan) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(sh, 0);
      set(ctx, t);
      windowScene(ctx, t);
      adam(ctx, t);
      ayah(ctx, t);
      rain(ctx, t);
      ctx.restore();
      if (t >= ev.payung && t < ev.later) for (let i = 0; i < 5; i++) heartAt(ctx, 200 + G.rnd(i, 7) * 600, 760 - G.rnd(i, 8) * 100, 26 + G.rnd(i, 9) * 20, ev.payung + 0.2 + i * 0.15, t);
      if (t >= ev.sah && t < ev.keluar) for (let i = 0; i < 6; i++) heartAt(ctx, 620 + G.rnd(i, 17) * 260, 800 - G.rnd(i, 18) * 60, 22 + G.rnd(i, 19) * 16, ev.sah + 0.1 + i * 0.12, t);
      let flash = 0;
      for (const [e, k] of [[ev.hujan, 0.9], [ev.terbalik, 0.6], [ev.payung, 0.6], [ev.later, 0.5], [ev.sah, 0.8]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

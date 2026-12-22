// THE FILM: Payung Boy Part 13, majlis tunang. One garden gate, one mango tree, one window, one red umbrella. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, AX = 300, AS = 0.9, YS = 0.86;
  const WIN = [620, 880, 820, 1000]; // window x0, x1, y0, y1
  const DOORX = 975, YX = 560; // Aisyah walks from the door to beside Adam
  const UX = 440, UR = 250, UTOP = 790, URIM = 930;
  const MANGO0 = [340, 805];
  const HEAD = GROUND - 404 * AS;

  const CAST = {
    adam: { outfit: 'kameez', shirt: '#F2E6C8', sleeves: 'long', bottoms: 'pants', shorts: '#F2E6C8', trim: '#C9A24A', skin: '#C98A62', hairStyle: 'short', headwear: 'topi', headwearColor: '#2A2320', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#F2B6C6', sleeves: 'long', bottoms: 'pants', shorts: '#F2B6C6', hairStyle: 'hijab', hijab: '#FFFDF6', skin: '#D59B72', shoes: '#F4F1EA' },
    makadam: { outfit: 'kameez', shirt: '#B5793F', sleeves: 'long', bottoms: 'shalwar', shorts: '#B5793F', hairStyle: 'hijab', hijab: '#E8C35A', skin: '#C98A62', build: 'heavy', shoes: '#5A3A2A' },
    makaisyah: { outfit: 'kameez', shirt: '#3D8A6A', sleeves: 'long', bottoms: 'shalwar', shorts: '#3D8A6A', hairStyle: 'hijab', hijab: '#9CCBB8', skin: '#D59B72', glasses: 'square', build: 'regular', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const wet = (t) => clamp((t - ev.hujan) / 0.4);
  const under = (t) => t >= ev.payung;

  function set(ctx, t) {
    const r = wet(t);
    const sky = r > 0 ? '#9FB3C2' : '#BFE3F2';
    ctx.fillStyle = sky; ctx.fillRect(-200, -200, W + 400, H + 400);
    if (r > 0) for (let i = 0; i < 3; i++) for (const [dx, dy, rr] of [[-60, 10, 40], [0, -10, 56], [60, 10, 40]]) G.ellipse(ctx, 200 + i * 340 + dx, 470 + (i % 2) * 40 + dy, rr * 1.4, rr, { fill: '#7F8C99', lw: 0, seed: 5 + i + dx });
    // the house
    G.rrect(ctx, 560, 770, 510, 440, 6, { fill: '#F6EBD2', lw: 5, seed: 10, hatch: { color: 'rgba(120,80,40,0.07)', gap: 18 } });
    G.poly(ctx, [[520, 780], [815, 580], [1110, 780]], { fill: '#3D7A74', lw: 5, seed: 11 });
    G.rrect(ctx, WIN[0] - 12, WIN[2] - 12, WIN[1] - WIN[0] + 24, WIN[3] - WIN[2] + 24, 6, { fill: '#B5793F', lw: 5, seed: 12 });
    ctx.fillStyle = '#F6DDB8'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]);
    G.rrect(ctx, DOORX - 55, 870, 110, 340, 6, { fill: '#8A5A36', lw: 5, seed: 13 });
    G.ellipse(ctx, DOORX + 34, 1050, 7, 7, { fill: '#F2C14E', lw: 2, seed: 14 });
    // garden + street
    G.rrect(ctx, -20, 1200, W + 40, 400, 0, { fill: '#8FC06A', lw: 4, seed: 20 });
    G.rrect(ctx, -20, GROUND - 30, W + 40, 400, 0, { fill: '#A8A29A', lw: 4, seed: 21 });
    // the picket fence with the gate open
    for (let x = 470; x < 1080; x += 46) { if (x > 890 && x < 1060) continue; G.poly(ctx, [[x, 1220], [x, 1140], [x + 16, 1120], [x + 32, 1140], [x + 32, 1220]], { fill: '#FFFDF6', lw: 3.5, seed: 30 + x }); }
    G.rrect(ctx, 460, 1160, 440, 14, 3, { fill: '#FFFDF6', lw: 3, seed: 25 });
    // the mango tree
    G.poly(ctx, [[120, GROUND - 20], [126, 700], [170, 700], [180, GROUND - 20]], { fill: '#8A5A36', lw: 5, seed: 40 });
    const shake = t >= ev.jump + BEAT * 0.5 ? 10 * Math.exp(-(t - ev.jump - BEAT * 0.5) * 5) * Math.sin(t * 40) : 0;
    G.line(ctx, [[160, 760], [280 + shake, 790], [400 + shake, 780]], { color: '#8A5A36', lw: 16, seed: 41 });
    G.ellipse(ctx, 220, 640, 250, 150, { fill: '#4F8F4A', lw: 5, seed: 42, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (let i = 0; i < 4; i++) mango(ctx, 120 + i * 70, 700 + (i % 2) * 30, 0.8, 0);
    return shake;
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
    for (let i = 0; i < 120; i++) { const sp = 1500 + 500 * G.rnd(i, 1, 7), y = ((G.rnd(i, 2, 7) * 2000 + t * sp) % 2000) - 80, x = G.rnd(i, 3, 7) * (W + 200) - 100 - y * 0.06; if (under(t) && Math.abs(x - UX) < UR && y > UTOP - 30 && y < GROUND + 10) continue; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 44); }
    ctx.stroke(); ctx.restore();
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- through the window: Mak Adam slips the ring on ----
  function windowScene(ctx, t) {
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); ctx.clip();
    const s = 0.5, y = 1060;
    const hand = [750, 975], reach = clamp((t - T(2, 2)) / (ev.ring - T(2, 2)));
    const hx = (px, py, x) => [(px - x) / s, (py - y) / s];
    if (t < ev.walk) {
      const a = { x: 685, y, s, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.5, blush: 0.6, handR: hx(hand[0] - 8, hand[1], 685) };
      if (t >= ev.ring) { a.eyes = 'happy'; a.blush = 1; }
      Ch.person(ctx, a);
    } else if (t >= ev.payung) Ch.person(ctx, { x: 685, y, s, pose: 'stand', style: CAST.makaisyah, seed: 330, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.6, gesture: t >= ev.warm ? 'clap' : null });
    const mk = { x: 815, y, s, pose: 'stand', style: CAST.makadam, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.6 };
    if (t >= T(2, 2) && t < ev.walk) mk.handL = hx(lerp(780, hand[0] + 14, ease.inOutQuad(reach)), hand[1] - 4, 815);
    if (t >= ev.payung) { mk.look = -0.9; mk.mouth = 'grin'; mk.gesture = t >= ev.warm ? 'clap' : null; }
    Ch.person(ctx, mk);
    ctx.restore();
    if (t >= ev.ring - 0.02 && t < ev.walk) { const k = pop(t, ev.ring, 0.2); G.star(ctx, hand[0] + 4, hand[1] - 12, 22 * k, { fill: '#F9D560' }); }
  }

  // ---- Adam ----
  function adamY(t) { if (t < ev.jump || t > ev.jump + BEAT * 0.9) return 0; const u = (t - ev.jump) / (BEAT * 0.9); return -130 * 4 * u * (1 - u); }
  function mangoPos(t) {
    const t0 = ev.jump + BEAT * 0.6;
    if (t < t0) return { p: MANGO0, a: 0, held: false };
    if (t < ev.plok) { const u = ease.inQuad((t - t0) / (ev.plok - t0)); return { p: [lerp(MANGO0[0], AX + 6, u), lerp(MANGO0[1], HEAD - 72, u)], a: u * 2, held: false }; }
    const hold = [AX + 58, GROUND - 236 * AS], b = t - ev.plok;
    if (b < BEAT * 0.8) { const u = b / (BEAT * 0.8); return { p: [lerp(AX + 6, hold[0], u), lerp(HEAD - 72, hold[1], u) - 120 * 4 * u * (1 - u)], a: 2 + u * 4, held: false }; }
    if (t >= ev.warm) return { p: [AX + 96, GROUND - 268 * AS], a: 0.2, held: true };
    return { p: hold, a: 0, held: true };
  }
  function adam(ctx, t) {
    const y = GROUND + adamY(t), hx = (px, py) => [(px - AX) / AS, (py - y) / AS];
    const p = { x: AX, y, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'normal', mouth: 'wavy', brows: 'worried', look: 0.7, sweat: true, blush: 0.4 };
    if (t < ev.wait) { p.mouth = 'smile'; p.sweat = false; }
    if (t >= ev.ring) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; p.blush = 0.8; }
    if (t >= ev.jump && t < ev.plok) p.gesture = 'cheer';
    if (t >= ev.plok) { p.eyes = 'closed'; p.mouth = 'o'; p.brows = 'up'; p.sy = 1 - 0.12 * Math.exp(-(t - ev.plok) * 9) * Math.cos((t - ev.plok) * 24); }
    if (t >= ev.plok + BEAT * 1.2) { p.eyes = 'normal'; p.mouth = 'wavy'; p.brows = 'worried'; }
    if (t >= ev.hujan) { p.eyes = 'closed'; p.mouth = 'flat'; p.brows = 'worried'; p.sweat = true; p.blush = 0; p.look = 0; }
    if (t >= ev.payung) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.8; p.lookY = -0.3; }
    if (t >= ev.payung + BEAT * 1.2) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; p.blush = 1; }
    const mg = mangoPos(t);
    if (mg.held) { p.handR = hx(mg.p[0] - 6, mg.p[1] + 10); }
    Ch.person(ctx, p);
    if (mg.held) { mango(ctx, mg.p[0], mg.p[1], 1, mg.a); G.ellipse(ctx, mg.p[0] - 6, mg.p[1] + 14, 14, 13, { fill: CAST.adam.skin, lw: 3.5, seed: 250 }); }
    else if (t >= ev.jump) mango(ctx, mg.p[0], mg.p[1], 1, mg.a);
    if (t >= ev.plok && t < ev.hujan) for (let i = 0; i < 4; i++) { const b = t * 5 + i * 1.57; G.star(ctx, AX + Math.cos(b) * 70, HEAD - 80 + Math.sin(b) * 20, 12, { fill: '#F9D560' }); }
    if (t >= ev.plok && t < ev.hujan) G.ellipse(ctx, AX + 10, HEAD - 66, 18, 10, { fill: '#E8584A', lw: 3, seed: 260 }); // a little bump
    if (t >= ev.nervous && t < ev.ring) heartAt(ctx, AX + 40, GROUND - 260 * AS, 28, S.heartbeats.filter((h) => t >= h).pop(), t);
    if (t >= ev.payung + BEAT) heartAt(ctx, AX + 80, HEAD - 90, 30, ev.payung + BEAT, t);
  }

  // ---- the red umbrella ----
  function closed(ctx, A, B) { // J handle at A, tip at B
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function open(ctx, x, hand, k) {
    const rim = URIM, top = UTOP;
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, top + 10], [x, hand[1] + 30], [x + 4, hand[1] + 52], [x + 24, hand[1] + 60], [x + 40, hand[1] + 44]], { color: c, lw: w, seed: 840, step: 12 });
    const R = UR * k, pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, rim + Math.sin(a) * (rim - top)]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, rim - Math.sin(Math.PI * j / 5) * 26]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, top + 2], [x + u * R * 0.75, lerp(top, rim, 0.38)], [x + u * R, rim - 4]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, top], [x, top - 26]], { color: '#2A2320', lw: 10, seed: 849 });
  }
  function aisyahX(t) { if (t < ev.walk) return null; return lerp(DOORX, YX, clamp((t - ev.walk) / (ev.payung - ev.walk))); }
  function aisyah(ctx, t) {
    const x = aisyahX(t); if (x == null) return;
    const walking = t < ev.payung, hx = (px, py) => [(px - x) / YS, (py - GROUND) / YS];
    const p = { x, y: GROUND, s: YS, pose: walking ? 'walk' : 'stand', walk: x / 140, style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.8, blush: 0.6 };
    let h;
    if (walking) { h = [x - 86, GROUND - 210 * YS]; p.handL = hx(h[0], h[1]); }
    else { h = [UX + 16, 1130]; p.handL = hx(h[0], h[1]); p.eyes = 'happy'; p.mouth = 'grin'; p.blush = 1; }
    if (t >= ev.warm) { p.eyes = 'closed'; p.mouth = 'open'; } // she laughs at the mango
    Ch.person(ctx, p);
    if (walking) { closed(ctx, [h[0], h[1] - 20], [h[0] - 90, GROUND - 30]); G.ellipse(ctx, h[0], h[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 180 }); }
    else { open(ctx, UX, h, 1 + 0.1 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24)); G.ellipse(ctx, h[0] + 4, h[1], 16, 15, { fill: CAST.aisyah.skin, lw: 4, seed: 181 }); }
    if (!walking) { const k = 0.7 + 0.3 * Math.sin(t * 6); G.star(ctx, h[0] + 8, h[1] - 18, 14 * k, { fill: '#F9D560' }); } // the ring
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
      if (b.who === 'aisyah') { bx = 620; by = 690; tx = YX; ty = UTOP - 10; }
      else if (b.t0 >= ev.payung) { bx = 360; by = 690; tx = AX; ty = UTOP - 10; }
      else { bx = AX + 140; by = 560; tx = AX + 20; ty = HEAD - 80 + adamY(b.t0 + 0.2); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1420 }, t));
    if (t < ev.wait) {
      const a = 1 - clamp((t - ev.wait + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 13', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Dulu kongsi payung...', 0, 64); B('kini kongsi', 130, 76); B('janji.', 240, 96);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Barang hantaran?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 14 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.plok && t < ev.plok + 0.4 ? 8 * Math.exp(-(t - ev.plok) * 8) * Math.sin(t * 70) : t >= ev.hujan && t < ev.hujan + 0.5 ? 12 * Math.exp(-(t - ev.hujan) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(sh, 0);
      set(ctx, t);
      windowScene(ctx, t);
      adam(ctx, t);
      aisyah(ctx, t);
      rain(ctx, t);
      ctx.restore();
      if (t >= ev.payung) for (let i = 0; i < 5; i++) heartAt(ctx, 200 + G.rnd(i, 7) * 600, 760 - G.rnd(i, 8) * 100, 26 + G.rnd(i, 9) * 20, ev.payung + 0.2 + i * 0.15, t);
      let flash = 0;
      for (const [e, k] of [[ev.ring, 0.6], [ev.plok, 0.6], [ev.hujan, 0.9], [ev.payung, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

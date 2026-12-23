// THE FILM: Payung Boy Part 14, barang hantaran. One cosy room, one table of gift trays, one ribbon roll, one red umbrella.
// Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, TOP = 1262; // floor under them, the table top
  const AX = 300, AS = 0.9, YS = 0.86;
  const HEAD = GROUND - 404 * AS;
  const TRAY_A = 330, TRAY_Y = 720, ROLL = [520, TOP - 22];
  const UX = 440, UR = 240, UTOP = 690, URIM = 830;
  const PINK = '#E8718D';
  const Z = 1.18; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D6FB5', sleeves: 'long', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', build: 'regular' },
    aisyah: { outfit: 'kameez', shirt: '#9CCBB8', sleeves: 'long', bottoms: 'pants', shorts: '#9CCBB8', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const wrapK = (t) => clamp((t - ev.pull) / (ev.balut - ev.pull)); // 0..1 while he spins
  const spinning = (t) => t >= ev.pull && t < ev.balut;

  function room(ctx) {
    ctx.fillStyle = '#F6E6D0'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [0, 560, W, 760], { color: 'rgba(160,100,60,0.06)', gap: 22 });
    G.line(ctx, [[-20, 560], [W + 20, 560]], { color: '#C9A24A', lw: 8, seed: 3 });
    // window with curtains
    G.rrect(ctx, 650, 610, 330, 280, 8, { fill: '#BFE3F2', lw: 5, seed: 10 });
    G.line(ctx, [[815, 610], [815, 890]], { lw: 4, seed: 11 }); G.line(ctx, [[650, 750], [980, 750]], { lw: 4, seed: 12 });
    G.poly(ctx, [[630, 596], [720, 596], [690, 900], [630, 910]], { fill: '#E8C35A', lw: 4, seed: 13 });
    G.poly(ctx, [[910, 596], [1000, 596], [1000, 910], [940, 900]], { fill: '#E8C35A', lw: 4, seed: 14 });
    // a framed flower picture + a plant
    G.rrect(ctx, 150, 620, 200, 170, 6, { fill: '#FFFDF6', lw: 5, seed: 15 });
    for (let i = 0; i < 5; i++) G.ellipse(ctx, 250 + Math.cos(i * 1.26) * 30, 700 + Math.sin(i * 1.26) * 30, 22, 22, { fill: '#F29AB0', lw: 3, seed: 16 + i });
    G.ellipse(ctx, 250, 700, 16, 16, { fill: '#F2C14E', lw: 3, seed: 22 });
    G.rrect(ctx, 40, 1060, 90, 110, 10, { fill: '#B5793F', lw: 4, seed: 23 });
    for (let i = 0; i < 5; i++) G.ellipse(ctx, 85 + (i - 2) * 26, 1030 - Math.abs(i - 2) * -10 - 30, 22, 50, { fill: '#5E9E5A', lw: 3.5, seed: 24 + i });
  }
  function table(ctx) {
    G.rrect(ctx, 70, TOP, 940, 26, 8, { fill: '#8A5A36', lw: 5, seed: 30 });
    G.rrect(ctx, 80, TOP + 22, 920, GROUND + 40 - TOP, 4, { fill: '#FFFDF6', lw: 5, seed: 31, hatch: { color: 'rgba(200,80,120,0.06)', gap: 16 } });
    for (let i = 0; i < 18; i++) G.ellipse(ctx, 100 + i * 51, TOP + 32, 22, 14, { fill: '#F6E2EA', lw: 2.5, seed: 32 + i }); // lace edge
  }
  function tray(ctx, x, seed) {
    G.ellipse(ctx, x, TOP - 6, 150, 26, { fill: '#E8C35A', lw: 5, seed, hatch: { color: 'rgba(150,100,0,0.15)', gap: 10 } });
    G.ellipse(ctx, x, TOP - 12, 120, 16, { fill: '#F2D78A', lw: 3, seed: seed + 1 });
  }
  function bow(ctx, x, y, s, seed) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const d of [-1, 1]) {
      G.poly(ctx, [[0, 0], [d * 70, -36], [d * 80, 6], [d * 66, 36]], { fill: PINK, lw: 4, seed: seed + d });
      G.line(ctx, [[0, 6], [d * 30, 60]], { color: PINK, lw: 14, seed: seed + 3 + d });
    }
    G.ellipse(ctx, 0, 2, 18, 18, { fill: '#D94A6A', lw: 4, seed: seed + 5 });
    ctx.restore();
  }
  function roll(ctx, x, y, seed) {
    G.ellipse(ctx, x, y, 30, 30, { fill: PINK, lw: 4, seed });
    G.ellipse(ctx, x, y, 11, 11, { fill: '#FFFDF6', lw: 3, seed: seed + 1 });
  }
  // the red umbrella (closed: J handle at A, tip at B; open: over x)
  function closedUmb(ctx, A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 15], ['#B5793F', 9]]) G.line(ctx, [[-4, -20], [-20, -12], [-22, 8], [-6, 20], [14, 15], [22, 0], [90, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[74, -20], [L - 22, -8], [L, 0], [L - 22, 8], [74, 20], [84, 6], [74, 0], [84, -6]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function openUmb(ctx, x, hand, k) {
    const rim = URIM, top = UTOP;
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, top + 10], [x, hand[1] + 30], [x + 4, hand[1] + 52], [x + 24, hand[1] + 60], [x + 40, hand[1] + 44]], { color: c, lw: w, seed: 840, step: 12 });
    const R = UR * k, pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, rim + Math.sin(a) * (rim - top)]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, rim - Math.sin(Math.PI * j / 5) * 26]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, top + 2], [x + u * R * 0.75, lerp(top, rim, 0.38)], [x + u * R, rim - 4]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, top], [x, top - 26]], { color: '#2A2320', lw: 10, seed: 849 });
    bow(ctx, x, top + 6, 0.55, 860);
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- Adam ----
  function adam(ctx, t) {
    const hx = (px, py) => [(px - AX) / AS, (py - GROUND) / AS];
    const p = { x: AX, y: GROUND, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.7 };
    if (t >= ev.show && t < ev.touch) p.gesture = 'thumbsUp';
    if (t >= ev.touch && t < ev.pull) { p.handR = hx(ROLL[0] - 26, ROLL[1] - 6); p.eyes = 'wide'; p.mouth = 'smile'; p.brows = 'up'; p.blush = 1; }
    if (spinning(t)) { const ph = wrapK(t) * Math.PI * 6; { const c = Math.cos(ph); p.sx = (c < 0 ? -1 : 1) * Math.max(0.4, Math.abs(c)); } p.handL = [-70, -250]; p.handR = [70, -250]; p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; }
    if (t >= ev.balut) { p.handL = [-78, -190]; p.handR = [78, -190]; p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.sweat = true; p.look = 0.5; p.sy = 1 - 0.08 * Math.exp(-(t - ev.balut) * 8) * Math.cos((t - ev.balut) * 24); }
    if (t >= ev.bow) { p.eyes = 'normal'; p.mouth = 'smile'; p.brows = 'up'; p.sweat = false; p.blush = 0.8; }
    if (t >= ev.payung) { p.eyes = 'wide'; p.mouth = 'o'; p.look = 0.6; p.lookY = -0.4; }
    if (t >= ev.payung + BEAT * 1.2) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.blush = 1; }
    Ch.person(ctx, p);
    // the ribbon: whipping round him while he spins, then wrapped bands
    const k = t >= ev.balut ? 1 : spinning(t) ? wrapK(t) : 0;
    if (k > 0) {
      const n = Math.ceil(k * 5), y0 = GROUND - 318 * AS;
      for (let i = 0; i < n; i++) {
        const y = y0 + i * 34, half = 100 * AS * (i === 0 ? 0.9 : 1);
        ctx.save(); ctx.translate(AX, y); ctx.rotate(i % 2 ? 0.12 : -0.12);
        G.rrect(ctx, -half, -12, half * 2, 24, 6, { fill: PINK, lw: 3.5, seed: 230 + i });
        G.line(ctx, [[-half + 6, 0], [half - 6, 0]], { color: 'rgba(255,255,255,0.55)', lw: 3, seed: 240 + i });
        ctx.restore();
      }
      if (spinning(t)) { // the loose end whipping from the roll on the table
        const a = wrapK(t) * Math.PI * 6, ex = AX + Math.cos(a) * 120, ey = GROUND - 250 * AS + Math.sin(a) * 30;
        G.line(ctx, [[ROLL[0], ROLL[1]], [lerp(ROLL[0], ex, 0.5), ROLL[1] - 60], [ex, ey]], { color: PINK, lw: 10, seed: 250 });
        for (let i = 0; i < 3; i++) { const b = a + i * 2; G.line(ctx, [[AX + Math.cos(b) * 140, GROUND - 330 * AS + i * 30], [AX + Math.cos(b + 0.6) * 150, GROUND - 320 * AS + i * 30]], { color: 'rgba(42,35,32,0.5)', lw: 4, seed: 255 + i }); }
      }
    }
    if (t >= ev.bow) bow(ctx, AX + 6, HEAD - 96, pop(t, ev.bow, 0.25), 270);
    if (t >= ev.touch && t < ev.pull) heartAt(ctx, ROLL[0] - 10, ROLL[1] - 120, 30, S.heartbeats.filter((h) => t >= h).pop(), t);
    if (t >= ev.payung + BEAT) heartAt(ctx, AX + 80, HEAD - 130, 30, ev.payung + BEAT, t);
  }

  // ---- Aisyah ----
  function aisyahX(t) {
    if (t < ev.step) return 760;
    if (t < ev.bow) return lerp(760, 530, ease.inOutQuad((t - ev.step) / (ev.bow - ev.step)));
    if (t < T(5, 2)) return 530;
    return lerp(530, 650, ease.inOutQuad(clamp((t - T(5, 2)) / (ev.payung - T(5, 2) - 0.1))));
  }
  function umbHeld(t) { return t >= T(5, 2); }
  function aisyah(ctx, t) {
    const x = aisyahX(t), hx = (px, py) => [(px - x) / YS, (py - GROUND) / YS];
    const moving = (t >= ev.step && t < ev.bow) || (t >= T(5, 2) && t < ev.payung - 0.1);
    const p = { x, y: GROUND, s: YS, pose: moving ? 'walk' : 'stand', walk: x / 120, style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.7, blush: 0.4 };
    if (t >= ev.touch && t < ev.pull) { p.handL = hx(ROLL[0] + 22, ROLL[1] - 4); p.eyes = 'happy'; p.blush = 1; }
    if (t >= ev.pull && t < ev.balut) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (t >= ev.balut) { p.eyes = 'closed'; p.mouth = 'open'; p.brows = 'neutral'; p.blush = 0.8; } // she laughs
    if (t >= ev.bow - BEAT * 0.5 && t < ev.bow + BEAT) { p.handL = hx(AX + 50, HEAD - 70); p.eyes = 'happy'; p.mouth = 'grin'; }
    let h = null;
    if (umbHeld(t)) {
      h = t < ev.payung ? [x - 60, GROUND - 230 * YS] : [UX + 16, 1050];
      p.handL = hx(h[0], h[1]);
      if (t >= ev.payung) { p.eyes = 'happy'; p.mouth = 'grin'; p.blush = 1; }
    }
    Ch.person(ctx, p);
    if (h && t < ev.payung) { closedUmb(ctx, [h[0], h[1] - 16], [h[0] - 70, h[1] + 190]); G.ellipse(ctx, h[0], h[1], 14, 13, { fill: CAST.aisyah.skin, lw: 4, seed: 180 }); }
    if (h && t >= ev.payung) { openUmb(ctx, UX, h, 1 + 0.1 * Math.exp(-(t - ev.payung) * 9) * Math.cos((t - ev.payung) * 24)); G.ellipse(ctx, h[0] + 4, h[1], 16, 15, { fill: CAST.aisyah.skin, lw: 4, seed: 181 }); }
  }

  function props(ctx, t) {
    tray(ctx, TRAY_A, 60); tray(ctx, TRAY_Y, 70);
    // Adam's tray: a tangle of ribbon
    for (let i = 0; i < 3; i++) { ctx.save(); ctx.translate(TRAY_A - 60 + i * 60, TOP - 30 - (i % 2) * 12); ctx.rotate(-0.5 + i * 0.45); bow(ctx, 0, 0, 0.38, 80 + i * 7); ctx.restore(); }
    // Aisyah's tray: her gift, a closed red umbrella with a bow (until she picks it up)
    if (!umbHeld(t)) { closedUmb(ctx, [TRAY_Y - 120, TOP - 34], [TRAY_Y + 130, TOP - 26]); bow(ctx, TRAY_Y + 20, TOP - 44, 0.45, 90); }
    else for (let i = 0; i < 3; i++) G.ellipse(ctx, TRAY_Y - 40 + i * 40, TOP - 26, 18, 10, { fill: '#F29AB0', lw: 3, seed: 95 + i }); // some sweets left
    if (t < ev.pull) roll(ctx, ROLL[0], ROLL[1], 100);
    else if (t < ev.balut) roll(ctx, ROLL[0], ROLL[1] - 4 * Math.sin(t * 40), 100);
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
      if (b.t0 >= ev.payung) { by = 600; if (b.who === 'aisyah') { bx = 640; tx = 600; } else { bx = 380; tx = 330; } ty = UTOP - 20; }
      else if (b.who === 'aisyah') { const x = aisyahX(b.t0 + 0.3); bx = x + 80; by = 860; tx = x + 10; ty = GROUND - 404 * YS - 80; }
      else { bx = AX + 160; by = 820; tx = AX + 30; ty = HEAD - 90; }
      [bx, by] = toScreen(bx, by); [tx, ty] = toScreen(tx, ty);
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1420 }, t));
    if (t < ev.show) {
      const a = 1 - clamp((t - ev.show + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 14', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Berbalut reben...', 0, 70); B('tapi hati', 130, 76); B('dah terikat.', 240, 90);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Baju nikah?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 15 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.balut && t < ev.balut + 0.4 ? 10 * Math.exp(-(t - ev.balut) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(sh, 0); ctx.translate(W / 2, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      room(ctx);
      adam(ctx, t);
      aisyah(ctx, t);
      table(ctx);
      props(ctx, t);
      if (t >= ev.payung) for (let i = 0; i < 5; i++) heartAt(ctx, 200 + G.rnd(i, 7) * 600, 760 - G.rnd(i, 8) * 100, 26 + G.rnd(i, 9) * 20, ev.payung + 0.2 + i * 0.15, t);
      ctx.restore();
      let flash = 0;
      for (const [e, k] of [[ev.pull, 0.5], [ev.balut, 0.6], [ev.bow, 0.6], [ev.payung, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

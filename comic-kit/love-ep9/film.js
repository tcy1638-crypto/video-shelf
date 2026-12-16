// THE FILM: Payung Boy Part 9, Aisyah's birthday in the park. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, SC = 1.1;
  const AX = 350, YX = 765; // Adam, Aisyah

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', shorts: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', sleeves: 'long', bottoms: 'shalwar', shorts: '#9B7BC8', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const COLORS = ['#E8586E', '#F2C14E', '#5DAFA0', '#6E8FD0', '#F29A5A', '#B58AD8'];

  // how high Adam floats
  const UP = 300;
  function lift(t) {
    if (t < ev.lift || t >= ev.land) return 0;
    if (t < ev.hook) return UP * ease.outCubic(clamp((t - ev.lift) / (BEAT * 2.6))) + 14 * Math.sin((t - ev.lift) * 3) * clamp((t - ev.lift) / 1.5);
    const h0 = UP + 14 * Math.sin((ev.hook - ev.lift) * 3);
    return h0 * (1 - ease.inOutCubic(clamp((t - ev.hook - BEAT * 0.7) / (ev.land - ev.hook - BEAT * 0.7))));
  }
  const drift = (t) => (t < ev.lift || t >= ev.land ? 0 : 12 * Math.sin((t - ev.lift) * 2.1) * Math.min(1, lift(t) / 120));
  const adamAt = (t) => [AX + drift(t), GROUND - lift(t)];
  const HOLD = [100, -436]; // Adam's raised hand (his own units)
  const handAt = (t) => { const a = adamAt(t); return [a[0] + HOLD[0] * SC, a[1] + HOLD[1] * SC]; };

  // sunflower layout, so the bunch grows evenly
  const BAL = Array.from({ length: 17 }, (_, i) => { const r = 44 * Math.sqrt(i), a = i * 2.4; return [Math.cos(a) * r * 1.05, Math.sin(a) * r * 0.9]; });
  const count = (t) => 5 + 4 * ev.adds.filter((e) => t >= e).length;
  function balloons(ctx, t) {
    const h = t < ev.land ? handAt(t) : handAt(ev.land), away = Math.max(0, t - ev.land);
    if (away > 2.6) return;
    const fly = away * 190 + away * away * 190, n = count(t), kn = [h[0] + away * 40, h[1] - fly];
    const items = [];
    for (let i = 0; i < n; i++) {
      const e = i < 5 ? -1 : ev.adds[Math.floor((i - 5) / 4)];
      const k = i < 5 ? 1 : pop(t, e + ((i - 5) % 4) * 0.03, 0.25); if (k <= 0) continue;
      const sp = 1 + away * 0.35;
      items.push({ i, k, x: kn[0] + 10 + BAL[i][0] * sp + Math.sin(t * 1.7 + i) * 5, y: kn[1] - 275 + BAL[i][1] * sp + Math.cos(t * 1.3 + i * 2) * 5 });
    }
    for (const b of items) { ctx.strokeStyle = 'rgba(42,35,32,0.65)'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(b.x, b.y + 50 * b.k); ctx.quadraticCurveTo(lerp(b.x, kn[0], 0.4), lerp(b.y, kn[1], 0.7), kn[0], kn[1] + (away ? 40 : 0)); ctx.stroke(); }
    for (const b of items.sort((p, q) => p.y - q.y)) {
      ctx.save(); ctx.translate(b.x, b.y); ctx.scale(b.k, b.k);
      const c = COLORS[b.i % 6];
      G.poly(ctx, [[-8, 60], [0, 46], [8, 60]], { fill: c, lw: 3, seed: 700 + b.i, step: 8 });
      G.ellipse(ctx, 0, 0, 44, 52, { fill: c, lw: 4, seed: 720 + b.i });
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(-15, -20, 8, 13, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
  }

  function park(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#8FCDEB'); g.addColorStop(1, '#FBF0D4');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 3; i++) { const x = ((i * 470 + 90 + t * 12) % (W + 300)) - 150, y = 260 + (i % 2) * 190; G.ellipse(ctx, x, y, 90, 32, { fill: '#FFFFFF', lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 46, y - 20, 58, 28, { fill: '#FFFFFF', lw: 3, seed: 8 + i }); }
    G.ellipse(ctx, 230, 1110, 520, 190, { fill: '#A7D193', lw: 4, seed: 12 }); G.ellipse(ctx, 880, 1130, 520, 190, { fill: '#93C483', lw: 4, seed: 13 });
    for (const [x, s] of [[70, 1], [1010, 1.15]]) { G.line(ctx, [[x, 1130], [x, 1010 - 60 * s]], { color: '#7A5236', lw: 24, seed: 20 + x }); G.ellipse(ctx, x, 900 - 40 * s, 110 * s, 120 * s, { fill: '#5DAA60', lw: 5, seed: 21 + x }); }
    G.rrect(ctx, -20, 1120, W + 40, H, 0, { fill: '#86BC72', lw: 4, seed: 30, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
    // the running track
    G.poly(ctx, [[-20, 1500], [W + 20, 1500], [W + 20, 1690], [-20, 1690]], { fill: '#C9694A', lw: 4, seed: 31, hatch: { color: 'rgba(0,0,0,0.06)', gap: 14 } });
    for (const y of [1563, 1626]) G.line(ctx, [[-20, y], [W + 20, y]], { color: '#F6EBD2', lw: 6, seed: 32 + y });
    for (let i = 0; i < 12; i++) { const x = 30 + i * 94, y = 1190 + (i % 3) * 42; G.line(ctx, [[x, y], [x - 8, y - 20]], { color: '#4F8A45', lw: 4, seed: 40 + i }); G.line(ctx, [[x, y], [x + 8, y - 18]], { color: '#4F8A45', lw: 4, seed: 60 + i }); }
  }

  function cake(ctx, x, y, s, t, lit) { // base of the cake at (x, y)
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.ellipse(ctx, 0, 0, 84, 15, { fill: '#F2F6F8', lw: 4, seed: 800 });
    G.rrect(ctx, -64, -62, 128, 60, 10, { fill: '#F7D9B0', lw: 4.5, seed: 801 });
    G.poly(ctx, [[-66, -64], [66, -64], [66, -40], [44, -26], [24, -42], [0, -24], [-22, -42], [-46, -26], [-66, -40]], { fill: '#F29AB0', lw: 4, seed: 802, step: 12 });
    for (const dx of [-36, 36]) G.ellipse(ctx, dx, -72, 10, 10, { fill: '#D9344E', lw: 3, seed: 803 + dx });
    G.rrect(ctx, -6, -108, 12, 44, 3, { fill: '#6E8FD0', lw: 3, seed: 805 });
    if (lit) { const f = 1 + 0.15 * Math.sin(t * 17); G.ellipse(ctx, 0, -124, 22, 22, { fill: 'rgba(255,220,120,0.35)', lw: 0, seed: 806 }); G.ellipse(ctx, Math.sin(t * 9) * 1.5, -124, 7, 13 * f, { fill: '#FFB13D', lw: 3, seed: 807 }); }
    ctx.restore();
  }
  function table(ctx) {
    for (const x of [90, 196]) G.line(ctx, [[x, 1250], [x, GROUND - 6]], { color: '#5A3E2A', lw: 14, seed: 810 + x });
    G.rrect(ctx, 62, 1226, 164, 28, 8, { fill: '#C98A4B', lw: 5, seed: 812 });
  }

  // the red umbrella, closed: the J handle hooks at A, the tip points to B
  const ULEN = 300;
  function umbrella(ctx, A, B) {
    const a = Math.atan2(B[1] - A[1], B[0] - A[0]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(a);
    G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [120, 0]], { color: '#2A2320', lw: 17, seed: 830, step: 10 });
    G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [120, 0]], { color: '#B5793F', lw: 10, seed: 830, step: 10 });
    G.poly(ctx, [[100, -24], [ULEN - 26, -9], [ULEN, 0], [ULEN - 26, 9], [100, 24], [112, 8], [100, 0], [112, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    G.line(ctx, [[110, -10], [ULEN - 30, -3]], { color: '#A82E4C', lw: 3, seed: 832 }); G.line(ctx, [[110, 10], [ULEN - 30, 3]], { color: '#A82E4C', lw: 3, seed: 833 });
    ctx.restore();
  }

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  function cast(ctx, t) {
    const [ax, ay] = adamAt(t), f = lift(t), given = t >= ev.give, air = t >= ev.lift && t < ev.land;
    table(ctx);
    if (!given) cake(ctx, 144, 1226, 0.95, t, false);

    // ---- Adam ----
    const ad = { x: ax, y: ay, s: SC, pose: 'stand', style: CAST.adam, seed: 200, look: 0.2, lookY: -0.2, eyes: 'happy', brows: 'neutral', mouth: 'grin', blush: 0.4, handR: HOLD, shadow: !air };
    if (t >= ev.adds[0] && t < ev.arrive) { ad.eyes = 'normal'; ad.mouth = 'smile'; ad.look = 0.6; ad.lookY = -0.8; }
    if (t >= ev.heart1 && t < ev.lift) { ad.eyes = 'wide'; ad.mouth = 'smile'; ad.look = 0.8; ad.lookY = 0; ad.blush = 1; }
    if (air) {
      ad.eyes = 'wide'; ad.brows = 'worried'; ad.mouth = 'open'; ad.sweat = true; ad.look = 0.6; ad.lookY = 0.8;
      ad.rot = 0.05 * Math.sin((t - ev.lift) * 2.1); ad.handL = [-125, -300 + 35 * Math.sin(t * 11)];
      if (t < ev.hook) { ad.pose = 'walk'; ad.walk = t * 1.6; }
    }
    if (t >= ev.hook && t < ev.land) { ad.mouth = 'wavy'; ad.rot = 0; ad.handL = undefined; }
    if (t >= ev.land) { ad.handR = undefined; ad.eyes = 'closed'; ad.mouth = 'smile'; ad.sweat = t < ev.give - BEAT; ad.lookY = 0; const a = t - ev.land; ad.sy = 1 - 0.1 * Math.exp(-a * 7) * Math.cos(a * 16); }
    const CK = [ax + 150, GROUND - 236];
    if (given) { ad.eyes = 'happy'; ad.mouth = 'grin'; ad.blush = 1; ad.look = 0.7; ad.sy = 1; ad.handR = [(CK[0] - 20 - ax) / SC, (CK[1] + 12 - GROUND) / SC]; }
    if (air) { const k = 1 - f / (UP * 1.8); G.ellipse(ctx, ax, GROUND + 6, 80 * k, 13 * k, { fill: 'rgba(30,50,30,0.25)', lw: 0, seed: 840 }); }

    // ---- Aisyah ----
    let x = YX;
    const wt0 = ev.arrive - BEAT * 0.5, wt1 = ev.heart1 + BEAT * 0.3;
    if (t < wt1) x = lerp(W + 170, YX, clamp((t - wt0) / (wt1 - wt0)));
    const ya = { x, y: GROUND, s: SC * 0.96, pose: 'stand', style: CAST.aisyah, seed: 300, look: -0.6, eyes: 'normal', brows: 'neutral', mouth: 'smile', blush: 0.5 };
    const YS = SC * 0.96, sh = [x - 46 * YS, GROUND - 298 * YS];
    if (t < wt1) { ya.pose = 'walk'; ya.walk = (W + 170 - x) / 300; ya.facing = -1; }
    if (t >= ev.lift && t < ev.hook) { ya.eyes = 'wide'; ya.mouth = t < T(4) ? 'o' : 'open'; ya.brows = 'up'; ya.lookY = -0.8; if (t < T(4)) { ya.handR = [105, -330]; } }
    if (t >= T(4) && t < ev.hook) { ya.brows = 'neutral'; ya.eyes = 'normal'; }
    if (t >= ev.hook && t < ev.land) { ya.brows = 'neutral'; ya.mouth = 'grin'; ya.lookY = -0.4; ya.rot = 0.05; }
    if (t >= ev.land) { ya.eyes = 'happy'; ya.mouth = 'grin'; }
    if (given) { ya.gesture = 'clap'; ya.blush = 1; }
    // the umbrella: held by her side, swung up in bar 4, hooked on his ankle, then back by her side
    let A = [x - 92, GROUND - 236], B = [x - 92, GROUND - 20]; // resting: handle up, tip near the ground
    const ank = [ax + 34, ay - 46];
    const k = t < ev.hook ? ease.inOutCubic(clamp((t - T(4, 0.6)) / (BEAT * 1.4))) : t < ev.land ? 1 : 1 - ease.inOutCubic(clamp((t - ev.land) / (BEAT * 1.2)));
    const miss = t < ev.hook ? 70 * (1 - ease.inCubic(clamp((t - ev.hook + BEAT * 0.8) / (BEAT * 0.8)))) : 0;
    const dir = Math.atan2(sh[1] - ank[1], sh[0] - ank[0]);
    const A1 = [ank[0] + miss, ank[1] + miss * 0.4];
    const ang0 = Math.PI / 2, ang = lerp(ang0, dir, k);
    A = [lerp(A[0], A1[0], k), lerp(A[1], A1[1], k)]; B = [A[0] + Math.cos(ang) * ULEN, A[1] + Math.sin(ang) * ULEN];
    if (k === 0) B[1] = A[1] + ULEN * 0.78;
    // she grips the shaft at the point nearest her shoulder
    const reach = 158 * YS;
    let g = [A[0] + 4, A[1] + 34];
    if (k > 0) { let best = 1e9; for (let d = 34; d <= ULEN - 16; d += 6) { const p = [A[0] + Math.cos(ang) * d, A[1] + Math.sin(ang) * d], q = Math.abs(Math.hypot(p[0] - sh[0], p[1] - sh[1]) - reach * 0.8); if (q < best) { best = q; g = p; } } }
    const show = t < ev.give;
    if (show) ya.handL = [(g[0] - x) / YS, (g[1] - GROUND) / YS];
    if (t >= T(4, 1) && t < ev.land) ya.handR = undefined;
    Ch.person(ctx, ya);
    balloons(ctx, t);
    Ch.person(ctx, ad);
    if (show) { umbrella(ctx, A, B); G.ellipse(ctx, g[0], g[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 845 }); }
    if (given) cake(ctx, CK[0], CK[1], 1.05 * pop(t, ev.give - 0.12, 0.2), t, true);

    // stamps
    const st = (t0, lines, col, sz, d) => {
      if (t < t0 || t > t0 + d) return;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-(t - t0) * 10); ctx.scale(q, q);
      lines.forEach((x, i) => G.text(ctx, x, 0, i * sz * 1.05, { size: sz, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 }));
      ctx.restore();
    };
    heartAt(ctx, AX + 30, GROUND - 404 * SC - 120, 70, ev.heart1, t);
    heartAt(ctx, AX - 170, GROUND - 404 * SC + 40, 55, ev.heart2, t);
    if (given) { G.confetti(ctx, t, ev.give, { n: 90, seed: 5, x0: 0, x1: W }); for (let i = 0; i < 8; i++) heartAt(ctx, 130 + G.rnd(i, 7) * 760, 760 - G.rnd(i, 8) * 130, 30 + G.rnd(i, 9) * 30, ev.give + i * 0.12, t); }
    st(ev.lift, ['ALAMAK!'], '#F2A65A', 140, 1.3); st(ev.hook, ['DAPAT!'], '#F9D560', 150, 1.3); st(ev.give, ['SELAMAT', 'HARI JADI!'], '#F29AB0', 118, 2.4);
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const adam = b.who === 'adam', [ax, ay] = adamAt(t);
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      const hx = adam ? ax : YX, hy = adam ? ay - 404 * SC : GROUND - 404 * SC * 0.96;
      // Adam talks to the left of/below his balloons' strings; Aisyah above her head
      const inAir = adam && t >= ev.lift && t < ev.land;
      const bx = clamp(inAir ? ax + 330 : adam ? (t < ev.land ? 120 : ax + 60) : YX - 40, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      const by = inAir ? hy - 40 : adam && t < ev.land ? hy - 190 : hy - 205;
      G.bubble(ctx, b.text, bx, by, hx + (inAir ? 80 : adam && t < ev.land ? -40 : 0), hy - (inAir ? 0 : 105), t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1412 }, t));
    if (t < T(1) + 0.3) {
      const a = 1 - clamp((t - T(1)) / 0.3);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 9', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 300;
    G.text(ctx, 'Hampir terbang...', W / 2, y, { size: 66, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'tapi awak', W / 2, y + 120, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'pegang saya.', W / 2, y + 225, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 410, 6 * k);
    G.text(ctx, 'Next: Lari maraton sama-sama?!', W / 2, y + 610, { size: 54, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 10 soon', W / 2, y + 700, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      park(ctx, t);
      cast(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.heart1, 0.25], [ev.lift, 0.6], [ev.hook, 0.6], [ev.give, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 10, the fun run. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, SC = 1.06;
  const YX = 350, AX = 630; // Aisyah, Adam
  const HC = 404 * SC;

  const CAST = {
    adam: { outfit: 'tee', shirt: '#3D7A74', bottoms: 'shorts', shorts: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#E8873A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', sleeves: 'long', bottoms: 'pants', shorts: '#4A4270', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
    atuk: { outfit: 'tee', shirt: '#E8C24E', sleeves: 'long', bottoms: 'pants', shorts: '#4B5A4A', skin: '#B97F58', hairStyle: 'short', hair: '#EFEBE2', facialHair: 'trimmed', glasses: 'round', glassesColor: '#3A3532', headwear: 'topi', headwearColor: '#FFFFFF', shoes: '#FFFFFF' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);

  // ---- the camera follows the runners ----
  const RUN = 430, WALK = 260;
  const SHOT2 = 4000, SHOT3 = 9000; // where Adam runs out of breath; the last stretch, 4 km later
  const FIN = SHOT3 + WALK * (ev.finish - ev.walk) + WALK * 0.35; // camera position once they have stopped at the line
  function cam(t) {
    if (t < ev.start) return 0;
    if (t < ev.puff) return RUN * (t - ev.start);
    if (t < ev.walk) return SHOT2;
    if (t < ev.finish) return SHOT3 + WALK * (t - ev.walk);
    const a = Math.min(0.7, t - ev.finish); return SHOT3 + WALK * (ev.finish - ev.walk) + WALK * (a - a * a / 1.4);
  }
  const sx = (world, t) => world - cam(t) + W / 2;
  const wet = (t) => clamp((t - ev.rain) / 0.15) * (1 - clamp((t - T(7, 1)) / (BEAT * 2))); // how much rain

  function bg(ctx, t) {
    const c = cam(t), r = wet(t);
    const g = ctx.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#8FCDEB'); g.addColorStop(1, '#FBF0D4');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    if (r > 0) { ctx.save(); ctx.globalAlpha = r; const q = ctx.createLinearGradient(0, 0, 0, 1150); q.addColorStop(0, '#6F8199'); q.addColorStop(1, '#C3CBD0'); ctx.fillStyle = q; ctx.fillRect(-200, -200, W + 400, H + 400); ctx.restore(); }
    const rb = clamp((t - T(7, 2)) / (BEAT * 2)); // a rainbow after the rain
    if (rb > 0) { ctx.save(); ctx.globalAlpha = 0.6 * rb; ['#E8586E', '#F29A5A', '#F2C14E', '#6DB56B', '#6E8FD0', '#B58AD8'].forEach((k, i) => { ctx.strokeStyle = k; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(W / 2, 1130, 620 - i * 22, Math.PI, Math.PI * 2); ctx.stroke(); }); ctx.restore(); }
    const loop = (i, n, gap, k) => { const L = n * gap; return (((i * gap - c * k) % L) + L) % L - gap; };
    for (let i = 0; i < 3; i++) { const x = loop(i, 3, 520, 0.05) + 150, y = 270 + (i % 2) * 130, f = r > 0.5 ? '#AEB8C2' : '#FFFFFF'; G.ellipse(ctx, x, y, 100, 34, { fill: f, lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 48, y - 22, 62, 30, { fill: f, lw: 3, seed: 8 + i }); }
    for (let i = 0; i < 4; i++) G.ellipse(ctx, loop(i, 4, 560, 0.2) + 200, 1130, 400, 170, { fill: i % 2 ? '#A7D193' : '#93C483', lw: 4, seed: 12 + i });
    for (let i = 0; i < 4; i++) { const x = loop(i, 4, 430, 0.6) + 120, s = 1 + (i % 2) * 0.15; G.line(ctx, [[x, 1140], [x, 1000 - 40 * s]], { color: '#7A5236', lw: 24, seed: 20 + i }); G.ellipse(ctx, x, 900 - 30 * s, 100 * s, 115 * s, { fill: i % 2 ? '#5DAA60' : '#4F9C5A', lw: 5, seed: 24 + i }); }
    G.rrect(ctx, -20, 1120, W + 40, H, 0, { fill: '#86BC72', lw: 4, seed: 30, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
    for (let i = 0; i < 9; i++) { const x = loop(i, 9, 150, 1), y = 1165 + (i % 3) * 36; G.line(ctx, [[x, y], [x - 8, y - 20]], { color: '#4F8A45', lw: 4, seed: 40 + i }); G.line(ctx, [[x, y], [x + 8, y - 18]], { color: '#4F8A45', lw: 4, seed: 60 + i }); }
    // the road they run on
    G.rrect(ctx, -20, 1290, W + 40, 420, 0, { fill: r > 0.5 ? '#8A8F99' : '#A9A79F', lw: 5, seed: 31, hatch: { color: 'rgba(0,0,0,0.05)', gap: 14 } });
    G.rrect(ctx, -20, 1290, W + 40, 16, 0, { fill: '#F6EBD2', lw: 3, seed: 33 });
    for (let i = 0; i < 7; i++) G.rrect(ctx, loop(i, 7, 230, 1), 1590, 130, 18, 4, { fill: '#F6EBD2', lw: 3, seed: 34 + i });
    if (r > 0) { ctx.save(); ctx.globalAlpha = r; for (const [x, y, w] of [[190, 1480, 90], [820, 1540, 110], [520, 1650, 80]]) { G.ellipse(ctx, x, y, w, 14, { fill: '#A9C8E0', lw: 3, seed: 47 + x }); const a = (t * 1.6 + x) % 1; G.ellipse(ctx, x, y, w * 0.6 * a, 8 * a, { lw: 3, stroke: 'rgba(255,255,255,0.9)', seed: 48 + x }); } ctx.restore(); }
  }
  function arch(ctx, x, text, col) {
    if (x < -500 || x > W + 500) return;
    for (const d of [-345, 345]) { G.rrect(ctx, x + d - 20, 500, 40, 810, 6, { fill: col, lw: 5, seed: 130 + d }); }
    G.rrect(ctx, x - 375, 462, 750, 104, 12, { fill: '#FFFDF6', lw: 6, seed: 133 });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) for (const sd of [-1, 1]) if ((i + j) % 2 === 0) { ctx.fillStyle = '#2A2320'; ctx.fillRect(x + sd * 305 - 63 + i * 21, 472 + j * 21, 21, 21); }
    G.text(ctx, text, x, 545, { size: 80, align: 'center', fam: 'Bungee', weight: 400, color: col });
    // chequered line on the road
    for (let i = 0; i < 3; i++) for (let j = 0; j < 5; j++) { ctx.fillStyle = (i + j) % 2 ? '#2A2320' : '#FFFDF6'; ctx.fillRect(x - 45 + i * 30 - j * 8, 1312 + j * 48, 30, 48); }
  }
  function sign(ctx, x) {
    for (const d of [-60, 60]) G.line(ctx, [[x + d, 1040], [x + d, 1292]], { color: '#8A5A3C', lw: 16, seed: 140 + d });
    G.rrect(ctx, x - 130, 920, 260, 150, 12, { fill: '#3F8F5F', lw: 6, seed: 142 });
    G.text(ctx, '4 KM', x, 996, { size: 64, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    G.text(ctx, 'LAGI', x, 1050, { size: 46, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560' });
  }

  // a race number pinned on the chest, medal after the finish
  function bib(ctx, p, n, t) {
    const s = p.s; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot || 0); ctx.scale(s, s * (p.sy || 1)); ctx.translate(0, p.dy || 0);
    G.rrect(ctx, -36, -232, 72, 50, 4, { fill: '#FFFDF6', lw: 3.5, seed: 150 + n });
    G.text(ctx, String(n), 0, -194, { size: 38, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    if (t >= ev.medal) { const k = pop(t, ev.medal, 0.25); ctx.translate(0, -160); G.line(ctx, [[-30, -120], [0, -6], [30, -120]], { color: '#D9344E', lw: 10, seed: 156 }); ctx.scale(k, k); G.ellipse(ctx, 0, 8, 27, 27, { fill: '#F2C14E', lw: 4.5, seed: 157 }); G.star(ctx, 0, 8, 14, { fill: '#FFF3C4' }); }
    ctx.restore();
  }

  // ---- umbrella ----
  const UR = 305, UTOP = 610, URIM = 780;
  function closed(ctx, A, B) { // J handle at A, tip at B
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    ctx.save(); ctx.translate(A[0], A[1]); ctx.rotate(Math.atan2(B[1] - A[1], B[0] - A[0]));
    for (const [c, w] of [['#2A2320', 17], ['#B5793F', 10]]) G.line(ctx, [[-4, -24], [-24, -14], [-26, 10], [-8, 24], [16, 18], [26, 0], [110, 0]], { color: c, lw: w, seed: 830, step: 10 });
    G.poly(ctx, [[90, -24], [L - 26, -9], [L, 0], [L - 26, 9], [90, 24], [102, 8], [90, 0], [102, -8]], { fill: '#E0476A', lw: 4.5, seed: 831, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.restore();
  }
  function open(ctx, x, hand, k, bob) {
    const rim = URIM + bob, top = UTOP + bob;
    for (const [c, w] of [['#2A2320', 18], ['#B5793F', 11]]) G.line(ctx, [[x, top + 10], [x, hand[1] + 50], [x + 4, hand[1] + 72], [x + 24, hand[1] + 80], [x + 40, hand[1] + 64]], { color: c, lw: w, seed: 840, step: 12 });
    const R = UR * k, pts = [], n = 6;
    for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([x + Math.cos(a) * R, rim + Math.sin(a) * (rim - top)]); }
    for (let i = 0; i < n; i++) for (let j = 1; j <= 5; j++) { const u = (i + j / 5) / n; pts.push([x + R - u * 2 * R, rim - Math.sin(Math.PI * j / 5) * 26]); }
    G.shape(ctx, pts, { fill: '#E0476A', lw: 6, seed: 841, closed: true, hatch: { color: 'rgba(0,0,0,0.08)', gap: 16 } });
    for (const u of [-0.67, -0.33, 0, 0.33, 0.67]) G.line(ctx, [[x, top + 2], [x + u * R * 0.75, lerp(top, rim, 0.38)], [x + u * R, rim - 4]], { color: '#A82E4C', lw: 4, seed: 842 + u * 10 });
    G.line(ctx, [[x, top], [x, top - 26]], { color: '#2A2320', lw: 10, seed: 849 });
  }
  function rain(ctx, t) {
    const r = wet(t); if (r <= 0) return;
    const cover = t >= ev.open, ux = (YX + AX) / 2;
    ctx.save(); ctx.globalAlpha = 0.75 * r; ctx.strokeStyle = '#DDEBF7'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath();
    for (let i = 0; i < 120; i++) { const sp = 1500 + 500 * G.rnd(i, 1, 7), y = ((G.rnd(i, 2, 7) * 2000 + t * sp) % 2000) - 80, x = G.rnd(i, 3, 7) * (W + 200) - 100 - y * 0.06; if (cover && Math.abs(x - ux) < UR && y > UTOP - 30 && y < GROUND + 10) continue; ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 44); }
    ctx.stroke(); ctx.restore();
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- where everyone is ----
  const atukWalkX = (t) => lerp(-160, W + 190, (t - T(3, 3)) / (T(5, 0) - T(3, 3)));
  function adamX(t) {
    if (t < ev.dash) return AX + 30 * clamp((t - ev.start) / (BEAT * 3));
    if (t < ev.puff) return AX + 30 + (W + 260 - AX) * ease.inCubic(clamp((t - ev.dash) / (BEAT * 1.7)));
    return AX;
  }
  function aisyahX(t) {
    if (t < ev.puff) return YX;
    if (t < ev.rain) return -400;
    return lerp(-180, YX, ease.outQuad(clamp((t - T(5, 1)) / (T(6) - 0.12 - T(5, 1)))));
  }

  function people(ctx, t) {
    const c = cam(t);
    // ---- atuk ----
    if (t > T(3, 3) && t < T(5)) {
      const x = atukWalkX(t), ph = (x + 160) / 300;
      const a = { x, y: GROUND - 46, s: 0.98, pose: 'walk', walk: ph, style: CAST.atuk, seed: 500, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.4, handR: [74, -190] };
      Ch.person(ctx, a); bib(ctx, a, 77, 0);
      const near = Math.abs(((t - T(4)) / BEAT) % 1), hx = x + 74 * a.s, hy = a.y - 190 * a.s; // the stick taps on each beat
      const tip = [hx + 34, a.y - 30 * Math.sin(Math.PI * near)];
      G.line(ctx, [[hx - 22, hy - 8], [hx, hy - 16], [hx + 4, hy], tip], { color: '#2A2320', lw: 16, seed: 505 }); G.line(ctx, [[hx - 22, hy - 8], [hx, hy - 16], [hx + 4, hy], tip], { color: '#9A6238', lw: 9, seed: 505 });
      G.ellipse(ctx, hx, hy, 15, 14, { fill: CAST.atuk.skin, lw: 4, seed: 506 });
    }
    if (t >= ev.walk) { // already at the finish, waiting for them
      const x = sx(FIN + 320, t);
      if (x < W + 200) { const a = { x, y: GROUND - 46, s: 0.96, pose: 'stand', style: CAST.atuk, seed: 500, eyes: 'happy', mouth: t >= ev.finish ? 'grin' : 'smile', brows: 'neutral', look: -0.7, gesture: t >= ev.medal ? 'clap' : 'wave' }; Ch.person(ctx, a); }
    }

    // ---- Aisyah ----
    const x = aisyahX(t), ya = { x, y: GROUND, s: SC * 0.96, pose: 'stand', style: CAST.aisyah, seed: 300, look: 0.6, eyes: 'happy', brows: 'neutral', mouth: 'smile', blush: 0.5 };
    const YS = ya.s;
    const jogging = t >= ev.start && t < ev.puff, coming = t >= ev.rain && t < T(6) - 0.12, walking = t >= ev.walk && t < ev.finish + 0.5;
    if (jogging) { ya.pose = 'walk'; ya.walk = c / 300; }
    if (coming) { ya.pose = 'walk'; ya.walk = (x + 180) / 220; }
    if (walking) { ya.pose = 'walk'; ya.walk = (c - SHOT3) / 230; }
    if (t >= T(2, 0.5) && t < ev.puff) { ya.eyes = 'normal'; ya.mouth = 'open'; ya.look = 0.9; ya.handL = [-62, -330]; ya.handR = [64, -325]; } // calling after him
    const UX = (YX + AX) / 2, bob = walking ? 6 * Math.sin((c - SHOT3) / 115 * Math.PI) : 0;
    const under = t >= ev.open && t < ev.finish + BEAT * 0.6;
    const uh = [UX - 6, GROUND - 250 * SC + bob];
    if (under) { ya.handR = [(uh[0] - 4 - x) / YS, (uh[1] - GROUND) / YS]; ya.blush = 0.9; }
    if (t >= ev.rain && t < ev.open) ya.handR = [70, -335];
    if (t >= T(6, 2.6) && t < T(7)) ya.look = 0.8;
    if (t >= ev.finish) { ya.mouth = 'grin'; ya.blush = 1; }
    const after = t >= ev.finish + BEAT * 0.6;
    if (after) { ya.handL = [-92, -215]; ya.handR = [100, -395 + 10 * Math.sin(t * 14)]; }
    if (x > -250) { Ch.person(ctx, ya); bib(ctx, ya, 10, t); }

    // ---- Adam ----
    const ax = adamX(t), ad = { x: ax, y: GROUND, s: SC, pose: 'stand', style: CAST.adam, seed: 200, look: 0, eyes: 'happy', brows: 'neutral', mouth: 'grin', blush: 0.4 };
    if (t < ev.start) { ad.handL = [-80, -190]; ad.handR = [80, -190]; ad.sy = 1 + 0.03 * Math.sin(t / BEAT * Math.PI * 2); ad.eyes = 'normal'; ad.mouth = 'smirk'; }
    if (jogging) { ad.pose = 'walk'; ad.walk = (c + (ax - AX) * 1.5) / 300; if (t >= ev.dash) { ad.rot = 0.16; ad.look = 0.6; } }
    if (t >= ev.puff && t < ev.open) { // hands on his knees, puffing on the beat
      const b = Math.sin((t - ev.puff) / BEAT * Math.PI * 2);
      ad.legBend = 0.5; ad.sy = 0.93 + 0.022 * b; ad.handL = [-44, -128]; ad.handR = [44, -128]; ad.headY = 22; ad.headRot = 0.06;
      ad.eyes = 'closed'; ad.brows = 'worried'; ad.mouth = 'open'; ad.sweat = true; ad.blush = 1;
      if (t >= ev.atuk) { ad.eyes = 'wide'; ad.mouth = 'o'; ad.look = clamp((atukWalkX(t) - AX) / 260, -1, 1); ad.headRot = 0.05 * ad.look; }
      if (t >= ev.rain) { ad.eyes = 'closed'; ad.mouth = 'wavy'; ad.look = 0; }
    }
    if (t >= ev.open) { ad.look = -0.7; ad.eyes = t < T(6, 1) ? 'wide' : 'happy'; ad.mouth = t < T(6, 1) ? 'o' : 'smile'; ad.blush = 1; }
    if (walking) { ad.pose = 'walk'; ad.walk = (c - SHOT3) / 230 + 0.5; }
    if (after) { ad.gesture = 'cheer'; ad.mouth = 'grin'; ad.look = -0.3; }
    if (ax < W + 200) { Ch.person(ctx, ad); if (!(t >= ev.puff && t < ev.open)) bib(ctx, ad, 9, t); else bib(ctx, { ...ad, dy: 8 }, 9, t); }
    if (t >= ev.dash && t < ev.puff) for (let i = 0; i < 6; i++) { const a = t - ev.dash - i * 0.09; if (a < 0 || a > 0.8) continue; const px = adamX(ev.dash + i * 0.09) - 60 - a * RUN; ctx.save(); ctx.globalAlpha = 1 - a / 0.8; G.ellipse(ctx, px, GROUND - 14 - a * 40, 30 + a * 46, 24 + a * 34, { fill: '#F3E8D2', lw: 4, seed: 160 + i }); ctx.restore(); } // dust
    if (t >= ev.puff && t < ev.rain) for (let i = 0; i < 2; i++) { const a = (((t - ev.puff) / BEAT + i * 0.5) % 1); ctx.save(); ctx.globalAlpha = 0.9 * (1 - a); G.ellipse(ctx, ax + 66 + a * 60, GROUND - HC + 70 - a * 24, 12 + a * 18, 10 + a * 14, { fill: '#FFFFFF', lw: 3, seed: 170 + i }); ctx.restore(); }

    // ---- the red umbrella ----
    if (t >= ev.rain && t < ev.open && x > -250) { const h = [x + 70 * YS, GROUND - 335 * YS]; closed(ctx, [h[0], h[1] + 40], [h[0] + 30, h[1] - 250]); G.ellipse(ctx, h[0] + 2, h[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 180 }); }
    if (under) { open(ctx, UX, uh, 1 + 0.1 * Math.exp(-(t - ev.open) * 9) * Math.cos((t - ev.open) * 24), bob); G.ellipse(ctx, uh[0] + 4, uh[1], 16, 15, { fill: CAST.aisyah.skin, lw: 4, seed: 181 }); }
    if (after) { const h = [x - 92 * YS, GROUND - 215 * YS]; closed(ctx, [h[0], h[1] - 14], [h[0] - 6, GROUND - 8]); G.ellipse(ctx, h[0], h[1], 15, 14, { fill: CAST.aisyah.skin, lw: 4, seed: 182 }); }
  }

  function words(ctx, t) {
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > s.d) continue;
      ctx.save(); ctx.translate(W / 2 - 40, SAFE.y + 150); ctx.rotate(-0.05); const q = 1 + 0.15 * Math.exp(-a * 10); ctx.scale(q, q);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.color, stroke: '#2A2320', strokeW: 14 }); ctx.restore();
    }
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70, under = t >= ev.open && t < ev.finish;
      let hx = b.who === 'adam' ? adamX(Math.min(t, ev.dash)) : b.who === 'aisyah' ? YX : t < ev.rain ? clamp(atukWalkX(t), 120, 880) : sx(FIN + 320, t);
      if (t >= ev.puff && b.who === 'adam') hx = AX;
      let bx = hx, by = GROUND - HC - 225, ty = GROUND - HC - 115;
      if (b.who === 'atuk') { by = t < ev.rain ? 700 : 690; bx = t < ev.rain ? 470 : 640; ty = GROUND - HC - 120; }
      if (under) { by = b.t0 >= ev.walk ? 390 : 500; ty = 628; bx = b.who === 'adam' ? 680 : 300; hx = b.who === 'adam' ? 600 : 380; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, hx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1425 }, t));
    if (t < ev.start) {
      const a = 1 - clamp((t - ev.start + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 10', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 300, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Paling lambat...', 0, 66); B('tapi sampai', 120, 88); B('sama-sama.', 225, 88);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 410, 6 * k);
    G.text(ctx, 'Next: Adam ada soalan PENTING?!', W / 2, y + 610, { size: 54, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 11 soon', W / 2, y + 700, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      bg(ctx, t);
      arch(ctx, sx(0, t) - 45, 'MULA', '#3F8F5F');
      if (t >= ev.puff) { const x = sx(SHOT2 - 330, t); if (x > -300) sign(ctx, x); arch(ctx, sx(FIN, t) - 45, 'TAMAT', '#D94A6A'); }
      people(ctx, t);
      rain(ctx, t);
      heartAt(ctx, 540, 560, 66, ev.open + 0.05, t); 
      if (t >= ev.finish) { G.confetti(ctx, t, ev.finish, { n: 90, seed: 5, x0: 0, x1: W }); for (let i = 0; i < 7; i++) heartAt(ctx, 190 + G.rnd(i, 7) * 560, 820 - G.rnd(i, 8) * 110, 30 + G.rnd(i, 9) * 26, ev.finish + i * 0.12, t); }
      let flash = 0;
      for (const [e, k] of [[ev.start, 0.4], [ev.puff, 0.6], [ev.atuk, 0.2], [ev.rain, 0.85], [ev.open, 0.6], [ev.finish, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.85, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

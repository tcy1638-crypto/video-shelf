// THE FILM: Payung Boy Part 12, majlis merisik. One living room, one kek lapis, one pair of numb legs. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, FLOOR = 1180, HIP = 1330, SC = 0.9;
  const MA = 140, AX = 310, PX = 730, MI = 875; // Mak Adam, Adam, Ayah, Mak Aisyah
  const DOOR = [450, 630, 700]; // opening x0, x1, top
  const TB = [380, 660, 1235]; // low table x0, x1, top
  const ALOFT = [520, 1185]; // where the tray ends up, held level above him

  const CAST = {
    adam: { outfit: 'kameez', shirt: '#3D7A9C', sleeves: 'long', bottoms: 'pants', shorts: '#3D7A9C', skin: '#C98A62', hairStyle: 'short', headwear: 'topi', headwearColor: '#2A2320', shoes: '#5A3A2A' },
    makadam: { outfit: 'kameez', shirt: '#B5793F', sleeves: 'long', bottoms: 'shalwar', shorts: '#B5793F', hairStyle: 'hijab', hijab: '#E8C35A', skin: '#C98A62', build: 'heavy', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', sleeves: 'long', bottoms: 'pants', shorts: '#4A4270', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
    ayah: { outfit: 'kameez', shirt: '#3F5A8A', sleeves: 'long', bottoms: 'shalwar', shorts: '#4A3F3A', skin: '#B97A55', hairStyle: 'short', hair: '#8A8A8A', headwear: 'topi', headwearColor: '#F6F3EA', facialHair: 'mustache', build: 'heavy', shoes: '#B97A55' },
    makaisyah: { outfit: 'kameez', shirt: '#3D8A6A', sleeves: 'long', bottoms: 'shalwar', shorts: '#3D8A6A', hairStyle: 'hijab', hijab: '#9CCBB8', skin: '#D59B72', glasses: 'square', build: 'regular', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const rot = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
  const laughing = (t) => t >= ev.laugh && t < ev.restu;
  const shake = (t) => (laughing(t) ? 4 * Math.sin(t * 34) : 0);

  function room(ctx, t) {
    ctx.fillStyle = '#F3E2C4'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [0, 0, W, FLOOR], { color: 'rgba(160,110,60,0.05)', gap: 22 });
    // window with curtains
    G.rrect(ctx, 60, 560, 250, 300, 8, { fill: '#BFE0F0', lw: 6, seed: 10 });
    G.line(ctx, [[185, 560], [185, 860]], { lw: 5, seed: 11 }); G.line(ctx, [[60, 710], [310, 710]], { lw: 5, seed: 12 });
    for (const [x, d] of [[50, 1], [320, -1]]) G.poly(ctx, [[x, 540], [x + d * 70, 540], [x + d * 40, 880], [x, 880]], { fill: '#E8A0A8', lw: 4.5, seed: 13 + d });
    G.rrect(ctx, 30, 530, 310, 18, 6, { fill: '#B5793F', lw: 4, seed: 15 });
    // framed flower picture
    G.rrect(ctx, 770, 600, 160, 170, 6, { fill: '#FFFDF6', lw: 7, seed: 20 });
    G.poly(ctx, [[825, 750], [875, 750], [865, 700], [835, 700]], { fill: '#6F98C2', lw: 4, seed: 21 });
    for (let i = 0; i < 3; i++) G.ellipse(ctx, 830 + i * 20, 675 - (i % 2) * 18, 16, 16, { fill: ['#E8584A', '#F2C14E', '#F29AB0'][i], lw: 3.5, seed: 22 + i });
    // the doorway to the kitchen, with a short scalloped langsir
    G.rrect(ctx, DOOR[0] - 16, DOOR[2] - 16, DOOR[1] - DOOR[0] + 32, FLOOR - DOOR[2] + 16, 4, { fill: '#B5793F', lw: 5, seed: 30 });
    ctx.fillStyle = '#8A6A4A'; ctx.fillRect(DOOR[0], DOOR[2], DOOR[1] - DOOR[0], FLOOR - DOOR[2]);
    // floor + carpet
    G.rrect(ctx, -20, FLOOR, W + 40, H, 0, { fill: '#C9A27A', lw: 4, seed: 40 });
    G.rrect(ctx, 20, 1215, W - 40, 300, 18, { fill: '#B8434A', lw: 5, seed: 41 });
    G.rrect(ctx, 44, 1235, W - 88, 260, 14, { fill: 'rgba(0,0,0,0)', lw: 0, seed: 42 });
    ctx.save(); ctx.strokeStyle = '#F2C14E'; ctx.lineWidth = 6; ctx.setLineDash([18, 12]); ctx.strokeRect(46, 1238, W - 92, 254); ctx.restore();
  }
  function langsir(ctx) {
    const pts = [[DOOR[0] - 6, DOOR[2]], [DOOR[1] + 6, DOOR[2]]];
    for (let i = 6; i >= 0; i--) { const x = DOOR[0] - 6 + i * ((DOOR[1] - DOOR[0] + 12) / 6); pts.push([x, DOOR[2] + 70]); if (i) pts.push([x - 15, DOOR[2] + 52]); }
    G.poly(ctx, pts, { fill: '#F29AB0', lw: 4, seed: 35 });
  }
  function table(ctx, t) {
    for (const x of [TB[0] + 24, TB[1] - 24]) G.line(ctx, [[x, TB[2] + 20], [x, 1300]], { color: '#6B4A2E', lw: 16, seed: 50 + x });
    G.rrect(ctx, TB[0], TB[2], TB[1] - TB[0], 28, 8, { fill: '#8A5A36', lw: 5, seed: 52 });
    // teacups
    for (const x of [TB[0] + 40, TB[1] - 40]) { G.rrect(ctx, x - 16, TB[2] - 30, 32, 30, 6, { fill: '#FFFDF6', lw: 3.5, seed: 55 + x }); G.ellipse(ctx, x, TB[2] - 30, 16, 5, { fill: '#C98B4A', lw: 2.5, seed: 57 + x }); }
  }
  function kek(ctx, x, y) { // a gold dulang with a striped kek lapis, drawn level; (x, y) = bottom centre of the tray
    G.ellipse(ctx, x, y - 6, 84, 14, { fill: '#E8C35A', lw: 4.5, seed: 60 });
    G.rrect(ctx, x - 50, y - 64, 100, 54, 4, { fill: '#F2C14E', lw: 4, seed: 61 });
    const cols = ['#C43A2A', '#F9E2A0', '#3D8A5A', '#F9E2A0', '#8A4A2A'];
    for (let i = 0; i < 5; i++) G.rrect(ctx, x - 48, y - 60 + i * 10, 96, 8, 0, { fill: cols[i], lw: 0, seed: 62 + i });
    G.rrect(ctx, x - 50, y - 64, 100, 54, 4, { fill: 'rgba(0,0,0,0)', lw: 4, seed: 61 });
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // ---- Aisyah peeks from the doorway; at RESTU she steps into it ----
  function aisyah(ctx, t) {
    const out = t >= ev.restu, s = 0.86;
    const x = out ? lerp(650, 540, ease.outBack(clamp((t - ev.restu) / 0.25), 2)) : 660 + 8 * Math.sin(t * 2);
    const p = { x, y: FLOOR + 10, s, pose: 'stand', style: CAST.aisyah, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.8, blush: 0.5 };
    if (t >= ev.kebas) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (t >= ev.fall + BEAT) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (out) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.blush = 1; p.look = -0.3; p.gesture = 'wave'; }
    ctx.save(); ctx.beginPath(); ctx.rect(DOOR[0], DOOR[2] - 40, DOOR[1] - DOOR[0], FLOOR - DOOR[2] + 60); ctx.clip(); Ch.person(ctx, p); ctx.restore();
  }

  function seated(ctx, t, key, x, opts) {
    const p = { x, y: HIP + shake(t), s: SC, pose: 'floor', style: CAST[key], seed: opts.seed, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: opts.look, ...opts.face };
    if (t >= ev.kebas && t < ev.laugh) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.crossArms = false; p.look = key === 'makadam' ? 0.7 : -0.7; }
    if (laughing(t)) { p.eyes = 'closed'; p.mouth = 'open'; p.brows = 'neutral'; p.crossArms = false; }
    if (t >= ev.restu) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.crossArms = false; p.gesture = opts.restu; p.look = opts.look; }
    Ch.person(ctx, p);
  }

  // ---- Adam ----
  function angle(t) {
    if (t < ev.kebas) return 0;
    if (t < ev.tip) return 0.1 * Math.sin((t - ev.kebas) * 16) * clamp((t - ev.kebas) / BEAT);
    if (t < ev.fall) return 1.38 * ease.inQuad((t - ev.tip) / (ev.fall - ev.tip));
    return 1.38 + 0.05 * Math.exp(-(t - ev.fall) * 9) * Math.cos((t - ev.fall) * 26);
  }
  const chest = (a) => { const r = rot([0, -232 * SC], a); return [AX + r[0], GROUND + r[1]]; };
  function trayPos(t) {
    if (t < ev.stand) return [AX + 120, 1335];
    if (t < ev.tip) return chest(angle(t));
    if (t < ev.fall) { const u = ease.inOutQuad((t - ev.tip) / (ev.fall - ev.tip)), c = chest(angle(ev.tip)); return [lerp(c[0], ALOFT[0], u), lerp(c[1], ALOFT[1], u)]; }
    if (t < ev.restu) return ALOFT;
    return [520, TB[2]];
  }
  function adam(ctx, t) {
    const tr = trayPos(t);
    if (t < ev.stand || t >= ev.restu) { // sitting on the carpet
      const p = { x: AX, y: HIP, s: SC, pose: 'floor', style: CAST.adam, seed: 200, eyes: 'normal', mouth: 'wavy', brows: 'worried', look: 0.6, sweat: true, blush: 0.6 };
      if (t >= ev.stern) { p.eyes = 'wide'; p.mouth = 'flat'; }
      if (t >= T(3)) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; }
      if (t >= ev.restu) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; p.blush = 1; p.look = 0.8; p.lookY = -0.4; }
      Ch.person(ctx, p);
      if (t >= ev.restu) heartAt(ctx, AX + 70, HIP - 254 * SC - 60, 34, ev.restu + 0.2, t);
      else if (t >= ev.stern && t < ev.stand) heartAt(ctx, AX + 60, HIP - 254 * SC + 90, 28, S.heartbeats.filter((h) => t >= h).pop(), t);
      return;
    }
    const a = angle(t), inv = (w) => { const r = rot([w[0] - AX, w[1] - GROUND], -a); return [r[0] / SC, r[1] / SC]; };
    const p = { x: 0, y: 0, s: SC, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6, blush: 0.4 };
    p.sy = t < ev.stand + 0.3 ? 1 - 0.1 * Math.exp(-(t - ev.stand) * 10) * Math.cos((t - ev.stand) * 26) : 1;
    if (t < ev.tip) { p.handL = inv([tr[0] - 46, tr[1] + 4]); p.handR = inv([tr[0] + 46, tr[1] + 4]); }
    else { p.handL = inv([tr[0] - 6, tr[1] + 12]); p.handR = [96 + 20 * Math.sin(t * 24), -230]; }
    if (t >= ev.kebas) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.sweat = true; p.look = 0; }
    if (t >= ev.tip) { p.mouth = 'o'; p.brows = 'up'; }
    if (t >= ev.fall) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; }
    if (t >= ev.fall + BEAT * 1.2) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; p.blush = 0.8; }
    if (laughing(t)) { p.eyes = 'closed'; p.mouth = 'open'; }
    ctx.save(); ctx.translate(AX, GROUND); ctx.rotate(a); Ch.person(ctx, p);
    if (t >= ev.kebas && t < ev.fall + BEAT) for (const d of [-1, 1]) for (let i = 0; i < 3; i++) { // pins and needles in his legs
      const y = -40 - i * 45, x = d * 46, j = 6 * Math.sin(t * 50 + i * 2 + d);
      G.line(ctx, [[x, y], [x + d * 14, y - 8 + j], [x + d * 4, y - 16], [x + d * 18, y - 24 + j]], { color: '#E8584A', lw: 4, seed: 240 + i + d * 5 });
    }
    ctx.restore();
    // the tray, always level
    kek(ctx, tr[0], tr[1]);
    const hl = [tr[0] - (t < ev.tip ? 46 : 6), tr[1] + (t < ev.tip ? 4 : 12)];
    G.ellipse(ctx, hl[0], hl[1], 14, 13, { fill: CAST.adam.skin, lw: 3.5, seed: 250 });
    if (t < ev.tip) G.ellipse(ctx, tr[0] + 46, tr[1] + 4, 14, 13, { fill: CAST.adam.skin, lw: 3.5, seed: 251 });
    if (t >= ev.fall && t < ev.laugh) { // stars round his head
      const h = rot([0, -404 * SC], a), hc = [AX + h[0], GROUND + h[1]];
      for (let i = 0; i < 4; i++) { const b = t * 5 + i * 1.57; G.star(ctx, hc[0] + Math.cos(b) * 70, hc[1] - 60 + Math.sin(b) * 20, 12, { fill: '#F9D560' }); }
    }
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
      const head = HIP - 254 * SC;
      if (b.who === 'makadam') { bx = MA + 220; by = 940; tx = MA + 20; ty = head - 70; }
      else if (b.who === 'ayah') { bx = PX - 60; by = 940; tx = PX; ty = head - 75; }
      else if (b.who === 'aisyah') { bx = 540; by = 590; tx = 545; ty = FLOOR + 10 - 404 * 0.86 - 70; }
      else { // adam: standing, falling or lying
        if (b.t0 < ev.kebas) { bx = AX + 120; by = 900; tx = AX + 10; ty = GROUND - 404 * SC - 70; }
        else if (b.t0 < ev.fall) { bx = AX + 160; by = 880; tx = AX + 20; ty = GROUND - 404 * SC - 60; }
        else { bx = 450; by = 990; tx = 640; ty = 1300; }
      }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1420 }, t));
    if (t < ev.ask) {
      const a = 1 - clamp((t - ev.ask + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 12', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Kaki kebas...', 0, 76); B('tapi hati', 130, 76); B('dah tetap.', 240, 90);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Majlis tunang?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 13 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.fall && t < ev.fall + 0.5 ? 12 * Math.exp(-(t - ev.fall) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(0, sh);
      room(ctx, t);
      aisyah(ctx, t);
      langsir(ctx);
      seated(ctx, t, 'makadam', MA, { seed: 400, look: 0.7, face: { eyes: 'happy', mouth: 'smile' }, restu: 'clap' });
      seated(ctx, t, 'ayah', PX, { seed: 500, look: -0.7, face: t < ev.laugh ? { mouth: 'flat', crossArms: true } : {}, restu: 'thumbsUp' });
      seated(ctx, t, 'makaisyah', MI, { seed: 600, look: -0.7, face: { eyes: 'happy' }, restu: 'clap' });
      table(ctx, t);
      if (t >= ev.restu) kek(ctx, 520, TB[2]);
      adam(ctx, t);
      if (t < ev.stand) kek(ctx, AX + 120, 1335);
      ctx.restore();
      if (t >= ev.restu) { G.confetti(ctx, t, ev.restu, { n: 90, seed: 5, x0: 0, x1: W }); for (let i = 0; i < 7; i++) heartAt(ctx, 160 + G.rnd(i, 7) * 640, 900 - G.rnd(i, 8) * 140, 30 + G.rnd(i, 9) * 26, ev.restu + i * 0.12, t); }
      let flash = 0;
      for (const [e, k] of [[ev.kebas, 0.6], [ev.fall, 0.7], [ev.laugh, 0.6], [ev.restu, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.85, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

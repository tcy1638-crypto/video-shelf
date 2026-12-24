// THE FILM: Istana Pasir! One beach, three castles, one wall, one crab. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, HORIZON = 900, SHORE = 1110;
  const DX = 300, DS = 0.9; // Danish
  const CX = 590; // the castle
  const WX = 820; // the sand wall
  const Z = 1.2; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];
  const SAND = '#EBCB8B', SAND_D = '#D8B270', SEA = '#4F9BD6';

  const CAST = {
    danish: { outfit: 'tee', shirt: '#F2C14E', sleeves: 'short', bottoms: 'shorts', shorts: '#3D6FB5', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', build: 'slim', shoes: '#C08460' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.selamat;
  const pop = (t, t0, d = 0.25) => ease.outBack(clamp((t - t0) / d), 2.5);
  const roundAt = (t) => { let r = null; for (const x of S.rounds) if (t >= x.t0) r = x; return r; };
  const soaked = (t) => t >= ev.w2 + 0.1;

  // ---------- the set ----------
  function sky(ctx, t) {
    ctx.fillStyle = '#BFE3F2'; ctx.fillRect(-200, -200, W + 400, HORIZON + 200);
    G.ellipse(ctx, 870, 640, 60, 60, { fill: '#F9D560', lw: 5, seed: 5 });
    for (let i = 0; i < 2; i++) { const cx = 230 + i * 360, cy = 480 + i * 50; for (const [dx, dy, r] of [[-40, 8, 24], [0, -6, 32], [40, 8, 22]]) G.ellipse(ctx, cx + dx + Math.sin(t * 0.3 + i) * 10, cy + dy, r * 1.3, r, { fill: '#FFFFFF', lw: 0, seed: 20 + i + dx }); }
    // the sea
    G.rrect(ctx, -40, HORIZON, W + 80, SHORE - HORIZON + 40, 0, { fill: SEA, lw: 4, seed: 30, hatch: { color: 'rgba(255,255,255,0.12)', gap: 20 } });
    for (let i = 0; i < 6; i++) { const x = ((i * 190 + t * 40) % 1200) - 60, y = HORIZON + 50 + (i % 3) * 50; G.line(ctx, [[x, y], [x + 30, y - 10], [x + 60, y]], { color: 'rgba(255,255,255,0.7)', lw: 4, seed: 31 + i }); }
    // sand
    G.rrect(ctx, -40, SHORE, W + 80, H - SHORE + 40, 0, { fill: SAND, lw: 4, seed: 40, hatch: { color: 'rgba(150,100,40,0.08)', gap: 16 } });
    G.poly(ctx, [[900, SHORE], [W + 40, SHORE], [W + 40, H], [1010, H]], { fill: SAND_D, lw: 0, seed: 41 }); // wet sand
    const lap = 20 * Math.sin(t * 2.2);
    G.poly(ctx, [[960 + lap, SHORE], [W + 40, SHORE], [W + 40, GROUND + 60], [1040 + lap, GROUND + 60], [1000 + lap, 1250]], { fill: '#7EC0EA', lw: 4, seed: 42 });
    // a palm tree, a bucket, shells
    G.line(ctx, [[40, GROUND - 60], [70, 900], [110, 660]], { color: '#8A5A36', lw: 26, seed: 50 });
    for (let i = 0; i < 5; i++) { const a = -2.9 + i * 0.55; G.line(ctx, [[110, 660], [110 + Math.cos(a) * 90, 660 + Math.sin(a) * 50 - 20], [110 + Math.cos(a) * 170, 660 + Math.sin(a) * 30 + 40]], { color: '#5E9E5A', lw: 18, seed: 51 + i }); }
    G.poly(ctx, [[150, GROUND + 10], [140, GROUND - 70], [220, GROUND - 70], [210, GROUND + 10]], { fill: '#E8584A', lw: 4, seed: 60 });
    G.line(ctx, [[142, GROUND - 70], [180, GROUND - 120], [218, GROUND - 70]], { lw: 4, seed: 61 });
    for (const [x, y, c] of [[460, 1450, '#F2B6C6'], [880, 1480, '#FFFDF6'], [120, 1500, '#F2B6C6']]) G.ellipse(ctx, x, y, 16, 11, { fill: c, lw: 3, seed: 62 + x });
  }

  // ---------- castles ----------
  function tower(ctx, x, w, h, seed, k = 1) {
    if (k <= 0) return;
    const y = GROUND - h * k;
    G.poly(ctx, [[x - w / 2, GROUND], [x - w / 2 + 8, y], [x + w / 2 - 8, y], [x + w / 2, GROUND]], { fill: SAND, lw: 4.5, seed, hatch: { color: 'rgba(120,80,30,0.12)', gap: 10 } });
    const n = 3, cw = (w - 16) / (n * 2 - 1);
    for (let i = 0; i < n; i++) G.rrect(ctx, x - w / 2 + 8 + i * cw * 2, y - 22, cw, 24, 3, { fill: SAND, lw: 4, seed: seed + 1 + i });
    if (h * k > 120) G.rrect(ctx, x - 12, y + 40, 24, 34, 12, { fill: '#8A6A40', lw: 3, seed: seed + 5 });
  }
  function flag(ctx, x, y, seed, t) {
    G.line(ctx, [[x, y], [x, y - 90]], { lw: 5, seed });
    const f = 6 * Math.sin(t * 9);
    G.poly(ctx, [[x, y - 90], [x + 60, y - 76 + f], [x, y - 58]], { fill: '#E8584A', lw: 3.5, seed: seed + 1 });
  }
  // build fraction g 0..1 grows the parts in order
  function castle(ctx, lvl, g, t) {
    const part = (a, b) => ease.outBack(clamp((g - a) / (b - a)), 2);
    if (lvl === 1) { tower(ctx, CX, 130, 140, 100, part(0, 0.6)); if (g > 0.7) flag(ctx, CX, GROUND - 162, 105, t); return; }
    if (lvl === 2) {
      tower(ctx, CX - 110, 110, 210, 110, part(0, 0.35)); tower(ctx, CX + 110, 110, 210, 115, part(0.2, 0.55));
      tower(ctx, CX, 200, 120, 120, part(0.4, 0.75)); if (g > 0.8) flag(ctx, CX - 110, GROUND - 232, 125, t); return;
    }
    tower(ctx, CX - 165, 110, 260, 130, part(0, 0.3)); tower(ctx, CX + 165, 110, 260, 135, part(0.15, 0.45));
    tower(ctx, CX, 330, 150, 140, part(0.3, 0.6)); tower(ctx, CX, 130, 350, 145, part(0.45, 0.8));
    if (g > 0.85) flag(ctx, CX, GROUND - 372, 150, t);
    for (const sx of [-80, 80]) if (g > 0.7) G.ellipse(ctx, CX + sx, GROUND - 70, 14, 10, { fill: '#F2B6C6', lw: 3, seed: 155 + sx });
  }
  function mound(ctx, w, h, seed) { G.ellipse(ctx, CX, GROUND, w / 2, h, { fill: SAND, lw: 4.5, seed, hatch: { color: 'rgba(120,80,30,0.12)', gap: 10 } }); }
  // squash a castle down into a mound (m 0..1)
  function melted(ctx, lvl, m, t) {
    ctx.save(); ctx.translate(CX, GROUND); ctx.scale(1 + 0.35 * m, 1 - 0.85 * m); ctx.translate(-CX, -GROUND);
    castle(ctx, lvl, 1, t); ctx.restore();
  }
  function sandWall(ctx, t) {
    if (t < ev.tembok) return;
    const k = t < ev.tembok + 0.05 ? 0.4 : 1, h = 220 * k;
    G.rrect(ctx, WX - 45, GROUND - h, 90, h + 10, 10, { fill: SAND_D, lw: 5, seed: 170, hatch: { color: 'rgba(120,80,30,0.16)', gap: 9 } });
    for (let i = 0; i < 3; i++) G.line(ctx, [[WX - 30, GROUND - h + 40 + i * 55], [WX + 30, GROUND - h + 50 + i * 55]], { color: 'rgba(120,80,30,0.4)', lw: 3, seed: 171 + i });
  }
  function castles(ctx, t) {
    const r = roundAt(t);
    if (!r) { // intro: a little practice mound
      mound(ctx, 160, 40, 90); return;
    }
    if (r.lvl < 3) {
      if (t < r.hit) castle(ctx, r.lvl, clamp((t - r.t0) / (r.hit - r.t0 - 0.12)), t);
      else melted(ctx, r.lvl, clamp((t - r.hit - 0.04) / 0.25), t);
      return;
    }
    if (t < ev.penyek) castle(ctx, 3, clamp((t - r.t0) / (r.hit - r.t0 - 0.1)), t);
    else { // flattened under Danish, the flag fallen over
      mound(ctx, 520, 46, 160);
      G.line(ctx, [[CX + 150, GROUND - 20], [CX + 250, GROUND - 8]], { lw: 5, seed: 161 });
      G.poly(ctx, [[CX + 250, GROUND - 8], [CX + 236, GROUND - 60], [CX + 220, GROUND - 10]], { fill: '#E8584A', lw: 3.5, seed: 162 });
    }
  }

  // ---------- the waves ----------
  function wave(ctx, front, h, seed, curl = 1) {
    if (h <= 2) return;
    const top = GROUND - h, base = GROUND + 50;
    const pts = [[W + 80, base], [W + 80, top + h * 0.4], [front + h * 0.4, top + h * 0.06], [front + h * 0.05, top], [front - h * 0.25 * curl, top + h * 0.12], [front - h * 0.22 * curl, top + h * 0.24], [front - h * 0.06, top + h * 0.2], [front + h * 0.02, top + h * 0.45], [front + Math.min(0, 0.1 * h - 60), base]];
    G.shape(ctx, pts, { fill: SEA, lw: 5, seed, closed: true, hatch: { color: 'rgba(255,255,255,0.12)', gap: 18 } });
    G.ellipse(ctx, front + h * 0.06, top + h * 0.3, h * 0.07, h * 0.1, { fill: '#2F6FA8', lw: 3, seed: seed + 8 });
    for (let i = 0; i < 6; i++) G.ellipse(ctx, front - h * 0.22 * curl + i * h * 0.12, top + h * 0.1 - (i > 1 ? h * 0.05 : 0) + (i % 2) * 8, 12 + h * 0.04, 8 + h * 0.025, { fill: '#FFFFFF', lw: 3, seed: seed + 1 + i });
    G.line(ctx, [[front + h * 0.25, top + h * 0.45], [front + h * 0.5, top + h * 0.4]], { color: 'rgba(255,255,255,0.6)', lw: 5, seed: seed + 9 });
  }
  // a round's wave: rushes in to the castle on the hit, washes on a little, then slides back out
  function roundWave(ctx, t) {
    const r = roundAt(t); if (!r || !r.wave) return;
    const a = t - (r.hit - 0.45); if (a < 0 || t > r.hit + BEAT * 3) return;
    const reach = r.lvl === 1 ? CX - 40 : DX - 60;
    let front, h;
    if (t < r.hit) { const u = ease.inQuad(clamp(a / 0.45)); front = lerp(W + 60, CX + 70, u); h = r.wave * (0.5 + 0.5 * u); }
    else { const u = clamp((t - r.hit) / (BEAT * 0.8)); const v = clamp((t - r.hit - BEAT * 0.8) / (BEAT * 2)); front = lerp(lerp(CX + 70, reach, ease.outCubic(u)), W + 80, ease.inOutQuad(v)); h = r.wave * (1 - 0.75 * ease.outCubic(u)) * (1 - v); }
    wave(ctx, front, h, 300 + r.lvl * 20, 1);
    if (t >= r.hit && t < r.hit + 0.6) spray(ctx, t - r.hit, CX + 40, GROUND - r.wave * 0.8, r.lvl === 1 ? 6 : 10, 320);
  }
  function spray(ctx, a, x, y, n, seed) {
    for (let i = 0; i < n; i++) {
      const vx = (G.rnd(i, seed) - 0.5) * 900, vy = -400 - G.rnd(i, seed + 1) * 700;
      const px = x + vx * a, py = y + vy * a + 1400 * a * a;
      G.ellipse(ctx, px, py, 14 + 10 * G.rnd(i, seed + 2), 11, { fill: '#FFFFFF', lw: 3, seed: seed + i });
    }
  }
  // the giant: rises through bar 7, hangs in the freeze, then crashes on the wall at SELAMAT
  function bigWave(ctx, t) {
    if (t < ev.rise) return;
    if (t < ev.selamat) {
      const u = ease.inOutQuad(clamp((t - ev.rise) / (ev.freeze - ev.rise)));
      const wob = frozen(t) ? 0 : 6 * Math.sin(t * 7);
      wave(ctx, lerp(1080, 880, u), lerp(80, 860, u) + wob, 400, 1);
      return;
    }
    const a = t - ev.selamat;
    if (a < 0.9) {
      wave(ctx, lerp(WX + 50, W + 80, ease.inQuad(clamp(a / 0.9))), 260 * (1 - a / 0.9), 410, 0.6);
      spray(ctx, a, WX, GROUND - 260, 16, 420);
    }
  }

  // ---------- Danish ----------
  const hx = (x, y, px, py, s) => [(px - x) / s, (py - y) / s];
  function drips(ctx, x, y, s, t, seed) {
    for (let i = 0; i < 4; i++) { const u = ((t * 1.6 + i * 0.25) % 1); G.ellipse(ctx, x + (i - 1.5) * 50 * s, y + u * 160 * s, 6, 9, { fill: '#7EC0EA', lw: 2, seed: seed + i }); }
  }
  function spade(ctx, hand, ang) {
    ctx.save(); ctx.translate(hand[0], hand[1]); ctx.rotate(ang);
    G.line(ctx, [[0, -20], [0, 60]], { color: '#B5793F', lw: 8, seed: 230 });
    G.poly(ctx, [[-22, 56], [22, 56], [16, 100], [0, 112], [-16, 100]], { fill: '#E8584A', lw: 4, seed: 231 });
    ctx.restore();
  }
  function jumpPos(t) { // from his spot onto the castle, landing on PENYEK
    const u = clamp((t - ev.jump) / (ev.penyek - ev.jump));
    return [lerp(DX, CX, u), lerp(GROUND, GROUND - 40, u) - 300 * 4 * u * (1 - u)];
  }
  function danish(ctx, t) {
    const r = roundAt(t);
    const p = { x: DX, y: GROUND, s: DS, pose: 'stand', style: CAST.danish, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.7, sweat: false };
    let hand = null;
    if (t < T(1)) { p.gesture = 'akimbo'; }
    else if (t < T(2)) { p.gesture = 'point'; }
    if (r && t < r.hit) { // building: the spade pats the castle on every 8th
      const k = Math.floor((t - r.t0) / (BEAT * 0.5)), up = ((t - r.t0) / (BEAT * 0.5)) % 1 < 0.5;
      hand = [CX - (r.lvl === 3 ? 200 : 140) + (k % 2) * 20, GROUND - (up ? 230 : 180)];
      p.handR = hx(DX, GROUND, hand[0], hand[1], DS); p.eyes = 'normal'; p.mouth = 'grin'; p.brows = 'determined'; p.look = 0.8; p.lookY = 0.3;
    } else if (r && r.lvl < 3 && t < r.t0 + BEAT * 8) {
      const a = t - r.hit;
      if (a < BEAT * 1.5) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
      else { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; p.gesture = r.lvl === 1 ? 'shrug' : 'facepalm'; }
    }
    if (t >= ev.tembok && t < ev.rise) { p.gesture = 'akimbo'; p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; delete p.handR; hand = null; }
    if (t >= ev.rise && t < ev.selamat) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = 0.9; p.lookY = -0.6; p.sweat = true; p.rot = -0.06 * clamp((t - ev.rise) / BEAT); }
    if (t >= ev.selamat && t < ev.jump) { p.gesture = 'cheer'; p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'up'; p.rot = 0; }
    if (t >= ev.jump && t < ev.penyek) { const [x, y] = jumpPos(t); p.x = x; p.y = y; p.gesture = 'cheer'; p.eyes = 'happy'; p.mouth = 'open'; p.rot = 0.1; }
    if (t >= ev.penyek && t < ev.adoi) { p.x = CX - 20; p.y = GROUND - 24; p.pose = 'floor'; p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.6; p.lookY = 0.3; if (t >= ev.crab) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = 0.9; p.lookY = 0.5; } }
    if (t >= ev.adoi) {
      const a = t - ev.adoi;
      p.x = CX - 60; p.y = GROUND - Math.abs(Math.sin(a * Math.PI / BEAT)) * 50; p.pose = 'stand';
      p.eyes = a < BEAT * 2 ? 'closed' : 'normal'; p.mouth = a < BEAT * 2 ? 'open' : 'wavy'; p.brows = 'worried'; p.look = 0.7; p.lookY = 0.5; p.gesture = 'shrug';
      p.rot = 0.08 * Math.sin(a * 8);
    }
    Ch.person(ctx, p);
    if (hand) spade(ctx, hand, -0.5);
    if (soaked(t) && t < ev.jump) drips(ctx, p.x, GROUND - 404 * DS, DS, t, 240);
    if (t >= ev.selamat && t < ev.jump) drips(ctx, p.x, GROUND - 404 * DS, DS, t, 250);
    return p;
  }

  // ---------- the crab ----------
  function crab(ctx, t, dan) {
    if (t < ev.crab) return;
    const a = t - ev.crab;
    let x = CX + 170, y = GROUND + 10 - 40 * ease.outBack(clamp(a / 0.3), 2);
    if (t >= ev.adoi) { x = dan.x + 46; y = dan.y - 6; } // hanging on his toe
    const snap = Math.sin(t * 18) > 0 ? 0.25 : -0.05;
    ctx.save(); ctx.translate(x, y);
    for (const d of [-1, 1]) for (let i = 0; i < 3; i++) G.line(ctx, [[d * 20, 0], [d * (44 + i * 6), 12 + i * 4], [d * (52 + i * 6), 28]], { color: '#C9402E', lw: 5, seed: 500 + i + d * 5 });
    G.ellipse(ctx, 0, -6, 46, 30, { fill: '#E8584A', lw: 4.5, seed: 510 });
    for (const d of [-1, 1]) {
      G.line(ctx, [[d * 30, -18], [d * 56, -48]], { color: '#C9402E', lw: 6, seed: 511 + d });
      ctx.save(); ctx.translate(d * 62, -58); ctx.rotate(d * snap);
      G.poly(ctx, [[0, 0], [d * 26, -22], [d * 30, -4], [d * 14, 0], [d * 28, 8], [d * 8, 16]], { fill: '#E8584A', lw: 4, seed: 513 + d }); ctx.restore();
      G.line(ctx, [[d * 12, -30], [d * 16, -56]], { lw: 4, seed: 516 + d });
      G.ellipse(ctx, d * 16, -62, 10, 10, { fill: '#FFFFFF', lw: 3, seed: 518 + d }); G.ellipse(ctx, d * 16 - 2, -61, 4, 5, { fill: '#2A2320', lw: 0, seed: 520 + d });
      G.line(ctx, [[d * 26, -78], [d * 6, -70]], { lw: 4, seed: 522 + d }); // angry brows
    }
    ctx.restore();
  }

  // ---------- words ----------
  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 40, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'crab') { bx = 790; by = 1080; tx = CX + 180; ty = GROUND - 110; }
      else if (b.t0 >= ev.adoi) { bx = 560; by = 800; tx = CX - 40; ty = GROUND - 404 * DS - 90; }
      else if (b.t0 >= ev.selamat) { bx = 520; by = 760; tx = DX + 20; ty = GROUND - 404 * DS - 90; }
      else { bx = 440; by = 800; tx = DX + 20; ty = GROUND - 404 * DS - 90; }
      [bx, by] = toScreen(bx, by); [tx, ty] = toScreen(tx, ty);
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.selamat - 0.15, text: 'Will the wall hold...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'ISTANA', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'PASIR!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'LAUT  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#7EC0EA' });
    G.text(ctx, 'DANISH  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // the champion: a smug little wave
    const cx = W / 2 - 40, cy = SAFE.y + 800, bob = 10 * Math.sin(t * 5);
    ctx.save(); ctx.translate(0, bob);
    const pts = [[cx - 220, cy], [cx - 200, cy - 160], [cx - 60, cy - 330], [cx + 80, cy - 320], [cx + 170, cy - 240], [cx + 120, cy - 200], [cx + 60, cy - 230], [cx + 40, cy - 150], [cx + 160, cy]];
    G.shape(ctx, pts, { fill: SEA, lw: 6, seed: 600, closed: true, hatch: { color: 'rgba(255,255,255,0.14)', gap: 16 } });
    for (let i = 0; i < 5; i++) G.ellipse(ctx, cx - 60 + i * 50, cy - 320 + (i % 2) * 14, 22, 14, { fill: '#FFFFFF', lw: 3, seed: 601 + i });
    for (const d of [-1, 1]) { G.ellipse(ctx, cx - 90 + d * 40, cy - 170, 22, 26, { fill: '#FFFFFF', lw: 4, seed: 610 + d }); G.ellipse(ctx, cx - 84 + d * 40, cy - 164, 9, 11, { fill: '#2A2320', lw: 0, seed: 612 + d }); G.line(ctx, [[cx - 90 + d * 64, cy - 208], [cx - 90 + d * 20, cy - 200]], { lw: 6, seed: 614 + d }); }
    G.line(ctx, [[cx - 140, cy - 110], [cx - 90, cy - 92], [cx - 40, cy - 116]], { lw: 7, seed: 616 });
    ctx.restore();
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 300, cy - 180 + Math.sin(i * 1.05 + t * 2) * 180, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#7EC0EA', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'raja istana pasir!', W / 2, SAFE.y + 1130, { size: 72, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.w2, 10], [ev.selamat, 16], [ev.penyek, 12], [ev.tembok, 6]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      sky(ctx, t);
      castles(ctx, t);
      sandWall(ctx, t);
      const dan = danish(ctx, t);
      roundWave(ctx, t);
      bigWave(ctx, t);
      crab(ctx, t, dan);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.w1, ev.w2, ev.tembok, ev.freeze, ev.selamat, ev.penyek, ev.adoi]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

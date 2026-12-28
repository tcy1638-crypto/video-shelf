// THE FILM: Lif Penuh! One lift lobby (ground floor, then floor 15), one lift that keeps DINGing open full, one late office worker, one
// clock card, one text from the boss. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const LX0 = 280, LX1 = 640, LT = 930, LC = (LX0 + LX1) / 2; // the lift doorway
  const BTN = [700, 1150]; // call button
  const FX = 840, FS = 1.0; // Fahmi
  const Z = 1.18; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    fahmi: { outfit: 'shirt', shirt: '#DCE8F6', sleeves: 'long', bottoms: 'pants', pants: '#3A4458', shorts: '#3A4458', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', shoes: '#2A2320' },
    w1: { outfit: 'shirt', shirt: '#F2C6A0', sleeves: 'long', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#D8A27A', hairStyle: 'short', hair: '#2A2320' },
    w2: { outfit: 'kameez', shirt: '#9CC8F0', sleeves: 'long', bottoms: 'pants', shorts: '#9CC8F0', hairStyle: 'hijab', hijab: '#3D7A74', skin: '#C98A62' },
    w3: { outfit: 'shirt', shirt: '#F6F2E8', sleeves: 'long', bottoms: 'pants', pants: '#2A2A38', shorts: '#2A2A38', skin: '#8A5A3C', hairStyle: 'short', hair: '#1E1A18', glasses: 'round' },
    w4: { outfit: 'shirt', shirt: '#B7D98C', sleeves: 'long', bottoms: 'pants', pants: '#5A4A3A', shorts: '#5A4A3A', skin: '#E2B48C', hairStyle: 'long', hair: '#2A2320' },
    makcik: { outfit: 'kameez', shirt: '#B05A9A', sleeves: 'long', bottoms: 'pants', shorts: '#B05A9A', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#E8A0C8', skin: '#C98A62', glasses: 'round' },
    dad: { outfit: 'tee', shirt: '#E8A33C', sleeves: 'short', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#B07A55', hairStyle: 'short', hair: '#1E1A18', facialHair: 'mustache' },
    mom: { outfit: 'kameez', shirt: '#7FB8A8', sleeves: 'long', bottoms: 'pants', shorts: '#7FB8A8', hairStyle: 'hijab', hijab: '#F2C14E', skin: '#C98A62' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.stand;
  const top = (t) => t >= ev.floor15; // floor 15
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);

  // ---------- the lift ----------
  function doorF(t) {
    let f = 0;
    for (const L of S.lift) {
      if (t < L.open) continue;
      if (t < L.close) f = Math.max(f, clamp((t - L.open) / 0.08));
      else f = Math.max(f, 1 - clamp((t - L.close) / (L.slam ? 0.08 : 0.35)));
    }
    return f;
  }
  const visit = (t) => { let v = null; for (const L of S.lift) if (t >= L.open - 0.01) v = L; return v; };
  function indicator(t) {
    for (const c of S.counts) if (t >= c.t && t < c.t + BEAT) return [String(c.top ? 15 - c.n : c.n), c.top ? 'up' : 'down'];
    const v = visit(t);
    if (v && t < v.close + 0.5) return [v.lvl === 4 ? '15' : 'G', null];
    return [top(t) ? '15' : '--', null];
  }
  function person(ctx, x, s, style, seed, o = {}) { Ch.person(ctx, { x, y: GROUND, s, pose: 'stand', style, seed, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.6, ...o }); }
  function inside(ctx, t, L) {
    const lvl = L.lvl;
    ctx.fillStyle = '#E9EEF0'; ctx.fillRect(LX0, LT, LX1 - LX0, GROUND - LT);
    G.hatch(ctx, [LX0, LT, LX1 - LX0, GROUND - LT], { color: 'rgba(80,100,110,0.08)', gap: 18 });
    G.line(ctx, [[LX0 + 10, 1150], [LX1 - 10, 1150]], { color: '#9AA6AE', lw: 8, seed: 120 }); // handrail
    G.ellipse(ctx, LC, LT + 14, 90, 8, { fill: '#FFFBE0', lw: 2, seed: 121 }); // ceiling light
    const sq = 1 - 0.08 * Math.exp(-(t - L.open) * 7) * Math.cos((t - L.open) * 30); // squash wobble on the DING
    if (L.what === 'workers') {
      const xs = [335, 405, 480, 560], st = [CAST.w1, CAST.w2, CAST.w3, CAST.w4];
      xs.forEach((x, i) => person(ctx, x, 0.78, st[i], 140 + i * 20, { sx: 0.8 * sq, eyes: i % 2 ? 'closed' : 'wide', mouth: 'wavy', brows: 'worried', sweat: true, look: 0.8, handL: [-30, -230], handR: [30, -230] }));
    }
    if (L.what === 'makcik') {
      person(ctx, 360, 0.86, CAST.makcik, 220, { sx: sq, eyes: 'happy', mouth: 'grin', look: 0.8, handR: [(470 - 360) / 0.86, (1200 - GROUND) / 0.86] });
      trolley(ctx, 535, t);
    }
    if (L.what === 'sofa') {
      const happy = lvl === 4;
      person(ctx, 365, 0.8, CAST.dad, 260, { eyes: happy ? 'happy' : 'wide', mouth: happy ? 'grin' : 'o', brows: happy ? 'neutral' : 'up', look: 0.8 });
      person(ctx, 545, 0.76, CAST.mom, 280, { eyes: happy ? 'happy' : 'normal', mouth: 'grin', look: 0.8 });
      sofa(ctx, sq);
    }
  }
  function trolley(ctx, x, t) {
    G.rrect(ctx, x - 90, 1190, 180, 140, 6, { fill: 'rgba(200,210,220,0.6)', lw: 5, seed: 300, hatch: { color: 'rgba(60,70,80,0.4)', gap: 14 } });
    G.line(ctx, [[x - 90, 1190], [x - 110, 1170]], { lw: 6, seed: 301 });
    for (const wx of [x - 70, x + 70]) G.ellipse(ctx, wx, 1365, 16, 16, { fill: '#2A2320', lw: 3, seed: 302 + wx });
    // a mountain of groceries
    const bags = [[-60, 1130, 70, 100, '#E8C9A0'], [10, 1110, 80, 120, '#F6F2E8'], [60, 1140, 60, 90, '#E8C9A0'], [-30, 1040, 70, 90, '#F6F2E8'], [40, 1030, 64, 90, '#E8C9A0']];
    bags.forEach(([dx, y, w, h, c], i) => G.rrect(ctx, x + dx - w / 2, y, w, h, 6, { fill: c, lw: 4, seed: 310 + i }));
    for (let i = 0; i < 4; i++) G.line(ctx, [[x - 40 + i * 14, 1050], [x - 52 + i * 18, 960]], { color: '#6FAF5A', lw: 9, seed: 320 + i }); // daun bawang
    G.ellipse(ctx, x + 30, 990, 42, 46, { fill: '#9AB04A', lw: 4, seed: 330, hatch: { color: 'rgba(40,60,0,0.4)', gap: 9 } }); // a durian on top
    for (let i = 0; i < 8; i++) { const a = i * 0.785; G.poly(ctx, [[x + 30 + Math.cos(a) * 40, 990 + Math.sin(a) * 44], [x + 30 + Math.cos(a + 0.2) * 54, 990 + Math.sin(a + 0.2) * 58], [x + 30 + Math.cos(a + 0.4) * 40, 990 + Math.sin(a + 0.4) * 44]], { fill: '#9AB04A', lw: 2.5, seed: 331 + i }); }
  }
  function sofa(ctx, sq) {
    ctx.save(); ctx.translate(LC, GROUND); ctx.scale(1, sq); ctx.translate(-LC, -GROUND);
    G.rrect(ctx, 300, 1100, 320, 170, 24, { fill: '#B5463E', lw: 5, seed: 340, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14 } });
    G.rrect(ctx, 290, 1250, 340, 90, 18, { fill: '#9C3A33', lw: 5, seed: 341 });
    for (const x of [300, 600]) G.rrect(ctx, x - 22, 1190, 44, 160, 16, { fill: '#9C3A33', lw: 5, seed: 342 + x });
    for (const x of [380, 540]) G.rrect(ctx, x - 70, 1130, 140, 110, 16, { fill: '#C9584E', lw: 3.5, seed: 344 + x });
    // the family cat sitting on top
    G.ellipse(ctx, 470, 1080, 34, 26, { fill: '#F2A65A', lw: 4, seed: 350 });
    G.ellipse(ctx, 470, 1046, 24, 22, { fill: '#F2A65A', lw: 4, seed: 351 });
    G.poly(ctx, [[452, 1034], [456, 1014], [466, 1030]], { fill: '#F2A65A', lw: 3, seed: 352 }); G.poly(ctx, [[476, 1030], [486, 1014], [490, 1034]], { fill: '#F2A65A', lw: 3, seed: 353 });
    G.line(ctx, [[460, 1044], [466, 1046]], { lw: 3, seed: 354 }); G.line(ctx, [[476, 1046], [482, 1044]], { lw: 3, seed: 355 });
    G.line(ctx, [[500, 1090], [530, 1070], [528, 1050]], { color: '#F2A65A', lw: 9, seed: 356 });
    ctx.restore();
  }
  function liftUnit(ctx, t) {
    const f = doorF(t), v = visit(t);
    // the frame
    G.rrect(ctx, LX0 - 30, LT - 30, LX1 - LX0 + 60, GROUND - LT + 30, 6, { fill: '#8E9AA2', lw: 5, seed: 100 });
    if (f > 0 && v) { ctx.save(); ctx.beginPath(); ctx.rect(LX0, LT, LX1 - LX0, GROUND - LT); ctx.clip(); inside(ctx, t, v); ctx.restore(); }
    const half = (LX1 - LX0) / 2, w = half * (1 - f);
    if (w > 1) {
      for (const [x0, sd] of [[LX0, 1], [LX1 - w, -1]]) {
        G.rrect(ctx, x0, LT, w, GROUND - LT, 2, { fill: '#C4CED4', lw: 4, seed: 102 + sd, hatch: { color: 'rgba(80,100,110,0.1)', gap: 12 } });
        if (w > 30) G.line(ctx, [[sd > 0 ? x0 + w - 18 : x0 + 18, LT + 40], [sd > 0 ? x0 + w - 18 : x0 + 18, GROUND - 40]], { color: 'rgba(255,255,255,0.6)', lw: 5, seed: 104 + sd });
      }
    }
    // the floor indicator
    G.rrect(ctx, LC - 70, 850, 140, 64, 10, { fill: '#2A2320', lw: 4, seed: 110 });
    const [txt, dir] = indicator(t);
    G.text(ctx, txt, LC + 10, 896, { size: 46, align: 'center', fam: 'Bungee', weight: 400, color: '#F25A4A' });
    if (dir) G.poly(ctx, dir === 'down' ? [[LC - 52, 868], [LC - 30, 868], [LC - 41, 890]] : [[LC - 52, 890], [LC - 30, 890], [LC - 41, 868]], { fill: '#F25A4A', lw: 0, seed: 111 });
    // the call button
    G.rrect(ctx, BTN[0] - 24, BTN[1] - 50, 48, 100, 8, { fill: '#B8C2C8', lw: 4, seed: 112 });
    const lit = buttonLit(t);
    G.ellipse(ctx, BTN[0], BTN[1], 14, 14, { fill: lit ? '#F9D560' : '#F6F2E8', lw: 3, seed: 113 });
  }
  function buttonLit(t) { // lit from each press until the doors open
    for (const L of S.lift) if (t >= L.open - BEAT * 4.5 && t < L.open) return true;
    return t >= ev.smug && t < ev.smug + 0.1;
  }

  // ---------- the lobby ----------
  function lobby(ctx, t) {
    const up = top(t);
    ctx.fillStyle = up ? '#D6E6EE' : '#F1E3C8'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    G.hatch(ctx, [-200, 600, W + 400, GROUND - 600], { color: up ? 'rgba(60,90,110,0.06)' : 'rgba(120,90,40,0.06)', gap: 22 });
    G.rrect(ctx, -200, 760, W + 400, 14, 0, { fill: up ? '#9CB8C8' : '#C9A06A', lw: 3, seed: 1 });
    // checker tile floor
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: up ? '#C8D2D8' : '#E8DCC4', lw: 4, seed: 2 });
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) ctx.fillRect(-200 + i * 90, GROUND + j * 60, 90, 60);
    // the painted floor number
    G.text(ctx, up ? '15' : 'G', 190, 1060, { size: up ? 96 : 120, align: 'center', fam: 'Bungee', weight: 400, color: up ? '#3D7A9C' : '#C0584A' });
    G.text(ctx, up ? 'TINGKAT' : 'LOBI', 190, 1130, { size: 34, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    // exit sign to the stairs
    G.rrect(ctx, 820, 846, 150, 50, 6, { fill: '#3FA060', lw: 4, seed: 40 });
    G.text(ctx, 'TANGGA', 885, 882, { size: 30, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    if (up) { // a potted plant and a notice board on floor 15
      G.rrect(ctx, 920, 1270, 70, 100, 10, { fill: '#C0704A', lw: 4, seed: 50 });
      for (let i = 0; i < 5; i++) G.ellipse(ctx, 955 + (i - 2) * 22, 1220 - (i % 2) * 40, 26, 50, { fill: '#6FAF5A', lw: 4, seed: 51 + i });
    } else {
      for (let i = 0; i < 3; i++) G.rrect(ctx, 80 + i * 0, 1180 + i * 40, 150, 34, 4, { fill: '#B8C2C8', lw: 3, seed: 60 + i }); // mailboxes
    }
    liftUnit(ctx, t);
  }

  // ---------- Fahmi ----------
  function briefcase(ctx, x, y) { G.rrect(ctx, x - 38, y, 76, 56, 8, { fill: '#6A4428', lw: 4, seed: 600 }); G.line(ctx, [[x - 14, y], [x - 14, y - 12], [x + 14, y - 12], [x + 14, y]], { lw: 4, seed: 601 }); }
  function fahmiX(t) {
    if (t >= ev.tangga && t < ev.floor15) return [lerp(FX, 1300, ease.inQuad(clamp((t - ev.tangga) / (ev.floor15 - ev.tangga)))), true];
    if (t >= ev.floor15 && t < ev.freeze) return [lerp(1300, FX, ease.outCubic(clamp((t - ev.floor15) / (ev.freeze - ev.floor15)))), true];
    if (t >= ev.smug - BEAT && t < ev.smug + BEAT * 4) return [lerp(FX, FX - 50, clamp((t - ev.smug + BEAT) / BEAT)), false];
    return [FX, false];
  }
  function pressing(t) { // the hand goes to the button: the first press, then impatient presses between visits
    if (t >= ev.press && t < ev.press + 0.45) return 1;
    for (let i = 0; i < 2; i++) { const L = S.lift[i], nx = S.lift[i + 1]; if (t >= L.close + 0.3 && t < nx.open - BEAT * 3) return 0.6 + 0.4 * Math.abs(Math.sin((t - L.close) * Math.PI / BEAT)); }
    if (t >= ev.smug - BEAT * 0.6 && t < ev.smug + 0.1) return 1;
    return 0;
  }
  function fahmi(ctx, t) {
    const [x, running] = fahmiX(t);
    const p = { x, y: GROUND, s: FS, pose: running ? 'walk' : 'stand', walk: x / 140, style: CAST.fahmi, seed: 500, eyes: 'normal', mouth: 'flat', brows: 'worried', look: -0.8 };
    const toLocal = (px, py) => [(px - x) / FS, (py - GROUND) / FS];
    let holdR = true;
    if (t < ev.press) { p.sy = 1 + 0.015 * Math.sin(t * 14); }
    const pr = pressing(t);
    if (pr > 0) { p.handL = toLocal(BTN[0] + 18 + 20 * (1 - pr), BTN[1] - 10); p.mouth = 'flat'; }
    for (const c of S.counts) if (t >= c.t && t < c.t + BEAT && !c.top) { p.eyes = 'wide'; p.mouth = 'grin'; p.brows = 'up'; }
    const v = visit(t);
    if (v && v.lvl < 4 && t >= v.open && t < v.close + 0.4) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.sweat = v.lvl >= 2; p.sy = 1 - 0.07 * Math.exp(-(t - v.open) * 8); }
    if (running) { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'worried'; p.look = t < ev.floor15 ? 0.9 : -0.9; p.sweat = t >= ev.floor15; }
    if (frozen(t)) { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'worried'; p.sweat = true; p.gesture = 'akimbo'; holdR = false; p.sy = 0.96 + 0.03 * Math.sin((t - ev.freeze) * 18); }
    if (t >= ev.stand && t < ev.kawan) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.sweat = true; p.sy = 1 - 0.06 * Math.exp(-(t - ev.stand) * 8); }
    if (t >= ev.kawan && t < ev.smug - BEAT) { p.gesture = 'phone'; holdR = false; p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.3; p.sweat = true; }
    if (t >= ev.smug) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.gesture = 'facepalm'; holdR = false; p.sy = 1 - 0.1 * Math.exp(-(t - ev.smug) * 9); }
    if (holdR) p.handR = [96, -170];
    Ch.person(ctx, p);
    if (holdR) briefcase(ctx, x + 96 * FS, GROUND - 160 * FS);
    else if (!running) briefcase(ctx, x + 70, GROUND - 52);
    if (running) for (let i = 0; i < 3; i++) G.line(ctx, [[x + (t < ev.floor15 ? -140 : 140) - i * 0, 1100 + i * 60], [x + (t < ev.floor15 ? -220 : 220), 1100 + i * 60]], { lw: 5, seed: 610 + i, color: 'rgba(42,35,32,0.5)' });
  }

  // ---------- words ----------
  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 30, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function clockMin(t) { if (t >= ev.stand) return 60; if (t >= ev.freeze) return 59; return 55 + (t >= ev.r1) + (t >= ev.r2) + (t >= ev.r3); }
  function clockCard(ctx, t) {
    if (t < T(1, 2) || t >= ev.kawan) return;
    const mm = clockMin(t), txt = mm >= 60 ? '9:00' : `8:${mm}`, late = mm >= 59;
    const a = clamp((t - T(1, 2)) / 0.2), k = 1 + 0.12 * Math.exp(-(t - [ev.r1, ev.r2, ev.r3, ev.freeze, ev.stand].filter((e) => t >= e).pop()) * 10 || 0);
    ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2 - 30, 512); ctx.scale(k, k);
    G.rrect(ctx, -150, -46, 300, 92, 16, { fill: '#2A2320', lw: 4, seed: 700 });
    G.ellipse(ctx, -96, 0, 26, 26, { fill: '#F6F2E8', lw: 4, seed: 701 }); G.line(ctx, [[-96, 0], [-96, -16]], { lw: 4, seed: 702 }); G.line(ctx, [[-96, 0], [-84, 6]], { lw: 4, seed: 703 });
    G.text(ctx, txt, 30, 22, { size: 64, align: 'center', fam: 'Bungee', weight: 400, color: late ? '#F25A4A' : '#F9D560' });
    ctx.restore();
  }
  function phoneCard(ctx, t) {
    if (t < ev.kawan || t >= ev.end) return;
    const k = pop(t, ev.kawan, 0.25);
    ctx.save(); ctx.translate(W / 2 - 30, 520); ctx.scale(k, k);
    G.rrect(ctx, -330, -66, 660, 132, 22, { fill: '#FFFFFF', lw: 5, seed: 720 });
    G.ellipse(ctx, -270, 0, 34, 34, { fill: '#3D7A9C', lw: 4, seed: 721 });
    G.text(ctx, 'B', -270, 15, { size: 40, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    G.text(ctx, 'Bos', -215, -18, { size: 34, align: 'left', fam: 'Patrick Hand', weight: 400, color: '#5A5A66' });
    G.text(ctx, 'Hari ni CUTI UMUM lah!', -215, 34, { size: 48, align: 'left', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    ctx.restore();
  }
  function words(ctx, t) {
    clockCard(ctx, t); phoneCard(ctx, t);
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 46, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'inside') { bx = 300; by = 628; [tx, ty] = toScreen(LC - 115, 1040); }
      else { const [x] = fahmiX(b.t0); bx = 700; by = t >= ev.kawan ? 690 : 640; [tx, ty] = toScreen(x - 10, GROUND - 404 * FS - 80); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.stand - 0.15, text: '8:59. Made it...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'LIF', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'PENUH!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'LIF  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'FAHMI  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // a smug lift mascot
    const cx = W / 2, cy = SAFE.y + 650 + 8 * Math.sin(t * 5);
    G.rrect(ctx, cx - 150, cy - 190, 300, 380, 14, { fill: '#8E9AA2', lw: 6, seed: 900 });
    G.rrect(ctx, cx - 120, cy - 120, 240, 300, 4, { fill: '#C4CED4', lw: 5, seed: 901 });
    G.line(ctx, [[cx, cy - 120], [cx, cy + 180]], { lw: 5, seed: 902 });
    G.rrect(ctx, cx - 50, cy - 178, 100, 44, 8, { fill: '#2A2320', lw: 3, seed: 903 });
    G.text(ctx, '15', cx, cy - 143, { size: 32, align: 'center', fam: 'Bungee', weight: 400, color: '#F25A4A' });
    G.ellipse(ctx, cx - 55, cy - 30, 22, 18, { fill: '#FFFFFF', lw: 4, seed: 910 }); G.ellipse(ctx, cx + 55, cy - 30, 22, 18, { fill: '#FFFFFF', lw: 4, seed: 911 });
    G.ellipse(ctx, cx - 50, cy - 26, 8, 8, { fill: '#2A2320', lw: 0, seed: 912 }); G.ellipse(ctx, cx + 60, cy - 26, 8, 8, { fill: '#2A2320', lw: 0, seed: 913 });
    G.line(ctx, [[cx - 80, cy - 46], [cx - 32, cy - 40]], { lw: 6, seed: 914 }); G.line(ctx, [[cx + 32, cy - 40], [cx + 80, cy - 46]], { lw: 6, seed: 915 });
    G.line(ctx, [[cx - 44, cy + 40], [cx, cy + 54], [cx + 50, cy + 32]], { lw: 6, seed: 916 });
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 300, cy + Math.sin(i * 1.05 + t * 2) * 230, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'selalu lambat masuk kerja!', W / 2, SAFE.y + 1130, { size: 62, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.r1, 6], [ev.r2, 10], [ev.r3, 16], [ev.stand, 10], [ev.kawan, 8], [ev.smug, 12]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      lobby(ctx, t);
      fahmi(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.r1, ev.r2, ev.r3, ev.tangga, ev.floor15, ev.freeze, ev.stand, ev.kawan, ev.smug]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

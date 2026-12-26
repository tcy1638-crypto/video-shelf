// THE FILM: Makan Lagi! One Raya living room, one long table, one ever-growing pile of food, one belly, one Mak Cik, one friend at
// the door. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const TT = 1200, TX0 = 120, TX1 = 900, TB = 1480; // table cloth runs to TB (the table front is nearer the camera)
  const SEAT = 1300; // seated hip line // table top + ends (the cloth hangs to the floor and hides legs)
  const HX = 300, HS = 1.0; // Hafiz
  const MX = 720, MS = 0.95; // Mak Cik
  const KX = 862, KS = 0.9; // the friend in the doorway
  const PX = 545; // where the pile of food grows
  const DOOR = [795, 935, 820];
  const WIN = [150, 450, 720, 930];
  const Z = 1.18; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    hafiz: { outfit: 'kameez', shirt: '#5FAF7A', sleeves: 'long', bottoms: 'pants', shorts: '#5FAF7A', trim: '#E8C35A', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', headwear: 'topi', headwearColor: '#2A2320', shoes: '#5A3A2A' },
    makcik: { outfit: 'kameez', shirt: '#B05A9A', sleeves: 'long', bottoms: 'pants', shorts: '#B05A9A', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#E8A0C8', skin: '#C98A62', glasses: 'round', build: 'regular', shoes: '#5A3A2A' },
    kawan: { outfit: 'kameez', shirt: '#4F7FC0', sleeves: 'long', bottoms: 'pants', shorts: '#4F7FC0', trim: '#F2C14E', skin: '#A86E4A', hairStyle: 'short', hair: '#1E1A18', headwear: 'topi', headwearColor: '#2A2320', build: 'slim', shoes: '#3A2A22' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.stand;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const roundOf = (t) => { let r = null; for (const q of S.rounds) if (t >= q.t0) r = q; return r; };
  // the belly: bigger each round, a last gulp at HABIS
  const puff = (t) => 1 + 0.13 * pop(t, ev.r1) + 0.15 * pop(t, ev.r2) + 0.2 * pop(t, ev.r3) + 0.08 * pop(t, ev.habis);
  const standing = (t) => t >= ev.stand && t < ev.smug;

  // ---------- the room ----------
  function room(ctx, t) {
    ctx.fillStyle = '#E6F0D2'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    G.hatch(ctx, [-200, 520, W + 400, GROUND - 520], { color: 'rgba(90,120,50,0.06)', gap: 22 });
    G.rrect(ctx, -200, 1080, W + 400, 30, 0, { fill: '#C9A06A', lw: 4, seed: 1 }); // dado rail
    G.rrect(ctx, -200, 1110, W + 400, GROUND - 1110, 0, { fill: '#D8E6BE', lw: 0, seed: 3 });
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#A8784A', lw: 4, seed: 2, hatch: { color: 'rgba(80,50,20,0.1)', gap: 26 } });
    // the window: a blue sky and a kampung roof outside
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); ctx.clip();
    ctx.fillStyle = '#BFE3F2'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]);
    G.ellipse(ctx, 420, 740, 34, 34, { fill: '#F9D560', lw: 4, seed: 4 });
    G.poly(ctx, [[180, 880], [270, 800], [360, 880]], { fill: '#C0584A', lw: 4, seed: 5 });
    G.rrect(ctx, 200, 880, 140, 60, 0, { fill: '#E8C9A0', lw: 4, seed: 6 });
    G.ellipse(ctx, 430, 900, 80, 50, { fill: '#6FAF5A', lw: 4, seed: 7 });
    ctx.restore();
    G.rrect(ctx, WIN[0] - 14, WIN[2] - 14, WIN[1] - WIN[0] + 28, WIN[3] - WIN[2] + 28, 6, { fill: null, lw: 10, seed: 9, color: '#8A5A36' });
    G.line(ctx, [[(WIN[0] + WIN[1]) / 2, WIN[2]], [(WIN[0] + WIN[1]) / 2, WIN[3]]], { color: '#8A5A36', lw: 7, seed: 10 });
    // a framed picture of a kampung house
    G.rrect(ctx, 530, 760, 160, 120, 4, { fill: '#F6E7C8', lw: 5, seed: 20 });
    G.poly(ctx, [[550, 850], [610, 785], [670, 850]], { fill: '#8A5A36', lw: 3, seed: 21 }); G.rrect(ctx, 568, 848, 84, 22, 0, { fill: '#C9A06A', lw: 3, seed: 22 });
    // a garland of woven ketupat + fairy lights
    G.line(ctx, [[-20, 650], [270, 700], [540, 660], [810, 700], [1100, 650]], { color: '#5A3A2A', lw: 4, seed: 30, step: 20 });
    for (let i = 0; i < 9; i++) {
      const x = 60 + i * 120, y = 678 + (i % 2) * 18, sw = 0.12 * Math.sin(t * 2.2 + i);
      G.line(ctx, [[x, y - 20], [x, y]], { lw: 3, seed: 31 + i });
      ketupat(ctx, x, y + 26, 0.55, sw, 40 + i);
    }
    for (let i = 0; i < 16; i++) { const x = 30 + i * 66, y = 660 + 22 * Math.sin(i * 0.9); const on = (Math.floor(t * 3) + i) % 2; G.ellipse(ctx, x, y, 8, 10, { fill: ['#F2C14E', '#F29AB0', '#9CC8F0', '#7FD08A'][i % 4], lw: 2.5, seed: 60 + i, alpha: on ? 1 : 0.5 }); }
    door(ctx, t);
  }
  function ketupat(ctx, x, y, s, rot, seed) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4 + rot); ctx.scale(s, s);
    G.rrect(ctx, -40, -40, 80, 80, 6, { fill: '#8CC060', lw: 5, seed, hatch: { color: 'rgba(40,80,20,0.3)', gap: 13 } });
    G.line(ctx, [[-40, 0], [40, 0]], { color: 'rgba(40,80,20,0.5)', lw: 4, seed: seed + 1 }); G.line(ctx, [[0, -40], [0, 40]], { color: 'rgba(40,80,20,0.5)', lw: 4, seed: seed + 2 });
    G.line(ctx, [[-40, -40], [-62, -70]], { color: '#8CC060', lw: 8, seed: seed + 3 }); G.line(ctx, [[-40, -40], [-72, -50]], { color: '#8CC060', lw: 8, seed: seed + 4 });
    ctx.restore();
  }
  function door(ctx, t) {
    const open = t >= ev.kawan ? clamp((t - ev.kawan) / 0.08) : 0;
    G.rrect(ctx, DOOR[0], DOOR[2], DOOR[1] - DOOR[0], GROUND - DOOR[2], 4, { fill: '#F6E2B8', lw: 5, seed: 70 }); // the bright porch outside
    const w = (DOOR[1] - DOOR[0]) * (1 - 0.82 * open);
    G.rrect(ctx, DOOR[1] - w, DOOR[2], w, GROUND - DOOR[2], 4, { fill: '#A0703F', lw: 5, seed: 71 });
    if (open < 0.3) G.ellipse(ctx, DOOR[0] + 24, 1110, 9, 9, { fill: '#F2C14E', lw: 3, seed: 72 });
  }
  function chair(ctx) { G.rrect(ctx, HX - 75, 1110, 150, 200, 14, { fill: '#8A5A36', lw: 5, seed: 80 }); G.rrect(ctx, HX - 55, 1130, 110, 40, 8, { fill: '#C9A06A', lw: 3, seed: 81 }); }
  function table(ctx) {
    G.rrect(ctx, TX0, TT, TX1 - TX0, TB - TT, 8, { fill: '#3D7A54', lw: 5, seed: 90, hatch: { color: 'rgba(255,255,255,0.06)', gap: 16 } });
    G.rrect(ctx, TX0, TT, TX1 - TX0, 22, 6, { fill: '#F6F2E8', lw: 4, seed: 91 });
    for (let x = TX0 + 30; x < TX1 - 20; x += 60) G.poly(ctx, [[x, TT + 40], [x + 20, TT + 70], [x + 40, TT + 40], [x + 20, TT + 10 + 30]], { fill: '#E8C35A', lw: 2.5, seed: 92 + x }); // songket band
    G.line(ctx, [[TX0, TT + 80], [TX1, TT + 80]], { color: '#E8C35A', lw: 5, seed: 99 });
  }
  function jar(ctx, x, y, s, seed) { // a jar of kuih raya (pineapple tarts), base at y
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -34, -78, 68, 78, 12, { fill: 'rgba(220,240,255,0.75)', lw: 4, seed });
    for (let i = 0; i < 6; i++) G.ellipse(ctx, -16 + (i % 3) * 16, -16 - Math.floor(i / 3) * 22, 10, 8, { fill: '#E8A33C', lw: 2.5, seed: seed + 1 + i });
    G.rrect(ctx, -38, -92, 76, 18, 5, { fill: '#E8584A', lw: 4, seed: seed + 9 });
    ctx.restore();
  }

  // ---------- the food ----------
  function plate(ctx, x, y, r, seed) { G.ellipse(ctx, x, y, r, r * 0.2, { fill: '#FFFFFF', lw: 4, seed }); G.ellipse(ctx, x, y - 2, r * 0.7, r * 0.12, { fill: null, lw: 2, color: 'rgba(80,150,200,0.6)', seed: seed + 1 }); }
  function layer(ctx, i, x, y, k = 1) { // origin = plate centre
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    if (i === 0) { plate(ctx, 0, 0, 84, 300); for (let j = 0; j < 6; j++) G.ellipse(ctx, -44 + j * 17, -14 - (j % 2) * 12, 22, 15, { fill: '#7A3A1E', lw: 3.5, seed: 302 + j, hatch: { color: 'rgba(0,0,0,0.15)', gap: 7 } }); }
    if (i === 1) {
      plate(ctx, 0, 0, 84, 310);
      for (let j = 0; j < 2; j++) { ctx.save(); ctx.translate(36 + j * 18, -40); ctx.rotate(-0.25 + j * 0.15); G.rrect(ctx, -12, -50, 24, 100, 6, { fill: '#A8C060', lw: 3.5, seed: 312 + j }); G.ellipse(ctx, 0, -50, 12, 5, { fill: '#F6F2E8', lw: 3, seed: 314 + j }); ctx.restore(); }
      for (const [dx, dy] of [[-44, -26], [-2, -26], [-24, -62]]) ketupat(ctx, dx, dy, 0.42, 0, 320 + dx);
    }
    if (i === 2) { // a whole dulang of nasi minyak with ayam masak merah
      G.ellipse(ctx, 0, 0, 120, 24, { fill: '#D9A93A', lw: 5, seed: 330, hatch: { color: 'rgba(120,80,0,0.2)', gap: 10 } });
      G.shape(ctx, [[-96, -6], [-80, -54], [-40, -86], [0, -94], [40, -86], [80, -54], [96, -6]], { fill: '#F2C14E', lw: 4.5, seed: 331, closed: true, hatch: { color: 'rgba(160,100,0,0.2)', gap: 8 } });
      for (const [dx, dy] of [[-50, -30], [0, -52], [44, -28], [-14, -16]]) G.ellipse(ctx, dx, dy, 24, 16, { fill: '#C0382A', lw: 3.5, seed: 340 + dx });
      G.ellipse(ctx, 22, -76, 16, 12, { fill: '#FFFDF6', lw: 3, seed: 350 }); G.ellipse(ctx, 22, -76, 7, 6, { fill: '#F2A63A', lw: 0, seed: 351 });
      for (let j = 0; j < 4; j++) G.ellipse(ctx, -70 + j * 46, -100 - (j % 2) * 10 - 6 * Math.sin(T(0) + j), 3, 12, { fill: 'rgba(255,255,255,0.6)', lw: 0, seed: 360 + j }); // steam
    }
    ctx.restore();
  }
  const TARGET = [[PX, TT - 10], [PX, TT - 44], [PX, TT - 92]];
  const START = [[645, 1100], [645, 1080], [600, 1190]];
  function dishPos(i, t) { const r = S.rounds[i]; if (t < r.t0) return null; const u = clamp((t - r.t0) / (r.hit - r.t0)); const a = clamp(u * 2.2), b = ease.inCubic(clamp((u - 0.45) / 0.55)); const s = START[i], g = TARGET[i]; const lift = [s[0], lerp(TT + 20, s[1], ease.outCubic(a))]; return [lerp(lift[0], g[0], b), lerp(lift[1], g[1], b) - (i === 2 ? 0 : 40) * Math.sin(Math.PI * b)]; }
  function pile(ctx, t) {
    if (t >= ev.habis) { // empty plates stacked high + the empty tray behind
      G.ellipse(ctx, PX + 20, TT - 70, 110, 22, { fill: '#D9A93A', lw: 4, seed: 370, alpha: 1 });
      for (let j = 0; j < 7; j++) plate(ctx, PX - 10 + (j % 2) * 6, TT - 6 - j * 13, 80, 380 + j);
      G.line(ctx, [[PX - 30, TT - 104], [PX + 10, TT - 112]], { color: '#F6F2E8', lw: 6, seed: 395 }); G.ellipse(ctx, PX + 14, TT - 112, 8, 6, { fill: '#F6F2E8', lw: 3, seed: 396 }); // a bone
      return;
    }
    const k = t >= ev.chomp ? 1 - 0.85 * clamp((t - ev.chomp) / (ev.habis - ev.chomp)) : 1;
    for (let i = 0; i < 3; i++) { const r = S.rounds[i]; if (t < r.hit) continue; const g = TARGET[i]; const s = k * (1 + 0.15 * Math.exp(-(t - r.hit) * 10)); layer(ctx, i, g[0], TT - (TT - g[1]) * k, s); }
  }
  function flying(ctx, t) { for (let i = 0; i < 3; i++) { const r = S.rounds[i]; if (t < r.t0 || t >= r.hit) continue; const p = dishPos(i, t); layer(ctx, i, p[0], p[1], 1); } }

  // ---------- Hafiz ----------
  function lastChew(t) { let c = null; for (const x of S.chews) if (x <= t) c = x; return c; }
  function eating(t) { for (const r of S.rounds) { const nxt = S.rounds[r.lvl] ; const stop = nxt ? nxt.t0 : ev.habis; if (t >= r.hit + BEAT * 0.5 && t < stop) return true; } return false; }
  function belly(ctx, x, y, t, rx0) {
    const p = puff(t), wob = t >= ev.stand && t < ev.stand + 0.6 ? 0.06 * Math.sin((t - ev.stand) * 30) * Math.exp(-(t - ev.stand) * 5) : 0;
    const rx = rx0 * (0.7 + 0.55 * (p - 1) + 0.3) * (1 + wob), ry = 26 + 150 * (p - 1) * (1 - wob);
    G.ellipse(ctx, x, y, rx, ry, { fill: CAST.hafiz.shirt, lw: 5, seed: 260, hatch: { color: 'rgba(0,0,0,0.07)', gap: 12 } });
    for (let i = 0; i < 2; i++) G.ellipse(ctx, x + rx * 0.15, y - ry * (0.55 - i * 0.4), 6, 6, { fill: '#E8C35A', lw: 2.5, seed: 262 + i });
  }
  function hafiz(ctx, t) {
    const p = { x: HX, y: SEAT, s: HS, pose: 'sit', style: CAST.hafiz, seed: 200, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.6, blush: 0 };
    p.sx = 1 + (puff(t) - 1) * 0.35;
    const toLocal = (px, py) => [(px - p.x) / (HS * p.sx), (py - p.y) / HS];
    if (standing(t)) {
      p.pose = 'stand'; p.y = GROUND - 70 * Math.max(0, Math.sin(Math.min(1, (t - ev.stand) / 0.35) * Math.PI)); p.sy = 1 + 0.12 * Math.exp(-(t - ev.stand) * 8) * Math.cos((t - ev.stand) * 26);
      p.eyes = 'happy'; p.mouth = 'grin'; p.look = 0.4;
      if (t >= ev.kawan) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.95; p.sweat = true; }
      Ch.person(ctx, p);
      belly(ctx, HX + 12, p.y - 230, t, 95);
      return { head: [HX, GROUND - 404 * HS] };
    }
    const r = roundOf(t);
    if (t < S.rounds[0].t0) { p.eyes = 'happy'; p.mouth = 'smile'; p.gesture = t > T(1) ? 'shrug' : null; }
    if (r && t < r.hit) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.9; p.sweat = r.lvl >= 2; }
    if (eating(t)) {
      const c = lastChew(t), ph = c == null ? 0 : (t - c) / (t >= ev.chomp ? BEAT * 0.5 : BEAT);
      const k = 0.5 + 0.5 * Math.cos(2 * Math.PI * ph); // 1 = at the mouth
      const mouthP = [HX + 62, SEAT - 254 * HS + 34], pileP = [PX - 70, TT - 40];
      p.handR = toLocal(lerp(pileP[0], mouthP[0], k), lerp(pileP[1], mouthP[1], k));
      p.mouth = k > 0.75 ? 'open' : 'flat'; p.eyes = t >= ev.r2 ? 'closed' : 'normal'; p.brows = t >= ev.r2 ? 'worried' : 'neutral'; p.look = 0.5;
      if (t >= ev.chomp) { p.eyes = 'closed'; p.brows = 'up'; }
    }
    if (t >= ev.habis && t < ev.freeze) { p.handR = null; p.eyes = 'happy'; p.mouth = 'grin'; p.gesture = 'thumbsUp'; }
    if (frozen(t)) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.sweat = true; p.sy = 1 + 0.04 * Math.sin(t * 40); p.gesture = null; }
    if (t >= ev.smug) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.gesture = 'facepalm'; p.sy = 1 - 0.12 * Math.exp(-(t - ev.smug) * 9); }
    if (r && r.lvl >= 3 && t < ev.chomp && !eating(t)) p.gesture = null;
    Ch.person(ctx, p);
    belly(ctx, HX + 12, TT, t, 80);
    return { head: [HX, SEAT - 254 * HS] };
  }

  // ---------- Mak Cik ----------
  function makcik(ctx, t) {
    const p = { x: MX, y: GROUND, s: MS, pose: 'stand', style: CAST.makcik, seed: 400, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.8, gesture: 'akimbo' };
    const toLocal = (px, py) => [(px - MX) / MS, (py - GROUND) / MS];
    for (let i = 0; i < 3; i++) { const r = S.rounds[i]; if (t >= r.t0 && t < r.hit + BEAT * 0.4) { const d = t < r.hit ? dishPos(i, t) : TARGET[i]; const rim = i === 2 ? 110 : 80; p.gesture = null; p.handL = toLocal(d[0] + rim, d[1] + 4); if (i === 2) p.handR = toLocal(d[0] + rim + 6, d[1] + 22); p.mouth = 'open'; } }
    if (t >= ev.kawan && t < ev.smug - BEAT) { p.eyes = 'normal'; p.mouth = 'smile'; p.look = 0.8; }
    const jr = jarPos(t);
    if (jr && t < ev.smug + BEAT * 0.4) { p.gesture = null; p.handL = toLocal(jr[0] + 34, jr[1] - 40); p.look = -0.8; p.mouth = 'open'; }
    Ch.person(ctx, p);
  }
  function jarPos(t) { const t0 = ev.smug - BEAT * 1.5; if (t < t0) return null; const u = clamp((t - t0) / (ev.smug - t0)); const b = ease.inCubic(u); return [lerp(680, 445, b), lerp(1110, TT, b) - 90 * Math.sin(Math.PI * b)]; }

  // ---------- the friend ----------
  function kawan(ctx, t) {
    if (t < ev.kawan) return;
    const k = ease.outBack(clamp((t - ev.kawan) / 0.2), 2);
    Ch.person(ctx, { x: lerp(1150, KX, k), y: GROUND, s: KS, pose: 'stand', style: CAST.kawan, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'up', look: -0.9, gesture: t < ev.smug ? 'cheer' : 'wave' });
  }

  // ---------- words ----------
  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 30, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 44, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'makcik') { bx = 600; by = 740; [tx, ty] = toScreen(MX - 20, GROUND - 404 * MS - 78); }
      else if (b.who === 'kawan') { bx = 560; by = 740; [tx, ty] = toScreen(KX - 30, GROUND - 404 * KS - 76); }
      else if (standing(b.t0 + 0.1)) { bx = 430; by = 720; [tx, ty] = toScreen(HX + 20, GROUND - 404 * HS - 80); }
      else { bx = 460; by = 760; [tx, ty] = toScreen(HX + 30, SEAT - 254 * HS - 82); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.stand - 0.15, text: 'Can he still stand up...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'MAKAN', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'LAGI!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E3A2A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'RAYA  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'HAFIZ  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // a smug ketupat mascot
    const cx = W / 2, cy = SAFE.y + 650 + 8 * Math.sin(t * 5);
    ketupat(ctx, cx, cy, 2.6, 0.08 * Math.sin(t * 3), 900);
    G.ellipse(ctx, cx - 40, cy - 10, 20, 16, { fill: '#FFFFFF', lw: 4, seed: 910 }); G.ellipse(ctx, cx + 40, cy - 10, 20, 16, { fill: '#FFFFFF', lw: 4, seed: 911 });
    G.ellipse(ctx, cx - 36, cy - 6, 8, 8, { fill: '#2A2320', lw: 0, seed: 912 }); G.ellipse(ctx, cx + 44, cy - 6, 8, 8, { fill: '#2A2320', lw: 0, seed: 913 });
    G.line(ctx, [[cx - 62, cy - 24], [cx - 18, cy - 20]], { lw: 6, seed: 914 }); G.line(ctx, [[cx + 18, cy - 20], [cx + 62, cy - 24]], { lw: 6, seed: 915 }); // smug half-lids
    G.line(ctx, [[cx - 34, cy + 40], [cx, cy + 52], [cx + 40, cy + 34]], { lw: 6, seed: 916 }); // smirk
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 300, cy + Math.sin(i * 1.05 + t * 2) * 200, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'tak reti tolak makanan!', W / 2, SAFE.y + 1130, { size: 66, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.r1, 6], [ev.r2, 10], [ev.r3, 16], [ev.stand, 10], [ev.kawan, 12], [ev.smug, 10]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      room(ctx, t);
      kawan(ctx, t);
      makcik(ctx, t);
      if (!standing(t)) chair(ctx);
      hafiz(ctx, t);
      table(ctx);
      plate(ctx, 385, TT - 4, 56, 290); // his own little plate
      for (const [x, s] of [[800, 0.8], [865, 0.75]]) jar(ctx, x, TT + 4, s, 500 + x);
      pile(ctx, t);
      flying(ctx, t);
      const jp = jarPos(t); if (jp) jar(ctx, jp[0], jp[1] + 4, 0.95, 700);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.r1, ev.r2, ev.r3, ev.habis, ev.freeze, ev.stand, ev.kawan, ev.smug]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

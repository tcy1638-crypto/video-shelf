// THE FILM: Parking Penuh! One shop street, three stolen spots, one shutter. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, LANE = 1385, ROW = 1300, PAVE = 1235;
  const HS = 0.78, RS = 0.62, CS = 0.72; // Hafiz's car, the parked row, drivers inside a car
  const GX = 410; // the free spot in the row
  const FX = 820, FS = 0.8; // Hafiz on foot by the shop door
  const PX = 400; // the Pak Cik's chair

  const CAST = {
    hafiz: { outfit: 'shirt', shirt: '#E07A3A', sleeves: 'short', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', build: 'regular', bottoms: 'pants', shoes: '#3A3A44' },
    rider: { outfit: 'tee', shirt: '#3DAA6A', sleeves: 'short', skin: '#B97A55', hairStyle: 'short', hair: '#1E1A18', build: 'slim' },
    makcik: { outfit: 'kameez', shirt: '#B85C8A', sleeves: 'long', hairStyle: 'hijab', hijab: '#7A4FA0', skin: '#C98A62', glasses: 'round', build: 'heavy' },
    pakcik: { outfit: 'kameez', shirt: '#3D6FB5', sleeves: 'long', bottoms: 'shalwar', shorts: '#3D6FB5', skin: '#B97A55', hairStyle: 'short', hair: '#DDDDDD', headwear: 'topi', headwearColor: '#FFFDF6', facialHair: 'mustache', build: 'heavy', shoes: '#5A3A2A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.tutup;
  const pop = (t, t0, d = 0.25) => ease.outBack(clamp((t - t0) / d), 2.5);
  const shot = (t) => { let s = S.shots[0][1]; for (const [t0, n] of S.shots) if (t >= t0) s = n; return s; };
  const roundAt = (t) => { let r = null; for (const x of S.rounds) if (t >= x.t0) r = x; return r; };

  // ---------- a car (local coords: 0,0 = ground under its middle, facing right) ----------
  function car(ctx, cx, gy, o) {
    const { color = '#F2C14E', s = 1, tilt = 0, driver = null, roll = 0, bob = 0, seed = 600 } = o;
    ctx.save(); ctx.translate(cx, gy); ctx.rotate(tilt); ctx.scale(s, s); ctx.translate(0, bob);
    G.ellipse(ctx, 0, 4, 300, 18, { fill: 'rgba(0,0,0,0.18)', lw: 0, seed });
    const outer = [[-252, -195], [-214, -422], [100, -422], [224, -195]], glass = [[-226, -206], [-193, -400], [86, -400], [190, -206]];
    G.poly(ctx, outer, { fill: color, lw: 5, seed: seed + 1 });
    G.poly(ctx, glass, { fill: '#CFE8F5', lw: 4, seed: seed + 2 });
    if (driver) { ctx.save(); ctx.beginPath(); glass.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); driver(ctx); ctx.restore(); }
    G.line(ctx, [[130, -370], [165, -300]], { color: 'rgba(255,255,255,0.8)', lw: 6, seed: seed + 3 });
    G.line(ctx, [[-150, -206], [-140, -400]], { color, lw: 12, seed: seed + 4 });
    G.rrect(ctx, -282, -214, 564, 156, 34, { fill: color, lw: 5, seed: seed + 5, hatch: { color: 'rgba(0,0,0,0.07)', gap: 14 } });
    G.line(ctx, [[-60, -206], [-60, -70]], { color: 'rgba(0,0,0,0.35)', lw: 4, seed: seed + 6 });
    G.rrect(ctx, -10, -170, 40, 12, 5, { fill: '#6B6F78', lw: 3, seed: seed + 7 });
    G.ellipse(ctx, 262, -160, 18, 22, { fill: '#FFF7C2', lw: 3.5, seed: seed + 8 });
    G.rrect(ctx, -284, -176, 16, 36, 5, { fill: '#E8584A', lw: 3, seed: seed + 9 });
    G.rrect(ctx, 250, -92, 46, 22, 8, { fill: '#B8BEC6', lw: 3.5, seed: seed + 10 });
    G.rrect(ctx, -296, -92, 46, 22, 8, { fill: '#B8BEC6', lw: 3.5, seed: seed + 11 });
    for (const wx of [-175, 175]) {
      G.ellipse(ctx, wx, -52, 54, 54, { fill: '#2A2320', lw: 4, seed: seed + 12 + wx });
      G.ellipse(ctx, wx, -52, 24, 24, { fill: '#B8BEC6', lw: 3, seed: seed + 13 + wx });
      for (let k = 0; k < 3; k++) { const a = roll + k * 2.09; G.line(ctx, [[wx, -52], [wx + Math.cos(a) * 22, -52 + Math.sin(a) * 22]], { color: '#6B6F78', lw: 4, seed: seed + 14 + k }); }
    }
    ctx.restore();
  }
  // a driver in the car's local frame, hands on the wheel
  function driver(style, face, seed) {
    return (ctx) => {
      const p = { x: -40, y: -150, s: CS, pose: 'sit', style, seed, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.6, lookY: 0, ...face };
      p.handL = [110 / CS - 10, -112 / CS + 6]; p.handR = [110 / CS + 8, -132 / CS];
      Ch.person(ctx, p);
    };
  }
  function hafizFace(t) {
    const r = roundAt(t);
    if (!r || t < T(2)) return { eyes: 'normal', mouth: 'wavy', brows: 'worried', sweat: t > T(1), look: 0.6 };
    if (t < r.hit) return { eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.6, lookY: 0.1 }; // looking back as he reverses
    if (t < r.hit + BEAT * 1.5) return { eyes: 'wide', mouth: 'o', brows: 'up', look: -0.8, sweat: true };
    return { eyes: 'normal', mouth: 'flat', brows: 'worried', look: -0.7, sweat: true };
  }
  function hafizCarX(t) {
    const r = roundAt(t);
    if (!r) return 540;
    const u = clamp((t - r.t0) / (r.hit - r.t0));
    return lerp(990, 830, ease.inOutQuad(u));
  }

  // ---------- sets ----------
  function sky(ctx) {
    ctx.fillStyle = '#F2D6B0'; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 3; i++) { const cx = 180 + i * 360, cy = 470 + (i % 2) * 40; for (const [dx, dy, r] of [[-40, 8, 26], [0, -6, 36], [42, 8, 24]]) G.ellipse(ctx, cx + dx, cy + dy, r * 1.3, r, { fill: '#FFF6EA', lw: 0, seed: 20 + i + dx }); }
  }
  const SHOPS = [
    { name: 'KEDAI GUNTING', col: '#9CC8F0' }, { name: 'DOBI', col: '#F2B6C6' }, { name: 'KEDAI BUKU', col: '#B8D88A' },
    { name: 'KEDAI KASUT', col: '#F2C14E' }, { name: 'KEDAI RUNCIT', col: '#C7A6E0' },
  ];
  function facade(ctx, x, w, sh, seed) {
    G.rrect(ctx, x, 640, w, PAVE - 640, 4, { fill: '#F6EBD2', lw: 5, seed, hatch: { color: 'rgba(120,80,40,0.07)', gap: 18 } });
    G.rrect(ctx, x + 20, 680, w - 40, 90, 8, { fill: sh.col, lw: 4, seed: seed + 1 });
    G.text(ctx, sh.name, x + w / 2, 742, { size: sh.name.length > 10 ? 40 : 50, align: 'center', fam: 'Bungee', weight: 400, color: '#2A2320' });
    G.rrect(ctx, x + 40, 840, w - 80, PAVE - 860, 4, { fill: '#BFD8E2', lw: 4, seed: seed + 2 });
    G.line(ctx, [[x + w / 2, 840], [x + w / 2, PAVE - 20]], { lw: 4, seed: seed + 3 });
    G.line(ctx, [[x + 30, 800], [x + w - 30, 800]], { color: '#B5433A', lw: 10, seed: seed + 4 });
  }
  function street(ctx, scroll) {
    const w = 380;
    for (let i = -1; i < 5; i++) { const x = Math.floor(scroll / w) * w - scroll + i * w; const k = ((Math.floor(scroll / w) + i) % 5 + 5) % 5; facade(ctx, x, w, SHOPS[k], 40 + k * 7); }
  }
  function roads(ctx, scroll) {
    G.rrect(ctx, -20, PAVE, W + 40, 40, 0, { fill: '#C9C2B6', lw: 4, seed: 30 });
    G.rrect(ctx, -20, PAVE + 30, W + 40, 700, 0, { fill: '#6B6F78', lw: 4, seed: 31 });
    for (let i = -1; i < 8; i++) { const x = ((i * 200 - scroll) % 1600 + 1600) % 1600 - 220; G.rrect(ctx, x, GROUND + 40, 110, 12, 4, { fill: '#F6F2E8', lw: 0, seed: 32 + i }); }
    for (let i = -1; i < 9; i++) { const x = ((i * 170 - scroll) % 1700 + 1700) % 1700 - 170; G.line(ctx, [[x, ROW - 30], [x - 20, ROW + 10]], { color: 'rgba(255,255,255,0.6)', lw: 5, seed: 45 + i }); }
  }
  // the cake shop, with the 6:00 shutter
  function cakeShop(ctx, t) {
    facade(ctx, -20, 340, SHOPS[4], 70);
    const x0 = 320, x1 = 1100;
    G.rrect(ctx, x0, 600, x1 - x0, PAVE - 600, 4, { fill: '#FFF3EC', lw: 5, seed: 80, hatch: { color: 'rgba(200,80,120,0.06)', gap: 18 } });
    G.rrect(ctx, x0 + 20, 640, 720, 120, 10, { fill: '#E8718D', lw: 5, seed: 81 });
    G.text(ctx, 'KEDAI KEK', x0 + 380, 724, { size: 70, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 8 });
    cake(ctx, x0 + 80, 706, 0.55, 82);
    // window with cakes
    G.rrect(ctx, x0 + 40, 840, 260, 230, 6, { fill: '#BFD8E2', lw: 4, seed: 83 });
    G.line(ctx, [[x0 + 50, 990], [x0 + 290, 990]], { lw: 4, seed: 84 });
    cake(ctx, x0 + 110, 985, 0.7, 85); cake(ctx, x0 + 230, 985, 0.6, 86);
    // door + sign
    const dx = 680;
    G.rrect(ctx, dx - 80, 860, 160, PAVE - 860, 6, { fill: '#BFD8E2', lw: 5, seed: 87 });
    G.line(ctx, [[dx + 50, 1040], [dx + 50, 1090]], { color: '#6B6F78', lw: 8, seed: 88 });
    G.rrect(ctx, dx - 60, 920, 120, 56, 6, { fill: '#FFFFFF', lw: 3, seed: 89 });
    G.text(ctx, 'BUKA', dx, 960, { size: 34, align: 'center', fam: 'Bungee', weight: 400, color: '#3DAA6A' });
    G.text(ctx, 'tutup 6:00', dx, 1010, { size: 28, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    // the shutter slams down at 6:00
    if (t >= ev.tutup) {
      const k = clamp((t - ev.tutup) / 0.06), bot = lerp(780, PAVE, k);
      G.rrect(ctx, x0 + 10, 780, x1 - x0 - 10, bot - 780, 2, { fill: '#B8BEC6', lw: 5, seed: 90 });
      for (let y = 800; y < bot - 10; y += 26) G.line(ctx, [[x0 + 14, y], [x1, y]], { color: 'rgba(0,0,0,0.25)', lw: 3, seed: 91 + y });
      if (k >= 1) { const dx = 520; G.rrect(ctx, dx - 110, 940, 220, 80, 8, { fill: '#FFFFFF', lw: 4, seed: 99 }); G.text(ctx, 'TUTUP', dx, 998, { size: 52, align: 'center', fam: 'Bungee', weight: 400, color: '#E8584A' }); }
    }
  }
  function cake(ctx, x, y, s, seed) {
    G.rrect(ctx, x - 60 * s, y - 70 * s, 120 * s, 70 * s, 10 * s, { fill: '#F6E2B8', lw: 3.5, seed });
    G.rrect(ctx, x - 64 * s, y - 84 * s, 128 * s, 22 * s, 10 * s, { fill: '#F2B6C6', lw: 3.5, seed: seed + 1 });
    G.ellipse(ctx, x, y - 100 * s, 12 * s, 12 * s, { fill: '#E8584A', lw: 3, seed: seed + 2 });
  }
  function rowCar(ctx, x, color, seed) { car(ctx, x, ROW, { s: RS, color, seed }); }

  // ---------- intruders ----------
  function moto(ctx, x, t) {
    const y = ROW, s = 0.62;
    ctx.save(); ctx.translate(x, y);
    G.ellipse(ctx, 0, 4, 160, 12, { fill: 'rgba(0,0,0,0.18)', lw: 0, seed: 300 });
    for (const wx of [-110, 110]) { G.ellipse(ctx, wx, -44, 44, 44, { fill: '#2A2320', lw: 4, seed: 301 + wx }); G.ellipse(ctx, wx, -44, 16, 16, { fill: '#B8BEC6', lw: 3, seed: 302 + wx }); }
    G.poly(ctx, [[-120, -80], [-60, -130], [60, -120], [110, -90], [70, -60], [-90, -60]], { fill: '#E8584A', lw: 4.5, seed: 305 });
    G.rrect(ctx, -90, -146, 120, 24, 10, { fill: '#2A2320', lw: 3.5, seed: 306 });
    G.line(ctx, [[90, -80], [70, -190]], { lw: 8, seed: 307 }); G.line(ctx, [[56, -192], [92, -188]], { lw: 10, seed: 308 });
    const p = { x: -20, y: -140, s, pose: 'sit', style: CAST.rider, seed: 320, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: t >= ev.moto + BEAT ? 0.9 : 0.6 };
    p.handL = [(70 - -20) / s, (-190 - -140) / s]; p.handR = [(80 - -20) / s, (-186 - -140) / s];
    if (t >= ev.moto + BEAT * 1.2 && t < T(4)) { p.gesture = 'wave'; delete p.handR; }
    Ch.person(ctx, p);
    // helmet
    const hx = -20, hy = -140 - 254 * s - 12;
    ctx.save(); ctx.beginPath(); ctx.rect(hx - 70, hy - 80, 140, 72); ctx.clip();
    G.ellipse(ctx, hx, hy - 2, 64, 64, { fill: '#F2C14E', lw: 4.5, seed: 330 }); ctx.restore();
    G.line(ctx, [[hx - 62, hy - 8], [hx + 62, hy - 8]], { lw: 5, seed: 331 });
    ctx.restore();
  }
  function motoX(t) { const a = t - (ev.moto - 0.4); if (a < 0) return null; return lerp(-260, GX, ease.outCubic(clamp(a / 0.4))); }
  function kancilX(t) { const a = t - (ev.kancil - 0.4); if (a < 0) return null; return lerp(-320, GX, ease.outCubic(clamp(a / 0.4))); }
  function kancil(ctx, x, t) {
    const face = t >= ev.kancil ? { eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.4 } : { eyes: 'normal', mouth: 'smile', brows: 'determined', look: 0.8 };
    const bob = t >= ev.kancil ? -14 * Math.exp(-(t - ev.kancil) * 8) * Math.abs(Math.cos((t - ev.kancil) * 22)) : 0;
    car(ctx, x, ROW, { s: 0.55, color: '#F29AB0', seed: 700, driver: driver(CAST.makcik, face, 360), bob });
  }
  // the Pak Cik with his plastic chair
  function chairAt(ctx, x, y, s, seed, folded = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (folded) { G.rrect(ctx, -18, -170, 36, 170, 8, { fill: '#E8584A', lw: 4, seed }); ctx.restore(); return; }
    for (const lx of [-60, 60]) G.line(ctx, [[lx, 0], [lx * 0.8, -90]], { color: '#E8584A', lw: 12, seed: seed + lx });
    G.rrect(ctx, -70, -104, 140, 22, 8, { fill: '#E8584A', lw: 4, seed: seed + 1 });
    G.rrect(ctx, -64, -230, 22, 130, 8, { fill: '#E8584A', lw: 4, seed: seed + 2 });
    G.rrect(ctx, -64, -230, 110, 60, 12, { fill: '#E8584A', lw: 4, seed: seed + 3 });
    ctx.restore();
  }
  function pakcik(ctx, t) {
    const sh = shot(t);
    if (sh !== 'shop') return;
    const ps = 0.8;
    if (t < ev.chop) { // walking in with the chair held up
      const a = clamp((t - (ev.chop - BEAT * 1.6)) / (BEAT * 1.6)); if (a <= 0) return;
      const x = lerp(-120, PX + 30, ease.outCubic(a));
      Ch.person(ctx, { x, y: ROW, s: ps, pose: 'walk', walk: x / 90, style: CAST.pakcik, seed: 400, eyes: 'normal', mouth: 'grin', brows: 'determined', look: 0.6, handR: [100, -190] });
      chairAt(ctx, x + 110, ROW - 20, 0.6, 420);
      return;
    }
    if (t < ev.kosong) {
      chairAt(ctx, PX, ROW, 0.8, 420);
      const drop = t < ev.chop + 0.12 ? -40 * (1 - (t - ev.chop) / 0.12) : 0;
      Ch.person(ctx, { x: PX + 6, y: ROW - 82 + drop, s: ps, pose: 'sit', style: CAST.pakcik, seed: 400, eyes: 'normal', mouth: 'flat', brows: 'determined', look: 0.7, gesture: 'akimbo' });
      return;
    }
    // stands up, chair folded under his arm, the spot is free
    chairAt(ctx, PX - 250, ROW - 20, 0.8, 420, true);
    Ch.person(ctx, { x: PX - 150, y: ROW, s: ps, pose: 'stand', style: CAST.pakcik, seed: 400, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.8, gesture: t < ev.mak ? 'point' : 'shrug' });
  }

  // ---------- Hafiz on foot ----------
  function hafizFoot(ctx, t) {
    const sh = shot(t);
    if (sh === 'run') {
      Ch.person(ctx, { x: 540, y: ROW, s: FS, pose: 'walk', walk: t * 9, style: CAST.hafiz, seed: 200, eyes: 'normal', mouth: 'open', brows: 'worried', look: 0.8, sweat: true, rot: 0.08 });
      return;
    }
    if (sh !== 'shop' || t < ev.freeze) return;
    const hx = (px, py) => [(px - FX) / FS, (py - PAVE) / FS];
    const p = { x: FX, y: PAVE, s: FS, pose: 'stand', style: CAST.hafiz, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'up', look: -0.8, sweat: true };
    if (t < ev.tutup) p.handL = hx(735, 1062);
    else if (t < ev.kosong) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.headRot = 0.08 * Math.exp(-(t - ev.tutup) * 6) * Math.sin((t - ev.tutup) * 30); }
    else if (t < ev.mak) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = -0.9; p.lookY = 0.3; }
    else {
      p.handR = hx(FX + 40, PAVE - 300 * FS); p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.3; p.lookY = 0.4;
      if (t >= ev.mak + BEAT * 2) { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.rot = -0.12 * ease.outCubic(clamp((t - ev.mak - BEAT * 2) / 0.3)); }
    }
    Ch.person(ctx, p);
    if (t >= ev.mak) { const [x, y] = phonePos(); G.rrect(ctx, x - 24, y - 44, 48, 84, 10, { fill: '#2A2320', lw: 4, seed: 250 }); G.rrect(ctx, x - 17, y - 36, 34, 64, 6, { fill: '#9CCBB8', lw: 0, seed: 251 }); G.ellipse(ctx, x, y + 24, 14, 13, { fill: CAST.hafiz.skin, lw: 3.5, seed: 252 });
      if (t < ev.mak + BEAT * 2) for (let i = 0; i < 2; i++) { const r = 40 + i * 22 + ((t * 5) % 1) * 12; G.line(ctx, [[x + r * 0.7, y - r * 0.7], [x + r, y], [x + r * 0.7, y + r * 0.7]], { lw: 4, seed: 253 + i }); } }
  }
  const phonePos = () => [FX + 40, PAVE - 300 * FS - 10];

  // ---------- the clock card ----------
  function clockCard(ctx, t) {
    if (t < T(1, 1) || t >= ev.freeze) return;
    let g = S.clockCard[0]; for (const e of S.clockCard) if (t >= e.t) g = e;
    const k = pop(t, Math.max(T(1, 1), g.t), 0.22) * (1 - clamp((t - ev.freeze + 0.25) / 0.25)), cx = W / 2 - 40, cy = 560;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.02);
    G.rrect(ctx, -300, -58, 600, 116, 26, { fill: '#1E2A3A', lw: 6, seed: 170 });
    G.ellipse(ctx, -236, 0, 40, 40, { fill: '#FFFFFF', lw: 4, seed: 171 });
    const mm = parseInt(g.text.split(':')[1], 10) || 0, a = (mm / 60) * Math.PI * 2 - Math.PI / 2;
    G.line(ctx, [[-236, 0], [-236 + Math.cos(a) * 30, Math.sin(a) * 30]], { lw: 5, seed: 172 }); G.line(ctx, [[-236, 0], [-236 + 6, -22]], { lw: 6, seed: 173 });
    G.text(ctx, 'Kedai tutup 6:00', -176, 14, { size: 40, fam: 'Patrick Hand', weight: 400, color: '#FFFFFF' });
    G.text(ctx, g.text, 276, 20, { size: 56, align: 'right', fam: 'Bungee', weight: 400, color: g.text === '5:59' ? '#F29AB0' : '#F9D560' });
    ctx.restore();
  }

  // ---------- one frame of the world ----------
  function world(ctx, t) {
    const sh = shot(t);
    sky(ctx);
    if (sh === 'drive') {
      const scroll = t * 520;
      street(ctx, scroll); roads(ctx, scroll);
      const cols = ['#9CC8F0', '#7FB55A', '#C7A6E0', '#E8584A', '#F6F2E8'];
      for (let i = -1; i < 5; i++) { const x = ((i * 300 - scroll) % 1800 + 1800) % 1800 - 300; rowCar(ctx, x, cols[(i + 5) % 5], 640 + i * 17); }
      car(ctx, 540, LANE, { s: HS, driver: driver(CAST.hafiz, hafizFace(t), 200), roll: t * 12, bob: -4 * Math.abs(Math.sin(t * 22)) });
      return;
    }
    if (sh === 'run') {
      const scroll = t * 900;
      street(ctx, scroll); roads(ctx, scroll);
      hafizFoot(ctx, t);
      return;
    }
    if (sh === 'gap1' || sh === 'gap2') {
      street(ctx, sh === 'gap1' ? 800 : 1700); roads(ctx, 0);
      rowCar(ctx, 60, sh === 'gap1' ? '#9CC8F0' : '#7FB55A', 650); rowCar(ctx, 760, sh === 'gap1' ? '#C7A6E0' : '#F6F2E8', 670);
      if (sh === 'gap1') { const x = motoX(t); if (x != null) moto(ctx, x, t); }
      else { const x = kancilX(t); if (x != null) kancil(ctx, x, t); }
    } else { // the cake shop
      cakeShop(ctx, t); roads(ctx, 0);
      rowCar(ctx, -60, '#E8584A', 680); rowCar(ctx, 1080, '#9CC8F0', 690);
      if (t >= ev.kosong) for (let i = 0; i < 5; i++) { const b = t * 3 + i * 1.26; G.star(ctx, PX + 40 + Math.cos(b) * 150, ROW - 120 + Math.sin(b) * 60, 16, { fill: '#F9D560' }); }
      pakcik(ctx, t);
      hafizFoot(ctx, t);
    }
    if (t < ev.run) {
      const r = roundAt(t), k = t - r.hit, dip = k > 0 ? -0.05 * Math.exp(-k * 6) * Math.cos(k * 20) : 0;
      car(ctx, hafizCarX(t), LANE, { s: HS, driver: driver(CAST.hafiz, hafizFace(t), 200), tilt: dip, roll: -clamp((t - r.t0) / (r.hit - r.t0)) * 6 });
      if (k > 0 && k < 0.6) for (let i = 0; i < 3; i++) G.line(ctx, [[1040 + i * 10, LANE - 150 - i * 40], [1080 + i * 10 + k * 60, LANE - 170 - i * 50]], { lw: 5, seed: 210 + i });
    }
  }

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
      const sh = shot(b.t0 + 0.05);
      if (b.who === 'hafiz' && sh === 'drive') { bx = 600; by = 900; tx = 520; ty = LANE - 270 - 40; }
      else if (b.who === 'hafiz' && sh === 'run') { bx = 560; by = 820; tx = 560; ty = ROW - 404 * FS - 60; }
      else if (b.who === 'hafiz') { bx = 660; by = 640; tx = FX - 20; ty = PAVE - 404 * FS - 70; }
      else if (b.who === 'rider') { bx = 400; by = 880; tx = GX - 10; ty = ROW - 140 - 254 * 0.62 - 80; }
      else if (b.who === 'makcik') { bx = 450; by = 900; tx = GX - 20; ty = ROW - 270; }
      else if (b.who === 'pakcik' && b.t0 < ev.kosong) { bx = 420; by = 860; tx = PX; ty = ROW - 82 - 254 * 0.8 - 70; }
      else if (b.who === 'pakcik') { bx = 420; by = 800; tx = PX - 150; ty = ROW - 404 * 0.8 - 70; }
      else { const [x, y] = phonePos(); bx = 560; by = 700; tx = x - 10; ty = y - 50; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.tutup - 0.15, text: 'Will he make it...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PARKING', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'PENUH!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#E8584A', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'PARKING  1', 0, 0, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'HAFIZ  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // the champion: a smug red plastic chair
    const cx = W / 2 - 20, cy = SAFE.y + 760, bob = 10 * Math.sin(t * 5), wob = 0.06 * Math.sin(t * 9);
    ctx.save(); ctx.translate(cx, cy + bob); ctx.rotate(wob);
    chairAt(ctx, 0, 0, 1.6, 480);
    for (const d of [-1, 1]) { G.ellipse(ctx, -30 + d * 34, -300, 22, 26, { fill: '#FFFFFF', lw: 4, seed: 500 + d }); G.ellipse(ctx, -30 + d * 34 + 6, -294, 9, 11, { fill: '#2A2320', lw: 0, seed: 502 + d }); G.line(ctx, [[-30 + d * 58, -338], [-30 + d * 16, -330]], { lw: 6, seed: 504 + d }); }
    G.line(ctx, [[-70, -250], [-30, -232], [14, -256]], { lw: 7, seed: 505 });
    ctx.restore();
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 290, cy - 200 + Math.sin(i * 1.05 + t * 2) * 170, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang pusing', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, '10 kali cari parking!', W / 2, SAFE.y + 1130, { size: 72, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.chop, 12], [ev.tutup, 14], [ev.kancil, 8]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, 1100); ctx.scale(z, z); ctx.translate(-W / 2, -1100);
      world(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.moto, ev.kancil, ev.chop, ev.run, ev.freeze, ev.tutup, ev.kosong, ev.mak]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      clockCard(ctx, t);
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

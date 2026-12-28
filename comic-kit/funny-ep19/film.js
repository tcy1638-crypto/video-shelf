// THE FILM: Kedai Gunting! One small barber shop, one sleepy customer in a cape, one barber who watches the football on the shop TV,
// one pair of clippers, one little brother on the waiting bench, one family photo. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const HX = 520, HS = 1.0, SEAT = 1250, HHEAD = SEAT - 254 * HS; // Haziq in the chair
  const BX = 800, BS = 1.0, BHEAD = GROUND - 404 * BS; // the barber
  const AX = 190, AS = 0.7, BENCH = 1330; // adik on the bench
  const TV = [110, 300, 790, 930];
  const Z = 1.18;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    haziq: { outfit: 'tee', shirt: '#E8A33C', sleeves: 'short', bottoms: 'pants', pants: '#3A4458', shorts: '#3A4458', skin: '#C08460', hairStyle: 'curly', hair: '#1E1A18', shoes: '#2A2320' },
    barber: { outfit: 'shirt', shirt: '#F6F2E8', sleeves: 'short', bottoms: 'pants', pants: '#2A2A38', shorts: '#2A2A38', skin: '#B07A55', hairStyle: 'short', hair: '#1E1A18', facialHair: 'mustache', build: 'broad' },
    adik: { outfit: 'tee', shirt: '#7FD08A', sleeves: 'short', bottoms: 'shorts', shorts: '#3A6EA5', skin: '#C08460', hairStyle: 'curly', hair: '#1E1A18' },
    ayah: { outfit: 'shirt', shirt: '#9CC8F0', sleeves: 'long', bottoms: 'pants', pants: '#3A4458', shorts: '#3A4458', skin: '#B07A55', hairStyle: 'bald', hair: '#1E1A18', facialHair: 'mustache' },
    mak: { outfit: 'kameez', shirt: '#B05A9A', sleeves: 'long', bottoms: 'pants', shorts: '#B05A9A', trim: '#F2C14E', hairStyle: 'hijab', hijab: '#E8A0C8', skin: '#C98A62' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.stand;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const round = (t) => { let r = null; for (const R of S.rounds) if (t >= R.t) r = R; return r; };
  const hairAt = (t) => { const r = round(t); return r ? r.hair : 'curly'; };
  const asleep = (t) => t >= ev.sleep && t < ev.freeze;

  // ---------- the shop ----------
  function shop(ctx, t) {
    ctx.fillStyle = '#CFE8E0'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    G.hatch(ctx, [-200, 600, W + 400, GROUND - 600], { color: 'rgba(40,90,80,0.06)', gap: 22 });
    G.rrect(ctx, -200, 1060, W + 400, GROUND - 1060, 0, { fill: '#F4F1EA', lw: 3, seed: 1 }); // tiled dado
    for (let i = 0; i < 14; i++) G.line(ctx, [[-200 + i * 90, 1060], [-200 + i * 90, GROUND]], { color: 'rgba(80,100,100,0.18)', lw: 2, seed: 2 + i });
    G.rrect(ctx, -200, 1052, W + 400, 14, 0, { fill: '#3D7A74', lw: 3, seed: 18 });
    // black-and-white tile floor
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#F4F1EA', lw: 4, seed: 19 });
    ctx.fillStyle = '#3A3A44';
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) ctx.fillRect(-200 + i * 90, GROUND + j * 60, 90, 60);
    // a little shelf of bottles + combs
    G.rrect(ctx, 650, 905, 140, 12, 2, { fill: '#8A5A36', lw: 3, seed: 20 });
    [[668, 40, '#6FA8DC'], [700, 56, '#E8584A'], [732, 46, '#F2C14E']].forEach(([x, h, c], i) => G.rrect(ctx, x - 12, 905 - h, 24, h, 5, { fill: c, lw: 3, seed: 21 + i }));
    if (t >= ev.siap) clippers(ctx, 765, 892, 0); // the clippers set down
    // the TV on its bracket
    G.line(ctx, [[205, 760], [205, 790]], { lw: 8, seed: 30 });
    G.rrect(ctx, TV[0], TV[2], TV[1] - TV[0], TV[3] - TV[2], 8, { fill: '#2A2320', lw: 5, seed: 31 });
    tvScreen(ctx, t);
    // the waiting bench
    G.rrect(ctx, 100, BENCH - 6, 190, 26, 6, { fill: '#B5793F', lw: 4, seed: 40 });
    for (const x of [116, 274]) G.line(ctx, [[x, BENCH + 20], [x, GROUND - 6]], { color: '#6A4428', lw: 8, seed: 41 + x });
  }
  function tvScreen(ctx, t) {
    const x0 = TV[0] + 12, x1 = TV[1] - 12, y0 = TV[2] + 12, y1 = TV[3] - 12;
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.clip();
    ctx.fillStyle = '#4FA05A'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'; ctx.fillRect(x0 + i * 42, y0, 42, y1 - y0); }
    G.line(ctx, [[(x0 + x1) / 2, y0], [(x0 + x1) / 2, y1]], { color: 'rgba(255,255,255,0.7)', lw: 3, seed: 32 });
    G.rrect(ctx, x0 - 4, (y0 + y1) / 2 - 26, 22, 52, 0, { fill: null, lw: 3, color: '#FFFFFF', seed: 33 }); // goal on the left
    let flash = null;
    for (const R of S.rounds) {
      const a = t - (R.t - BEAT * 2);
      if (a >= 0 && t < R.t) { // the ball runs at the goal
        const u = a / (BEAT * 2);
        const bx = lerp(x1 - 30, x0 + 10, ease.inQuad(u)), by = (y0 + y1) / 2 + Math.sin(u * 6) * 12;
        G.ellipse(ctx, bx, by, 7, 7, { fill: '#FFFFFF', lw: 2, seed: 34 });
        for (let k = 0; k < 2; k++) G.ellipse(ctx, bx + 26 + k * 20, by - 10 + k * 16, 6, 10, { fill: k ? '#F2C14E' : '#E8584A', lw: 2, seed: 35 + k });
      }
      if (t >= R.t && t < R.t + BEAT * 3) flash = R;
    }
    if (!flash) for (let k = 0; k < 4; k++) G.ellipse(ctx, x0 + 30 + ((k * 47 + t * 20) % 140), y0 + 25 + k * 24, 6, 10, { fill: k % 2 ? '#F2C14E' : '#E8584A', lw: 2, seed: 37 + k });
    ctx.restore();
    if (flash) G.text(ctx, flash.tv, (TV[0] + TV[1]) / 2, (TV[2] + TV[3]) / 2 + 16, { size: flash.lvl === 3 ? 50 : 36, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560', stroke: '#2A2320', strokeW: 6 });
  }

  // ---------- props ----------
  function clippers(ctx, x, y, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    G.rrect(ctx, -16, -50, 32, 80, 12, { fill: '#5A5A66', lw: 4, seed: 800 });
    G.rrect(ctx, -18, -60, 36, 14, 3, { fill: '#B8C2C8', lw: 3, seed: 801 });
    for (let i = 0; i < 4; i++) G.line(ctx, [[-14 + i * 9, -60], [-14 + i * 9, -66]], { lw: 2.5, seed: 802 + i });
    ctx.restore();
  }
  function handMirror(ctx, x, y) {
    G.line(ctx, [[x, y + 70], [x, y + 140]], { color: '#6A4428', lw: 12, seed: 810 });
    G.rrect(ctx, x - 50, y - 70, 100, 140, 10, { fill: '#BFE0F2', lw: 6, color: '#8A5A36', seed: 811 });
    G.line(ctx, [[x - 30, y - 40], [x + 10, y - 60]], { color: 'rgba(255,255,255,0.9)', lw: 6, seed: 812 });
    G.line(ctx, [[x - 30, y - 10], [x + 30, y - 46]], { color: 'rgba(255,255,255,0.7)', lw: 4, seed: 813 });
  }
  // clipper position over time (world)
  function clipPos(t) {
    const side = [HX + 92, HHEAD - 46];
    for (const R of S.rounds) {
      const a = t - R.t;
      if (a >= -0.16 && a < 0.16) { const u = (a + 0.16) / 0.32, ang = lerp(-0.2, Math.PI + 0.3, ease.inOutQuad(u)); return [HX + Math.cos(ang) * 95, HHEAD - 40 - Math.sin(ang) * 85, -ang + Math.PI / 2]; }
      if (a >= 0.16 && a < 0.6) { const u = ease.outCubic((a - 0.16) / 0.44); const ang = Math.PI + 0.3; return [lerp(HX + Math.cos(ang) * 95, side[0], u), lerp(HHEAD - 40 - Math.sin(ang) * 85, side[1], u), lerp(-ang + Math.PI / 2, 0.3, u)]; }
    }
    if (t >= ev.r3 + 0.6 && t < ev.siap) return [BX - 70, 860 + 20 * Math.sin(t * 16), 0.2]; // cheering with them in the air
    return [side[0] + 6 * Math.sin(t * 22), side[1] + 4 * Math.cos(t * 17), 0.3];
  }
  function hairBits(ctx, t) {
    for (const R of S.rounds) {
      for (let i = 0; i < 9 + R.lvl * 3; i++) {
        const a = t - R.t, dir = G.rnd(i, R.lvl) < 0.5 ? -1 : 1;
        const x0 = HX + (G.rnd(i, R.lvl + 4) - 0.5) * 120, y0 = HHEAD - 70 - G.rnd(i, R.lvl + 8) * 40;
        const x1 = HX + dir * (90 + G.rnd(i, R.lvl + 12) * 160), y1 = GROUND - 6 - G.rnd(i, R.lvl + 16) * 10;
        if (a < 0) continue;
        const u = clamp(a / 0.7);
        const x = lerp(x0, x1, u), y = lerp(y0, y1, u) - 120 * Math.sin(Math.PI * u) * (1 - u * 0.5);
        G.ellipse(ctx, x, y, 12 + (i % 3) * 3, 8, { fill: CAST.haziq.hair, lw: 0, seed: 820 + i });
      }
    }
  }
  function chairBack(ctx) {
    G.rrect(ctx, HX - 105, SEAT - 290, 210, 300, 30, { fill: '#B5463E', lw: 5, seed: 60, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14 } });
    G.rrect(ctx, HX - 70, SEAT - 340, 140, 60, 20, { fill: '#9C3A33', lw: 4, seed: 61 }); // headrest
  }
  function chairFront(ctx) {
    G.rrect(ctx, HX - 125, SEAT - 20, 250, 60, 18, { fill: '#9C3A33', lw: 5, seed: 62 });
    G.rrect(ctx, HX - 14, SEAT + 40, 28, GROUND - SEAT - 60, 4, { fill: '#B8C2C8', lw: 4, seed: 63 });
    G.ellipse(ctx, HX, GROUND - 14, 110, 16, { fill: '#8E9AA2', lw: 4, seed: 64 });
    G.rrect(ctx, HX - 90, SEAT + 168, 180, 16, 6, { fill: '#B8C2C8', lw: 4, seed: 65 }); // footrest
  }
  function cape(ctx, t) {
    const sq = 1 + 0.04 * Math.sin(t * 3);
    G.poly(ctx, [[HX - 58, SEAT - 176], [HX + 58, SEAT - 176], [HX + 182, SEAT + 70 * sq], [HX - 182, SEAT + 70 * sq]], { fill: '#9CC8F0', lw: 5, seed: 70, hatch: { color: 'rgba(30,60,90,0.12)', gap: 16 } });
    for (const u of [-0.5, 0, 0.5]) G.line(ctx, [[HX + u * 80, SEAT - 160], [HX + u * 250, SEAT + 64]], { color: '#6FA8DC', lw: 4, seed: 71 + u * 4 });
    G.ellipse(ctx, HX, SEAT - 176, 62, 12, { fill: '#F6F2E8', lw: 4, seed: 74 }); // collar
  }

  // ---------- people ----------
  function haziq(ctx, t) {
    const p = { x: HX, y: SEAT, s: HS, pose: 'sit', style: { ...CAST.haziq, hairStyle: hairAt(t) }, seed: 500, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.4 };
    if (asleep(t)) { p.eyes = 'closed'; p.mouth = 'sleep'; p.headRot = 0.08 * Math.sin(t * 1.5); }
    for (const R of S.rounds) if (t >= R.t && t < R.t + 0.5) p.sy = 1 - 0.05 * Math.exp(-(t - R.t) * 8);
    if (frozen(t)) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'neutral'; p.look = 0.8; p.headRot = 0; }
    if (t >= ev.stand) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.sweat = true; p.look = 0.8; p.sy = 1 - 0.06 * Math.exp(-(t - ev.stand) * 8); }
    if (t >= ev.kawan) { p.look = -0.8; p.mouth = 'open'; p.brows = 'worried'; }
    Ch.person(ctx, p);
    if (t >= ev.stand && t < ev.stand + 1.6) G.star(ctx, HX + 40, HHEAD - 70, 22 * pop(t, ev.stand, 0.2) * (1 - clamp((t - ev.stand - 1.2) / 0.4)), { fill: '#FFFFFF' });
    if (asleep(t)) for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - u; G.text(ctx, 'z', HX - 110 - u * 40, HHEAD - 60 - u * 120, { size: 30 + i * 8, align: 'center', fam: 'Bungee', weight: 400, color: '#3D7A9C' }); ctx.restore(); }
  }
  function barber(ctx, t) {
    const p = { x: BX, y: GROUND, s: BS, pose: 'stand', style: CAST.barber, seed: 600, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.8 };
    const toLocal = (px, py) => [(px - BX) / BS, (py - GROUND) / BS];
    let hold = 'clip';
    if (t < ev.sleep) { p.look = -0.4; p.handL = toLocal(HX + 140, HHEAD + 40); }
    for (const R of S.rounds) {
      const a = t - R.t;
      if (a >= -BEAT * 2 && a < 0) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
      if (a >= 0 && a < BEAT * 3) { p.eyes = R.lvl === 3 ? 'happy' : 'wide'; p.mouth = R.lvl === 1 ? 'o' : 'grin'; p.brows = 'up'; p.y = GROUND - 50 * R.lvl * Math.max(0, Math.sin(Math.PI * clamp(a / 0.4))); p.sy = 1 + 0.06 * Math.exp(-a * 6); }
    }
    if (t >= ev.r3 + 0.6 && t < ev.siap) { p.eyes = 'happy'; p.mouth = 'grin'; p.handR = [70, -500]; }
    if (t >= ev.siap) { hold = 'mirror'; p.look = -0.4; p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; }
    if (t >= ev.stand) { p.eyes = 'normal'; p.mouth = 'smirk'; p.sweat = true; }
    if (t >= ev.kawan) { p.eyes = 'happy'; p.mouth = 'grin'; p.sweat = false; }
    const cp = clipPos(t), MP = [HX + 135, 1050];
    if (t >= ev.sleep && hold === 'clip') p.handL = toLocal(cp[0] + 10, cp[1] + 30 - (p.y - GROUND));
    if (hold === 'mirror') p.handL = toLocal(MP[0] + 4, MP[1] + 110);
    const y0 = p.y; p.y = y0;
    Ch.person(ctx, p);
    if (t >= ev.sleep && hold === 'clip') clippers(ctx, cp[0], cp[1], cp[2]);
    if (hold === 'mirror') handMirror(ctx, MP[0], MP[1]);
  }
  function adik(ctx, t) {
    const standing = t >= ev.kawan;
    const p = { x: standing ? 300 : AX, y: standing ? GROUND : BENCH, s: AS, pose: standing ? 'stand' : 'sit', style: { ...CAST.adik }, seed: 700, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.6 };
    if (!standing) { p.look = t >= ev.stand ? 0.8 : -0.5; if (t >= ev.stand) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; } }
    if (standing) { const a = t - ev.kawan; p.eyes = 'happy'; p.mouth = 'grin'; p.gesture = 'cheer'; p.look = 0.7; p.y = GROUND - 60 * Math.max(0, Math.sin(Math.PI * clamp(a / 0.35))); }
    Ch.person(ctx, p);
  }

  // ---------- the family photo ----------
  function photo(ctx, t) {
    if (t < ev.smug) return;
    ctx.fillStyle = 'rgba(20,10,30,0.45)'; ctx.fillRect(0, 0, W, H);
    const k = pop(t, ev.smug, 0.3);
    ctx.save(); ctx.translate(W / 2 - 20, 930); ctx.rotate(-0.04); ctx.scale(k, k);
    G.rrect(ctx, -320, -330, 640, 700, 10, { fill: '#FFFFFF', lw: 5, seed: 900 });
    ctx.save(); ctx.beginPath(); ctx.rect(-290, -300, 580, 540); ctx.clip();
    ctx.fillStyle = '#F2D6A8'; ctx.fillRect(-290, -300, 580, 540);
    G.hatch(ctx, [-290, -300, 580, 540], { color: 'rgba(120,80,30,0.08)', gap: 16 });
    const gy = 230, s = 0.62;
    const ppl = [[-200, CAST.ayah, 'grin', 'happy', s], [-70, CAST.mak, 'open', 'happy', s * 0.95], [70, { ...CAST.haziq, hairStyle: 'bald' }, 'grin', 'happy', s * 0.92], [200, { ...CAST.adik, hairStyle: 'bald' }, 'grin', 'happy', s * 0.75]];
    ppl.forEach(([x, st, mo, ey, sc], i) => Ch.person(ctx, { x, y: gy, s: sc, pose: 'stand', style: st, seed: 950 + i * 20, eyes: ey, mouth: mo, brows: 'neutral', look: 0, gesture: i === 3 ? 'thumbsUp' : null, blush: i === 1 ? 0.6 : 0 }));
    for (const [x, sc] of [[-200, s], [70, s * 0.92], [200, s * 0.75]]) G.star(ctx, x + 30 * sc, gy - 470 * sc, 14, { fill: '#FFFFFF' }); // shiny heads
    ctx.restore();
    G.text(ctx, 'Gambar Keluarga', 0, 320, { size: 52, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#2A2320' });
    ctx.restore();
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
      const size = 46, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'haziq') { bx = 400; by = 600; [tx, ty] = toScreen(HX - 30, HHEAD - (hairAt(b.t0) === 'curly' ? 130 : 95)); }
      else if (b.who === 'adik') { bx = 430; by = 600; [tx, ty] = toScreen(310, GROUND - 404 * AS - 70); }
      else { bx = 690; by = 600; [tx, ty] = toScreen(BX - 20, BHEAD - 90); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.stand - 0.15, text: '"Just a trim"...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'KEDAI', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'GUNTING!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'TUKANG GUNTING  1', 0, 0, { size: 84, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'HAZIQ  0', 0, 140, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // a smug pair of clippers mascot
    const cx = W / 2, cy = SAFE.y + 650 + 8 * Math.sin(t * 5);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.08 * Math.sin(t * 3));
    G.rrect(ctx, -110, -200, 220, 400, 70, { fill: '#5A5A66', lw: 6, seed: 930 });
    G.rrect(ctx, -125, -250, 250, 70, 10, { fill: '#B8C2C8', lw: 5, seed: 931 });
    for (let i = 0; i < 8; i++) G.line(ctx, [[-110 + i * 31, -250], [-110 + i * 31, -280]], { lw: 5, seed: 932 + i });
    G.ellipse(ctx, -45, -60, 24, 20, { fill: '#FFFFFF', lw: 4, seed: 940 }); G.ellipse(ctx, 45, -60, 24, 20, { fill: '#FFFFFF', lw: 4, seed: 941 });
    G.ellipse(ctx, -40, -56, 9, 9, { fill: '#2A2320', lw: 0, seed: 942 }); G.ellipse(ctx, 50, -56, 9, 9, { fill: '#2A2320', lw: 0, seed: 943 });
    G.line(ctx, [[-72, -78], [-22, -70]], { lw: 6, seed: 944 }); G.line(ctx, [[22, -70], [72, -78]], { lw: 6, seed: 945 });
    G.line(ctx, [[-40, 20], [0, 36], [46, 12]], { lw: 6, seed: 946 });
    ctx.restore();
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 300, cy + Math.sin(i * 1.05 + t * 2) * 250, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 950 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'selalu tidur masa gunting!', W / 2, SAFE.y + 1130, { size: 62, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.r1, 6], [ev.r2, 10], [ev.r3, 16], [ev.stand, 10], [ev.kawan, 8]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      shop(ctx, t);
      adik(ctx, t);
      chairBack(ctx);
      haziq(ctx, t);
      chairFront(ctx);
      cape(ctx, t);
      barber(ctx, t);
      hairBits(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      photo(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.r1, 0.5], [ev.r2, 0.5], [ev.r3, 0.6], [ev.siap, 0.4], [ev.freeze, 0.5], [ev.stand, 0.6], [ev.kawan, 0.5], [ev.smug, 0.95]]) if (t >= e) flash += k * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

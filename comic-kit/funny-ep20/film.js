// THE FILM: Bakar Satay! One backyard at dusk on New Year's Eve, one barrel grill of wet charcoal that only smokes, three fans (paper,
// woven, electric), a fence, a neighbour whose grill really glows, a plate of real satay and midnight fireworks. Pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const RX = 290, RS = 1.0, RHEAD = GROUND - 404 * RS; // Rizal
  const JX = 875, JS = 0.92, JHEAD = GROUND - 404 * JS; // Pak Cik next door
  const GX = 630, GT = 1150; // the grill and its grate
  const EX = 455; // the electric stand fan
  const FENCE = 795, FTOP = 1120;
  const Z = 1.15;
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    rizal: { outfit: 'tee', shirt: '#E8584A', sleeves: 'short', bottoms: 'pants', pants: '#3A4458', shorts: '#3A4458', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', shoes: '#2A2320' },
    jiran: { outfit: 'shirt', shirt: '#7FB86A', sleeves: 'short', bottoms: 'pants', pants: '#4A4A58', shorts: '#4A4A58', skin: '#B07A55', hairStyle: 'short', hair: '#9A9A9A', facialHair: 'mustache', glasses: 'round', build: 'broad' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.stand;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const round = (t) => { let r = null; for (const R of S.rounds) if (t >= R.t) r = R; return r; };
  const lvl = (t) => { const r = round(t); return r ? r.lvl : 0; };
  const jiranOn = (t) => t >= ev.jiran;
  const night = (t) => ease.inOutQuad(clamp((t - ev.siap) / (ev.smug - ev.siap)));
  const mix = (a, b, u) => { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], u))).join(',')})`; };

  // ---------- the backyard ----------
  function yard(ctx, t) {
    const n = night(t);
    const g = ctx.createLinearGradient(0, 0, 0, 1100);
    g.addColorStop(0, mix('#3E4A86', '#141A3A', n)); g.addColorStop(0.6, mix('#C9739A', '#2A2F5A', n)); g.addColorStop(1, mix('#F2A65A', '#3A3A6A', n));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    for (let i = 0; i < 18; i++) { ctx.save(); ctx.globalAlpha = 0.3 + 0.6 * n; G.star(ctx, -100 + G.rnd(i, 1) * (W + 200), 200 + G.rnd(i, 2) * 500, 5 + G.rnd(i, 3) * 4, { fill: '#FFF6D8' }); ctx.restore(); }
    // terrace roofs in the distance
    for (let i = 0; i < 6; i++) { const x = -160 + i * 230; G.poly(ctx, [[x, 960], [x + 115, 885], [x + 230, 960]], { fill: mix('#8A4A4E', '#3A2A3E', n), lw: 4, seed: 10 + i }); G.rrect(ctx, x + 12, 960, 206, 140, 0, { fill: mix('#E8D6C0', '#5A5670', n), lw: 4, seed: 20 + i }); G.rrect(ctx, x + 90, 1000, 46, 46, 3, { fill: '#F9D98A', lw: 3, seed: 30 + i }); }
    // grass
    G.rrect(ctx, -200, GROUND - 12, W + 400, 600, 0, { fill: mix('#7FB86A', '#3E6A4A', n), lw: 4, seed: 40 });
    for (let i = 0; i < 26; i++) G.line(ctx, [[-180 + i * 55, GROUND + 30 + (i % 3) * 40], [-176 + i * 55, GROUND + 14 + (i % 3) * 40]], { color: 'rgba(30,70,30,0.35)', lw: 3, seed: 41 + i });
  }
  function jiranGlow(ctx, t) { // Pak Cik's grill behind the fence really burns
    if (!jiranOn(t)) return;
    const k = clamp((t - ev.jiran) / 0.4);
    ctx.save(); ctx.globalAlpha = 0.55 * k;
    const g = ctx.createRadialGradient(1010, FTOP, 10, 1010, FTOP, 170); g.addColorStop(0, '#FFB24A'); g.addColorStop(1, 'rgba(255,140,60,0)');
    ctx.fillStyle = g; ctx.fillRect(820, FTOP - 180, 400, 260); ctx.restore();
    for (let i = 0; i < 5; i++) { const u = ((t * 0.8 + i / 5) % 1); ctx.save(); ctx.globalAlpha = k * (1 - u); G.ellipse(ctx, 990 + Math.sin(i * 2 + t * 3) * 30, FTOP - 10 - u * 120, 4, 4, { fill: '#FFD27A', lw: 0, seed: 50 + i }); ctx.restore(); }
  }
  function fence(ctx) {
    for (let i = 0; i < 8; i++) { const x = FENCE + i * 62; G.poly(ctx, [[x, FTOP + 14], [x + 28, FTOP - 6], [x + 56, FTOP + 14], [x + 56, GROUND + 10], [x, GROUND + 10]], { fill: '#C08A52', lw: 4, seed: 60 + i, hatch: { color: 'rgba(80,40,10,0.1)', gap: 12 } }); }
    for (const y of [FTOP + 60, GROUND - 80]) G.rrect(ctx, FENCE - 6, y, 520, 18, 3, { fill: '#9C6A3A', lw: 3, seed: 70 + y });
  }

  // ---------- props ----------
  function satay(ctx, x, y, rot, cooked, seed, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.line(ctx, [[0, 0], [0, -120]], { color: '#D8B27A', lw: 4, seed });
    for (let i = 0; i < 4; i++) G.rrect(ctx, -11, -112 + i * 22, 22, 18, 7, { fill: cooked ? (i % 2 ? '#8A4A24' : '#A55A2A') : (i % 2 ? '#F2A0A8' : '#E8888E'), lw: 3, seed: seed + 1 + i });
    ctx.restore();
  }
  function grill(ctx, t) {
    for (const dx of [-90, 90]) G.line(ctx, [[GX + dx, GT + 80], [GX + dx * 1.3, GROUND - 6]], { color: '#2A2320', lw: 9, seed: 100 + dx });
    G.shape(ctx, (() => { const p = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI; p.push([GX + Math.cos(a) * 130, GT + Math.sin(a) * 100]); } return p; })(), { fill: '#3A3A44', lw: 5, seed: 102, closed: true, hatch: { color: 'rgba(255,255,255,0.06)', gap: 12 } });
    for (let i = 0; i < 7; i++) G.ellipse(ctx, GX - 90 + i * 30, GT - 4 + (i % 2) * 6, 18, 11, { fill: '#6A6A72', lw: 3, seed: 104 + i }); // cold grey charcoal
    G.line(ctx, [[GX - 134, GT - 10], [GX + 134, GT - 10]], { color: '#8E9AA2', lw: 6, seed: 112 });
    if (t < ev.siap) for (let i = 0; i < 5; i++) satay(ctx, GX - 80 + i * 40, GT - 6, Math.PI / 2 * 0.9 + 0.05 * (i % 2), false, 120 + i * 10, 0.75);
  }
  function handFan(ctx, x, y, rot, big) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    if (!big) {
      G.line(ctx, [[0, 0], [0, -30]], { color: '#6A4428', lw: 6, seed: 200 });
      const p = [[0, -20]]; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 - 0.8 + (i / 10) * 1.6; p.push([Math.cos(a) * 80, -20 + Math.sin(a) * 80]); }
      G.poly(ctx, p, { fill: '#F9D560', lw: 4, seed: 201 });
      for (let i = 1; i < 6; i++) { const a = -Math.PI / 2 - 0.8 + (i / 6) * 1.6; G.line(ctx, [[0, -20], [Math.cos(a) * 78, -20 + Math.sin(a) * 78]], { color: '#C9962A', lw: 2.5, seed: 202 + i }); }
    } else {
      G.line(ctx, [[0, 0], [0, -50]], { color: '#6A4428', lw: 8, seed: 210 });
      G.rrect(ctx, -80, -210, 160, 165, 30, { fill: '#D8B27A', lw: 5, seed: 211, hatch: { color: 'rgba(120,80,30,0.3)', gap: 12 } });
      G.rrect(ctx, -80, -210, 160, 165, 30, { fill: null, lw: 7, color: '#8A5A36', seed: 212 });
    }
    ctx.restore();
  }
  function standFan(ctx, t) {
    if (t < ev.fan) return;
    const k = pop(t, ev.fan, 0.3), on = t >= ev.r3;
    ctx.save(); ctx.translate(EX, GROUND); ctx.scale(k, k); ctx.translate(-EX, -GROUND);
    G.ellipse(ctx, EX, GROUND - 8, 60, 14, { fill: '#B8C2C8', lw: 4, seed: 300 });
    G.line(ctx, [[EX, GROUND - 10], [EX, 1190]], { color: '#8E9AA2', lw: 12, seed: 301 });
    G.rrect(ctx, EX - 46, 1150, 36, 60, 12, { fill: '#9CC8F0', lw: 4, seed: 302 }); // motor
    const cx = EX + 10, cy = 1170;
    G.ellipse(ctx, cx, cy, 34, 72, { fill: 'rgba(220,235,245,0.6)', lw: 5, seed: 303 });
    const spin = on ? (t - ev.r3) * 40 : 0.4;
    for (let i = 0; i < 3; i++) { const a = spin + i * 2.094; G.line(ctx, [[cx, cy], [cx + Math.cos(a) * 12, cy + Math.sin(a) * 60]], { color: '#6FA8DC', lw: on ? 10 : 14, seed: 304 + i }); }
    for (const u of [-0.5, 0, 0.5]) G.line(ctx, [[cx - 30, cy + u * 120], [cx + 30, cy + u * 120]], { color: 'rgba(80,90,100,0.5)', lw: 2, seed: 308 + u * 4 });
    ctx.restore();
    if (on && t < ev.siap) for (let i = 0; i < 4; i++) { const u = ((t - ev.r3) * 3 + i / 4) % 1; G.line(ctx, [[cx + 50 + u * 120, cy - 50 + i * 30], [cx + 90 + u * 120, cy - 50 + i * 30]], { color: 'rgba(255,255,255,0.8)', lw: 4, seed: 312 + i }); }
  }
  function cloud(ctx, x, y, r, a, seed, dark) {
    if (a <= 0.01 || r <= 1) return;
    ctx.save(); ctx.globalAlpha = Math.min(1, a);
    for (let i = 0; i < 6; i++) { const ang = i * 1.05 + G.rnd(seed, i) * 0.5, d = r * 0.55; G.ellipse(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d * 0.7, r * (0.55 + G.rnd(seed, i + 9) * 0.2), r * (0.5 + G.rnd(seed, i + 19) * 0.15), { fill: dark ? '#8A8A94' : '#B4B4BC', lw: 3, color: '#5A5A66', seed: seed + i }); }
    G.ellipse(ctx, x, y, r * 0.7, r * 0.6, { fill: dark ? '#9A9AA2' : '#C8C8CE', lw: 0, seed: seed + 8 });
    ctx.restore();
  }
  function smoke(ctx, t) {
    // the wet charcoal smoulders from frame one
    if (t < ev.siap) for (let i = 0; i < 3; i++) { const u = ((t * 0.5 + i / 3) % 1); cloud(ctx, GX - 20 + Math.sin(u * 5 + i) * 30, GT - 40 - u * 220, 16 + u * 26, 0.7 * (1 - u), 400 + i * 10); }
    // round 1: a puff straight into his face
    { const a = t - ev.r1; if (a >= 0 && a < 1.4) { const u = ease.outCubic(clamp(a / 0.2)); cloud(ctx, lerp(GX - 80, RX + 30, u), lerp(GT - 30, RHEAD + 10, u), lerp(50, 115, u), 1 - clamp((a - 0.5) / 0.9), 440, false); } }
    // round 2: he vanishes in a cloud
    { const a = t - ev.r2; if (a >= 0 && a < 1.7) { const u = ease.outCubic(clamp(a / 0.22)); cloud(ctx, lerp(GX - 80, RX + 40, u), lerp(GT - 30, RHEAD + 50, u), lerp(80, 250, u), 1 - clamp((a - 0.55) / 1.1), 460, true); } }
    // round 3: the stand fan rolls a river of smoke over the fence onto Pak Cik
    { const a = t - ev.r3; if (a >= 0 && a < ev.siap - ev.r3 + 0.6) for (let i = 0; i < 9; i++) { const ph = (a * 1.1 + i / 9); if (ph < 1.0 * (i / 9) + 0.02 && a < 0.4) continue; const u = ph % 1; const x = GX - 40 + u * 560, y = GT - 70 - u * 150; cloud(ctx, x, y, 50 + u * 70, (1 - clamp((a - (ev.siap - ev.r3 - 0.1)) / 0.7)) * (0.95 - 0.3 * u), 480 + i * 10, i % 2); } }
  }
  function soot(ctx, t) {
    const n = lvl(t) >= 2 ? 7 : lvl(t) >= 1 ? 3 : 0;
    const spots = [[-34, 24], [30, 32], [-6, -44], [50, 8], [-52, 6], [12, 46], [-22, 48]];
    for (let i = 0; i < n; i++) G.ellipse(ctx, RX + 10 + spots[i][0], RHEAD + spots[i][1], 9 + (i % 2) * 4, 7, { fill: 'rgba(40,36,40,0.7)', lw: 0, seed: 500 + i });
  }

  // ---------- people ----------
  function fanHand(t) { // where his right hand is while fanning
    const R = S.rounds.find((r) => r.lvl < 3 && t >= r.t - BEAT * 2.2 && t < r.t + BEAT * 1.5);
    if (!R) return null;
    const flap = Math.sin((t - R.t) / (BEAT * 0.5) * Math.PI) * (R.lvl === 2 ? 46 : 30);
    return { x: GX - 170, y: GT - 30 + flap, rot: 1.2 + flap / 120, big: R.lvl === 2 };
  }
  function rizal(ctx, t) {
    const p = { x: RX, y: GROUND, s: RS, pose: 'stand', style: { ...CAST.rizal, hairStyle: lvl(t) >= 2 ? 'curly' : 'short' }, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6 };
    const toLocal = (px, py) => [(px - RX) / RS, (py - GROUND) / RS];
    const fh = fanHand(t);
    if (fh) { p.handR = toLocal(fh.x - 10, fh.y + 10); p.eyes = 'normal'; p.mouth = 'grin'; p.brows = 'determined'; }
    for (const R of S.rounds) {
      const a = t - R.t;
      if (R.lvl < 3 && a >= 0 && a < BEAT * 3) { p.eyes = 'closed'; p.mouth = 'o'; p.brows = 'worried'; p.sy = 1 - 0.05 * Math.exp(-a * 8); }
    }
    if (t >= ev.fan && t < ev.r3 + BEAT) { p.handR = toLocal(EX - 20, 1140); p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; }
    if (t >= ev.r3 + BEAT && t < ev.siap) { p.gesture = 'cheer'; p.eyes = 'happy'; p.mouth = 'grin'; }
    let hold = null;
    if (t >= ev.siap && t < ev.kawan) { hold = 'raw'; p.handR = [100, -300]; p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.look = 0.3; }
    if (frozen(t)) { p.eyes = 'normal'; p.mouth = 'flat'; p.look = 0.7; }
    if (t >= ev.stand) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.sweat = true; p.sy = 1 - 0.06 * Math.exp(-(t - ev.stand) * 8); }
    if (t >= ev.kawan) { p.eyes = 'wide'; p.mouth = 'open'; p.look = 0.9; p.sweat = false; }
    if (t >= ev.smug) { hold = 'cooked'; p.handR = [100, -300]; p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.handL = null; p.look = 0.5; }
    Ch.person(ctx, p);
    soot(ctx, t);
    if (fh && (t < ev.fan || t >= ev.r3 + BEAT)) handFan(ctx, fh.x, fh.y, fh.rot, fh.big);
    if (hold) for (let i = 0; i < (hold === 'raw' ? 5 : 2); i++) satay(ctx, RX + 100 + i * 6, GROUND - 300 + 14, 0.25 + i * 0.12, hold === 'cooked', 600 + i * 10, 0.85);
  }
  function jiran(ctx, t) {
    if (!jiranOn(t)) return;
    const k = clamp((t - ev.jiran) / 0.3);
    const p = { x: JX, y: GROUND + (1 - ease.outBack(k, 2)) * 300, s: JS, pose: 'stand', style: CAST.jiran, seed: 700, eyes: 'normal', mouth: 'smile', brows: 'up', look: -0.7 };
    const toLocal = (px, py) => [(px - JX) / JS, (py - GROUND) / JS];
    if (t >= ev.r3 && t < ev.siap + 0.4) { p.eyes = 'closed'; p.mouth = 'o'; p.brows = 'worried'; p.sweat = true; }
    if (t >= ev.siap + 0.4) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'neutral'; }
    if (t >= ev.stand) { p.eyes = 'happy'; p.mouth = 'smirk'; }
    if (t >= ev.kawan) { p.eyes = 'happy'; p.mouth = 'grin'; p.handL = toLocal(PLATE[0] + 10, PLATE[1] + 20); }
    if (t >= ev.smug) { p.gesture = 'cheer'; p.handL = null; }
    Ch.person(ctx, p);
  }
  const PLATE = [735, 1080];
  function plate(ctx, t) {
    if (t < ev.kawan || t >= ev.smug) return;
    const k = pop(t, ev.kawan, 0.25), [x, y] = PLATE;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    for (let i = 0; i < 5; i++) satay(ctx, -50 + i * 25, -6, -0.25 + i * 0.12, true, 650 + i * 10, 0.7);
    G.ellipse(ctx, 0, 0, 85, 16, { fill: '#F6F2E8', lw: 4, seed: 640 });
    for (let i = 0; i < 3; i++) { const u = ((t * 0.9 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - u; G.line(ctx, [[-30 + i * 30, -110 - u * 60], [-24 + i * 30, -130 - u * 60], [-30 + i * 30, -150 - u * 60]], { color: '#FFFFFF', lw: 4, seed: 660 + i }); ctx.restore(); }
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
      let bx, by = 600, tx, ty;
      if (b.who === 'jiran') { bx = 690; [tx, ty] = toScreen(JX - 20, JHEAD - 90); }
      else { bx = 390; [tx, ty] = toScreen(RX + 20, RHEAD - (b.t0 >= ev.r2 ? 110 : 90)); }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.stand - 0.15, text: '"Is it cooked"...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'BAKAR', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'SATAY!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2A65A', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'ASAP  1', 0, 0, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#B8B8C0' });
    G.text(ctx, 'RIZAL  0', 0, 140, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // a smug smoke-cloud mascot
    const cx = W / 2, cy = SAFE.y + 640 + 8 * Math.sin(t * 5);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(0.06 * Math.sin(t * 3));
    cloud(ctx, 0, 0, 200, 1, 930, false);
    G.ellipse(ctx, -55, -20, 26, 22, { fill: '#FFFFFF', lw: 4, seed: 940 }); G.ellipse(ctx, 55, -20, 26, 22, { fill: '#FFFFFF', lw: 4, seed: 941 });
    G.ellipse(ctx, -50, -16, 10, 10, { fill: '#2A2320', lw: 0, seed: 942 }); G.ellipse(ctx, 60, -16, 10, 10, { fill: '#2A2320', lw: 0, seed: 943 });
    G.line(ctx, [[-84, -40], [-30, -32]], { lw: 6, seed: 944 }); G.line(ctx, [[30, -32], [84, -40]], { lw: 6, seed: 945 });
    G.line(ctx, [[-46, 50], [0, 66], [52, 40]], { lw: 6, seed: 946 });
    ctx.restore();
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 320, cy + Math.sin(i * 1.05 + t * 2) * 260, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 950 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'selalu jadi tukang bakar!', W / 2, SAFE.y + 1130, { size: 62, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.r1, 6], [ev.r2, 10], [ev.r3, 16], [ev.stand, 10], [ev.kawan, 8], [ev.smug, 8]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      yard(ctx, t);
      jiranGlow(ctx, t);
      jiran(ctx, t);
      fence(ctx);
      grill(ctx, t);
      rizal(ctx, t);
      standFan(ctx, t);
      smoke(ctx, t);
      plate(ctx, t);
      ctx.restore();
      if (t >= ev.smug - 0.5) for (const f of S.fireworks) G.firework(ctx, f, t, f.x, f.y, 1);
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const [e, k] of [[ev.r1, 0.5], [ev.r2, 0.5], [ev.r3, 0.6], [ev.siap, 0.4], [ev.freeze, 0.5], [ev.stand, 0.6], [ev.kawan, 0.5], [ev.smug, 0.7]]) if (t >= e) flash += k * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

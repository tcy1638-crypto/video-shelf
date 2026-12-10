// THE FILM: Durian Jiran. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1500;
  const SC = 1.3;

  const CAST = {
    makcik: { outfit: 'kameez', shirt: '#6B4E8A', bottoms: 'shalwar', shorts: '#6B4E8A', hairStyle: 'hijab', hijab: '#2F7D6D', skin: '#C98A62', build: 'broad', shoes: '#F4F1EA' },
    joe: { outfit: 'shirt', shirt: '#E07A5F', collar: '#F6F0E2', bottoms: 'pants', pants: '#3A3A44', skin: '#B97D55', hairStyle: 'short', hair: '#2A2320', facialHair: 'stubble', build: 'broad', shoes: '#2A2A2A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.sedap;
  const JX = 200, MX = 780, TABLE = { x: 490, y: GROUND - 110 };

  function house(ctx, x, y, w, h, col, seed) {
    G.rrect(ctx, x, y, w, h, 4, { fill: col, lw: 4, seed, hatch: { color: 'rgba(80,40,20,0.10)', gap: 12 } });
    G.poly(ctx, [[x - 30, y + 10], [x + w / 2, y - 140], [x + w + 30, y + 10]], { fill: '#B5553C', lw: 4, seed: seed + 1 });
    for (let k = 0; k < 2; k++) {
      const wx = x + 40 + k * (w - 170);
      G.rrect(ctx, wx, y + 70, 100, 120, 6, { fill: '#5A7C8C', lw: 4, seed: seed + 3 + k });
      for (let g = 1; g < 4; g++) G.line(ctx, [[wx + g * 25, y + 74], [wx + g * 25, y + 186]], { color: '#2A2320', lw: 3, seed: seed + 6 + g });
    }
    G.rrect(ctx, x + w / 2 - 50, y + h - 220, 100, 220, 6, { fill: '#8E6444', lw: 4, seed: seed + 12 });
  }
  function scene(ctx, t) {
    ctx.fillStyle = '#9FD3EC'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 870, 300, { n: 12, r0: 80, r1: 600, color: '#FFF1C2', lw: 14, alpha: 0.35, spin: t * 0.2 });
    G.ellipse(ctx, 870, 300, 80, 80, { fill: '#F9D560', lw: 4, seed: 2 });
    house(ctx, -60, 820, 560, 680, '#E9C46A', 10);
    house(ctx, 560, 900, 560, 600, '#C5A3D9', 30);
    for (let i = 0; i < 12; i++) G.line(ctx, [[i * 95, GROUND - 160], [i * 95, GROUND]], { color: '#F6F0E2', lw: 10, seed: 50 + i });
    G.line(ctx, [[-20, GROUND - 120], [W + 20, GROUND - 120]], { color: '#F6F0E2', lw: 8, seed: 70 });
    G.rrect(ctx, -20, GROUND, W + 40, H, 0, { fill: '#C9B79C', lw: 4, seed: 80, hatch: { color: 'rgba(90,60,30,0.10)', gap: 12 } });
  }

  function durian(ctx, x, y, r, open, seed) {
    G.ellipse(ctx, x, y, r, r * 0.85, { fill: '#8DA04A', lw: 5, seed, hatch: { color: 'rgba(40,60,10,0.25)', gap: 10 } });
    for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, cx = x + Math.cos(a) * r * 0.95, cy = y + Math.sin(a) * r * 0.8; G.poly(ctx, [[cx + Math.cos(a - 0.25) * 14, cy + Math.sin(a - 0.25) * 14], [cx + Math.cos(a) * 26, cy + Math.sin(a) * 26], [cx + Math.cos(a + 0.25) * 14, cy + Math.sin(a + 0.25) * 14]], { fill: '#6E8238', lw: 3, seed: seed + i }); }
    if (open) { G.ellipse(ctx, x, y - 10, r * 0.6, r * 0.38, { fill: '#F4D35E', lw: 4, seed: seed + 20 }); for (let i = 0; i < 3; i++) G.ellipse(ctx, x - r * 0.3 + i * r * 0.3, y - 14, r * 0.15, r * 0.13, { fill: '#F9E27A', lw: 3, seed: seed + 21 + i }); }
  }
  function table(ctx, t) {
    const { x, y } = TABLE;
    for (const lx of [-120, 120]) G.line(ctx, [[x + lx, y], [x + lx, GROUND + 20]], { color: '#5A4A42', lw: 10, seed: 400 + lx });
    G.rrect(ctx, x - 170, y - 20, 340, 30, 6, { fill: '#B98A5E', lw: 4, seed: 402 });
    const eaten = t >= ev.eat ? Math.floor((t - ev.eat) / (BEAT * 0.5)) : 0;
    if (eaten < 4) durian(ctx, x - 70, y - 80, 62, t >= ev.crack, 410);
    if (t >= ev.crack2 && eaten < 8) durian(ctx, x + 75, y - 80, 62, true, 440);
    // a pile of shells as she eats
    for (let i = 0; i < Math.min(eaten, 8); i++) G.poly(ctx, [[x - 150 + i * 36, y - 20], [x - 130 + i * 36, y - 60], [x - 110 + i * 36, y - 20]], { fill: '#8DA04A', lw: 3, seed: 470 + i });
  }
  // the smell: wavy green ribbons drifting from the durian to Mak Cik, bigger every round
  function smell(ctx, t) {
    let lvl = 0;
    if (t >= ev.crack) lvl = 0.4; if (t >= ev.smell1) lvl = 1; if (t >= ev.smell2) lvl = 2; if (t >= ev.smell3) lvl = 3.2;
    if (t >= ev.sedap) lvl = 0.6;
    if (!lvl) return;
    const tt = frozen(t) ? ev.freeze : t;
    ctx.save(); ctx.lineCap = 'round';
    const n = Math.ceil(lvl * 2);
    for (let i = 0; i < n; i++) {
      const ph = (tt * 0.6 + i / n) % 1, y0 = TABLE.y - 140 - i * 40 * lvl;
      ctx.globalAlpha = 0.75 * Math.sin(Math.PI * ph);
      ctx.strokeStyle = '#7FB04A'; ctx.lineWidth = 10 + lvl * 6;
      ctx.beginPath();
      for (let k = 0; k <= 20; k++) { const u = k / 20, x = TABLE.x - 40 + u * (420 + lvl * 120) * (0.4 + ph), y = y0 - u * 260 * lvl * 0.4 + Math.sin(u * 12 + tt * 5 + i) * (14 + lvl * 8); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
    }
    ctx.restore();
  }

  function makcik(ctx, t) {
    let x = MX;
    const o = { y: GROUND + 40, s: SC, style: CAST.makcik, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.5 };
    if (t < ev.smell1) { const w = Ch.walk(t, { x0: 1250, speed: -(1250 - MX) / (ev.smell1 - ev.walk), t0: ev.walk, s: SC }); if (t < ev.walk) x = 1400; else { x = Math.max(MX, w.x); if (x > MX) { o.pose = w.pose; o.walk = w.walk; } } }
    o.x = x;
    if (t >= ev.smell1 && t < ev.freeze) { o.eyes = t < ev.smell1 + 0.6 || (t >= ev.smell2 && t < ev.smell2 + 0.6) || (t >= ev.smell3 && t < ev.smell3 + 0.8) ? 'wide' : 'closed'; o.mouth = 'wavy'; o.brows = 'worried'; o.sweat = t >= ev.smell3; }
    if (t >= ev.smell3 && t < ev.freeze) { o.x += Math.sin(t * 50) * 5; }
    if (t >= ev.offer && t < ev.freeze) { o.eyes = 'normal'; o.look = -0.8; }
    if (frozen(t)) { o.eyes = 'closed'; o.mouth = 'open'; o.brows = 'neutral'; o.handR = [-90, -330]; }
    if (t >= ev.sedap) { o.eyes = 'happy'; o.mouth = 'grin'; o.blush = 0.9; o.brows = 'up'; o.handR = [-150, -190]; o.x = MX - 80; }
    Ch.person(ctx, o);
    if (t >= ev.sedap) G.ellipse(ctx, o.x - 150 * SC, GROUND + 40 - 200 * SC, 30, 22, { fill: '#F4D35E', lw: 4, seed: 360 });
    // her defences, drawn on the face
    const hx = o.x, hy = GROUND + 40 - 262 * SC; // ~head centre
    if (t >= ev.smell1 && t < ev.freeze) G.rrect(ctx, hx - 14, hy - 4, 28, 34, 6, { fill: '#F2B6C6', lw: 3, seed: 350 }); // a clothes peg on the nose
    if (t >= ev.smell2 && t < ev.freeze) G.rrect(ctx, hx - 60, hy + 22, 120, 56, 18, { fill: '#BFE0F4', lw: 4, seed: 351 }); // a face mask
    if (t >= ev.smell3 && t < ev.freeze) { G.rrect(ctx, hx - 105, hy - 175, 210, 110, 14, { fill: '#9AA6B0', lw: 5, seed: 352, hatch: { color: 'rgba(255,255,255,0.2)', gap: 10 } }); for (const s of [-1, 1]) G.rrect(ctx, hx + s * 115 - 20, hy - 140, 40, 22, 8, { fill: '#5A6672', lw: 4, seed: 353 + s }); } // a cooking pot helmet
    return o.x;
  }
  function joe(ctx, t) {
    const o = { x: JX, y: GROUND + 40, s: SC, style: CAST.joe, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.5 };
    if (t >= ev.crack && t < ev.crack + 0.5) o.gesture = 'cheer';
    if (t >= ev.offer && t < ev.freeze + 0.3) o.handR = [190, -280];
    if (t >= ev.eat) { o.eyes = 'wide'; o.mouth = 'o'; o.brows = 'up'; o.sweat = true; }
    Ch.person(ctx, o);
    if (t >= ev.offer && t < ev.freeze + 0.3) G.ellipse(ctx, JX + 190 * SC + 20, GROUND + 40 - 280 * SC, 30, 22, { fill: '#F4D35E', lw: 4, seed: 260 }); // one seed
  }

  function words(ctx, t, mx) {
    for (const b of S.bubbles) {
      const px = b.who === 'joe' ? JX : mx;
      G.bubble(ctx, b.text, clamp(px + (b.who === 'joe' ? 140 : -100), SAFE.x + 290, SAFE.x + SAFE.w - 290), b.who === 'joe' ? SAFE.y + 560 : SAFE.y + 430, px, GROUND - 700, t, b.t0, b.t1, { size: 52 });
    }
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > 1.1) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 250); ctx.rotate(-0.08); const k = 1 + 0.3 * Math.exp(-a * 9); ctx.scale(k, k);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.text === 'SEDAPNYA!' ? '#F2B84B' : '#7FB04A', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    if (frozen(t)) {
      ctx.save(); ctx.translate(W / 2, SAFE.y + 250); const k = 1 + 0.25 * Math.exp(-(t - ev.freeze) * 9); ctx.scale(k, k);
      G.text(ctx, '*nyam*', 0, 0, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    if (t < T(1, 2)) {
      const a = 1 - clamp((t - T(1)) / (BEAT * 2));
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'DURIAN', W / 2, SAFE.y + 130, { size: 140, align: 'center', fam: 'Bungee', weight: 400, color: '#F4D35E', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'JIRAN', W / 2, SAFE.y + 270, { size: 120, align: 'center', fam: 'Bungee', weight: 400, color: '#7FB04A', stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#2E4638'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 400); ctx.scale(k, k);
    G.text(ctx, 'DURIAN  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'MAK CIK  0', 0, 170, { size: 130, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    ctx.restore();
    durian(ctx, W / 2, SAFE.y + 780, 90, true, 900);
    G.text(ctx, 'Tag kawan yang "tak suka"', W / 2, SAFE.y + 1000, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'durian!', W / 2, SAFE.y + 1070, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      ctx.save(); ctx.translate(W / 2, H * 0.6); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.6);
      scene(ctx, t);
      joe(ctx, t);
      table(ctx, t);
      const mx = makcik(ctx, t);
      smell(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.smell1, ev.smell2, ev.freeze]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (t >= ev.smell1 && t < ev.smell3 + 1.5) { ctx.fillStyle = `rgba(127,176,74,${t >= ev.smell3 ? 0.18 : t >= ev.smell2 ? 0.1 : 0.05})`; ctx.fillRect(0, 0, W, H); }
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t, mx);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

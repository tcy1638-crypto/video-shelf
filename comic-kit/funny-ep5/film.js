// THE FILM: Teh O Limau. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1500;
  const SC = 1.3;

  const CAST = {
    faiz: { outfit: 'tee', shirt: '#3F7CC4', bottoms: 'pants', pants: '#3A3A44', skin: '#C98A62', hairStyle: 'short', hair: '#2A2320', build: 'regular', shoes: '#2A2A2A' },
    bro: { outfit: 'shirt', shirt: '#F6F0E2', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A2A30', skin: '#A86F4C', hairStyle: 'short', hair: '#1E1A18', facialHair: 'stubble', build: 'slim', shoes: '#2A2A2A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.sedap;
  const after = (t) => t >= ev.sedap; // 15 minutes later
  const FX = 210, WX = 860, TABLE = { x: 520, y: GROUND - 230 };
  const rounds = [ev.round1, ev.round2, ev.round3];
  const roundNow = (t) => (t >= ev.round3 ? 3 : t >= ev.round2 ? 2 : t >= ev.round1 ? 1 : 0);

  function scene(ctx, t) {
    ctx.fillStyle = '#F2E6CC'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rrect(ctx, -20, 1080, W + 40, GROUND - 1080, 0, { fill: '#9CCBB8', lw: 4, seed: 5 });
    for (let i = 0; i < 12; i++) G.line(ctx, [[i * 100, 1080], [i * 100, GROUND]], { color: 'rgba(42,35,32,0.25)', lw: 3, seed: 6 + i });
    for (let j = 1; j < 5; j++) G.line(ctx, [[-20, 1080 + j * 85], [W + 20, 1080 + j * 85]], { color: 'rgba(42,35,32,0.25)', lw: 3, seed: 20 + j });
    // ceiling fan
    G.line(ctx, [[540, -20], [540, 250]], { color: '#5A4A42', lw: 8, seed: 30 });
    const sp = frozen(t) ? ev.freeze * 6 : t * 6;
    for (let k = 0; k < 3; k++) { const a = sp + k * 2.09; G.ellipse(ctx, 540 + Math.cos(a) * 150, 262 + Math.sin(a) * 18, 150 * Math.abs(Math.cos(a)) + 30, 14, { fill: '#B98A5E', lw: 3, seed: 31 + k }); }
    G.ellipse(ctx, 540, 260, 34, 20, { fill: '#5A4A42', lw: 3, seed: 34 });
    // signboard and menu board
    G.rrect(ctx, 640, 720, 360, 60, 10, { fill: '#C0392B', lw: 4, seed: 40 });
    G.decor(() => G.text(ctx, 'KOPITIAM SELERA', 820, 762, { size: 34, fam: 'Bungee', weight: 400, align: 'center', color: '#F9E27A' }));
    G.rrect(ctx, 640, 790, 360, 250, 10, { fill: '#2E4638', lw: 5, seed: 41 });
    G.decor(() => { ['TEH O LIMAU 2.50', 'MILO AIS 3.00', 'KOPI O 2.00', 'ROTI BAKAR 3.50'].forEach((s, i) => G.text(ctx, s, 820, 845 + i * 52, { size: 32, fam: 'Patrick Hand', weight: 400, align: 'center', color: '#F6F2E8' })); });
    G.rrect(ctx, -20, GROUND, W + 40, H, 0, { fill: '#C9B79C', lw: 4, seed: 80, hatch: { color: 'rgba(90,60,30,0.10)', gap: 12 } });
    for (let i = 0; i < 6; i++) G.line(ctx, [[i * 220 - 40, GROUND], [i * 220 - 160, H]], { color: 'rgba(90,60,30,0.2)', lw: 3, seed: 90 + i });
  }

  // a glass of drink. kind: 'milo' | 'dino' | 'godzilla' | 'teh'. full 0..1
  function glass(ctx, x, y, kind, full = 1, seed = 0, straw = true) {
    const big = kind === 'godzilla';
    const w = big ? 150 : kind === 'teh' ? 52 : 70, h = big ? 230 : kind === 'teh' ? 110 : 150;
    const col = kind === 'teh' ? '#C97B2E' : '#6B4A32';
    G.rrect(ctx, x - w / 2, y - h, w, h, 10, { fill: 'rgba(220,240,250,0.75)', lw: 4, seed });
    if (full > 0) {
      const fh = (h - 16) * full;
      G.rrect(ctx, x - w / 2 + 6, y - 8 - fh, w - 12, fh, 6, { fill: col, lw: 0, seed: seed + 1 });
      for (let i = 0; i < (big ? 5 : 2); i++) G.rrect(ctx, x - w / 2 + 12 + (i % 3) * (w / 3.6), y - 20 - fh * (0.3 + 0.18 * i), w / 4.5, w / 4.5, 4, { fill: 'rgba(255,255,255,0.7)', lw: 2, seed: seed + 2 + i });
      if (kind === 'dino') G.ellipse(ctx, x, y - h - 6, w * 0.6, 30, { fill: '#8A5A3C', lw: 3, seed: seed + 9 });
      if (big) { G.ellipse(ctx, x, y - h - 20, w * 0.7, 60, { fill: '#8A5A3C', lw: 4, seed: seed + 9 }); G.ellipse(ctx, x - 20, y - h - 40, w * 0.35, 30, { fill: '#9E6A48', lw: 3, seed: seed + 10 }); }
      if (kind === 'teh') G.ellipse(ctx, x + 10, y - h + 12, 18, 18, { fill: '#E6E35A', lw: 3, seed: seed + 9 });
    }
    if (straw) G.line(ctx, [[x + w * 0.15, y - h - (big ? 120 : 60)], [x + w * 0.05, y - h * 0.5]], { color: '#E85D75', lw: big ? 10 : 7, seed: seed + 12 });
  }

  function table(ctx, t) {
    const { x, y } = TABLE;
    G.line(ctx, [[x, y], [x, GROUND + 10]], { color: '#4A4A50', lw: 14, seed: 400 });
    G.line(ctx, [[x - 90, GROUND + 10], [x + 90, GROUND + 10]], { color: '#4A4A50', lw: 10, seed: 401 });
    G.rrect(ctx, x - 200, y - 20, 400, 30, 10, { fill: '#F4F1EA', lw: 4, seed: 402, hatch: { color: 'rgba(120,120,140,0.12)', gap: 14 } });
    const emptyAll = after(t);
    if (t >= ev.round1) glass(ctx, x - 130, y - 20, 'milo', emptyAll ? 0 : 1, 410);
    if (t >= ev.round2) glass(ctx, x - 40, y - 20, 'dino', emptyAll ? 0 : 1, 430);
    if (t >= ev.round3 && !frozen(t) && !(t >= ev.drink && t < ev.freeze)) glass(ctx, x + 100, y - 20, 'godzilla', emptyAll ? 0 : 1, 450);
    if (t >= ev.sedap + BEAT) glass(ctx, x + 175, y - 20, 'teh', 1, 470);
  }

  function faiz(ctx, t) {
    const seatY = GROUND - 210 * SC;
    G.rrect(ctx, FX - 75, seatY - 8, 150, 26, 10, { fill: '#D94A3A', lw: 4, seed: 600 });
    for (const s of [-1, 1]) G.line(ctx, [[FX + s * 50, seatY + 14], [FX + s * 70, GROUND + 10]], { color: '#B5382A', lw: 10, seed: 601 + s });
    const r = roundNow(t);
    const o = { x: FX, y: seatY, s: SC, pose: 'sit', style: CAST.faiz, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.5 };
    if (t >= ev.order && t < ev.round1) { o.mouth = 'open'; o.gesture = 'pointUp'; }
    if (r >= 1 && !frozen(t)) {
      const hit = rounds.some((e) => t >= e && t < e + 0.6);
      o.eyes = hit ? 'wide' : 'normal'; o.mouth = hit ? 'o' : 'wavy'; o.brows = r >= 2 ? 'determined' : 'worried'; o.sweat = r >= 2;
      if (r === 1) o.gesture = 'shrug'; if (r === 2) o.gesture = 'point'; if (r === 3) o.gesture = 'facepalm';
      if (r === 3) o.x += Math.sin(t * 50) * 4;
    }
    let slurp = false;
    if ((t >= ev.drink && t < ev.freeze) || frozen(t)) { o.gesture = undefined; o.eyes = 'closed'; o.mouth = 'o'; o.brows = 'up'; o.sweat = false; o.handR = [130, -190]; o.handL = [110, -160]; slurp = true; }
    if (after(t)) { o.style = { ...CAST.faiz, build: 'heavy' }; o.eyes = t >= ev.eat ? 'closed' : 'wide'; o.mouth = t >= ev.eat ? 'grin' : 'o'; o.brows = 'up'; o.sweat = true; o.blush = 0.6; o.handR = [90, -170]; }
    Ch.person(ctx, o);
    if (slurp) { // the giant glass beside him, the straw to his mouth
      const gx = FX + 190, gy = seatY - 40;
      glass(ctx, gx, gy, 'godzilla', frozen(t) ? 0.3 : 0.85, 460, false);
      G.line(ctx, [[gx - 10, gy - 160], [gx - 10, gy - 290], [FX + 8, 942]], { color: '#E85D75', lw: 10, seed: 470 });
    }
    if (after(t)) {
      G.ellipse(ctx, FX + 30, seatY - 120 * SC, 105, 90, { fill: '#3F7CC4', lw: 5, seed: 340 });
      G.ellipse(ctx, FX + 50, seatY - 135 * SC, 30, 20, { fill: 'rgba(255,255,255,0.25)', lw: 0, seed: 341 });
    }
  }

  function bro(ctx, t) {
    let x = 1400, inside = false, pose, walk;
    for (const e of [...rounds, ev.sedap + BEAT]) {
      const tIn = e - BEAT * 1.2, tOut = e + BEAT * 4;
      if (t >= tIn && t < tOut + BEAT * 1.5) {
        inside = true;
        if (t < e) { const u = (t - tIn) / (BEAT * 1.2); x = lerp(1350, WX, ease.outCubic(u)); pose = 'walk'; walk = t * 3; }
        else if (t < tOut) x = WX;
        else { const u = (t - tOut) / (BEAT * 1.5); x = lerp(WX, 1400, ease.inCubic(u)); pose = 'walk'; walk = t * 3; }
      }
    }
    if (frozen(t)) inside = false;
    if (!inside) return;
    const o = { x, y: GROUND + 40, s: SC, style: CAST.bro, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'up', look: -0.6, pose, walk };
    const next = rounds.find((e) => t < e && t >= e - BEAT * 1.2) || (t < ev.sedap + BEAT && t >= ev.sedap ? ev.sedap + BEAT : null);
    if (next) o.handL = [-170, -300];
    else o.gesture = 'thumbsUp';
    Ch.person(ctx, o);
    if (next) {
      const hx = x - 170 * SC, hy = GROUND + 40 - 300 * SC;
      G.rrect(ctx, hx - 90, hy - 10, 180, 18, 8, { fill: '#B9B4C0', lw: 4, seed: 220 });
      const kind = next === ev.round1 ? 'milo' : next === ev.round2 ? 'dino' : next === ev.round3 ? 'godzilla' : 'teh';
      glass(ctx, hx, hy - 10, kind, 1, 230);
    }
  }

  function words(ctx, t) {
    const seatY = GROUND - 210 * SC;
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50;
      const w = G.measure(ctx, b.text, size) + 70;
      const px = b.who === 'faiz' ? FX : WX;
      const bx = clamp(px + (b.who === 'faiz' ? 160 : -140), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      const by = b.who === 'faiz' ? SAFE.y + 470 : SAFE.y + 340;
      G.bubble(ctx, b.text, bx, by, px, b.who === 'faiz' ? seatY - 330 * SC : GROUND - 530 * SC, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > 1.1) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); ctx.rotate(-0.07); const k = 1 + 0.3 * Math.exp(-a * 9); ctx.scale(k, k);
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: s.text === 'KENYANG!' ? '#F2B84B' : '#8A5A3C', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    if (frozen(t)) {
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); const k = 1 + 0.25 * Math.exp(-(t - ev.freeze) * 9); ctx.scale(k, k);
      G.text(ctx, '*SLURRRP*', 0, 0, { size: 120, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
      G.caption(ctx, { t: ev.freeze, end: ev.sedap, text: '15 minit kemudian...', size: 58, rot: -0.03, x: SAFE.x + 30, y: SAFE.y + 300 }, t);
    }
    if (t >= ev.eat && t < ev.eat + 1.2) {
      ctx.save(); ctx.translate(FX + 140, SAFE.y + 560); ctx.rotate(0.1); const k = 1 + 0.3 * Math.exp(-(t - ev.eat) * 9); ctx.scale(k, k);
      G.text(ctx, '*BURP*', 0, 0, { size: 80, align: 'center', fam: 'Bungee', weight: 400, color: '#9CCBB8', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
    if (t < T(1, 2)) {
      const a = 1 - clamp((t - T(1)) / (BEAT * 2));
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'TEH O', W / 2, SAFE.y + 150, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: '#E6A23C', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'LIMAU', W / 2, SAFE.y + 300, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#C6D84A', stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#2E4638'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 300); ctx.scale(k, k);
    G.text(ctx, 'KOPITIAM  1', 0, 0, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'FAIZ  0', 0, 170, { size: 130, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    ctx.restore();
    glass(ctx, W / 2 - 110, SAFE.y + 900, 'milo', 1, 900);
    glass(ctx, W / 2 + 60, SAFE.y + 900, 'godzilla', 1, 920);
    G.text(ctx, 'Tag kawan yang order', W / 2, SAFE.y + 1000, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'selalu sampai salah!', W / 2, SAFE.y + 1070, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      ctx.save(); ctx.translate(W / 2, H * 0.6); ctx.scale(z, z); ctx.translate(-W / 2, -H * 0.6);
      scene(ctx, t);
      faiz(ctx, t);
      table(ctx, t);
      bro(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.sedap]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

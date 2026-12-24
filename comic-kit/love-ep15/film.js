// THE FILM: Payung Boy Part 15, baju nikah. One little tailor's shop, one platform, one button, one teacup, one umbrella-print cloth.
// Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const AX = 480, AS = 0.88, PLAT = 50, AY = GROUND - PLAT; // Adam on the fitting platform
  const AHEAD = AY - 404 * AS;
  const TX = 250, TS = 0.8; // the tailor
  const YS = 0.84; // Aisyah
  const CUP = [118, GROUND - 212];
  const BTN = [AX + 4, AY - 270 * AS]; // his chest button
  const RED = '#E0476A';
  const Z = 1.1; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];

  const CAST = {
    adam: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'shalwar', shorts: '#F4E9D0', skin: '#C98A62', hairStyle: 'short', hair: '#1E1A18', build: 'regular', shoes: '#5A3A2A' },
    aisyah: { outfit: 'kameez', shirt: '#F4E9D0', sleeves: 'long', bottoms: 'pants', shorts: '#F4E9D0', hairStyle: 'hijab', hijab: '#F2C7A8', skin: '#D59B72', shoes: '#F4F1EA' },
    tailor: { outfit: 'kameez', shirt: '#7A9E6A', sleeves: 'long', bottoms: 'pants', shorts: '#5E7E50', hairStyle: 'hijab', hijab: '#7A4FA0', skin: '#C98A62', glasses: 'round', build: 'heavy', shoes: '#5A3A2A' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const matched = (t) => t >= ev.sedondon;

  // ---------- the shop ----------
  function shop(ctx) {
    ctx.fillStyle = '#F3E3C8'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [0, 560, W, 830], { color: 'rgba(160,100,60,0.06)', gap: 22 });
    G.line(ctx, [[-20, 560], [W + 20, 560]], { color: '#C9A24A', lw: 8, seed: 3 });
    G.rrect(ctx, -20, GROUND - 10, W + 40, 300, 0, { fill: '#C9A47A', lw: 4, seed: 4, hatch: { color: 'rgba(90,50,20,0.08)', gap: 26 } });
    // a shelf of fabric rolls
    G.rrect(ctx, 60, 760, 330, 16, 4, { fill: '#8A5A36', lw: 4, seed: 5 });
    ['#9CC8F0', '#F29AB0', '#E8C35A', '#7FB55A', '#C7A6E0'].forEach((c, i) => G.rrect(ctx, 76 + i * 62, 650, 54, 110, 10, { fill: c, lw: 4, seed: 6 + i, hatch: { color: 'rgba(0,0,0,0.06)', gap: 9 } }));
    // a mirror in a wooden frame + the shop sign
    G.rrect(ctx, 575, 630, 140, 230, 8, { fill: '#8A5A36', lw: 5, seed: 15 });
    G.rrect(ctx, 590, 645, 110, 200, 4, { fill: '#D9ECF2', lw: 3, seed: 16 });
    G.line(ctx, [[605, 700], [630, 670]], { color: 'rgba(255,255,255,0.9)', lw: 6, seed: 17 }); G.line(ctx, [[610, 740], [650, 690]], { color: 'rgba(255,255,255,0.7)', lw: 5, seed: 18 });
    G.rrect(ctx, 420, 640, 120, 70, 8, { fill: '#FFFDF6', lw: 4, seed: 19 });
    G.text(ctx, 'JAHIT', 480, 688, { size: 32, align: 'center', fam: 'Bungee', weight: 400, color: '#B5433A' });
    // a dressmaker's dummy
    G.poly(ctx, [[910, 900], [1010, 900], [1030, 980], [1000, 1110], [920, 1110], [890, 980]], { fill: '#E6D2B0', lw: 4, seed: 22 }); G.ellipse(ctx, 960, 885, 18, 16, { fill: '#8A5A36', lw: 3, seed: 23 }); G.line(ctx, [[960, 1110], [960, GROUND - 20]], { lw: 6, seed: 20 }); G.line(ctx, [[920, GROUND - 16], [1000, GROUND - 16]], { lw: 6, seed: 21 });
  }
  // the fitting curtain on the right: drawn aside when Aisyah steps out
  function curtain(ctx, t) {
    const open = ease.inOutQuad(clamp((t - (ev.touch - BEAT)) / (BEAT * 0.8)));
    G.line(ctx, [[720, 600], [1060, 600]], { color: '#8A5A36', lw: 10, seed: 40 });
    const x0 = 730, x1 = lerp(1050, 1050 - 260, 0) , right = lerp(1050, 760, 0);
    const w = lerp(320, 90, open);
    const pts = [[x0, 606], [x0 + w, 606], [x0 + w - 10, GROUND - 20], [x0 - 8, GROUND - 16]];
    G.poly(ctx, pts, { fill: '#B85C8A', lw: 5, seed: 41, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    for (let i = 1; i < 4; i++) G.line(ctx, [[x0 + w * i / 4, 612], [x0 + w * i / 4 - 4, GROUND - 24]], { color: 'rgba(0,0,0,0.18)', lw: 3, seed: 42 + i });
    void x1; void right;
  }
  function platform(ctx) {
    G.rrect(ctx, AX - 120, AY, 240, PLAT + 6, 8, { fill: '#8A5A36', lw: 5, seed: 50, hatch: { color: 'rgba(0,0,0,0.1)', gap: 12 } });
  }
  function sideTable(ctx, t) {
    G.rrect(ctx, 50, GROUND - 190, 140, 18, 6, { fill: '#8A5A36', lw: 4, seed: 60 });
    G.line(ctx, [[120, GROUND - 172], [120, GROUND - 14]], { color: '#8A5A36', lw: 10, seed: 61 }); G.line(ctx, [[80, GROUND - 12], [160, GROUND - 12]], { color: '#8A5A36', lw: 8, seed: 62 });
    // teacup + saucer, with steam
    G.ellipse(ctx, CUP[0], GROUND - 192, 44, 8, { fill: '#FFFDF6', lw: 3.5, seed: 63 });
    G.poly(ctx, [[CUP[0] - 30, CUP[1]], [CUP[0] + 30, CUP[1]], [CUP[0] + 22, GROUND - 196], [CUP[0] - 22, GROUND - 196]], { fill: '#FFFDF6', lw: 3.5, seed: 64 });
    G.line(ctx, [[CUP[0] + 30, CUP[1] + 6], [CUP[0] + 44, CUP[1] + 12], [CUP[0] + 26, CUP[1] + 20]], { lw: 3.5, seed: 65 });
    G.ellipse(ctx, CUP[0], CUP[1], 30, 6, { fill: '#B5793F', lw: 3, seed: 66 });
    for (let i = 0; i < 2; i++) { const y = CUP[1] - 20 - ((t * 0.6 + i * 0.5) % 1) * 50; G.line(ctx, [[CUP[0] - 8 + i * 16, y + 20], [CUP[0] - 14 + i * 16, y + 8], [CUP[0] - 6 + i * 16, y]], { color: 'rgba(120,100,80,0.45)', lw: 3, seed: 67 + i }); }
    if (t >= ev.plink && t < ev.plink + 0.7) { // PLUP! a splash of tea
      const a = t - ev.plink;
      for (let i = 0; i < 6; i++) { const vx = (i - 2.5) * 120, vy = -380 - (i % 2) * 120; G.ellipse(ctx, CUP[0] + vx * a, CUP[1] + vy * a + 1300 * a * a, 7, 9, { fill: '#B5793F', lw: 2, seed: 70 + i }); }
    }
  }
  // tiny white umbrellas printed on red cloth
  function umbPrint(ctx, x0, y0, w, h, seed) {
    G.rrect(ctx, x0, y0, w, h, 8, { fill: RED, lw: 4, seed });
    ctx.save(); ctx.beginPath(); ctx.rect(x0 + 2, y0 + 2, w - 4, h - 4); ctx.clip();
    let k = 0;
    for (let y = y0 + 20; y < y0 + h; y += 40) for (let x = x0 + 18 + ((k++ % 2) * 20); x < x0 + w; x += 44) {
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 10, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 12); ctx.arc(x - 3, y + 12, 3, 0, Math.PI); ctx.stroke();
    }
    ctx.restore();
  }

  // ---------- Adam ----------
  function puff(t) { // how puffed up he is (holding his breath)
    if (t < ev.show) return 0;
    if (t < ev.touch) return 0.5 * ease.outCubic(clamp((t - ev.show) / BEAT));
    if (t < ev.pop) return 0.5 + 0.5 * ease.outCubic(clamp((t - ev.touch - BEAT) / BEAT));
    return Math.max(0, 1 - (t - ev.pop) / 0.08) * 1;
  }
  function adam(ctx, t) {
    const hx = (px, py) => [(px - AX) / AS, (py - AY) / AS];
    const k = puff(t);
    const p = { x: AX, y: AY, s: AS, pose: 'stand', style: CAST.adam, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.4, sx: 1 + 0.14 * k };
    if (t < ev.show) { p.gesture = 'akimbo'; }
    if (t >= ev.show && t < ev.pop) { p.gesture = 'akimbo'; p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'determined'; }
    if (t >= ev.touch && t < ev.pop) { p.look = 0.8; p.eyes = 'wide'; p.mouth = 'flat'; p.brows = 'up'; p.blush = k; }
    if (t >= ev.pop && t < ev.plink) { delete p.gesture; p.eyes = 'happy'; p.mouth = 'open'; p.brows = 'up'; p.look = 0.8; p.blush = 1; }
    if (t >= ev.plink + 0.2 && t < ev.jahit) { p.eyes = 'wide'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = -0.8; p.sweat = true; p.handR = hx(BTN[0] + 10, BTN[1] + 4); }
    if (t >= ev.step + BEAT) { p.look = 0.8; p.eyes = 'normal'; p.mouth = 'smile'; p.brows = 'up'; p.sweat = false; p.blush = 1; delete p.handR; }
    if (t >= ev.jahit) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; }
    if (t >= ev.sedondon && t < ev.sedondon + BEAT * 1.2) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = -0.3; p.lookY = 0.5; }
    Ch.person(ctx, p);
    // the button: on his chest until PUP!, then a new red one from JAHIT!
    if (t < ev.pop) G.ellipse(ctx, BTN[0], BTN[1], 9, 9, { fill: '#C9A24A', lw: 3, seed: 210 });
    if (t >= ev.jahit) { const q = pop(t, ev.jahit, 0.25); G.ellipse(ctx, BTN[0], BTN[1], 11 * q, 11 * q, { fill: RED, lw: 3, seed: 211 }); }
    if (matched(t)) { // the samping with umbrella print round his hips
      const y0 = AY - 196 * AS, h = 112 * AS, w = 2 * 66 * AS * (1 + 0.14 * k);
      umbPrint(ctx, AX - w / 2 - 6, y0, w + 12, h, 220);
    }
    if (t >= ev.pop && t < ev.pop + 0.5) for (let i = 0; i < 4; i++) { const a = -0.9 + i * 0.6, r = 30 + (t - ev.pop) * 160; G.line(ctx, [[BTN[0] + Math.cos(a) * r, BTN[1] + Math.sin(a) * r], [BTN[0] + Math.cos(a) * (r + 24), BTN[1] + Math.sin(a) * (r + 24)]], { lw: 4, seed: 230 + i }); }
  }
  // the flying button, chest -> teacup on a parabola
  function flyingButton(ctx, t) {
    if (t < ev.pop || t >= ev.plink) return;
    const u = (t - ev.pop) / (ev.plink - ev.pop);
    const x = lerp(BTN[0], CUP[0], ease.outCubic(u)), y = lerp(BTN[1], CUP[1], u) - 360 * 4 * u * (1 - u);
    G.ellipse(ctx, x, y, 11, 11, { fill: '#C9A24A', lw: 3, seed: 240 });
    for (let i = 1; i < 4; i++) { const v = Math.max(0, u - i * 0.04); G.ellipse(ctx, lerp(BTN[0], CUP[0], ease.outCubic(v)), lerp(BTN[1], CUP[1], v) - 360 * 4 * v * (1 - v), 4, 4, { fill: 'rgba(42,35,32,0.35)', lw: 0, seed: 241 + i }); }
  }

  // ---------- the tailor ----------
  function tailor(ctx, t) {
    const hx = (px, py) => [(px - TX) / TS, (py - GROUND) / TS];
    const p = { x: TX, y: GROUND, s: TS, pose: 'stand', style: CAST.tailor, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.6 };
    let tape = null;
    if (t < ev.pop) { const hand = [AX - 70 * AS * (1 + 0.14 * puff(t)), AY - 200 * AS]; p.handR = hx(hand[0] - 10, hand[1]); tape = hand; }
    if (t >= ev.touch && t < ev.pop) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= ev.pop && t < ev.plink) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = -0.3; }
    if (t >= ev.plink && t < ev.jahit) { p.eyes = 'closed'; p.mouth = 'flat'; p.brows = 'neutral'; p.look = -0.6; p.handL = hx(CUP[0] + 30, CUP[1] + 10); }
    if (t >= ev.jahit && t < ev.sedondon) { p.eyes = 'happy'; p.mouth = 'smile'; p.gesture = 'clap'; }
    if (t >= ev.sedondon) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'up'; p.gesture = 'cheer'; }
    Ch.person(ctx, p);
    // the measuring tape round her neck, stretched to Adam's waist while measuring
    const nx = TX, ny = GROUND - 404 * TS + 60 * TS;
    G.line(ctx, [[nx - 30, ny], [nx - 34, ny + 70]], { color: '#F2C14E', lw: 7, seed: 310 }); G.line(ctx, [[nx + 30, ny], [nx + 34, ny + 70]], { color: '#F2C14E', lw: 7, seed: 311 });
    if (tape) G.line(ctx, [[tape[0] - 16, tape[1]], [tape[0] + 140 * AS * (1 + 0.14 * puff(t)), tape[1] + 4]], { color: '#F2C14E', lw: 7, seed: 312 });
  }

  // ---------- Aisyah ----------
  function aisyahX(t) {
    if (t < ev.step) return 880;
    return lerp(880, 680, ease.inOutQuad(clamp((t - ev.step) / (ev.jahit - ev.step - 0.1))));
  }
  function aisyah(ctx, t) {
    if (t < ev.touch - BEAT * 0.4) return;
    const x = aisyahX(t), hx = (px, py) => [(px - x) / YS, (py - GROUND) / YS];
    const moving = t >= ev.step && t < ev.jahit - 0.1;
    const style = matched(t) ? { ...CAST.aisyah, hijab: RED } : CAST.aisyah;
    const p = { x, y: GROUND, s: YS, pose: moving ? 'walk' : 'stand', walk: x / 120, style, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.7, blush: 0.6 };
    if (t < ev.pop) { p.gesture = 'shrug'; }
    if (t >= ev.pop && t < ev.plink) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; delete p.gesture; }
    if (t >= ev.plink && t < ev.step) { p.eyes = 'closed'; p.mouth = 'open'; p.blush = 0.8; } // she laughs
    let needle = null;
    if (t >= ev.jahit - BEAT * 0.6 && t < ev.sedondon) { needle = [BTN[0] + 26, BTN[1] + 4]; p.handL = hx(needle[0], needle[1]); p.eyes = 'happy'; p.mouth = 'smile'; p.blush = 1; }
    if (matched(t)) { p.eyes = 'happy'; p.mouth = 'grin'; p.blush = 1; }
    Ch.person(ctx, p);
    if (needle) { // needle and red thread
      const wig = Math.sin(t * 14) * 6;
      G.line(ctx, [[needle[0] - 6, needle[1] - 28 + wig], [needle[0] + 4, needle[1] + 10 + wig]], { color: '#8A8F98', lw: 3, seed: 410 });
      G.line(ctx, [[needle[0] - 6, needle[1] - 28 + wig], [needle[0] - 30, needle[1] - 60], [needle[0] - 60, needle[1] - 40]], { color: RED, lw: 2.5, seed: 411 });
    }
    if (matched(t)) { const y0 = GROUND - 212 * YS, w = 2 * 60 * YS; umbPrint(ctx, x - w / 2 - 4, y0, w + 8, 40, 420); }
  }
  function heartAt(ctx, x, y, s, t0, t) {
    if (t0 == null || t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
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
      if (b.who === 'tailor') { bx = TX + 80; by = 820; tx = TX + 10; ty = GROUND - 404 * TS - 80; }
      else if (b.who === 'aisyah') { const x = aisyahX(b.t0 + 0.3); bx = x - 40; by = 840; tx = x - 10; ty = GROUND - 404 * YS - 80; }
      else { bx = AX + 40; by = 760; tx = AX + 20; ty = AHEAD - 90; }
      [bx, by] = toScreen(bx, by); [tx, ty] = toScreen(tx, ty);
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 46, rot: i % 2 ? 0.012 : -0.012, x: SAFE.x + 20, y: 1420 }, t));
    if (t < ev.show) {
      const a = 1 - clamp((t - ev.show + 0.25) / 0.25);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2 - 20, SAFE.y + 105, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 15', W / 2 - 20, SAFE.y + 205, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H);
    const y = SAFE.y + 260, B = (s, dy, z) => G.text(ctx, s, W / 2, y + dy, { size: z, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    B('Butang tercabut...', 0, 66); B('tapi hati', 130, 76); B('dah terjahit.', 240, 88);
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 470, 5 * k);
    G.text(ctx, 'Next: Hari nikah?!', W / 2, y + 680, { size: 58, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 16 soon', W / 2, y + 770, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      const sh = t >= ev.plink && t < ev.plink + 0.4 ? 8 * Math.exp(-(t - ev.plink) * 8) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(sh, 0); ctx.translate(W / 2, GROUND); ctx.scale(Z, Z); ctx.translate(-W / 2, -GROUND);
      shop(ctx);
      curtain(ctx, t);
      platform(ctx);
      aisyah(ctx, t);
      adam(ctx, t);
      tailor(ctx, t);
      sideTable(ctx, t);
      flyingButton(ctx, t);
      if (t >= ev.touch && t < ev.pop) heartAt(ctx, AX + 90, AHEAD - 60, 30, S.heartbeats.filter((h) => t >= h).pop(), t);
      if (t >= ev.jahit) heartAt(ctx, BTN[0] + 40, BTN[1] - 60, 34, ev.jahit, t);
      if (matched(t)) for (let i = 0; i < 5; i++) heartAt(ctx, 200 + G.rnd(i, 7) * 650, 860 - G.rnd(i, 8) * 100, 26 + G.rnd(i, 9) * 20, ev.sedondon + 0.2 + i * 0.15, t);
      ctx.restore();
      let flash = 0;
      for (const [e, k] of [[ev.pop, 0.5], [ev.plink, 0.6], [ev.jahit, 0.6], [ev.sedondon, 0.8]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.9, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

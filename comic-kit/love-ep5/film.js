// THE FILM: Payung Boy Part 5, date 2 at the pasar malam ring toss. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1480;
  const SC = 1.45;

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#E8718D', bottoms: 'shalwar', shorts: '#E8718D', hairStyle: 'hijab', hijab: '#F2D08A', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const AX = 190, SX = 890;
  const CAT = { x: 540, y: 1210 }; // the prize cat sits on the counter
  const NECK = () => [AX, GROUND - 188 * SC];
  const handA = [AX + 130 * SC, GROUND - 330 * SC];
  const handS = [SX - 130 * SC, GROUND - 330 * SC];

  function sky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, '#1B2A4A'); g.addColorStop(1, '#3E4E78');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.ellipse(ctx, 860, 260, 60, 60, { fill: '#F6F0D2', lw: 3, seed: 3 });
    for (let i = 0; i < 18; i++) G.ellipse(ctx, G.rnd(i, 1) * W, 120 + G.rnd(i, 2) * 500, 4, 4, { fill: '#F6F0D2', lw: 0, seed: 10 + i });
    // the stall: a back wall, a striped awning, a sign, string lights
    G.rrect(ctx, -20, 720, W + 40, 760, 0, { fill: '#E9DCC4', lw: 4, seed: 20, hatch: { color: 'rgba(80,40,20,0.08)', gap: 12 } });
    for (let i = 0; i < 9; i++) G.poly(ctx, [[-20 + i * 140, 700], [120 + i * 140, 700], [120 + i * 140, 790], [50 + i * 140, 830], [-20 + i * 140, 790]], { fill: i % 2 ? '#F6F0E2' : '#D94A6A', lw: 4, seed: 30 + i });
    G.rrect(ctx, 260, 540, 560, 130, 14, { fill: '#2F7D6D', lw: 5, seed: 40 });
    G.decor(() => G.text(ctx, 'PASAR MALAM', 540, 625, { size: 64, fam: 'Bungee', weight: 400, align: 'center', color: '#F9E27A' }));
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = '#2A2320'; ctx.beginPath(); ctx.moveTo(-20, 870); ctx.quadraticCurveTo(W / 2, 960, W + 20, 870); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 14; i++) { const u = i / 13, x = -20 + u * (W + 40), y = 870 + Math.sin(Math.PI * u) * 45 + 16; const on = (Math.floor(t * 3) + i) % 3 !== 0; G.ellipse(ctx, x, y, 12, 15, { fill: on ? '#F9D560' : '#C9A44A', lw: 2, seed: 50 + i }); }
    // the prize wall: small plush prizes on a pegboard
    G.rrect(ctx, 330, 940, 420, 170, 10, { fill: '#C9A27A', lw: 4, seed: 60, hatch: { color: 'rgba(60,30,10,0.12)', gap: 14 } });
    const prizes = [['#7FB04A', 'ball'], ['#F2B6C6', 'star'], ['#5AA0D8', 'ball'], ['#F9D560', 'star'], ['#B48ED6', 'ball']];
    prizes.forEach(([c, k], i) => { const x = 375 + i * 82, y = 1025; if (k === 'ball') G.ellipse(ctx, x, y, 36, 36, { fill: c, lw: 3, seed: 61 + i }); else G.star ? G.star(ctx, x, y, 40, { fill: c, lw: 3, seed: 61 + i }) : G.ellipse(ctx, x, y, 34, 30, { fill: c, lw: 3, seed: 61 + i }); });
    // the floor
    G.rrect(ctx, -20, GROUND - 40, W + 40, H, 0, { fill: '#6E6A74', lw: 4, seed: 70, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
  }

  function counter(ctx) {
    G.rrect(ctx, 370, 1230, 340, 230, 8, { fill: '#B5553C', lw: 4, seed: 80 });
    for (let i = 0; i < 4; i++) G.rrect(ctx, 370 + i * 85, 1230, 42, 230, 0, { fill: '#F6F0E2', lw: 0, seed: 81 + i });
    G.rrect(ctx, 360, 1215, 360, 26, 6, { fill: '#8E6444', lw: 4, seed: 86 });
    // bottle targets
    for (const x of [400, 455, 625, 680]) { G.rrect(ctx, x - 14, 1150, 28, 66, 8, { fill: '#5FA88A', lw: 3, seed: 90 + x }); G.rrect(ctx, x - 6, 1128, 12, 26, 3, { fill: '#5FA88A', lw: 3, seed: 91 + x }); }
  }

  function plushCat(ctx, x, y, s, seed) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.ellipse(ctx, 0, -38, 44, 40, { fill: '#F2A65A', lw: 4, seed });
    for (const d of [-1, 1]) G.poly(ctx, [[d * 20, -96], [d * 42, -132], [d * 46, -88]], { fill: '#F2A65A', lw: 4, seed: seed + 1 + d });
    G.ellipse(ctx, 0, -100, 46, 40, { fill: '#F2A65A', lw: 4, seed: seed + 4 });
    for (const d of [-1, 1]) { G.ellipse(ctx, d * 16, -106, 6, 7, { fill: '#2A2320', lw: 0, seed: seed + 5 + d }); G.line(ctx, [[d * 22, -92], [d * 50, -96]], { color: '#2A2320', lw: 2, seed: seed + 8 + d }); }
    G.ellipse(ctx, 0, -92, 6, 4, { fill: '#D94A6A', lw: 0, seed: seed + 11 });
    G.line(ctx, [[-6, -84], [0, -80], [6, -84]], { color: '#2A2320', lw: 2.5, seed: seed + 12 });
    G.line(ctx, [[30, -20], [64, -40], [70, -70]], { color: '#F2A65A', lw: 12, seed: seed + 13 });
    ctx.restore();
  }

  function ring(ctx, x, y, rx = 46, ry = 16, col = '#F9D560') {
    ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = '#2A2320'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
  }
  const arc = (p0, p1, u, hgt) => [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) - Math.sin(Math.PI * u) * hgt];

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  // every ring in flight, as a pure function of t (drawn after the people so they read)
  function rings(ctx, t) {
    const d = BEAT * 1.5;
    // misses: fly over, clink a bottle, drop behind the counter
    [[ev.toss1, [428, 1150]], [ev.toss2, [652, 1150]]].forEach(([t0, tgt]) => {
      if (t < t0 || t > t0 + d + 0.5) return;
      if (t < t0 + d) { const [x, y] = arc(handA, tgt, (t - t0) / d, 260); ring(ctx, x, y); }
      else { const u = (t - t0 - d) / 0.5; ring(ctx, tgt[0] + u * 60, tgt[1] + u * u * 120, 46, 16); }
    });
    // ring 3: to the cat, bounce, and back onto Adam's neck
    const t3 = ev.toss3, tb = t3 + BEAT * 0.9;
    if (t >= t3 && t < tb) { const [x, y] = arc(handA, [CAT.x, CAT.y - 150], (t - t3) / (tb - t3), 220); ring(ctx, x, y); }
    else if (t >= tb && t < ev.hit) { const [x, y] = arc([CAT.x, CAT.y - 150], NECK(), (t - tb) / (ev.hit - tb), 200); ring(ctx, x, y); }
    // her ring
    const tw = ev.win - d;
    if (t >= tw && t < ev.win) { const [x, y] = arc(handS, [CAT.x, CAT.y - 30], (t - tw) / d, 280); ring(ctx, x, y, 46, 16, '#F2B6C6'); }
  }

  function cast(ctx, t) {
    const happy = t >= ev.give;
    const tossing = t >= ev.toss1 && t < ev.hit;
    const ringOnNeck = t >= ev.hit && t < ev.give;
    const aOpts = {
      x: AX, y: GROUND, s: SC, style: CAST.adam, seed: 200, look: 0.6,
      eyes: happy ? 'happy' : ringOnNeck ? 'wide' : t >= ev.heart1 && t < ev.toss1 ? 'wide' : 'normal',
      brows: ringOnNeck ? 'worried' : tossing ? 'determined' : 'neutral',
      mouth: happy ? 'grin' : ringOnNeck ? 'o' : t >= ev.heart1 && t < ev.toss1 ? 'o' : tossing ? 'flat' : 'smile',
      blush: happy ? 1 : t >= ev.heart1 ? 0.8 : 0.3, sweat: ringOnNeck,
    };
    if (t >= ev.heart2 && t < ev.toss1) aOpts.gesture = 'thumbsUp';
    // a throw: the arm swings up on each toss
    for (const t0 of [ev.toss1, ev.toss2, ev.toss3]) if (t >= t0 - BEAT * 0.5 && t < t0 + BEAT * 0.5) aOpts.handR = t < t0 ? [60, -260] : [150, -380];
    if (happy) { aOpts.handR = [80, -165]; aOpts.handL = [40, -155]; }
    Ch.person(ctx, aOpts);
    if (ringOnNeck) { const [nx, ny] = NECK(); ring(ctx, nx, ny + 6, 70, 20); }
    if (happy) plushCat(ctx, AX + 55, GROUND - 105 * SC, 1.1 * pop(t, ev.give, 0.3), 700);

    const sOpts = {
      x: SX, y: GROUND, s: SC, style: CAST.aisyah, seed: 300, look: -0.6, blush: 0.7, brows: 'neutral',
      eyes: t >= ev.hit && t < ev.hit + BEAT * 4 ? 'happy' : 'normal', mouth: t >= ev.hit ? 'grin' : 'smile',
    };
    if (t >= ev.point && t < ev.heart1) sOpts.gesture = 'point';
    const tw = ev.win - BEAT * 1.5;
    if (t >= tw - BEAT * 0.5 && t < tw + BEAT * 0.5) sOpts.handR = t < tw ? [-60, -260] : [-150, -380];
    if (t >= ev.win) sOpts.eyes = 'happy';
    const holding = t >= ev.win + BEAT && t < ev.give;
    if (holding) sOpts.handR = [-160, -230];
    if (happy) { sOpts.eyes = 'happy'; sOpts.blush = 1; }
    Ch.person(ctx, sOpts);
    if (holding) plushCat(ctx, SX - 160 * SC, GROUND - 200 * SC, 1, 700);

    counter(ctx);
    if (t < ev.win + BEAT) plushCat(ctx, CAT.x, CAT.y, 1, 700);
    if (t >= ev.win && t < ev.win + BEAT) ring(ctx, CAT.x, CAT.y - 30, 56, 18, '#F2B6C6');
    if (holding) ring(ctx, SX - 160 * SC, GROUND - 200 * SC - 30, 56, 18, '#F2B6C6');
    rings(ctx, t);

    // stamps
    for (const [t0, text, col] of [[ev.hit, 'ADOI!', '#F9D560'], [ev.win, 'TING! MENANG!', '#F2B6C6']]) {
      if (t < t0 || t > t0 + 1.3) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 250); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 10); ctx.scale(k, k);
      G.text(ctx, text, 0, 0, { size: text.length > 6 ? 110 : 160, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    heartAt(ctx, AX + 40, GROUND - 560 * SC, 70, ev.heart1, t);
    heartAt(ctx, AX + 110, GROUND - 540 * SC, 55, ev.heart2, t);
    if (happy) for (let i = 0; i < 8; i++) heartAt(ctx, (i % 2 ? 130 : 790) + G.rnd(i, 7) * 160, SAFE.y + 750 - G.rnd(i, 8) * 300, 30 + G.rnd(i, 9) * 30, ev.give + i * 0.12, t);
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const px = b.who === 'adam' ? AX : SX;
      const w = G.measure(ctx, b.text, 52) + 70;
      const bx = clamp(px + (b.who === 'adam' ? 120 : -120), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, 830, px, GROUND - 470 * SC, t, b.t0, b.t1, { size: 52 });
    }
    for (const c of S.captions) G.caption(ctx, { ...c, x: SAFE.x + 30, y: SAFE.y + 60 }, t);
    if (t < ev.point + 0.4) {
      const a = 1 - clamp((t - ev.point) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2, SAFE.y + 170, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 5', W / 2, SAFE.y + 280, { size: 90, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 340;
    G.text(ctx, 'Dia menang kucing...', W / 2, y, { size: 66, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'saya menang', W / 2, y + 115, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'hati dia.', W / 2, y + 215, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 400, 6 * k);
    G.text(ctx, 'Next: Adam masak untuk Aisyah?!', W / 2, y + 600, { size: 50, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 6 soon', W / 2, y + 690, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      sky(ctx, t);
      cast(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.heart1, 0.25], [ev.hit, 0.55], [ev.win, 0.6], [ev.give, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 6, nasi goreng hangus at a park picnic. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1480;
  const SC = 1.45;

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', bottoms: 'shalwar', shorts: '#9B7BC8', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const AX = 190, SX = 890;
  const TOP = GROUND - 200 * SC; // table top
  const TIF = { x: 470, y: TOP }; // Adam's tiffin (bottom centre)
  const PINK = { x: 680, y: TOP };
  const HEADA = [AX, GROUND - 254 * SC], HEADS = [SX, GROUND - 254 * SC];
  const local = (p, x0) => [(p[0] - x0) / SC, (p[1] - GROUND) / SC];

  function park(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, '#9FD3EA'); g.addColorStop(1, '#F6E3B8');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.ellipse(ctx, 870, 330, 70, 70, { fill: '#F9E27A', lw: 3, seed: 3 });
    for (let i = 0; i < 3; i++) { const x = ((i * 380 + t * 18) % (W + 300)) - 150, y = 420 + i * 70; G.ellipse(ctx, x, y, 90, 34, { fill: '#FFFFFF', lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 50, y - 20, 60, 30, { fill: '#FFFFFF', lw: 3, seed: 8 + i }); }
    // hills and trees
    G.ellipse(ctx, 200, 1060, 500, 170, { fill: '#8CC084', lw: 4, seed: 20 });
    G.ellipse(ctx, 900, 1080, 520, 160, { fill: '#7AB574', lw: 4, seed: 21 });
    for (const [x, s] of [[80, 1], [980, 1.1], [620, 0.7]]) {
      G.rrect(ctx, x - 16 * s, 1000 - 40 * s, 32 * s, 170 * s, 8, { fill: '#8A5A3C', lw: 4, seed: 30 + x });
      G.ellipse(ctx, x, 900 - 40 * s, 110 * s, 100 * s, { fill: '#5E9E5A', lw: 4, seed: 31 + x });
    }
    G.rrect(ctx, -20, 1120, W + 40, H, 0, { fill: '#9CCB7A', lw: 4, seed: 40, hatch: { color: 'rgba(40,80,20,0.10)', gap: 14 } });
  }

  function table(ctx) {
    for (const x of [350, 730]) G.line(ctx, [[x, TOP + 10], [x, GROUND + 10]], { color: '#7A4E30', lw: 16, seed: 50 + x });
    G.rrect(ctx, 300, TOP - 6, 480, 34, 8, { fill: '#B5835A', lw: 4, seed: 55 });
    // tablecloth corner check
    G.rrect(ctx, 320, TOP - 4, 440, 18, 4, { fill: '#E8718D', lw: 0, seed: 56, hatch: { color: 'rgba(255,255,255,0.5)', gap: 18 } });
  }

  // a tiffin carrier: body + lid lifted by `lift` px. food: 'burnt' | 'lemak'
  function tiffin(ctx, x, y, col, lift, open, food, seed) {
    G.rrect(ctx, x - 70, y - 120, 140, 120, 14, { fill: col, lw: 5, seed });
    G.line(ctx, [[x - 70, y - 60], [x + 70, y - 60]], { color: 'rgba(42,35,32,0.5)', lw: 3, seed: seed + 1 });
    if (open) {
      if (food === 'burnt') { G.ellipse(ctx, x, y - 122, 62, 18, { fill: '#2E2A28', lw: 3, seed: seed + 2 }); for (let i = 0; i < 6; i++) G.ellipse(ctx, x - 40 + i * 16, y - 128 - (i % 2) * 6, 7, 5, { fill: '#4A3A30', lw: 0, seed: seed + 3 + i }); }
      else { G.ellipse(ctx, x - 14, y - 128, 44, 22, { fill: '#FFFFFF', lw: 3, seed: seed + 2 }); G.ellipse(ctx, x + 34, y - 126, 22, 14, { fill: '#FFFFFF', lw: 3, seed: seed + 3 }); G.ellipse(ctx, x + 34, y - 128, 10, 7, { fill: '#F2B84B', lw: 0, seed: seed + 4 }); G.ellipse(ctx, x - 40, y - 132, 16, 10, { fill: '#C0392B', lw: 2, seed: seed + 5 }); for (let i = 0; i < 3; i++) G.ellipse(ctx, x - 6 + i * 12, y - 118, 8, 4, { fill: '#6BA04A', lw: 0, seed: seed + 6 + i }); }
    }
    if (lift !== null) lid(ctx, x, y - 120 - lift, col, seed + 20);
  }
  // after the POOF the lid flies off and lands on the table, left of the tiffin
  function flyingLid(ctx, t) {
    if (t < ev.hit) return;
    const u = clamp((t - ev.hit) / 0.6);
    const x = lerp(TIF.x, 360, u), y = lerp(TIF.y - 150, TOP - 8, u) - Math.sin(Math.PI * u) * 260;
    ctx.save(); ctx.translate(x, y); ctx.rotate((1 - u) * u * 12); lid(ctx, 0, 0, '#5AA0D8', 640); ctx.restore();
  }
  function lid(ctx, x, y, col, seed) {
    G.rrect(ctx, x - 76, y - 16, 152, 20, 8, { fill: col, lw: 5, seed });
    G.rrect(ctx, x - 18, y - 34, 36, 20, 6, { fill: '#F4F1EA', lw: 4, seed: seed + 1 });
  }

  // how high the lid is at t (peek, peek, then the big one)
  function lidLift(t) {
    for (const [t0, h] of [[ev.lid1, 40], [ev.lid2, 55]]) if (t >= t0 && t < t0 + BEAT * 1.5) return h * Math.sin(Math.PI * (t - t0) / (BEAT * 1.5));
    if (t >= ev.lid3 && t < ev.hit) return 30 * ease.inOutCubic((t - ev.lid3) / (ev.hit - ev.lid3));
    if (t >= ev.hit) return null; // the lid is in Adam's raised hand
    return 0;
  }

  function wisps(ctx, t) {
    for (const [t0, dark] of [[ev.lid1, 0.35], [ev.lid2, 0.6]]) {
      const a = t - t0; if (a < 0 || a > 1.6) continue;
      ctx.save(); ctx.globalAlpha = 1 - a / 1.6;
      for (let i = 0; i < 3; i++) { const x = TIF.x - 30 + i * 30, y0 = TIF.y - 150 - a * 140; G.line(ctx, [[x, y0 + 60], [x + 14 * Math.sin(a * 6 + i), y0 + 30], [x - 10 * Math.sin(a * 5 + i), y0]], { color: `rgba(70,70,70,${dark})`, lw: 9, seed: 600 + i }); }
      ctx.restore();
    }
    // the big POOF
    const a = t - ev.hit;
    if (a >= 0 && a < 1.8) {
      ctx.save(); ctx.globalAlpha = 1 - clamp((a - 0.9) / 0.9);
      for (let i = 0; i < 9; i++) { const ang = i * 0.8, r = 40 + 200 * ease.outCubic(clamp(a / 0.5)); const x = TIF.x - 80 + Math.cos(ang) * r * 0.9, y = TIF.y - 260 + Math.sin(ang) * r * 0.6 - a * 60; G.ellipse(ctx, x, y, 70 + i * 4, 56, { fill: '#3B3638', lw: 3, seed: 620 + i }); }
      ctx.restore();
    }
  }

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  function spoon(ctx, x, y, ang, full, seed) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    G.line(ctx, [[0, 0], [0, -70]], { color: '#B9B4C0', lw: 8, seed });
    G.ellipse(ctx, 0, -84, 16, 20, { fill: '#D8D4DE', lw: 3, seed: seed + 1 });
    if (full) G.ellipse(ctx, 0, -92, 12, 9, { fill: '#2E2A28', lw: 0, seed: seed + 2 });
    ctx.restore();
  }

  function cast(ctx, t) {
    const sooty = t >= ev.hit;
    const happy = t >= ev.give;
    const shock = t >= ev.hit && t < ev.hit + BEAT * 3;
    const peeking = t >= ev.lid1 && t < ev.hit;
    const aOpts = {
      x: AX, y: GROUND, s: SC, style: CAST.adam, seed: 200, look: 0.6,
      eyes: happy ? 'happy' : shock ? 'wide' : t >= ev.heart1 && t < ev.lid1 ? 'happy' : 'normal',
      brows: shock ? 'worried' : peeking ? 'worried' : 'neutral',
      mouth: happy ? 'grin' : shock ? 'o' : peeking ? 'wavy' : 'smile',
      blush: happy ? 1 : t >= ev.heart1 ? 0.8 : 0.3, sweat: peeking || shock,
    };
    if (t >= ev.point && t < ev.heart1) aOpts.gesture = 'thumbsUp';
    // his right hand rides on the lid handle
    const lf = lidLift(t);
    if (t >= ev.lid1 - BEAT * 0.5 && t < ev.hit && lf !== null) aOpts.handR = local([TIF.x - 10, TIF.y - 150 - lf], AX);
    if (happy) aOpts.handR = [140, -230];
    Ch.person(ctx, aOpts);
    if (sooty) { // soot smudges on his face (stay: it's cute)
      ctx.save(); ctx.globalAlpha = 0.55;
      for (const [dx, dy, r] of [[-34, 10, 16], [30, 22, 14], [6, -40, 18], [-10, 40, 10]]) G.ellipse(ctx, HEADA[0] + dx * SC, HEADA[1] + dy * SC, r * SC, r * 0.7 * SC, { fill: '#2E2A28', lw: 0, seed: 250 + dx });
      ctx.restore();
    }

    const sOpts = {
      x: SX, y: GROUND, s: SC, style: CAST.aisyah, seed: 300, look: -0.6, blush: 0.7, brows: 'neutral',
      eyes: t >= ev.hit && t < ev.hit + BEAT * 4 ? 'happy' : 'normal', mouth: t >= ev.hit ? 'grin' : 'smile',
    };
    if (t >= ev.heart1 && t < ev.lid1) { sOpts.eyes = 'wide'; sOpts.mouth = 'open'; }
    if (t >= ev.lid2 && t < ev.hit) { sOpts.brows = 'worried'; sOpts.mouth = 'o'; }
    // the taste: scoop from his tiffin, spoon to mouth
    let sp = null;
    if (t >= ev.scoop && t < ev.give) {
      const toMouth = t >= ev.win - BEAT * 0.5;
      const target = toMouth ? [SX - 115, HEADS[1] + 115] : [TIF.x + 120, TIF.y - 150];
      sOpts.handL = local(target, SX);
      sp = { p: target, a: toMouth ? 1.0 : -1.2, full: t >= ev.scoop + BEAT * 0.6 && t < ev.win + BEAT * 0.3 };
      if (t >= ev.win) { sOpts.eyes = 'happy'; sOpts.mouth = 'grin'; sOpts.sweat = true; }
    }
    if (t >= ev.win + BEAT && t < ev.give) { sOpts.gesture = 'thumbsUp'; sOpts.handL = undefined; sp = null; }
    if (happy) { sOpts.eyes = 'happy'; sOpts.blush = 1; sOpts.handL = local([PINK.x + 60, PINK.y - 60], SX); }
    Ch.person(ctx, sOpts);
    if (sp) spoon(ctx, sp.p[0], sp.p[1], sp.a, sp.full, 700);

    table(ctx);
    tiffin(ctx, TIF.x, TIF.y, '#5AA0D8', lf, t >= ev.hit, 'burnt', 660);
    if (t >= ev.give) {
      const k = pop(t, ev.give, 0.3);
      ctx.save(); ctx.translate(PINK.x, PINK.y); ctx.scale(k, k); tiffin(ctx, 0, 0, '#F2B6C6', null, true, 'lemak', 680); ctx.restore();
      lid(ctx, PINK.x + 10, PINK.y - 6, '#F2B6C6', 690);
    }
    flyingLid(ctx, t);
    wisps(ctx, t);

    // stamps
    for (const [t0, text, col] of [[ev.hit, 'HANGUS!', '#F2A65A'], [ev.win, 'SEDAP!', '#F9D560']]) {
      if (t < t0 || t > t0 + 1.3) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 250); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 10); ctx.scale(k, k);
      G.text(ctx, text, 0, 0, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    heartAt(ctx, AX + 40, HEADA[1] - 150, 70, ev.heart1, t);
    heartAt(ctx, AX + 110, HEADA[1] - 130, 55, ev.heart2, t);
    if (happy) for (let i = 0; i < 8; i++) heartAt(ctx, (i % 2 ? 130 : 790) + G.rnd(i, 7) * 160, SAFE.y + 750 - G.rnd(i, 8) * 300, 30 + G.rnd(i, 9) * 30, ev.give + i * 0.12, t);
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const px = b.who === 'adam' ? AX : SX;
      const w = G.measure(ctx, b.text, 52) + 70;
      const bx = clamp(px + (b.who === 'adam' ? 120 : -120), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, 640, px, HEADA[1] - 110, t, b.t0, b.t1, { size: 52 });
    }
    for (const c of S.captions) G.caption(ctx, { ...c, x: SAFE.x + 30, y: SAFE.y + 60 }, t);
    if (t < ev.point + 0.4) {
      const a = 1 - clamp((t - ev.point) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2, SAFE.y + 170, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 6', W / 2, SAFE.y + 280, { size: 90, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 340;
    G.text(ctx, 'Nasi goreng hangus...', W / 2, y, { size: 64, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'tapi hati saya', W / 2, y + 115, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'dah cair.', W / 2, y + 215, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 400, 6 * k);
    G.text(ctx, 'Next: Jumpa mak Aisyah?!', W / 2, y + 600, { size: 54, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 7 soon', W / 2, y + 690, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      park(ctx, t);
      cast(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.heart1, 0.25], [ev.hit, 0.6], [ev.win, 0.6], [ev.give, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 7, meeting Aisyah's mum at her front door. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1480;
  const SC = 1.25;

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', bottoms: 'shalwar', shorts: '#9B7BC8', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
    mak: { outfit: 'kameez', shirt: '#2E8B7A', sleeves: 'long', bottoms: 'shalwar', shorts: '#2E8B7A', hairStyle: 'hijab', hijab: '#E9DCC4', skin: '#C98A62', glasses: 'round', build: 'heavy', shoes: '#C98A62' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const YX = 165, MX = 820; // Aisyah, Mak
  const HEADY = GROUND - 404 * SC;
  const DOOR = { x0: 680, x1: 960, top: 760 };
  const local = (p, x0) => [(p[0] - x0) / SC, (p[1] - GROUND) / SC];

  // Adam walks up to the door, then trips forward on the shoes
  function adamX(t) {
    if (t < T(2, 3)) return 400;
    if (t < ev.knock1) return lerp(400, 480, ease.inOutCubic((t - T(2, 3)) / (ev.knock1 - T(2, 3))));
    if (t < ev.open) return 480;
    if (t < ev.hit) return lerp(480, 500, (t - ev.open) / (ev.hit - ev.open));
    return 500 + 15 * ease.outCubic(clamp((t - ev.hit) / 0.3));
  }
  const tripRot = (t) => (t < ev.hit ? 0 : t < ev.hit + 0.25 ? 0.5 * ease.outCubic((t - ev.hit) / 0.25) : 0.5 * Math.exp(-(t - ev.hit - 0.25) * 3));
  const BOX_HELD = (t) => [adamX(t), GROUND - 245 * SC]; // in his hands at chest height
  const MAK_HAND = [MX - 165, GROUND - 215 * SC];

  function yard(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, '#9FD3EA'); g.addColorStop(1, '#F6E3B8');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.ellipse(ctx, 160, 330, 60, 60, { fill: '#F9E27A', lw: 3, seed: 3 });
    for (let i = 0; i < 2; i++) { const x = ((i * 420 + t * 16) % (W + 300)) - 150, y = 440 + i * 80; G.ellipse(ctx, x, y, 90, 34, { fill: '#FFFFFF', lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 50, y - 20, 60, 30, { fill: '#FFFFFF', lw: 3, seed: 8 + i }); }
    // hibiscus bush + fence
    for (let i = 0; i < 7; i++) G.rrect(ctx, 20 + i * 90, 980, 26, 170, 6, { fill: '#F4F1EA', lw: 4, seed: 20 + i });
    G.line(ctx, [[0, 1020], [640, 1020]], { color: '#F4F1EA', lw: 14, seed: 30 });
    G.ellipse(ctx, 520, 1120, 120, 80, { fill: '#5E9E5A', lw: 4, seed: 31 });
    for (let i = 0; i < 4; i++) G.ellipse(ctx, 450 + i * 45, 1090 + (i % 2) * 40, 14, 14, { fill: '#E2483A', lw: 2, seed: 32 + i });
    // the house: wall, roof, doorway
    G.rrect(ctx, 620, 560, 520, GROUND - 560, 0, { fill: '#F2E6D0', lw: 6, seed: 40, hatch: { color: 'rgba(0,0,0,0.04)', gap: 16 } });
    G.poly(ctx, [[580, 580], [1150, 580], [1150, 470], [700, 470]], { fill: '#B5523A', lw: 6, seed: 41 });
    G.rrect(ctx, DOOR.x0 - 16, DOOR.top - 16, DOOR.x1 - DOOR.x0 + 32, GROUND - DOOR.top + 16, 6, { fill: '#8A5A3C', lw: 5, seed: 42 });
    G.rrect(ctx, DOOR.x0, DOOR.top, DOOR.x1 - DOOR.x0, GROUND - DOOR.top, 2, { fill: '#F3D9A4', lw: 4, seed: 43 }); // warm inside
    G.rrect(ctx, DOOR.x0 + 40, DOOR.top + 50, 90, 70, 4, { fill: '#E8C27A', lw: 3, seed: 44 }); // a frame on the inside wall
    // porch
    G.rrect(ctx, -20, GROUND - 30, W + 40, H, 0, { fill: '#C9B79C', lw: 4, seed: 50, hatch: { color: 'rgba(0,0,0,0.07)', gap: 18 } });
    G.rrect(ctx, DOOR.x0 - 30, GROUND - 22, DOOR.x1 - DOOR.x0 + 60, 26, 6, { fill: '#B5835A', lw: 4, seed: 51 }); // mat
  }

  function doorPanel(ctx, t) {
    const k = t < ev.open ? 0 : ease.outCubic(clamp((t - ev.open) / 0.35));
    const w = lerp(DOOR.x1 - DOOR.x0, 34, k);
    const kn = (t >= ev.knock1 && t < ev.knock1 + BEAT) || (t >= ev.knock2 && t < ev.knock2 + BEAT) ? Math.sin(t * 80) * 3 : 0;
    G.rrect(ctx, DOOR.x1 - w + kn, DOOR.top, w, GROUND - DOOR.top, 4, { fill: '#7A4E30', lw: 5, seed: 60 });
    if (k < 0.5) { G.rrect(ctx, DOOR.x1 - w + 30, DOOR.top + 40, w - 60, 220, 6, { lw: 4, seed: 61 }); G.rrect(ctx, DOOR.x1 - w + 30, DOOR.top + 320, w - 60, 300, 6, { lw: 4, seed: 62 }); G.ellipse(ctx, DOOR.x1 - w + 40, DOOR.top + 380, 10, 10, { fill: '#F2D08A', lw: 3, seed: 63 }); }
  }

  // the pile of shoes at the door (they scatter when he trips)
  function shoes(ctx, t) {
    const a = t - ev.hit;
    const list = [[560, -0.2, '#D94A3A'], [610, 0.3, '#3F5A8A'], [650, -0.1, '#F2B6C6'], [590, 0.5, '#2A2A2A'], [700, 0.1, '#E6A23C']];
    list.forEach(([x, r, c], i) => {
      let dx = 0, dy = 0, rr = r;
      if (a > 0) { const u = clamp(a / 0.6); dx = (i - 2) * 70 * u; dy = -Math.sin(Math.PI * u) * (80 + i * 25); rr = r + u * (i % 2 ? 6 : -6); }
      ctx.save(); ctx.translate(x + dx, GROUND - 22 + dy); ctx.rotate(rr);
      G.rrect(ctx, -34, -12, 68, 24, 12, { fill: c, lw: 3, seed: 80 + i }); ctx.restore();
    });
  }

  function cakeBox(ctx, x, y, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    G.rrect(ctx, -75, -55, 150, 100, 8, { fill: '#FFF6EA', lw: 5, seed: 700 });
    G.line(ctx, [[0, -55], [0, 45]], { color: '#E8718D', lw: 8, seed: 701 });
    G.line(ctx, [[-75, -5], [75, -5]], { color: '#E8718D', lw: 8, seed: 702 });
    G.ellipse(ctx, -14, -62, 16, 10, { fill: '#E8718D', lw: 3, seed: 703 }); G.ellipse(ctx, 14, -62, 16, 10, { fill: '#E8718D', lw: 3, seed: 704 });
    G.rrect(ctx, 20, 10, 46, 26, 4, { fill: '#8CC084', lw: 2, seed: 705 }); // a pandan-green sticker
    ctx.restore();
  }
  function boxPos(t) {
    if (t < ev.hit) return { p: BOX_HELD(t), a: 0 };
    if (t < ev.catch) {
      const u = (t - ev.hit) / (ev.catch - ev.hit);
      const p0 = BOX_HELD(ev.hit), p1 = [MAK_HAND[0] + 10, MAK_HAND[1] - 40];
      return { p: [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) - Math.sin(Math.PI * u) * 680], a: u * Math.PI * 4 };
    }
    return { p: [MAK_HAND[0] + 10, MAK_HAND[1] - 40], a: 0 };
  }

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  function cast(ctx, t) {
    const happy = t >= ev.give;
    const shock = t >= ev.hit && t < ev.catch;
    // Mak in the doorway
    if (t >= ev.open) {
      const mk = { x: MX, y: GROUND, s: SC, pose: 'stand', style: CAST.mak, seed: 400, look: -0.6, eyes: 'normal', brows: 'determined', mouth: 'flat' };
      if (shock) { mk.eyes = 'wide'; mk.brows = 'up'; mk.mouth = 'o'; mk.look = -0.3; mk.lookY = -0.5; }
      if (t >= ev.catch) { mk.eyes = 'happy'; mk.brows = 'neutral'; mk.mouth = 'grin'; mk.handL = local(MAK_HAND, MX); mk.blush = 0.4; }
      if (t >= ev.hit + 0.6 && t < ev.catch) mk.handL = local([MAK_HAND[0], MAK_HAND[1] - 40], MX);
      if (happy) mk.gesture = 'thumbsUp';
      Ch.person(ctx, mk);
    }
    doorPanel(ctx, t);

    // Aisyah on the left
    const ay = { x: YX, y: GROUND, s: SC, pose: 'stand', style: CAST.aisyah, seed: 300, look: 0.6, eyes: 'normal', brows: 'neutral', mouth: 'smile', blush: 0.5 };
    if (t >= ev.point && t < ev.heart1) { ay.brows = 'worried'; ay.mouth = 'smirk'; ay.gesture = 'point'; }
    if (shock) { ay.eyes = 'wide'; ay.mouth = 'o'; ay.brows = 'up'; ay.lookY = -0.5; }
    if (t >= ev.catch) { ay.eyes = 'happy'; ay.mouth = 'grin'; }
    if (happy) { ay.gesture = 'clap'; ay.blush = 1; }
    Ch.person(ctx, ay);

    // Adam with the cake box
    const ax = adamX(t);
    const ad = { x: ax, y: GROUND, s: SC, pose: 'stand', style: CAST.adam, seed: 200, look: 0.5, rot: tripRot(t), eyes: 'normal', brows: 'neutral', mouth: 'smile', blush: 0.3 };
    if (t < ev.point) { ad.eyes = 'happy'; }
    if (t >= ev.point && t < ev.hit) { ad.eyes = 'wide'; ad.brows = 'worried'; ad.mouth = 'wavy'; ad.sweat = true; ad.blush = 0.8; }
    if (t >= ev.open && t < ev.hit) { ad.mouth = 'grin'; ad.eyes = 'normal'; } // a nervous big smile for Mak
    const knocking = (t >= ev.knock1 - BEAT * 0.3 && t < ev.knock1 + BEAT) || (t >= ev.knock2 - BEAT * 0.3 && t < ev.knock2 + BEAT);
    const held = t < ev.hit;
    if (held) { ad.handL = [-45, -245]; ad.handR = knocking ? [165, -330 + (Math.sin((t - ev.knock1) / BEAT * Math.PI * 2) > 0 ? -10 : 10)] : [45, -245]; }
    if (shock) { ad.eyes = 'wide'; ad.mouth = 'o'; ad.brows = 'up'; ad.sweat = true; ad.handL = [-80, -470]; ad.handR = [80, -470]; }
    if (t >= ev.catch) { ad.eyes = 'happy'; ad.mouth = 'grin'; ad.brows = 'neutral'; ad.sweat = t < ev.give; ad.blush = 1; }
    Ch.person(ctx, ad);
    shoes(ctx, t);
    const b = boxPos(t);
    if (held) { const hl = [ax - 45 * SC, GROUND - 245 * SC]; cakeBox(ctx, knocking ? hl[0] + 20 : b.p[0], b.p[1], 0); }
    else cakeBox(ctx, b.p[0], b.p[1], b.a);

    // stamps
    for (const [t0, text, col] of [[ev.hit, 'ADOI!', '#F2A65A'], [ev.catch, 'TANGKAP!', '#9CCBB8'], [ev.give, 'LULUS!', '#F9D560']]) {
      if (t < t0 || t > t0 + 1.3) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 230); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 10); ctx.scale(k, k);
      G.text(ctx, text, 0, 0, { size: 140, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    heartAt(ctx, ax + 40, HEADY - 150, 70, ev.heart1, t);
    heartAt(ctx, ax + 110, HEADY - 130, 55, ev.heart2, t);
    if (happy) for (let i = 0; i < 8; i++) heartAt(ctx, 130 + G.rnd(i, 7) * 760, SAFE.y + 650 - G.rnd(i, 8) * 250, 30 + G.rnd(i, 9) * 30, ev.give + i * 0.12, t);
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const px = b.who === 'adam' ? adamX(t) : b.who === 'mak' ? MX : YX;
      const w = G.measure(ctx, b.text, 50) + 70;
      const bx = clamp(px + (b.who === 'mak' ? -120 : 120), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, 660, px, HEADY - 125, t, b.t0, b.t1, { size: 50 });
    }
    for (const c of S.captions) G.caption(ctx, { ...c, x: SAFE.x + 30, y: SAFE.y + 60 }, t);
    if (t < ev.point + 0.4) {
      const a = 1 - clamp((t - ev.point) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2, SAFE.y + 170, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 7', W / 2, SAFE.y + 280, { size: 90, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 340;
    G.text(ctx, 'Kek hampir jatuh...', W / 2, y, { size: 64, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'tapi restu Mak', W / 2, y + 115, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'dah dapat.', W / 2, y + 215, { size: 84, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 400, 6 * k);
    G.text(ctx, 'Next: Ayah Aisyah pula?!', W / 2, y + 600, { size: 54, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 8 soon', W / 2, y + 690, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      yard(ctx, t);
      cast(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.heart1, 0.25], [ev.hit, 0.6], [ev.catch, 0.6], [ev.give, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

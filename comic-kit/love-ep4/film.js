// THE FILM: Payung Boy Part 4, first date at the mamak. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1480;
  const SC = 1.25; // character scale

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#E8718D', bottoms: 'shalwar', shorts: '#E8718D', hairStyle: 'hijab', hijab: '#F2D08A', skin: '#D59B72', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;

  const sunny = (t) => 1 - clamp((t - ev.achoo) / 0.2); // sun until the thunder
  const rainAmt = (t) => t >= ev.achoo ? 1 : 0;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);

  function sky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, '#1B2A4A'); g.addColorStop(1, '#3E4E78');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.ellipse(ctx, 860, 260, 60, 60, { fill: '#F6F0D2', lw: 3, seed: 3 });
    for (let i = 0; i < 18; i++) G.ellipse(ctx, G.rnd(i, 1) * W, 120 + G.rnd(i, 2) * 500, 4, 4, { fill: '#F6F0D2', lw: 0, seed: 10 + i });
    // the stall: an awning, a sign, string lights
    G.rrect(ctx, -20, 720, W + 40, 760, 0, { fill: '#E9DCC4', lw: 4, seed: 20, hatch: { color: 'rgba(80,40,20,0.08)', gap: 12 } });
    for (let i = 0; i < 9; i++) G.poly(ctx, [[-20 + i * 140, 700], [120 + i * 140, 700], [120 + i * 140, 790], [50 + i * 140, 830], [-20 + i * 140, 790]], { fill: i % 2 ? '#F6F0E2' : '#2F7D6D', lw: 4, seed: 30 + i });
    G.rrect(ctx, 260, 540, 560, 130, 14, { fill: '#D94A3A', lw: 5, seed: 40 });
    G.decor(() => G.text(ctx, 'RESTORAN MAMAK 24 JAM', 540, 618, { size: 40, fam: 'Bungee', weight: 400, align: 'center', color: '#F9E27A' }));
    ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = '#2A2320'; ctx.beginPath(); ctx.moveTo(-20, 870); ctx.quadraticCurveTo(W / 2, 960, W + 20, 870); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 14; i++) { const u = i / 13, x = -20 + u * (W + 40), y = 870 + Math.sin(Math.PI * u) * 45 + 16; const on = (Math.floor(t * 3) + i) % 3 !== 0; G.ellipse(ctx, x, y, 12, 15, { fill: on ? '#F9D560' : '#C9A44A', lw: 2, seed: 50 + i }); }
    // the TV on the wall and a counter
    G.rrect(ctx, 80, 960, 220, 140, 8, { fill: '#2A2A2E', lw: 4, seed: 60 }); G.rrect(ctx, 96, 976, 188, 108, 4, { fill: '#4A90D9', lw: 2, seed: 61 });
    G.rrect(ctx, 720, 1000, 320, 300, 8, { fill: '#B5553C', lw: 4, seed: 62 }); G.rrect(ctx, 740, 1020, 280, 90, 6, { fill: '#BFE0F4', lw: 3, seed: 63 });
    // the floor
    G.rrect(ctx, -20, GROUND - 40, W + 40, H, 0, { fill: '#8E8A94', lw: 4, seed: 70, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
  }

  function rain(ctx, t) {
    const a = rainAmt(t); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = 0.6 * a; ctx.strokeStyle = '#E4EEF6'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 160; i++) {
      const sp = 1500 + G.rnd(i, 2) * 700, x0 = G.rnd(i, 1) * (W + 300) - 150;
      const y = ((t * sp + G.rnd(i, 3) * 3000) % (H + 300)) - 150, x = x0 - y * 0.12;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 7, y + 46); ctx.stroke();
    }
    ctx.restore();
  }

  function umbrella(ctx, x, y, s, color, tilt = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
    G.line(ctx, [[0, 0], [0, -330]], { color: '#3A2A20', lw: 8, seed: 120 });
    G.line(ctx, [[0, 0], [0, 30], [-26, 34], [-30, 12]], { color: '#3A2A20', lw: 8, seed: 121 });
    const pts = []; for (let i = 0; i <= 24; i++) { const a = Math.PI + (i / 24) * Math.PI; pts.push([Math.cos(a) * 280, -330 + Math.sin(a) * 150]); }
    for (let i = 4; i >= 0; i--) { const x0 = 280 - i * 112; pts.push([x0 - 56, -312]); pts.push([x0 - 112, -330]); }
    G.poly(ctx, pts, { fill: color, lw: 6, seed: 122, step: 30, hatch: { color: 'rgba(0,0,0,0.08)', gap: 12 } });
    for (const dx of [-112, 0, 112]) G.line(ctx, [[0, -480], [dx * 1.1, -330]], { color: 'rgba(40,20,20,0.5)', lw: 3, seed: 123 + dx });
    G.ellipse(ctx, 0, -486, 10, 10, { fill: '#3A2A20', lw: 3, seed: 126 });
    ctx.restore();
  }

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  function bench(ctx, x) {
    for (const lx of [-200, 200]) G.rrect(ctx, x + lx - 10, GROUND - 190 * SC, 20, 190 * SC, 4, { fill: '#5A4A42', lw: 3, seed: 500 + lx });
    G.rrect(ctx, x - 260, GROUND - 205 * SC, 520, 32, 6, { fill: '#B98A5E', lw: 4, seed: 502 });
    G.rrect(ctx, x - 260, GROUND - 330 * SC, 520, 26, 6, { fill: '#B98A5E', lw: 4, seed: 503 });
    for (const lx of [-200, 200]) G.line(ctx, [[x + lx, GROUND - 205 * SC], [x + lx, GROUND - 330 * SC]], { color: '#5A4A42', lw: 8, seed: 504 + lx });
  }
  function flask(ctx, x, y, t) {
    G.rrect(ctx, x - 24, y - 110, 48, 110, 10, { fill: '#3D7A74', lw: 4, seed: 520 });
    G.rrect(ctx, x - 26, y - 128, 52, 22, 5, { fill: '#2A2320', lw: 3, seed: 521 });
    for (let i = 0; i < 3; i++) { const a = ((t * 0.8 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 0.6 * (1 - a); G.line(ctx, [[x - 10 + i * 10, y - 135 - a * 90], [x - 4 + i * 10 + Math.sin(t * 4 + i) * 8, y - 165 - a * 90]], { color: '#FFFFFF', lw: 5, seed: 530 + i }); ctx.restore(); }
  }
  function closedUmbrella(ctx, x, y) {
    G.line(ctx, [[x, y], [x, y - 360]], { color: '#3A2A20', lw: 7, seed: 540 });
    G.poly(ctx, [[x, y - 380], [x + 26, y - 120], [x - 26, y - 120]], { fill: '#D94A6A', lw: 4, seed: 541, step: 20 });
    G.line(ctx, [[x, y], [x, y + 26], [x - 24, y + 30], [x - 28, y + 10]], { color: '#3A2A20', lw: 7, seed: 542 });
  }

  function tehTarik(ctx, x, y) {
    G.rrect(ctx, x - 26, y - 90, 52, 90, 8, { fill: '#C68A4E', lw: 4, seed: 570 });
    G.rrect(ctx, x - 26, y - 100, 52, 24, 8, { fill: '#F4E6CF', lw: 3, seed: 571 });
  }
  function stool(ctx, x, y) {
    G.rrect(ctx, x - 70, y, 140, 26, 10, { fill: '#D94A3A', lw: 4, seed: 600 + x });
    for (const s of [-1, 1]) G.line(ctx, [[x + s * 50, y + 20], [x + s * 70, GROUND - 40]], { color: '#B5382A', lw: 10, seed: 601 + x + s });
  }
  function mamakTable(ctx, x, y) {
    G.line(ctx, [[x, y], [x, GROUND - 40]], { color: '#B9B4C0', lw: 14, seed: 610 });
    G.line(ctx, [[x - 90, GROUND - 40], [x + 90, GROUND - 40]], { color: '#B9B4C0', lw: 10, seed: 611 });
    G.rrect(ctx, x - 190, y - 20, 380, 30, 8, { fill: '#F6F0E2', lw: 4, seed: 612 });
    G.ellipse(ctx, x - 100, y - 26, 70, 14, { fill: '#FFFFFF', lw: 3, seed: 613 }); G.ellipse(ctx, x - 100, y - 32, 46, 10, { fill: '#E9C46A', lw: 2, seed: 614 }); // roti canai
    tehTarik(ctx, x + 30, y - 18); tehTarik(ctx, x + 110, y - 18);
  }
  function wallet(ctx, x, y, open) {
    if (!open) { G.rrect(ctx, x - 50, y - 34, 100, 68, 10, { fill: '#6B4E3A', lw: 4, seed: 620 }); return; }
    G.poly(ctx, [[x - 100, y - 40], [x, y - 20], [x + 100, y - 40], [x + 100, y + 30], [x, y + 40], [x - 100, y + 30]], { fill: '#6B4E3A', lw: 4, seed: 621 });
    G.line(ctx, [[x, y - 20], [x, y + 40]], { color: '#2A2320', lw: 3, seed: 622 });
  }
  function moth(ctx, x, y, t, seed) {
    const f = Math.sin(t * 30 + seed) * 0.6;
    for (const s of [-1, 1]) G.ellipse(ctx, x + s * 14, y, 16, 10 + f * 6, { fill: '#B9AE98', lw: 2, seed: seed + s });
    G.ellipse(ctx, x, y, 5, 10, { fill: '#5A4A42', lw: 0, seed: seed + 3 });
  }
  function receipt(ctx, x, y, note, k) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); ctx.scale(k, k);
    G.poly(ctx, [[-70, -90], [70, -90], [70, 90], [55, 80], [40, 90], [25, 80], [10, 90], [-5, 80], [-20, 90], [-35, 80], [-50, 90], [-70, 80]], { fill: '#FFFFFF', lw: 3, seed: 630 });
    G.decor(() => { G.text(ctx, 'BIL', 0, -55, { size: 26, fam: 'Bungee', weight: 400, align: 'center', color: '#2A2320' }); G.text(ctx, 'RM 12.50', 0, -15, { size: 26, fam: 'Patrick Hand', weight: 400, align: 'center', color: '#2A2320' }); });
    if (note) { G.decor(() => G.text(ctx, 'Date 2?', 0, 30, { size: 32, fam: 'Permanent Marker', weight: 400, align: 'center', color: '#D94A6A' })); G.heart(ctx, 0, 62, 0.6); }
    ctx.restore();
  }

  function cast(ctx, t) {
    const AX = 290, TX = 540;
    const seatY = GROUND - 220 * SC;
    stool(ctx, AX, seatY - 6);
    const sx0 = 1300, sx1 = 800;
    let sx = sx1, seated = t >= ev.arrive, walk;
    if (t < ev.walk) sx = 1500;
    else if (t < ev.arrive) sx = lerp(sx0, sx1, (t - ev.walk) / (ev.arrive - ev.walk)), walk = (t - ev.walk) * 2.6;
    if (seated) stool(ctx, sx1, seatY - 6);
    const empty = t >= ev.achoo && t < ev.share;
    const happy = t >= ev.rainbow;
    const aOpts = {
      x: AX, y: seatY, s: SC, pose: 'sit', style: CAST.adam, seed: 200,
      eyes: happy ? 'happy' : empty ? 'wide' : t >= ev.heart1 && t < ev.offer ? 'wide' : t >= ev.offer && t < ev.give ? 'happy' : 'normal',
      brows: empty ? 'worried' : t >= ev.offer && t < ev.give ? 'determined' : 'neutral',
      mouth: happy ? 'grin' : empty ? 'o' : t >= ev.heart1 && t < ev.offer ? 'o' : 'grin',
      blush: t >= ev.heart1 ? 1 : 0.3, look: t >= ev.walk ? 0.6 : 0, sweat: empty,
    };
    if (t >= ev.offer && t < ev.give) aOpts.gesture = 'thumbsUp';
    if (t >= ev.give + BEAT * 2 && t < ev.share) aOpts.handR = [130, -150];
    if (happy) aOpts.handR = [140, -170];
    Ch.person(ctx, aOpts);
    const sOpts = {
      x: sx, y: seated ? seatY : GROUND, s: SC, pose: seated ? 'sit' : 'walk', walk, style: CAST.aisyah, seed: 300,
      eyes: t >= ev.achoo + 0.4 ? 'happy' : 'normal', mouth: t >= ev.achoo + 0.4 ? 'grin' : 'smile', blush: 0.7, look: -0.6, brows: 'neutral',
    };
    if (t >= ev.share && t < ev.rainbow) sOpts.handR = [-170, -150]; // slides the receipt over
    Ch.person(ctx, sOpts);
    mamakTable(ctx, TX, GROUND - 260);
    // the bill lands on the table, then the note comes back to Adam
    if (t >= ev.give && t < ev.rainbow) receipt(ctx, TX - 10, GROUND - 330, false, t < ev.give + 0.15 ? 1.3 : 1);
    if (happy) { const k = ease.outBack(clamp((t - ev.rainbow) / 0.3), 2); receipt(ctx, W / 2, SAFE.y + 360, true, 2.3 * k); }
    // the wallet
    if (t >= ev.give + BEAT * 2 && t < ev.share) {
      const wx = AX + 130 * SC + 30, wy = seatY - 150 * SC;
      wallet(ctx, wx, wy, t >= ev.achoo);
      if (t >= ev.achoo) for (let i = 0; i < 4; i++) { const a = t - ev.achoo; moth(ctx, wx + Math.sin(a * 3 + i * 2) * 60 + (i - 1.5) * 40, wy - 40 - a * (160 + i * 40), t, 640 + i * 5); }
    }
    if (t >= ev.achoo && t < ev.achoo + 1.3) { ctx.save(); ctx.translate(W / 2, SAFE.y + 250); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - ev.achoo) * 10); ctx.scale(k, k); G.text(ctx, 'KOSONG?!', 0, 0, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560', stroke: '#2A2320', strokeW: 14 }); ctx.restore(); }
    // heartbeats
    heartAt(ctx, AX + 40, seatY - 560 * SC, 70, ev.heart1, t);
    heartAt(ctx, AX + 110, seatY - 540 * SC, 55, ev.heart2, t);
    if (happy) for (let i = 0; i < 8; i++) heartAt(ctx, (i % 2 ? 130 : 790) + G.rnd(i, 7) * 160, SAFE.y + 650 - G.rnd(i, 8) * 300, 30 + G.rnd(i, 9) * 30, ev.rainbow + i * 0.12, t);
    return { ax: AX, sx };
  }

  function words(ctx, t, pos) {
    for (const b of S.bubbles) {
      const px = b.who === 'adam' ? pos.ax : pos.sx;
      const bx = clamp(px + (b.who === 'adam' ? 120 : -120), SAFE.x + 260, SAFE.x + SAFE.w - 260);
      G.bubble(ctx, b.text, bx, SAFE.y + 380, px, (b.who === 'adam' ? GROUND - 560 * SC : GROUND - 720 * SC) + 60, t, b.t0, b.t1, { size: 52 });
    }
    for (const c of S.captions) G.caption(ctx, { ...c, x: SAFE.x + 30, y: SAFE.y + 60 }, t);
    // title
    if (t < ev.walk + 0.4) {
      const a = 1 - clamp((t - ev.walk) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2, SAFE.y + 190, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 4', W / 2, SAFE.y + 300, { size: 90, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a * 0.92; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 380;
    G.text(ctx, 'Roti canai, teh tarik...', W / 2, y, { size: 62, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'dan awak.', W / 2, y + 120, { size: 96, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 300, 7 * k);
    G.text(ctx, 'Next: Date 2... where?', W / 2, y + 540, { size: 50, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Comment your idea! Part 5 soon', W / 2, y + 640, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      sky(ctx, t);
      const pos = cast(ctx, t);
      const flash = (t >= ev.give ? 0.35 * Math.exp(-(t - ev.give) * 14) : 0) + (t >= ev.achoo && t < ev.achoo + 1 ? 0.6 * Math.exp(-(t - ev.achoo) * 12) : 0) + (t >= ev.rainbow ? 0.7 * Math.exp(-(t - ev.rainbow) * 10) : 0);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${flash})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t, pos);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Payung Boy Part 8, a game of dam with Aisyah's father. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const FLOOR = 1400; // hip line of the two men sitting cross-legged
  const SC = 1.25;

  const CAST = {
    adam: { outfit: 'shirt', shirt: '#3D7A74', collar: '#F6F0E2', bottoms: 'pants', pants: '#2A3550', skin: '#C98A62', hairStyle: 'short', shoes: '#2A2A2A' },
    aisyah: { outfit: 'kameez', shirt: '#9B7BC8', bottoms: 'shalwar', shorts: '#9B7BC8', hairStyle: 'hijab', hijab: '#F2B6C6', skin: '#D59B72', shoes: '#F4F1EA' },
    ayah: { outfit: 'kameez', shirt: '#3F5A8A', sleeves: 'long', bottoms: 'shalwar', shorts: '#4A3F3A', skin: '#B97A55', hairStyle: 'short', hair: '#8A8A8A', headwear: 'topi', headwearColor: '#F6F3EA', facialHair: 'mustache', build: 'heavy', shoes: '#B97A55' },
  };
  globalThis.CAST = CAST;
  const pop = (t, t0, d = 0.3) => ease.outBack(clamp((t - t0) / d), 2.5);
  const AX = 260, DX = 820, YX = 540; // Ayah, aDam, aisYah
  const HEAD = { ayah: [AX, FLOOR - 254 * SC], adam: [DX, FLOOR - 254 * SC], aisyah: [YX, 1210 - 404 * 0.92] };
  const TAB = { x0: 390, x1: 690, top: 1290 };
  const BOARD = { cx: 540, cy: 1262, w: 250, h: 64 };
  const local = (p, x0) => [(p[0] - x0) / SC, (p[1] - FLOOR) / SC];

  // board squares (squashed top-down view): col 0..7, row 0..3 (4 visible rows)
  const sq = (c, r) => [BOARD.cx - BOARD.w / 2 + (c + 0.5) * (BOARD.w / 8) + (r - 1.5) * 4, BOARD.cy - BOARD.h / 2 + (r + 0.5) * (BOARD.h / 4)];
  // pieces: ayah (cream) on the left rows, adam (red) on the right; three red ones get jumped
  const PIECES = [];
  for (let i = 0; i < 8; i++) PIECES.push({ who: 'ayah', c: i % 2 ? 1 : 0, r: i % 4, k: i });
  for (let i = 0; i < 6; i++) PIECES.push({ who: 'adam', c: i % 2 ? 6 : 7, r: i % 4, k: 8 + i });
  PIECES.forEach((p, i) => { p.c = p.who === 'ayah' ? (i < 4 ? 0 : 2) : (i < 11 ? 7 : 5); p.r = i % 4; });
  const JUMPED = [8, 9, 10]; // index of red pieces that Ayah takes

  function room(ctx, t) {
    ctx.fillStyle = '#F1DDBF'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [0, 0, W, 1240], { color: 'rgba(0,0,0,0.035)', gap: 18 });
    // window with curtains (left)
    G.rrect(ctx, 50, 440, 240, 300, 6, { fill: '#BFE3F0', lw: 5, seed: 10 });
    G.line(ctx, [[170, 440], [170, 740]], { lw: 5, seed: 11 }); G.line(ctx, [[50, 590], [290, 590]], { lw: 5, seed: 12 });
    G.poly(ctx, [[30, 420], [110, 420], [80, 760], [30, 760]], { fill: '#D96A5A', lw: 4, seed: 13 });
    G.poly(ctx, [[230, 420], [310, 420], [310, 760], [260, 760]], { fill: '#D96A5A', lw: 4, seed: 14 });
    // kitchen doorway in the middle with a curtain pulled aside
    G.rrect(ctx, 400, 560, 280, 680, 4, { fill: '#E8C890', lw: 5, seed: 20 });
    G.poly(ctx, [[400, 560], [470, 560], [430, 900], [400, 900]], { fill: '#6FA08A', lw: 4, seed: 21 });
    // a landscape frame + a wall clock (right)
    G.rrect(ctx, 780, 480, 220, 150, 6, { fill: '#9CC98A', lw: 5, seed: 30 });
    G.poly(ctx, [[790, 620], [860, 540], [920, 600], [960, 560], [990, 620]], { fill: '#6E9A5E', lw: 3, seed: 31 });
    G.ellipse(ctx, 890, 760, 50, 50, { fill: '#FFFFFF', lw: 5, seed: 32 });
    const ang = t * 0.8; G.line(ctx, [[890, 760], [890 + Math.sin(ang) * 34, 760 - Math.cos(ang) * 34]], { lw: 4, seed: 33 }); G.line(ctx, [[890, 760], [912, 770]], { lw: 5, seed: 34 });
    // floor + carpet
    G.rrect(ctx, -20, 1240, W + 40, H, 0, { fill: '#B98B62', lw: 4, seed: 40, hatch: { color: 'rgba(0,0,0,0.07)', gap: 16 } });
    G.ellipse(ctx, W / 2, 1420, 520, 110, { fill: '#B5523A', lw: 4, seed: 41 });
    G.ellipse(ctx, W / 2, 1420, 440, 80, { lw: 3, color: '#F2D08A', seed: 42 });
  }

  function table(ctx) {
    for (const x of [TAB.x0 + 30, TAB.x1 - 30]) G.line(ctx, [[x, TAB.top + 30], [x, 1420]], { color: '#5A3E2A', lw: 16, seed: 50 + x });
    G.rrect(ctx, TAB.x0, TAB.top, TAB.x1 - TAB.x0, 34, 8, { fill: '#8A5A3C', lw: 5, seed: 52 });
  }

  // flip state of the board after the hit
  const flipU = (t) => clamp((t - ev.hit) / 0.7);
  function board(ctx, t) {
    const u = flipU(t);
    const lift = t < ev.hit ? 0 : -Math.sin(Math.PI * u) * 180;
    const rot = t < ev.hit ? 0 : ease.outCubic(u) * Math.PI;
    const x = BOARD.cx + (t < ev.hit ? 0 : u * 40);
    ctx.save(); ctx.translate(x, BOARD.cy + lift + (t < ev.hit ? 0 : u * 8)); ctx.rotate(rot);
    G.rrect(ctx, -BOARD.w / 2 - 8, -BOARD.h / 2 - 8, BOARD.w + 16, BOARD.h + 16, 6, { fill: '#6B4428', lw: 4, seed: 60 });
    for (let c = 0; c < 8; c++) for (let r = 0; r < 4; r++) if ((c + r) % 2) { ctx.fillStyle = '#2A2320'; ctx.fillRect(-BOARD.w / 2 + c * BOARD.w / 8, -BOARD.h / 2 + r * BOARD.h / 4, BOARD.w / 8, BOARD.h / 4); } else { ctx.fillStyle = '#E9D2A6'; ctx.fillRect(-BOARD.w / 2 + c * BOARD.w / 8, -BOARD.h / 2 + r * BOARD.h / 4, BOARD.w / 8, BOARD.h / 4); }
    ctx.restore();
  }
  function piece(ctx, x, y, who, seed, big = 1) {
    G.ellipse(ctx, x, y, 13 * big, 8 * big, { fill: who === 'ayah' ? '#F6F3EA' : '#D94A3A', lw: 3, seed });
  }
  function pieces(ctx, t) {
    PIECES.forEach((p, i) => {
      const ji = JUMPED.indexOf(i);
      if (ji >= 0 && t >= ev.jumps[ji]) return; // taken off the board (Ayah's pile)
      let [x, y] = sq(p.c, p.r);
      if (p.who === 'ayah' && i === 1 && t >= ev.jumps[0]) { const k = ev.jumps.filter((j) => t >= j).length; [x, y] = sq(2 + k * 1, k % 2 ? 2 : 1); }
      if (t >= ev.hit) {
        const a = t - ev.hit, d = 0.7 + G.rnd(i, 3) * 0.4, u = clamp(a / d);
        const onKopiah = i === 12;
        const tx = onKopiah ? HEAD.ayah[0] + 6 : 150 + G.rnd(i, 1) * 780, ty = onKopiah ? HEAD.ayah[1] - 128 : 1440 + G.rnd(i, 2) * 50;
        x = lerp(x, tx, u); y = lerp(y, ty, u) - Math.sin(Math.PI * u) * (260 + G.rnd(i, 4) * 200);
        if (onKopiah && t >= ev.laugh) y += Math.abs(Math.sin((t - ev.laugh) * 18)) * -10; // it bounces while he laughs
      }
      piece(ctx, x, y, p.who, 80 + i, i === 12 && t >= ev.hit ? 1.5 : 1);
    });
    // Ayah's pile of captured red pieces next to him
    const n = ev.jumps.filter((j) => t >= j).length;
    if (t < ev.hit) for (let k = 0; k < n; k++) piece(ctx, TAB.x0 + 34, TAB.top + 14 - k * 9, 'adam', 120 + k);
  }

  function heartAt(ctx, x, y, s, t0, t) {
    if (t < t0) return; const a = t - t0; if (a > 1.6) return;
    ctx.save(); ctx.globalAlpha = 1 - clamp((a - 1.1) / 0.5); G.heart(ctx, x, y - a * 90, (s / 32) * pop(t, t0, 0.25)); ctx.restore();
  }

  function cast(ctx, t) {
    const happy = t >= ev.give, laughing = t >= ev.laugh;
    const shock = t >= ev.hit && t < ev.laugh;
    // Aisyah peeks from the kitchen doorway
    const ay = { x: YX, y: 1210, s: 0.92, pose: 'stand', style: CAST.aisyah, seed: 300, look: 0, eyes: 'normal', brows: 'neutral', mouth: 'smile', blush: 0.4, shadow: false };
    if (t >= ev.jumps[0] && t < ev.hit) { ay.brows = 'worried'; ay.mouth = 'wavy'; ay.look = 0.4; }
    if (shock) { ay.eyes = 'wide'; ay.mouth = 'o'; ay.brows = 'up'; ay.handL = [-40, -330]; ay.handR = [40, -330]; }
    if (laughing) { ay.eyes = 'happy'; ay.mouth = 'grin'; ay.brows = 'neutral'; }
    if (happy) { ay.gesture = 'clap'; ay.blush = 1; }
    Ch.person(ctx, ay);
    table(ctx);

    // Ayah, cross-legged on the left
    const ya = { x: AX, y: FLOOR, s: SC, pose: 'floor', style: CAST.ayah, seed: 400, look: 0.5, eyes: 'normal', brows: 'determined', mouth: 'flat' };
    const jumping = ev.jumps.some((j) => t >= j - BEAT * 0.35 && t < j + BEAT * 0.4);
    if (jumping) ya.handR = local([BOARD.cx - 30, BOARD.cy - 20], AX);
    if (t >= ev.ask && t < ev.ask + BEAT * 3) ya.handR = local([BOARD.cx - 90, BOARD.cy - 10], AX);
    if (shock) { ya.eyes = 'normal'; ya.brows = 'determined'; ya.mouth = 'flat'; ya.look = 0.3; ya.lookY = -0.2; }
    if (laughing) { ya.eyes = 'happy'; ya.brows = 'neutral'; ya.mouth = 'grin'; ya.rot = 0.04 * Math.sin((t - ev.laugh) * 18) * Math.exp(-(t - ev.laugh) * 0.8); ya.handL = [-60, -120]; ya.handR = [60, -120]; ya.blush = 0.4; }
    if (happy) { ya.gesture = 'thumbsUp'; ya.handL = undefined; ya.handR = undefined; }
    Ch.person(ctx, ya);

    // Adam, cross-legged on the right; his knee bumps the table at the hit
    const ad = { x: DX, y: FLOOR, s: SC, pose: 'floor', style: CAST.adam, seed: 200, look: -0.5, eyes: 'normal', brows: 'neutral', mouth: 'smile', blush: 0.3 };
    if (t < ev.ask) ad.eyes = 'happy';
    if (t >= ev.ask && t < ev.hit) { ad.eyes = 'wide'; ad.brows = 'worried'; ad.mouth = 'wavy'; ad.sweat = true; ad.blush = 0.8; }
    if (t >= ev.turn && t < ev.hit) { ad.handL = local([BOARD.cx + 70 - 40 * clamp((t - ev.turn) / (ev.hit - ev.turn)), BOARD.cy - 10], DX); }
    if (t >= ev.reach && t < ev.hit + 0.3) ad.rot = -0.08 * Math.sin(Math.PI * clamp((t - ev.reach) / (ev.hit + 0.3 - ev.reach)));
    if (shock) { ad.eyes = 'wide'; ad.mouth = 'o'; ad.brows = 'up'; ad.sweat = true; ad.handL = [-60, -300]; ad.handR = [60, -300]; }
    if (laughing) { ad.eyes = 'happy'; ad.mouth = 'grin'; ad.brows = 'neutral'; ad.sweat = t < ev.give; ad.blush = 1; ad.handL = ad.handR = undefined; }
    Ch.person(ctx, ad);
    board(ctx, t);
    pieces(ctx, t);

    // stamps
    for (const [t0, text, col, sz] of [[ev.hit, 'ALAMAK!', '#F2A65A', 140], [ev.laugh, 'HAHAHA!', '#F9D560', 140], [ev.give, 'DITERIMA!', '#9CCBB8', 120]]) {
      if (t < t0 || t > t0 + 1.3) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 130); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 10); ctx.scale(k, k);
      G.text(ctx, text, 0, 0, { size: sz, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    heartAt(ctx, DX + 30, HEAD.adam[1] - 170, 70, ev.heart1, t);
    heartAt(ctx, DX + 110, HEAD.adam[1] - 140, 55, ev.heart2, t);
    if (happy) for (let i = 0; i < 8; i++) heartAt(ctx, 130 + G.rnd(i, 7) * 820, SAFE.y + 560 - G.rnd(i, 8) * 220, 30 + G.rnd(i, 9) * 30, ev.give + i * 0.12, t);
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const hd = HEAD[b.who];
      const size = 48, w = G.measure(ctx, b.text, size) + 70;
      const off = b.who === 'ayah' ? 150 : b.who === 'adam' ? -150 : 0;
      const by = b.who === 'aisyah' ? 560 : 760;
      const bx = clamp(hd[0] + off, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, hd[0], hd[1] - (b.who === 'aisyah' ? 100 : 125), t, b.t0, b.t1, { size });
    }
    for (const c of S.captions) G.caption(ctx, { ...c, x: SAFE.x + 30, y: SAFE.y + 260 }, t);
    if (t < ev.ask + 0.4) {
      const a = 1 - clamp((t - ev.ask) / 0.4);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PAYUNG BOY', W / 2, SAFE.y + 110, { size: 110, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'PART 8', W / 2, SAFE.y + 220, { size: 90, align: 'center', fam: 'Bungee', weight: 400, color: '#F2B6C6', stroke: '#2A2320', strokeW: 10 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = clamp((t - ev.end) / 0.5);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFF3EC'; ctx.fillRect(0, 0, W, H); ctx.restore();
    ctx.save(); ctx.globalAlpha = a;
    const y = SAFE.y + 300;
    G.text(ctx, 'Kalah main dam...', W / 2, y, { size: 66, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'tapi menang', W / 2, y + 120, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    G.text(ctx, 'hati Ayah.', W / 2, y + 225, { size: 88, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A6A' });
    const k = 1 + 0.08 * Math.sin((t - ev.end) / BEAT * Math.PI); G.heart(ctx, W / 2, y + 410, 6 * k);
    G.text(ctx, 'Next: Hari jadi Aisyah?!', W / 2, y + 610, { size: 54, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'Part 9 soon', W / 2, y + 700, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#3D7A74' });
    ctx.restore();
  }

  Studio.film({
    draw(ctx, t) {
      room(ctx, t);
      cast(ctx, t);
      let flash = 0;
      for (const [e, k] of [[ev.heart1, 0.25], [ev.hit, 0.6], [ev.laugh, 0.6], [ev.give, 0.6]]) if (t >= e) flash += k * Math.exp(-(t - e) * 12);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
      if (t >= ev.end) endCard(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

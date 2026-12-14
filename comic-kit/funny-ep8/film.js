// THE FILM: Monyet Curi. A park bench, a tree, one cheeky monkey. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1500;
  const SC = 1.2;

  const CAST = {
    hafiz: { outfit: 'tee', shirt: '#E06A4A', bottoms: 'shorts', shorts: '#3F5A8A', skin: '#B97A55', hairStyle: 'short', hair: '#1E1A18', headwear: 'cap', headwearColor: '#2E8B7A', build: 'regular', shoes: '#F4F1EA' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.win;
  const HX = 380, SEAT = GROUND - 210 * SC;
  const HEAD = [HX, SEAT - 254 * SC];
  const BENCH_Y = SEAT + 15; // top of the seat plank
  const BRANCH_Y = 560;
  const HOME = [900, BRANCH_Y + 4];
  const HW = (h) => [HX + h[0] * SC, SEAT + h[1] * SC]; // Hafiz hand target -> world
  const L = (p) => [(p[0] - HX) / SC, (p[1] - SEAT) / SC]; // world -> Hafiz hand target

  // ---- where things are ----
  const BAN_HAND = [110, -235], KER_HAND = [-135, -55];
  const BAN = HW(BAN_HAND), KER = HW(KER_HAND);
  const TIF_HUG = [HX, SEAT - 120 * SC];
  const MSPOT = [700, BENCH_Y]; // monkey stands on the bench end for the tug
  const tc = (t) => (t < ev.freeze ? t : t < ev.win ? ev.freeze : t); // clock that stops during the freeze
  function tiffinPos(t) {
    if (t < ev.hug) return { p: [640, BENCH_Y - 70], a: 0 };
    if (t < ev.round3) { const u = ease.inOutCubic(clamp((t - ev.hug) / 0.35)); return { p: [lerp(640, TIF_HUG[0], u), lerp(BENCH_Y - 70, TIF_HUG[1], u) - Math.sin(Math.PI * u) * 60], a: 0 }; }
    if (t < ev.win) { const c = tc(t), k = clamp((c - ev.round3) / 0.3); return { p: [TIF_HUG[0] + 90 * k + 45 * Math.sin((c - ev.round3) * 13) * k, TIF_HUG[1]], a: 0.12 * Math.sin((c - ev.round3) * 13) * k }; }
    const u = ease.outBack(clamp((t - ev.win) / 0.25), 2);
    return { p: [lerp(TIF_HUG[0] + 90, TIF_HUG[0], u), TIF_HUG[1]], a: 0 };
  }
  const swoop = (a, b, u, h) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * h];
  // the monkey: feet position, which hand target (world) and what it carries
  function monkeyState(t) {
    const B = BEAT;
    const grabBan = [BAN[0] + 60, BAN[1] + 95], grabKer = [KER[0] - 40, KER[1] + 95];
    if (t < ev.round1 - B) return { p: HOME, item: null, face: 'watch' };
    if (t < ev.round1) return { p: swoop(HOME, grabBan, ease.inCubic((t - ev.round1 + B) / B), 200), item: null, face: 'grin', reach: BAN };
    if (t < ev.round1 + 0.6) return { p: swoop(grabBan, HOME, ease.outCubic((t - ev.round1) / 0.6), 260), item: 'banana', face: 'grin' };
    if (t < ev.round2 - B) return { p: HOME, item: 'banana', face: 'eat' };
    if (t < ev.round2) return { p: swoop(HOME, grabKer, ease.inCubic((t - ev.round2 + B) / B), 420), item: null, face: 'grin', reach: KER };
    if (t < ev.round2 + 0.6) return { p: swoop(grabKer, HOME, ease.outCubic((t - ev.round2) / 0.6), 420), item: 'keropok', face: 'grin' };
    if (t < ev.round3 - B) return { p: HOME, item: 'keropok', face: 'eat' };
    if (t < ev.round3) return { p: swoop(HOME, MSPOT, ease.inCubic((t - ev.round3 + B) / B), 150), item: null, face: 'grin' };
    if (t < ev.win) { const c = tc(t), k = clamp((c - ev.round3) / 0.3); return { p: [MSPOT[0] + 30 * Math.sin((c - ev.round3) * 13) * k, MSPOT[1]], item: null, face: 'pull', tug: true, rot: -0.15 + 0.1 * Math.sin((c - ev.round3) * 13) }; }
    if (t < ev.win + 0.45) return { p: swoop(MSPOT, HOME, ease.outCubic((t - ev.win) / 0.45), 260), item: null, face: 'grin' };
    if (t < ev.reveal) return { p: HOME, item: null, face: 'watch' };
    return { p: HOME, item: 'nasi', face: 'eat' };
  }

  function scene(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND);
    g.addColorStop(0, '#8FCDEB'); g.addColorStop(1, '#E9F3D8');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 2; i++) { const x = ((i * 520 + t * 14) % (W + 300)) - 150, y = 330 + i * 120; G.ellipse(ctx, x, y, 90, 32, { fill: '#FFFFFF', lw: 3, seed: 5 + i }); G.ellipse(ctx, x + 50, y - 20, 60, 28, { fill: '#FFFFFF', lw: 3, seed: 8 + i }); }
    // hills
    G.ellipse(ctx, 200, 1180, 520, 220, { fill: '#9CC98A', lw: 4, seed: 12 });
    G.ellipse(ctx, 820, 1220, 560, 200, { fill: '#86B877', lw: 4, seed: 13 });
    // grass
    G.rrect(ctx, -20, 1160, W + 40, H, 0, { fill: '#7DB46A', lw: 4, seed: 15, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
    for (let i = 0; i < 14; i++) { const x = 40 + i * 76, y = 1220 + (i % 3) * 90; G.line(ctx, [[x, y], [x - 8, y - 22]], { color: '#4F8A45', lw: 4, seed: 16 + i }); G.line(ctx, [[x, y], [x + 8, y - 20]], { color: '#4F8A45', lw: 4, seed: 40 + i }); }
    // the tree
    G.poly(ctx, [[900, GROUND + 20], [1010, GROUND + 20], [985, BRANCH_Y - 60], [925, BRANCH_Y - 60]], { fill: '#7A5236', lw: 6, seed: 60, hatch: { color: 'rgba(0,0,0,0.1)', gap: 12 } });
    G.ellipse(ctx, 980, 260, 230, 150, { fill: '#4F9A55', lw: 5, seed: 61 });
    G.ellipse(ctx, 760, 300, 170, 110, { fill: '#5DAA60', lw: 5, seed: 62 });
    G.ellipse(ctx, 1040, 420, 160, 120, { fill: '#5DAA60', lw: 5, seed: 63 });
    G.line(ctx, [[560, BRANCH_Y + 12], [760, BRANCH_Y + 6], [990, BRANCH_Y]], { color: '#7A5236', lw: 30, seed: 64 });
    for (let i = 0; i < 3; i++) G.ellipse(ctx, 600 + i * 30, BRANCH_Y - 10 - i * 8, 28, 16, { fill: '#5DAA60', lw: 3, seed: 65 + i });
  }

  function benchBack(ctx) {
    for (const x of [140, 740]) G.line(ctx, [[x, SEAT - 240], [x, BENCH_Y]], { color: '#5A3E2A', lw: 16, seed: 80 + x });
    for (let i = 0; i < 3; i++) G.rrect(ctx, 110, SEAT - 240 + i * 58, 660, 40, 10, { fill: '#C98A4B', lw: 5, seed: 83 + i, hatch: { color: 'rgba(0,0,0,0.08)', gap: 10 } });
  }
  function benchSeat(ctx) {
    G.rrect(ctx, 90, BENCH_Y, 700, 40, 10, { fill: '#D69A58', lw: 5, seed: 90 });
    for (const x of [140, 740]) G.line(ctx, [[x, BENCH_Y + 40], [x, GROUND - 4]], { color: '#5A3E2A', lw: 16, seed: 91 + x });
  }

  // ---- props ----
  function banana(ctx, x, y, a, peeled) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    G.poly(ctx, [[-10, 40], [-16, 0], [-8, -40], [6, -52], [8, -40], [2, 0], [8, 40]], { fill: '#F6D347', lw: 4, seed: 600, step: 10 });
    if (peeled) for (const sd of [-1, 1]) G.poly(ctx, [[0, 10], [sd * 30, 30], [sd * 26, 44], [sd * 6, 26]], { fill: '#F6D347', lw: 3, seed: 601 + sd, step: 8 });
    if (peeled) G.ellipse(ctx, -2, -38, 9, 16, { fill: '#FFF6D0', lw: 3, seed: 604 });
    ctx.restore();
  }
  function keropok(ctx, x, y, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    G.rrect(ctx, -42, -56, 84, 112, 10, { fill: '#E2483A', lw: 4, seed: 610 });
    G.line(ctx, [[-42, -44], [42, -44]], { color: '#2A2320', lw: 3, seed: 611 });
    G.ellipse(ctx, 0, 6, 26, 18, { fill: '#F6E7B8', lw: 3, seed: 612 });
    G.text(ctx, 'KROP', 0, 44, { size: 22, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    ctx.restore();
  }
  function tiffin(ctx, x, y, a, lid, open) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    for (let i = 0; i < 3; i++) G.rrect(ctx, -62, -50 + i * 40, 124, 40, 8, { fill: i % 2 ? '#D9DEE3' : '#C4CCD4', lw: 4, seed: 620 + i });
    G.line(ctx, [[-66, -40], [-66, 60]], { color: '#8A939C', lw: 6, seed: 624 }); G.line(ctx, [[66, -40], [66, 60]], { color: '#8A939C', lw: 6, seed: 625 });
    if (open) { G.ellipse(ctx, 0, -50, 62, 16, { fill: '#3A3532', lw: 4, seed: 626 }); for (let i = 0; i < 3; i++) G.ellipse(ctx, -20 + i * 18, -48, 4, 3, { fill: '#FFFFFF', lw: 1, seed: 627 + i }); }
    if (lid) { G.rrect(ctx, -64, -70, 128, 22, 10, { fill: '#B5BEC8', lw: 4, seed: 630 }); G.line(ctx, [[-30, -70], [-30, -100], [30, -100], [30, -70]], { color: '#8A939C', lw: 7, seed: 631 }); }
    ctx.restore();
  }
  function nasi(ctx, x, y, a, open) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    if (open) { G.ellipse(ctx, 0, 0, 46, 22, { fill: '#5E9E5A', lw: 4, seed: 640 }); G.ellipse(ctx, -6, -6, 26, 14, { fill: '#FFFFFF', lw: 3, seed: 641 }); G.ellipse(ctx, 16, -4, 9, 6, { fill: '#D94A3A', lw: 2, seed: 642 }); G.ellipse(ctx, -24, -2, 8, 8, { fill: '#F2D060', lw: 2, seed: 643 }); }
    else G.poly(ctx, [[-40, 20], [0, -34], [40, 20]], { fill: '#5E9E5A', lw: 4, seed: 644, step: 12 });
    ctx.restore();
  }

  // ---- the monkey (feet at x,y) ----
  function monkey(ctx, { x, y, s = 1, face = 'grin', handL = null, handR = null, rot = 0, seed = 700, t = 0, tail = 1 }) {
    const fur = '#8A5A3A', tan = '#E6BF92';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot);
    G.line(ctx, [[30, -40], [80, -40 - 10 * tail], [96, -90], [70, -116 + Math.sin(t * 4) * 6]], { color: fur, lw: 12, seed: seed + 1, step: 10 });
    for (const sd of [-1, 1]) G.limb(ctx, [[sd * 18, -30], [sd * 30, -12], [sd * 26, 0]], { color: fur, lw: 18, seed: seed + 2 + sd });
    G.ellipse(ctx, 0, -70, 42, 52, { fill: fur, lw: 4.5, seed: seed + 5 });
    G.ellipse(ctx, 0, -62, 26, 34, { fill: tan, lw: 0, seed: seed + 6, amp: 0.5 });
    const hl = handL || [-54, -50], hr = handR || [54, -50];
    G.limb(ctx, [[-30, -100], [(-30 + hl[0]) / 2 - 10, (-100 + hl[1]) / 2], hl], { color: fur, lw: 16, seed: seed + 7 });
    G.limb(ctx, [[30, -100], [(30 + hr[0]) / 2 + 10, (-100 + hr[1]) / 2], hr], { color: fur, lw: 16, seed: seed + 8 });
    // head
    ctx.save(); ctx.translate(0, -155);
    for (const sd of [-1, 1]) { G.ellipse(ctx, sd * 48, -4, 17, 19, { fill: fur, lw: 4, seed: seed + 9 + sd }); G.ellipse(ctx, sd * 48, -4, 9, 11, { fill: tan, lw: 0, seed: seed + 12 + sd }); }
    G.ellipse(ctx, 0, 0, 46, 44, { fill: fur, lw: 4.5, seed: seed + 15 });
    G.ellipse(ctx, 0, 10, 34, 28, { fill: tan, lw: 3, seed: seed + 16 });
    G.ellipse(ctx, -14, -10, 13, 12, { fill: tan, lw: 0, seed: seed + 17 }); G.ellipse(ctx, 14, -10, 13, 12, { fill: tan, lw: 0, seed: seed + 18 });
    const look = face === 'watch' ? -0.6 : 0;
    for (const sd of [-1, 1]) {
      if (face === 'eat') G.line(ctx, [[sd * 14 - 7, -8], [sd * 14, -14], [sd * 14 + 7, -8]], { lw: 3.5, seed: seed + 19 + sd });
      else { ctx.fillStyle = '#2A2320'; ctx.beginPath(); ctx.ellipse(sd * 14 + look * 4, -10, 5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(sd * 14 + look * 4 - 1.5, -13, 1.8, 0, Math.PI * 2); ctx.fill(); }
    }
    G.ellipse(ctx, -4, 6, 2.5, 2, { fill: '#2A2320', lw: 0, seed: seed + 22 }); G.ellipse(ctx, 4, 6, 2.5, 2, { fill: '#2A2320', lw: 0, seed: seed + 23 });
    if (face === 'grin' || face === 'pull') { G.poly(ctx, [[-18, 16], [18, 16], [0, 30]], { fill: '#FFFFFF', lw: 3, seed: seed + 24, step: 8 }); }
    else if (face === 'eat') { const ch = Math.abs(Math.sin(t * 12)); G.ellipse(ctx, 0, 20, 10, 3 + ch * 6, { fill: '#3A1D1A', lw: 3, seed: seed + 25 }); }
    else G.line(ctx, [[-12, 20], [0, 24], [12, 20]], { lw: 3.5, seed: seed + 26 });
    if (face === 'pull') for (const sd of [-1, 1]) G.line(ctx, [[sd * 22 - 6, -26], [sd * 22 + 6, -22]], { lw: 3.5, seed: seed + 27 + sd });
    ctx.restore();
    ctx.restore();
  }
  // world point -> monkey local (unscaled, unrotated approx)
  const ML = (p, feet, s = 1) => [(p[0] - feet[0]) / s, (p[1] - feet[1]) / s];

  function cast(ctx, t) {
    const hz = { x: HX, y: SEAT, s: SC, pose: 'sit', style: CAST.hafiz, seed: 300, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.3 };
    const tp = tiffinPos(t);
    // Hafiz's hands + expressions by section
    if (t >= ev.peel && t < ev.round1) { hz.handR = BAN_HAND; hz.look = 0.5; hz.lookY = -0.3; }
    if (t >= ev.round1 - BEAT && t < ev.round1) { hz.handR = BAN_HAND; }
    if (t >= ev.round1 && t < ev.hide) { hz.eyes = 'wide'; hz.mouth = 'open'; hz.brows = 'up'; hz.handR = [110, -235]; hz.look = 0.8; hz.lookY = -0.6; }
    if (t >= ev.round1 + 0.6 && t < ev.hide) { hz.brows = 'determined'; hz.mouth = 'wavy'; hz.handR = [80, -120]; }
    if (t >= ev.hide && t < ev.round2) { hz.eyes = 'happy'; hz.mouth = 'smirk'; hz.brows = 'neutral'; hz.handL = KER_HAND; hz.look = 0.8; }
    if (t >= ev.round2 && t < ev.hug) { hz.eyes = 'wide'; hz.mouth = 'open'; hz.brows = 'determined'; hz.handL = [-110, -200]; hz.look = 0.7; hz.lookY = -0.5; hz.sweat = true; }
    if (t >= ev.hug) {
      const hp = [tp.p[0], tp.p[1] + 10];
      hz.handL = L([hp[0] - 62, hp[1]]); hz.handR = L([hp[0] + 62, hp[1]]);
      hz.eyes = 'normal'; hz.mouth = 'wavy'; hz.brows = 'determined'; hz.look = 0.6;
    }
    if (t >= ev.round3 && t < ev.win) { hz.eyes = 'sleep'; hz.mouth = 'open'; hz.sweat = true; hz.rot = 0.05 * Math.sin((tc(t) - ev.round3) * 13); }
    if (frozen(t)) { hz.eyes = 'wide'; hz.mouth = 'o'; hz.brows = 'up'; }
    if (t >= ev.win && t < ev.empty) { hz.eyes = 'happy'; hz.mouth = 'grin'; hz.brows = 'neutral'; hz.sweat = false; hz.rot = 0; }
    if (t >= ev.empty) { hz.eyes = 'wide'; hz.mouth = 'o'; hz.brows = 'up'; hz.look = 0; hz.lookY = 0.5; }
    if (t >= ev.reveal) { hz.look = 0.8; hz.lookY = -0.8; hz.mouth = 'open'; hz.brows = 'worried'; }

    benchBack(ctx);
    // things on the bench
    if (t < ev.peel) banana(ctx, 560, BENCH_Y - 30, 1.4, false);
    if (t < ev.hide) keropok(ctx, 200, BENCH_Y - 50, -0.15);
    if (t < ev.hug) tiffin(ctx, tp.p[0], tp.p[1], 0, true, false);
    // the baby monkey tiptoes along the grass with the nasi lemak (frozen in the freeze, then scurries off)
    let baby = null;
    if (t >= T(7) && t < T(9, 2)) {
      const x = t < ev.freeze ? lerp(130, 470, (t - T(7)) / (ev.freeze - T(7))) : t < ev.win ? 470 : lerp(470, 1120, (t - ev.win) / (BEAT * 2));
      baby = [x, GROUND - 10];
    }
    benchSeat(ctx);
    Ch.person(ctx, hz);
    if (t >= ev.hug) tiffin(ctx, tp.p[0], tp.p[1], tp.a, t < ev.empty, t >= ev.empty);
    if (t >= ev.empty) { // the lid pops off
      const a = t - ev.empty, u = clamp(a / 0.7);
      ctx.save(); ctx.globalAlpha = 1 - clamp((a - 0.9) / 0.3); ctx.translate(tp.p[0] + 90 + 420 * u, tp.p[1] - 80 - Math.sin(Math.PI * u) * 160 + u * u * 380); ctx.rotate(u * 7);
      G.rrect(ctx, -64, -11, 128, 22, 10, { fill: '#B5BEC8', lw: 4, seed: 650 }); ctx.restore();
    }
    // items in Hafiz's hands
    if (t >= ev.peel && t < ev.round1) banana(ctx, ...HW([hz.handR[0], hz.handR[1] - 30]), 0.1, true);
    if (t >= ev.hide && t < ev.round2) keropok(ctx, KER[0] - 10, KER[1] - 20, 0.25);

    // the monkey
    const ms = monkeyState(t);
    const mo = { x: ms.p[0], y: ms.p[1], face: ms.face, t, seed: 700, rot: ms.rot || 0 };
    if (ms.reach) { mo.handL = [-70, -150]; mo.handR = [-30, -160]; }
    if (ms.tug) { mo.handL = ML([tp.p[0] + 66, tp.p[1] - 10], ms.p); mo.handR = ML([tp.p[0] + 66, tp.p[1] + 10], ms.p); }
    if (ms.item) { mo.handL = [-50, -110]; mo.handR = [-20, -96]; }
    monkey(ctx, mo);
    const ih = [ms.p[0] - 46, ms.p[1] - 120];
    if (ms.item === 'banana') banana(ctx, ih[0], ih[1], -0.3, true);
    if (ms.item === 'keropok') { keropok(ctx, ih[0], ih[1] + 10, -0.2); if (ms.face === 'eat') for (let i = 0; i < 3; i++) { const a = ((t * 2 + i * 0.33) % 1); G.ellipse(ctx, ih[0] + 30 + i * 12, ih[1] - 20 + a * 140, 6, 4, { fill: '#F6E7B8', lw: 2, seed: 660 + i }); } }
    if (ms.item === 'nasi') nasi(ctx, ih[0] + 10, ih[1] + 30, 0, true);
    // after round 1 a banana peel hangs on the branch
    if (t >= ev.round2 - BEAT) { ctx.save(); ctx.translate(800, BRANCH_Y + 26); G.poly(ctx, [[-6, -10], [-30, 40], [-20, 46], [0, 6], [20, 46], [30, 40], [6, -10]], { fill: '#E8C23A', lw: 3, seed: 670, step: 8 }); ctx.restore(); }
    // the baby monkey
    if (baby) {
      const bf = t < ev.freeze ? Math.sin(t * 18) * 6 : 0;
      monkey(ctx, { x: baby[0], y: baby[1] + bf, s: 0.6, face: 'grin', handL: [-30, -130], handR: [20, -130], seed: 760, t, tail: 0.5 });
      nasi(ctx, baby[0] - 4, baby[1] - 0.6 * 140 + bf, 0, false);
    }
    // the family in the tree eats his lunch
    if (t >= ev.reveal) {
      for (const [x, sd, k] of [[700, 770, 0], [790, 780, 1]]) {
        const bob = Math.sin(t * 6 + k) * 4;
        monkey(ctx, { x, y: BRANCH_Y + 8 + bob, s: 0.62, face: 'eat', handL: [-40, -130], handR: [10, -125], seed: sd, t, tail: 0.5 });
        if (k === 0) keropok(ctx, x - 20, BRANCH_Y - 80 + bob, -0.3); else banana(ctx, x - 14, BRANCH_Y - 86 + bob, -0.2, true);
      }
    }
  }

  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      if (b.who === 'monkey') { const bx = clamp(560, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10); G.bubble(ctx, b.text, bx, 760, HOME[0] - 20, HOME[1] - 120, t, b.t0, b.t1, { size }); continue; }
      const bx = clamp(HEAD[0] + 110, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, 720, HEAD[0], HEAD[1] - 115, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.1) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 80); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 80);
      G.caption(ctx, { t: ev.freeze, end: ev.win, text: 'Siapa menang...?', size: 60, rot: -0.03, x: SAFE.x + 30, y: 700 }, t);
    }
    if (t < T(1, 2)) {
      const a = 1 - clamp((t - T(1)) / (BEAT * 2));
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'MONYET', W / 2, SAFE.y + 90, { size: 140, align: 'center', fam: 'Bungee', weight: 400, color: '#F2A65A', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'CURI!', W / 2, SAFE.y + 230, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2D060', stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 200); ctx.scale(k, k);
    G.text(ctx, 'MONYET  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    G.text(ctx, 'HAFIZ  0', 0, 160, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    const bob = Math.sin(t * 5) * 10;
    monkey(ctx, { x: W / 2, y: SAFE.y + 900 + bob, s: 1.5, face: 'grin', handL: [-60, -150], handR: [60, -60], seed: 700, t });
    banana(ctx, W / 2 - 90, SAFE.y + 900 + bob - 230, -0.3, true);
    G.text(ctx, 'Tag kawan yang selalu', W / 2, SAFE.y + 1020, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'kena curi makanan!', W / 2, SAFE.y + 1090, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.08 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      ctx.save(); ctx.translate(W / 2, 1000); ctx.scale(z, z); ctx.translate(-W / 2, -1000);
      scene(ctx, t);
      cast(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.win, ev.empty, ev.reveal]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Sikit Je, Mak Cik! A kenduri rice line. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, SC = 1.1;
  const AX = 270, MX = 825; // Amin, Mak Cik
  const TABLE_Y = GROUND - 220;
  const PLATE = [458, GROUND - 240];
  const POT = [655, TABLE_Y - 78];

  const AMIN = { outfit: 'tee', shirt: '#3E7CB8', bottoms: 'pants', shorts: '#3A3F55', skin: '#B97A55', hairStyle: 'curlytop', hair: '#1E1A18', build: 'slim', shoes: '#F4F1EA' };
  const CAST = {
    amin: AMIN, aminFull: { ...AMIN, build: 'heavy' },
    makcik: { outfit: 'kameez', shirt: '#C2548A', bottoms: 'shalwar', shorts: '#C2548A', sleeves: 'long', hairStyle: 'hijab', hijab: '#4FAE9F', skin: '#D59B72', glasses: 'round', glassesColor: '#3A3532', build: 'heavy', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.win;
  const tc = (t) => (frozen(t) ? ev.freeze : t); // clock that stops during the freeze
  const L = (p, x, y) => [(p[0] - x) / SC, (p[1] - y) / SC]; // world -> a person's hand target

  // Mak Cik climbs a stool for round 3
  const stool = (t) => (t >= ev.win ? 0 : 250 * ease.outBack(clamp((t - ev.round3 + BEAT * 1.6) / (BEAT * 0.9)), 1.2));
  const makY = (t) => GROUND - stool(t);
  // how high the rice on the plate is
  function riceH(t) {
    if (t >= ev.more) return 100;
    if (t >= ev.win) return 0;
    let h = 0;
    if (t >= ev.round1) h = 62;
    for (const f of ev.flings) if (t >= f) h += 38;
    return h + 235 * clamp((t - ev.round3) / (ev.poured - ev.round3));
  }
  const sway = (t) => { const c = tc(t), k = clamp((c - ev.round3) / 1.5); return t >= ev.win ? 0 : 0.07 * k * Math.sin((c - ev.round3) * 5.5); };

  // ---- props ----
  function drumstick(ctx, x, y, a, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    G.line(ctx, [[0, 0], [44, 0]], { color: '#F6EBD2', lw: 12, seed: 500 }); G.ellipse(ctx, 48, -5, 8, 7, { fill: '#F6EBD2', lw: 3, seed: 501 }); G.ellipse(ctx, 48, 6, 8, 7, { fill: '#F6EBD2', lw: 3, seed: 502 });
    G.ellipse(ctx, -8, 0, 30, 21, { fill: '#C9712E', lw: 4, seed: 503 });
    ctx.restore();
  }
  // a pile of rice standing at (0,0), h tall
  function rice(ctx, h, seed) {
    if (h <= 0) return;
    const b = 70, top = h > 150 ? 44 : 34, pts = [];
    const n = Math.max(4, Math.round(h / 28));
    const half = (u) => lerp(b, top, u) * (1 + (h > 150 ? 0.09 * Math.sin(u * n * 2.1) : 0)) * Math.sqrt(Math.max(0, 1 - Math.pow(u, h > 150 ? 12 : 3)));
    for (let i = 0; i <= n * 2; i++) pts.push([-half(i / n / 2), -h * i / n / 2]);
    for (let i = n * 2; i >= 0; i--) pts.push([half(i / n / 2), -h * i / n / 2]);
    G.poly(ctx, pts, { fill: '#FFFDF2', lw: 4.5, seed, step: 14 });
    for (let i = 0; i < h / 7; i++) { // grains, some yellow and red like nasi minyak
      const u = 0.06 + 0.84 * G.rnd(i, 1, 3), x = (G.rnd(i, 2, 3) * 2 - 1) * half(u) * 0.78, a = G.rnd(i, 4) * 3, c = ['#D8CDB0', '#F0B93A', '#D8CDB0', '#E0723A'][i % 4];
      ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - 5 * Math.cos(a), -h * u - 5 * Math.sin(a)); ctx.lineTo(x + 5 * Math.cos(a), -h * u + 5 * Math.sin(a)); ctx.stroke();
    }
  }
  function plate(ctx, t) {
    const h = riceH(t), shake = t >= ev.round3 && t < ev.win ? Math.sin(tc(t) * 34) * 3 : 0;
    ctx.save(); ctx.translate(PLATE[0], PLATE[1] + shake);
    G.ellipse(ctx, 0, 8, 88, 20, { fill: '#F2F6F8', lw: 5, seed: 520 }); G.ellipse(ctx, 0, 4, 64, 11, { fill: '#DCE6EA', lw: 3, seed: 521 });
    ctx.rotate(sway(t));
    const since = [ev.round1, ...ev.flings, ev.more].filter((e) => t >= e).pop(), sq = since ? 1 - 0.22 * Math.exp(-(t - since) * 11) : 1;
    ctx.scale(2 - sq, sq);
    rice(ctx, h, 530);
    if (t >= ev.flings[2] && t < ev.win) drumstick(ctx, 10, -118, -0.3);
    if (h > 250 && t < ev.win) drumstick(ctx, -14, -216, 2.8);
    if (h > 350 && t < ev.win) drumstick(ctx, 14, -310, -0.4);
    if (t >= ev.more) drumstick(ctx, 10, -62, -0.3);
    if (t >= ev.freeze && t < ev.win) { // the last papadom
      const u = clamp((t - ev.freeze - BEAT * 0.4) / (ev.papadom - ev.freeze - BEAT * 0.4));
      ctx.save(); ctx.translate(50 * Math.sin(u * 9) * (1 - u), lerp(-620, -h - 12, u)); ctx.rotate(0.5 * Math.sin(u * 9) * (1 - u)); G.ellipse(ctx, 0, 0, 46, 16, { fill: '#F2C14E', lw: 4, seed: 540 }); G.ellipse(ctx, -10, -2, 8, 3, { fill: '#DDA234', lw: 0, seed: 541 }); G.ellipse(ctx, 16, 3, 7, 3, { fill: '#DDA234', lw: 0, seed: 542 }); ctx.restore();
    }
    ctx.restore();
  }
  function pot(ctx, x, y, a, full = true) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    for (const sd of [-1, 1]) G.line(ctx, [[sd * 96, -30], [sd * 120, -30], [sd * 120, 4], [sd * 96, 4]], { color: '#7E8890', lw: 10, seed: 550 + sd });
    G.poly(ctx, [[-100, -70], [100, -70], [92, 78], [-92, 78]], { fill: '#B9C3CB', lw: 5, seed: 552, hatch: { color: 'rgba(0,0,0,0.09)', gap: 12 } });
    G.ellipse(ctx, 0, -70, 102, 20, { fill: '#8E99A2', lw: 5, seed: 553 });
    if (full) { G.ellipse(ctx, 0, -76, 84, 24, { fill: '#FFFDF2', lw: 4, seed: 554 }); for (let i = 0; i < 7; i++) G.ellipse(ctx, -56 + i * 18, -80 + (i % 2) * 8, 5, 3, { fill: i % 2 ? '#F0B93A' : '#E0723A', lw: 0, seed: 555 + i }); }
    ctx.restore();
  }
  function ladle(ctx, hand, tip) {
    G.line(ctx, [hand, tip], { color: '#8A5A3C', lw: 12, seed: 570 });
    G.ellipse(ctx, tip[0], tip[1], 34, 20, { fill: '#A97348', lw: 4, seed: 571 });
  }
  function blob(ctx, t, e) { // a ladle of rice in the air, landing exactly at e
    const d = BEAT * 0.7, u = (t - e + d) / d; if (u < 0 || u >= 1) return;
    const h = riceH(t), x = lerp(POT[0] - 20, PLATE[0], u), y = lerp(POT[1] - 90, PLATE[1] - h - 20, u) - Math.sin(Math.PI * u) * 130;
    G.ellipse(ctx, x, y, 44, 32, { fill: '#FFFDF2', lw: 4, seed: 580 });
    for (let i = 0; i < 4; i++) G.ellipse(ctx, x + 30 + i * 18, y + 14 - i * 9, 7, 5, { fill: '#FFFDF2', lw: 2, seed: 581 + i });
    if (e === ev.flings[2] || e === ev.more) drumstick(ctx, x, y - 16, u * 5, 0.9);
  }

  function scene(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, GROUND); g.addColorStop(0, '#9AD4EA'); g.addColorStop(1, '#F3EFCF');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    // palms + kampung house behind
    G.ellipse(ctx, 120, 1010, 330, 170, { fill: '#9CC98A', lw: 4, seed: 10 }); G.ellipse(ctx, 960, 1020, 330, 160, { fill: '#86B877', lw: 4, seed: 11 });
    G.poly(ctx, [[330, 760], [560, 640], [790, 760]], { fill: '#A65A3E', lw: 5, seed: 12 });
    G.rrect(ctx, 370, 760, 380, 190, 4, { fill: '#E3B97E', lw: 5, seed: 13, hatch: { color: 'rgba(0,0,0,0.08)', gap: 22, angle: 0 } });
    for (const x of [410, 640]) { G.rrect(ctx, x, 800, 70, 80, 4, { fill: '#6FA3B8', lw: 4, seed: 14 + x }); G.line(ctx, [[x + 35, 800], [x + 35, 880]], { lw: 4, seed: 15 + x }); }
    for (const x of [390, 560, 730]) G.line(ctx, [[x, 950], [x, 1010]], { color: '#6B4428', lw: 14, seed: 16 + x });
    // grass
    G.rrect(ctx, -20, 1000, W + 40, H, 0, { fill: '#8CBF74', lw: 4, seed: 20, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16 } });
    for (let i = 0; i < 14; i++) { const x = 40 + i * 78, y = 1480 + (i % 3) * 110; G.line(ctx, [[x, y], [x - 8, y - 22]], { color: '#4F8A45', lw: 4, seed: 21 + i }); G.line(ctx, [[x, y], [x + 8, y - 20]], { color: '#4F8A45', lw: 4, seed: 40 + i }); }
    // the khemah: poles and a striped roof with scallops
    for (const x of [36, W - 36]) G.line(ctx, [[x, 190], [x, 1300]], { color: '#F2F2EC', lw: 20, seed: 60 + x });
    const n = 9, sw = (W + 40) / n;
    for (let i = 0; i < n; i++) { const x = -20 + i * sw, c = i % 2 ? '#FFF6E2' : '#E07A4F'; G.ellipse(ctx, x + sw / 2, 200, sw / 2, 44, { fill: c, lw: 4, seed: 70 + i }); G.rrect(ctx, x, -20, sw, 220, 0, { fill: c, lw: 4, seed: 80 + i }); }
    // bunting
    const by = (x) => 470 + 60 * Math.sin((x / W) * Math.PI);
    G.line(ctx, Array.from({ length: 12 }, (_, i) => [i * W / 11, by(i * W / 11)]), { lw: 4, seed: 90 });
    for (let i = 0; i < 11; i++) { const x = 50 + i * 98, y = by(x), s = Math.sin(t * 3 + i) * 5; G.poly(ctx, [[x - 24, y], [x + 24, y], [x + s, y + 46]], { fill: ['#E8718D', '#F2D060', '#5DAFA0', '#6E8FD0'][i % 4], lw: 3.5, seed: 91 + i }); }
  }
  function table(ctx) {
    G.rrect(ctx, 552, TABLE_Y, W - 520, 26, 6, { fill: '#FFF6E2', lw: 5, seed: 110 });
    G.rrect(ctx, 566, TABLE_Y + 24, W - 530, 224, 4, { fill: '#D9475A', lw: 5, seed: 111, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    for (let i = 0; i < 6; i++) G.ellipse(ctx, 610 + i * 88, TABLE_Y + 30, 44, 20, { fill: '#F2D060', lw: 4, seed: 112 + i });
    // a tray of chicken on the right
    for (let i = 0; i < 3; i++) drumstick(ctx, 880 + i * 46, TABLE_Y - 34 - (i % 2) * 14, -0.5 + i * 0.3, 0.9);
    G.poly(ctx, [[826, TABLE_Y - 26], [1036, TABLE_Y - 26], [1014, TABLE_Y], [848, TABLE_Y]], { fill: '#C4CCD4', lw: 4, seed: 120 });
  }
  function packet(ctx, x, y, i) { // a bungkus: brown paper with a rubber band
    G.poly(ctx, [[x - 62, y], [x - 46, y - 46], [x + 46, y - 46], [x + 62, y]], { fill: i % 2 ? '#C79A63' : '#D9AE78', lw: 4, seed: 600 + i, step: 14 });
    G.line(ctx, [[x - 54, y - 22], [x + 54, y - 22]], { color: '#D9475A', lw: 5, seed: 610 + i });
  }

  function cast(ctx, t) {
    const my = makY(t);
    // ---- Mak Cik ----
    const mk = { x: MX, y: my, s: SC, pose: 'stand', style: CAST.makcik, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.5, blush: 0.4, shadow: false };
    const shL = [MX - 52, my - 300 * SC];
    const pouring = t >= ev.round3 - BEAT * 1.6 && t < ev.win;
    const throws = [ev.round1, ...ev.flings, ev.more];
    let hand = [POT[0] + 54, POT[1] - 118], tip = [POT[0] - 6, POT[1] - 74]; // resting in the pot
    for (const e of throws) { // scoop, then flick the ladle towards the plate
      const a = (t - (e - BEAT * 0.7)) / BEAT;
      if (a > -0.25 && a < 0.6) { const k = Math.sin(Math.PI * clamp((a + 0.25) / 0.85)); hand = [lerp(hand[0], shL[0] - 135, k), lerp(hand[1], shL[1] + 20, k)]; tip = [lerp(tip[0], hand[0] - 85, k), lerp(tip[1], hand[1] - 75, k)]; }
    }
    let potP = [...POT], potA = 0;
    if (pouring) {
      const u = ease.inOutCubic(clamp((t - ev.round3 + BEAT * 1.6) / (BEAT * 0.9))), v = ease.inCubic(clamp((t - ev.round3 + BEAT * 0.5) / (BEAT * 0.5)));
      const P = [632, my - 285];
      potP = [lerp(POT[0], P[0], u), lerp(POT[1], P[1], u)]; potA = -1.85 * v;
      const c = Math.cos(potA), s = Math.sin(potA), at = (x, y) => [potP[0] + x * c - y * s, potP[1] + x * s + y * c];
      mk.handL = L(v > 0.5 ? at(-60, 74) : at(40, 60), MX, my); mk.handR = L(v > 0.5 ? at(60, 78) : at(108, -10), MX, my);
      mk.mouth = 'grin';
    } else { mk.handL = L(hand, MX, my); }
    if (t >= ev.round1 && t < ev.enough) mk.mouth = 'grin';
    if (frozen(t)) { mk.eyes = 'normal'; mk.mouth = 'smirk'; mk.look = -0.8; }
    if (t >= ev.win && t < ev.more - BEAT) { mk.eyes = 'wide'; mk.mouth = 'o'; mk.brows = 'up'; }
    if (t >= ev.more) mk.mouth = 'grin';
    if (stool(t) > 5) { G.rrect(ctx, MX - 110, my, 220, 26, 8, { fill: '#4E86C4', lw: 5, seed: 130 }); for (const sd of [-1, 1]) G.line(ctx, [[MX + sd * 84, my + 26], [MX + sd * 96, GROUND]], { color: '#4E86C4', lw: 18, seed: 131 + sd }); }
    Ch.person(ctx, mk);
    table(ctx);
    if (!pouring) { pot(ctx, ...potP, 0); ladle(ctx, hand, tip); G.ellipse(ctx, hand[0], hand[1], 15, 14, { fill: CAST.makcik.skin, lw: 4, seed: 575 }); }

    // ---- Amin ----
    const full = t >= ev.win;
    const am = { x: AX, y: GROUND, s: SC, pose: 'stand', style: full ? CAST.aminFull : CAST.amin, seed: 300, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6, handR: L([PLATE[0] - 30, PLATE[1] + 18], AX, GROUND) };
    if (t >= ev.ask && t < ev.round1 - BEAT) am.handL = [-100, -300 + Math.sin(t * 14) * 10];
    if (t >= ev.round1) { am.eyes = 'wide'; am.mouth = 'o'; am.brows = 'up'; am.lookY = 0.3; }
    if (t >= ev.enough) { am.mouth = 'open'; am.brows = 'worried'; am.sweat = true; am.handL = [-110, -330 + Math.sin(t * 20) * 14]; }
    if (t >= ev.flings[2] + 0.4 && t < ev.plea) { am.mouth = 'wavy'; am.handL = undefined; }
    if (t >= ev.round3) { const c = tc(t); am.mouth = 'wavy'; am.eyes = 'wide'; am.look = 0.7; am.lookY = -0.7; am.handL = [-90, -190]; am.rot = 0.02 * Math.sin(c * 30); }
    if (frozen(t)) { am.mouth = 'o'; am.brows = 'up'; }
    if (full) { am.eyes = 'sleep'; am.mouth = 'smile'; am.brows = 'neutral'; am.lookY = 0; am.rot = 0; am.handL = [-40, -205 + Math.sin(t * 7) * 8]; am.sweat = false; am.blush = 0.7; }
    if (t >= ev.more) { am.eyes = 'wide'; am.mouth = 'open'; am.brows = 'worried'; am.handL = [-100, -330]; am.sweat = true; }
    const STACK = [112, GROUND - 235];
    if (t >= ev.reveal - 0.01) { am.mouth = 'wavy'; am.handL = L([STACK[0] + 20, STACK[1] + 10], AX, GROUND); am.look = -0.4; am.lookY = -0.3; }
    Ch.person(ctx, am);
    if (full && t < ev.more) for (const [x, y] of [[-34, 34], [30, 40], [44, 12], [-8, 62]]) G.ellipse(ctx, AX + x, GROUND - 404 * SC + y, 7, 4, { fill: '#FFFDF2', lw: 2.5, seed: 620 + x });
    if (t >= ev.reveal) for (let i = 0; i < 6; i++) { // packets land one by one
      const e = ev.reveal + i * BEAT * 0.5, u = clamp((t - e + 0.16) / 0.16); if (i && u <= 0) continue;
      packet(ctx, STACK[0] + (i % 2 ? 5 : -4) + Math.sin(t * 5) * i * 1.2, STACK[1] - i * 44 - (i ? (1 - u) * 260 : 0), i);
    }
    plate(ctx, t);
    for (const e of throws) blob(ctx, t, e);

    if (pouring) {
      const c = Math.cos(potA), s = Math.sin(potA), m0 = [potP[0] + 66 * s, potP[1] - 66 * c];
      if (t >= ev.round3 && t < ev.poured) { // the stream of rice
        const top = PLATE[1] - riceH(t) + 14, pts = [], bk = [];
        for (let i = 0; i <= 8; i++) { const u = i / 8, x = lerp(m0[0], PLATE[0], Math.sqrt(u)), y = lerp(m0[1], top, u * u); pts.push([x - 26 - 6 * Math.sin(t * 30 + i), y - (1 - u) * 30]); bk.unshift([x + 26 + 6 * Math.sin(t * 26 + i), y + (1 - u) * 46]); }
        G.poly(ctx, [...pts, ...bk], { fill: '#FFFDF2', lw: 4, seed: 590, step: 20 });
        for (let i = 0; i < 12; i++) { const a = (t * 1.8 + i / 12) % 1, sd = i % 2 ? 1 : -1; G.ellipse(ctx, PLATE[0] + sd * (50 + a * 70), top + 20 + a * a * 300 - a * 60, 7, 5, { fill: '#FFFDF2', lw: 2, seed: 591 + i }); }
      }
      pot(ctx, ...potP, potA, t < ev.round3);
      for (const h of [mk.handL, mk.handR]) G.ellipse(ctx, MX + h[0] * SC, my + h[1] * SC, 16, 15, { fill: CAST.makcik.skin, lw: 4, seed: 576 });
    }
  }

  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 40, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 52, w = G.measure(ctx, b.text, size) + 70, amin = b.who === 'amin';
      const hx = amin ? AX : MX, hy = (amin ? GROUND : makY(t)) - 404 * SC - 112;
      const bx = clamp(hx + (amin ? 90 : -60), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, b.up ? 445 : 680, hx, hy, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.1) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.win - 0.15, text: 'Boleh habis ke...?  (Can he finish it?)', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1410 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1410 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'SIKIT JE,', W / 2, SAFE.y + 110, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2D060', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'MAK CIK!', W / 2, SAFE.y + 245, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'MAK CIK  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    G.text(ctx, 'AMIN  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    ctx.save(); ctx.translate(W / 2, SAFE.y + 920); ctx.scale(1.35, 1.35);
    G.ellipse(ctx, 0, 8, 96, 22, { fill: '#F2F6F8', lw: 5, seed: 520 });
    ctx.rotate(0.05 * Math.sin(t * 5));
    G.line(ctx, [[0, -300], [0, -395]], { color: '#C98A4B', lw: 8, seed: 700 });
    G.poly(ctx, [[2, -398], [134, -390], [134, -332], [2, -338]], { fill: '#E8718D', lw: 4, seed: 701 });
    G.text(ctx, 'SIKIT', 69, -352, { size: 34, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
    rice(ctx, 320, 530); drumstick(ctx, 10, -90, -0.3); drumstick(ctx, -14, -190, 2.8); drumstick(ctx, 10, -265, -0.4);
    ctx.restore();
    G.text(ctx, 'Tag kawan yang selalu cakap', W / 2, SAFE.y + 1060, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, '"sikit je"!', W / 2, SAFE.y + 1135, { size: 66, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2D08A' });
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
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.win, ev.more, ev.reveal]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

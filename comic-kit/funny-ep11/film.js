// THE FILM: Tak Pedas Pun! One warung table, three spoonfuls, one cup of hot tea. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, WALL = 1250, TOP = 1180;
  const DX = 300, DY = 1230, SC = 1.0; // Danial sits (hip line)
  const AX = 590, AY = 1232, AS = 0.72; // his little adik
  const MX = 860, MS = 0.82; // Mak Cik behind her counter
  const PLATE = [300, 1168], GLASS = [450, 1150], BOWL = [610, 1166], POT = [740, 1070];

  const CAST = {
    danial: { outfit: 'tee', shirt: '#4F86C6', bottoms: 'pants', shorts: '#2F3B52', skin: '#C08460', hairStyle: 'quiff', hair: '#1E1A18', build: 'average', shoes: '#F4F1EA' },
    adik: { outfit: 'tee', shirt: '#F2C14E', bottoms: 'shorts', shorts: '#3D7A74', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', build: 'slim', shoes: '#E8873A' },
    makcik: { outfit: 'kameez', shirt: '#C8566A', bottoms: 'shalwar', shorts: '#C8566A', sleeves: 'long', hairStyle: 'hijab', hijab: '#F4E3B5', skin: '#D59B72', build: 'heavy', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.gulp;
  const tc = (t) => (frozen(t) ? ev.freeze : t); // clock that stops during the freeze
  const pop = (t, t0, d = 0.25) => ease.outBack(clamp((t - t0) / d), 2.5);

  // ---- how hot Danial is ----
  const heat = (t) => (t >= ev.hot ? 4 : t >= ev.round3 ? 3 : t >= ev.round2 ? 2 : t >= ev.round1 ? 1 : 0);
  const fire = (t) => t >= ev.round3 && t < ev.gulp;
  // spoon: plate -> mouth, arriving exactly on each bite
  const UP = BEAT * 0.8;
  function spoonU(t) {
    for (const e of S.bites) { if (t >= e - UP && t < e) return ease.inQuad((t - e + UP) / UP); if (t >= e && t < e + BEAT * 1.2) return 1 - ease.inOutQuad(clamp((t - e - BEAT * 0.5) / (BEAT * 0.7))); }
    return 0;
  }
  const HAND_PLATE = [40, -50], HAND_MOUTH = [62, -222];
  const BLOB2 = ev.fling2, LAND2 = T(3, 3), CHILI = T(5, 2), LAND3 = T(5, 3);
  const arc = (a, b, u, peak) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * peak];

  // ---- props ----
  function room(ctx, t) {
    ctx.fillStyle = '#F3E3BE'; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) G.rrect(ctx, -10 + i * 92, 900 + j * 88, 88, 84, 4, { fill: (i + j) % 2 ? '#BFE0CF' : '#D3EBDD', lw: 2.5, seed: 10 + i * 4 + j });
    G.rrect(ctx, -20, 880, W + 40, 22, 0, { fill: '#7FB59B', lw: 4, seed: 9 });
    // the menu board (made-up prices)
    G.rrect(ctx, 70, 455, 360, 200, 10, { fill: '#2F4A3A', lw: 7, seed: 60 });
    G.text(ctx, 'MENU', 250, 510, { size: 44, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560' });
    [['Nasi Lemak', 'RM3'], ['Roti Canai', 'RM1.50'], ['Teh Panas', 'RM1.80']].forEach(([a, b], i) => { G.text(ctx, a, 100, 560 + i * 38, { size: 32, fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' }); G.text(ctx, b, 400, 560 + i * 38, { size: 32, align: 'right', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' }); });
    // a hanging lamp + a ceiling fan line
    G.line(ctx, [[640, 300], [640, 470]], { color: '#2A2320', lw: 5, seed: 62 });
    G.poly(ctx, [[580, 520], [600, 470], [680, 470], [700, 520]], { fill: '#E8873A', lw: 5, seed: 63 });
    ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.moveTo(590, 520); ctx.lineTo(690, 520); ctx.lineTo(820, 900); ctx.lineTo(460, 900); ctx.fill(); ctx.restore();
    // floor
    G.rrect(ctx, -20, WALL, W + 40, H, 0, { fill: '#C9B08A', lw: 4, seed: 31 });
    for (let i = 0; i < 4; i++) G.line(ctx, [[-20, WALL + 40 + i * i * 30 + i * 40], [W + 20, WALL + 40 + i * i * 30 + i * 40]], { color: 'rgba(90,60,30,0.3)', lw: 4, seed: 32 + i });
  }
  function counter(ctx) {
    G.rrect(ctx, 650, 1080, W - 630, 180, 6, { fill: '#B8773F', lw: 5, seed: 70, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14, angle: Math.PI / 2 } });
    G.rrect(ctx, 636, 1066, W - 600, 26, 6, { fill: '#E6D3B0', lw: 5, seed: 71 });
  }
  function pot(ctx) {
    const [x, y] = POT;
    G.rrect(ctx, x - 70, y - 86, 140, 88, 14, { fill: '#9AA4AE', lw: 5, seed: 80 });
    G.ellipse(ctx, x, y - 86, 70, 16, { fill: '#C43A2A', lw: 4.5, seed: 81 });
    for (let i = 0; i < 4; i++) G.ellipse(ctx, x - 40 + i * 26, y - 88, 7, 4, { fill: '#8E1F16', lw: 0, seed: 82 + i });
    G.rrect(ctx, x - 64, y - 34, 128, 30, 6, { fill: '#FFFDF6', lw: 3, seed: 86 });
    G.text(ctx, 'SAMBAL', x, y - 11, { size: 26, align: 'center', fam: 'Bungee', weight: 400, color: '#C43A2A' });
  }
  function table(ctx) {
    for (const x of [110, 720]) G.line(ctx, [[x, TOP + 40], [x, GROUND]], { color: '#6B4A2E', lw: 22, seed: 90 + x });
    G.rrect(ctx, 60, TOP, 720, 52, 8, { fill: '#E7E1D3', lw: 5, seed: 92, hatch: { color: 'rgba(0,0,0,0.06)', gap: 16, angle: 0 } });
    G.rrect(ctx, 60, TOP, 720, 14, 6, { fill: '#C9C1AE', lw: 3, seed: 93 });
  }
  function plate(ctx, t) {
    const [x, y] = PLATE;
    G.ellipse(ctx, x, y + 6, 104, 22, { fill: '#FFFFFF', lw: 4.5, seed: 100 });
    G.ellipse(ctx, x - 20, y - 6, 56, 20, { fill: '#FBF6EA', lw: 3.5, seed: 101 }); // rice
    G.ellipse(ctx, x + 50, y - 2, 18, 9, { fill: '#F2C14E', lw: 3, seed: 102 }); // egg
    const big = t >= LAND2, r = big ? 40 * (t < LAND2 + 0.3 ? pop(t, LAND2) : 1) : 14;
    G.ellipse(ctx, x - 8, y - 14, r, r * 0.42, { fill: '#C43A2A', lw: 3.5, seed: 103 });
    if (t >= LAND3 && t < ev.round3 - UP) chili(ctx, x - 6, y - 26, 0.2, 0.9);
  }
  function chili(ctx, x, y, a, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    G.poly(ctx, [[-30, -5], [-12, -9], [10, -7], [30, -2], [38, 2], [28, 6], [6, 8], [-16, 7], [-30, 4]], { fill: '#E0302A', lw: 3.5, seed: 110 });
    G.line(ctx, [[-30, 0], [-40, -4], [-46, -12]], { color: '#3E8E41', lw: 6, seed: 111 });
    ctx.restore();
  }
  function glass(ctx, x, y, a, t) { // teh panas, steaming from the very first frame
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    G.poly(ctx, [[-30, -70], [30, -70], [24, 14], [-24, 14]], { fill: 'rgba(230,240,245,0.55)', lw: 4.5, seed: 120 });
    G.poly(ctx, [[-27, -52], [27, -52], [23, 11], [-23, 11]], { fill: '#C98B4A', lw: 0, seed: 121 });
    G.ellipse(ctx, 0, -52, 27, 6, { fill: '#E8C9A0', lw: 2.5, seed: 122 });
    ctx.restore();
  }
  function steam(ctx, x, y, t, n = 3, big = 1) {
    for (let i = 0; i < n; i++) { const a = (t * 0.9 + i / n) % 1; ctx.save(); ctx.globalAlpha = 0.65 * (1 - a); G.ellipse(ctx, x + Math.sin(a * 6 + i) * 12, y - a * 110 * big, (9 + a * 14) * big, (8 + a * 12) * big, { fill: '#FFFFFF', lw: 2.5, seed: 130 + i }); ctx.restore(); }
  }
  function bowl(ctx, x, y, a, s = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    G.ellipse(ctx, 0, -8, 46, 12, { fill: '#C43A2A', lw: 3.5, seed: 140 });
    G.poly(ctx, [[-48, -8], [48, -8], [32, 22], [-32, 22]], { fill: '#F4F1EA', lw: 4.5, seed: 141 });
    G.line(ctx, [[-40, 2], [40, 2]], { color: '#4F86C6', lw: 4, seed: 142 });
    ctx.restore();
  }
  function flames(ctx, x, y, t) { // cartoon fire breath, up and to the right
    const c = tc(t), a = t - ev.round3, k = ease.outCubic(clamp(a / 0.2));
    ctx.save(); ctx.translate(x, y); ctx.rotate(-0.75); ctx.scale(k, k);
    for (const [col, L, w] of [['#E8584A', 300, 70], ['#F29A3A', 230, 50], ['#F9D560', 150, 28]]) {
      const pts = [[0, -w * 0.25]];
      for (let i = 1; i <= 8; i++) { const u = i / 8; pts.push([u * L, -w * Math.sin(Math.PI * u * 0.9) - 14 * Math.sin(c * 30 + i * 2)]); }
      for (let i = 8; i >= 1; i--) { const u = i / 8; pts.push([u * L * 0.96, w * Math.sin(Math.PI * u * 0.9) + 14 * Math.sin(c * 28 + i)]); }
      pts.push([0, w * 0.25]);
      G.poly(ctx, pts, { fill: col, lw: col === '#E8584A' ? 4.5 : 0, seed: 150 + L });
    }
    ctx.restore();
  }
  function redFace(ctx, x, y, s, lvl) { // multiply a red wash over his face so the lines stay
    if (!lvl) return;
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = [0, 0.3, 0.45, 0.6, 0.75][lvl];
    ctx.fillStyle = '#F04A3A'; ctx.beginPath(); ctx.ellipse(x, y + 8 * s, 62 * s, 60 * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  // ---- Mak Cik ----
  function makcik(ctx, t) {
    const y = WALL, hx = (x, yy) => [(x - MX) / MS, (yy - y) / MS];
    const mk = { x: MX, y, s: MS, pose: 'stand', style: CAST.makcik, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.6, blush: 0.3 };
    const fl = (e) => t >= e - BEAT * 0.5 && t < e + BEAT * 0.4; // throwing arm up
    mk.handR = fl(BLOB2) || fl(CHILI) ? hx(MX - 60, 820) : hx(POT[0] + 20, POT[1] - 110);
    if (t >= ev.hot) { mk.eyes = 'wide'; mk.mouth = 'o'; mk.brows = 'up'; }
    if (t >= ev.adik) { mk.eyes = 'happy'; mk.mouth = 'grin'; mk.brows = 'neutral'; mk.gesture = 'thumbsUp'; mk.handR = undefined; mk.look = -0.4; }
    Ch.person(ctx, mk);
    if (!mk.gesture) { const h = [MX + mk.handR[0] * MS, y + mk.handR[1] * MS]; G.line(ctx, [[h[0], h[1]], [h[0] - 40, h[1] + 70]], { color: '#5C6670', lw: 9, seed: 410 }); G.ellipse(ctx, h[0] - 44, h[1] + 78, 18, 10, { fill: '#9AA4AE', lw: 3.5, seed: 411 }); G.ellipse(ctx, h[0], h[1], 14, 13, { fill: CAST.makcik.skin, lw: 3.5, seed: 412 }); }
  }
  function flying(ctx, t) {
    if (t >= BLOB2 && t < LAND2) { const u = (t - BLOB2) / (LAND2 - BLOB2), p = arc([MX - 100, 880], [PLATE[0] - 8, PLATE[1] - 18], u, 260); G.ellipse(ctx, p[0], p[1], 34, 22, { fill: '#C43A2A', lw: 4, seed: 160 }); }
    if (t >= CHILI && t < LAND3) { const u = (t - CHILI) / (LAND3 - CHILI), p = arc([MX - 100, 880], [PLATE[0] - 6, PLATE[1] - 26], u, 300); chili(ctx, p[0], p[1], u * 9, 1); }
  }

  // ---- adik: eating sambal straight from the bowl, calm, the whole time ----
  function adik(ctx, t) {
    const hx = (x, yy) => [(x - AX) / AS, (yy - AY) / AS];
    const ad = { x: AX, y: AY, s: AS, pose: 'sit', style: CAST.adik, seed: 300, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0 };
    const big = t >= ev.adik;
    const ph = (tc(t) / (BEAT * 2)) % 1, up = ph < 0.35 ? Math.sin(Math.PI * ph / 0.35) : 0; // a spoonful every 2 beats
    const mouth = [AX + 16, AY - 254 * AS + 34];
    if (!big) {
      const h = [lerp(BOWL[0] + 10, mouth[0] + 20, up), lerp(BOWL[1] - 30, mouth[1] + 10, up)];
      ad.handR = hx(h[0], h[1]); ad.mouth = up > 0.6 ? 'o' : 'smile';
      if (t >= ev.hot) { ad.look = -0.8; ad.eyes = 'normal'; }
      Ch.person(ctx, ad);
      bowl(ctx, BOWL[0], BOWL[1], 0, 0.8);
      G.line(ctx, [[h[0], h[1]], [h[0] + 20, h[1] - 26]], { color: '#B9B2A2', lw: 6, seed: 310 }); G.ellipse(ctx, h[0] + 22, h[1] - 30, 9, 6, { fill: up > 0.3 ? '#C43A2A' : '#D9D2C2', lw: 2.5, seed: 311 });
      G.ellipse(ctx, h[0], h[1], 13, 12, { fill: CAST.adik.skin, lw: 3.5, seed: 312 });
    } else { // he lifts the whole bowl, cool as anything
      const k = clamp((t - ev.adik) / (BEAT * 0.6)), b = [lerp(BOWL[0], AX + 30, k), lerp(BOWL[1], AY - 150, k)];
      ad.handL = hx(b[0] - 36, b[1] + 8); ad.handR = hx(b[0] + 36, b[1] + 8); ad.eyes = 'closed'; ad.mouth = 'smile'; ad.blush = 0.3;
      Ch.person(ctx, ad);
      bowl(ctx, b[0], b[1], 0.15 * k, 0.8);
      for (const d of [-36, 36]) G.ellipse(ctx, b[0] + d, b[1] + 8, 13, 12, { fill: CAST.adik.skin, lw: 3.5, seed: 313 + d });
    }
  }

  // ---- Danial ----
  function headC(t) { return [DX + (fire(t) ? 6 : 0), DY - 254 * SC]; }
  function danial(ctx, t) {
    const c = tc(t), lv = heat(t), hx = (x, yy) => [(x - DX) / SC, (yy - DY) / SC];
    const fr = { x: DX, y: DY, s: SC, pose: 'sit', style: CAST.danial, seed: 200, eyes: 'normal', mouth: 'smirk', brows: 'neutral', look: 0.3, lookY: 0.2 };
    const u = spoonU(t);
    let hand = [lerp(HAND_PLATE[0], HAND_MOUTH[0], u), lerp(HAND_PLATE[1], HAND_MOUTH[1], u)];
    if (t < ev.round1 - UP) { fr.eyes = 'happy'; fr.mouth = 'grin'; fr.look = 0.7; fr.lookY = -0.3; } // ordering
    if (lv === 1) { fr.eyes = t < ev.round1 + BEAT ? 'closed' : 'happy'; fr.mouth = t < ev.round1 + BEAT ? 'wavy' : 'grin'; fr.sweat = true; fr.blush = 0.6; }
    if (lv === 2) { fr.eyes = t < ev.round2 + BEAT ? 'wide' : 'happy'; fr.mouth = t < ev.round2 + BEAT ? 'o' : 'wavy'; fr.brows = 'worried'; fr.sweat = true; fr.blush = 0.9; }
    if (fire(t)) { fr.eyes = 'wide'; fr.mouth = 'open'; fr.brows = 'up'; fr.headRot = -0.18; fr.look = 0.6; fr.lookY = -0.6; fr.sweat = true; if (t >= ev.round3 + BEAT * 1.2) hand = [92, -120 + 14 * Math.sin(c * 20)]; }
    let gl = null; // where the glass is
    if (t >= ev.gulp && t < ev.hot) { fr.eyes = 'closed'; fr.mouth = 'o'; fr.headRot = -0.12; fr.sweat = true; gl = [DX + 50, DY - 254 * SC + 18, -1.0]; hand = hx(DX + 74, DY - 254 * SC + 40); }
    if (t >= ev.hot) { fr.eyes = 'wide'; fr.mouth = 'open'; fr.brows = 'worried'; fr.sweat = true; fr.sy = 1 - 0.1 * Math.exp(-(t - ev.hot) * 8) * Math.cos((t - ev.hot) * 22); hand = [100 + 18 * Math.sin(t * 30), -230]; fr.handL = [-100 - 18 * Math.sin(t * 30 + 1), -230]; } // fanning his mouth
    if (t >= ev.adik) { fr.look = 0.9; fr.mouth = 'o'; fr.brows = 'up'; }
    fr.handR = hand;
    Ch.person(ctx, fr);
    const [cx, cy] = headC(t);
    redFace(ctx, cx, cy, SC, lv);
    last = { hand, sy: fr.sy || 1, u, gl, lv, c, cx, cy };
    steamFire(ctx, t);
  }
  let last = null;
  function danialHand(ctx, t) {
    const { hand, sy, u, gl } = last;
    const h = [DX + hand[0] * SC, DY + hand[1] * SC * sy];
    if (u > 0 && !fire(t) && t < ev.gulp) { // the spoon, loaded
      G.line(ctx, [[h[0], h[1]], [h[0] - 26, h[1] - 18]], { color: '#B9B2A2', lw: 7, seed: 210 });
      G.ellipse(ctx, h[0] - 32, h[1] - 22, 13, 8, { fill: '#C43A2A', lw: 3, seed: 211 });
      if (t >= LAND3 && t < ev.round3 + BEAT) chili(ctx, h[0] - 34, h[1] - 32, 0.3, 0.7);
    }
    if (gl) glass(ctx, gl[0], gl[1], gl[2], t);
    G.ellipse(ctx, h[0], h[1], 16, 15, { fill: CAST.danial.skin, lw: 4, seed: 212 });
    if (t >= ev.hot) { const l = [DX + (-100 - 18 * Math.sin(t * 30 + 1)) * SC, DY - 230 * SC * sy]; G.ellipse(ctx, l[0], l[1], 16, 15, { fill: CAST.danial.skin, lw: 4, seed: 213 }); }
  }
  function steamFire(ctx, t) {
    const { lv, c, cx, cy } = last;
    if (lv >= 2 && !(t >= ev.gulp && t < ev.hot)) for (const sd of [-1, 1]) { // steam from his ears
      const big = lv >= 4 ? 1.8 : 1;
      for (let i = 0; i < 3; i++) { const a = (c * 1.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.8 * (1 - a); G.ellipse(ctx, cx + sd * (70 + a * 70 * big), cy - 10 - a * 60 * big, (12 + a * 20) * big, (10 + a * 16) * big, { fill: '#FFFFFF', lw: 3, seed: 220 + i + sd * 5 }); ctx.restore(); }
    }
    if (fire(t)) flames(ctx, cx + 34, cy + 22, t);
    if (t >= ev.hot && t < ev.hot + 1) for (let i = 0; i < 10; i++) { const a = t - ev.hot, b = (i / 10) * Math.PI * 2; ctx.save(); ctx.globalAlpha = 1 - a; G.ellipse(ctx, cx + Math.cos(b) * (80 + 260 * a), cy - 40 + Math.sin(b) * (60 + 160 * a), 30, 24, { fill: '#FFFFFF', lw: 3, seed: 230 + i }); ctx.restore(); }
  }

  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 40, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      let bx, by, tx, ty;
      if (b.who === 'danial') { bx = DX + 40; by = 760; tx = DX + 20; ty = DY - 254 * SC - 80; }
      else if (b.who === 'makcik') { bx = MX - 170; by = 690; tx = MX - 30; ty = WALL - 404 * MS - 70; }
      else { bx = AX + 30; by = 830; tx = AX + 10; ty = AY - 254 * AS - 60; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.gulp - 0.15, text: 'Air!... Air!...  (Water! Water!)', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'TAK PEDAS', W / 2 - 30, SAFE.y + 122, { size: 120, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'PUN!', W / 2 - 30, SAFE.y + 252, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: '#E8584A', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#3A1E1E'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'SAMBAL  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2A65A' });
    G.text(ctx, 'DANIAL  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // the champion: a smug little cili padi with a crown of sparkles
    const cx = W / 2 - 20, cy = SAFE.y + 640, bob = 10 * Math.sin(t * 5);
    ctx.save(); ctx.translate(cx, cy + bob); ctx.rotate(-0.25); ctx.scale(6, 6); chili(ctx, 0, 0, 0, 1); ctx.restore();
    for (const d of [-1, 1]) { G.ellipse(ctx, cx + 30 + d * 40, cy - 20 + bob - d * 10, 13, 15, { fill: '#FFFFFF', lw: 3.5, seed: 500 + d }); G.line(ctx, [[cx + 22 + d * 40, cy - 22 + bob - d * 10], [cx + 30 + d * 40, cy - 30 + bob - d * 10], [cx + 38 + d * 40, cy - 22 + bob - d * 10]], { lw: 5, seed: 502 + d }); }
    G.line(ctx, [[cx + 40, cy + 30 + bob], [cx + 70, cy + 40 + bob], [cx + 100, cy + 22 + bob]], { lw: 6, seed: 505 });
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 260, cy - 30 + Math.sin(i * 1.05 + t * 2) * 120, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2A65A', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang selalu kata', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, '"tak pedas pun!"', W / 2, SAFE.y + 1130, { size: 70, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2A65A' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      const sh = t >= ev.hot ? 16 * Math.exp(-(t - ev.hot) * 6) * Math.sin(t * 70) : t >= ev.round3 && t < ev.freeze ? 5 * Math.sin(t * 60) : 0;
      ctx.save(); ctx.translate(W / 2, 900 + sh); ctx.scale(z, z); ctx.translate(-W / 2, -900);
      room(ctx, t);
      makcik(ctx, t); counter(ctx); pot(ctx);
      danial(ctx, t);
      adik(ctx, t);
      table(ctx);
      plate(ctx, t);
      danialHand(ctx, t);
      if (!(t >= ev.gulp && t < ev.hot)) { glass(ctx, GLASS[0], GLASS[1] + 18, 0, t); }
      steam(ctx, t >= ev.gulp && t < ev.hot ? DX + 50 : GLASS[0], t >= ev.gulp && t < ev.hot ? DY - 300 : GLASS[1] - 70, tc(t));
      flying(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.gulp, ev.hot, ev.adik]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

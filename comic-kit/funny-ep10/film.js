// THE FILM: WiFi Hilang! One living room, one growing tower. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, SC = 0.86, CEIL = 470;
  const FX = 310, MX = 800; // Farid, Mak
  const HC = 404 * SC; // feet -> head centre
  const ROUTER = [566, 900], SOCKET = [566, 1075];

  const CAST = {
    farid: { outfit: 'tee', shirt: '#E9A23B', bottoms: 'pants', shorts: '#35506B', skin: '#C08460', hairStyle: 'quiff', hair: '#1E1A18', build: 'slim', shoes: '#F4F1EA' },
    mak: { outfit: 'kameez', shirt: '#4C8C86', bottoms: 'shalwar', shorts: '#4C8C86', sleeves: 'long', hairStyle: 'hijab', hijab: '#E8A0B4', skin: '#D59B72', build: 'heavy', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.fall;
  const tc = (t) => (frozen(t) ? ev.freeze : t); // clock that stops during the freeze

  // ---- the tower: how tall each thing is ----
  const CHAIR = 150, TABLE = 190, TIN = 84, BOOKS = 66;
  const AIR = BEAT * 0.9;
  const inU = (t, e) => clamp((t - e + AIR) / AIR); // 0 -> 1 while he is in the air, lands exactly at e
  const slideX = (t, e) => lerp(-420, 0, ease.outCubic(clamp(inU(t, e) * 1.25))); // furniture slides in from the left
  function hop(t, e, from, to, up) { const u = inU(t, e); return lerp(from, to, up ? u * u : u) + (up ? 0 : Math.sin(Math.PI * u) * 130); }
  const chairBase = (t) => hop(t, ev.round2, 0, TABLE);
  function feet(t) {
    if (t >= ev.fall) return 0;
    if (t < ev.round2 - AIR) return hop(t, ev.round1, 0, CHAIR);
    if (t < ev.round3 - AIR) return chairBase(t) + CHAIR;
    return hop(t, ev.round3, TABLE + CHAIR, TABLE + CHAIR + TIN + BOOKS, true);
  }
  function tilt(t) {
    const c = tc(t);
    if (t >= ev.fall) return 0;
    let a = 0;
    if (c >= ev.round2) a += 0.012 * Math.sin((c - ev.round2) * 7);
    if (c >= ev.wobble) a += 0.055 * clamp((c - ev.wobble) / (BEAT * 3)) * Math.sin((c - ev.wobble) / BEAT * Math.PI);
    if (frozen(t)) a = 0.05;
    return a;
  }
  const bars = (t) => (t < ev.lost ? (t < ev.lost - BEAT ? 4 : 2) : t < ev.round1 + BEAT ? 0 : t < ev.drop1 ? 1 : t < ev.round2 + BEAT ? 0 : t < ev.drop2 ? 2 : t < ev.round3 + BEAT * 1.3 ? (t < ev.round3 ? 1 : 2) : t < ev.fall ? 3 : t < ev.back ? 0 : 4);

  // ---- props ----
  function chair(ctx, x, y) {
    for (const dx of [-62, 62]) G.line(ctx, [[x + dx, y - CHAIR + 14], [x + dx * 1.12, y]], { color: '#A8552F', lw: 18, seed: 200 + dx });
    G.line(ctx, [[x - 66, y - 70], [x + 66, y - 70]], { color: '#8C4526', lw: 10, seed: 203 });
    G.rrect(ctx, x - 92, y - CHAIR, 184, 28, 8, { fill: '#D27545', lw: 5, seed: 204 });
  }
  function chairBack(ctx, x, y) { // behind his legs
    for (const dx of [-66, 66]) G.line(ctx, [[x + dx, y - CHAIR], [x + dx, y - CHAIR - 170]], { color: '#A8552F', lw: 16, seed: 206 + dx });
    G.rrect(ctx, x - 78, y - CHAIR - 180, 156, 54, 10, { fill: '#D27545', lw: 5, seed: 209 });
  }
  function table(ctx, x, y) {
    for (const dx of [-118, 118]) G.line(ctx, [[x + dx, y - TABLE + 14], [x + dx, y]], { color: '#6B4A2E', lw: 22, seed: 210 + dx });
    G.rrect(ctx, x - 150, y - TABLE, 300, 34, 8, { fill: '#9A6B42', lw: 5, seed: 212, hatch: { color: 'rgba(0,0,0,0.1)', gap: 13, angle: 0 } });
  }
  function tin(ctx, x, y, lid = true) { // a biscuit tin (with sewing things inside, surely)
    G.rrect(ctx, x - 80, y - TIN, 160, TIN, 8, { fill: '#3E6FB0', lw: 5, seed: 220 });
    G.ellipse(ctx, x, y - 36, 44, 24, { fill: '#F6E6B8', lw: 3.5, seed: 221 });
    G.ellipse(ctx, x - 12, y - 36, 12, 11, { fill: '#D9A45A', lw: 3, seed: 222 }); G.ellipse(ctx, x + 14, y - 36, 12, 11, { fill: '#C98A43', lw: 3, seed: 223 });
    if (lid) G.rrect(ctx, x - 85, y - TIN, 170, 18, 6, { fill: '#5D8CCB', lw: 4, seed: 224 });
  }
  function books(ctx, x, y) {
    [['#C2483F', 150, 8], ['#E6BE4F', 136, -8], ['#4F9A6A', 142, 4]].forEach(([c, w, dx], i) => { const h = BOOKS / 3; G.rrect(ctx, x - w / 2 + dx, y - h * (i + 1), w, h, 4, { fill: c, lw: 4, seed: 230 + i }); G.line(ctx, [[x + dx + w / 2 - 22, y - h * (i + 1) + 4], [x + dx + w / 2 - 22, y - h * i - 4]], { color: '#FFF6E2', lw: 5, seed: 234 + i }); });
  }
  function phone(ctx, x, y, a, t) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    const dead = t >= ev.dead;
    G.rrect(ctx, -25, -46, 50, 88, 9, { fill: '#2A2F38', lw: 4, seed: 240 });
    G.rrect(ctx, -18, -36, 36, 66, 4, { fill: dead ? '#15171C' : '#BFE6F5', lw: 2, seed: 241 });
    ctx.restore();
  }
  function signal(ctx, x, y, n, s, t) { // the signal card everyone watches
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, -72, -56, 144, 112, 16, { fill: '#FFFDF6', lw: 5, seed: 250 });
    for (let i = 0; i < 4; i++) G.rrect(ctx, -52 + i * 27, 36 - (i + 1) * 18, 19, (i + 1) * 18, 3, { fill: i < n ? ['#E8873A', '#E8B93A', '#8FBF4F', '#46A35A'][n - 1] : '#DDD8CC', lw: 3, seed: 251 + i });
    if (!n && Math.sin(t * 12) > -0.4) { G.line(ctx, [[-46, -34], [46, 34]], { color: '#D93A3A', lw: 12, seed: 256 }); G.line(ctx, [[46, -34], [-46, 34]], { color: '#D93A3A', lw: 12, seed: 257 }); }
    ctx.restore();
  }
  function battery(ctx, x, y, s, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.rrect(ctx, 58, -18, 16, 36, 4, { fill: '#2A2320', lw: 3, seed: 260 });
    G.rrect(ctx, -62, -36, 122, 72, 12, { fill: '#FFFDF6', lw: 6, seed: 261 });
    if (Math.sin(t * 12) > -0.3) G.rrect(ctx, -52, -26, 14, 52, 3, { fill: '#D93A3A', lw: 0, seed: 262 });
    G.text(ctx, '0%', 10, 16, { size: 46, align: 'center', fam: 'Bungee', weight: 400, color: '#D93A3A' });
    ctx.restore();
  }
  function plug(ctx, x, y, a, s = 1) { // prongs point along +x
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    for (const d of [-9, 9]) G.line(ctx, [[18, d], [38, d]], { color: '#B9A067', lw: 7, seed: 270 + d });
    G.rrect(ctx, -22, -21, 42, 42, 8, { fill: '#F4F1EA', lw: 4.5, seed: 272 });
    ctx.restore();
  }
  function cable(ctx, pts, color, seed) { G.line(ctx, pts, { color: '#2A2320', lw: 10, seed, step: 10 }); G.line(ctx, pts, { color, lw: 5, seed, step: 10 }); }
  const curve = (a, b, sag) => Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) + Math.sin(Math.PI * u) * sag]; });
  function router(ctx, t) {
    const on = t >= ev.back || t < ev.lost - BEAT * 1.5, [x, y] = ROUTER;
    G.rrect(ctx, x - 84, y + 4, 168, 16, 4, { fill: '#B98552', lw: 4.5, seed: 280 });
    for (const d of [-50, 50]) G.line(ctx, [[x + d, y - 36], [x + d * 1.2, y - 106]], { color: '#39404C', lw: 11, seed: 281 + d });
    G.rrect(ctx, x - 70, y - 42, 140, 44, 10, { fill: '#39404C', lw: 4.5, seed: 284 });
    for (let i = 0; i < 4; i++) G.ellipse(ctx, x - 42 + i * 28, y - 20, 7, 7, { fill: on ? (Math.sin(t * 9 + i * 2) > -0.6 ? '#6EE08A' : '#3C8A55') : '#7A3030', lw: 2, seed: 285 + i });
    if (on) for (let i = 0; i < 3; i++) { const r = 34 + i * 24, al = 0.35 + 0.65 * Math.max(0, Math.sin(t * 6 - i)); ctx.save(); ctx.globalAlpha = al; ctx.strokeStyle = '#2F9E58'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y - 92, r, -Math.PI * 0.76, -Math.PI * 0.24); ctx.stroke(); ctx.restore(); }
  }
  function cicak(ctx, x, y, a, t) { // a little house gecko, seen from above, head along +x
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1.15, 1.15);
    const w = Math.sin(t * 16) * 5, c = '#C9B48A';
    for (const [lx, sd] of [[16, 1], [16, -1], [-14, 1], [-14, -1]]) G.line(ctx, [[lx, sd * 6], [lx + 6 + sd * w * 0.5, sd * 24]], { color: '#8F7A50', lw: 6, seed: 290 + lx + sd });
    G.line(ctx, [[-24, 0], [-44, w], [-64, -w]], { color: '#A8925F', lw: 9, seed: 294, step: 8 });
    G.ellipse(ctx, 0, 0, 30, 12, { fill: c, lw: 3.5, seed: 295 }); G.ellipse(ctx, 36, 0, 16, 12, { fill: c, lw: 3.5, seed: 296 });
    for (const d of [-7, 7]) { ctx.fillStyle = '#2A2320'; ctx.beginPath(); ctx.arc(40, d, 4, 0, 7); ctx.fill(); }
    ctx.restore();
  }

  function room(ctx, t) {
    ctx.fillStyle = '#F6DFB4'; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 10; i++) G.rrect(ctx, 20 + i * 118, CEIL, 46, 800, 0, { fill: '#F2D59F', lw: 0, seed: 10 + i });
    // window with a blue evening
    G.rrect(ctx, 700, 560, 300, 260, 8, { fill: '#8CC7E6', lw: 6, seed: 22 }); G.ellipse(ctx, 780, 770, 90, 60, { fill: '#8FC58A', lw: 4, seed: 23 }); G.ellipse(ctx, 930, 640, 34, 34, { fill: '#FFE08A', lw: 4, seed: 24 });
    G.rrect(ctx, 700, 560, 300, 260, 8, { lw: 12, stroke: '#A8794B', seed: 25 }); G.line(ctx, [[850, 560], [850, 820]], { color: '#A8794B', lw: 10, seed: 26 });
    for (const sd of [0, 1]) G.poly(ctx, sd ? [[955, 540], [1035, 540], [1035, 850], [985, 850]] : [[665, 540], [745, 540], [715, 850], [665, 850]], { fill: '#E07A6A', lw: 5, seed: 27 + sd, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14, angle: Math.PI / 2 } });
    G.line(ctx, [[650, 538], [1050, 538]], { color: '#6B4428', lw: 12, seed: 29 });
    // skirting + floor tiles
    G.rrect(ctx, -20, 1255, W + 40, 34, 0, { fill: '#B98552', lw: 4, seed: 30 });
    G.rrect(ctx, -20, 1288, W + 40, H, 0, { fill: '#D9C3A0', lw: 4, seed: 31 });
    for (let i = 0; i < 4; i++) G.line(ctx, [[-20, 1350 + i * i * 34 + i * 46], [W + 20, 1350 + i * i * 34 + i * 46]], { color: 'rgba(90,60,30,0.35)', lw: 4, seed: 32 + i });
    for (let i = -3; i < 9; i++) G.line(ctx, [[540 + (i - 3) * 150, 1290], [540 + (i - 3) * 290, H + 20]], { color: 'rgba(90,60,30,0.3)', lw: 4, seed: 40 + i });
    // the roof space, cut open like a comic panel
    G.rrect(ctx, -20, -20, W + 40, CEIL + 6, 0, { fill: '#3B4C6E', lw: 5, seed: 50, hatch: { color: 'rgba(255,255,255,0.05)', gap: 18 } });
    for (let i = 0; i < 9; i++) G.ellipse(ctx, 60 + i * 120, 20, 62, 34, { fill: i % 2 ? '#C96A4A' : '#B95A3E', lw: 4, seed: 51 + i });
    for (let i = 0; i < 9; i++) G.rrect(ctx, i * 120, -20, 120, 44, 0, { fill: i % 2 ? '#C96A4A' : '#B95A3E', lw: 4, seed: 61 + i });
    const bump = t >= ev.round3 && t < ev.fall ? 16 * Math.exp(-(t - ev.round3) * 6) : 0;
    G.poly(ctx, [[-20, CEIL - 26], [FX - 120, CEIL - 26], [FX + 10, CEIL - 26 - bump], [FX + 150, CEIL - 26], [W + 20, CEIL - 26], [W + 20, CEIL], [FX + 150, CEIL], [FX + 10, CEIL - bump], [FX - 120, CEIL], [-20, CEIL]], { fill: '#E9E2D0', lw: 5, seed: 70, step: 20 });
    if (t >= ev.round3) for (const p of [[[FX + 4, CEIL - 2], [FX - 20, CEIL - 12], [FX - 44, CEIL - 8], [FX - 62, CEIL - 22]], [[FX + 12, CEIL - 2], [FX + 34, CEIL - 14], [FX + 60, CEIL - 9], [FX + 78, CEIL - 22]]]) G.line(ctx, p, { color: '#2A2320', lw: 5, seed: 72 });
    if (t >= ev.round3 && t < ev.round3 + 1) for (let i = 0; i < 10; i++) { const a = t - ev.round3, x = FX + (G.rnd(i, 3) * 2 - 1) * (70 + 160 * a); G.ellipse(ctx, x, CEIL + 10 + a * a * 900 * (0.6 + G.rnd(i, 4)), 8, 6, { fill: '#FFFDF6', lw: 2.5, seed: 75 + i }); }
    // socket
    G.rrect(ctx, SOCKET[0] - 36, SOCKET[1] - 34, 72, 68, 8, { fill: '#FFFDF6', lw: 4.5, seed: 80 });
    G.ellipse(ctx, SOCKET[0] + 22, SOCKET[1] - 20, 5, 5, { fill: '#E0503A', lw: 2, seed: 81 });
  }

  // ---- Mak and her ironing board ----
  const BY = GROUND - 205; // board top
  function ironX(t) { return 800 + 58 * Math.sin(t / BEAT * Math.PI * 0.5); }
  function mak(ctx, t) {
    const said = t >= ev.plug, plugged = t >= ev.back;
    const ix = said ? 858 : ironX(tc(t));
    const PL = plugged ? [SOCKET[0] + 30, SOCKET[1] + 4] : [642, BY - 150 - 4 * Math.sin(t * 5)];
    const mk = { x: MX, y: GROUND, s: SC, pose: 'stand', style: CAST.mak, seed: 400, eyes: 'closed', mouth: 'smile', brows: 'neutral', look: 0.1, lookY: 0.6, blush: 0.4 };
    mk.handR = [(ix + 6 - MX) / SC, (BY - 70 - GROUND) / SC];
    if (t >= ev.fall && !said) { mk.eyes = 'wide'; mk.mouth = 'o'; mk.brows = 'up'; mk.look = -0.9; mk.lookY = 0; }
    if (said) { mk.eyes = 'happy'; mk.mouth = 'grin'; mk.look = -0.8; mk.lookY = 0; mk.handL = [(PL[0] - MX) / SC, (PL[1] - GROUND) / SC]; }
    if (plugged) { mk.eyes = 'happy'; }
    Ch.person(ctx, mk);
    // board, then the shirt and the iron on it
    for (const sd of [-1, 1]) G.line(ctx, [[MX + sd * 100, GROUND - 4], [MX - sd * 70, BY + 20]], { color: '#8E99A2', lw: 14, seed: 300 + sd });
    G.rrect(ctx, 645, BY, 310, 28, 14, { fill: '#7FA8D6', lw: 5, seed: 302, hatch: { color: 'rgba(255,255,255,0.3)', gap: 18 } });
    G.poly(ctx, [[690, BY + 2], [700, BY - 12], [910, BY - 12], [922, BY + 2], [905, BY + 62], [720, BY + 62]], { fill: '#F4F1EA', lw: 4.5, seed: 303 });
    G.line(ctx, [[812, BY - 8], [812, BY + 58]], { color: '#B9B2A2', lw: 4, seed: 304 });
    // iron cable to the socket
    if (!plugged) { cable(ctx, curve([ix + 40, BY - 46], [SOCKET[0] + 4, SOCKET[1] + 4], 60), '#E8B93A', 306); plug(ctx, SOCKET[0], SOCKET[1] + 4, Math.PI, 0.85); }
    G.poly(ctx, [[ix - 62, BY - 14], [ix - 30, BY - 46], [ix + 48, BY - 46], [ix + 54, BY - 14]], { fill: '#D9475A', lw: 4.5, seed: 307 });
    G.line(ctx, [[ix - 24, BY - 48], [ix - 16, BY - 72], [ix + 36, BY - 72], [ix + 42, BY - 48]], { color: '#2A2320', lw: 13, seed: 308, step: 14 });
    G.ellipse(ctx, ix + 8, BY - 73, 18, 14, { fill: CAST.mak.skin, lw: 4, seed: 309 });
    if (!said) for (let i = 0; i < 3; i++) { const a = (tc(t) * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 0.6 * (1 - a); G.ellipse(ctx, ix - 60 - a * 26, BY - 30 - a * 80, 10 + a * 12, 9 + a * 10, { fill: '#FFFFFF', lw: 2.5, seed: 310 + i }); ctx.restore(); }
    // the router's own cable: dangling by the socket from the very first frame
    const from = [ROUTER[0] - 60, ROUTER[1] + 2];
    if (t < ev.lost - BEAT * 1.5) return; 
    if (!said) { const s = Math.sin(t * 2) * 6, e = [SOCKET[0] - 76 + s, SOCKET[1] + 70]; cable(ctx, [from, [from[0] - 14, from[1] + 70], [e[0] - 4, e[1] - 60], [e[0], e[1] - 16]], '#5B6472', 320); plug(ctx, e[0], e[1], Math.PI / 2, 0.9); }
    else if (!plugged) { cable(ctx, curve(from, [PL[0] - 14, PL[1] - 4], 130), '#5B6472', 320); plug(ctx, PL[0], PL[1] - 22, -Math.PI / 2, 1.25); G.ellipse(ctx, PL[0], PL[1] + 6, 17, 15, { fill: CAST.mak.skin, lw: 4, seed: 322 }); }
    else { cable(ctx, curve(from, [SOCKET[0] - 4, SOCKET[1] + 4], 60), '#5B6472', 320); plug(ctx, SOCKET[0], SOCKET[1] + 4, Math.PI, 0.95); G.ellipse(ctx, PL[0], PL[1], 17, 15, { fill: CAST.mak.skin, lw: 4, seed: 322 }); }
  }

  // ---- Farid ----
  function farid(ctx, t) {
    const c = tc(t), n = bars(t);
    if (t >= ev.fall) { // sitting in the wreckage
      const a = t - ev.fall, sq = 1 - 0.2 * Math.exp(-a * 8) * Math.cos(a * 18);
      ctx.save(); ctx.translate(FX - 150, GROUND - 6); ctx.rotate(-1.25); table(ctx, 60, 40); ctx.restore();
      ctx.save(); ctx.translate(FX + 120, GROUND + 4); ctx.rotate(1.2); chair(ctx, -20, 60); ctx.restore();
      const y = GROUND - 4, hand = [-96, -118], px = FX + hand[0] * SC, py = y + hand[1] * SC;
      const fr = { x: FX, y, s: SC, sy: sq, pose: 'floor', style: CAST.farid, seed: 100, eyes: 'closed', mouth: 'wavy', brows: 'worried', handL: hand, handR: [80, -60], headRot: 0.06 * Math.sin(t * 4) };
      if (t >= ev.plug) { fr.eyes = 'wide'; fr.mouth = 'o'; fr.brows = 'up'; fr.look = 0.9; fr.headRot = 0; }
      if (t >= ev.back) { fr.eyes = 'happy'; fr.mouth = 'grin'; fr.brows = 'neutral'; fr.look = -0.5; }
      if (t >= ev.dead) { fr.eyes = 'wide'; fr.mouth = 'open'; fr.brows = 'worried'; fr.look = -0.7; fr.lookY = 0.5; fr.sweat = true; fr.handR = [66, -285]; }
      Ch.person(ctx, fr);
      phone(ctx, px - 4, py - 26, -0.15, t); G.ellipse(ctx, px, py, 15, 13, { fill: CAST.farid.skin, lw: 4, seed: 110 });
      ctx.save(); ctx.translate(FX + 190, GROUND + 22); ctx.rotate(0.25); books(ctx, 0, 0); ctx.restore();
      ctx.save(); ctx.translate(FX, y - 254 * SC - 62); ctx.rotate(-0.12); tin(ctx, 0, 34, false); ctx.restore(); // the tin is his new hat
      if (t < ev.plug) for (let i = 0; i < 4; i++) { const b = t * 4 + i * Math.PI / 2; G.star(ctx, FX + Math.cos(b) * 140, y - 254 * SC - 60 + Math.sin(b) * 34, 18, { fill: '#F9D560' }); }
      if (a < 0.9) for (let i = 0; i < 8; i++) { const b = i / 8 * Math.PI, r = 160 + 190 * ease.outCubic(clamp(a / 0.8)); ctx.save(); ctx.globalAlpha = 1 - a / 0.9; G.ellipse(ctx, FX + Math.cos(b) * r, GROUND + 10 - Math.sin(b) * r * 0.35, 46, 36, { fill: '#F3E8D2', lw: 4, seed: 120 + i }); ctx.restore(); }
      if (t < ev.dead) signal(ctx, 130, 1130, n, 0.95 + 0.25 * Math.exp(-Math.max(0, t - ev.back) * 8) * (t >= ev.back ? 1 : 0), t);
      else battery(ctx, 136, 1130, 1 + 0.3 * Math.exp(-(t - ev.dead) * 7), t);
      return;
    }
    const f = feet(t), y = GROUND - f;
    ctx.save(); ctx.translate(FX, GROUND); ctx.rotate(tilt(t)); ctx.translate(-FX, -GROUND);
    const cb = GROUND - chairBase(t), cx = FX + slideX(t, ev.round1);
    if (t > ev.round2 - AIR) table(ctx, FX + slideX(t, ev.round2), GROUND);
    if (t > ev.round1 - AIR) { chairBack(ctx, cx, cb); chair(ctx, cx, cb); }
    if (t > ev.round3 - AIR) { const x = FX + slideX(t, ev.round3); tin(ctx, x, cb - CHAIR); books(ctx, x, cb - CHAIR - TIN); }
    const high = t >= ev.round3 - AIR * 0.6;
    const hand = t < ev.lost ? [-46, -250] : high ? [-128, -368] : [-112, -420];
    const land = [ev.round1, ev.round2, ev.round3].filter((e) => t >= e).pop();
    const fr = { x: FX, y, s: SC, pose: 'stand', style: CAST.farid, seed: 100, shadow: f < 5, handL: hand, look: -0.6, lookY: -0.6, eyes: 'normal', mouth: 'flat', brows: 'neutral' };
    if (land) fr.sy = 1 - 0.14 * Math.exp(-(t - land) * 9) * Math.cos((t - land) * 22);
    if (t < ev.lost - BEAT) { fr.eyes = 'happy'; fr.mouth = 'smile'; fr.lookY = 0.6; }
    else if (n === 0) { fr.eyes = 'wide'; fr.mouth = 'open'; fr.brows = 'worried'; }
    else { fr.eyes = 'happy'; fr.mouth = 'grin'; }
    if (t >= ev.lost && t < ev.round1) fr.look = -0.6 + 0.6 * Math.sin(t * 9);
    if (t >= ev.round3) { fr.handR = [158, -318 + 12 * Math.sin(c * 9)]; fr.sweat = true; if (t < ev.round3 + BEAT * 1.3) { fr.eyes = 'closed'; fr.mouth = 'wavy'; fr.brows = 'worried'; } }
    if (t >= ev.wobble) { fr.eyes = 'wide'; fr.mouth = 'wavy'; fr.brows = 'worried'; }
    if (frozen(t)) { fr.mouth = 'o'; fr.brows = 'up'; fr.look = 0.9; fr.lookY = 0.2; }
    Ch.person(ctx, fr);
    const sy = fr.sy || 1, px = FX + hand[0] * SC, py = y + hand[1] * SC * sy;
    phone(ctx, px - 2, py - 24, -0.12, t); G.ellipse(ctx, px, py, 15, 13, { fill: CAST.farid.skin, lw: 4, seed: 110 });
    signal(ctx, Math.max(138, px - 85), py + (t < ev.lost ? 30 : 110), n, 0.95 + 0.3 * Math.exp(-(t - (t >= ev.round3 + BEAT * 1.3 ? ev.round3 + BEAT * 1.3 : t >= ev.round2 + BEAT ? ev.round2 + BEAT : t >= ev.round1 + BEAT ? ev.round1 + BEAT : t >= ev.lost ? ev.lost : -9)) * 8), t);
    ctx.restore();
  }
  function lizard(ctx, t) {
    if (t >= ev.fall) { // it walks off along the wall, innocent
      const x = 480 + (t - ev.fall) * 95; if (x < 1100) cicak(ctx, x, 640 - Math.min(160, (t - ev.fall) * 90), -0.3, t); return;
    }
    const a = tilt(ev.freeze), hx = 158 * SC, hy = -(feet(ev.freeze) + 318 * SC); // his right hand at the freeze
    const L = [FX + hx * Math.cos(a) - hy * Math.sin(a) + 14, GROUND + hx * Math.sin(a) + hy * Math.cos(a) - 24];
    const x0 = lerp(960, L[0], ease.inOutQuad(clamp((t - ev.round2) / (ev.freeze - ev.round2)))), y0 = CEIL + 14;
    const u = clamp((t - ev.cicak + BEAT * 1.4) / (BEAT * 1.4));
    const k = t >= ev.cicak ? 1 : u * u;
    cicak(ctx, x0, lerp(y0, L[1], k), Math.PI, t >= ev.freeze && t < ev.cicak ? t * 2.2 : t);
  }

  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 40, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70, far = b.who === 'farid', sat = t >= ev.fall;
      const hx = far ? FX : MX, hy = far ? (sat ? GROUND - 254 * SC : GROUND - feet(b.t0) - HC) : GROUND - HC;
      // on the tower he talks to the right of his head; on the floor, above the tin
      const bx = clamp(far ? (sat ? hx + 40 : t < ev.round1 ? hx + 60 : hx + (b.t0 > ev.round3 ? 340 : 290)) : MX - 60, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      const by = far ? (sat ? hy - 280 : t < ev.round1 ? hy - 190 : hy - (b.t0 > ev.round3 ? -80 : 90)) : hy - 325;
      G.bubble(ctx, b.text, bx, by, hx + (far ? (sat ? 10 : t < ev.round1 ? 10 : 78) : -10), hy - (far ? (sat ? 150 : t < ev.round1 ? 100 : 10) : 92), t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.fall - 0.15, text: 'Boleh dapat ke...?  (Will he get it?)', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'WIFI', W / 2 - 30, SAFE.y + 122, { size: 134, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'HILANG!', W / 2 - 30, SAFE.y + 246, { size: 140, align: 'center', fam: 'Bungee', weight: 400, color: '#F2D060', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'MAK  1', 0, 0, { size: 130, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    G.text(ctx, 'FARID  0', 0, 150, { size: 115, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // Mak, proud, with the plug that started it all
    const x = W / 2 - 60, y = SAFE.y + 930, s = 1.12, hx = x + 128 * s, hy = y - 372 * s;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y - 8); ctx.clip();
    cable(ctx, [[hx, hy], [hx + 40, hy + 130], [hx + 10, hy + 290], [hx + 60, y + 10]], '#9AA4B2', 330);
    Ch.person(ctx, { x, y, s, pose: 'stand', style: CAST.mak, seed: 400, eyes: 'happy', mouth: 'grin', brows: 'neutral', blush: 0.5, handR: [128, -372], gesture: undefined, handL: [-70, -175] });
    plug(ctx, hx, hy - 34 + Math.sin(t * 6) * 4, -Math.PI / 2, 1.9); G.ellipse(ctx, hx, hy + 4, 22, 19, { fill: CAST.mak.skin, lw: 4, seed: 331 });
    ctx.restore();
    for (let i = 0; i < 8; i++) G.line(ctx, [[hx + Math.cos(i * 0.785 + t) * 96, hy - 36 + Math.sin(i * 0.785 + t) * 96], [hx + Math.cos(i * 0.785 + t) * 124, hy - 36 + Math.sin(i * 0.785 + t) * 124]], { color: '#F2D08A', lw: 7, seed: 340 + i });
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2D08A', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang tak boleh', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'hidup tanpa WiFi!', W / 2, SAFE.y + 1125, { size: 66, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2D08A' });
    G.text(ctx, '(Jangan tiru aksi panjat ini, ya!)', W / 2, SAFE.y + 1205, { size: 44, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#9CCBB8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      const sh = t >= ev.fall ? 16 * Math.exp(-(t - ev.fall) * 6) * Math.sin(t * 70) : 0;
      ctx.save(); ctx.translate(W / 2, 800 + sh); ctx.scale(z, z); ctx.translate(-W / 2, -800);
      room(ctx, t); router(ctx, t);
      mak(ctx, t);
      farid(ctx, t);
      lizard(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.fall, ev.plug, ev.dead]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

// THE FILM: Potong Queue! One canteen counter, one queue that keeps growing in front of Irfan. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390, WALL = 1250, CTOP = 1150;
  const MX = 150, MS = 0.88; // Mak Cik behind the counter
  const X0 = 450, X1 = 950; // queue slots, front to back
  const TRAY = [235, CTOP - 4];
  const CLK = [640, 660], BELL = [830, 660];

  const CAST = {
    irfan: { outfit: 'shirt', shirt: '#F6F4EE', sleeves: 'short', bottoms: 'shorts', shorts: '#2F4A7A', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', build: 'slim', shoes: '#2A2320' },
    mei: { outfit: 'dress', shirt: '#3D6FB5', sleeves: 'short', skin: '#EBC3A0', hairStyle: 'ponytail', hair: '#1E1A18', build: 'slim', shoes: '#2A2320' },
    prefect: { outfit: 'suit', robe: '#7A2E3A', trim: '#F2C14E', shirt: '#F6F4EE', bottoms: 'pants', shorts: '#2F3B52', skin: '#D59B72', hairStyle: 'quiff', hair: '#1E1A18', build: 'regular', shoes: '#2A2320' },
    cikgu: { outfit: 'sari', robe: '#3D8A7A', shirt: '#F2C14E', trim: '#F2C14E', skin: '#8F5A3C', hairStyle: 'bun', hair: '#1E1A18', glasses: 'round', build: 'regular', shoes: '#8A4A3A' },
    f1: { outfit: 'jersey', shirt: '#F2C14E', trim: '#2A2320', bottoms: 'shorts', shorts: '#2A2320', skin: '#C08460', hairStyle: 'buzz', hair: '#1E1A18', number: 7, shoes: '#E8584A' },
    f2: { outfit: 'jersey', shirt: '#F2C14E', trim: '#2A2320', bottoms: 'shorts', shorts: '#2A2320', skin: '#EBC3A0', hairStyle: 'quiff', hair: '#1E1A18', number: 10, shoes: '#E8584A' },
    f3: { outfit: 'jersey', shirt: '#F2C14E', trim: '#2A2320', bottoms: 'shorts', shorts: '#2A2320', skin: '#8F5A3C', hairStyle: 'curlytop', hair: '#1E1A18', number: 9, shoes: '#E8584A' },
    f4: { outfit: 'jersey', shirt: '#F2C14E', trim: '#2A2320', bottoms: 'shorts', shorts: '#2A2320', skin: '#D59B72', hairStyle: 'short', hair: '#1E1A18', number: 1, shoes: '#E8584A' },
    makcik: { outfit: 'kameez', shirt: '#E07A5F', bottoms: 'shalwar', shorts: '#E07A5F', sleeves: 'long', hairStyle: 'hijab', hijab: '#FFFFFF', skin: '#D59B72', build: 'heavy', shoes: '#8A4A3A' },
  };
  globalThis.CAST = CAST;
  const SCALE = { irfan: 0.78, mei: 0.76, prefect: 0.86, cikgu: 0.95, f1: 0.84, f2: 0.84, f3: 0.84, f4: 0.84 };
  const frozen = (t) => t >= ev.freeze && t < ev.habis;
  const tc = (t) => (frozen(t) ? ev.freeze : t);
  const pop = (t, t0, d = 0.25) => ease.outBack(clamp((t - t0) / d), 2.5);

  // ---- the queue ----
  const Q = S.queue;
  function slot(st, name) { const i = st.q.indexOf(name), n = st.q.length; const sp = n > 1 ? Math.min(165, (X1 - X0) / (n - 1)) : 0; return X0 + i * sp; }
  function stateIdx(t) { let k = 0; for (let i = 0; i < Q.length; i++) if (t >= Q[i].t) k = i; return k; }
  // -> { x, walking, bump } or null
  function where(name, t) {
    const k = stateIdx(t), cur = Q[k], prev = Q[k - 1], next = Q[k + 1];
    if (next && next.t !== ev.later && next.q.includes(name) && !cur.q.includes(name) && t >= next.t - ENTER) {
      const j = next.q.filter((n) => !cur.q.includes(n)).indexOf(name);
      const u = (t - (next.t - ENTER)) / ENTER, x0 = 1220 + j * 120;
      return { x: lerp(x0, slot(next, name), u), walking: true };
    }
    if (!cur.q.includes(name)) return null;
    const to = slot(cur, name);
    if (prev && prev.q.includes(name) && cur.t !== ev.later) {
      const from = slot(prev, name), a = t - cur.t;
      return { x: lerp(from, to, ease.outBack(clamp(a / 0.22), 2)), bump: from !== to ? a : null };
    }
    return { x: to };
  }
  const ENTER = S.ENTER;

  // ---- set ----
  function room(ctx, t) {
    ctx.fillStyle = '#F6EBC8'; ctx.fillRect(-200, -200, W + 400, H + 400);
    for (let i = 0; i < 12; i++) for (let j = 0; j < 4; j++) G.rrect(ctx, -10 + i * 92, 900 + j * 88, 88, 84, 4, { fill: (i + j) % 2 ? '#BFD7EE' : '#D6E6F4', lw: 2.5, seed: 10 + i * 4 + j });
    G.rrect(ctx, -20, 880, W + 40, 22, 0, { fill: '#6F98C2', lw: 4, seed: 9 });
    // the menu board (made-up prices)
    G.rrect(ctx, 60, 540, 380, 210, 10, { fill: '#2F4A3A', lw: 7, seed: 60 });
    G.text(ctx, 'KANTIN', 250, 595, { size: 44, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560' });
    [['Karipap', '50 sen'], ['Nasi Lemak', 'RM1.50'], ['Air Sirap', '80 sen']].forEach(([a, b], i) => { G.text(ctx, a, 90, 647 + i * 36, { size: 31, fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' }); G.text(ctx, b, 410, 647 + i * 36, { size: 31, align: 'right', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' }); });
    // the wall clock: the minute hand creeps toward 10:30
    G.ellipse(ctx, CLK[0], CLK[1], 74, 74, { fill: '#FFFDF6', lw: 6, seed: 70 });
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; G.line(ctx, [[CLK[0] + Math.sin(a) * 58, CLK[1] - Math.cos(a) * 58], [CLK[0] + Math.sin(a) * 66, CLK[1] - Math.cos(a) * 66]], { lw: 4, seed: 71 + i }); }
    const mins = minutes(tc(t)), am = mins / 60 * Math.PI * 2, ah = (10 + mins / 60) / 12 * Math.PI * 2;
    G.line(ctx, [[CLK[0], CLK[1]], [CLK[0] + Math.sin(ah) * 36, CLK[1] - Math.cos(ah) * 36]], { lw: 8, seed: 85 });
    G.line(ctx, [[CLK[0], CLK[1]], [CLK[0] + Math.sin(am) * 56, CLK[1] - Math.cos(am) * 56]], { color: '#C43A2A', lw: 5, seed: 86 });
    G.ellipse(ctx, CLK[0], CLK[1], 7, 7, { fill: '#2A2320', lw: 0, seed: 87 });
    // the school bell
    const ring = t >= ev.bell && t < ev.end, sh = ring ? 6 * Math.sin(t * 90) : 0;
    G.rrect(ctx, BELL[0] - 14, BELL[1] - 64, 28, 20, 4, { fill: '#6B6F78', lw: 4, seed: 90 });
    ctx.save(); ctx.translate(BELL[0] + sh, BELL[1]);
    G.shape(ctx, [[-50, 20], [-46, -16], [-26, -44], [0, -50], [26, -44], [46, -16], [50, 20]], { fill: '#D9473A', lw: 5, seed: 91, closed: true });
    G.ellipse(ctx, 0, 26, 12, 10, { fill: '#9AA4AE', lw: 4, seed: 92 });
    ctx.restore();
    if (ring) for (let i = 0; i < 3; i++) for (const d of [-1, 1]) { const r = 72 + i * 26 + ((t * 8) % 1) * 10; G.line(ctx, [[BELL[0] + d * r * 0.9, BELL[1] - 40], [BELL[0] + d * r, BELL[1] - 6], [BELL[0] + d * r * 0.9, BELL[1] + 28]], { color: '#2A2320', lw: 5, seed: 93 + i + d * 4 }); }
    // floor
    G.rrect(ctx, -20, WALL, W + 40, H, 0, { fill: '#C9B08A', lw: 4, seed: 31 });
    for (let i = 0; i < 4; i++) G.line(ctx, [[-20, WALL + 40 + i * i * 30 + i * 40], [W + 20, WALL + 40 + i * i * 30 + i * 40]], { color: 'rgba(90,60,30,0.3)', lw: 4, seed: 32 + i });
  }
  function minutes(t) {
    const P = S.clockMin;
    for (let i = 1; i < P.length; i++) if (t < P[i][0]) return lerp(P[i - 1][1], P[i][1], clamp((t - P[i - 1][0]) / (P[i][0] - P[i - 1][0])));
    return P[P.length - 1][1];
  }
  function counter(ctx) {
    G.rrect(ctx, -30, CTOP + 10, 360, GROUND - CTOP - 10, 6, { fill: '#3D7A9C', lw: 5, seed: 95, hatch: { color: 'rgba(0,0,0,0.1)', gap: 14, angle: Math.PI / 2 } });
    G.rrect(ctx, -40, CTOP - 4, 380, 24, 6, { fill: '#E6D3B0', lw: 5, seed: 96 });
  }
  function karipap(ctx, x, y, s = 1, a = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(s, s);
    const pts = []; for (let i = 0; i <= 12; i++) { const u = Math.PI * i / 12; pts.push([-34 * Math.cos(u), -26 * Math.sin(u)]); }
    G.shape(ctx, pts, { fill: '#E3A64A', lw: 4, seed: 120, closed: true });
    for (let i = 1; i < 8; i++) { const u = Math.PI * i / 8; G.line(ctx, [[-30 * Math.cos(u), -22 * Math.sin(u)], [-36 * Math.cos(u), -29 * Math.sin(u)]], { color: '#A8661E', lw: 3, seed: 121 + i }); }
    ctx.restore();
  }
  function tray(ctx, t) {
    const [x, y] = TRAY;
    G.rrect(ctx, x - 90, y - 12, 180, 16, 5, { fill: '#C8CED6', lw: 4, seed: 110 });
    const n = t >= ev.later ? 1 : t >= ev.round3 + BEAT ? 1 : t >= ev.round2 + BEAT ? 3 : t >= ev.round1 + BEAT ? 4 : 5;
    const spots = [[0, -14], [-50, -14], [50, -14], [-25, -38], [25, -38]];
    for (let i = 0; i < n; i++) karipap(ctx, x + spots[i][0], y + spots[i][1], 1);
    if (t >= ev.later && t < ev.habis) for (let i = 0; i < 4; i++) { const b = t * 3 + i * 1.57; G.star(ctx, x + Math.cos(b) * 56, y - 30 + Math.sin(b) * 26, 8, { fill: '#F9D560' }); }
    if (t >= ev.habis) { // the 'CONTOH' tag flips up and the HABIS card slaps down
      const k = pop(t, ev.habis + BEAT * 0.8, 0.3);
      ctx.save(); ctx.translate(x + 74, y + 6); ctx.rotate(-0.25); ctx.scale(k, k); G.rrect(ctx, -44, -34, 88, 30, 5, { fill: '#FFFDF6', lw: 3, seed: 112 }); G.text(ctx, 'CONTOH', 0, -11, { size: 22, align: 'center', fam: 'Bungee', weight: 400, color: '#C43A2A' }); ctx.restore();
      ctx.save(); ctx.translate(x - 36, y - 64); ctx.rotate(0.06); G.rrect(ctx, -60, -46, 120, 56, 6, { fill: '#FFFDF6', lw: 4.5, seed: 113 }); G.text(ctx, 'HABIS', 0, -8, { size: 34, align: 'center', fam: 'Bungee', weight: 400, color: '#C43A2A' }); ctx.restore();
    }
  }

  // ---- Mak Cik ----
  function makcik(ctx, t) {
    const y = WALL, hx = (x, yy) => [(x - MX) / MS, (yy - y) / MS];
    const mk = { x: MX, y, s: MS, pose: 'stand', style: CAST.makcik, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: 0.6, blush: 0.3 };
    const serving = t < ev.later; // slowly counting Mei's coins, one by one
    mk.handR = serving ? hx(MX + 90, CTOP - 70 + 12 * Math.sin(tc(t) * 4)) : hx(TRAY[0] - 60, CTOP - 40);
    mk.handL = hx(MX - 70, CTOP - 30);
    if (serving) { mk.eyes = 'normal'; mk.lookY = 0.5; mk.look = 0.4; }
    if (t >= ev.habis) { mk.handR = hx(TRAY[0] - 40, CTOP - 70); mk.eyes = 'happy'; mk.mouth = 'grin'; }
    if (t >= ev.bekal) { mk.handR = undefined; mk.gesture = 'thumbsUp'; }
    if (t >= ev.bell) { mk.gesture = undefined; mk.eyes = 'wide'; mk.mouth = 'o'; mk.brows = 'up'; mk.lookY = -0.6; mk.look = 0.7; }
    Ch.person(ctx, mk);
  }

  // ---- the queue people ----
  function bag(ctx, x, s, behind) {
    if (behind) { // a school bag on his back; the tiffin from Mak peeks out of the top (the clue)
      G.rrect(ctx, x + 40 * s, GROUND - 368 * s, 54 * s, 46 * s, 8, { fill: '#C8CED6', lw: 3.5, seed: 330 });
      G.line(ctx, [[x + 40 * s, GROUND - 350 * s], [x + 94 * s, GROUND - 350 * s]], { color: '#6B6F78', lw: 4, seed: 331 });
      G.rrect(ctx, x - 78 * s, GROUND - 330 * s, 156 * s, 170 * s, 22, { fill: '#3D8A5A', lw: 5, seed: 332 });
    } else { // on the floor beside him, unzipped
      G.rrect(ctx, x + 70, GROUND - 100, 110, 100, 16, { fill: '#3D8A5A', lw: 5, seed: 333 });
      G.line(ctx, [[x + 76, GROUND - 92], [x + 174, GROUND - 92]], { color: '#2A5A3A', lw: 5, seed: 334 });
    }
  }
  function tiffin(ctx, x, y, t) { // Mak's nasi lemak, lid off
    G.rrect(ctx, x - 62, y - 16, 124, 56, 10, { fill: '#C8CED6', lw: 4.5, seed: 340 });
    G.ellipse(ctx, x, y - 16, 62, 14, { fill: '#FBF6EA', lw: 3.5, seed: 341 });
    G.ellipse(ctx, x - 14, y - 26, 30, 16, { fill: '#FFFFFF', lw: 3, seed: 342 }); // rice
    G.ellipse(ctx, x + 24, y - 22, 16, 9, { fill: '#C43A2A', lw: 3, seed: 343 }); // sambal
    G.ellipse(ctx, x - 40, y - 18, 12, 7, { fill: '#F2C14E', lw: 2.5, seed: 344 }); // egg
    G.ellipse(ctx, x + 44, y - 14, 9, 6, { fill: '#7FB55A', lw: 2.5, seed: 345 }); // cucumber
    const k = pop(t, ev.bekal + 0.15, 0.3); // the note from Mak
    ctx.save(); ctx.translate(x + 200, y + 10); ctx.rotate(0.08); ctx.scale(k, k);
    G.rrect(ctx, -84, -40, 168, 64, 6, { fill: '#FFF7C2', lw: 3.5, seed: 346 });
    G.text(ctx, 'Dari Mak', -18, -2, { size: 32, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.heart(ctx, 56, -10, 0.55);
    ctx.restore();
  }
  function irfan(ctx, t, w) {
    const s = SCALE.irfan, x = w.x, hx = (px, py) => [(px - x) / s, (py - GROUND) / s];
    const p = { x, y: GROUND, s, pose: 'stand', style: CAST.irfan, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.6 };
    if (t >= ev.round1) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; }
    if (t >= ev.round2) { p.mouth = 'wavy'; p.sweat = true; }
    if (t >= ev.round3) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; }
    if (w.bump != null && w.bump < 0.6) { p.eyes = 'closed'; p.mouth = 'o'; p.sy = 1 - 0.15 * Math.exp(-w.bump * 9) * Math.cos(w.bump * 24); p.look = 0.4; }
    let coin = null;
    if (t >= ev.later) { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.sweat = false; p.look = -0.7; p.lookY = 0.3; coin = [TRAY[0] + 140, CTOP - 40]; p.handR = hx(coin[0], coin[1]); }
    if (frozen(t)) { p.eyes = 'wide'; p.mouth = 'smile'; }
    if (t >= ev.habis) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'worried'; coin = null; p.handR = undefined; p.lookY = 0; }
    let tf = null;
    if (t >= ev.bekal) { tf = [x - 10, GROUND - 175 * s]; p.handL = hx(tf[0] - 56, tf[1] + 14); p.handR = hx(tf[0] + 56, tf[1] + 14); p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.blush = 0.8; p.look = 0; p.lookY = 0.4; }
    if (t >= ev.bell) { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.sweat = true; p.blush = 0; p.look = 0.7; p.lookY = -0.6; p.sy = 1 - 0.08 * Math.exp(-(t - ev.bell) * 8) * Math.cos((t - ev.bell) * 22); }
    if (t < ev.bekal) bag(ctx, x, s, true); else bag(ctx, x, s, false);
    Ch.person(ctx, p);
    if (coin) { G.ellipse(ctx, coin[0] - 6, coin[1] - 12, 12, 12, { fill: '#E8C35A', lw: 3, seed: 210 }); G.ellipse(ctx, coin[0], coin[1], 14, 13, { fill: CAST.irfan.skin, lw: 3.5, seed: 211 }); }
    if (tf) { tiffin(ctx, tf[0], tf[1], t); for (const d of [-56, 56]) G.ellipse(ctx, tf[0] + d, tf[1] + 14, 14, 13, { fill: CAST.irfan.skin, lw: 3.5, seed: 212 + d }); }
    if (w.bump != null && w.bump < 0.5) for (let i = 0; i < 5; i++) { const a = w.bump, b = -1.2 + i * 0.6; ctx.save(); ctx.globalAlpha = 1 - a * 2; G.line(ctx, [[x - 70 + Math.cos(b + Math.PI) * (40 + a * 120), GROUND - 260 * s + Math.sin(b) * (40 + a * 120)], [x - 70 + Math.cos(b + Math.PI) * (70 + a * 140), GROUND - 260 * s + Math.sin(b) * (70 + a * 140)]], { lw: 6, seed: 220 + i }); ctx.restore(); }
  }
  function other(ctx, t, name, w, i) {
    const s = SCALE[name];
    const p = { x: w.x, y: GROUND, s, pose: 'stand', style: CAST[name], seed: 300 + i * 17, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.6 };
    if (w.walking) { p.pose = 'walk'; p.walk = w.x / 140; p.look = -0.8; p.mouth = 'grin'; }
    if (name === 'prefect') { p.mouth = w.walking ? 'grin' : 'smirk'; }
    if (name === 'mei') { p.look = -0.7; p.lookY = 0.4; p.eyes = 'normal'; if (t >= ev.round3) { p.look = 0.6; p.eyes = 'wide'; p.mouth = 'o'; } }
    if (name[0] === 'f' && !w.walking) { p.mouth = 'grin'; p.eyes = 'happy'; }
    if (name === 'cikgu' && !w.walking) { p.eyes = 'happy'; p.blush = 0.4; }
    Ch.person(ctx, p);
  }
  function people(ctx, t) {
    const names = ['mei', 'prefect', 'cikgu', 'f1', 'f2', 'f3', 'f4'];
    const ws = names.map((n) => [n, where(n, t)]).filter(([, w]) => w);
    ws.filter(([, w]) => !w.walking).forEach(([n, w], i) => other(ctx, t, n, w, names.indexOf(n)));
    const iw = where('irfan', t); irfan(ctx, t, iw);
    ws.filter(([, w]) => w.walking).forEach(([n, w]) => other(ctx, t, n, w, names.indexOf(n)));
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
      if (b.who === 'makcik') { bx = MX + 200; by = 860; tx = MX + 30; ty = WALL - 404 * MS - 70; }
      else {
        const nm = b.who === 'team' ? 'f2' : b.who, wp = where(nm, b.t0 + 0.01), s = SCALE[nm];
        bx = wp.x; by = nm === 'irfan' ? 880 : 850; tx = wp.x + 10; ty = GROUND - 404 * s - 64;
        if (b.who === 'team') { bx = wp.x + 60; }
      }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.habis - 0.15, text: 'The last karipap...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'POTONG', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'QUEUE!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#E8584A', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'LOCENG  1', 0, 0, { size: 116, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2A65A' });
    G.text(ctx, 'IRFAN  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // the champion: a smug school bell with eyes
    const cx = W / 2 - 20, cy = SAFE.y + 640, bob = 10 * Math.sin(t * 5), wob = 0.08 * Math.sin(t * 9);
    ctx.save(); ctx.translate(cx, cy + bob); ctx.rotate(wob); ctx.scale(3.4, 3.4);
    G.shape(ctx, [[-50, 20], [-46, -16], [-26, -44], [0, -50], [26, -44], [46, -16], [50, 20]], { fill: '#D9473A', lw: 3, seed: 91, closed: true });
    G.ellipse(ctx, 0, 26, 12, 10, { fill: '#9AA4AE', lw: 2.5, seed: 92 });
    ctx.restore();
    for (const d of [-1, 1]) { G.ellipse(ctx, cx + d * 50, cy - 60 + bob, 22, 26, { fill: '#FFFFFF', lw: 4, seed: 500 + d }); G.ellipse(ctx, cx + d * 50 + 6, cy - 54 + bob, 9, 11, { fill: '#2A2320', lw: 0, seed: 502 + d }); }
    G.line(ctx, [[cx - 50, cy + 10 + bob], [cx, cy + 34 + bob], [cx + 60, cy + 4 + bob]], { lw: 7, seed: 505 });
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 280, cy - 30 + Math.sin(i * 1.05 + t * 2) * 150, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2A65A', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang selalu', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'kena potong queue!', W / 2, SAFE.y + 1130, { size: 70, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2A65A' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      const sh = t >= ev.bell ? 14 * Math.exp(-(t - ev.bell) * 6) * Math.sin(t * 70) : t >= ev.round3 && t < ev.round3 + 0.4 ? 10 * Math.exp(-(t - ev.round3) * 8) * Math.sin(t * 60) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, 900); ctx.scale(z, z); ctx.translate(-W / 2, -900);
      room(ctx, t);
      makcik(ctx, t); counter(ctx); tray(ctx, t);
      people(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.later, ev.freeze, ev.habis, ev.bekal, ev.bell]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

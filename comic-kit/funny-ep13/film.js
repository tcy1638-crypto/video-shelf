// THE FILM: GPS Kata 5 Minit! One little yellow car, one GPS that always says 5 min. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const CS = 0.72; // Amir's scale inside the car
  const MAKX = 770, HOSTX = 965, TENT = [700, 1090];

  const CAST = {
    amir: { outfit: 'shirt', shirt: '#3D6FB5', sleeves: 'short', skin: '#C08460', hairStyle: 'short', hair: '#1E1A18', build: 'regular' },
    mak: { outfit: 'kameez', shirt: '#B85C8A', bottoms: 'shalwar', shorts: '#B85C8A', sleeves: 'long', hairStyle: 'hijab', hijab: '#F2C14E', skin: '#C98A62', build: 'heavy', shoes: '#8A4A3A' },
    host: { outfit: 'kameez', shirt: '#3D8A6A', sleeves: 'long', bottoms: 'shalwar', shorts: '#3D8A6A', skin: '#B97A55', hairStyle: 'short', hair: '#8A8A8A', headwear: 'topi', headwearColor: '#2A2320', facialHair: 'mustache', build: 'regular', shoes: '#5A3A2A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.sebelah;
  const pop = (t, t0, d = 0.25) => ease.outBack(clamp((t - t0) / d), 2.5);
  const shot = (t) => { let s = S.shots[0][1]; for (const [t0, n] of S.shots) if (t >= t0) s = n; return s; };
  const muddy = (t) => t >= ev.mud;

  // ---------- the car (local coords: 0,0 = ground under its middle, facing right) ----------
  function car(ctx, cx, gy, o) {
    const { color = '#F2C14E', s = 1, tilt = 0, driver = null, mud = false, roll = 0, bob = 0, seed = 600 } = o;
    ctx.save(); ctx.translate(cx, gy); ctx.rotate(tilt); ctx.scale(s, s); ctx.translate(0, bob);
    G.ellipse(ctx, 0, 4, 300, 18, { fill: 'rgba(0,0,0,0.18)', lw: 0, seed: seed });
    const outer = [[-252, -195], [-214, -422], [100, -422], [224, -195]], glass = [[-226, -206], [-193, -400], [86, -400], [190, -206]];
    G.poly(ctx, outer, { fill: color, lw: 5, seed: seed + 1 });
    G.poly(ctx, glass, { fill: '#CFE8F5', lw: 4, seed: seed + 2 });
    if (driver) { ctx.save(); ctx.beginPath(); glass.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.clip(); driver(ctx); ctx.restore(); }
    G.line(ctx, [[120, -370], [160, -300]], { color: 'rgba(255,255,255,0.8)', lw: 6, seed: seed + 3 });
    G.line(ctx, [[-150, -206], [-140, -400]], { color, lw: 12, seed: seed + 4 }); // the door pillar
    G.rrect(ctx, -282, -214, 564, 156, 34, { fill: color, lw: 5, seed: seed + 5, hatch: { color: 'rgba(0,0,0,0.07)', gap: 14 } });
    G.line(ctx, [[-60, -206], [-60, -70]], { color: 'rgba(0,0,0,0.35)', lw: 4, seed: seed + 6 });
    G.rrect(ctx, -10, -170, 40, 12, 5, { fill: '#6B6F78', lw: 3, seed: seed + 7 }); // door handle
    G.ellipse(ctx, 262, -160, 18, 22, { fill: '#FFF7C2', lw: 3.5, seed: seed + 8 });
    G.rrect(ctx, -284, -176, 16, 36, 5, { fill: '#E8584A', lw: 3, seed: seed + 9 });
    G.rrect(ctx, 250, -92, 46, 22, 8, { fill: '#B8BEC6', lw: 3.5, seed: seed + 10 });
    G.rrect(ctx, -296, -92, 46, 22, 8, { fill: '#B8BEC6', lw: 3.5, seed: seed + 11 });
    for (const wx of [-175, 175]) {
      G.ellipse(ctx, wx, -52, 54, 54, { fill: '#2A2320', lw: 4, seed: seed + 12 + wx });
      G.ellipse(ctx, wx, -52, 24, 24, { fill: '#B8BEC6', lw: 3, seed: seed + 13 + wx });
      for (let k = 0; k < 3; k++) { const a = roll + k * 2.09; G.line(ctx, [[wx, -52], [wx + Math.cos(a) * 22, -52 + Math.sin(a) * 22]], { color: '#6B6F78', lw: 4, seed: seed + 14 + k }); }
    }
    if (mud) for (let i = 0; i < 9; i++) { const x = -260 + G.rnd(i, 1, 9) * 520, y = -60 - G.rnd(i, 2, 9) * 160 * (i < 6 ? 1 : 2.2); G.ellipse(ctx, x, y, 18 + G.rnd(i, 3, 9) * 26, 12 + G.rnd(i, 4, 9) * 14, { fill: '#7A5230', lw: 2.5, seed: seed + 30 + i }); }
    ctx.restore();
  }
  // Amir in the driver's seat, in the car's local frame
  function amir(t) {
    return (ctx) => {
      const p = { x: -40, y: -150, s: CS, pose: 'sit', style: CAST.amir, seed: 200, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: 0.6, lookY: 0 };
      p.handL = [(70 + 40) / CS - 10, (-262 + 150) / CS + 6]; p.handR = [(70 + 40) / CS + 8, (-282 + 150) / CS];
      const sh = shot(t);
      if (t < ev.go) { p.look = 0.5; p.lookY = -0.2; }
      if (sh === 'cow') { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; if (t > ev.cow + BEAT * 2) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; } }
      if (sh === 'jam') { p.eyes = 'normal'; p.mouth = 'wavy'; p.brows = 'worried'; p.sweat = true; if (t < ev.jam + 0.5) { p.eyes = 'wide'; p.mouth = 'o'; } }
      if (sh === 'mud') { p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.sweat = true; }
      if (sh === 'drive') { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; p.sweat = true; }
      if (t >= ev.freeze) { p.eyes = 'wide'; p.mouth = 'smile'; p.brows = 'up'; p.sweat = false; }
      if (t >= ev.sebelah) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.9; p.lookY = 0; p.headRot = 0.08 * Math.exp(-(t - ev.sebelah) * 6) * Math.sin((t - ev.sebelah) * 30); }
      if (t >= ev.habis) { p.eyes = 'normal'; p.mouth = 'wavy'; p.brows = 'worried'; p.sweat = true; }
      if (t >= ev.honk) { const k = ease.outBack(clamp((t - ev.honk + 0.12) / 0.12), 1.5); p.rot = 0.42 * k; p.eyes = 'closed'; p.mouth = 'flat'; p.look = 0.3; p.sweat = false; }
      Ch.person(ctx, p);
    };
  }
  function carX(t) {
    const sh = shot(t);
    if (sh === 'home') return t < ev.go ? 360 : t < T(2) ? 360 + 1500 * ease.inCubic((t - ev.go) / (T(2) - ev.go)) : 360;
    if (sh === 'cow') return t < ev.cow + 0.15 ? 330 : 330;
    if (sh === 'jam') return 380;
    if (sh === 'mud') return 420;
    return 400;
  }

  // ---------- sets ----------
  function sky(ctx, c1 = '#BFE3F2') { ctx.fillStyle = c1; ctx.fillRect(-200, -200, W + 400, H + 400); for (let i = 0; i < 3; i++) { const cx = 160 + i * 380, cy = 520 + (i % 2) * 30; for (const [dx, dy, r] of [[-50, 10, 34], [0, -8, 46], [52, 10, 32]]) G.ellipse(ctx, cx + dx, cy + dy, r * 1.3, r, { fill: '#FFFFFF', lw: 0, seed: 20 + i + dx }); } }
  function road(ctx, t, scroll) {
    G.rrect(ctx, -20, GROUND - 70, W + 40, 600, 0, { fill: '#6B6F78', lw: 4, seed: 30 });
    for (let i = -1; i < 8; i++) { const x = ((i * 220 - scroll) % 1540 + 1540) % 1540 - 230; G.rrect(ctx, x, GROUND + 30, 120, 14, 4, { fill: '#F6F2E8', lw: 0, seed: 31 + i }); }
  }
  function tree(ctx, x, y, s, seed) { G.rrect(ctx, x - 14 * s, y - 160 * s, 28 * s, 160 * s, 6, { fill: '#8A5A36', lw: 4, seed }); G.ellipse(ctx, x, y - 210 * s, 110 * s, 90 * s, { fill: '#5E9E5A', lw: 4.5, seed: seed + 1 }); }
  function palms(ctx, scroll) { for (let i = -1; i < 7; i++) { const x = ((i * 260 - scroll * 0.5) % 1560 + 1560) % 1560 - 240; tree(ctx, x, GROUND - 120, 1.1, 40 + i * 3); } }
  function field(ctx, y) { G.rrect(ctx, -20, y, W + 40, 400, 0, { fill: '#9CCB6A', lw: 4, seed: 50 }); for (let i = 0; i < 26; i++) { const x = 20 + i * 42; G.line(ctx, [[x, y + 70], [x - 8, y + 20]], { color: '#5E9E5A', lw: 4, seed: 51 + i }); } }

  function house(ctx) { // Amir's house
    G.rrect(ctx, 30, 820, 370, 420, 6, { fill: '#F2E2C0', lw: 5, seed: 60, hatch: { color: 'rgba(120,80,40,0.08)', gap: 18 } });
    G.poly(ctx, [[0, 830], [215, 690], [430, 830]], { fill: '#B5433A', lw: 5, seed: 61 });
    G.rrect(ctx, 70, 900, 110, 110, 6, { fill: '#BFE0F0', lw: 5, seed: 62 }); G.line(ctx, [[125, 900], [125, 1010]], { lw: 4, seed: 63 });
    G.rrect(ctx, 250, 960, 100, 280, 6, { fill: '#8A5A36', lw: 5, seed: 64 });
  }
  function tent(ctx, t) { // the wedding next door: the clue at the right edge of the first shot
    const [x0, x1] = TENT, top = 760, rim = 900;
    for (const x of [x0 + 20, x1 - 20]) G.line(ctx, [[x, rim], [x, GROUND - 60]], { color: '#B8BEC6', lw: 10, seed: 70 + x });
    G.poly(ctx, [[x0 - 20, rim], [(x0 + x1) / 2, top - 70], [x1 + 20, rim]], { fill: '#FFFDF6', lw: 5, seed: 72 });
    for (let i = 0; i < 9; i++) { const xa = x0 - 20 + i * ((x1 - x0 + 40) / 9); G.poly(ctx, [[xa, rim], [xa + (x1 - x0 + 40) / 9, rim], [xa + (x1 - x0 + 40) / 18, rim + 40]], { fill: i % 2 ? '#F2C14E' : '#E8718D', lw: 3, seed: 73 + i }); }
    G.rrect(ctx, (x0 + x1) / 2 - 150, 800, 300, 56, 8, { fill: '#3D8A6A', lw: 4, seed: 84 });
    G.text(ctx, 'MAJLIS KAHWIN', (x0 + x1) / 2, 840, { size: 32, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560' });
    const over = t >= ev.freeze;
    if (!over) for (let i = 0; i < 2; i++) { const cx = x0 + 120 + i * 200; G.rrect(ctx, cx - 70, GROUND - 160, 140, 20, 6, { fill: '#FFFFFF', lw: 4, seed: 86 + i }); G.line(ctx, [[cx, GROUND - 140], [cx, GROUND - 70]], { lw: 8, seed: 88 + i }); G.ellipse(ctx, cx - 30, GROUND - 176, 20, 10, { fill: '#F2C14E', lw: 3, seed: 90 + i }); }
    else for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const cx = x0 + 120 + k * 230, y = GROUND - 70 - i * 22; G.rrect(ctx, cx - 50, y - 12, 100, 14, 4, { fill: '#C43A2A', lw: 3, seed: 92 + i + k * 7 }); }
    for (let i = 0; i < 3; i++) { const bx = x1 - 30 - i * 40; G.line(ctx, [[bx, rim - 6], [bx - 10, rim - 90]], { lw: 2.5, seed: 110 + i }); G.ellipse(ctx, bx - 10, rim - 120, 24, 30, { fill: ['#E8584A', '#F2C14E', '#9CC8F0'][i], lw: 3.5, seed: 113 + i }); }
  }
  function homeSet(ctx, t) {
    sky(ctx); G.rrect(ctx, -20, 1180, W + 40, 300, 0, { fill: '#9CCB6A', lw: 4, seed: 55 });
    house(ctx); tree(ctx, 560, 1180, 1.2, 66); tent(ctx, t); road(ctx, t, 0);
  }
  function mak(ctx, t) {
    const p = { x: MAKX, y: GROUND - 60, s: 0.82, pose: 'stand', style: CAST.mak, seed: 400, eyes: 'happy', mouth: 'smile', brows: 'neutral', look: -0.7 };
    if (t < ev.freeze) { p.gesture = t < ev.go + BEAT * 2 ? 'wave' : null; p.look = -0.6; }
    else { p.handL = [-70, -205]; p.handR = [70, -205]; p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; p.headRot = 0.08 * Math.sin(t * 12) * (t >= ev.sebelah ? 1 : 0); }
    if (t >= ev.habis) { p.eyes = 'closed'; p.mouth = 'smile'; }
    Ch.person(ctx, p);
  }
  function host(ctx, t) {
    if (t < ev.habis) return;
    const x = lerp(1200, HOSTX, ease.outBack(clamp((t - ev.habis) / 0.25), 2));
    const p = { x, y: GROUND - 60, s: 0.82, pose: 'stand', style: CAST.host, seed: 500, eyes: 'happy', mouth: 'grin', brows: 'neutral', look: -0.8 };
    const ch = [x - 40, GROUND - 60 - 230 * 0.82]; p.handL = [(ch[0] - 50 - x) / 0.82, (ch[1] - GROUND + 60) / 0.82]; p.handR = [(ch[0] + 50 - x) / 0.82, (ch[1] - GROUND + 60) / 0.82];
    Ch.person(ctx, p);
    G.rrect(ctx, ch[0] - 60, ch[1] - 70, 120, 120, 8, { fill: '#C43A2A', lw: 4, seed: 520 }); // a folded chair
    G.rrect(ctx, ch[0] - 44, ch[1] - 54, 88, 40, 6, { fill: 'rgba(0,0,0,0.15)', lw: 2.5, seed: 521 });
    for (const d of [-50, 50]) G.ellipse(ctx, ch[0] + d, ch[1], 13, 12, { fill: CAST.host.skin, lw: 3.5, seed: 522 + d });
  }
  function cow(ctx, t) {
    const x = 820, y = GROUND - 40, chew = Math.sin(t * 9) * 4;
    for (const lx of [-80, -40, 50, 90]) G.limb(ctx, [[x + lx, y - 120], [x + lx, y]], { color: '#F6F2E8', lw: 26, seed: 130 + lx });
    G.ellipse(ctx, x + 10, y - 160, 140, 76, { fill: '#F6F2E8', lw: 5, seed: 140 });
    for (const [dx, dy, r] of [[30, -180, 34], [-50, -140, 26], [80, -140, 22]]) G.ellipse(ctx, x + dx, y + dy, r, r * 0.8, { fill: '#2A2320', lw: 0, seed: 141 + dx });
    G.line(ctx, [[x + 148, y - 170], [x + 180, y - 120]], { lw: 6, seed: 145 });
    const hx = x - 150, hy = y - 210;
    G.ellipse(ctx, hx, hy, 58, 64, { fill: '#F6F2E8', lw: 5, seed: 150 });
    for (const d of [-1, 1]) { G.line(ctx, [[hx + d * 36, hy - 48], [hx + d * 58, hy - 80]], { color: '#E9D9A6', lw: 10, seed: 151 + d }); G.ellipse(ctx, hx + d * 66, hy - 20, 26, 12, { fill: '#F6F2E8', lw: 4, seed: 153 + d }); }
    G.ellipse(ctx, hx - 6, hy + 34 + chew * 0.3, 46, 30, { fill: '#F2B6C6', lw: 4, seed: 155 });
    for (const d of [-16, 10]) G.ellipse(ctx, hx - 6 + d, hy + 32 + chew * 0.3, 5, 6, { fill: '#2A2320', lw: 0, seed: 156 + d });
    for (const d of [-22, 22]) { G.ellipse(ctx, hx + d, hy - 12, 10, 12, { fill: '#FFFFFF', lw: 3, seed: 158 + d }); G.ellipse(ctx, hx + d - 3, hy - 10, 5, 6, { fill: '#2A2320', lw: 0, seed: 159 + d }); }
    G.ellipse(ctx, hx, hy + 70, 14, 14, { fill: '#F2C14E', lw: 3.5, seed: 161 }); // bell
  }

  // ---------- the GPS card ----------
  function gpsCard(ctx, t) {
    if (t < T(1) || t >= ev.sebelah) return;
    let g = S.gps[0]; for (const e of S.gps) if (t >= e.t) g = e;
    const k = pop(t, Math.max(T(1), g.t), 0.22) * (1 - clamp((t - ev.sebelah + 0.25) / 0.25)), cx = W / 2 - 40, cy = 640;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.rotate(-0.02);
    G.rrect(ctx, -330, -66, 660, 132, 26, { fill: '#1E2A3A', lw: 6, seed: 170 });
    G.rrect(ctx, -312, -48, 96, 96, 18, { fill: g.arrow === 'flag' ? '#E8584A' : '#3DAA6A', lw: 3.5, seed: 171 });
    ctx.save(); ctx.translate(-264, 0);
    const wcol = '#FFFFFF';
    if (g.arrow === 'up') G.poly(ctx, [[0, -34], [26, 0], [10, 0], [10, 32], [-10, 32], [-10, 0], [-26, 0]], { fill: wcol, lw: 0, seed: 172 });
    if (g.arrow === 'left') G.poly(ctx, [[-34, -6], [-4, -32], [-4, -18], [26, -18], [26, 32], [8, 32], [8, 4], [-4, 4], [-4, 20]], { fill: wcol, lw: 0, seed: 173 });
    if (g.arrow === 'u') { G.line(ctx, [[18, 32], [18, -14], [0, -30], [-18, -14], [-18, 10]], { color: wcol, lw: 12, seed: 174 }); G.poly(ctx, [[-34, 6], [-2, 6], [-18, 30]], { fill: wcol, lw: 0, seed: 175 }); }
    if (g.arrow === 'spin') { ctx.rotate(t * 8); G.line(ctx, [[30, 0], [21, 21], [0, 30], [-21, 21], [-30, 0], [-21, -21]], { color: wcol, lw: 9, seed: 176 }); }
    if (g.arrow === 'flag') { G.line(ctx, [[-14, 34], [-14, -32]], { color: wcol, lw: 7, seed: 177 }); G.poly(ctx, [[-12, -32], [26, -20], [-12, -6]], { fill: wcol, lw: 0, seed: 178 }); }
    ctx.restore();
    G.text(ctx, g.text, -190, 14, { size: g.text.length > 14 ? 40 : 48, fam: 'Patrick Hand', weight: 400, color: '#FFFFFF' });
    G.text(ctx, g.eta, 300, 18, { size: 50, align: 'right', fam: 'Bungee', weight: 400, color: g.eta === '0 min' ? '#9CCBB8' : '#F9D560' });
    ctx.restore();
  }

  // ---------- one frame of the world ----------
  function world(ctx, t) {
    const sh = shot(t);
    const moving = sh === 'drive' || (sh === 'home' && t >= ev.go && t < T(2));
    const roll = sh === 'drive' ? t * 14 : sh === 'home' && t >= ev.go ? ease.inCubic((t - ev.go) / (T(2) - ev.go)) * 28 : 0;
    const bob = moving ? -4 * Math.abs(Math.sin(t * 22)) : 0;
    if (sh === 'home') {
      homeSet(ctx, t); mak(ctx, t);
      const cx = carX(t);
      if (t >= ev.go && t < T(2)) for (let i = 0; i < 4; i++) { const a = ((t - ev.go) * 3 + i * 0.25) % 1; ctx.save(); ctx.globalAlpha = 0.8 * (1 - a); G.ellipse(ctx, cx - 300 - a * 140, GROUND - 40 - a * 30, 26 + a * 30, 20 + a * 20, { fill: '#E8E2D2', lw: 3, seed: 190 + i }); ctx.restore(); }
      car(ctx, cx, GROUND - 20, { driver: amir(t), mud: muddy(t), roll, bob });
      host(ctx, t);
      if (t >= ev.honk) for (let i = 0; i < 3; i++) { const r = 40 + i * 30 + ((t * 6) % 1) * 14; G.line(ctx, [[cx + 60 - r * 0.8, GROUND - 470 - r * 0.5], [cx + 80, GROUND - 480 - r], [cx + 100 + r * 0.8, GROUND - 470 - r * 0.5]], { lw: 6, seed: 195 + i }); }
    } else if (sh === 'cow') {
      sky(ctx); field(ctx, 1180); tree(ctx, 980, 1190, 1.3, 120); road(ctx, t, 0);
      cow(ctx, t);
      const k = t - ev.cow, dip = 0.06 * Math.exp(-k * 6) * Math.cos(k * 20);
      for (let i = 0; i < 3; i++) G.line(ctx, [[60 - i * 50, GROUND - 10 - i * 4], [-40 - i * 50, GROUND - 10 - i * 4]], { color: '#2A2320', lw: 7, seed: 125 + i }); // skid marks
      car(ctx, carX(t), GROUND - 20, { driver: amir(t), tilt: dip });
    } else if (sh === 'jam') {
      sky(ctx, '#D8E6EE'); G.rrect(ctx, -20, 1060, W + 40, 300, 0, { fill: '#8A8E96', lw: 4, seed: 35 });
      [['#E8584A', 140], ['#9CC8F0', 560], ['#7FB55A', 980]].forEach(([c, x], i) => car(ctx, x + 6 * Math.sin(t * 30 + i) * (t < ev.jam + 0.4 ? 1 : 0), 1200, { color: c, s: 0.6, seed: 640 + i * 40 }));
      road(ctx, t, 0);
      car(ctx, 1100, GROUND - 20, { color: '#B5793F', seed: 760 });
      car(ctx, carX(t), GROUND - 20, { driver: amir(t), bob: t < ev.jam + 0.3 ? -10 * Math.exp(-(t - ev.jam) * 10) : 0 });
      const lines = (x, y, t0) => { const a = t - t0; if (a < 0 || a > 0.5) return; for (let i = 0; i < 3; i++) G.line(ctx, [[x, y - 30 + i * 30], [x + 40 + a * 60, y - 50 + i * 50]], { lw: 5, seed: 200 + i }); };
      lines(1000, GROUND - 200, ev.jam); lines(320, 1000, ev.jam + BEAT); lines(700, 1000, ev.jam + BEAT * 1.5); lines(1000, GROUND - 200, T(5));
    } else if (sh === 'mud') {
      sky(ctx); field(ctx, 1120);
      const a = t - ev.mud, sink = 50 * ease.outCubic(clamp(a / 0.2));
      car(ctx, carX(t), GROUND - 20 + sink, { driver: amir(t), tilt: 0.1 * ease.outBack(clamp(a / 0.25), 2), mud: true });
      G.rrect(ctx, -20, GROUND - 60, W + 40, 600, 0, { fill: '#7A5230', lw: 4, seed: 210, hatch: { color: 'rgba(0,0,0,0.12)', gap: 16 } });
      for (let i = 0; i < 22; i++) { const x = 20 + i * 50; G.line(ctx, [[x, GROUND - 40], [x - 10, GROUND - 120]], { color: '#5E9E5A', lw: 5, seed: 211 + i }); }
      for (let i = 0; i < 14; i++) { const u = clamp(a / 0.9), ang = -Math.PI * (0.15 + 0.7 * G.rnd(i, 1, 3)), v = 500 + 500 * G.rnd(i, 2, 3); const x = 420 + Math.cos(ang) * v * u, y = GROUND - 60 + Math.sin(ang) * v * u + 900 * u * u; if (u < 1) G.ellipse(ctx, x, y, 14, 12, { fill: '#7A5230', lw: 2.5, seed: 230 + i }); }
    } else { // driving on, an hour later
      const scroll = t * 900;
      sky(ctx, '#F2C9A0'); palms(ctx, scroll); road(ctx, t, scroll);
      car(ctx, carX(t), GROUND - 20, { driver: amir(t), mud: true, roll, bob });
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
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      let bx, by = 870, tx, ty;
      if (b.who === 'amir') { const cx = carX(b.t0); bx = cx + 60; tx = cx - 20; ty = GROUND - 20 - 150 - 254 * CS - 40; }
      else if (b.who === 'cow') { bx = 700; by = 900; tx = 680; ty = GROUND - 330; }
      else if (b.who === 'mak') { bx = MAKX - 60; by = 700; tx = MAKX; ty = GROUND - 60 - 404 * 0.82 - 60; }
      else { bx = HOSTX - 120; by = 700; tx = HOSTX; ty = GROUND - 60 - 404 * 0.82 - 60; }
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.sebelah - 0.15, text: '"You have arrived"...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'GPS KATA', W / 2 - 30, SAFE.y + 122, { size: 120, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, '5 MINIT!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'GPS  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'AMIR  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    // the champion: a smug phone with eyes, still saying 5 min
    const cx = W / 2 - 20, cy = SAFE.y + 640, bob = 10 * Math.sin(t * 5), wob = 0.06 * Math.sin(t * 9);
    ctx.save(); ctx.translate(cx, cy + bob); ctx.rotate(wob);
    G.rrect(ctx, -150, -250, 300, 500, 44, { fill: '#2A2320', lw: 6, seed: 480 });
    G.rrect(ctx, -126, -220, 252, 440, 26, { fill: '#3DAA6A', lw: 3, seed: 481 });
    for (const d of [-1, 1]) { G.ellipse(ctx, d * 50, -90, 30, 34, { fill: '#FFFFFF', lw: 4, seed: 500 + d }); G.ellipse(ctx, d * 50 + 8, -82, 12, 14, { fill: '#2A2320', lw: 0, seed: 502 + d }); G.line(ctx, [[d * 80, -140], [d * 24, -128]], { lw: 7, seed: 504 + d }); }
    G.line(ctx, [[-60, -10], [0, 20], [70, -20]], { lw: 8, seed: 505 });
    G.text(ctx, '5 min', 0, 140, { size: 70, align: 'center', fam: 'Bungee', weight: 400, color: '#F9D560' });
    ctx.restore();
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 290, cy - 30 + Math.sin(i * 1.05 + t * 2) * 170, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang percaya', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'GPS bulat-bulat!', W / 2, SAFE.y + 1130, { size: 72, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      const sh = t >= ev.honk ? 14 * Math.exp(-(t - ev.honk) * 6) * Math.sin(t * 70) : t >= ev.mud && t < ev.mud + 0.5 ? 12 * Math.exp(-(t - ev.mud) * 8) * Math.sin(t * 60) : t >= ev.jam && t < ev.jam + 0.4 ? 8 * Math.exp(-(t - ev.jam) * 8) * Math.sin(t * 60) : 0;
      ctx.save(); ctx.translate(W / 2 + sh, 1100); ctx.scale(z, z); ctx.translate(-W / 2, -1100);
      world(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.cow, ev.jam, ev.mud, ev.later, ev.freeze, ev.sebelah, ev.habis, ev.honk]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      gpsCard(ctx, t);
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

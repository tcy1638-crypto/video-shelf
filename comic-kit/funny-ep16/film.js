// THE FILM: Ayam Jiran! One bedroom, one bed, one window, one rooster, one alarm clock, one Mak. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1390;
  const ZS = 0.85; // Zaki's scale
  const BED = { x0: 95, x1: 560, top: 1190 }; // mattress
  const HB = { x: 125, top: 990 }; // headboard (the alarm clock sits on top)
  const WIN = [600, 860, 760, 1060]; // window x0, x1, y0, y1 (sill at y1)
  const DOOR = [900, 1080, 800];
  const Z = 1.1; // the world is drawn zoomed around (W/2, GROUND)
  const toScreen = (x, y) => [W / 2 + (x - W / 2) * Z, GROUND + (y - GROUND) * Z];
  const LIE = { x: 410, y: 1168 }; // pivot when lying down (head on the pillow)

  const CAST = {
    zaki: { outfit: 'tee', shirt: '#7FB5D9', sleeves: 'short', bottoms: 'shorts', shorts: '#3D4A6A', skin: '#B97A55', hairStyle: 'short', hair: '#1E1A18', build: 'slim', shoes: '#B97A55' },
    mak: { outfit: 'kameez', shirt: '#C0587A', sleeves: 'long', bottoms: 'shalwar', shorts: '#C0587A', hairStyle: 'hijab', hijab: '#6A4A8A', skin: '#C08460', glasses: 'square', build: 'regular', shoes: '#5A3A2A' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.alarm;
  const crowing = (t) => { let r = null; for (const c of S.crows) if (t >= c.t && t < c.t + 1.1) r = c; return r; };
  const shutAt = (t) => t >= ev.shut;
  const crowK = (t, c) => c ? (t - c.t < 0.9 ? 1 : 1 - clamp((t - c.t - 0.9) / 0.2)) : 0;

  // ---------- the room ----------
  function room(ctx, t) {
    ctx.fillStyle = '#F3E3C3'; ctx.fillRect(-200, -200, W + 400, GROUND + 200);
    G.hatch(ctx, [-200, 520, W + 400, GROUND - 520], { color: 'rgba(150,100,50,0.06)', gap: 22 });
    G.rrect(ctx, -200, GROUND - 10, W + 400, 600, 0, { fill: '#B98A5E', lw: 4, seed: 2, hatch: { color: 'rgba(80,50,20,0.1)', gap: 26 } });
    // the window: morning outside, a fence and a tree
    ctx.save(); ctx.beginPath(); ctx.rect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); ctx.clip();
    ctx.fillStyle = '#FBD9A8'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]);
    G.ellipse(ctx, 800, 820, 40, 40, { fill: '#F9C74F', lw: 4, seed: 4 });
    G.ellipse(ctx, 650, 930, 90, 60, { fill: '#6FAF5A', lw: 4, seed: 5 });
    G.rrect(ctx, WIN[0], 1000, WIN[1] - WIN[0], 80, 0, { fill: '#9CCB72', lw: 3, seed: 6 });
    for (let x = WIN[0] - 10; x < WIN[1]; x += 40) G.rrect(ctx, x, 975, 22, 70, 3, { fill: '#C9A06A', lw: 3, seed: 7 + x });
    G.rrect(ctx, WIN[0], 990, WIN[1] - WIN[0], 10, 2, { fill: '#C9A06A', lw: 3, seed: 8 });
    roosterOutside(ctx, t);
    ctx.restore();
    // frame, panes (shut later) and curtains
    G.rrect(ctx, WIN[0] - 14, WIN[2] - 14, WIN[1] - WIN[0] + 28, WIN[3] - WIN[2] + 28, 6, { fill: null, lw: 10, seed: 9, color: '#8A5A36' });
    if (shutAt(t)) { G.line(ctx, [[730, WIN[2]], [730, WIN[3]]], { color: '#8A5A36', lw: 8, seed: 10 }); ctx.fillStyle = 'rgba(200,230,255,0.22)'; ctx.fillRect(WIN[0], WIN[2], WIN[1] - WIN[0], WIN[3] - WIN[2]); G.line(ctx, [[640, 800], [690, 760]], { color: 'rgba(255,255,255,0.7)', lw: 5, seed: 11 }); }
    G.rrect(ctx, WIN[0] - 30, WIN[3] + 4, WIN[1] - WIN[0] + 60, 18, 3, { fill: '#C9A06A', lw: 4, seed: 12 }); // sill
    const c = crowing(t), blow = c && (c.t === ev.c2 || c.t === ev.c3) ? 40 * crowK(t, c) * (0.6 + 0.4 * Math.sin(t * 30)) : 0;
    for (const [x0, d] of [[WIN[0] - 50, -1], [WIN[1] + 50, 1]]) G.poly(ctx, [[x0, WIN[2] - 30], [x0 - d * 60, WIN[2] - 30], [x0 - d * (60 + blow), WIN[3] + 30], [x0 + d * 10 - d * blow * 0.4, WIN[3] + 30]], { fill: '#E8857A', lw: 4, seed: 13 + d, hatch: { color: 'rgba(0,0,0,0.08)', gap: 12 } });
    G.line(ctx, [[WIN[0] - 130, WIN[2] - 34], [WIN[1] + 130, WIN[2] - 34]], { color: '#5A3A2A', lw: 7, seed: 15 });
    // the wall clock (the minute hand moves on)
    const mins = t < ev.c1 ? 0 : t < ev.c2 ? 5 : t < ev.c3 ? 10 : t < ev.alarm ? 15 : t < ev.mak ? 30 : 31;
    G.ellipse(ctx, 400, 640, 52, 52, { fill: '#FFFDF6', lw: 5, seed: 16 });
    G.line(ctx, [[400, 640], [400, 674]], { lw: 7, seed: 18 }); // hour hand on 6
    const a = -Math.PI / 2 + mins / 60 * Math.PI * 2;
    G.line(ctx, [[400, 640], [400 + Math.cos(a) * 42, 640 + Math.sin(a) * 42]], { lw: 4, color: '#E8584A', seed: 19 });
    // a framed poster
    G.rrect(ctx, 150, 620, 140, 170, 4, { fill: '#9CC8F0', lw: 5, seed: 20 }); G.poly(ctx, [[170, 770], [220, 690], [270, 770]], { fill: '#5E9E5A', lw: 3, seed: 21 }); G.ellipse(ctx, 250, 660, 14, 14, { fill: '#F9D560', lw: 3, seed: 22 });
    door(ctx, t);
  }
  function door(ctx, t) {
    const open = t >= ev.mak ? clamp((t - ev.mak) / 0.08) : 0;
    G.rrect(ctx, DOOR[0], DOOR[2], DOOR[1] - DOOR[0] + 60, GROUND - DOOR[2], 4, { fill: '#5A3A2A', lw: 5, seed: 30 });
    const w = (DOOR[1] - DOOR[0] + 60) * (1 - 0.8 * open);
    G.rrect(ctx, DOOR[0], DOOR[2], w, GROUND - DOOR[2], 4, { fill: '#A0703F', lw: 5, seed: 31 });
    if (open < 0.3) G.ellipse(ctx, DOOR[0] + 26, 1110, 9, 9, { fill: '#F2C14E', lw: 3, seed: 32 });
  }
  function bed(ctx) {
    G.rrect(ctx, BED.x0, BED.top, BED.x1 - BED.x0, 80, 10, { fill: '#F6F2E8', lw: 5, seed: 40 });
    G.rrect(ctx, BED.x0, BED.top + 70, BED.x1 - BED.x0, 50, 6, { fill: '#8A5A36', lw: 5, seed: 41 });
    for (const x of [BED.x0 + 20, BED.x1 - 40]) G.rrect(ctx, x, BED.top + 120, 22, GROUND - BED.top - 120, 3, { fill: '#6A4428', lw: 4, seed: 42 + x });
  }
  function headboard(ctx) { G.rrect(ctx, HB.x - 30, HB.top, 60, GROUND - HB.top, 10, { fill: '#8A5A36', lw: 5, seed: 45 }); }
  function pillow(ctx, x, y, a = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); G.ellipse(ctx, 0, 0, 72, 30, { fill: '#FFFFFF', lw: 4.5, seed: 46 }); ctx.restore(); }
  function blanket(ctx, x0, x1, y0) { G.rrect(ctx, x0, y0, x1 - x0, BED.top + 40 - y0, 26, { fill: '#5FA8C8', lw: 5, seed: 47, hatch: { color: 'rgba(255,255,255,0.18)', gap: 14 } }); for (let i = 0; i < 3; i++) G.line(ctx, [[x0 + 40 + i * 90, y0 + 20], [x0 + 70 + i * 90, BED.top + 30]], { color: 'rgba(255,255,255,0.35)', lw: 4, seed: 48 + i }); }

  // the alarm clock on the headboard: shakes and rings at ALARM
  function alarmClock(ctx, t) {
    const ring = t >= ev.alarm && t < ev.alarm + BEAT * 4 ? Math.sin(t * 70) * 0.18 : 0;
    ctx.save(); ctx.translate(HB.x, HB.top - 4); ctx.rotate(ring); ctx.translate(ring * 20, 0);
    for (const d of [-1, 1]) G.ellipse(ctx, d * 26, -66, 14, 10, { fill: '#E8584A', lw: 3.5, seed: 50 + d });
    G.ellipse(ctx, 0, -40, 40, 40, { fill: '#E8584A', lw: 4.5, seed: 52 });
    G.ellipse(ctx, 0, -40, 30, 30, { fill: '#FFFDF6', lw: 3, seed: 53 });
    G.line(ctx, [[0, -40], [0, -62]], { lw: 3.5, seed: 54 }); G.line(ctx, [[0, -40], [14, -36]], { lw: 3.5, seed: 55 });
    for (const d of [-1, 1]) G.line(ctx, [[d * 20, -6], [d * 28, 4]], { lw: 5, seed: 56 + d });
    ctx.restore();
    if (ring) for (let i = 0; i < 3; i++) { const r = 70 + i * 26 + ((t * 120) % 26); ctx.save(); ctx.strokeStyle = 'rgba(42,35,32,0.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(HB.x, HB.top - 44, r, -1.2, -0.2); ctx.stroke(); ctx.restore(); }
  }

  // ---------- the rooster (faces left when dir = -1) ----------
  function rooster(ctx, x, y, s, t, o = {}) {
    const crow = o.crow || 0, flap = o.flap || 0, dir = o.dir || -1;
    ctx.save(); ctx.translate(x, y); ctx.scale(-s * dir, s);
    for (const d of [-1, 1]) G.line(ctx, [[d * 14, -40], [d * 16, 0], [d * 28, 4]], { color: '#E8A33C', lw: 6, seed: 600 + d });
    for (let i = 0; i < 4; i++) G.line(ctx, [[46, -90], [86 + i * 6, -150 + i * 22], [104 + i * 6, -100 + i * 24]], { color: ['#2E6A4A', '#1E4A6A', '#2E6A4A', '#6A2E2E'][i], lw: 12, seed: 602 + i });
    G.ellipse(ctx, 10, -80, 64, 48, { fill: '#C9673A', lw: 5, seed: 610, hatch: { color: 'rgba(0,0,0,0.1)', gap: 10 } });
    ctx.save(); ctx.translate(20, -90); ctx.rotate(-0.2 - flap * 0.9); G.ellipse(ctx, 14, 10, 40, 22, { fill: '#8A3A22', lw: 4, seed: 611 }); ctx.restore();
    const ny = -40 * crow;
    G.poly(ctx, [[-40, -100], [-30, -150 + ny], [-6, -150 + ny], [0, -100]], { fill: '#E8A33C', lw: 4, seed: 612 });
    G.ellipse(ctx, -24, -164 + ny, 30, 28, { fill: '#F2C14E', lw: 4.5, seed: 613 });
    for (let i = 0; i < 3; i++) G.ellipse(ctx, -36 + i * 13, -194 + ny - (i === 1 ? 6 : 0), 9, 13, { fill: '#E8584A', lw: 3, seed: 614 + i });
    G.ellipse(ctx, -46, -146 + ny, 7, 11, { fill: '#E8584A', lw: 2.5, seed: 617 });
    const op = 10 * crow;
    G.poly(ctx, [[-50, -170 + ny], [-80, -164 + ny - op * 0.6], [-50, -160 + ny]], { fill: '#F2A63A', lw: 3.5, seed: 618 });
    G.poly(ctx, [[-50, -160 + ny], [-76, -156 + ny + op * 0.6], [-50, -154 + ny]], { fill: '#F2A63A', lw: 3.5, seed: 619 });
    G.ellipse(ctx, -26, -170 + ny, 7, 8, { fill: '#2A2320', lw: 0, seed: 620 });
    if (o.smug) G.line(ctx, [[-36, -177 + ny], [-16, -175 + ny]], { lw: 5, seed: 621 });
    ctx.restore();
  }
  function soundLines(ctx, x, y, dir, k, seed) {
    if (k <= 0) return;
    for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5; G.line(ctx, [[x + dir * 30 * Math.cos(a), y + 30 * Math.sin(a)], [x + dir * (30 + 60 * k) * Math.cos(a), y + (30 + 60 * k) * Math.sin(a)]], { lw: 6, seed: seed + i }); }
  }
  // round 1 (on the fence) and the smug ending (behind the shut glass) are drawn inside the window clip
  function roosterOutside(ctx, t) {
    if (t >= ev.c1 - BEAT * 2 && t < ev.c2 - BEAT * 2) {
      const land = clamp((t - (ev.c1 - BEAT * 2)) / BEAT), x = lerp(900, 760, ease.outCubic(land)), y = 990 - 80 * 4 * land * (1 - land);
      const c = crowing(t); rooster(ctx, x, y, 0.5, t, { crow: c && c.t === ev.c1 ? crowK(t, c) : 0, flap: land < 1 ? Math.abs(Math.sin(t * 30)) : 0 });
    }
    if (t >= ev.smug) { const a = ease.outBack(clamp((t - ev.smug) / 0.3), 2); const c = crowing(t); rooster(ctx, 700, WIN[3] + 150 - 150 * a, 0.75, t, { smug: true, crow: c && c.t > ev.smug ? crowK(t, c) : 0 }); }
  }
  // inside the room: on the sill (round 2), hops onto the headboard (round 3), flaps out (shoo)
  function roosterInside(ctx, t) {
    const r2a = ev.c2 - BEAT * 2, hop3 = ev.c3 - BEAT * 2, s = 0.8;
    if (t < r2a || t >= ev.shut) return;
    let x, y, flap = 0, dir = -1;
    if (t < ev.c2 - BEAT) { const u = clamp((t - r2a) / BEAT); x = lerp(900, 730, ease.outCubic(u)); y = WIN[3] - 120 * 4 * u * (1 - u); flap = Math.abs(Math.sin(t * 30)); }
    else if (t < hop3) { x = 730; y = WIN[3]; }
    else if (t < ev.c3 - BEAT) { const u = clamp((t - hop3) / BEAT); x = lerp(730, HB.x + 6, ease.inOutQuad(u)); y = lerp(WIN[3], HB.top - 80, u) - 260 * 4 * u * (1 - u); flap = Math.abs(Math.sin(t * 30)); }
    else if (t < ev.shoo) { x = HB.x + 6; y = HB.top - 80; dir = 1; }
    else { const u = clamp((t - ev.shoo) / (ev.shut - ev.shoo - 0.1)); x = lerp(HB.x + 6, 980, u); y = lerp(HB.top - 80, WIN[2] + 60, u) - 200 * 4 * u * (1 - u); flap = Math.abs(Math.sin(t * 34)); }
    const c = crowing(t), k = c && (c.t === ev.c2 || c.t === ev.c3) ? crowK(t, c) : 0;
    rooster(ctx, x, y, s, t, { crow: k, flap, dir });
    if (k > 0) soundLines(ctx, x + dir * 80 * s, y - 200 * s, dir, k, 700);
  }

  // ---------- Zaki ----------
  const hx = (x, y, px, py, s) => [(px - x) / s, (py - y) / s];
  function zzz(ctx, x, y, t) { for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha = 1 - u; G.text(ctx, 'z', x + u * 60 + i * 6, y - u * 120, { size: 40 + u * 30, fam: 'Bungee', weight: 400, color: '#2A2320' }); ctx.restore(); } }
  function earmuffs(ctx, x, y, s) { // y = head centre
    G.line(ctx, [[x - 64 * s, y], [x - 50 * s, y - 70 * s], [x, y - 92 * s], [x + 50 * s, y - 70 * s], [x + 64 * s, y]], { color: '#E8584A', lw: 12, seed: 260 });
    for (const d of [-1, 1]) G.ellipse(ctx, x + d * 70 * s, y + 4, 26 * s, 32 * s, { fill: '#F2B6C6', lw: 4, seed: 262 + d, hatch: { color: 'rgba(0,0,0,0.08)', gap: 7 } });
  }
  function zakiState(t) {
    if (t < ev.c1) return { mode: 'lie', eyes: 'closed', zzz: true };
    if (t < ev.c2 - BEAT * 2) return { mode: 'lie', eyes: t < ev.c1 + BEAT * 0.5 ? 'wide' : 'closed', pillow: t >= ev.c1 + BEAT * 0.5 };
    if (t < ev.c2) return { mode: 'lie', eyes: 'closed', pillow: true };
    if (t < ev.c3) return { mode: 'sit', muffs: t >= ev.c2 + BEAT * 3 };
    if (t < ev.c3 + BEAT) return { mode: 'fly' };
    if (t < ev.shoo) return { mode: 'floor' };
    if (t < ev.shut + BEAT * 1.5) return { mode: 'shoo' };
    if (t < ev.alarm) return { mode: 'lie', eyes: 'closed', zzz: true, smile: true };
    return { mode: 'sit' };
  }
  function bedding(ctx) { pillow(ctx, 190, BED.top - 10, 0.1); }
  function zaki(ctx, t) {
    const st = zakiState(t);
    const p = { x: 300, y: BED.top + 20, s: ZS, pose: 'sit', style: CAST.zaki, seed: 200, eyes: st.eyes || 'normal', mouth: 'flat', brows: 'neutral', look: 0.5 };
    if (st.mode === 'lie') {
      p.x = LIE.x; p.y = LIE.y; p.rot = -Math.PI / 2; p.mouth = st.smile ? 'smile' : (st.eyes === 'wide' ? 'o' : 'flat'); p.brows = st.eyes === 'wide' ? 'up' : 'neutral'; p.look = 0;
      const head = [LIE.x - 254 * ZS, LIE.y];
      pillow(ctx, head[0] - 20, LIE.y + 40);
      Ch.person(ctx, p);
      blanket(ctx, LIE.x - 180 * ZS, BED.x1 + 10, LIE.y - 60);
      if (st.pillow) { const a = ease.outCubic(clamp((t - ev.c1 - BEAT * 0.5) / 0.2)); pillow(ctx, head[0] + 10, lerp(LIE.y + 40, LIE.y - 60, a), -0.25); }
      if (st.zzz) zzz(ctx, head[0] + 40, head[1] - 90, t);
      return { head, mode: 'lie' };
    }
    if (st.mode === 'sit') { // sitting up in bed, legs under the blanket
      p.x = 300; p.y = BED.top + 30;
      if (t < ev.alarm) {
        const a = t - ev.c2;
        if (a < BEAT * 1.5) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.9; }
        else if (!st.muffs) { p.eyes = 'normal'; p.mouth = 'wavy'; p.brows = 'worried'; }
        else { p.eyes = 'happy'; p.mouth = 'grin'; p.brows = 'neutral'; p.gesture = 'thumbsUp'; }
        if (t >= ev.c3 - BEAT * 1.5) { p.eyes = 'normal'; p.mouth = 'flat'; p.brows = 'worried'; p.look = -0.9; p.gesture = null; }
      } else if (t < ev.look) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = -0.9; p.sy = 1 + 0.08 * Math.exp(-(t - ev.alarm) * 8); }
      else if (t < ev.mak) { p.eyes = 'normal'; p.mouth = 'wavy'; p.brows = 'worried'; p.look = -0.9; p.gesture = 'facepalm'; }
      else if (t < ev.smug) { p.eyes = 'wide'; p.mouth = 'o'; p.brows = 'up'; p.look = 0.9; p.sweat = true; }
      else { p.eyes = 'closed'; p.mouth = 'wavy'; p.brows = 'worried'; p.gesture = 'facepalm'; p.look = 0.6; }
      bedding(ctx);
      Ch.person(ctx, p);
      blanket(ctx, 250, BED.x1 + 10, BED.top - 20);
      const head = [p.x, p.y - 254 * ZS];
      if (st.muffs) earmuffs(ctx, head[0], head[1], ZS);
      return { head, mode: 'sit' };
    }
    if (st.mode === 'fly') { // blasted out of bed, landing on the floor a beat later
      const u = clamp((t - ev.c3) / BEAT);
      p.pose = 'stand'; p.x = lerp(300, 640, u); p.y = lerp(BED.top + 30, GROUND, u) - 260 * 4 * u * (1 - u); p.rot = 0.5 * Math.sin(u * Math.PI); p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.gesture = 'cheer';
      bedding(ctx); blanket(ctx, 250, BED.x1 + 10, BED.top - 20);
      Ch.person(ctx, p);
      earmuffs(ctx, lerp(300, 420, u), lerp(BED.top + 30 - 254 * ZS, BED.top - 20, u) - 340 * 4 * u * (1 - u), ZS); // the earmuffs fly off
      return { head: [p.x, p.y - 404 * ZS], mode: 'fly' };
    }
    if (st.mode === 'floor') {
      bedding(ctx); blanket(ctx, 250, BED.x1 + 10, BED.top - 20);
      earmuffs(ctx, 420, BED.top - 20, ZS);
      p.pose = 'floor'; p.x = 640; p.y = GROUND; p.eyes = 'wide'; p.mouth = 'open'; p.brows = 'up'; p.look = -0.9; p.sy = 1 - 0.1 * Math.exp(-(t - ev.c3 - BEAT) * 9);
      Ch.person(ctx, p);
      return { head: [640, GROUND - 254 * ZS], mode: 'floor' };
    }
    // shoo: standing by the window waving the rooster out, then shutting it
    bedding(ctx); blanket(ctx, 250, BED.x1 + 10, BED.top - 20); earmuffs(ctx, 420, BED.top - 20, ZS);
    p.pose = 'stand'; p.x = 560; p.y = GROUND; p.eyes = 'normal'; p.mouth = 'open'; p.brows = 'neutral'; p.look = 0.8;
    if (t < ev.shut) { p.handR = hx(560, GROUND, 720 + 30 * Math.sin(t * 20), 980, ZS); p.handL = hx(560, GROUND, 440, 1060 + 20 * Math.sin(t * 20 + 1), ZS); }
    else { p.handR = hx(560, GROUND, 700, 960, ZS); p.eyes = 'happy'; p.mouth = 'grin'; }
    Ch.person(ctx, p);
    return { head: [560, GROUND - 404 * ZS], mode: 'shoo' };
  }

  // ---------- Mak ----------
  function mak(ctx, t) {
    if (t < ev.mak) return;
    const x = 935, s = 0.88, k = ease.outBack(clamp((t - ev.mak) / 0.2), 2);
    const p = { x: lerp(1160, x, k), y: GROUND, s, pose: 'stand', style: CAST.mak, seed: 400, eyes: 'normal', mouth: 'open', brows: 'neutral', look: -0.9, handL: [-80, -230] };
    if (t >= ev.smug) { p.mouth = 'smile'; }
    Ch.person(ctx, p);
    // a broom held at her side, bristles up
    const hxp = p.x - 80 * s, hyp = GROUND - 230 * s;
    G.line(ctx, [[hxp + 10, hyp + 120], [hxp - 10, hyp - 180]], { color: '#B5793F', lw: 9, seed: 410 });
    for (let i = -3; i <= 3; i++) G.line(ctx, [[hxp - 10, hyp - 180], [hxp - 10 + i * 16, hyp - 290]], { color: '#C9A24A', lw: 4, seed: 411 + i });
    G.ellipse(ctx, hxp, hyp, 15, 14, { fill: CAST.mak.skin, lw: 4, seed: 420 });
  }

  // ---------- words ----------
  function stampAt(ctx, text, size, color, t, t0, y) {
    ctx.save(); ctx.translate(W / 2 - 30, y); ctx.rotate(-0.06); const k = 1 + 0.3 * Math.exp(-(t - t0) * 9); ctx.scale(k, k);
    G.text(ctx, text, 0, 0, { size, align: 'center', fam: 'Bungee', weight: 400, color, stroke: '#2A2320', strokeW: 14 });
    ctx.restore();
  }
  function words(ctx, t, zk) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 48, w = G.measure(ctx, b.text, size) + 70;
      const st = zakiState(b.t0 + 0.1);
      let bx, by, tx, ty;
      if (b.who === 'mak') { bx = 640; by = 760; tx = 920; ty = GROUND - 404 * 0.88 - 70; }
      else if (b.who === 'ayam') { bx = 560; by = 640; tx = 690; ty = WIN[3] - 40; }
      else if (st.mode === 'lie') { bx = 330; by = 920; tx = LIE.x - 254 * ZS + 30; ty = LIE.y - 70; }
      else if (st.mode === 'shoo') { bx = 460; by = 800; tx = 560; ty = GROUND - 404 * ZS - 70; }
      else if (st.mode === 'floor' || st.mode === 'fly') { bx = 560; by = 900; tx = 640; ty = GROUND - 254 * ZS - 80; }
      else { bx = 420; by = 830; tx = 320; ty = BED.top + 30 - 254 * ZS - 80; }
      [bx, by] = toScreen(bx, by); [tx, ty] = toScreen(tx, ty);
      bx = clamp(bx, SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, by, tx, ty, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) { const a = t - s.t; if (a < 0 || a > 1.15) continue; stampAt(ctx, s.text, s.size, s.color, t, s.t, SAFE.y + 160); }
    if (frozen(t)) {
      stampAt(ctx, '*SCRATCH*', 110, '#FFFFFF', t, ev.freeze, SAFE.y + 160);
      G.caption(ctx, { t: ev.freeze + 0.1, end: ev.alarm - 0.15, text: 'Peace at last...?', size: 50, rot: -0.02, x: SAFE.x + 20, y: 1420 }, t);
    }
    S.captions.forEach((c, i) => G.caption(ctx, { ...c, size: 50, rot: i % 2 ? 0.015 : -0.015, x: SAFE.x + 20, y: 1420 }, t));
    if (t < T(1, 1)) {
      const a = 1 - clamp((t - T(1)) / BEAT);
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'AYAM', W / 2 - 30, SAFE.y + 122, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'JIRAN!', W / 2 - 30, SAFE.y + 252, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#F2C14E', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1E2A3A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 150); ctx.scale(k, k);
    G.text(ctx, 'AYAM  1', 0, 0, { size: 120, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2C14E' });
    G.text(ctx, 'ZAKI  0', 0, 150, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    ctx.restore();
    const cx = W / 2 + 10, cy = SAFE.y + 800, bob = 8 * Math.sin(t * 5);
    const cr = Math.sin(t * 2.4) > 0.6 ? 1 : 0;
    rooster(ctx, cx, cy + bob, 1.5, t, { smug: !cr, crow: cr });
    for (let i = 0; i < 6; i++) G.star(ctx, cx + Math.cos(i * 1.05 + t * 2) * 300, cy - 180 + Math.sin(i * 1.05 + t * 2) * 180, 18, { fill: '#F9D560' });
    const y = SAFE.y + 930;
    G.line(ctx, [[SAFE.x + 60, y - 4], [W - SAFE.x - 60, y - 4]], { color: '#F2C14E', lw: 6, seed: 350 });
    G.text(ctx, 'Tag kawan yang', W / 2, SAFE.y + 1050, { size: 60, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'susah bangun pagi!', W / 2, SAFE.y + 1130, { size: 72, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F2C14E' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.06 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      let sh = 0;
      for (const [e, a] of [[ev.c2, 8], [ev.c3, 16], [ev.alarm, 8], [ev.mak, 12], [ev.shut, 6]]) if (t >= e && t < e + 0.5) sh += a * Math.exp(-(t - e) * 8) * Math.sin(t * 60);
      ctx.save(); ctx.translate(W / 2 + sh, GROUND); ctx.scale(z * Z, z * Z); ctx.translate(-W / 2, -GROUND);
      room(ctx, t);
      headboard(ctx);
      alarmClock(ctx, t);
      bed(ctx);
      const zk = zaki(ctx, t);
      roosterInside(ctx, t);
      mak(ctx, t);
      if (t >= ev.c1 && t < ev.c1 + 1.1) soundLines(ctx, 735, 885, -1, crowK(t, crowing(t)), 720);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.c1, ev.c2, ev.c3, ev.freeze, ev.alarm, ev.mak, ev.smug]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t, zk);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

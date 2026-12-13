// THE FILM: Perang Aircond. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1500;
  const SC = 1.2;

  const CAST = {
    zul: { outfit: 'tee', shirt: '#E6A23C', bottoms: 'shorts', shorts: '#3F5A8A', skin: '#B97A55', hairStyle: 'short', hair: '#1E1A18', build: 'regular', shoes: '#B97A55' },
    mira: { outfit: 'tee', sleeves: 'long', shirt: '#7FB0C8', bottoms: 'pants', pants: '#5B4A6A', skin: '#C98A62', hairStyle: 'hijab', hijab: '#F2B6C6', build: 'slim', shoes: '#C98A62' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.bill;
  const fanOn = (t) => t >= ev.fan;
  const ZX = 300, MX = 780, SEAT = GROUND - 210 * SC;
  const HEADZ = [ZX, SEAT - 254 * SC], HEADM = [MX, SEAT - 254 * SC];
  const HW = (x0, h) => [x0 + h[0] * SC, SEAT + h[1] * SC]; // hand target -> world
  const rounds = [ev.round1, ev.round2, ev.round3];
  const AC = { x: 280, y: 450, w: 520, h: 140 };
  const VENT = [AC.x + AC.w / 2, AC.y + AC.h];

  const tempAt = (t) => { let v = 24; for (const [t0, k] of S.temps) if (t >= t0) v = k; return v; };
  // who holds the remote: 'zul' | 'mira' | ['fly', from, to, u]
  function holder(t) {
    for (const [g, from, to] of [[ev.grab1, 'zul', 'mira'], [ev.grab2, 'mira', 'zul']]) if (t >= g && t < g + 0.3) return ['fly', from, to, (t - g) / 0.3];
    if (t >= ev.grab1 && t < ev.grab2) return 'mira';
    return 'zul';
  }
  // is the holder aiming at the aircond right now
  const aiming = (t) => rounds.some((e) => t >= e - BEAT * 1.4 && t < e + BEAT * 1.5) || (t >= ev.bill - BEAT * 0.2 && t < ev.bill + BEAT * 1.5);
  const AIM = { zul: [115, -330], mira: [-115, -330] }, REST = { zul: [95, -110], mira: [-95, -110] };
  const handFor = (who, t) => (aiming(t) ? AIM[who] : REST[who]);
  const X0 = { zul: ZX, mira: MX };

  function scene(ctx, t) {
    const hot = t >= ev.round2 && t < ev.round3 ? 1 : fanOn(t) ? 0.6 : 0;
    ctx.fillStyle = hot > 0.5 ? '#E9C9A0' : '#D7E3E8'; ctx.fillRect(-200, -200, W + 400, H + 400);
    if (t >= ev.round3 && t < ev.bill) { ctx.fillStyle = 'rgba(160,200,240,0.35)'; ctx.fillRect(0, 0, W, H); }
    G.hatch(ctx, [0, 0, W, GROUND], { color: 'rgba(0,0,0,0.035)', gap: 18 });
    // wall calendar: hujung bulan
    G.rrect(ctx, 860, 440, 110, 120, 6, { fill: '#FFFFFF', lw: 4, seed: 60 });
    G.rrect(ctx, 860, 440, 110, 30, 6, { fill: '#D94A3A', lw: 4, seed: 61 });
    G.text(ctx, '30', 915, 528, { size: 56, align: 'center', fam: 'Bungee', weight: 400, color: '#2A2320' });
    // aircond
    G.rrect(ctx, AC.x, AC.y, AC.w, AC.h, 18, { fill: '#F6F6F2', lw: 6, seed: 70 });
    G.line(ctx, [[AC.x + 30, AC.y + AC.h - 30], [AC.x + AC.w - 30, AC.y + AC.h - 30]], { color: 'rgba(42,35,32,0.45)', lw: 4, seed: 71 });
    const v = tempAt(t);
    G.rrect(ctx, AC.x + AC.w - 190, AC.y + 22, 160, 76, 10, { fill: v === null ? '#3A3A3A' : '#1E2A33', lw: 4, seed: 72 });
    if (v !== null) {
      const col = v <= 18 ? '#8FD8FF' : v >= 28 ? '#FF9A6A' : '#9CF0B0';
      G.text(ctx, `${v}°`, AC.x + AC.w - 110, AC.y + 84, { size: 58, align: 'center', fam: 'Bungee', weight: 400, color: col });
      G.ellipse(ctx, AC.x + 40, AC.y + 40, 8, 8, { fill: '#9CF0B0', lw: 0, seed: 73 });
    }
    // floor + carpet
    G.rrect(ctx, -20, GROUND - 30, W + 40, H, 0, { fill: '#B08A68', lw: 4, seed: 80, hatch: { color: 'rgba(0,0,0,0.08)', gap: 14 } });
    G.ellipse(ctx, W / 2, GROUND + 40, 470, 60, { fill: '#C86A5A', lw: 4, seed: 81 });
    // sofa
    G.rrect(ctx, 90, SEAT - 230, 900, 260, 40, { fill: '#6C8C5A', lw: 6, seed: 90 });
    G.rrect(ctx, 60, SEAT - 40, 960, 120, 30, { fill: '#7EA068', lw: 6, seed: 91 });
    G.rrect(ctx, 40, SEAT - 120, 90, 220, 30, { fill: '#6C8C5A', lw: 6, seed: 92 });
    G.rrect(ctx, 950, SEAT - 120, 90, 220, 30, { fill: '#6C8C5A', lw: 6, seed: 93 });
    for (const x of [110, 970]) G.line(ctx, [[x, SEAT + 80], [x, GROUND - 30]], { color: '#5A3E2A', lw: 14, seed: 94 + x });
  }

  // cold/hot blast from the vent to the target's head
  function blast(ctx, t) {
    for (const [e, tgt, col] of [[ev.round1, HEADM, '#8FD8FF'], [ev.round2, HEADZ, '#FF9A6A'], [ev.round3, HEADM, '#CFEFFF']]) {
      const a = t - e; if (a < 0 || a > 1.3) continue;
      ctx.save(); ctx.globalAlpha = 1 - clamp((a - 0.8) / 0.5);
      for (let i = 0; i < 5; i++) {
        const off = (i - 2) * 40, k = clamp(a / 0.25);
        const p0 = [VENT[0] + off, VENT[1] + 10], p1 = [lerp(p0[0], tgt[0] + off * 0.6, k), lerp(p0[1], tgt[1] - 60, k)];
        const mid = [(p0[0] + p1[0]) / 2 + Math.sin(a * 20 + i) * 20, (p0[1] + p1[1]) / 2];
        G.line(ctx, [p0, mid, p1], { color: col, lw: 10, seed: 400 + i });
      }
      ctx.restore();
    }
    if (t >= ev.round3 && t < ev.bill) for (let i = 0; i < 26; i++) { // snow
      const x = (G.rnd(i, 1) * W + Math.sin(t * 2 + i) * 30), y = ((G.rnd(i, 2) * 1300 + (t - ev.round3) * 160 * (0.6 + G.rnd(i, 3))) % 1100) + 400;
      G.ellipse(ctx, x, y, 8, 8, { fill: '#FFFFFF', lw: 2, seed: 420 + i });
    }
  }

  function remote(ctx, x, y, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    G.rrect(ctx, -16, -60, 32, 80, 8, { fill: '#F4F1EA', lw: 4, seed: 500 });
    G.rrect(ctx, -10, -52, 20, 14, 3, { fill: '#1E2A33', lw: 2, seed: 501 });
    G.ellipse(ctx, 0, -20, 6, 6, { fill: '#D94A3A', lw: 2, seed: 502 });
    ctx.restore();
  }

  function kipas(ctx, x, t) {
    const k = ease.outBack(clamp((t - ev.fan) / 0.25), 1.6);
    ctx.save(); ctx.translate(x, GROUND); ctx.scale(k, k);
    G.ellipse(ctx, 0, -10, 90, 22, { fill: '#5A5A66', lw: 4, seed: 520 });
    G.line(ctx, [[0, -20], [0, -500]], { color: '#5A5A66', lw: 14, seed: 521 });
    G.ellipse(ctx, 0, -560, 105, 105, { fill: 'rgba(240,240,250,0.5)', lw: 6, seed: 522 });
    for (let i = 0; i < 3; i++) { const a = t * 14 + (i * Math.PI * 2) / 3; ctx.save(); ctx.translate(0, -560); ctx.rotate(a); G.ellipse(ctx, 0, -50, 24, 46, { fill: '#7FB0C8', lw: 3, seed: 523 + i }); ctx.restore(); }
    G.ellipse(ctx, 0, -560, 16, 16, { fill: '#5A5A66', lw: 3, seed: 527 });
    for (let i = -2; i <= 2; i++) G.line(ctx, [[i * 40, -660 + Math.abs(i) * 12], [i * 40, -460 - Math.abs(i) * 12]], { color: 'rgba(42,35,32,0.35)', lw: 3, seed: 528 + i });
    ctx.restore();
  }

  function bill(ctx, x, y, s, rot) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    G.rrect(ctx, -150, -190, 300, 380, 8, { fill: '#FFFFFF', lw: 5, seed: 540 });
    G.text(ctx, 'BIL ELEKTRIK', 0, -130, { size: 38, align: 'center', fam: 'Bungee', weight: 400, color: '#2A2320' });
    for (let i = 0; i < 4; i++) G.line(ctx, [[-110, -70 + i * 36], [110 - (i % 2) * 40, -70 + i * 36]], { color: 'rgba(42,35,32,0.35)', lw: 4, seed: 541 + i });
    G.text(ctx, 'JUMLAH:', 0, 110, { size: 34, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#2A2320' });
    G.text(ctx, 'RM 888', 0, 165, { size: 54, align: 'center', fam: 'Bungee', weight: 400, color: '#D94A3A' });
    ctx.restore();
  }

  function cast(ctx, t) {
    const h = holder(t);
    const z = { x: ZX, y: SEAT, s: SC, pose: 'sit', style: CAST.zul, seed: 300, eyes: 'normal', mouth: 'wavy', brows: 'worried', look: 0.5, sweat: true };
    const mi = { x: MX, y: SEAT, s: SC, pose: 'sit', style: CAST.mira, seed: 340, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: -0.5 };
    if (t >= ev.round1 && t < ev.round2) { z.eyes = 'happy'; z.mouth = 'grin'; z.sweat = false; mi.eyes = 'wide'; mi.mouth = 'wavy'; mi.brows = 'worried'; mi.scarf = true; mi.x += Math.sin(t * 70) * 5; }
    if (t >= ev.round2 && t < ev.round3) { z.eyes = 'wide'; z.mouth = 'open'; z.brows = 'worried'; z.sweat = true; mi.eyes = 'happy'; mi.mouth = 'grin'; mi.brows = 'neutral'; }
    if (t >= ev.round3 && t < ev.freeze) { z.eyes = 'sleep'; z.mouth = 'smile'; z.brows = 'neutral'; z.sweat = false; mi.eyes = 'wide'; mi.mouth = 'o'; mi.brows = 'up'; mi.scarf = true; }
    if (frozen(t)) { for (const o of [z, mi]) { o.eyes = 'wide'; o.mouth = 'o'; o.brows = 'up'; o.look = 0; o.lookY = -0.6; o.sweat = true; } mi.scarf = true; }
    if (t >= ev.bill && t < ev.fan) { for (const o of [z, mi]) { o.eyes = 'wide'; o.mouth = 'open'; o.brows = 'worried'; o.sweat = true; } }
    if (fanOn(t)) { for (const o of [z, mi]) { o.eyes = 'normal'; o.mouth = 'wavy'; o.brows = 'worried'; o.sweat = true; } z.look = 0.8; mi.look = -0.8; }

    let rp = null;
    if (Array.isArray(h)) {
      const [, from, to, u] = h;
      const a = HW(X0[from], REST[from]), b = HW(X0[to], REST[to]);
      rp = { p: [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - Math.sin(Math.PI * u) * 220], a: u * 6 };
      if (to === 'mira') mi.handL = REST.mira; else z.handR = REST.zul;
    } else if (!fanOn(t)) {
      const hand = handFor(h, t);
      if (h === 'zul') z.handR = hand; else mi.handL = hand;
      rp = { p: HW(X0[h], hand), a: aiming(t) ? (h === 'zul' ? 0.35 : -0.35) : (h === 'zul' ? 1.2 : -1.2) };
    }
    if (fanOn(t)) { z.handR = [80, -120]; mi.handL = [-80, -120]; }
    // after the hot blast Zul's face goes red and he sits in a puddle
    if (t >= ev.round2 && t < ev.round3) G.ellipse(ctx, ZX, GROUND - 20, 160 * ease.outCubic(clamp((t - ev.round2) / 1)), 24, { fill: 'rgba(120,180,230,0.6)', lw: 3, seed: 360 });
    Ch.person(ctx, z);
    if (t >= ev.round2 && t < ev.round3) { ctx.save(); ctx.globalAlpha = 0.25; G.ellipse(ctx, HEADZ[0], HEADZ[1], 80 * SC, 76 * SC, { fill: '#E2483A', lw: 0, seed: 361 }); ctx.restore();
      for (let i = 0; i < 4; i++) { const a = ((t - ev.round2) * 1.6 + i * 0.25) % 1; G.ellipse(ctx, HEADZ[0] + (i - 1.5) * 50, HEADZ[1] - 120 - a * 80, 6, 18, { fill: 'rgba(255,255,255,0.7)', lw: 0, seed: 362 + i }); } } // steam
    Ch.person(ctx, mi);
    if (t >= ev.round1 && t < ev.round2) for (let i = 0; i < 3; i++) G.poly(ctx, [[MX - 60 + i * 50, HEADM[1] - 95], [MX - 45 + i * 50, HEADM[1] - 95], [MX - 52 + i * 50, HEADM[1] - 60]], { fill: '#CFEFFF', lw: 2, seed: 370 + i }); // icicles on the hijab
    // the ice block
    if (t >= ev.round3 && t < ev.bill) {
      const k = ease.outBack(clamp((t - ev.round3) / 0.2), 1.4);
      ctx.save(); ctx.translate(MX, SEAT - 120); ctx.scale(k, k);
      G.rrect(ctx, -190, -330, 380, 470, 30, { fill: 'rgba(170,220,250,0.45)', lw: 6, color: '#E8F7FF', seed: 380 });
      G.line(ctx, [[-150, -290], [-90, -230]], { color: 'rgba(255,255,255,0.8)', lw: 10, seed: 381 });
      G.line(ctx, [[120, 60], [150, 20]], { color: 'rgba(255,255,255,0.8)', lw: 8, seed: 382 });
      ctx.restore();
    }
    if (rp) remote(ctx, rp.p[0], rp.p[1], rp.a);
    if (fanOn(t)) kipas(ctx, W / 2, t);
    // the bill drops in at the freeze, then zooms up at RM 888
    if (t >= ev.freeze && t < ev.fan) {
      const u = ease.outBack(clamp((t - ev.freeze) / 0.2), 1.3);
      const big = t >= ev.bill ? 1 + 0.25 * ease.outBack(clamp((t - ev.bill) / 0.2), 2) : 1;
      bill(ctx, W / 2, lerp(-300, 720, u), 0.85 * big, -0.08 + (1 - u) * 0.5);
    }
  }

  function words(ctx, t) {
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50, w = G.measure(ctx, b.text, size) + 70;
      const zb = b.who === 'zul', head = zb ? HEADZ : HEADM;
      const bx = clamp(head[0] + (zb ? 110 : -110), SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      G.bubble(ctx, b.text, bx, 700, head[0], head[1] - 115, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > 1.1) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); ctx.rotate(-0.07); const k = 1 + 0.3 * Math.exp(-a * 9); ctx.scale(k, k);
      const col = s.text === 'PANASSS!' ? '#FF9A6A' : s.text === 'RM 888?!' ? '#F2D08A' : s.text === 'KIPAS JE!' ? '#9CCBB8' : '#8FD8FF';
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    if (frozen(t)) {
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); const k = 1 + 0.25 * Math.exp(-(t - ev.freeze) * 9); ctx.scale(k, k);
      G.text(ctx, '*GULP*', 0, 0, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
      G.caption(ctx, { t: ev.freeze, end: ev.bill, text: 'Hujung bulan...', size: 56, rot: -0.03, x: SAFE.x + 20, y: SAFE.y + 420 }, t);
    }
    if (t < T(1, 2)) {
      const a = 1 - clamp((t - T(1)) / (BEAT * 2));
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'PERANG', W / 2, SAFE.y + 150, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: '#F2A65A', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'AIRCOND', W / 2, SAFE.y + 300, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#8FD8FF', stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 260); ctx.scale(k, k);
    G.text(ctx, 'BIL ELEKTRIK  1', 0, 0, { size: 92, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'ZUL & MIRA  0', 0, 160, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    ctx.restore();
    bill(ctx, W / 2, SAFE.y + 720 + Math.sin(t * 3) * 12, 0.9, Math.sin(t * 2) * 0.08);
    G.text(ctx, 'Tag kawan yang suka', W / 2, SAFE.y + 1010, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'set aircond 16°C!', W / 2, SAFE.y + 1080, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.08 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      ctx.save(); ctx.translate(W / 2, 800); ctx.scale(z, z); ctx.translate(-W / 2, -800);
      scene(ctx, t);
      cast(ctx, t);
      blast(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.bill, ev.fan]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

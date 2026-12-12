// THE FILM: Nyamuk Malam. Every frame is a pure function of t.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { clamp, lerp, ease } = U;
  const { ev, BEAT, T } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const GROUND = 1500;
  const SC = 1.3;

  const CAST = {
    zul: { outfit: 'tee', shirt: '#E6A23C', bottoms: 'pants', pants: '#3F5A8A', skin: '#B97A55', hairStyle: 'short', hair: '#1E1A18', build: 'regular', shoes: '#B97A55' },
  };
  globalThis.CAST = CAST;
  const frozen = (t) => t >= ev.freeze && t < ev.sedap;
  const netOn = (t) => t >= ev.sedap; // under the kelambu
  const ZX = 360, SEAT = GROUND - 210 * SC;
  const HEAD = [ZX, SEAT - 254 * SC];
  const HW = (h) => [ZX + h[0] * SC, SEAT + h[1] * SC]; // hand target -> world
  const rounds = [ev.round1, ev.round2, ev.round3];
  const roundNow = (t) => (t >= ev.round3 ? 3 : t >= ev.round2 ? 2 : t >= ev.round1 ? 1 : 0);
  const LAMP = { x: 900, y: GROUND - 250 };

  function scene(ctx, t) {
    ctx.fillStyle = '#6C7BAE'; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.hatch(ctx, [0, 0, W, GROUND], { color: 'rgba(255,255,255,0.04)', gap: 18 });
    // window with the moon
    G.rrect(ctx, 600, 600, 330, 280, 8, { fill: '#1B2A4A', lw: 6, seed: 10 });
    G.ellipse(ctx, 840, 680, 46, 46, { fill: '#F6F0D2', lw: 3, seed: 11 });
    for (let i = 0; i < 6; i++) G.ellipse(ctx, 630 + G.rnd(i, 1) * 180, 630 + G.rnd(i, 2) * 220, 3, 3, { fill: '#F6F0D2', lw: 0, seed: 12 + i });
    G.line(ctx, [[765, 600], [765, 880]], { color: '#E9DCC4', lw: 8, seed: 20 });
    G.line(ctx, [[600, 740], [930, 740]], { color: '#E9DCC4', lw: 8, seed: 21 });
    G.rrect(ctx, 590, 590, 350, 300, 8, { lw: 6, seed: 22 });
    // wall clock: 11:00, then 3:00 from the freeze on
    const cx = 930, cy = 1010;
    G.ellipse(ctx, cx, cy, 58, 58, { fill: '#F6F2E8', lw: 5, seed: 30 });
    const hr = t >= ev.freeze ? 3 : 11;
    const ah = (hr / 12) * Math.PI * 2 - Math.PI / 2, am = -Math.PI / 2;
    G.line(ctx, [[cx, cy], [cx + Math.cos(ah) * 30, cy + Math.sin(ah) * 30]], { color: '#2A2320', lw: 6, seed: 31 });
    G.line(ctx, [[cx, cy], [cx + Math.cos(am) * 44, cy + Math.sin(am) * 44]], { color: '#2A2320', lw: 4, seed: 32 });
    // floor
    G.rrect(ctx, -20, GROUND - 30, W + 40, H, 0, { fill: '#5B4A6A', lw: 4, seed: 80, hatch: { color: 'rgba(0,0,0,0.10)', gap: 14 } });
    // bed: headboard, mattress, blanket
    G.rrect(ctx, 30, SEAT - 260, 70, 300 + (GROUND - SEAT), 14, { fill: '#8A5A3C', lw: 5, seed: 40 });
    G.rrect(ctx, 60, SEAT - 10, 720, GROUND - SEAT - 20, 18, { fill: '#F4F1EA', lw: 5, seed: 41 });
    G.rrect(ctx, 60, SEAT + 60, 720, GROUND - SEAT - 90, 14, { fill: '#7FB0C8', lw: 4, seed: 42, hatch: { color: 'rgba(255,255,255,0.18)', gap: 16 } });
    // side table + lamp (falls over in round 2)
    G.rrect(ctx, LAMP.x - 90, LAMP.y, 180, GROUND - 30 - LAMP.y, 8, { fill: '#B5835A', lw: 4, seed: 50 });
    const fall = t >= ev.round2 ? ease.outBack(clamp((t - ev.round2) / 0.25), 1.5) : 0;
    ctx.save(); ctx.translate(LAMP.x + 40, LAMP.y); ctx.rotate(fall * 1.45);
    G.rrect(ctx, -60, -18, 50, 18, 6, { fill: '#5A4A42', lw: 3, seed: 51 });
    G.line(ctx, [[-35, -18], [-35, -110]], { color: '#5A4A42', lw: 8, seed: 52 });
    G.poly(ctx, [[-85, -110], [15, -110], [-5, -180], [-65, -180]], { fill: '#F2D08A', lw: 4, seed: 53 });
    ctx.restore();
    if (fall < 0.5) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFE9A8'; ctx.beginPath(); ctx.ellipse(LAMP.x + 5, LAMP.y - 150, 170, 140, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
  }

  // the mosquito: where it is at t
  function mozPos(t) {
    if (frozen(t)) return [HEAD[0] + 8, HEAD[1] + 4]; // on his nose
    if (t >= ev.eat) return [HEAD[0] + 120 + Math.sin(t * 5) * 14, HEAD[1] - 40 + Math.sin(t * 7) * 10]; // inside the net
    let x = 640 + 170 * Math.sin(t * 2.3) + 40 * Math.sin(t * 7.1), y = 760 + 90 * Math.sin(t * 3.1) + 20 * Math.sin(t * 9);
    // just before each strike it hovers at his face, then zips away
    for (const e of rounds) {
      const a = t - (e - BEAT);
      if (a >= 0 && a < BEAT * 2.2) {
        const near = [HEAD[0] + 140, HEAD[1] - 70];
        const k = a < BEAT ? ease.outCubic(a / BEAT) : 1 - ease.outCubic(clamp((a - BEAT) / (BEAT * 1.2)));
        const away = a >= BEAT ? (a - BEAT) * 300 : 0;
        x = lerp(x, near[0] + away, k); y = lerp(y, near[1] - away * 0.8, k);
      }
    }
    return [x, y];
  }
  function mosquito(ctx, x, y, s, t, wave = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const f = frozen(t) ? 0 : Math.sin(t * 90);
    for (const d of [-1, 1]) { ctx.save(); ctx.rotate(d * (0.5 + f * 0.35)); G.ellipse(ctx, d * 14, -16, 10, 22, { fill: 'rgba(255,255,255,0.75)', lw: 2, seed: 5 + d }); ctx.restore(); }
    for (const d of [-1, 0, 1]) G.line(ctx, [[d * 6, 4], [d * 20, 18], [d * 26, 34]], { color: '#2A2320', lw: 2, seed: 9 + d });
    G.ellipse(ctx, 0, 6, 9, 18, { fill: '#3A3438', lw: 3, seed: 1 });
    G.ellipse(ctx, 0, -14, 9, 9, { fill: '#3A3438', lw: 3, seed: 2 });
    G.ellipse(ctx, -3, -16, 3.5, 3.5, { fill: '#FFFFFF', lw: 0, seed: 3 });
    G.line(ctx, [[0, -20], [-18, -36]], { color: '#2A2320', lw: 2.5, seed: 4 });
    if (wave) G.line(ctx, [[6, -6], [22, -24 + Math.sin(t * 14) * 6]], { color: '#2A2320', lw: 3, seed: 12 });
    ctx.restore();
  }

  function racket(ctx, x, y, ang, seed) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    G.rrect(ctx, -10, -10, 20, 80, 6, { fill: '#D94A3A', lw: 3, seed });
    G.ellipse(ctx, 0, -80, 52, 70, { fill: 'rgba(240,240,250,0.35)', lw: 6, seed: seed + 1 });
    for (let i = -2; i <= 2; i++) { G.line(ctx, [[i * 18, -140], [i * 18, -20]], { color: 'rgba(42,35,32,0.35)', lw: 2, seed: seed + 3 + i }); G.line(ctx, [[-48, -80 + i * 22], [48, -80 + i * 22]], { color: 'rgba(42,35,32,0.35)', lw: 2, seed: seed + 9 + i }); }
    ctx.restore();
  }

  function zul(ctx, t) {
    const r = roundNow(t);
    const o = { x: ZX, y: SEAT, s: SC, pose: 'sit', style: CAST.zul, seed: 300, eyes: 'normal', mouth: 'smile', brows: 'neutral', look: 0.6 };
    if (t < ev.order) { o.eyes = 'sleep'; o.mouth = 'o'; }
    if (t >= ev.order && t < ev.round1) { o.mouth = 'open'; o.gesture = 'pointUp'; }
    let pillow = null, rk = null;
    if (r >= 1 && !frozen(t) && !netOn(t)) {
      const hit = rounds.some((e) => t >= e && t < e + 0.6);
      o.eyes = hit ? 'wide' : 'normal'; o.mouth = hit ? 'o' : 'wavy'; o.brows = r >= 2 ? 'determined' : 'worried'; o.sweat = r >= 2;
    }
    // round 1: wind-up and the slap on his own cheek
    if (t >= ev.round1 - BEAT && t < ev.round1 + BEAT * 1.5) o.handR = t < ev.round1 ? [170, -330] : [60, -250];
    // round 2: pillow overhead, then SMASH on the bed
    if (t >= ev.round2 - BEAT * 0.75 && t < ev.round2 + BEAT * 1.5) {
      const up = t < ev.round2;
      o.handR = up ? [60, -340] : [190, -110]; o.handL = up ? [-50, -340] : [80, -110];
      pillow = up ? HW([5, -345]) : HW([135, -95]);
    }
    // round 3 and the wait: the racket in his right hand
    const holding = t >= T(5, 2) && t < ev.freeze;
    if (holding) {
      const swing = t >= ev.round3 - BEAT * 0.5 && t < ev.round3 + BEAT;
      o.handR = swing && t < ev.round3 ? [150, -420] : swing ? [110, -270] : [170, -260];
      rk = { p: HW(o.handR), a: swing && t >= ev.round3 ? -0.9 : 0.25 };
      if (t >= ev.wait) { o.eyes = 'normal'; o.brows = 'determined'; o.mouth = 'flat'; o.look = 0.9; }
    }
    if (t >= ev.round3 && t < ev.round3 + 0.7) o.x += Math.sin(t * 60) * 6;
    if (frozen(t)) { o.eyes = 'wide'; o.mouth = 'o'; o.brows = 'up'; o.look = 0; o.sweat = true; }
    if (netOn(t)) { o.eyes = 'sleep'; o.mouth = 'smile'; o.brows = 'neutral'; o.blanket = true; o.look = 0; }
    if (t >= ev.eat) { o.eyes = 'wide'; o.mouth = 'o'; o.brows = 'up'; o.sweat = true; o.look = 0.7; }
    if (t >= ev.round3 && !netOn(t)) { // hair stands up after the zap
      for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.32; G.line(ctx, [[HEAD[0] + Math.cos(a) * 60 * SC, HEAD[1] - 20 + Math.sin(a) * 70 * SC], [HEAD[0] + Math.cos(a) * 110 * SC, HEAD[1] - 20 + Math.sin(a) * 120 * SC]], { color: '#1E1A18', lw: 14, seed: 330 + i }); }
    }
    Ch.person(ctx, o);
    if (t >= ev.round1 && t < ev.sedap) G.ellipse(ctx, HEAD[0] + 52 * SC, HEAD[1] + 22 * SC, 16, 12, { fill: 'rgba(230,70,70,0.75)', lw: 0, seed: 340 }); // red slap mark
    if (pillow) { ctx.save(); ctx.translate(pillow[0], pillow[1]); ctx.rotate(t < ev.round2 ? -0.1 : 0.15); G.rrect(ctx, -110, -45, 220, 90, 30, { fill: '#F6F2E8', lw: 5, seed: 350 }); ctx.restore(); }
    if (rk) racket(ctx, rk.p[0], rk.p[1], rk.a, 360);
    if (t >= ev.round3 && t < ev.round3 + 0.7) { // sparks all round HIM
      for (let i = 0; i < 9; i++) { const a = i * 0.7 + t * 30, rr = 150 + 30 * Math.sin(t * 40 + i); const x = HEAD[0] + Math.cos(a) * rr, y = HEAD[1] + 60 + Math.sin(a) * rr; G.line(ctx, [[x, y], [x + 18, y - 22], [x + 4, y - 30], [x + 26, y - 54]], { color: '#F9E27A', lw: 6, seed: 370 + i }); }
    }
    if (t >= ev.round2 && t < ev.round2 + 0.6) for (let i = 0; i < 6; i++) { const a = t - ev.round2; G.ellipse(ctx, ZX + 160 + (i - 2.5) * 50 + a * (i - 2.5) * 120, SEAT - 40 - a * 260 + a * a * 500, 10, 6, { fill: '#FFFFFF', lw: 2, seed: 380 + i }); } // feathers
  }

  function kelambu(ctx, t) {
    if (!netOn(t)) return;
    const k = ease.outCubic(clamp((t - ev.sedap) / 0.25));
    const top = [ZX + 40, 560], bl = [40, lerp(560, GROUND - 20, k)], br = [800, lerp(560, GROUND - 20, k)];
    ctx.save(); ctx.globalAlpha = 0.9;
    G.poly(ctx, [top, br, bl], { fill: 'rgba(255,255,255,0.20)', lw: 4, seed: 500, color: '#F6F2E8' });
    ctx.save(); ctx.beginPath(); ctx.moveTo(...top); ctx.lineTo(...br); ctx.lineTo(...bl); ctx.closePath(); ctx.clip();
    G.hatch(ctx, [0, 500, W, GROUND], { color: 'rgba(255,255,255,0.22)', gap: 16 });
    ctx.restore(); ctx.restore();
    G.line(ctx, [[top[0], 500], top], { color: '#F6F2E8', lw: 4, seed: 501 });
  }

  function words(ctx, t) {
    const mp = mozPos(t);
    for (const b of S.bubbles) {
      if (t < b.t0 || t > b.t1 + 0.2) continue;
      const size = 50;
      const w = G.measure(ctx, b.text, size) + 70;
      const zulB = b.who === 'zul';
      const bx = clamp(zulB ? ZX + 180 : mp[0], SAFE.x + w / 2 + 10, SAFE.x + SAFE.w - w / 2 - 10);
      const by = zulB ? SAFE.y + 470 : SAFE.y + 330;
      G.bubble(ctx, b.text, bx, by, zulB ? ZX + 40 : mp[0], zulB ? HEAD[1] - 110 : mp[1] - 30, t, b.t0, b.t1, { size });
    }
    for (const s of S.stamps) {
      const a = t - s.t; if (a < 0 || a > 1.1) continue;
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); ctx.rotate(-0.07); const k = 1 + 0.3 * Math.exp(-a * 9); ctx.scale(k, k);
      const col = s.text === 'ZZZAPP!' ? '#F9E27A' : s.text === 'KELAMBU!' ? '#9CCBB8' : s.text === 'DALAM?!' ? '#F2B6C6' : '#F2A65A';
      G.text(ctx, s.text, 0, 0, { size: s.size, align: 'center', fam: 'Bungee', weight: 400, color: col, stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
    }
    if (frozen(t)) {
      ctx.save(); ctx.translate(W / 2, SAFE.y + 170); const k = 1 + 0.25 * Math.exp(-(t - ev.freeze) * 9); ctx.scale(k, k);
      G.text(ctx, '*NNNGGG*', 0, 0, { size: 120, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF', stroke: '#2A2320', strokeW: 14 });
      ctx.restore();
      G.caption(ctx, { t: ev.freeze, end: ev.sedap, text: 'Pukul 3 pagi...', size: 58, rot: -0.03, x: SAFE.x + 30, y: SAFE.y + 300 }, t);
    }
    if (t < T(1, 2)) {
      const a = 1 - clamp((t - T(1)) / (BEAT * 2));
      ctx.save(); ctx.globalAlpha = a;
      G.text(ctx, 'NYAMUK', W / 2, SAFE.y + 150, { size: 150, align: 'center', fam: 'Bungee', weight: 400, color: '#F2A65A', stroke: '#2A2320', strokeW: 12 });
      G.text(ctx, 'MALAM', W / 2, SAFE.y + 300, { size: 130, align: 'center', fam: 'Bungee', weight: 400, color: '#9CCBB8', stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }

  function endCard(ctx, t) {
    const a = t - ev.end;
    ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, W, H);
    G.hatch(ctx, [0, 0, W, H], { color: 'rgba(255,255,255,0.04)', gap: 14 });
    const k = 1 + 0.2 * Math.exp(-a * 8);
    ctx.save(); ctx.translate(W / 2, SAFE.y + 300); ctx.scale(k, k);
    G.text(ctx, 'NYAMUK  1', 0, 0, { size: 110, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'ZUL  0', 0, 170, { size: 130, align: 'center', fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
    ctx.restore();
    mosquito(ctx, W / 2 + Math.sin(t * 3) * 40, SAFE.y + 760 + Math.sin(t * 5) * 15, 3.2, t, true);
    G.text(ctx, 'Tag kawan yang selalu', W / 2, SAFE.y + 1000, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
    G.text(ctx, 'kalah dengan nyamuk!', W / 2, SAFE.y + 1070, { size: 56, align: 'center', fam: 'Patrick Hand', weight: 400, color: '#F6F2E8' });
  }

  Studio.film({
    draw(ctx, t) {
      if (t >= ev.end) { endCard(ctx, t); return; }
      const z = frozen(t) ? 1 + 0.12 * ease.outCubic(clamp((t - ev.freeze) / 0.3)) : 1;
      ctx.save(); ctx.translate(HEAD[0], HEAD[1]); ctx.scale(z, z); ctx.translate(-HEAD[0], -HEAD[1]);
      scene(ctx, t);
      zul(ctx, t);
      const showMoz = !(t >= ev.sedap && t < ev.eat);
      const mp = mozPos(t);
      if (showMoz) mosquito(ctx, mp[0], mp[1], frozen(t) ? 1.5 : 1.7, t, t >= ev.eat);
      kelambu(ctx, t);
      ctx.restore();
      if (frozen(t)) { ctx.fillStyle = 'rgba(20,10,30,0.2)'; ctx.fillRect(0, 0, W, H); }
      let flash = 0;
      for (const e of [ev.round1, ev.round2, ev.round3, ev.freeze, ev.sedap, ev.eat]) if (t >= e) flash += 0.5 * Math.exp(-(t - e) * 14);
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,250,235,${Math.min(0.8, flash)})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.45, vignette: 0.3, grain: 0.05 },
  });
})();

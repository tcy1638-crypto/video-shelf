// POWER KIDS · EP 3 · MY SHADOW HAS A MIND. Every frame is a pure function of t; mouths follow out/voice.json.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Subs = globalThis.Subs, Shots = globalThis.Shots, S = globalThis.SCORE, Studio = globalThis.Studio, PK = globalThis.PK;
  const { clamp, lerp, ease } = U;
  const { T, ev } = S;
  const W = G.W, H = G.H, SAFE = G.SAFE;
  const CAST = globalThis.CAST;
  let VO = null, SUBS = [];
  const BIG = { fam: 'Bungee', weight: 400 };
  const mouthOf = (who, t) => { const mm = Subs.mouth(VO, t, who); return mm && mm.talking ? mm : null; };
  const medium = (t) => (t >= ev.volunteer && t < ev.cookie) || (t >= ev.eat && t < ev.friend) || (t >= ev.shy && t < ev.rule) || t < ev.class;
  const capY = (t) => (t >= ev.class && t < ev.volunteer) ? 1120 : medium(t) ? 1440 : 960;

  // ---------- the classroom (same room as Ep 2) ----------
  function fan(ctx, x, y, t) {
    G.line(ctx, [[x, 0], [x, y]], { color: '#2A2320', lw: 6, seed: 500 });
    for (let k = 0; k < 3; k++) {
      const a = t * 9 + (k * Math.PI * 2) / 3, sx = Math.cos(a), sy = Math.sin(a) * 0.22;
      G.poly(ctx, [[x, y], [x + sx * 230 - sy * 30, y + sy * 230 + 8], [x + sx * 230 + sy * 30, y + sy * 230 - 8]], { fill: '#E6E1D6', lw: 4, seed: 501 + k, step: 30 });
    }
    G.ellipse(ctx, x, y, 34, 20, { fill: '#BDB6A8', lw: 4, seed: 505 });
  }
  function room(ctx, t, boardText = ['HOMEWORK', 'Science p. 12']) {
    ctx.fillStyle = '#F4E9C8'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, -20, 1180, W + 40, 900, 0, { fill: '#D7C3A0', lw: 4, seed: 510, hatch: { color: 'rgba(90,60,30,0.1)', gap: 18 } });
    G.rrect(ctx, 60, 470, 960, 470, 14, { fill: '#8E6444', lw: 6, seed: 511 });
    G.rrect(ctx, 85, 495, 910, 420, 8, { fill: '#2E5E4A', lw: 4, seed: 512, hatch: { color: 'rgba(255,255,255,0.04)', gap: 10 } });
    G.decor(() => {
      G.text(ctx, boardText[0], 130, 580, { size: 56, fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
      G.text(ctx, boardText[1], 130, 670, { size: 46, fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
      G.text(ctx, '3/12', 920, 580, { size: 40, align: 'right', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    });
    fan(ctx, 540, 300, t);
  }
  function desk(ctx, x, y) {
    G.rrect(ctx, x - 170, y - 40, 340, 36, 6, { fill: '#C89B66', lw: 5, seed: 520 + x });
    G.rrect(ctx, x - 150, y - 8, 300, 300, 4, { fill: '#B5865A', lw: 5, seed: 521 + x, hatch: { color: 'rgba(90,50,20,0.15)', gap: 14 } });
  }
  // the SHADOW: the same character drawn pitch-dark and see-through, doing its own thing
  function shadow(ctx, opts, alpha = 0.5) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.filter = 'brightness(0)';
    Ch.person(ctx, { ...opts, shadow: false });
    ctx.restore();
  }
  function heartBurst(ctx, x, y, t, t0) {
    const a = t - t0; if (a < 0) return;
    for (let i = 0; i < 9; i++) {
      const ang = -Math.PI / 2 + (i - 4) * 0.32, d = 80 + a * (260 + (i % 3) * 60);
      const s = 1.2 + 0.4 * Math.sin(a * 6 + i);
      ctx.save(); ctx.globalAlpha = clamp(1.6 - a * 0.5);
      G.heart(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d - a * 40, s, { fill: i % 2 ? '#FF5C8A' : '#E0506A', seed: 30 + i });
      ctx.restore();
    }
  }

  // medium shot: Arjun on the left, his shadow huge on the wall/floor to the right
  function arjunMed(ctx, t, { gesture = null, eyes = 'normal', brows = 'neutral', mouth = 'smile', blush = 0, sGesture = null, sRun = null, sBob = 0, extra = null, board } = {}) {
    room(ctx, t, board);
    let sx = 770, sWalk = 0;
    if (sRun !== null && t >= sRun) {
      const w = Ch.walk(t, { x0: 770, speed: 420, t0: sRun, stride: 320, s: 2.0 });
      sx = w.x; sWalk = Math.abs(w.walk);
    }
    shadow(ctx, { x: sx, y: 1720 + Math.sin(t * 10) * sBob, s: 2.0, pose: sRun !== null && t >= sRun ? 'walk' : 'stand', walk: sWalk, style: CAST.arjun, gesture: sGesture, seed: 900 }, 0.62);
    Ch.person(ctx, { x: 330, y: 1760, s: 1.6, pose: 'stand', style: CAST.arjun, gesture, look: 0.3, eyes, brows, mouth: mouthOf('arjun', t) || mouth, blush, seed: 910 });
    if (extra) extra(ctx, t);
  }
  // a close-up of one person, as in Ep 2
  function close(ctx, t, who, { bg = '#3EC1F3', gesture = null, sx = 1, eyes, brows, mouth, text = null, textColor = '#FFD23F', tText = 0, extra = null } = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg); g.addColorStop(1, G.tint(bg, -0.35));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1300, { n: 24, r0: 200, r1: 1700, color: 'rgba(255,255,255,0.16)', lw: 26, seed: 7, spin: t * 0.4 });
    const st = who === 'cikgu' ? 2.0 : 2.3;
    Ch.person(ctx, { x: 540, y: 2280, s: st, sx, pose: 'stand', style: CAST[who], gesture, eyes, brows, mouth: mouthOf(who, t) || mouth, seed: 800 + who.length });
    if (extra) extra(ctx, t);
    if (text) {
      const p = ease.outBack(clamp((t - tText) / 0.25), 2.4);
      ctx.save(); ctx.translate(540, 560); ctx.rotate(-0.04); ctx.scale(p, p);
      for (const [i, line] of text.entries()) G.text(ctx, line, 0, i * 130, { size: 110, align: 'center', ...BIG, color: i ? '#FFFFFF' : textColor, stroke: '#2A2320', strokeW: 12 });
      ctx.restore();
    }
  }
  function cookie(ctx, x, y, s, bite) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    G.ellipse(ctx, 0, 0, 60, 56, { fill: '#5A3A22', lw: 5, seed: 40 });
    if (bite) G.ellipse(ctx, 48, -30, 26, 26, { fill: '#F4E9C8', lw: 0, seed: 41 });
    for (const [dx, dy] of [[-22, -12], [14, 18], [-6, 26], [24, -8]]) G.ellipse(ctx, dx, dy, 9, 8, { fill: '#1E120A', lw: 0, seed: 42 + dx });
    ctx.restore();
  }
  function stamp(ctx, t, t0, lines, { y = 560, color = '#FFD23F', size = 100 } = {}) {
    const p = ease.outBack(clamp((t - t0) / 0.22), 2.6);
    if (p <= 0) return;
    ctx.save(); ctx.translate(540, y); ctx.rotate(-0.05); ctx.scale(p, p);
    for (const [i, line] of lines.entries()) G.text(ctx, line, 0, i * (size + 20), { size, align: 'center', ...BIG, color: i ? '#FFFFFF' : color, stroke: '#2A2320', strokeW: 12 });
    ctx.restore();
  }

  // ---------- shots ----------
  function hook(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2B1E5C'); g.addColorStop(1, '#6A4BC4');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1300, { n: 22, r0: 200, r1: 1700, color: 'rgba(255,255,255,0.10)', lw: 26, seed: 3, spin: t * 0.3 });
    // a spotlight on the wall, the shadow inside it waves while Arjun stands still
    G.ellipse(ctx, 760, 1250, 330, 520, { fill: 'rgba(255,240,200,0.18)', lw: 0, seed: 4 });
    const after = t > T(1, 1.6);
    shadow(ctx, { x: 770, y: 1760, s: 2.0, pose: 'stand', style: CAST.arjun, gesture: after ? 'cheer' : 'wave', seed: 900 }, 0.6);
    Ch.person(ctx, { x: 320, y: 1800, s: 1.7, pose: 'stand', style: CAST.arjun, gesture: null, look: 0.5, eyes: after ? 'wide' : 'normal', brows: after ? 'worried' : 'neutral', mouth: mouthOf('arjun', t) || 'smile', sweat: after ? 0.8 : 0, seed: 910 });
    stamp(ctx, t, 0.3, ['SHADOW', 'POWER'], { color: '#B388FF', size: 120 });
    if (after) {
      const p = ease.outBack(clamp((t - T(1, 1.6)) / 0.25), 2.4);
      ctx.save(); ctx.translate(540, 870); ctx.scale(p, p);
      G.rrect(ctx, -430, -60, 860, 110, 20, { fill: '#D62E2E', lw: 6, seed: 9 });
      G.text(ctx, 'IT CAN\'T KEEP SECRETS', 0, 20, { size: 60, align: 'center', ...BIG, color: '#FFFFFF' });
      ctx.restore();
    }
  }
  function ask(ctx, t) {
    room(ctx, t, ['CLEAN-UP', 'after school']);
    Ch.person(ctx, { x: 800, y: 1400, s: 1.2, pose: 'stand', style: CAST.cikgu, gesture: 'point', sx: -1, look: -0.4, mouth: mouthOf('cikgu', t) || 'smile', seed: 600 });
    const kids = [['aisyah', 190], ['arjun', 540], ['meiling', 890]];
    for (const [who, x] of kids) {
      Ch.person(ctx, { x, y: 1690, s: 1.12, pose: 'sit', style: CAST[who], look: who === 'arjun' ? 0.2 : 0, eyes: 'normal', brows: 'neutral', mouth: 'smile', seed: 620 + x, shadow: false });
      desk(ctx, x, 1720);
    }
  }
  function volunteer(ctx, t) {
    const running = t >= ev.run;
    arjunMed(ctx, t, { gesture: 'wave', eyes: 'happy', mouth: 'grin', sGesture: running ? null : 'facepalm', sRun: ev.run, board: ['', ''] });
    if (running) stamp(ctx, t, ev.run, ['SHADOW:', 'NOPE!'], { color: '#B388FF' });
  }
  function cookieShot(ctx, t) {
    close(ctx, t, 'meiling', { bg: '#FFB74D', gesture: 'thumbsUp', eyes: 'happy', brows: 'up', mouth: 'grin', extra: (c) => { cookie(c, 760, 1280, 1.6, false); for (let i = 0; i < 3; i++) { const u = (t * 0.8 + i / 3) % 1; c.save(); c.globalAlpha = 0.5 * (1 - u); G.ellipse(c, 740 + i * 30, 1180 - u * 160, 22 + u * 20, 18 + u * 16, { fill: '#555', lw: 0, seed: 70 + i }); c.restore(); } } });
  }
  function eat(ctx, t) {
    const gagging = t >= ev.gag;
    arjunMed(ctx, t, {
      board: ['', ''], gesture: 'thumbsUp', eyes: 'happy', mouth: 'grin', sBob: gagging ? 18 : 0, sGesture: gagging ? 'facepalm' : 'thumbsUp',
      extra: (c) => {
        cookie(c, 520, 1290, 0.9, true);
        if (gagging) { // green "bleh" squiggles on the shadow
          for (let i = 0; i < 4; i++) G.line(c, [[820 + i * 40, 700 - i * 20], [860 + i * 40, 650 - i * 20], [840 + i * 40, 600 - i * 20]], { color: '#7CB342', lw: 9, seed: 80 + i });
        }
      },
    });
    if (gagging) stamp(ctx, t, ev.gag, ['SHADOW:', 'BLEH!'], { color: '#7CB342' });
  }
  const friend = (ctx, t) => close(ctx, t, 'aisyah', { bg: '#4DB6AC', gesture: null, eyes: 'normal', brows: 'up', mouth: 'smile' });
  function shy(ctx, t) {
    const hearts = t >= ev.hearts;
    arjunMed(ctx, t, { gesture: 'shrug', eyes: hearts ? 'wide' : 'closed', brows: 'up', mouth: 'wavy', blush: 0.9, sGesture: hearts ? 'cheer' : 'shrug', sBob: hearts ? 26 : 0, board: ['', ''] });
    if (hearts) { heartBurst(ctx, 770, 950, t, ev.hearts); stamp(ctx, t, ev.hearts + 0.1, ['SHADOW:', 'YES!!!'], { color: '#FF5C8A' }); }
  }
  function rule(ctx, t) {
    shy(ctx, t);
    ctx.fillStyle = 'rgba(20,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
    const p = ease.outBack(clamp((t - ev.rule) / 0.22), 2.6);
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.05); ctx.scale(p, p);
    G.rrect(ctx, -440, -230, 880, 440, 26, { fill: '#B388FF', lw: 8, seed: 960 });
    G.text(ctx, 'THE RULE:', 0, -120, { size: 80, align: 'center', ...BIG, color: '#FFFFFF' });
    G.text(ctx, 'YOUR SHADOW', 0, 10, { size: 100, align: 'center', ...BIG, color: '#2A2320' });
    G.text(ctx, 'NEVER LIES', 0, 140, { size: 110, align: 'center', ...BIG, color: '#2A2320' });
    ctx.restore();
  }
  function end(ctx, t) {
    shy(ctx, t);
    PK.title(ctx, t, 3, 'SHADOW', 'NEXT: THE NUMBER ABOVE YOUR HEAD', ev.end);
  }

  const film = Shots.film([
    { at: 0, draw: hook, cam: Shots.push(1, 1.06) },
    { at: ev.class, draw: ask, in: 'whip', cam: Shots.push(1, 1.04) },
    { at: ev.volunteer, draw: volunteer, in: 'cut', cam: Shots.push(1, 1.05) },
    { at: ev.run, draw: volunteer, in: 'cut', cam: Shots.combine(Shots.shake(18, ev.run, 6), Shots.push(1.08, 1.12)) },
    { at: ev.cookie, draw: cookieShot, in: 'whip', cam: Shots.push(1, 1.08) },
    { at: ev.eat, draw: eat, in: 'cut', cam: Shots.push(1, 1.05) },
    { at: ev.gag, draw: eat, in: 'cut', cam: Shots.combine(Shots.shake(22, ev.gag, 6), Shots.push(1.08, 1.12)) },
    { at: ev.friend, draw: friend, in: 'whip', cam: Shots.push(1.02, 1.12) },
    { at: ev.shy, draw: shy, in: 'cut', cam: Shots.push(1, 1.04) },
    { at: ev.hearts, draw: shy, in: 'flash', cam: Shots.combine(Shots.shake(14, ev.hearts, 4), Shots.push(1.06, 1.12)) },
    { at: ev.rule, draw: rule, in: 'flash', cam: Shots.shake(22, ev.rule, 5) },
    { at: ev.end, draw: end, in: 'cut' },
  ]);

  Studio.film({
    post: { vignette: 0.22, grain: 0.04, paper: 0.3 },
    fadeOut: 0.6,
    async init() {
      VO = await Studio.loadJSON('out/voice.json');
      SUBS = Subs.fromVoice(VO, { maxWords: 4 });
    },
    draw(ctx, t) {
      film(ctx, t);
      if (t < ev.end) Subs.draw(ctx, t, SUBS, { style: 'pop', size: 76, y: capY(t) });
    },
  });
})();

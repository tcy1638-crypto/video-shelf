// POWER KIDS · EP 4 · THE NUMBER ABOVE YOUR HEAD. Every frame is a pure function of t; mouths follow out/voice.json.
(function () {
  const U = globalThis.U, G = globalThis.G, Ch = globalThis.Ch, Subs = globalThis.Subs, Shots = globalThis.Shots, S = globalThis.SCORE, Studio = globalThis.Studio, PK = globalThis.PK;
  const { clamp, ease } = U;
  const { T, ev } = S;
  const W = G.W, H = G.H;
  const CAST = globalThis.CAST;
  let VO = null, SUBS = [];
  const BIG = { fam: 'Bungee', weight: 400 };
  const mouthOf = (who, t) => { const mm = Subs.mouth(VO, t, who); return mm && mm.talking ? mm : null; };
  const isClose = (t) => t >= ev.adam && t < ev.laugh;
  const capY = (t) => t < ev.class ? 1440 : isClose(t) ? 640 : 1120;

  // ---------- the classroom (same room as Ep 2/3) ----------
  function fan(ctx, x, y, t) {
    G.line(ctx, [[x, 0], [x, y]], { color: '#2A2320', lw: 6, seed: 500 });
    for (let k = 0; k < 3; k++) {
      const a = t * 9 + (k * Math.PI * 2) / 3, sx = Math.cos(a), sy = Math.sin(a) * 0.22;
      G.poly(ctx, [[x, y], [x + sx * 230 - sy * 30, y + sy * 230 + 8], [x + sx * 230 + sy * 30, y + sy * 230 - 8]], { fill: '#E6E1D6', lw: 4, seed: 501 + k, step: 30 });
    }
    G.ellipse(ctx, x, y, 34, 20, { fill: '#BDB6A8', lw: 4, seed: 505 });
  }
  function room(ctx, t, boardText = ['HOMEWORK', 'Maths p. 40-45']) {
    ctx.fillStyle = '#F4E9C8'; ctx.fillRect(-300, -300, W + 600, H + 600);
    G.rrect(ctx, -20, 1180, W + 40, 900, 0, { fill: '#D7C3A0', lw: 4, seed: 510, hatch: { color: 'rgba(90,60,30,0.1)', gap: 18 } });
    G.rrect(ctx, 60, 470, 960, 470, 14, { fill: '#8E6444', lw: 6, seed: 511 });
    G.rrect(ctx, 85, 495, 910, 420, 8, { fill: '#2E5E4A', lw: 4, seed: 512, hatch: { color: 'rgba(255,255,255,0.04)', gap: 10 } });
    G.decor(() => {
      G.text(ctx, boardText[0], 130, 580, { size: 56, fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
      G.text(ctx, boardText[1], 130, 670, { size: 46, fam: 'Permanent Marker', weight: 400, color: '#F2D08A' });
      G.text(ctx, '4/12', 920, 580, { size: 40, align: 'right', fam: 'Permanent Marker', weight: 400, color: '#F6F2E8' });
    });
    fan(ctx, 540, 300, t);
  }
  function desk(ctx, x, y) {
    G.rrect(ctx, x - 170, y - 40, 340, 36, 6, { fill: '#C89B66', lw: 5, seed: 520 + x });
    G.rrect(ctx, x - 150, y - 8, 300, 300, 4, { fill: '#B5865A', lw: 5, seed: 521 + x, hatch: { color: 'rgba(90,50,20,0.15)', gap: 14 } });
  }

  // the POWER: a floating "homework done %" tag. Before t0 the digits roll; at t0 they land with a pop.
  const tagCol = (v) => v >= 90 ? '#43A047' : v >= 10 ? '#FB8C00' : '#E53935';
  function numTag(ctx, x, y, sc, t, { t0 = Infinity, final = null, sub = null, lo = 0, hi = 100, seed = 1 } = {}) {
    const landed = final !== null && t >= t0;
    const v = landed ? final : lo + Math.floor(U.hash(Math.floor(t * 12), seed) * (hi - lo + 1));
    const label = final === null && !isFinite(t0) && lo === hi ? `${lo}%` : `${v}%`;
    const p = landed ? ease.outBack(clamp((t - t0) / 0.22), 3) : 1;
    const bob = Math.sin(t * 3 + seed) * 8;
    ctx.save(); ctx.translate(x, y + bob); ctx.scale(sc * p, sc * p);
    G.poly(ctx, [[-26, 66], [26, 66], [0, 104]], { fill: landed ? tagCol(v) : '#5C6BC0', lw: 5, seed: seed + 3, step: 20 });
    G.rrect(ctx, -150, -72, 300, 144, 30, { fill: landed ? tagCol(v) : '#5C6BC0', lw: 6, seed: seed + 4 });
    G.text(ctx, label, 0, 36, { size: 100, align: 'center', ...BIG, color: '#FFFFFF', stroke: '#2A2320', strokeW: 10 });
    ctx.restore();
    if (landed && sub) {
      const q = clamp((t - t0 - 0.25) / 0.2);
      if (q > 0) { ctx.save(); ctx.globalAlpha = q; G.text(ctx, sub, x, y + bob + 150 * sc, { size: 46, align: 'center', fam: 'Inter', weight: 800, color: '#FFFFFF', stroke: '#2A2320', strokeW: 8 }); ctx.restore(); }
    }
  }
  function stamp(ctx, t, t0, lines, { y = 380, color = '#FFD23F', size = 100 } = {}) {
    const p = ease.outBack(clamp((t - t0) / 0.22), 2.6);
    if (p <= 0) return;
    ctx.save(); ctx.translate(540, y); ctx.rotate(-0.05); ctx.scale(p, p);
    for (const [i, line] of lines.entries()) G.text(ctx, line, 0, i * (size + 20), { size, align: 'center', ...BIG, color: i ? '#FFFFFF' : color, stroke: '#2A2320', strokeW: 12 });
    ctx.restore();
  }
  // a close-up of one person with their number above their head
  function close(ctx, t, who, { bg = '#3EC1F3', gesture = null, eyes, brows, mouth, sweat = 0, tag = null, extra = null } = {}) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, bg); g.addColorStop(1, G.tint(bg, -0.35));
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1300, { n: 24, r0: 200, r1: 1700, color: 'rgba(255,255,255,0.16)', lw: 26, seed: 7, spin: t * 0.4 });
    const st = who === 'cikgu' ? 2.0 : 2.3;
    Ch.person(ctx, { x: 540, y: 2280, s: st, pose: 'stand', style: CAST[who], gesture, eyes, brows, sweat, mouth: mouthOf(who, t) || mouth, seed: 800 + who.length });
    if (extra) extra(ctx, t);
    if (tag) numTag(ctx, 540, who === 'cikgu' ? 1010 : 900, 1.25, t, tag);
  }
  function paperPile(ctx, t, t0) {
    const p = ease.outBack(clamp((t - t0) / 0.3), 1.6);
    if (p <= 0) return;
    const y0 = 2000 - p * 700;
    for (let i = 0; i < 14; i++) {
      const dx = Math.sin(i * 2.3) * 18;
      G.rrect(ctx, 790 + dx, y0 + i * 48, 280, 40, 4, { fill: i % 2 ? '#FAF7EE' : '#ECE6D6', lw: 4, seed: 300 + i });
    }
    ctx.save(); ctx.translate(930, y0 - 40); ctx.rotate(0.08);
    G.rrect(ctx, -130, -46, 260, 92, 8, { fill: '#FFE066', lw: 5, seed: 330 });
    G.text(ctx, 'UNMARKED', 0, 14, { size: 40, align: 'center', ...BIG, color: '#C0392B' });
    ctx.restore();
  }

  // ---------- shots ----------
  function hook(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E3B5C'); g.addColorStop(1, '#2C8FBF');
    ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    G.rays(ctx, 540, 1300, { n: 22, r0: 200, r1: 1700, color: 'rgba(255,255,255,0.10)', lw: 26, seed: 3, spin: t * 0.3 });
    Ch.person(ctx, { x: 540, y: 1820, s: 1.7, pose: 'stand', style: CAST.meiling, gesture: 'pointUp', eyes: 'wide', brows: 'up', mouth: mouthOf('meiling', t) || 'grin', seed: 910 });
    // glasses glint
    const gl = clamp(1 - Math.abs(((t * 0.8) % 1) - 0.5) * 6);
    if (gl > 0) { ctx.save(); ctx.globalAlpha = gl; G.line(ctx, [[600, 1080], [640, 1040]], { color: '#FFFFFF', lw: 8, seed: 5 }); ctx.restore(); }
    numTag(ctx, 175, 1180, 0.6, t, { seed: 11, lo: 0, hi: 100 });
    numTag(ctx, 905, 1230, 0.6, t, { seed: 12, lo: 0, hi: 100 });
    numTag(ctx, 540, 880, 0.62, t, { seed: 13, lo: 0, hi: 100 });
    stamp(ctx, t, 0.3, ['NUMBER', 'POWER'], { color: '#4FC3F7', size: 120 });
    const tb = T(1, 2.6);
    if (t > tb) {
      const p = ease.outBack(clamp((t - tb) / 0.25), 2.4);
      ctx.save(); ctx.translate(540, 720); ctx.scale(p, p);
      G.rrect(ctx, -400, -58, 800, 110, 20, { fill: '#D62E2E', lw: 6, seed: 9 });
      G.text(ctx, 'BUT ONE RULE...', 0, 22, { size: 64, align: 'center', ...BIG, color: '#FFFFFF' });
      ctx.restore();
    }
  }
  const KIDS = [['adam', 190], ['meiling', 540], ['arjun', 890]];
  function classShot(ctx, t, { finals = false } = {}) {
    room(ctx, t, finals ? ['MARKING', 'Cikgu: 0%'] : undefined);
    const ck = finals ? { eyes: 'wide', brows: 'worried', sweat: 1, gesture: 'shrug' } : { gesture: 'point' };
    Ch.person(ctx, { x: 800, y: 1400, s: 1.2, pose: 'stand', style: CAST.cikgu, sx: -1, look: -0.4, mouth: mouthOf('cikgu', t) || (finals ? 'wavy' : 'smile'), seed: 600, ...ck });
    for (const [who, x] of KIDS) {
      Ch.person(ctx, { x, y: 1690, s: 1.12, pose: 'sit', style: CAST[who], look: finals ? 0.3 : 0, eyes: finals ? 'happy' : 'normal', brows: finals ? 'up' : 'neutral', mouth: finals ? 'grin' : 'smile', seed: 620 + x, shadow: false });
      desk(ctx, x, 1720);
    }
    const F = { adam: [12, ''], meiling: [99, ''], arjun: [2, ''] };
    for (const [who, x] of KIDS) numTag(ctx, x, 1230, 0.5, t, finals ? { final: F[who][0], t0: 0, seed: x } : { seed: x });
    numTag(ctx, 800, 720, 0.55, t, finals ? { final: 0, t0: 0, seed: 77 } : { seed: 77 });
  }
  const ask = (ctx, t) => classShot(ctx, t);
  function adam(ctx, t) {
    const hit = t >= ev.adamHit;
    close(ctx, t, 'adam', { bg: '#3EC1F3', gesture: hit ? 'facepalm' : 'thumbsUp', eyes: hit ? 'wide' : 'happy', brows: hit ? 'worried' : 'up', mouth: hit ? 'wavy' : 'grin', sweat: hit ? 0.8 : 0, tag: { t0: ev.adamHit, final: 12, sub: '(did page 1 only)', lo: 60, hi: 100, seed: 21 } });
    if (hit) stamp(ctx, t, ev.adamHit, ['ALL DONE?'], { color: '#FB8C00' });
  }
  function arjun(ctx, t) {
    const hit = t >= ev.arjunHit;
    close(ctx, t, 'arjun', { bg: '#FFB74D', gesture: hit ? 'shrug' : 'thumbsUp', eyes: hit ? 'wide' : 'happy', brows: hit ? 'worried' : 'up', mouth: hit ? 'wavy' : 'grin', sweat: hit ? 0.8 : 0, tag: { t0: ev.arjunHit, final: 2, sub: '(wrote his name)', lo: 50, hi: 99, seed: 22 } });
    if (hit) stamp(ctx, t, ev.arjunHit, ['ALMOST?!'], { color: '#E53935' });
  }
  function self(ctx, t) {
    const hit = t >= ev.selfHit;
    const shake = hit ? Math.sin(t * 60) * 6 * clamp(1 - (t - ev.selfHit) / 1.2) : 0;
    ctx.save(); ctx.translate(shake, 0);
    close(ctx, t, 'meiling', { bg: '#4DB6AC', gesture: hit ? 'cheer' : 'akimbo', eyes: hit ? 'wide' : 'happy', brows: hit ? 'worried' : 'up', mouth: hit ? 'wavy' : 'grin', sweat: hit ? 1 : 0, tag: { t0: ev.selfHit, final: 99, sub: '(forgot one full stop)', lo: 95, hi: 100, seed: 23 } });
    ctx.restore();
    if (hit) stamp(ctx, t, ev.selfHit, ['NOOOO!'], { color: '#FF5C8A' });
  }
  const cikguTalk = (ctx, t) => close(ctx, t, 'cikgu', { bg: '#9575CD', gesture: 'thumbsUp', eyes: 'happy', brows: 'up', mouth: 'smile', tag: { seed: 24, lo: 0, hi: 100 } });
  const mlLook = (ctx, t) => close(ctx, t, 'meiling', { bg: '#4DB6AC', gesture: 'think', eyes: 'normal', brows: 'up', mouth: 'smile' });
  function zero(ctx, t) {
    close(ctx, t, 'cikgu', { bg: '#7E57C2', gesture: 'shrug', eyes: 'wide', brows: 'worried', mouth: 'wavy', sweat: 1, tag: { t0: ev.zero, final: 0, sub: '(marking since March)', lo: 0, hi: 100, seed: 24 }, extra: (c) => paperPile(c, t, ev.zero) });
    stamp(ctx, t, ev.zero, ['CIKGU: 0%!'], { color: '#E53935' });
  }
  const laugh = (ctx, t) => classShot(ctx, t, { finals: true });
  function rule(ctx, t) {
    laugh(ctx, t);
    ctx.fillStyle = 'rgba(20,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
    const p = ease.outBack(clamp((t - ev.rule) / 0.22), 2.6);
    ctx.save(); ctx.translate(540, 900); ctx.rotate(-0.05); ctx.scale(p, p);
    G.rrect(ctx, -460, -230, 920, 440, 26, { fill: '#4FC3F7', lw: 8, seed: 960 });
    G.text(ctx, 'THE RULE:', 0, -120, { size: 80, align: 'center', ...BIG, color: '#FFFFFF', stroke: '#2A2320', strokeW: 10 });
    G.text(ctx, 'EVERYONE HAS', 0, 10, { size: 86, align: 'center', ...BIG, color: '#2A2320' });
    G.text(ctx, 'HOMEWORK', 0, 140, { size: 110, align: 'center', ...BIG, color: '#2A2320' });
    ctx.restore();
  }
  function end(ctx, t) {
    laugh(ctx, t);
    PK.title(ctx, t, 4, 'THE NUMBER', 'NEXT: BELL SWAP', ev.end);
  }

  const hitCam = (t0) => Shots.combine(Shots.shake(20, t0, 6), Shots.push(1.06, 1.1));
  const film = Shots.film([
    { at: 0, draw: hook, cam: Shots.push(1, 1.06) },
    { at: ev.class, draw: ask, in: 'whip', cam: Shots.push(1, 1.04) },
    { at: ev.adam, draw: adam, in: 'whip', cam: Shots.push(1, 1.05) },
    { at: ev.adamHit, draw: adam, in: 'flash', cam: hitCam(ev.adamHit) },
    { at: ev.arjun, draw: arjun, in: 'whip', cam: Shots.push(1, 1.05) },
    { at: ev.arjunHit, draw: arjun, in: 'flash', cam: hitCam(ev.arjunHit) },
    { at: ev.self, draw: self, in: 'whip', cam: Shots.push(1, 1.05) },
    { at: ev.selfHit, draw: self, in: 'flash', cam: hitCam(ev.selfHit) },
    { at: ev.cikgu, draw: cikguTalk, in: 'whip', cam: Shots.push(1, 1.05) },
    { at: T(11), draw: mlLook, in: 'cut', cam: Shots.push(1.02, 1.1) },
    { at: ev.zero, draw: zero, in: 'flash', cam: Shots.combine(Shots.shake(24, ev.zero, 5), Shots.push(1.04, 1.1)) },
    { at: ev.laugh, draw: laugh, in: 'cut', cam: Shots.push(1, 1.05) },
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

// POWER KIDS: the shared cast (original characters, Malaysian school + home). Loaded by every episode.
(function () {
  const CAST = {
    adam:   { outfit: 'shirt', shirt: '#F7F7F2', collar: '#F7F7F2', bottoms: 'pants', shorts: '#23305E', skin: '#C68A5E', hair: '#1E1A18', hairStyle: 'short', shoes: '#1E1E24' },
    aisyah: { outfit: 'kameez', shirt: '#2F57A8', sleeves: 'long', bottoms: 'shalwar', shorts: '#2F57A8', hairStyle: 'hijab', hijab: '#F4F4EE', skin: '#C98A62', shoes: '#F4F1EA' },
    meiling:{ outfit: 'dress', shirt: '#2F57A8', sleeves: 'short', hairStyle: 'ponytail', hair: '#141210', glasses: 'round', glassesColor: '#C0392B', skin: '#EBC5A0', shoes: '#F4F1EA' },
    arjun:  { outfit: 'shirt', shirt: '#F7F7F2', collar: '#F7F7F2', bottoms: 'pants', shorts: '#23305E', skin: '#7E4E33', hair: '#141210', hairStyle: 'curly', shoes: '#1E1E24' },
    mama:   { outfit: 'kameez', shirt: '#8E44AD', sleeves: 'long', bottoms: 'shalwar', shorts: '#8E44AD', hairStyle: 'hijab', hijab: '#E84A8A', glasses: 'square', glassesColor: '#2A2320', skin: '#C98A62', shoes: '#F4F1EA' },
    cikgu:  { outfit: 'shirt', shirt: '#BFD7EA', collar: '#BFD7EA', bottoms: 'pants', shorts: '#3A3A44', skin: '#B97D55', hair: '#2A2320', hairStyle: 'short', facialHair: 'mustache', glasses: 'square', build: 'broad', shoes: '#2A2320' },
  };
  globalThis.CAST = CAST;
  globalThis.PK = {
    title(ctx, t, ep, name, next, t0) {
      const G = globalThis.G, U = globalThis.U, W = G.W, H = G.H;
      const e = U.clamp((t - t0) / 0.4);
      if (e <= 0) return;
      ctx.save(); ctx.globalAlpha = e;
      ctx.fillStyle = 'rgba(18,16,40,0.82)'; ctx.fillRect(0, 0, W, H);
      const pop = U.ease.outBack(e, 2);
      ctx.translate(W / 2, 760); ctx.scale(pop, pop);
      G.text(ctx, 'POWER', 0, -60, { size: 170, align: 'center', fam: 'Bungee', weight: 400, color: '#FFD23F', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, 'KIDS', 0, 120, { size: 170, align: 'center', fam: 'Bungee', weight: 400, color: '#3EC1F3', stroke: '#2A2320', strokeW: 14 });
      G.text(ctx, `EP ${ep} · ${name}`, 0, 260, { size: 62, align: 'center', fam: 'Bungee', weight: 400, color: '#FFFFFF' });
      G.text(ctx, next, 0, 380, { size: 48, align: 'center', fam: 'Inter', weight: 800, color: '#FFD23F' });
      ctx.restore();
    },
  };
})();

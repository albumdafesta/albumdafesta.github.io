/* Tema base "Safari". Usa a paleta safari (PALETAS em index.html), a estrutura do tema Balões e efeitos próprios ao tocar e quando chega foto nova.
   Só carrega quando a festa usa a paleta "safari". Arte desenhada em SVG, sem personagens de terceiros. */
(function () {
  const P = PALETAS['safari'];
  const forma = (cor, w) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="16" rx="5" ry="4.2" fill="${cor}"/><ellipse cx="5.2" cy="10.6" rx="2" ry="2.6" fill="${cor}"/><ellipse cx="9.3" cy="6.4" rx="2" ry="2.7" fill="${cor}"/><ellipse cx="14.7" cy="6.4" rx="2" ry="2.7" fill="${cor}"/><ellipse cx="18.8" cy="10.6" rx="2" ry="2.6" fill="${cor}"/></svg>`;
  // formas que sobem e somem ao tocar, no botão da festa e quando chega foto nova
  function chuva(x, y, n) {
    if (Fx.calmo) return;
    const fx = Fx.camada();
    for (let i = 0; i < n; i++) {
      const el = document.createElement('div'), w = 14 + Math.random() * 18;
      el.innerHTML = forma(P.c[i % P.c.length], w);
      el.style.cssText = `position:fixed;left:${x - w / 2}px;top:${y - w / 2}px;pointer-events:none;z-index:60;transition:transform 1.7s cubic-bezier(.2,.7,.3,1),opacity 1.7s`;
      fx.appendChild(el);
      requestAnimationFrame(() => { el.style.transform = `translate(${(Math.random() - .5) * 170}px,${-90 - Math.random() * 170}px) rotate(${(Math.random() - .5) * 90}deg)`; el.style.opacity = '0'; });
      setTimeout(() => el.remove(), 1800);
    }
  }
  const estilo = document.createElement('style');
  estilo.textContent = `[data-tema=safari] .acao::before { display:none; }
    [data-tema=safari] .acao { background:rgba(255,255,255,.92); border-top:2px solid var(--borda); }
    [data-tema=safari] .nuvemB { opacity:.75; }`;
  document.head.appendChild(estilo);
  TEMAS['safari'] = Object.assign({}, TEMAS.baloes, {
    paleta: P,
    aplicar() { aplicarVars(P); },
    vazioIcone() { return `<span class="bicho" style="position:relative;display:block;margin:0 auto 8px;width:44px" aria-hidden="true">${forma(P.c[0], 44)}</span>`; },
    toque(x, y, n) { Fx.confete(x, y, 6); if (n % 3 === 0) chuva(x, y, 4); },
    festa() { TEMAS.baloes.festa(); const b = $('.acao .btn'); if (b) { const r = b.getBoundingClientRect(); chuva(r.left + r.width / 2, r.top, 10); } },
    novaFoto() { TEMAS.baloes.novaFoto(); chuva(innerWidth / 2, innerHeight * .75, 12); },
    falas: ["Rooar! Tira uma foto da festa pra mim?", "Que bom que você veio na nossa aventura!", "Tira uma foto com o bolo!", "Faz uma careta de leão e tira foto!", "Obrigado por vir na minha festa!"]
  });
})();

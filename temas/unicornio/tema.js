/* Tema base "Unicórnio". Usa a paleta unicornio (PALETAS em index.html), a estrutura do tema Balões e efeitos próprios ao tocar e quando chega foto nova.
   Só carrega quando a festa usa a paleta "unicornio". Arte desenhada em SVG, sem personagens de terceiros. */
(function () {
  const P = PALETAS['unicornio'];
  const forma = (cor, w) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 6.3L21 9l-5 4.2L17.5 20 12 16.4 6.5 20 8 13.2 3 9l6.8-.7z" fill="${cor}"/></svg>`;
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
  estilo.textContent = `[data-tema=unicornio] .acao::before { display:none; }
    [data-tema=unicornio] .acao { background:rgba(255,255,255,.92); border-top:2px solid var(--borda); }
    [data-tema=unicornio] .nuvemB { opacity:.75; }`;
  document.head.appendChild(estilo);
  TEMAS['unicornio'] = Object.assign({}, TEMAS.baloes, {
    paleta: P,
    aplicar() { aplicarVars(P); },
    vazioIcone() { return `<span class="bicho" style="position:relative;display:block;margin:0 auto 8px;width:44px" aria-hidden="true">${forma(P.c[0], 44)}</span>`; },
    toque(x, y, n) { Fx.confete(x, y, 6); if (n % 3 === 0) chuva(x, y, 4); },
    festa() { TEMAS.baloes.festa(); const b = $('.acao .btn'); if (b) { const r = b.getBoundingClientRect(); chuva(r.left + r.width / 2, r.top, 10); } },
    novaFoto() { TEMAS.baloes.novaFoto(); chuva(innerWidth / 2, innerHeight * .75, 12); },
    falas: ["Oi! Tira uma foto da festa pra mim?", "Que bom que você veio!", "Tira uma foto com o bolo!", "Faz pose de estrela e tira foto!", "Obrigado por vir na minha festa!"]
  });
})();

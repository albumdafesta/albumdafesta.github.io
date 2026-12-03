/* Tema personalizado "País das Maravilhas": inspirado no clássico de Lewis Carroll (1865, domínio público).
   Tudo aqui é desenho original: portinha com buraco de fechadura, naipes de baralho, chave dourada, relógio de bolso,
   frasco "Drink me", xícara de chá, cogumelos e piso de xadrez. Não usa personagens, roupas nem desenhos de nenhuma adaptação
   (nem do filme da Disney), nem ilustrações modernas: só objetos e cores. O azul entra como cor do céu e do chá, e o rosa bem claro e as flores dão o ar de festa de menina.
   Só carrega quando o festa.json tem "tema": "pais-das-maravilhas". */
(function () {
  const PAL_MARAVILHAS = {
    nome: 'País das Maravilhas', c: ['#5B9BD5', '#F2C14E', '#D64550', '#8FD0BE', '#F4A9C0'], chao: '#FDF5F9', painel: '#FFFCFD',
    textoPainel: '#1F3A6B', textoPainelSuave: '#6B83A8', brilho: false, numero: '#D9A21F', botao: '#1F3A6B', estrela: '#F2C14E', lua: false,
    nuvem: '#F9DCE8', linha: '#5B9BD5', texto: '#26406B', marinho: '#1F3A6B', suave: '#6B83A8',
    agua1: '#FDEEF4', agua2: '#F9D9E6', agua3: '#F2B5CB', borda: '#F3DCE6', sombra: '31,58,107'
  };
  const OURO = '#E0A92E', PAPEL = '#FFF9EC';
  let idTema = 0;

  // fonte com ar de livro antigo (licença livre, OFL); se não carregar, vale a Georgia
  if (!document.getElementById('fonte-maravilhas')) {
    const l = document.createElement('link');
    l.id = 'fonte-maravilhas'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&display=swap';
    document.head.appendChild(l);
  }
  const SERIF = "'Cormorant Garamond', Georgia, 'Times New Roman', serif";
  // a idade usa numerais alinhados (o 1 não vira "I"); se a fonte não carregar, cai para Times, que também tem numerais alinhados
  const SERIF_NUM = "'Cormorant Garamond', 'Times New Roman', Times, serif";

  /* ---------- naipes (desenhados em um quadrado de -1 a 1) ---------- */
  const NAIPES = ['copas', 'ouros', 'espadas', 'paus'];
  const ITENS_FX = ['copas', 'ouros', 'espadas', 'paus', 'flor', 'flor'];   // nos efeitos, as flores aparecem junto com os naipes
  const petalas = cor => [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-.5" rx=".3" ry=".5" transform="rotate(${a})" fill="${cor}" fill-opacity=".92"/>`).join('');
  function naipeInterno(tipo, cor) {
    switch (tipo) {
      case 'copas': return `<path d="M0 .85C-1.25 .05-1.05-.85-.5-.9C-.2-.93 0-.75 0-.5C0-.75 .2-.93 .5-.9C1.05-.85 1.25 .05 0 .85Z" fill="${cor}"/>`;
      case 'ouros': return `<path d="M0-1L.68 0L0 1L-.68 0Z" fill="${cor}"/>`;
      case 'espadas': return `<path d="M0-1C.5-.45 1.05-.1 1 .38C.95 .8 .35 .85 .12 .5C.12 .8 .2 .95 .38 1L-.38 1C-.2 .95-.12 .8-.12 .5C-.35 .85-.95 .8-1 .38C-1.05-.1-.5-.45 0-1Z" fill="${cor}"/>`;
      case 'flor': return `${petalas(cor)}<circle r=".16" fill="#F2C14E"/>`;
      default: return `<g fill="${cor}"><circle cx="0" cy="-.5" r=".42"/><circle cx="-.5" cy=".18" r=".42"/><circle cx=".5" cy=".18" r=".42"/><path d="M-.12 .2L-.2 1L.2 1L.12 .2Z"/></g>`;
    }
  }
  const corNaipe = (tipo, p) => tipo === 'flor' ? p.c[4] : (tipo === 'copas' || tipo === 'ouros') ? p.c[2] : p.marinho;
  const naipe = (tipo, cor, x, y, s, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${naipeInterno(tipo, cor)}</g>`;
  const naipeSvg = (tipo, cor, w) => `<svg width="${w}" height="${w}" viewBox="-1.1 -1.1 2.2 2.2" aria-hidden="true">${naipeInterno(tipo, cor)}</svg>`;

  /* ---------- objetos ---------- */
  const carta = (x, y, rot, tipo, p) => {
    const cor = corNaipe(tipo, p);
    return `<g class="bl" style="animation-delay:${(-(x + y) % 5 / 2).toFixed(2)}s"><g transform="translate(${x} ${y}) rotate(${rot})">
      <rect x="-22" y="-31" width="44" height="62" rx="5" fill="#fff" stroke="${p.borda}" stroke-width="2"/>
      ${naipe(tipo, cor, 0, 0, 12)}${naipe(tipo, cor, -14.5, -22, 4.2)}${naipe(tipo, cor, 14.5, 22, 4.2, 180)}</g></g>`;
  };
  const chave = (x, y, rot) => `<g class="bl"><g transform="translate(${x} ${y}) rotate(${rot})">
      <circle r="9" fill="none" stroke="${OURO}" stroke-width="4.5"/><rect x="8" y="-2.5" width="46" height="5" rx="2" fill="${OURO}"/>
      <rect x="45" y="2" width="5" height="10" rx="1" fill="${OURO}"/><rect x="36" y="2" width="4.5" height="7" rx="1" fill="${OURO}"/></g></g>`;
  const relogio = (x, y, p) => {
    let marcas = '';
    for (let i = 0; i < 12; i++) marcas += `<line x1="0" y1="-17.5" x2="0" y2="${i % 3 ? -19 : -20.5}" stroke="${p.marinho}" stroke-width="${i % 3 ? 1 : 2}" transform="rotate(${i * 30})"/>`;
    return `<g class="bl"><g transform="translate(${x} ${y})">
      <path d="M0-27C-8-44-30-38-40-56" fill="none" stroke="${OURO}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="-4" y="-30" width="8" height="7" rx="2" fill="${OURO}"/>
      <circle r="23" fill="#fff" stroke="${OURO}" stroke-width="4"/>${marcas}
      <line x1="0" y1="0" x2="0" y2="-14" stroke="${p.marinho}" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="0" x2="7.8" y2="4.5" stroke="${p.c[2]}" stroke-width="2.4" stroke-linecap="round"/>
      <circle r="2.2" fill="${p.marinho}"/></g></g>`;
  };
  const frasco = (x, y, p) => `<g class="bl" style="animation-delay:-1.2s"><g transform="translate(${x} ${y}) rotate(-8)">
      <rect x="-4.5" y="-28" width="9" height="16" rx="2" fill="#fff" fill-opacity=".8" stroke="${p.c[0]}" stroke-width="2"/>
      <rect x="-12" y="-14" width="24" height="42" rx="10" fill="${p.c[3]}" fill-opacity=".85" stroke="${p.c[0]}" stroke-width="2.5"/>
      <rect x="-5.5" y="-34" width="11" height="8" rx="2.5" fill="#C99A5B"/>
      <rect x="-9.5" y="2" width="19" height="14" rx="2" fill="${PAPEL}" stroke="${p.borda}" stroke-width="1"/>
      <text x="0" y="8.4" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="5.2" fill="${p.marinho}">DRINK</text>
      <text x="0" y="14" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="5.2" fill="${p.marinho}">ME</text></g></g>`;
  const xicara = (x, y, p) => `<g class="bl" style="animation-delay:-2.1s"><g transform="translate(${x} ${y})">
      <path d="M-6-14c-4-6 4-8 0-14M5-14c-4-6 4-8 0-14" fill="none" stroke="${p.agua3}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="0" cy="18" rx="27" ry="5" fill="#fff" stroke="${p.c[0]}" stroke-width="2.2"/>
      <path d="M18-4c11-3 13 12-2 15" fill="none" stroke="${p.c[0]}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-18-8H18C18 8 10 18 0 18C-10 18-18 8-18-8Z" fill="#fff" stroke="${p.c[0]}" stroke-width="2.6" stroke-linejoin="round"/>
      <path d="M-16.6 0H16.6" stroke="${OURO}" stroke-width="2.2"/><path d="M-12 7H12" stroke="${p.c[0]}" stroke-width="1.4" opacity=".6"/></g></g>`;
  /* flores delicadas: pétalas finas e translúcidas, ramos curvos, brotos e florzinhas */
  const VERDE = '#9CC9AA', VERDE2 = '#7FB394';
  const folhaF = (x, y, rot, s, cor = VERDE) => `<path d="M0 0C${3 * s} ${-2.6 * s} ${8 * s} ${-2.6 * s} ${10 * s} 0C${8 * s} ${2.6 * s} ${3 * s} ${2.6 * s} 0 0Z" fill="${cor}" transform="translate(${x} ${y}) rotate(${rot})"/>`;
  const petalasF = (r, n, cor, borda, giro = 0) => Array.from({ length: n }, (_, i) => `<ellipse cx="0" cy="${(-r * .5).toFixed(2)}" rx="${(r * .36).toFixed(2)}" ry="${(r * .52).toFixed(2)}" transform="rotate(${(giro + i * 360 / n).toFixed(1)})" fill="${cor}" fill-opacity=".92" stroke="${borda}" stroke-width=".45"/>`).join('');
  const florF = (x, y, r, cor, borda, centro = '#F2C14E', giro = 0) => `<g transform="translate(${x} ${y})">${petalasF(r, 5, cor, borda, giro)}<circle r="${(r * .2).toFixed(2)}" fill="${centro}"/></g>`;
  const rosaF = (x, y, r, c1, c2) => `<g transform="translate(${x} ${y})">${petalasF(r, 6, c1, c2, 0)}${petalasF(r * .66, 5, c1, c2, 20)}
      <path d="M${(-r * .13).toFixed(2)} 0a${(r * .13).toFixed(2)} ${(r * .13).toFixed(2)} 0 1 1 ${(r * .26).toFixed(2)} 0a${(r * .27).toFixed(2)} ${(r * .27).toFixed(2)} 0 1 1 ${(-r * .46).toFixed(2)} 0" fill="none" stroke="${c2}" stroke-width=".7" stroke-linecap="round"/></g>`;
  const broto = (x, y, rot, cor = '#F4A9C0') => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0C-2.6-2 -2.6-6.5 0-9.5C2.6-6.5 2.6-2 0 0Z" fill="${cor}"/><path d="M-2.4-1.5Q0 1.5 2.4-1.5" fill="none" stroke="${VERDE2}" stroke-width=".8"/></g>`;
  const ponto = (x, y) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#fff" stroke="#F0C9D8" stroke-width=".4"/>`;
  const caule = d => `<path d="${d}" fill="none" stroke="${VERDE2}" stroke-width="1.1" stroke-linecap="round"/>`;
  const MIOSOTIS = ['#BCD6F0', '#7FA9D6'];
  // um raminho em curva que acompanha o ombro da porta; espelhado quando esp = -1
  const cacho = (x, y, esp) => `<g transform="translate(${x} ${y}) scale(${esp * 1.55} 1.55)">
      ${caule('M0 0C-5 14-6 32-2 52')}${caule('M0 0C8-10 16-20 30-30')}${caule('M-1 20C-8 24-12 30-14 36')}
      ${folhaF(-3, 18, 150, .85)}${folhaF(-4, 31, 35, .85, VERDE2)}${folhaF(-3, 43, 155, .75)}${folhaF(9, -9, -80, .85)}${folhaF(19, -18, -25, .85, VERDE2)}${folhaF(25, -24, -115, .75)}
      ${ponto(-15, -14)}${ponto(-18, -5)}${ponto(5, -19)}${ponto(19, -8)}${ponto(-11, 27)}${ponto(3, 31)}${ponto(-18, 18)}
      ${rosaF(0, 0, 8, '#F9D3E0', '#E58FAE')}${rosaF(-10, -9, 5.4, '#FCE6EE', '#EBA6BE')}${florF(13, -14, 5.6, '#FFFFFF', '#F0B9CB', '#F2C14E', 10)}
      ${florF(25, -27, 3.8, MIOSOTIS[0], MIOSOTIS[1], '#fff')}${florF(-4, 47, 3.8, MIOSOTIS[0], MIOSOTIS[1], '#fff')}${broto(-14, 37, 20)}${broto(31, -31, 65)}</g>`;
  // raminho curto para os cantos da base da porta
  const ramo = (x, y, esp) => `<g transform="translate(${x} ${y}) scale(${esp * 1.45} 1.45)">${caule('M0 0C6-6 12-8 18-6')}${folhaF(5, -4, -60, .8)}${folhaF(12, -7, 20, .75, VERDE2)}
      ${rosaF(0, 0, 5.6, '#F9D3E0', '#E58FAE')}${florF(16, -6, 3.4, MIOSOTIS[0], MIOSOTIS[1], '#fff')}${broto(-6, -3, -30)}${ponto(8, -12)}</g>`;
  const cogumelo = (x, y, s, p, cor) => `<g transform="translate(${x} ${y}) scale(${s})">
      <rect x="-5" y="-16" width="10" height="16" rx="4" fill="${PAPEL}" stroke="${p.borda}" stroke-width="1.5"/>
      <path d="M-18-13a18 14 0 0 1 36 0z" fill="${cor}"/>
      <circle cx="-8" cy="-20" r="2.6" fill="#fff"/><circle cx="3" cy="-24" r="2.2" fill="#fff"/><circle cx="10" cy="-18" r="2.4" fill="#fff"/></g>`;

  /* ---------- arte do topo (mesma proporção do tema Balões: 390 x 400) ---------- */
  function hero() {
    const p = PAL(), k = ++idTema, nome = N(), len = [...nome].length;
    const idade = FESTA.idade ? String(FESTA.idade) : '';
    const fs = Math.max(22, Math.min(46, 300 / Math.max(1, len)));
    const largo = len * fs * .5 > 176;
    const porta = 'M85 350V180a110 110 0 0 1 220 0V350a12 12 0 0 1-12 12H97a12 12 0 0 1-12-12z';
    const portaDentro = 'M95 350V180a100 100 0 0 1 200 0V350a4 4 0 0 1-4 4H99a4 4 0 0 1-4-4z';
    const estrelas = [[148, 40, 6], [250, 34, 5], [36, 250, 5], [356, 252, 6], [120, 396, 4]].map(s => `<path d="${estrelaD(...s)}" fill="${p.estrela}"/>`).join('');
    return `<svg class="heroB" viewBox="0 0 390 400" role="img" aria-label="Álbum da festa de ${esc(nome)}${idade ? ', ' + esc(idade) + (+idade === 1 ? ' ano' : ' anos') : ''}">
    <defs><filter id="sm${k}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="rgb(${p.sombra})" flood-opacity=".16"/></filter>
      <pattern id="ck${k}" width="44" height="26" patternUnits="userSpaceOnUse" x="36" y="362">
        <rect width="22" height="13" fill="${p.c[0]}"/><rect x="22" y="13" width="22" height="13" fill="${p.c[0]}"/>
        <rect x="22" width="22" height="13" fill="#FDE6EE"/><rect y="13" width="22" height="13" fill="#FDE6EE"/></pattern></defs>
    <path d="${porta}" fill="${p.painel}" stroke="${p.c[0]}" stroke-width="6" filter="url(#sm${k})"/>
    <path d="${portaDentro}" fill="none" stroke="${OURO}" stroke-width="1.6"/>
    <circle cx="195" cy="116" r="6.5" fill="${p.marinho}"/><path d="M191.4 120.5L198.6 120.5L200.8 134L189.2 134Z" fill="${p.marinho}"/>
    <rect x="36" y="362" width="318" height="26" fill="url(#ck${k})" stroke="${p.c[0]}" stroke-width="2"/>
    ${estrelas}
    ${naipe('ouros', p.c[2], 150, 34, 8, -10)}${naipe('copas', p.c[2], 240, 30, 9, 12)}${naipe('paus', p.marinho, 196, 44, 8)}
    ${naipe('espadas', p.marinho, 28, 214, 9, -14)}${naipe('ouros', p.c[2], 364, 150, 8, 14)}
    ${carta(54, 150, -14, 'copas', p)}${carta(342, 214, 12, 'espadas', p)}
    ${chave(72, 74, -30)}${relogio(336, 96, p)}${frasco(48, 292, p)}${xicara(340, 300, p)}
    ${cacho(104, 118, 1)}${cacho(286, 118, -1)}
    ${ramo(90, 350, 1)}${ramo(300, 350, -1)}
    ${cogumelo(62, 362, 1.3, p, p.c[0])}${cogumelo(324, 362, 1.05, p, p.c[4])}${cogumelo(338, 362, .75, p, p.c[2])}
    <text x="195" y="172" text-anchor="middle" font-family="${SERIF}" font-weight="700" font-size="12.5" letter-spacing="2.4" fill="${p.textoPainelSuave}">ÁLBUM DA FESTA</text>
    <text x="195" y="${idade ? 224 : 246}" text-anchor="middle" font-family="${SERIF}" font-style="italic" font-weight="700" font-size="${fs.toFixed(0)}" fill="${p.textoPainel}" ${largo ? 'textLength="176" lengthAdjust="spacingAndGlyphs"' : ''}>${esc(nome)}</text>
    ${idade ? `<text x="195" y="346" text-anchor="middle" font-family="${SERIF_NUM}" font-weight="700" font-size="${idade.length > 1 ? 112 : 142}" fill="${p.numero}" stroke="#fff" stroke-width="6" paint-order="stroke" style="font-variant-numeric:lining-nums;font-feature-settings:'lnum' 1;filter:drop-shadow(0 8px 10px rgba(${p.sombra},.15))">${esc(idade)}</text>` : ''}
  </svg>`;
  }

  /* ---------- efeitos: naipes subindo e caindo ---------- */
  function naipes(x, y, n) {
    if (Fx.calmo) return;
    const p = PAL(), fx = Fx.camada();
    for (let i = 0; i < n; i++) {
      const tipo = ITENS_FX[Math.floor(Math.random() * ITENS_FX.length)], w = 16 + Math.random() * 18, el = document.createElement('div');
      el.innerHTML = naipeSvg(tipo, corNaipe(tipo, p), w);
      el.style.cssText = `position:fixed;left:${x - w / 2}px;top:${y - w / 2}px;pointer-events:none;z-index:60;transition:transform 1.7s cubic-bezier(.2,.7,.3,1),opacity 1.7s`;
      fx.appendChild(el);
      requestAnimationFrame(() => { el.style.transform = `translate(${(Math.random() - .5) * 170}px,${-90 - Math.random() * 170}px) rotate(${(Math.random() - .5) * 120}deg)`; el.style.opacity = '0'; });
      setTimeout(() => el.remove(), 1800);
    }
  }
  // um naipe ou uma flor desce devagar pelo telão, balançando
  function queda() {
    if (Fx.calmo) return;
    const p = PAL(), tipo = ITENS_FX[Math.floor(Math.random() * ITENS_FX.length)], w = 26 + Math.random() * 22, el = document.createElement('div');
    el.innerHTML = naipeSvg(tipo, corNaipe(tipo, p), w);
    el.style.cssText = `position:fixed;left:${Math.random() * 92}vw;top:-60px;pointer-events:none;z-index:2;opacity:.55`;
    Fx.camada().appendChild(el);
    const dx = (Math.random() - .5) * 120;
    el.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: `translate(${dx}px,${innerHeight + 120}px) rotate(${(Math.random() - .5) * 360}deg)` }],
      { duration: 11000 + Math.random() * 5000, easing: 'ease-in-out' }).onfinish = () => el.remove();
  }

  const estilo = document.createElement('style');
  estilo.textContent = `[data-tema=pais-das-maravilhas] .acao::before { display:none; }
    [data-tema=pais-das-maravilhas] .acao { background:rgba(255,255,255,.92); border-top:2px solid var(--borda); }
    [data-tema=pais-das-maravilhas] .topoB .quando, [data-tema=pais-das-maravilhas] .topoB .boasvindas { font-family:${SERIF}; font-weight:600; font-size:18px; }
    .suitB { position:absolute; opacity:.13; animation:deriva 26s ease-in-out infinite alternate; }
    [data-tema=pais-das-maravilhas] .tl .caixote { background:conic-gradient(var(--marinho) 25%, #fff 0 50%, var(--marinho) 0 75%, #fff 0) 0 0/2.6vw 2.6vw; border-radius:6px 6px 0 0; opacity:.9; }`;
  document.head.appendChild(estilo);

  TEMAS['pais-das-maravilhas'] = Object.assign({}, TEMAS.baloes, {
    paleta: PAL_MARAVILHAS,
    hero,
    aplicar() { aplicarVars(PAL_MARAVILHAS); },
    fundo(grande = false) {
      const p = PAL(), IT = ['copas', 'ouros', 'espadas', 'paus', 'flor'], n = grande ? [[3, 62, 5, 4], [66, 6, 4, 1], [90, 44, 5, 4], [38, 84, 4, 3], [20, 18, 3, 0], [55, 60, 3, 4]] : [[-2, 16, 70, 4], [78, 38, 60, 2], [8, 70, 56, 4], [70, 80, 52, 1], [44, 52, 44, 4]];
      return `<div class="fundoB" aria-hidden="true">${n.map(([x, y, w, t], i) => `<span class="suitB" style="left:${x}%;top:${y}%;animation-delay:${-i * 6}s">${naipeSvg(IT[t], corNaipe(IT[t], p), grande ? w * innerWidth / 100 : w)}</span>`).join('')}</div>`;
    },
    cabecalho() {
      return `<header class="topoB">${hero()}
      ${quandoTxt() ? `<p class="quando">${esc(quandoTxt())}</p>` : ''}
      ${FESTA.personagem ? conversaPersonagem() : FESTA.boasVindas ? `<p class="boasvindas">${esc(FESTA.boasVindas)}</p>` : ''}</header>`;
    },
    telao() { return `<div class="heroTl">${hero()}</div><div class="caixote" aria-hidden="true"></div>`; },
    cartao() { return `<div style="max-width:300px;margin:-40px auto 0">${hero()}</div>`; },
    login() { return `<div style="max-width:220px;margin:0 auto">${hero()}</div>`; },
    vazioIcone() {
      return `<span class="bicho" style="position:relative;display:block;margin:0 auto 8px;width:56px" aria-hidden="true"><svg width="56" height="30" viewBox="-12 -12 66 24"><g fill="none" stroke="${OURO}" stroke-width="4"><circle r="8"/></g><rect x="8" y="-2" width="42" height="4.5" rx="2" fill="${OURO}"/><rect x="40" y="2" width="4.5" height="8" fill="${OURO}"/><rect x="32" y="2" width="4" height="6" fill="${OURO}"/></svg></span>`;
    },
    toque(x, y, n) { Fx.confete(x, y, 8); if (n % 3 === 0) naipes(x, y, 4); },
    festa() { Fx.vibrar([12, 40, 12]); const b = $('.acao .btn'); if (b) { const r = b.getBoundingClientRect(); naipes(r.left + r.width / 2, r.top, 12); Fx.confete(r.left + r.width / 2, r.top, 18, 1.4); } },
    novaFoto() { naipes(innerWidth / 2, innerHeight * .75, 14); Fx.confete(innerWidth / 2, innerHeight * .2, 20, 1.5); },
    ambiente(grande) { return grande ? [setInterval(() => !document.hidden && queda(), 7000), setTimeout(queda, 1500)] : []; },
    falas: ['Oi! Tira uma foto da festa pra mim?', 'Que bom que você veio!', 'Hora do chá! Tira uma foto?', 'Tira uma foto com o bolo!', 'Faz uma careta e tira foto!', 'Obrigada por vir na minha festa!']
  });
})();

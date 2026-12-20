/* Tema personalizado "Natal": Papai Noel, rena, boneco de neve, duende, pinguim, ursinho, árvore, bengala doce e montinho de neve com presentes.
   Ilustrações próprias em recorte de papel (temas/natal/img), sem personagens de terceiros (a rena não tem nariz vermelho).
   Fica fora do código principal: só carrega quando o festa.json tem "tema": "natal" e não aparece na lista de visuais.
   Personalização por família: nome da festa e pequenos detalhes (boas-vindas, frases). Estrutura em criarTemaIlustrado (index.html). */
(function () {
  PALETAS.natal = {
    nome: 'Natal', tema: 'natal', oculta: true, c: ['#C8372D', '#1F4D33', '#F2C45A', '#FFFFFF', '#8A5A35'], chao: '#FBF4E4', painel: '#FFFFFF',
    textoPainel: '#1F4D33', textoPainelSuave: '#5E7F68', brilho: false, numero: '#C8372D', botao: '#B3262E', estrela: '#F2C45A', lua: false,
    nuvem: '#E4EFE6', linha: '#1F4D33', texto: '#23402E', marinho: '#1F4D33', suave: '#5E7F68',
    agua1: '#F6F4E6', agua2: '#E7EEDC', agua3: '#BFD6B8', borda: '#E8E1CB', sombra: '31,77,51'
  };
  criarTemaIlustrado('natal', {
    movimento: 'terra', brilho: 'estrela', mascote: 'Papai Noel', icone: 'Enfeite de Natal', bicho1: 'Rena', bicho2: 'Boneco de neve',
    falas: ["Ho, ho, ho! Tira uma foto da ceia pra mim?", "Feliz Natal! Que bom que você veio!", "Tira uma foto com a árvore!", "Faz uma careta de Natal e tira foto!", "Obrigado por vir! Feliz Natal!"],
    momentos: {
      boasvindas: { botao: 'Boas-vindas', frase: 'Ho, ho, ho! Bem-vindos à nossa festa de Natal!', audios: [] },
      fotos: { botao: 'Peça fotos', frase: 'Ei! Tira foto e manda pro nosso álbum! Aponta o celular pro código!', audios: [] },
      parabens: { botao: 'Hora do brinde', frase: 'É hora do brinde! Todo mundo junto: Feliz Natal!', audios: [] },
      pescaria: { botao: 'Pescaria aberta', frase: 'A pescaria abriu! Vem buscar o seu presente!', audios: [] },
      obrigado: { botao: 'Obrigado por virem', frase: 'Obrigado por virem! Feliz Natal para todo mundo!', audios: [] }
    }
  });
})();

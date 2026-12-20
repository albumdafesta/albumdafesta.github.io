/* Tema personalizado "Ano Novo" (Réveillon): relógio da meia-noite, foguete, chapéu de festa, estrela cadente, taça de brinde (sem bebida à mostra),
   gatinho de gravata borboleta, fogos de artifício e serpentinas. Ilustrações próprias em recorte de papel (temas/reveillon/img), sem número de ano
   (o mesmo tema serve todo ano). Só carrega quando o festa.json tem "tema": "reveillon" e não aparece na lista de visuais.
   Personalização por família: nome da festa e pequenos detalhes (boas-vindas, frases). Estrutura em criarTemaIlustrado (index.html). */
(function () {
  PALETAS.reveillon = {
    nome: 'Ano Novo', tema: 'reveillon', oculta: true, c: ['#14213D', '#E0B04A', '#F3E3B3', '#C9D1DC', '#F2A7B8'], chao: '#F8F3E6', painel: '#FFFFFF',
    textoPainel: '#14213D', textoPainelSuave: '#5B6786', brilho: false, numero: '#C9962E', botao: '#1B2B52', estrela: '#E0B04A', lua: false,
    nuvem: '#E3E7F0', linha: '#C9962E', texto: '#1C2A4D', marinho: '#14213D', suave: '#5B6786',
    agua1: '#F1EFE6', agua2: '#E3E5EC', agua3: '#BCC6DB', borda: '#E8E2CF', sombra: '20,33,61'
  };
  criarTemaIlustrado('reveillon', {
    movimento: 'terra', brilho: 'estrela', mascote: 'Relógio da meia-noite', icone: 'Estrela', bicho1: 'Foguete', bicho2: 'Chapéu de festa',
    falas: ["Falta pouco pra meia-noite! Tira uma foto?", "Feliz Ano Novo! Que bom que você veio!", "Tira uma foto com os fogos!", "Faz uma careta e tira foto!", "Obrigado por vir! Feliz Ano Novo!"],
    momentos: {
      boasvindas: { botao: 'Boas-vindas', frase: 'Bem-vindos à nossa virada de ano!', audios: [] },
      fotos: { botao: 'Peça fotos', frase: 'Ei! Tira foto e manda pro nosso álbum! Aponta o celular pro código!', audios: [] },
      parabens: { botao: 'Contagem regressiva', frase: 'É hora do brinde! Vamos contar juntos: dez, nove, oito... Feliz Ano Novo!', audios: [] },
      pescaria: { botao: 'Pescaria aberta', frase: 'A pescaria abriu! Vem buscar a sua lembrancinha!', audios: [] },
      obrigado: { botao: 'Obrigado por virem', frase: 'Obrigado por virem! Feliz Ano Novo para todo mundo!', audios: [] }
    }
  });
})();

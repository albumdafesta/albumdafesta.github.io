/* Tema base "safari": ilustrações próprias (temas/safari/img, com variantes de cor em azul/ e alt/), mesma estrutura do Fundo do Mar.
   A estrutura vem de criarTemaIlustrado (index.html). Só carrega quando a festa usa uma paleta deste tema. Sem personagens de terceiros. */
criarTemaIlustrado('safari', {
  movimento: 'terra', brilho: 'folha', mascote: 'Leãozinho', icone: 'Sol', bicho1: 'Elefantinho', bicho2: 'Passarinho',
  falas: ["Rooar! Tira uma foto da festa pra mim?", "Que bom que você veio na nossa aventura!", "Tira uma foto com o bolo!", "Faz uma careta de leão e tira foto!", "Obrigado por vir na minha festa!"],
  momentos: {
    boasvindas: { botao: 'Boas-vindas', frase: 'Oi, gente! Bem-vindos à minha aventura!', audios: [] },
    fotos: { botao: 'Peça fotos', frase: 'Ei! Tira foto e manda pro meu álbum! Aponta o celular pro código!', audios: [] },
    parabens: { botao: 'Parabéns', frase: 'É hora do parabéns! Todo mundo cantando bem alto!', audios: [] },
    pescaria: { botao: 'Pescaria aberta', frase: 'A pescaria abriu! Vem buscar o seu tesouro!', audios: [] },
    obrigado: { botao: 'Obrigado por virem', frase: 'Obrigado por virem na minha festa!', audios: [] }
  }
});

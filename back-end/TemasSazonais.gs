/**
 * Temas sazonais (Natal e Ano Novo) — ativação por festa
 *
 * Arquivo à parte do back-end central: cole como um arquivo novo no MESMO projeto do Apps Script (+ > Script).
 * Usa o que já existe no Codigo.gs: CFG, registro_, salvarRegistro_, comTrava_, limpar_.
 * Não precisa de nova implantação do App da Web nem mexe nas rotas: só altera o festa.json (publico) da festa.
 *
 * As ilustrações e o código dos temas ficam em temas/natal e temas/reveillon no site, fora do código principal.
 * Uma festa só usa o tema quando este arquivo o liga nela. Os pais continuam podendo mudar nome e textos.
 *
 * Como usar (pelo editor, botão ▶ Executar):
 *  1. Edite as constantes de ">>> edite antes" logo abaixo.
 *  2. Rode aplicarTemaSazonal(). O registro de execução mostra o link para conferir.
 *  3. Para voltar ao que a festa tinha antes (tema, paleta, nome, idade, boas-vindas e missões): desfazerTemaSazonal().
 *  Rodar aplicarTemaSazonal() de novo troca de tema sem perder o "antes".
 */

const TS_TEMAS = {
  natal: {
    missoes: ['Foto da árvore de Natal', 'Foto da mesa da ceia', 'Foto dos presentes', 'Foto da família toda junta',
      'Foto de quem está com cara de quem já foi na rabanada', 'Selfie com quem está ao seu lado']
  },
  reveillon: {
    missoes: ['Foto do brinde da meia-noite', 'Foto da roupa mais combinando com a virada', 'Foto dos fogos',
      'Foto da mesa de comes e bebes', 'Foto da família toda junta', 'Selfie com quem está ao seu lado']
  }
};

// >>> edite antes de rodar aplicarTemaSazonal() ou desfazerTemaSazonal()
const TS_FESTA = '';                 // id da festa (veja em listarFestas)
const TS_TEMA = 'natal';             // natal | reveillon
const TS_NOME = '';                  // ex.: 'Família Silva' (vazio = mantém o nome; com nome, a idade some)
const TS_BOAS_VINDAS = '';           // vazio = mantém
const TS_MISSOES = null;             // null = missões do tema; [] = sem missões; ['...'] = as suas (até 12)

function aplicarTemaSazonal() {
  const tema = TS_TEMAS[TS_TEMA];
  if (!tema) throw new Error('Tema sazonal desconhecido: ' + TS_TEMA + ' (use ' + Object.keys(TS_TEMAS).join(' ou ') + ')');
  comTrava_(function () {
    const reg = registro_(), r = reg[TS_FESTA];
    if (!r) throw new Error('Festa não encontrada: ' + TS_FESTA);
    const p = r.publico;
    if (!r.antesTemaSazonal) {
      r.antesTemaSazonal = { tema: p.tema, paleta: p.paleta, aniversariante: p.aniversariante, idade: p.idade, boasVindas: p.boasVindas, missoes: p.missoes };
    }
    p.tema = TS_TEMA;
    p.paleta = 'colorida';           // a paleta vem do próprio tema
    const nome = limpar_(TS_NOME, 30);
    if (nome) { p.aniversariante = nome; p.idade = null; }
    const bv = limpar_(TS_BOAS_VINDAS, 160);
    if (bv) p.boasVindas = bv;
    const lista = TS_MISSOES === null ? tema.missoes : TS_MISSOES;
    p.missoes = lista.slice(0, 12).map(function (m) { return limpar_(m, 80); }).filter(Boolean);
    salvarRegistro_(reg);
    try { CacheService.getScriptCache().remove('f:' + TS_FESTA); } catch (x) {}   // a rota "festa" lê do cache por até 6 h
    Logger.log(TS_FESTA + ': tema ' + p.tema + ', nome "' + p.aniversariante + '", ' + p.missoes.length + ' missões. Conferir: ' + CFG.SITE + '/?f=' + encodeURIComponent(TS_FESTA));
  });
}

function desfazerTemaSazonal() {
  comTrava_(function () {
    const reg = registro_(), r = reg[TS_FESTA];
    if (!r || !r.antesTemaSazonal) throw new Error('Esta festa não tem tema sazonal para desfazer: ' + TS_FESTA);
    const antes = r.antesTemaSazonal;
    Object.keys(antes).forEach(function (k) { if (antes[k] === undefined) delete r.publico[k]; else r.publico[k] = antes[k]; });
    delete r.antesTemaSazonal;
    salvarRegistro_(reg);
    try { CacheService.getScriptCache().remove('f:' + TS_FESTA); } catch (x) {}
    Logger.log(TS_FESTA + ': voltou ao tema ' + r.publico.tema + ' e ao nome "' + r.publico.aniversariante + '"');
  });
}

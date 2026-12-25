'use strict';
/* Dados do episódio. Aqui está a DEMONSTRAÇÃO da cidade: sem narração, cada tomada começa no segundo indicado.
   Num episódio de verdade: tire "livre", preencha número, carimbo, duração e a hora de cada palavra, e em
   cenas.js use a frase da narração no lugar do segundo. */
const EP = {
  nome: 'duck-cidade',
  numero: 'demo',
  livre: true,
  carimbo: 'CIDADE DO DUCK',
  duracao: 42,
  placas: { 12: ['REGRA|DO DIA', '#f4efe8', '#b81c18'] }, // troca de placas só deste episódio: número: [texto|linha, fundo, tinta]
  destaque: /PROIBIDO|PAGUE|MULTA/,
  palavras: []
};

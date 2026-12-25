'use strict';
/* Dados do episódio. Aqui está a DEMONSTRAÇÃO do ritmo na cidade do Duck: sem narração, só legenda, cama de som e efeitos.
   Num episódio de verdade: preencha número, duração, lugar principal, marcador e a hora de cada palavra,
   e em cenas.js use a frase da narração no lugar do segundo. */
const EP = {
  nome: 'duck-cidade',
  numero: 'demo',
  duracao: 30,
  lugar: 'pedagio', // lugar principal: diferente do episódio anterior
  marcador: { titulo: 'VOCÊ DEVE', valores: [[0, 'R$ 5'], [1.6, 'R$ 50'], [12, 'R$ 500'], [24.2, 'R$ 9.999']] }, // placa no cenário
  efeitos: [[21, 'tensao'], [24, 'impacto']],
  destaque: /COBRA|PAGA|DEVE/,
  palavras: [[0.05,"Nessa"], [0.26,"cidade,"], [0.48,"cada"], [0.7,"passo"], [0.91,"é"], [1.12,"cobrado,"], [1.34,"e"], [1.56,"quem"], [1.77,"não"], [1.98,"paga"], [2.2,"fica"], [2.41,"preso"], [2.63,"aqui."], [3.05,"A"], [3.58,"praça"], [4.12,"cobra"], [4.65,"pedágio."], [5.19,"O"], [5.72,"guichê"], [6.26,"cobra"], [6.79,"a"], [7.33,"fila."], [7.86,"A"], [8.4,"padaria"], [8.93,"cobra"], [9.47,"o"], [10,"cheiro."], [10.54,"Em"], [11.07,"casa,"], [11.61,"minha"], [12.14,"mãe"], [12.67,"conta"], [13.21,"moedas."], [13.74,"O"], [14.28,"prefeito"], [14.81,"ri"], [15.35,"de"], [15.88,"tudo."], [16.42,"O"], [16.95,"mercado"], [17.49,"cobra"], [18.02,"até"], [18.56,"olhar."], [19.09,"De"], [19.63,"noite,"], [20.16,"a"], [20.69,"viatura"], [21.23,"procura"], [21.76,"quem"], [22.3,"deve."], [22.83,"O"], [23.37,"fiscal"], [23.9,"apontou"], [24.44,"pra"], [24.97,"mim."], [25.51,"Agora"], [26.04,"eu"], [26.58,"subi,"], [27.11,"e"], [27.65,"não"], [28.18,"vou"], [28.72,"pagar."]]
};
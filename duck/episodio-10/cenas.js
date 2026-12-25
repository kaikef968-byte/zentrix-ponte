'use strict';
/* Episódio 10, NÃO CORTE O FIO: às nove da noite os fios das costas puxam todo mundo pra fila da cobrança. */

LUGARES.torre = (b, r) => { // o topo da torre do olho: laje, parapeito, o relógio e o olho gigante
  b.mat(0x5c5a60, CONCRETO, 0.1).cx(0, -0.5, -2, 34, 1, 22, 0.05, 1).cx(0, 1, -12.6, 34, 2, 1, 0.08, 1); for (const s of [-1, 1]) b.mat(0x4a4a52, CONCRETO, 0.08).cx(s * 16.6, 1, -2, 0.9, 2, 22, 0.08, 1);
  b.mat(0x8f8c8f, CONCRETO, 0.06).cx(0, 15, -17, 18, 32, 5, 0.1, 1).mat(PRETO, PLASTICO, 0.4).cx(0, 31.6, -16.6, 20, 1.4, 6.6, 0.1, 1);
  b.mat(PRETO, PLASTICO, 0.4).em(M.de(M.t(0, 19, -14.4), M.rx(PI / 2)), q => q.cil(6.2, 6.2, 0.5, 34)).mat(0xf4efe8, PLASTICO, 0.4, 0, 0.5).em(M.de(M.t(0, 19, -14.0), M.rx(PI / 2)), q => q.cil(5.4, 5.4, 0.4, 34));
  b.mat(BRASA, PLASTICO, 0.6, 0, 0.6).em(M.de(M.t(0, 19, -13.6), M.rx(PI / 2)), q => q.cil(2.4, 2.4, 0.4, 28)).mat(PRETO, PLASTICO, 0.8).em(M.de(M.t(0, 19, -13.3), M.rx(PI / 2)), q => q.cil(1.1, 1.1, 0.4, 22));
  placa(b, 29, 1.2, M.t(0, 27.4, -14.2), 0.6); placa(b, 24, 1.0, M.t(-7, 6, -14.2), 0.3); placa(b, 3, 1.0, M.t(7, 6, -14.2), 0.3);
  for (const s of [-1, 1]) { corrente(b, s * 7, -9, s * 14, -9, 3); bandeira(b, s * 11, 20, -13.6, 2.6, 9); }
  b.em(M.t(0, -24, 0), q => { for (let i = 0; i < 22; i++) { const x = -60 + (i % 11) * 12 + r() * 3; torre(q, x, (i > 10 ? -70 : -38) - r() * 10, 8, 20 + r() * 26, CINZA[i % 5]); } });
};

function montarDoEpisodio() {
  faz('fio', b => b.mat(0xffe2a8, JANELA, 0.3, 0, 1.7).cx(0, 0.5, 0, 0.11, 1, 0.11, 0.02, 1));
  faz('relogio', b => { b.mat(PRETO, PLASTICO, 0.4).em(M.rx(PI / 2), q => q.cil(3, 3, 0.4, 32)).mat(0xf4efe8, PLASTICO, 0.3, 0, 0.6).em(M.de(M.t(0, 0, 0.25), M.rx(PI / 2)), q => q.cil(2.6, 2.6, 0.3, 32)).mat(PRETO, PLASTICO, 0.4).cx(-0.85, 0, 0.55, 1.8, 0.3, 0.1, 0.03, 1).cx(0, 1.05, 0.55, 0.22, 2.2, 0.1, 0.03, 1).mat(BRASA, PLASTICO, 0.5).bola(0, 0, 0.6, 0.28, 0.28, 0.18, 8); });
  const tes = (b, c, lamina) => { for (const s of [-1, 1]) b.em(M.rz(s * 0.32), q => q.mat(lamina, PLASTICO, 0.9, 0, 0.25).cx(0, 0.75, s * 0.06, 0.26, 1.7, 0.1, 0.05, 1).mat(c, PLASTICO, 0.6).cx(s * -0.05, -0.55, 0, 0.62, 0.8, 0.2, 0.2, 2).mat(PRETO, PLASTICO, 0.4).cx(s * -0.05, -0.55, 0.12, 0.26, 0.42, 0.04, 0.02, 1)); };
  faz('tesoura', b => tes(b, BRASA, 0xd8d8e0)); faz('tesourona', b => tes(b, 0xe8c27a, 0xf0d890));
  faz('alavanca', b => { b.mat(0x3a3c44, PLASTICO, 0.7).cx(0, 1.2, 0, 3.6, 2.4, 2.4, 0.2, 2).mat(BRASA, LISTRA, 0.3).cx(0, 0.4, 1.25, 3.4, 0.6, 0.1, 0.02, 1).mat(METAL, PLASTICO, 0.8).em(M.de(M.t(0, 2.2, 0), M.rz(-0.35)), q => q.cx(0, 2.2, 0, 0.4, 4.4, 0.4, 0.1, 2).mat(BRASA, PLASTICO, 0.8, 0, 0.5).bola(0, 4.6, 0, 0.75, 0.75, 0.75, 14)); });
  faz('nuvem', b => { b.mat(0x8a7078, NUVEM, 0.02, 0, 0.12); for (const [x, y, q] of [[0, 0, 2.4], [2.6, -0.4, 1.8], [-2.6, -0.3, 2], [1.1, 1, 1.7], [-1.2, 0.9, 1.6]]) b.bola(x, y, 0, q, q * 0.7, q * 0.7, 14); });
  faz('sinal13', b => { b.mat(PRETO, PLASTICO, 0.5).cx(0, 3.6, -0.3, 0.4, 7.2, 0.4, 0.06, 1); placa(b, 24, 0.95, M.t(0, 7.4, 0), 0.4); });
  produto = (b, m, i) => b.em(m, q => tes(q, 0xe8c27a, 0xf0d890));
}

// ---------- atores do episódio ----------
const Puxa = (x, z, comp = 40) => Fio(x, 6, z - 0.9, comp); // o fio nas costas de quem está no chão
const Frouxo = (x, z) => [Fio(x, 5.6, z - 1, 5.6, PI - 0.1), Fio(x - 0.5, 0.15, z - 1.2, 5, PI / 2)]; // o fio do Duck, caído no chão
const FILA = (y, x0 = -5, n = 5, z = -3) => [...Array(n)].flatMap((_, i) => Voa(POVO[(i * 3) % 8], x0 + i * 2.6, y + (i % 2) * 1.4, z - (i % 3) * 2.4, 0));
const Relogio = (x, y, z, s = 1) => Ob('relogio', x, y, z, 0, s);
const Tes = (x, y, z, s = 1, n = 'tesoura') => por(n, M.t(x, y, z), M.rz(0.3 * Math.sin(TT * 5)), M.s(s));
const NaTorre = () => [Fio(-9, 8, -10, 30, -0.5), Fio(9, 8, -10, 30, 0.5), Fio(-4, 9, -11, 30, -0.2), Fio(5, 9, -11, 30, 0.25)];

const TOMADAS = [
  // ---- abertura: os fios levantam a fila inteira ----
  [0, abertura({ lugar: 'avenida', camera: 'lance', pose: 'livre', clima: 'noite', x: -2.6, z: 4, giro: PI - 0.7, alvo: [0, 7.4, -1],
    duck: () => ({ bD: [1.5, 0.55], inclina: 0.05 }),
    regra: (t, k) => { TT = t; const y = 1 + 6 * suave(0, 0.7, k); return [...Voa('bia', 0.6, 1 + 2.6 * suave(0, 0.7, k), 3.2, -0.4), ...Voa('g1', -5.6, y, -3, 0.2), ...Voa('c1', -1.6, y + 1.6, -7, 0), ...Voa('g2', 3.4, y + 0.6, -5, -0.2), ...Voa('g3', 6.6, y + 2, -9, -0.3), Puxa(-2.6, 4), Relogio(5.4, 13.6, -4, 0.85), Ob('sinal13', 6.8, 0, -1, -0.4, 0.85), Mk(-5.4, 0.5, 0.25, 0.9)]; } })],

  cena('O relógio da torre', 'avenida', ['ceu', 0, -14, 14], () => [Relogio(0, 16, -12, 1.7), ...passantes(TT)], { clima: 'noite' }),
  cena('Todos os fios', 'avenida', ['geral', 0, -4], () => [...filaDe(TT, -3.4, -10, 3), ...filaDe(TT, 3.4, -10, 3), ...[-3.4, 3.4].flatMap(x => [0, 1, 2].map(i => Puxa(x, -10 + i * 3.1))), Puxa(0, 1), Du(0, 1, Po('assustado'))], { clima: 'noite', treme: 0.06 }),
  cena('A fila inteira', 'avenida', ['baixo', 0, -5, 11], () => [...FILA(6 + 3 * suave(0, 1, KK)), Du(-3.8, 3, { ...Po('assustado'), giro: PI - 0.6 })], { clima: 'noite' }),
  cena('Eu segurei a', 'avenida', ['medio', 1, 0], () => [...Voa('bia', 2.4, 3.2, 0, -0.5), Du(-0.6, 0.4, { giro: 0.5, bD: [1.9, 0.5], inclina: -0.1, sobr: 0.9, triste: 1 }), Puxa(-0.6, 0.4)], { clima: 'noite' }),
  cena('O fio dela', 'avenida', ['baixo', 2, 0, 9], () => [...Voa('bia', 2, 4 + 2 * KK, 0, -0.3), Du(-0.8, 0.6, { giro: 0.6, bD: [2.4, 0.4], triste: 1, susto: 1 })], { clima: 'noite', treme: 0.08 }),
  cena('Do lado, a', 'avenida', ['medio', 2, -1], () => [Ob('sinal13', 3.4, 0, -1.4, -0.2, 1.1), Du(-1.2, 1, { ...Po('congelado'), giro: 0.5 }), ...Voa('bia', 0.4, 4, -0.6, 0.2)], { clima: 'noite' }),

  cena('Todo fio da', 'avenida', ['geral', 0, -14, 15], () => [...[-6, -3, 0, 3, 6].map((x, i) => Fio(x, 6, -8 - i % 3 * 4, 60, x * 0.012)), ...FILA(14, -6, 5, -16), dirigivel(TT, -7, 30, -40)], { clima: 'noite' }),
  cena('Às nove, todo', 'avenida', ['geral', 0, -6, 10], () => [...FILA(4 + 7 * KK), ...FILA(8 + 6 * KK, -4, 4, -11), Relogio(5, 15, -6, 0.9)], { clima: 'noite' }),
  cena('Depois, o fio', 'casa', ['medio', 0, 0], () => [...Deita('g1', 2.6, 1.6, 0), ...Deita('c2', 4, 4.4, -4), Fio(1, 1.6, -0.9, 22, 0.2), Fio(2.4, 4.4, -4.9, 22, 0.25)]),
  cena('Cortar o próprio', 'avenida', ['medio', 0, -1], () => [Ob('sinal13', 3, 0, -1.6, -0.2, 1.1), Tes(-0.6, 7.4, 1, 1.6), ...Pe('fiscal', -3.4, -1, 'dedferoz', 'triste', 0.4)], { clima: 'tarde' }),
  cena('Quem tenta cortar', 'praca', ['medio', 0, -1], () => [...Pe('g1', -2.6, 0, 'tremer', 'susto', 0.3), Puxa(-2.6, 0), Tes(-1.4, 6, 1.2, 0.9), ...Pe('fiscal', 2.6, -0.4, 'dedferoz', 'triste', -0.6), por('conta', M.t(0.6, 6, -0.6))]),
  cena('As câmeras filmam', 'avenida', ['baixo', 0, -3, 10], () => [...vigias(TT, [0, 6, 2]), Tes(0, 6.4, 2, 1.4), Ob('viatura', -3.4, 0, -9, 0.2, 0.8), Du(0, 2, Po('encolhido'))], { clima: 'noite' }),

  cena('O prefeito vende', 'loja', ['medio', 0, -1], () => [...Pe('prefeito', -2.2, -1, 'festa', 'riso', 0.2), Tes(1.8, 7, 1, 1.5, 'tesourona'), ...moedas(TT, -2, 14, 0, 6, 2)]),
  cena('A tesoura oficial', 'loja', ['perto', 0, 0, 8], () => [Tes(0, 8, 1, 2.4, 'tesourona'), Ob('preco', 3.6, 0, -2, -0.2, 0.9), ...moedas(TT, 0, 14, -2, 5, 3)]),
  cena('Ninguém da minha', 'casa', ['medio', 0, -0.5], () => { const L = Pe('mae', 2.8, -1, 'chorar', 'triste', -0.4); return [...L, ...choro(L, TT), por('mesa', M.t(0, 0, 1.4)), ...[0, 1].map(i => Ob('moeda', -0.6 + i, 3.9, 1.6)), ...Pe('bia', -3.4, 0, 'parado', 'triste', 0.4), Du(0, -2, { triste: 1 })]; }),
  cena('Ele lucra moeda', 'telhado', ['baixo', 0, -2, 9], () => [...Pe('prefeito', 0, -1, 'festa', 'riso'), ...moedas(TT, 0, 17, -1, 14, 4)], { clima: 'noite' }),
  cena('O dirigível dele', 'praca', ['ceu', -3, -22, 24], () => [dirigivel(TT, -6, 26, -30), ...FILA(10, -8, 4, -18)], { clima: 'noite' }),
  cena('A placa da', 'avenida', ['medio', 1.6, -2], () => [Ob('redonda', 4, 0, -4, -0.2, 0.9), Ob('regra', -2, 0, -3, 0.2), ...Pe('c4', 2.6, 0, 'parado', 'triste', -0.3, 0, { cab: [0.25, 0, 0] })]),

  cena('Meu fio nasceu', 'praca', ['medio', 0, 0], () => [...Frouxo(0, 1), Du(0, 1, { triste: 1, cab: [0.25, 0.1, 0] })]),
  cena('Eu fico no', 'praca', ['geral', 0, -2, 10], () => [...FILA(7 + 2 * KK), ...Frouxo(0, 3), Du(0, 3, { cab: [-0.4, 0, 0] })], { clima: 'noite' }),
  cena('Na escola, os', 'sala', ['medio', 0, 0], () => [...Pe('rafa', -3.6, -1, 'apontar', 'riso', 0.6), ...Pe('menino', 3.6, -1, 'rir', 'riso', -0.6), por('carteira', M.t(0, 0, 2.4)), Du(0, 0, { triste: 1 }), ...Frouxo(0, 0)]),
  cena('Eles riem quando', 'sala', ['alto', 0, -1, 6], () => [...Voa('rafa', -5, 6, -2, 0.3, 'rir', 'riso'), ...Voa('c2', 0.4, 8, -4, 0, 'rir', 'riso'), ...Voa('menino', 5, 5.6, -1, -0.3, 'rir', 'riso'), por('carteira', M.t(-4, 0, 1)), por('carteira', M.t(4, 0, 1)), Du(0, 2)]),
  cena('Eu continuo sentado,', 'sala', ['baixo', 0, 0, 8], () => [...Voa('rafa', -3.4, 7, -3, 0.2), ...Voa('c1', 3.4, 9, -4, -0.2), por('carteira', M.t(0, 0, 3)), Du(0, 0.6, { cab: [-0.35, 0.2, 0], triste: 1 })]),
  cena('Em casa, minha', 'casa', ['geral', 0, 0, 9], () => [...Voa('mae', -1, 4 + 3 * KK, -1, 0.2, 'parado', 'triste'), ...Voa('bia', 1.6, 5 + 3 * KK, 0, -0.3), Du(-5, 2, { cab: [-0.3, 0.3, 0], triste: 1 })]),

  cena('Eu espero na', 'porta' in LUGARES ? 'porta' : 'casa', ['medio', -1, 0], () => [Du(-1.6, 1, { cab: [-0.3, 0, 0], giro: 0.3, ...Po('livre'), triste: 1 }), ...Voa('mae', 3.4, 9 - 6 * suave(0, 1, KK), -2, -0.3, 'parado', 'sorriso')]),
  cena('A Bia odeia', 'quarto', ['medio', 0, 0], () => [...Pe('bia', 0, 1, 'tremer', 'triste'), Fio(0, 4, 0.1, 30, 0.1 + 0.05 * Math.sin(TT * 20))], { treme: 0.05 }),
  cena('Ela segura minha', 'quarto', ['perto', 0, 0, 5.6], () => [...Pe('bia', 1.4, 0.6, 'parado', 'triste', -0.5, 0, { bE: [1.3, -0.1] }), Du(-1.4, 0, { giro: 0.6, bD: [1.0, 0.3] }), Relogio(-4.6, 9.4, -5, 0.5)]),
  cena('Ela pede pra', 'quarto', ['medio', 0, 0, 6], () => [...Pe('bia', 1.6, 0.4, 'chorar', 'triste', -0.6), Du(-1.2, 0.2, { giro: 0.7, bD: [1.3, 0.2], inclina: 0.14, sobr: 0.8 }), Puxa(1.6, 0.4)]),
  cena('Numa noite, o', 'quarto', ['geral', 0, 0, 8], () => [...Pe('bia', 2, 0, 'tremer', 'susto', -0.3), Fio(2, 4, -0.9, 30, 0.5 * Math.sin(TT * 9)), Du(-3, 1, { ...Po('assustado'), giro: 0.5 })], { clima: 'noite', treme: 0.1 }),
  cena('Ele puxou ela', 'avenida', ['baixo', 1, -2, 10], () => [...Voa('bia', 2, 2 + 9 * KK * KK, -2), Du(-2, 2, { ...Po('assustado'), giro: PI - 0.4 }), Relogio(-5, 14, -5, 0.8)], { clima: 'noite' }),

  cena('Ela gritou meu', 'avenida', ['ceu', 0, -6, 15], () => [...Voa('bia', 0, 10 + 7 * KK, -6, 0, 'tremer', 'susto'), ...[-5, 5].map(x => Fio(x, 8, -12, 50))], { clima: 'noite' }),
  cena('Eu corri atrás,', 'avenida', ['medio', 0, -2], () => [Du(0, 3 - 8 * KK, { giro: PI, ...Po('corre'), bD: [2.6, 0.2], y: 1.6 * Math.abs(Math.sin(TT * 7)) }), ...Voa('bia', 1, 11 + 3 * KK, -12)], { clima: 'noite' }),
  cena('Meu fio frouxo', 'avenida', ['perto', 0, 1, 3], () => [...Frouxo(0, 2), Du(0, 2, { triste: 1, y: 0.25 * Math.abs(Math.sin(TT * 9)) })], { clima: 'noite' }),
  cena('Ela sumiu nas', 'telhado', ['ceu', 0, -18, 16], () => [Ob('nuvem', -2 + KK, 18, -20, 0, 1.6), Ob('nuvem', 5 - KK, 15, -18, 0, 1.2), ...Voa('bia', 0, 13 + 5 * KK, -22), Fio(0, 17, -23, 40)], { clima: 'noite' }),
  cena('Minha mãe chorou', 'prefeitura', ['medio', 0, -2], () => { const L = Pe('mae', -1, -1, 'chorar', 'triste', 0.2); return [...L, ...choro(L, TT), Du(2.8, 0.6, { giro: -0.6, triste: 1 })]; }, { clima: 'noite' }),
  cena('O guarda apontou', 'prefeitura', ['medio', 0, -1], () => [...Pe('fiscal', 2.8, -1.4, 'dedferoz', 'triste', -0.7), Ob('preco', -3.4, 0, -3, 0.3, 0.9), ...Pe('mae', -1, 0.4, 'chorar', 'triste', 0.7)]),

  cena('Pra reclamar, precisava', 'guiche', ['geral', 0, -3, 8], () => [...Pe('diretora', 0, -7.4, 'cruzar', 'triste', 0, 0.6), ...Pe('mae', -2, 0, 'falar', 'triste', 2.8), por('conta', M.t(3.4, 5, 0))]),
  cena('Eu olhei pro', 'praca', ['alto', 0, 1, 2], () => [...Frouxo(0, 1.4), Du(0, 0.4, { cab: [0.5, 0, 0], sobr: 0.6 })]),
  cena('Na noite seguinte,', 'quarto', ['perto', 0, 0, 6], () => [Du(0, 0, { bD: [1.5, -0.3], bE: [1.4, -0.3], cab: [0.25, 0, 0], sobr: 0.8 }), Fio(0.6, 5.6, 2, 4, 1.1), estalos(TT, 0, 6, 2.4, 0.5)[0]], { clima: 'noite' }),
  cena('Peguei a tesoura', 'padaria', ['medio', 0, 0], () => [Du(-1, 0.6, { bD: [1.9, 0.2], boca: 0.4 }), Tes(1.6, 8.6, 1.4, 1.1), ...Pe('padeira', 2.6, -3, 'falar', 'sorriso', -0.5)]),
  cena('Esperei o relógio', 'avenida', ['medio', 0, -1, 8], () => [Relogio(2.4, 12, -4, 1), Du(-1.6, 1, { ...Po('segredo'), cab: [-0.3, 0.3, 0] }), Tes(0.4, 5.4, 1.8, 0.8)], { clima: 'noite' }),
  cena('Quando os fios', 'avenida', ['medio', 0, -1, 9], () => [...Voa('g1', 1.8, 5 + 2 * KK, -1, -0.3), Du(-0.6, 0.6, { giro: 0.5, bD: [2.8, 0.1], y: 3 * suave(0.3, 1, KK), susto: 1 })], { clima: 'noite' }),

  cena('Subi pendurado, balançando', 'avenida', ['alto', 0, -6, 9], () => [Du(2 * Math.sin(TT * 3), -4, { y: 9 + 2 * KK, ginga: 0.25 * Math.sin(TT * 3), bD: [2.9, 0.1], pE: 0.4, pD: -0.3 }), Fio(2 * Math.sin(TT * 3), 17 + 2 * KK, -4.9), ...passantes(TT)], { clima: 'noite' }),
  cena('Passei pela prefeitura', 'prefeitura', ['alto', 0, -6, 6], () => [Du(-4 + 8 * KK, 0, { y: 8, bD: [2.9, 0.1], pE: 0.5, pD: -0.4 }), Fio(-4 + 8 * KK, 16, -0.9)], { clima: 'noite' }),
  cena('As câmeras giraram', 'avenida', ['baixo', 0, -3, 11], () => [...vigias(TT, [0, 12, 0]), Du(0, -1, { y: 7 + 2 * KK, bD: [2.9, 0.1], susto: 1 }), Fio(0, 15 + 2 * KK, -1.9)], { clima: 'noite' }),
  cena('O dirigível piscou', 'telhado', ['medio', 0, -2, 11], () => [dirigivel(TT, -4, 15, -16, 0.6), Du(1.4, 1, { y: 5, bD: [2.9, 0.1], ...Po('assustado') }), Fio(1.4, 13, 0.1)], { clima: 'noite' }),
  cena('Continuei subindo, fio', 'telhado', ['ceu', 0, -10, 12], () => [Du(-3 + 6 * suave(0.3, 0.7, KK), -8, { y: 6 + 8 * KK, bD: [2.9, 0.1], giro: PI }), Fio(-3, 8, -9), Fio(3, 8, -9)], { clima: 'noite' }),
  cena('No topo da', 'torre', ['geral', 0, -4, 10], () => [...NaTorre(), ...Voa('bia', 3, 5, -5, -0.2), Du(-4, 2, { giro: PI - 0.7, y: 0.4, ...Po('assustado') })]),

  cena('Ela estava pendurada', 'torre', ['medio', 0, -4, 9], () => [...Voa('bia', 0, 5, -3), ...Voa('g2', -4, 6, -5, 0.2), ...Voa('c3', 4, 5.4, -5, -0.2)]),
  cena('Todos balançavam igual', 'torre', ['geral', 0, -4, 9], () => [-7.5, -3.8, 0, 3.8, 7.5].flatMap((x, i) => Voa(POVO[i], x + 0.8 * Math.sin(TT * 2 + i), 4 + (i % 2) * 2, -5, 0))),
  cena('O prefeito segurava', 'torre', ['medio', 0, -2, 7], () => [Ob('alavanca', 1.4, 0, -1), ...Pe('prefeito', -2, -1.6, 'apontar', 'riso', 0.6), Fio(1.4, 4, -2, 30, -0.3), Fio(1.4, 4, -2, 30, 0.3), Fio(1.4, 4, -2, 30, 0)]),
  cena('Cada puxão fazia', 'torre', ['medio', 0, -1, 6], () => [...moedas(TT, 1.6, 13, 0, 12, 1.4), ...Pe('prefeito', -1, -1.4, 'festa', 'riso', 0.4), Ob('alavanca', 2.6, 0, -0.6)]),
  cena('Ele riu quando', 'torre', ['perto', -1, -1], () => [...Pe('prefeito', -1, -1, 'rir', 'riso', 0.2), ...Frouxo(3.6, 1)]),
  cena('Falou que defeituoso', 'torre', ['medio', 0, 0, 6.6], () => [...Pe('prefeito', 2.6, -1.4, 'dedferoz', 'riso', -0.7), Du(-2.2, 1, { giro: 0.7, sobr: 0.9 }), ...Frouxo(-2.2, 1)]),

  cena('Aí eu vi', 'torre', ['perto', 0.6, -2, 6.8], () => [...Pe('prefeito', 0.6, -1.4, 'rir', 'riso', PI), Fio(0.6, 6.8, -0.4, 30, -0.25)]),
  cena('O fio dele', 'torre', ['medio', 0, -2, 7], () => [...Pe('prefeito', -2, -2, 'apontar', 'riso', PI - 0.4), Ob('alavanca', 2.4, 0, -1.6), Fio(-1.8, 7, -1, 5.4, -2.2), estalos(TT, -1.8, 7, -0.8, 0.6)[0]]),
  cena('Balancei até alcançar', 'torre', ['medio', 0, -1, 6], () => [...Pe('prefeito', 1.6, -2.4, 'rir', 'riso', 0.1), Du(-3.6 + 3.4 * suave(0, 1, KK), 0.4 - 2.4 * suave(0, 1, KK), { giro: 2.4, y: 1.4 * Math.sin(PI * KK), bD: [1.6, 0.2] }), Tes(-1, 5.4, 0, 0.8)]),
  cena('A Bia segurou', 'torre', ['perto', 0, 0, 6], () => [...Pe('bia', -1.8, 0.4, 'parado', 'triste', 0.7, 0, { bD: [1.4, 0.1] }), Du(0.6, 0, { giro: -0.3, sobr: 0.8, bD: [1.5, 0.2] }), Tes(1.8, 6.4, 1.8, 0.8)]),
  cena('Cortei o fio', 'torre', ['perto', 0.4, -1, 7], () => [...Pe('prefeito', 1.6, -2, 'tremer', 'susto', PI - 0.5), Tes(0.2, 7.2, -0.2, 1.3), ...estalos(TT, 0.4, 7.2, 0, 1.1)], { treme: 0.12 }),
  cena('Ele despencou gritando', 'avenida', ['baixo', 0, -5, 11.5], () => [...Pe('prefeito', 0, -5, 'tremer', 'susto', 0, 15 - 13 * KK * KK), Fio(0, 20 - 13 * KK * KK, -6, 4), ...filaDe(TT, -4, -9, 3), ...filaDe(TT, 4, -9, 3)], { clima: 'noite' }),

  cena('Caiu sentado no', 'praca', ['medio', 0, -1, 4], () => [...Pe('prefeito', 0, -1, 'parado', 'susto', 0, -2.2, { pE: 1.55, pD: 1.55 }), ...Pe('g1', -3.8, -1.6, 'cruzar', 'triste', 0.5), ...Pe('g2', 3.8, -1.6, 'rir', 'riso', -0.5), ...poeira(KK * 1.4, 0, 0.3, -1)]),
  cena('A alavanca ficou', 'torre', ['perto', 0, 0, 4.6], () => [Ob('alavanca', 0, 0, -0.5), Du(-2.6, 0.4, { giro: 0.8, bD: [1.4, 0.3], sobr: 0.8, ginga: 0.04 * Math.sin(TT * 30) })], { treme: 0.1 }),
  cena('Eu e a Bia seguramos', 'torre', ['medio', 0, 0, 5.6], () => [Ob('alavanca', 0, 0, -0.6), Du(-2.8, 0.6, { giro: 0.8, bD: [1.5, 0.2], boca: 0.3 }), ...Pe('bia', 2.6, 0.6, 'parado', 'sorriso', -0.8, 0, { bE: [1.5, 0.1], bD: [1.5, 0.1] })]),
  cena('Descemos a cidade', 'avenida', ['geral', 0, -6, 9], () => [...FILA(8 * (1 - suave(0, 1, KK))), ...FILA(12 * (1 - suave(0, 1, KK)) + 1, -4, 4, -11)], { clima: 'tarde' }),
  cena('Ninguém caiu e', 'avenida', ['geral', 0, -3], () => [...povo(TT, [[-4.4, -4], [-1.6, -6], [1.6, -6], [4.4, -4]], 'festa', 'riso', [0, 6]), Du(0, 0, Po('aceno')), ...Pe('bia', 2.8, 1, 'festa', 'riso', 0)], { clima: 'tarde' }),
  cena('O prefeito ficou', 'praca', ['medio', 1, -2], () => [...filaDe(TT, -3.6, -6, 2), ...Pe('prefeito', 0.6, -2.6, 'chorar', 'triste'), Puxa(0.6, -2.6), Ob('preco', 4.4, 0, -3, -0.3, 0.9)]),

  cena('Hoje, a alavanca', 'avenida', ['medio', 0, -1, 5], () => [Ob('alavanca', 0, 0, -0.6), ...povo(TT, [[-3.6, 0, 'g1'], [3.6, 0, 'c2'], [-2, -3.6, 'padeira'], [2.2, -3.6, 'g3']], 'parado', 'sorriso', [0, 1])]),
  cena('Às nove, ninguém', 'avenida', ['geral', 0, -4], () => [...povo(TT, [[-4.6, -3], [-1.8, -5], [1.8, -5], [4.6, -3]], 'festa', 'riso', [0, 6]), Relogio(0, 14, -8, 1.1)], { clima: 'noite' }),
  cena('Meu fio continua', 'telhado', ['medio', 0, 0, 6], () => [...Frouxo(0, 0.6), Du(0, 0.6, { giro: 0.2, boca: 0.3 })], { clima: 'tarde' }),
  cena('A Bia fica', 'quarto', ['medio', 0, 0, 6], () => [...Pe('bia', 1.8, 0.4, 'parado', 'sorriso', -0.4), Du(-1.4, 0.2, { giro: 0.4, boca: 0.3 }), Relogio(-4.4, 10, -5, 0.6)], { clima: 'noite' }),
  cena('Me chamavam de', 'sala', ['perto', 0, 0], () => [Du(0, 0, { cab: [0.14, 0, 0] }), ...Frouxo(0, 0), ...Pe('rafa', -3.2, -2, 'cruzar', 'triste', 0.4)]),
  cena('Mas foi o', 'torre', ['baixo', 0, -1, 8], () => [Du(0, 0.6, Po('desafio')), ...Frouxo(0, 0.6), ...Pe('bia', 3, 0, 'festa', 'riso', -0.3), ...povo(TT, [[-6, -5], [-3.4, -7], [3.4, -7], [6, -5]], 'aplaudir', 'riso', [0, 4])])
];

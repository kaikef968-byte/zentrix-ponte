'use strict';
/* Episódio 12, NÃO SUBA UM ANDAR: a cidade mora na torre da prefeitura e subir um degrau é crime. */

// o Rafa de uniforme de cobrador
TIPOS.rafag = { camisa: 0xf07818, calca: 0x2a3444, cabelo: 0xd9a23c, pele: 0xf0b98a, bone: 0xf07818, colete: 1, esc: 0.9 };

LUGARES.porao = (b, r) => { // o porão embaixo do andar um: as catracas ligadas e a máquina de contar moeda
  salaFechada(b, r, 0x4a2c28, TIJOLO, 0x33302e);
  b.mat(0x2c2c34, PLASTICO, 0.7).cx(0, 6, -7.4, 12, 11, 2.6, 0.3, 3).mat(PRETO, PLASTICO, 0.4).cx(0, 8.6, -5.95, 8, 3, 0.2, 0.1, 2).cx(0, 2.4, -5.9, 5, 1.2, 0.3, 0.1, 2).mat(METAL, PLASTICO, 0.8);
  for (const [x, q] of [[-4.2, 1.3], [-1.6, 0.9], [4.3, 1.2]]) b.em(M.de(M.t(x, 4.8, -5.9), M.rx(PI / 2)), e => e.cil(q, q, 0.4, 14));
  b.mat(0xd8a438, PLASTICO, 0.9, 0, 0.35); for (let i = 0; i < 40; i++) b.em(M.de(M.t(-3 + r() * 6, 0.2 + r() * 1.2, -4.6 + r() * 1.6), M.rx(r() - 0.5)), e => e.cil(0.55, 0.55, 0.18, 12));
  b.mat(BRASA, JANELA, 0.3, 0, 2); for (let i = 0; i < 5; i++) b.bola(-4 + i * 2, 11.9, -6.4, 0.32, 0.32, 0.32, 8);
  b.mat(0x101014, PLASTICO, 0.3); for (const s of [-1, 1]) { cano(b, [s * 6, 8, -7], [s * 13, 18, -8], 0.3); cano(b, [s * 3, 11, -7.4], [s * 8, 26, -8.4], 0.22); catraca(b, s * 9.6, -4, 4); }
  placa(b, 29, 0.8, M.t(0, 15, -8.3), 0.5);
};
LUGARES.fardas = (b, r) => { // a sala atrás da cabine: fardas de cobrador penduradas
  salaFechada(b, r, 0x6a686e, CONCRETO, 0x4a4648); b.mat(METAL, PLASTICO, 0.7).cx(0, 13.4, -7.4, 25, 0.3, 0.3, 0.05, 1);
  for (let i = 0; i < 7; i++) { const x = -10.8 + i * 3.6; b.mat(METAL, PLASTICO, 0.7).cx(x, 13, -7.4, 0.12, 1, 0.12, 0.03, 1).mat(0xf07818, TECIDO, 0.15).cx(x, 10.6, -7.4, 2.4, 3.6, 0.9, 0.25, 2).cx(x - 1.5, 10.8, -7.4, 0.8, 3, 0.8, 0.25, 2).cx(x + 1.5, 10.8, -7.4, 0.8, 3, 0.8, 0.25, 2).mat(0xe8e030, PLASTICO, 0.5, 0, 0.2).cx(x, 10.2, -6.9, 2.45, 0.4, 0.1, 0.03, 1).mat(0x2a3444, TECIDO, 0.1).cx(x, 7.3, -7.4, 2.2, 2.8, 0.8, 0.2, 2).mat(0xf07818, TECIDO, 0.2).cx(x, 15.2, -8, 2.2, 0.9, 1.6, 0.35, 3); }
  placa(b, 18, 0.9, M.t(0, 18.4, -8.3), 0.4); for (const s of [-1, 1]) b.mat(0x3a3c44, PLASTICO, 0.5).cx(s * 11.6, 3, -4, 3.4, 6, 3, 0.15, 2);
};

function montarDoEpisodio() {
  faz('fio', b => b.mat(0xe8d8a0, JANELA, 0.3, 0, 1.2).cx(0, 0.5, 0, 0.28, 1, 0.28, 0.08, 1));
  faz('catracaP', b => catraca(b, 0, 0, 4.4));
  faz('catracaS', b => { const w = 4.4; for (const s of [-1, 1]) b.mat(METAL, PLASTICO, 0.7).cx(s * w / 2, 1.9, 0, 0.7, 3.8, 1.8, 0.1, 1).mat(BRASA, JANELA, 0.3, 0, 1.6).cx(s * w / 2, 3.4, 0.95, 0.4, 0.3, 0.1, 0.03, 1); b.mat(0xb8b8c0, PLASTICO, 0.9); for (let i = 0; i < 3; i++) b.em(M.de(M.t(-w / 2 + 0.35, 2.7, 0), M.rx(i * 2 * PI / 3), M.rz(-0.35)), e => e.cx(w * 0.4, 0, 0, w * 0.75, 0.16, 0.16, 0.05, 1)); });
  faz('degraus', b => { for (let i = 0; i < 4; i++) { b.mat(0x8f8c8f, CONCRETO, 0.1).cx(0, 0.5 + i, -i * 1.6, 7, 1, 1.7, 0.08, 1).mat(BRASA, LISTRA, 0.3, 0, 0.1).cx(0, 1.03 + i, -i * 1.6 + 0.8, 7, 0.14, 0.18, 0.03, 1); } });
  faz('elevador', b => { b.mat(0x3a3c44, PLASTICO, 0.7).cx(0, 7, -0.6, 9, 14, 1, 0.2, 2).mat(0xe8c27a, PLASTICO, 0.9, 0, 0.15).cx(-1.9, 6.2, 0, 3.6, 12, 0.3, 0.08, 1).cx(1.9, 6.2, 0, 3.6, 12, 0.3, 0.08, 1).mat(BRASA, JANELA, 0.3, 0, 2).bola(0, 13.2, 0.1, 0.4, 0.4, 0.3, 10); });
  faz('passe', b => b.mat(0xe8c27a, PLASTICO, 0.9, 0, 0.2).cx(0, 0, 0, 3, 1.9, 0.14, 0.1, 2).mat(PRETO, PLASTICO, 0.5).cx(0, 0.45, 0.1, 2.6, 0.28, 0.04, 0.01, 1).cx(-0.6, -0.4, 0.1, 1.1, 0.5, 0.04, 0.01, 1).mat(BRASA, PLASTICO, 0.5).bola(0.8, -0.35, 0.1, 0.34, 0.34, 0.08, 10));
  faz('remedio', b => b.mat(0xf4efe8, PLASTICO, 0.7, 0, 0.3).cx(0, 0.9, 0, 1.1, 1.8, 0.9, 0.3, 3).mat(BRASA, PLASTICO, 0.6).cx(0, 2, 0, 0.8, 0.45, 0.7, 0.12, 2).cx(0, 0.9, 0.48, 0.7, 0.22, 0.06, 0.02, 1).cx(0, 0.9, 0.48, 0.22, 0.7, 0.06, 0.02, 1));
  faz('alavancaP', b => { b.mat(0x3a3c44, PLASTICO, 0.7).cx(0, 1.2, 0, 3.4, 2.4, 2.2, 0.2, 2).mat(BRASA, LISTRA, 0.3).cx(0, 0.4, 1.15, 3.2, 0.6, 0.1, 0.02, 1); });
  faz('haste', b => b.mat(METAL, PLASTICO, 0.8).cx(0, 2.2, 0, 0.4, 4.4, 0.4, 0.1, 2).mat(BRASA, PLASTICO, 0.8, 0, 0.6).bola(0, 4.6, 0, 0.75, 0.75, 0.75, 14));
  faz('cama', b => { b.mat(0x4a3a32, MADEIRA, 0.15).cx(0, 1, 0, 9, 1.4, 5, 0.2, 2).cx(-4.6, 2.6, 0, 0.8, 5, 5.2, 0.2, 2).mat(0xd8d4d0, TECIDO, 0.05).cx(0, 2, 0, 8.6, 0.8, 4.6, 0.35, 3).mat(0x7a1c1a, TECIDO, 0.05).cx(2, 2.5, 0.2, 4.6, 0.5, 4.8, 0.2, 2); });
  faz('sinal13', b => { b.mat(PRETO, PLASTICO, 0.5).cx(0, 3.6, -0.3, 0.4, 7.2, 0.4, 0.06, 1); placa(b, 13, 0.95, M.t(0, 7.4, 0), 0.4); });
  faz('sinal31', b => { b.mat(PRETO, PLASTICO, 0.5).cx(0, 3.6, -0.3, 0.4, 7.2, 0.4, 0.06, 1); placa(b, 31, 0.95, M.t(0, 7.4, 0), 0.5); });
  produto = (b, m) => b.em(m, q => q.mat(0xe8c27a, PLASTICO, 0.9, 0, 0.15).caixa(2.2, 1.4, 0.3, 0.1, 2).mat(PRETO, PLASTICO, 0.5).cx(0, 0.3, 0.18, 1.9, 0.22, 0.04, 0.01, 1));
}

// ---------- atores do episódio ----------
const Cat = (x, z, ry = 0, s = 1) => Ob('catracaP', x, 0, z, ry, s);
const Febre = (x, y, z, g = 0) => [...Pe('bia', x, z, 'tremer', 'triste', g, y), por('lagrima', M.t(x + 1, y + 5.4 - (TT * 2) % 1.4, z + 0.9), M.s(1.6))];
const Colo = (x, z, g = 0, o = {}) => [Du(x, z, { giro: g, bD: [1.35, -0.25], bE: [1.35, -0.25], ...o }), ...Pe('bia', x + Math.sin(g) * 1.9, z + Math.cos(g) * 1.9, 'parado', 'triste', g + 0.5, (o.y || 0) + 1.7)];
const Guarda = (x, z, ato = 'dedferoz', g = 0) => Pe('fiscal', x, z, ato, 'triste', g);
const Moradores = (boca = 'triste', ato = 'parado') => povo(TT, [[-6, -5, 'g1'], [-3.6, -8, 'c2'], [3.6, -8, 'g2'], [6, -5, 'c4']], ato, boca, [0, 3]);
const Rafa = (x, z, ato = 'parado', g = 0, boca = 'triste', extra = {}) => Pe('rafag', x, z, ato, boca, g, 0, extra);
const Alavanca = (x, y, z, a) => [Ob('alavancaP', x, y, z), por('haste', M.t(x, y + 2.2, z), M.rz(a))];
const Maq = (n = 10, w = 3) => moedas(TT, 0, 13, -4.6, n, w);

const TOMADAS = [
  // ---- abertura: a catraca do pedágio fecha na cara dele ----
  [0, abertura({ lugar: 'prefeitura', camera: 'frente', pose: 'empurra', x: -1.2, z: -0.6, giro: 0.45, alvo: [0, 6, 0],
    duck: () => ({ bD: [1.35, -0.25], bE: [1.35, -0.25], inclina: 0.12 }),
    regra: (t) => { TT = t; return [...Pe('bia', 1.15, -0.55, 'parado', 'triste', -0.2, 1.2), por('catracaS', M.t(0.4, 0, 3.2)), ...Guarda(4.6, -2, 'dedferoz', -0.6), ...filaDe(TT, -4.6, -12, 3, 3), Mk(-3.6, -3, 0.25, 1.15)]; } })],

  cena('A catraca do', 'prefeitura', ['perto', 0.6, 2, 5], () => [por('catracaS', M.t(0, 0, 1.6)), Du(-0.2, -0.4, { ...Po('assustado') })], { treme: 0.1 }),
  cena('A placa do', 'prefeitura', ['perto', 2.6, -2, 8], () => [Ob('sinal13', 2.6, 0, -2, -0.1, 1.15)], { treme: 0.03 }),
  cena('O guarda apontou', 'prefeitura', ['medio', 1, -1], () => [...Guarda(2.6, -1.4, 'dedferoz', -0.6), Ob('redonda', 4.6, 0, -4, -0.2, 0.8), ...Colo(-2.6, 0, 0.6)]),
  cena('Atrás de mim,', 'prefeitura', ['geral', 0, -4], () => [...filaDe(TT, -3, -9, 4), ...filaDe(TT, 2, -11, 4), ...Colo(0, 2.4, 0.3)]),
  cena('Pra passar, custava', 'pedagio', ['medio', 0, -2], () => [naCabine(TT, 0, -8), ...barreira(TT, -1.9, -4.6, 0, -1), ...barreira(TT, 1.9, -4.6, 0, 1), Ob('preco', 4, 0, -2.6, -0.3, 0.9), ...Colo(-2.4, 1, 0.6)]),

  cena('A cidade inteira', 'prefeitura', ['ceu', 0, -34, 24], () => []),
  cena('Quem nasce no', 'praca', ['geral', 0, -2], () => [...povo(TT, [[-6, -2], [-3, -5], [0, -3], [3, -6], [6, -2]], 'parado', 'triste', [0, 8]), Ob('sinal13', 0, 0, -9, 0, 1.2)]),
  cena('Descer pode, mas', 'prefeitura', ['medio', 0, -2], () => [Ob('degraus', 0, 0, -2), ...Pe('g1', -0.6, -2, 'parado', 'triste', 0, 1 - 0.4 * KK), por('proibido', M.t(4, 0, -1), M.s(0.85))]),
  cena('Cada escada tem', 'prefeitura', ['medio', 0, -2], () => [Ob('degraus', -2, 0, -3), Cat(-2, 0), ...Guarda(2.6, -0.6, 'cruzar', -0.5)]),
  cena('As cabines dizem', 'pedagio', ['medio', 0, -6, 6], () => [naCabine(TT, 0, -8), naCabine(TT + 1, -7.4, -8, 'g3'), naCabine(TT + 2, 7.4, -8, 'g2')]),
  cena('Placas de impostos', 'avenida', ['alto', 0, -10, 8], () => [...multas(TT, 14, 7, -8, 3), Ob('redonda', -4.6, 0, -6, 0.3), Mk(3, -12, -0.2), ...passantes(TT)], { clima: 'tarde' }),

  cena('O prefeito mora', 'telhado', ['baixo', 0, -2, 9], () => [...Pe('prefeito', 0, -1, 'cruzar', 'riso')], { clima: 'noite' }),
  cena('Ele desce de', 'loja', ['geral', 0, -2], () => [Ob('elevador', 0, 0, -4), ...Pe('prefeito', 0, -3 + 5 * KK, 'festa', 'riso'), ...moedas(TT, 0, 15, -1, 8, 4)]),
  cena('Na loja oficial,', 'loja', ['medio', 0, -1], () => [...Pe('prefeito', -2.2, -1, 'apontar', 'riso', 0.3), Ob('passe', 2, 7, 1, -0.3, 1.2)]),
  cena('O passe de', 'loja', ['perto', 0, 0, 7.4], () => [por('passe', M.t(0, 7.6, 1), M.ry(0.4 * Math.sin(TT * 2)), M.s(2)), Ob('preco', 4.2, 0, -2, -0.3, 0.9)]),
  cena('Ninguém do andar', 'casa', ['medio', 0, -0.5], () => [...Pe('mae', 3, -1, 'parado', 'triste', -0.4, 0, { cab: [0.3, 0, 0] }), por('mesa', M.t(0, 0, 1.4)), Ob('moeda', 0, 3.9, 1.6), Du(-2.8, -0.8, { triste: 1, giro: 0.4 })]),
  cena('Ele lucra moeda', 'prefeitura', ['medio', 0, -2, 7], () => [Ob('degraus', 0, 0, -3), ...Pe('prefeito', 0, -3, 'festa', 'riso', 0, 2), ...moedas(TT, 0, 16, -1, 14, 4)]),

  cena('Eu nasci no', 'casa', ['geral', 0, 0], () => [Du(-0.4, 0.6, { ...Po('aceno') }), ...Pe('mae', 3.6, -1, 'parado', 'sorriso', -0.4), ...Pe('bia', -3.8, 0.4, 'parado', 'sorriso', 0.4), Ob('sinal13', -7, 0, -4, 0.3)]),
  cena('A escola fica', 'sala', ['medio', 0, -1], () => [...Pe('diretora', 2.6, -5, 'dedferoz', 'triste', -0.3), ...Pe('c1', -3, -0.4, 'parado', 'triste'), por('carteira', M.t(-3, 0, 2.4)), por('carteira', M.t(2, 0, 2.4)), Du(2, -0.4, { triste: 1 })]),
  cena('A padaria e', 'mercado', ['geral', 0, -3], () => [...povo(TT, [[-5, -2], [-2, -4], [3, -3]], 'parado', 'triste', [0, -9]), Du(5, 1, { giro: -2.4, triste: 1 })]),
  cena('Os colegas riem', 'escola', ['medio', 0, -1], () => [...Pe('rafa', -3.4, -1, 'apontar', 'riso', 0.7), ...Pe('menino', 3.4, -1, 'rir', 'riso', -0.7), Du(0, 0.6, { cab: [-0.35, 0, 0] }), Ob('degraus', 0, 0, -5, 0, 0.8)]),
  cena('Eles falam que', 'escola', ['alto', 0, -1, 4], () => [...povo(TT, [[-4, -2, 'c1'], [4, -2, 'c2'], [0, -5, 'menino']], 'rir', 'riso', [0, 1]), Du(0, 1, { triste: 1, cab: [0.2, 0, 0] })]),
  cena('Continuo olhando pra', 'prefeitura', ['baixo', 0, -2, 8], () => [Du(0, 0.6, { cab: [-0.5, 0, 0], sobr: 0.7, giro: 0.15 }), Ob('degraus', 0, 0, -5)]),

  cena('A Bia adoeceu', 'quarto', ['medio', 0, -1, 4], () => [Ob('cama', 0, 0, -1.6), ...Deita('bia', 3.4, 3.4, -1.4), Du(-4.6, 1.6, { giro: 0.8, ...Po('assustado') })], { clima: 'noite' }),
  cena('O remédio dela', 'padaria', ['perto', 0, -3, 8], () => [Ob('sinal31', -2.6, 0, -3, 0.15), Ob('remedio', 1.8, 6.6, -1, -0.2, 1.4)]),
  cena('Minha mãe contou', 'casa', ['medio', 0, -0.5, 6], () => { const L = Pe('mae', 1.6, -0.6, 'chorar', 'triste', -0.3); return [L, choro(L, TT), por('mesa', M.t(0, 0, 1.6)), ...[0, 1, 2].map(i => Ob('moeda', -1 + i, 3.9 + 0.3 * Math.abs(Math.sin(TT * 5 + i)), 2)), Du(-3.6, -1, { triste: 1, giro: 0.6 })]; }),
  cena('Não dava nem', 'prefeitura', ['medio', 0, 0], () => [Cat(1.4, 0.6), Ob('preco', 4.4, 0, -2, -0.3, 0.9), Du(-2.2, 0.4, { giro: 0.7, triste: 1, cab: [0.3, 0, 0] })]),
  cena('A Bia chorava', 'quarto', ['perto', 0, 0, 6], () => [Colo(-0.6, -0.4, 0.3, { triste: 1 }), por('lagrima', M.t(0.8, 7 - (TT * 2) % 1.4, 2.2), M.s(1.8))], { clima: 'noite' }),
  cena('Olhei pra catraca', 'prefeitura', ['perto', 0, 0, 6], () => [Cat(2.2, 1.6), Du(-1.4, 0, { giro: 0.8, sobr: 1 })]),

  cena('Esperei o guarda', 'prefeitura', ['medio', 0, -2], () => [...Guarda(3, -3, 'falar', 2.6), ...filaDe(TT, 4.6, -10, 2), ...Colo(-3, 0.6, 0.9, { inclina: 0.14 })]),
  cena('Subi dois degraus', 'prefeitura', ['baixo', 0, -2, 7], () => [Ob('degraus', 0, 0, -1), Colo(0, 0.8 - 3.2 * KK, PI - 0.7, { y: 2 * suave(0, 1, KK), passo: TT * 9, amp: 0.4 })]),
  cena('O alarme da', 'prefeitura', ['medio', 0, -2, 8], () => [Ob('degraus', 0, 0, -2), Colo(0, -2, 0.4, { y: 2, susto: 1 }), ...estalos(TT, -4.6, 9, -2, 1.3), ...estalos(TT + 0.2, 4.6, 9, -2, 1.3), Cat(-4.6, 0.4), Cat(4.6, 0.4)], { treme: 0.18 }),
  cena('O guarda me', 'prefeitura', ['perto', 0, -1, 6.6], () => [...Guarda(2, -2, 'apontar', -0.7), Du(-0.6, 0, { giro: 0.3, ...Po('assustado'), inclina: -0.12 })], { treme: 0.14 }),
  cena('A fila inteira viu', 'prefeitura', ['geral', 0, -4], () => [...Moradores(), ...povo(TT, [[-2, -11, 'g3'], [2, -11, 'padeira']], 'parado', 'triste', [0, 3]), ...Guarda(1.8, 2, 'parado', -0.5), Du(-1, 2, { triste: 1 })]),
  cena('Quem é pego', 'beco', ['medio', 0, -4], () => [...Guarda(1.4, -2 - 7 * KK, 'parado', PI), ...Pe('g1', -1.4, -2 - 7 * KK, 'tremer', 'susto', PI)], { clima: 'noite' }),

  cena('Ele me arrastou', 'fardas', ['geral', 0, -2], () => [...Guarda(2.6 - 4 * KK, -2, 'apontar', -1.2), Du(5 - 4 * KK, -1.4, { giro: -1.3, ...Po('assustado') })]),
  cena('Lá dentro, tinha', 'fardas', ['medio', 0, -6, 10], () => []),
  cena('O Rafa estava', 'fardas', ['medio', 0, -2], () => [...Rafa(1.4, -2, 'dedferoz', -0.3), ...filaDe(TT, -4, -4, 2), Ob('preco', 5.4, 0, -3, -0.3, 0.7)]),
  cena('Ele tinha sumido', 'fardas', ['perto', 0.6, -2, 6], () => [...Rafa(0.6, -2, 'parado', 0, 'triste', { cab: [0.25, 0, 0] })]),
  cena('Quem sobe vira', 'pedagio', ['medio', 0, -5, 6], () => [naCabine(TT, 0, -8, 'rafag'), naCabine(TT + 1, -7.4, -8, 'rafag'), naCabine(TT + 2, 7.4, -8, 'rafag'), ...barreira(TT, -1.9, -4.6, 0, -1), ...barreira(TT, 1.9, -4.6, 0, 1)]),
  cena('O Rafa baixou', 'fardas', ['medio', 0, -1, 6], () => [...Rafa(2.2, -1.4, 'parado', -0.6, 'triste', { cab: [0.45, 0, 0] }), Du(-2.4, 0, { giro: 0.7, susto: 1 })]),

  cena('O guarda falou', 'fardas', ['medio', 0, -1], () => [...Guarda(1.6, -1.6, 'falar', -0.5), ...Pe('g3', 5, -3, 'cruzar', 'triste', -0.6), Du(-2.4, 0, { giro: 0.7, triste: 1 })]),
  cena('Eu ia cobrar', 'praca', ['medio', 0, -1], () => [...povo(TT, [[-3.6, -2, 'padeira'], [0, -4, 'g2'], [3.6, -2, 'c4']], 'tremer', 'triste', [0, 4]), Mk(5, -5, -0.3), Du(0, 1.6, { giro: PI, bD: [1.5, 0.3] })]),
  cena('A Bia continuava', 'quarto', ['medio', 0, -1, 4], () => [Ob('cama', 0, 0, -1.6), ...Deita('bia', 3.4, 3.4, -1.4), por('lagrima', M.t(-0.6, 4.6 - (TT * 1.5) % 1, 0.4), M.s(1.8))], { clima: 'noite' }),
  cena('Aí eu lembrei', 'fardas', ['perto', 0, 0, 7.4], () => [Du(0, 0, { ...Po('aponta'), sobr: 1, boca: 0.4 }), ...estalos(TT, 0, 11, 0, 1)]),
  cena('Descer sempre foi', 'prefeitura', ['medio', 0, -1, 6], () => [Ob('degraus', 0, 0, -1), ...Pe('g1', 0.4, -1 + 2 * KK, 'parado', 'sorriso', 0, 1 - KK), Du(-4.4, 1, { giro: 0.8, boca: 0.3 })], { clima: 'tarde' }),
  cena('Ninguém nunca tinha', 'beco', ['alto', 0, -4, 1], () => [Ob('degraus', 0, -3.6, -4), Du(0, 0, { giro: PI, cab: [0.45, 0, 0] })], { clima: 'noite' }),

  cena('Naquela noite, desci', 'beco', ['medio', 0, -4, 5], () => [Ob('degraus', 0, -1, -4), Du(0, 0.4 - 4 * KK, { giro: PI, passo: TT * 7, amp: 0.4, y: -1.6 * KK })], { clima: 'noite' }),
  cena('Passei da padaria', 'padaria', ['medio', 0, -1], () => [Du(5 - 10 * KK, 0, { giro: -PI / 2, ...Po('corre'), passo: TT * 8, amp: 0.45 })], { clima: 'noite' }),
  cena('Continuei descendo, degrau', 'beco', ['baixo', 0, -3, 6], () => [Ob('degraus', 0, 0, -5, PI), Du(0, -4 + 5 * KK, { y: 3 * (1 - KK), passo: TT * 8, amp: 0.4 })], { clima: 'noite' }),
  cena('Embaixo do andar', 'porao', ['geral', 0, -4], () => [Du(-5.4 + 2 * KK, 2, { giro: 2.4, ...Po('congelado') }), ...Maq(8)]),
  cena('Todas as catracas', 'porao', ['alto', 0, -3, 4], () => [...[-7, -3.5, 3.5, 7].map((x, i) => Cat(x, -1 + (i % 2) * 2.6, 0, 0.85)), ...estalos(TT, 0, 6, 0, 1)]),
  cena('Uma máquina contava', 'porao', ['medio', 0, -5, 7], () => [...Maq(16, 3.4)], { treme: 0.05 }),

  cena('Cada pedágio pago', 'porao', ['baixo', 0, -5, 8], () => [...moedas(TT, 0, 20, -4, 18, 2.4)]),
  cena('Cada multa da', 'porao', ['medio', 2, -4, 6], () => [...multas(TT, 10, 5, -4, -2), ...Maq(10, 2.4), Du(-4.6, 1.6, { giro: 1.6, sobr: 0.8 })]),
  cena('Segui o fio', 'porao', ['medio', -1, -1, 4], () => [...Alavanca(3.4, 0, -1, -0.45), por('fio', M.t(-12, 0.2, 0), M.rz(-PI / 2), M.s(1, 14, 1)), Du(-4 + 4 * KK, 1, { giro: 1.2, cab: [0.45, 0, 0] })]),
  cena('A placa dizia', 'porao', ['perto', 0, -1, 7], () => [por('proibido', M.t(0, 0.4, -1), M.s(1.05)), ...Alavanca(3.6, 0, -0.6, -0.45)]),
  cena('Pensei na Bia', 'quarto', ['perto', 0, -1, 4.4], () => [Ob('cama', 0, 0, -1.6), ...Deita('bia', 3, 3.4, -1.4), por('lagrima', M.t(-1, 4.4 - (TT * 1.5) % 1, 0.4), M.s(2))], { clima: 'noite' }),
  cena('Desliguei a máquina', 'porao', ['medio', 0, 0, 5], () => [...Alavanca(1.6, 0, -0.4, -0.5 + 1.7 * suave(0.4, 0.7, KK)), Du(-2, 0.6, { giro: 0.9, bD: [1.5 - 0.6 * suave(0.4, 0.7, KK), 0.1], sobr: 1 }), ...estalos(TT, 1.6, 6, 0, KK > 0.55 ? 1.2 : 0.01)], { treme: 0.06 }),

  cena('Todas as catracas da', 'prefeitura', ['geral', 0, -3], () => [...[-6, -2, 2, 6].map(x => por('catracaP', M.t(x, 0, -2), M.ry(1.57 * suave(0, 0.5, KK)))), ...estalos(TT, 0, 9, -2, 1.3)]),
  cena('O alarme parou', 'avenida', ['medio', 0, -3, 7], () => [...multas(TT * 0.25, 8, 6, -4, -4 - 4 * KK), Mk(0, -5, 0, 1.2)], { clima: 'dia' }),
  cena('A fila da senha', 'prefeitura', ['medio', 0, -2, 8], () => [Ob('degraus', 0, 0, -2), ...povo(TT, [[-2, 0, 'g1'], [0.6, 0, 'c2'], [2.4, 0, 'g2']], 'festa', 'riso', [0, -10]).map(o => ({ ...o, m: M.mul(M.t(0, 3 * KK, -5 * KK), o.m) }))], { clima: 'dia' }),
  cena('O Rafa tirou', 'prefeitura', ['medio', 0, -1], () => [...Pe('rafa', 0.4, -1, 'festa', 'riso'), Ob('degraus', 0, 0, -4), por('caixa', M.t(3 + KK * 2, 5 - 4 * suave(0, 1, KK), 0), M.rz(TT * 4), M.s(0.8, 1, 0.3))], { clima: 'dia' }),
  cena('O prefeito desceu', 'loja', ['geral', 0, -2], () => [Ob('elevador', -4, 0, -4), ...Pe('prefeito', -4 + 4.6 * KK, -3 + 4 * KK, 'tremer', 'susto'), ...filaDe(TT, 4.4, -4, 2)], { clima: 'tarde' }),
  cena('Ele virou só', 'guiche', ['medio', 0, -2], () => [...filaDe(TT, -4, -4, 2), ...Pe('prefeito', 0.4, -1, 'parado', 'triste', PI - 0.5), ...filaDe(TT, 3.6, -3, 2)]),

  cena('Subi um andar', 'prefeitura', ['baixo', 0, -2, 7], () => [Ob('degraus', 0, 0, -1), Colo(0, 0.8 - 3.2 * KK, 0.2, { y: 2 * suave(0, 1, KK), boca: 0.4 })], { clima: 'dia' }),
  cena('Peguei o remédio', 'padaria', ['medio', 0, -1], () => [...Pe('padeira', 2.4, -3, 'falar', 'sorriso', -0.5), Ob('sinal31', -5, 0, -3, 0.2), Ob('remedio', 0.6, 5.4, 1.4, 0, 1), Du(-1.8, 0.6, { giro: 0.6, bD: [1.6, 0.2], boca: 0.5 })], { clima: 'dia' }),
  cena('Ninguém cobrou nada', 'praca', ['geral', 0, -2], () => [...povo(TT, [[-6, -3], [-3, -5], [3, -5], [6, -3]], 'aplaudir', 'riso', [0, 4]), Du(0, 0.6, { ...Po('aceno') }), ...Pe('bia', 2.8, 1.4, 'festa', 'riso', -0.3)], { clima: 'dia' }),
  cena('A placa da escada', 'prefeitura', ['perto', 0, -2, 8], () => [Ob('degraus', 0, 0, -3), Ob('sinal13', 0, 0.4, -2, 0, 1.15)], { clima: 'dia' }),
  cena('Sem preço, sem', 'avenida', ['geral', 0, -4], () => [...povo(TT, [[-4.6, -3], [-1.8, -6], [1.8, -6], [4.6, -3]], 'festa', 'riso', [0, 6]), Mk(0, -9, 0, 1.3)], { clima: 'dia' }),
  cena('Nasci no andar', 'telhado', ['baixo', 0, -2, 8], () => [Du(-0.6, 0.6, Po('desafio')), ...Pe('bia', 2.6, 0.6, 'festa', 'riso', -0.3), ...Pe('mae', -4.2, -1, 'aplaudir', 'riso', 0.4), ...Pe('rafa', 5.2, -2, 'festa', 'riso', -0.5)], { clima: 'tarde' })
];

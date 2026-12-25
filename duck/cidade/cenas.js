'use strict';
/* Demonstração: três aberturas bem diferentes e uma volta pela cidade. Serve de exemplo para os próximos episódios. */

function montarDoEpisodio() {} // objetos que só este episódio usa: faz('nome', b => ...)

const TOMADAS = [
  // ---- cinco exemplos de abertura, 3 segundos cada ----
  [0, abertura({ lugar: 'avenida', camera: 'chao', pose: 'desafio', regra: t => [...passantes(t), ...multas(t, 9, 8, -5)] })],
  [3, abertura({ lugar: 'prefeitura', camera: 'queda', pose: 'aponta', z: 2, giro: 0.1, regra: t => [...gente('fiscal', -7, 0, -4, 0.5, 'dedferoz', t, { boca: 'triste' }), ...gente('prefeito', 7, 0, -5, -0.5, 'rir', t, { boca: 'riso' })] })],
  [6, abertura({ lugar: 'beco', camera: 'corrida', pose: 'corre', clima: 'noite', regra: t => [...viatura(t, -1, -17 + t * 1.2, 0), ...multas(t, 7, 5, -4)] })],
  [9, abertura({ lugar: 'avenida', camera: 'olho', pose: 'congelado', clima: 'tarde', regra: t => povo(t, [[-5.8, -1, 'g1'], [6, -2, 'g2'], [-4.6, 6, 'c1'], [5, 8, 'g3']], 'parado', 'triste', [0, 1]) })],
  [12, abertura({ lugar: 'quarto', camera: 'espia', pose: 'segredo', regra: t => [por('cofre', M.t(-4.6, 0, -3), M.ry(0.3)), ...gente('bia', 5.4, 0, -0.6, -0.4, 'tremer', t, { boca: 'susto' })] })],
  // ---- a volta pela cidade ----
  [15, (t, d, k) => ({ L: [...avenida(t, { aberta: s => s > 0 ? pulso(0.2, 0.4, 0.8, 1, k) : 0 }), ...passantes(t + 2)], c: orb(k, [0, 19, -40], [0, 23, -48], 68, 60, -0.03, 0.03, -9, -13, 52) })],
  [18, (t, d, k) => ({ L: [...fora('pedagio', t), por('carro0', M.t(3.7, 0.02 * Math.sin(t * 31), -3), M.ry(PI)), por('carro1', M.t(-3.7, 0, -8 - 0 * t), I), ...naCabine(t, 0, -8), ...naCabine(t + 1, 7.4, -8, 'g3'), ...barreira(t, -1.9, -4.6, 0, -1), ...barreira(t, 1.9, -4.6, 0, 1), ...duck(t, { x: -2.2, z: 2.4, giro: 0.2, ...POSES.empurra(t) })], c: orb(k, [0, 8, -3], [0, 7.6, -2], 30, 26, 0.2, -0.06, 0.6, 0.4, 46) })],
  [20.4, (t, d, k) => ({ ...DENTRO, L: [lugar('guiche'), ...gente('diretora', 0, 0.6, -7.4, 0, 'falar', t, { boca: 'triste' }), ...gente('fiscal', 8.6, 0.6, -7.4, 0, 'cruzar', t, { boca: 'triste' }), ...gente('mae', -4.6, 0, 0, 2.6, 'chorar', t, { boca: 'triste' }), ...duck(t, { z: 1, giro: 0.35, ...POSES.segredo(t) }), por('conta', M.t(4.6, 5, 1), M.rz(0.05 * Math.sin(t * 3)))], c: orb(k, [0, 7.6, -1], [0, 8, -1], 29, 25, -0.16, 0.05, 1.4, 1, 45) })],
  [22.8, (t, d, k) => ({ L: [...fora('escola', t), ...gente('rafa', 4, 0, -1, -0.4, 'rir', t, { boca: 'riso' }), ...filaDe(t, -3, -2.6, 2, 3, -0.4), ...duck(t, { x: -0.4, z: 2.6, ...POSES.desafio(t) })], c: orb(k, [0, 8, -4], [0, 7.6, -2], 34, 28, 0.14, -0.04, 1, 0.6, 46) })],
  [25.2, (t, d, k) => ({ ...DENTRO, L: [lugar('sala'), ...gente('diretora', 3, 0, -5.6, -0.2, 'dedferoz', t, { boca: 'triste' }), ...[['c1', -4.4], ['c2', 0], ['c4', 4.4]].flatMap(([q, x], i) => [por('carteira', M.t(x, 0, 2.4)), ...gente(q, x, 0, -0.4, 0, 'parado', t + i, { boca: 'triste' })])], c: orb(k, [0, 7, -1], null, 29, 25, -0.16, 0.06, 2.6, 2, 45) })],
  [27.4, (t, d, k) => { const L = gente('mae', 4.2, 0, -2.4, -0.4, 'chorar', t, { boca: 'triste' }), B = gente('bia', -4.4, 0, 0.6, 0.5, 'parado', t, { boca: 'triste' }); return { ...DENTRO, L: [lugar('casa'), ...L, ...choro(L, t), ...B, por('mesa', M.t(2.8, 0, 1.2)), ...[0, 1, 2].map(i => por('moeda', M.t(1.6 + i * 0.9, 3.9, 1.6), M.rx(PI / 2))), ...duck(t, { x: -0.8, z: -0.8, triste: 1 })], c: orb(k, [0, 7.4, -1], null, 27, 23, 0.14, -0.05, 1.6, 1, 45) }; }],
  [29.8, (t, d, k) => ({ L: [...fora('praca', t), ...povo(t, RODA, 'parado', 'triste', [0, 0]), ...gente('prefeito', 3.6, 0, -2.4, -0.4, 'festa', t, { boca: 'riso' }), ...moedas(t, 3.6, 15, -1, 8, 3), ...duck(t, { x: -2.4, z: 1.4, giro: 0.4, ...POSES.aponta(t) })], c: orb(k, [0, 8, -4], [0, 7.4, -2], 36, 29, -0.18, 0.04, 3, 1.6, 46) })],
  [32.4, (t, d, k) => ({ L: [...fora('padaria', t), ...gente('padeira', 0, 0.4, -7.4, 0, 'falar', t, { boca: 'triste' }), ...duck(t, { x: -2, z: 0, giro: 2.7, bD: [1.5, 0.1] }), ...gente('g2', 4, 0, -0.6, -2.6, 'parado', t)], c: orb(k, [0, 9, -4], [0, 8.6, -4], 32, 27, 0.18, 0.02, 1.6, 1, 44) })],
  [34.4, (t, d, k) => ({ L: [...fora('mercado', t), ...gente('fiscal', 0.6, 0, -3.6, 0, 'cruzar', t, { boca: 'triste' }), ...duck(t, { x: -2.6, z: 2, giro: 0.4, ...POSES.encolhido(t) })], c: orb(k, [0, 8.6, -4], null, 33, 28, -0.16, 0, 1.6, 1, 45) })],
  [36.4, (t, d, k) => ({ L: [...fora('loja', t), ...gente('prefeito', 0, 0, -1, 0, 'festa', t, { boca: 'riso' }), por('preco', M.t(5.4, 0, -2)), ...moedas(t, 0, 16, 1, 10, 5)], c: orb(k, [0, 9, -2], [0, 8, -1], 34, 29, -0.12, 0.02, 1.6, 1, 45) })],
  [38.2, (t, d, k) => ({ clima: 'tarde', L: [...fora('viaduto', t), ...viatura(t, 6.6, 0 - t, -0.5), ...duck(t, { x: -2, z: 2, ...POSES.corre(t) })], c: orb(k, [0, 7.6, -2], null, 33, 29, 0.16, -0.04, 1, 0.6, 46) })],
  [40.1, (t, d, k) => ({ clima: 'tarde', L: [...fora('telhado', t), ...duck(t, { x: 0.6, z: 0, giro: PI - 0.5 * k, ...POSES.desafio(t) }), ...multas(t, 8, 9, -8, 2)], c: orb(k, [0, 6.6, -4], [0, 7.4, -4], 30, 25, 0.06, -0.06, 4, 3, 46) })]
];

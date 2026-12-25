'use strict';
/* Demonstração no ritmo dos virais: abre com a cobrança acontecendo em tela cheia e passa pela cidade.
   Cada tomada dura 3 s; montagem.js recorta em planos de 1,5 s. Serve de exemplo para os próximos episódios. */

function montarDoEpisodio() {} // objetos que só este episódio usa: faz('nome', b => ...)

const placaMarcador = (x, z, g = 0, s = 1) => por('regra', M.t(x, 0, z), M.ry(g), M.s(s));
// moedas indo da mão de quem paga para a mão do fiscal
const pagando = (t, x0, x1, y, z, n = 5) => [...Array(n)].map((_, i) => { const f = (t * 1.5 + i / n) % 1; return por('moeda', M.t(mix(x0, x1, f), y + 1.8 * Math.sin(PI * f), z), M.ry(t * 7 + i), M.s(1.3)); });

const TOMADAS = [
  // ---- abertura: a cobrança acontecendo, sem placa de nome ----
  [0, abertura({ lugar: 'pedagio', camera: 'lance', pose: 'empurra', x: -0.8, z: 2.4, giro: 1.15, alvo: [0, 5.8, 0], regra: t => [
    ...gente('fiscal', 4.3, 0, 2.2, -1.2, 'dedferoz', t, { boca: 'triste' }), ...gente('mae', -5.6, 0, -0.4, 1, 'chorar', t, { boca: 'triste' }), ...pagando(t, -3.8, 3, 6.4, 1.2, 6),
    ...barreira(t, -1.9, -2.6, 0, -1), ...barreira(t, 1.9, -2.6, 0, 1), placaMarcador(0.4, -1.8, -0.1, 1.35)] })],
  // ---- a cidade cobrando ----
  [3, (t, d, k) => ({ L: [...avenida(t), ...passantes(t + 2), placaMarcador(4.2, -5, -0.2), ...duck(t, { x: -1.4, z: 1, ...POSES.corre(t) })], c: orb(k, [0, 7, -4], [0, 7, -5], 27, 23, 0.14, -0.04, 1.6, 1, 46) })],
  [6, (t, d, k) => ({ ...DENTRO, L: [lugar('guiche'), ...gente('diretora', 0, 0.6, -7.4, 0, 'falar', t, { boca: 'triste' }), ...gente('mae', -4.6, 0, 0, 2.6, 'chorar', t, { boca: 'triste' }), ...duck(t, { z: 1, giro: 0.35, ...POSES.segredo(t) }), por('conta', M.t(4.6, 5, 1), M.rz(0.05 * Math.sin(t * 3)))], c: orb(k, [0, 7.6, -1], [0, 8, -1], 29, 25, -0.16, 0.05, 1.4, 1, 45) })],
  [9, (t, d, k) => ({ L: [...fora('padaria', t), ...gente('padeira', 0, 0.4, -7.4, 0, 'falar', t, { boca: 'triste' }), ...duck(t, { x: -2, z: 0, giro: 2.7, bD: [1.5, 0.1] }), ...gente('g2', 4, 0, -0.6, -2.6, 'parado', t)], c: orb(k, [0, 9, -4], [0, 8.6, -4], 32, 27, 0.18, 0.02, 1.6, 1, 44) })],
  [12, (t, d, k) => { const L = gente('mae', 4.2, 0, -2.4, -0.4, 'chorar', t, { boca: 'triste' }); return { ...DENTRO, L: [lugar('casa'), ...L, ...choro(L, t), ...gente('bia', -4.4, 0, 0.6, 0.5, 'tremer', t, { boca: 'triste' }), por('mesa', M.t(2.8, 0, 1.2)), ...duck(t, { x: -0.8, z: -0.8, triste: 1 })], c: orb(k, [0, 7.4, -1], null, 27, 23, 0.14, -0.05, 1.6, 1, 45) }; }],
  [15, (t, d, k) => ({ L: [...fora('praca', t), ...povo(t, RODA, 'parado', 'triste', [0, 0]), ...gente('prefeito', 3.6, 0, -2.4, -0.4, 'festa', t, { boca: 'riso' }), ...moedas(t, 3.6, 15, -1, 8, 3), ...duck(t, { x: -2.4, z: 1.4, giro: 0.4, ...POSES.aponta(t) })], c: orb(k, [0, 8, -4], [0, 7.4, -2], 36, 29, -0.18, 0.04, 3, 1.6, 46) })],
  [18, (t, d, k) => ({ L: [...fora('mercado', t), ...gente('fiscal', 0.6, 0, -3.6, 0, 'cruzar', t, { boca: 'triste' }), placaMarcador(5.6, -2.4, -0.25), ...duck(t, { x: -2.6, z: 2, giro: 0.4, ...POSES.encolhido(t) })], c: orb(k, [0, 8.6, -4], null, 33, 28, -0.16, 0, 1.6, 1, 45) })],
  [21, (t, d, k) => ({ clima: 'noite', L: [...fora('beco', t), ...viatura(t, 0.6, -13 + t * 2.4, 0), ...duck(t, { x: -1.6, z: 3, ...POSES.assustado(t) })], c: treme(orb(k, [0, 6.4, 0], null, 24, 19, 0.06, -0.06, 1.2, 0.8, 46), t, 0.08) }), 'tensao'],
  [24, (t, d, k) => ({ clima: 'tarde', L: [...fora('viaduto', t), ...gente('fiscal', 4.4, 0, -1, -0.5, 'apontar', t, { boca: 'triste' }), placaMarcador(-6, -3, 0.25), ...duck(t, { x: -1.4, z: 2, ...POSES.congelado(t) })], c: orb(k, [0, 7.6, -2], null, 31, 26, 0.16, -0.06, 1, 0.6, 46) }), 'impacto'],
  [27, (t, d, k) => ({ clima: 'tarde', L: [...fora('telhado', t), ...duck(t, { x: 0.6, z: 0, giro: PI - 0.5 * k, ...POSES.desafio(t) }), ...multas(t, 8, 9, -8, 2)], c: orb(k, [0, 6.6, -4], [0, 7.4, -4], 30, 25, 0.06, -0.06, 4, 3, 46) })]
];

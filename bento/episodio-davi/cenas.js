'use strict';
/* Davi e Golias: as tomadas, frase por frase da narração. */
const lugar = (nome, padrao) => (c, t, itens = [], spr = [], extra = {}) => cena(nome, c, itens, { ...padrao, spr: spr.flat(Infinity), ...extra });
const escola = lugar('escola', {}), campo = lugar('campo', {}), vale = lugar('vale', {});
const p = (q, t, x, z, ato = 'parado', o = {}) => ({ q, x, y: 0, z, t, ato, ...o });
const luz = (x = 540, a = 0.3) => ({ over: g => raioDeLuz(g, x, a) });
const coracaoEm = (u, x = 850, y = 640) => ({ over: g => coracao(g, x, y, 1.3 * bate(u)) });
const fs = (u, x = 540, y = 650, r = 400, n = 8) => ({ over: g => faiscas(g, x, y, r, u, n) });
const livros = (k = 1, x = 2.4, z = -3) => coisa('livros', x, 0, z, -0.2, k);
// ovelhas pastando, com um pulinho
const rebanho = (t, lista) => lista.map(([x, z, g], i) => coisa('ovelha', x, 0.35 * Math.max(0, Math.sin(t * 3 + i * 2)), z, g, 1));
const OV = [[-6, -2, 0.6], [6.5, -3, -0.7], [-3, -8, 0.2], [4, -9, -0.3], [9, -7, -1]];
const povo = (t, ato, o = {}, z = -4) => [p('soldado', t, -7.5, z - 1, ato, o), p('irmao1', t, -3, z, ato, o), p('irmao2', t, 2.2, z - 0.6, ato, o), p('soldado', t, 7, z - 1.4, ato, o)];
const bolsaEm = (x, y, z, s = 1) => coisa('bolsa', x, y, z, 0, s);
const fundaGira = (t, x, y, z, vel = 13) => coisa('funda', x, y, z, 0, 0.72, t * vel);
const pedras5 = (t, x, y, z, u) => [0, 1, 2, 3, 4].map(i => coisa('pedrinha', x + (i - 2) * 1.35, y + 0.2 * Math.sin(t * 4 + i) + (u < i * 0.18 ? -20 : 0), z, i, 1.1));
const golias = (t, x, z, ato = 'parado', o = {}) => gente('golias', x, z, o.giro || 0, ato, t, o);
const lancaG = (x, z) => coisa('lanca', x, 0, z);
// Golias tomba para trás (para a direita), sem se machucar: só estrelinhas
function caido(t, x, z, u) {
  const q = suave(0, 0.75, u), a = q * (PI / 2 - 0.04), M0 = M.de(M.t(x, 3.4 * Math.sin(a), z), M.rz(-a));
  return pessoa('golias', 0, 0, 0, 0, { boca: 'susto', bE: [0.2, 0.7 * q], bD: [0.2, 0.7 * q] }).map(o => ({ ...o, m: M.mul(M0, o.m) }));
}

// 0. gancho: Davi pequeno, o gigante atrás, Bento e Jesus grandes na frente
frase(0,
  (u, t, k) => vale(cam(0, 9, -1, zoom(33, 29, k), 0, 0.08), t, [golias(t, 4.5, -18, 'maos', { boca: 'susto' }), lancaG(12, -18), ], [p('davi', t, 0, -6, 'erguer', { giro: 0.2 }), bento(t, { x: -3.4, z: 6, giro: 0.25, boca: 'susto' }), jesus(t, { x: 3.6, z: 6, giro: -0.25, ato: 'falar' })]),
  (u, t, k) => vale(cam(0, 13, -8, zoom(38, 33, k), 0.08, -0.02), t, [golias(t, 2.5, -10, 'festa', { boca: 'susto' }), lancaG(10, -10)], [p('davi', t, -5, -2, 'parado', { giro: 0.7 })]));
// 1. uma pedrinha e muita fé
frase(1,
  (u, t, k) => vale(cam(-3, 8.4, 0, zoom(13, 11, k), 0.1), t, [coisa('pedrinha', -1.4, 8.6 + 0.3 * Math.sin(t * 5), 1.5, 0, 1.8)], [p('davi', t, -3.6, 0, 'apontar', { giro: 0.3, boca: 'riso' })], fs(u, 700, 820, 260)),
  (u, t, k) => vale(cam(-2, 8, 0, zoom(18, 15, k), -0.1), t, [], [p('davi', t, -2, 0, 'orar')], luz(540, 0.4)));
// 2. o gigante caiu
frase(2,
  (u, t, k) => vale(cam(mix(5, 15, suave(0, 0.8, u)), 9, -6, zoom(42, 50, k), 0, 0.05), t, [caido(t, 0, -6, u)], [p('davi', t, -7, -2, 'festa')], { over: (g, P) => { if (u > 0.6) faiscas(g, ...P(20, 8, -6), 240, u - 0.6, 7); } }));
// 3. o desafio da escola
frase(3,
  (u, t, k) => escola(cam(0, 10, -6, zoom(34, 29, k), 0, 0.06), t, [coisa('mochila', -5.4, 0, 1)], [bento(t, { x: -3, z: 0, giro: 0.5, passo: u < 1.2 ? u * 9 : undefined })]),
  (u, t, k) => escola(cam(0.6, 8.5, -1, zoom(24, 21, k), 0.3, 0.02), t, [livros(mix(0.6, 1.05, suave(0, 0.8, u)))], [bento(t, { x: -3.6, giro: 0.9, cab: [-0.3, 0, 0], boca: 'susto' })]));
// 4. grande demais
frase(4,
  (u, t, k) => escola(cam(1.4, mix(5, 13, suave(0, 1.6, u)), -3, zoom(19, 22, k), -0.1, -0.08), t, [livros(1.15)], [bento(t, { x: -3.4, giro: 0.8, cab: [-0.4, 0, 0], boca: 'triste' })]),
  (u, t, k) => escola(cam(-2.9, 8, 0, zoom(12, 10.5, k)), t, [livros(1.1, 4.5, -6)], [bento(t, { ato: 'triste' })]));
// 5. "Jesus, me ajuda?"
frase(5,
  (u, t, k) => escola(cam(-2.9, 7.8, 0, zoom(13, 11.5, k), 0.1), t, [livros(1.1, 4.5, -7)], [bento(t, { ato: 'orar', ajoelha: undefined })]),
  (u, t, k) => escola(cam(0, 7, 0, zoom(22, 20, k)), t, [], [bento(t, { x: -2.6, ato: 'falar', boca: 'susto' })], luz(780, 0.4)));
// 6. Jesus chega
frase(6,
  (u, t, k) => escola(cam(0, 6.8, 0, zoom(22, 20, k), 0.06), t, [], [bento(t, { x: -2.8, giro: 0.6 }), jesus(t, { x: mix(8, 2.4, suave(0, 1.1, u)), giro: -0.8, passo: u < 1.1 ? u * 10 : undefined })]),
  (u, t, k) => escola(cam(0, 7.8, 0, zoom(15, 13.5, k), -0.08), t, [], [bento(t, { x: -2, giro: 0.3, boca: 'riso' }), jesus(t, { x: 2, giro: -0.3 })], fs(u, 540, 560, 380, 7)));
// 7. a história de Davi
frase(7,
  (u, t, k) => escola(cam(0, 7.8, 0, zoom(17, 15, k), 0.14), t, [coisa('rolo', 0, 13.6, -1.5, 0, 0.2 + 0.7 * suave(0, 0.4, u))], [bento(t, { x: -2.6, giro: 0.4 }), jesus(t, { x: 2.4, giro: -0.4, ato: 'falar', boca: 'riso' })]));
// 8. menino pastor
frase(8,
  (u, t, k) => campo(cam(0, 8, -3, zoom(30, 26, k), 0, 0.08), t, [rebanho(t, OV), coisa('cajado', 3.2, 0, 0.5)], [p('davi', t, 0, 0, 'falar', { boca: 'riso' })]),
  (u, t, k) => campo(cam(0, 7, 0, zoom(14, 12, k), 0.14), t, [coisa('cajado', 3, 0, 0.5), rebanho(t, [[-5, -4, 0.6], [5.5, -5, -0.6]])], [p('davi', t, 0, 0)]));
// 9. cuidava das ovelhinhas
frase(9,
  (u, t, k) => campo(cam(1, 5.6, 0, zoom(18, 15.5, k), 0.2, 0.1), t, [rebanho(t, [[2.6, 0.5, -0.9], [-5, -3, 0.5], [5, -5, -0.4]])], [p('davi', t, -1.6, 0, 'maos', { giro: 0.8, boca: 'riso', inclina: 0.25 })]),
  (u, t, k) => campo(cam(0, 9, -5, zoom(32, 29, k), -0.16, 0.12), t, [rebanho(t, OV), coisa('cajado', -3, 0, -3)], [p('davi', t, mix(-5, -1, k), -4, 'parado', { giro: PI / 2, passo: u * 9 })]));
// 10. confiava em Deus
frase(10,
  (u, t, k) => campo(cam(0, 8, 0, zoom(17, 14.5, k)), t, [rebanho(t, [[-5, -3, 0.5], [5, -4, -0.5]])], [p('davi', t, 0, 0, 'orar')], { ceu: 'manha', ...luz(540, 0.4) }),
  (u, t, k) => campo(cam(0, 7.6, 0, zoom(12, 10.5, k), 0.1), t, [], [p('davi', t, 0, 0, 'orar', { boca: 'riso' })], { ceu: 'manha', ...coracaoEm(u, 830, 520) }));
// 11. levar comida aos irmãos
frase(11,
  (u, t, k) => campo(cam(0, 7, 0, zoom(22, 20, k), 0.1, 0.06), t, [rebanho(t, [[-6, -6, 0.5], [6, -7, -0.5]]), coisa('paes', mix(-3.4, 1.6, k), 3.2, 1.6, 0, 1.1)], [p('davi', t, mix(-4.6, 0.4, k), 0.4, 'parado', { giro: PI / 2 - 0.3, passo: u * 10, bD: [1.3, 0] })]),
  (u, t, k) => vale(cam(0, 7, -2, zoom(24, 21, k), -0.06), t, [coisa('paes', 0, 0, 0.5, 0, 1.3)], [p('davi', t, -3.6, 0, 'falar', { giro: 0.6 }), p('irmao1', t, 3, -1, 'parado', { giro: -0.5, boca: 'riso' }), p('irmao2', t, 6.4, -5, 'parado', { giro: -0.5 })]));
// 12. um gigante enorme
frase(12,
  (u, t, k) => vale(cam(0, 9, -10, zoom(42, 38, k), 0, 0.06), t, [golias(t, mix(14, 4, suave(0, 1.2, u)), -16, 'parado', { giro: -0.4, passo: u < 1.2 ? u * 6 : undefined }), lancaG(12, -16)], [povo(t, 'parado', { boca: 'susto' }, -1)]),
  (u, t, k) => vale(cam(1, mix(6, 17, suave(0, 1.2, u)), -10, zoom(30, 34, k), 0.05, -0.14), t, [golias(t, 1, -10, 'maos'), lancaG(9, -10)]));
// 13. o nome dele
frase(13,
  (u, t, k) => vale(cam(1, 19, -8, zoom(17, 15, k), 0.08, -0.06), t, [golias(t, 1, -8, 'parado', { boca: 'sorriso' }), lancaG(9, -8)], [], { over: g => relampago(g, -1) }));
// 14. alto, forte, barulhento
frase(14,
  (u, t, k) => vale(cam(1, 13, -8, zoom(32, 29, k), -0.14, -0.06), t, [golias(t, 1, -8), lancaG(9, -8)], [p('davi', t, -6, -6, 'parado', { giro: 1.0, cab: [-0.5, 0, 0] })]),
  (u, t, k) => vale(cam(1, 13, -8, zoom(24, 21, k), 0.12, -0.04), t, [golias(t, 1, -8, 'festa', { boca: 'sorriso' }), coisa('escudo', -7.6, 9, -6, 0.3, 1.2)]),
  (u, t, k) => vale(cam(1, 18, -8, zoom(15, 13, k), -0.05, -0.04), t, [golias(t, 1, -8, 'maos', { boca: 'susto', jx: 0.2 * Math.sin(t * 40) })]));
// 15. gritava
frase(15,
  (u, t, k) => vale(cam(0, 18, -8, zoom(20, 18, k), 0.1, -0.08), t, [golias(t, 0.3 * Math.sin(t * 34), -8, 'erguer', { boca: 'susto' })]),
  (u, t, k) => vale(cam(0, 7, -3, zoom(26, 23, k), -0.1), t, [], povo(t, 'maos', { boca: 'susto', jx: 0.12 * Math.sin(t * 38) })));
// 16. os soldados tremiam
frase(16,
  (u, t, k) => vale(cam(-0.6, 7.6, -4, zoom(17, 15, k), 0.12), t, [], povo(t, 'maos', { boca: 'triste', jx: 0.16 * Math.sin(t * 40) }), coracaoEm(u, 870, 560)));
// 17. ninguém chegava perto
frase(17,
  (u, t, k) => vale(cam(0, 9, -8, zoom(38, 35, k), 0.16, 0.14), t, [golias(t, 6, -20, 'parado', { giro: -0.5 }), lancaG(14, -20)], povo(t, 'triste', { giro: 0.3, z: mix(-1, 2, k) }, 1)));
// 18. Davi não teve medo
frase(18,
  (u, t, k) => vale(cam(-1, 8, 0, zoom(18, 16, k), 0.08), t, [golias(t, 7, -26, 'parado', { giro: -0.3 })], [p('davi', t, mix(-6, -1, suave(0, 1, u)), 0, 'parado', { giro: 0.2, passo: u < 1 ? u * 10 : undefined, boca: 'riso' })]));
// 19. Deus estava com ele
frase(19,
  (u, t, k) => vale(cam(0, 8, 0, zoom(22, 19, k), -0.08, 0.04), t, [], [p('davi', t, 0, 0, 'orar')], { ceu: 'manha', ...luz(540, 0.5) }),
  (u, t, k) => vale(cam(0, 8, 0, zoom(12.5, 11, k)), t, [], [p('davi', t, 0, 0, 'parado', { boca: 'riso' })], { ceu: 'manha', ...fs(u, 540, 620, 420) }));
// 20. cinco pedrinhas
frase(20,
  (u, t, k) => vale(cam(0, 5, 3, zoom(19, 17, k), 0, 0.28), t, [coisa('riacho', 0, 0, 4), pedras5(t, 0, 2.2, 4, u)], [p('davi', t, 0, -0.6, 'maos', { boca: 'riso', inclina: 0.3 })]),
  (u, t, k) => vale(cam(0, 8.4, 0, zoom(14, 12, k), 0.08), t, [pedras5(t, 0, 11.6, 1.5, u * 2)], [p('davi', t, 0, 0, 'erguer', { boca: 'riso' })]));
// 21. no riacho
frase(21,
  (u, t, k) => vale(cam(0, 6, 0, zoom(30, 26, k), 0.24, 0.3), t, [coisa('riacho', 0, 0, 3)], [p('davi', t, -2, -1.4, 'parado', { ajoelha: 1, giro: 0.3 })]),
  (u, t, k) => vale(cam(0, 2.6, 4, zoom(13, 11, k), -0.2, 0.38), t, [coisa('riacho', 0, 0, 4), [-3.4, -1.6, 0.4, 2.2, 3.8].map((x, i) => coisa('pedrinha', x * 0.6, 0.45, 4 + (i % 2), i, 1.1))], [], fs(u, 540, 900, 380, 6)));
// 22. na bolsa
frase(22,
  (u, t, k) => vale(cam(1, 5.4, 1, zoom(12, 10.5, k), 0.1, 0.08), t, [bolsaEm(2.2, 4, 2, 1.4), [0, 1, 2, 3, 4].map(i => { const q = lim(u * 2.6 - i * 0.35, 0, 1); return q > 0 && q < 1 ? coisa('pedrinha', 2.2 + (1 - q) * 1.5, 5 + 3 * (1 - q), 2, i, 0.9) : []; })], [p('davi', t, -0.6, 0, 'parado', { giro: 0.25, bD: [1.0, 0.1], boca: 'riso' })]));
// 23. na direção do gigante
frase(23,
  (u, t, k) => vale(cam(0, 11, -8, zoom(40, 36, k), 0, 0.06), t, [golias(t, 4, -22, 'parado', { giro: -0.2 }), lancaG(12, -22), bolsaEm(mix(-4.6, -2.6, k), 3.6, mix(3, -4, k))], [p('davi', t, mix(-6, -4, k), mix(2, -5, k), 'parado', { giro: PI - 0.4, passo: u * 10 })]),
  (u, t, k) => vale(cam(-1, 6.6, 0, zoom(19, 17, k), 0.3), t, [bolsaEm(mix(-3.2, 1.4, k), 3.2, 1.4)], [p('davi', t, mix(-4.4, 0.2, k), 0, 'parado', { giro: 1.0, passo: u * 10 })]));
// 24. o rei Saul preocupado
frase(24,
  (u, t, k) => vale(cam(0, 7.4, -3, zoom(27, 24, k), -0.1), t, [coisa('tenda', 6, 0, -10)], [p('saul', t, 2.8, -1, 'falar', { giro: -0.5, boca: 'triste' }), p('davi', t, -3, 0, 'parado', { giro: 0.6 })]),
  (u, t, k) => vale(cam(2.8, 9, -1, zoom(12.5, 11, k), -0.3), t, [coisa('tenda', 8, 0, -12)], [p('saul', t, 2.8, -1, 'triste', { giro: -0.4 })]));
// 25. confiava de todo o coração
frase(25,
  (u, t, k) => vale(cam(-3, 7.4, 0, zoom(13, 11.5, k), 0.24), t, [], [p('davi', t, -3, 0, 'orar', { giro: 0.3, boca: 'riso' })], coracaoEm(u, 800, 500)),
  (u, t, k) => vale(cam(0, 7.6, -1, zoom(24, 22, k), 0.06), t, [coisa('tenda', 6, 0, -10)], [p('saul', t, 2.8, -1, 'parado', { giro: -0.5 }), p('davi', t, -3, 0, 'erguer', { giro: 0.4, boca: 'riso' })]));
// 26. Golias riu
frase(26,
  (u, t, k) => vale(cam(0, 18, -8, zoom(19, 17, k), 0.1, -0.08), t, [golias(t, 0, -8, 'maos', { boca: 'susto', dy: 0.9 * Math.abs(Math.sin(t * 11)) })]),
  (u, t, k) => vale(cam(1, 12, -5, zoom(36, 33, k), -0.1, -0.02), t, [golias(t, 4, -9, 'festa', { giro: -0.5 }), lancaG(11, -9)], [p('davi', t, -5, 0, 'parado', { giro: 1.0 })]));
// 27. pequeno demais
frase(27,
  (u, t, k) => vale(cam(1, 12, -4, zoom(30, 27, k), 0.3, 0.02), t, [golias(t, 4, -7, 'apontar', { giro: -0.6 })], [p('davi', t, -4.5, 0, 'parado', { giro: 0.9, cab: [-0.5, 0, 0] })]),
  (u, t, k) => vale(cam(-4.5, 7, 0, zoom(12, 10.5, k), -0.16), t, [golias(t, 6, -30, 'parado')], [p('davi', t, -4.5, 0, 'parado', { bE: [0.3, 0.5], bD: [0.3, 0.5] })]));
// 28. a resposta corajosa (1 Samuel 17:45)
const frente = (t, x = -5) => p('davi', t, x, 0, 'falar', { giro: 0.7 });
frase(28,
  (u, t, k) => vale(cam(-3, 8, 0, zoom(15, 13, k), 0.2), t, [], [p('davi', t, -3, 0, 'falar', { giro: 0.2, boca: 'riso' })]),
  (u, t, k) => vale(cam(0.5, 12, -4, zoom(33, 31, k)), t, [golias(t, 5, -8, 'parado', { giro: -0.5 })], [p('davi', t, -5, 0, 'apontar', { giro: 0.9 })]),
  (u, t, k) => vale(cam(3, 13, -6, zoom(27, 24, k), -0.2, -0.02), t, [golias(t, 3, -7, 'parado', { giro: -0.4 }), coisa('espada', -3.6, 9, -4, 0, 1.3, -0.35), lancaG(10.5, -7)]),
  (u, t, k) => vale(cam(-4, 8, 0, zoom(14, 12.5, k), -0.2), t, [], [p('davi', t, -4, 0, 'erguer', { giro: 0.4 })], luz(540, 0.3)),
  (u, t, k) => vale(cam(-2, 10, -2, zoom(30, 26, k), 0.1, -0.06), t, [golias(t, 9, -18, 'parado', { giro: -0.4 })], [p('davi', t, -3, 0, 'erguer', { giro: 0.3, boca: 'riso' })], { ceu: 'manha', ...luz(430, 0.55) }),
  (u, t, k) => vale(cam(0, 8, -3, zoom(28, 25, k), -0.14), t, [], povo(t, 'parado', { boca: 'sorriso' }), { ceu: 'manha', ...luz(540, 0.4) }),
  (u, t, k) => vale(cam(-3, 7.8, 0, zoom(12, 10.5, k)), t, [], [p('davi', t, -3, 0, 'orar', { boca: 'riso' })], { ceu: 'manha', ...fs(u, 540, 600, 420) }),
  (u, t, k) => vale(cam(1, 14, -6, zoom(30, 28, k), 0.12, -0.06), t, [golias(t, 3, -8, 'triste', { giro: -0.4, boca: 'susto' })], [p('davi', t, -6, 0, 'apontar', { giro: 0.9 })]));
// 29. pegou uma pedrinha
frase(29,
  (u, t, k) => vale(cam(1, 6, 1, zoom(12, 10.5, k), -0.06, 0.06), t, [bolsaEm(2.2, 3.8, 2, 1.4), coisa('pedrinha', 2.2, mix(4.2, 8.4, suave(0.1, 0.9, u)), 2.2, 0, 1.4)], [p('davi', t, -0.6, 0, 'parado', { giro: 0.25, bD: [1.0 + suave(0.1, 0.9, u), 0.2] })]));
// 30. girou a funda
const girando = (t, x) => p('davi', t, x, 0, 'parado', { giro: 0.35, bD: [0.2, 2.35], bE: [0.5, 0.3], boca: 'riso' });
frase(30,
  (u, t, k) => vale(cam(0, 8.6, 0, zoom(18, 16, k), 0.06), t, [fundaGira(t, 3.3, 9.1, 0.8, mix(8, 20, k))], [girando(t, 0)]),
  (u, t, k) => vale(cam(1.6, 9.6, 0, zoom(12, 11, k), -0.2), t, [fundaGira(t, 3.3, 9.1, 0.8, 20)], [girando(t, 0)], fs(u, 700, 620, 300, 6)));
// 31. a pedrinha voou
const voo = u => { const q = lim(u / 1.5, 0, 1); return [mix(-5, 7, q), mix(10, 22.6, q) + 3 * Math.sin(q * PI), mix(1, -1.5, q)]; };
frase(31,
  (u, t, k) => { const [x, y, z] = voo(u); return vale(cam(x * 0.6, y * 0.75 + 2, -1, 30, 0, 0.02), t, [coisa('pedrinha', x, y, z, t * 9, 1.8), golias(t, 7, -3, 'parado', { giro: -0.4, boca: 'susto' })], [girando(t, -7)], { over: (g, P) => { for (let i = 1; i < 5; i++) { const a = voo(u - i * 0.07); estrela(g, ...P(...a), 30 - i * 5, 0.8 - i * 0.15); } } }); });
// 32. acertou na testa
frase(32,
  (u, t, k) => { const q = suave(0, 0.45, u), y = q < 1 ? 22.6 : 22.6 - (u - 0.45) * 14; return vale(cam(6, 20, -3, zoom(19, 17, k), -0.1, 0), t, [golias(t, 7, -3, 'parado', { giro: -0.25, boca: u < 0.45 ? 'sorriso' : 'susto', inclina: -0.12 * suave(0.45, 0.8, u) }), coisa('pedrinha', mix(-3, 6.2, q), y, 0.6, t * 9, 1.7)], [], { over: (g, P) => { if (u > 0.45) faiscas(g, ...P(6.4, 23, 0), 230, u - 0.3, 9); } }); });
// 33. Golias caiu, pum!
frase(33,
  (u, t, k) => vale(cam(mix(7, 17, suave(0, 0.8, u)), 10, -4, zoom(46, 52, k), 0, 0.05), t, [caido(t, 4, -4, u)], [p('davi', t, -4, 0, 'parado', { giro: 0.8 })], { over: (g, P) => { if (u > 0.6) faiscas(g, ...P(24, 8, -4), 230, u - 0.5, 8); } }),
  (u, t, k) => vale(cam(20, 7, -4, zoom(32, 29, k), 0.1, 0.16), t, [caido(t, 4, -4, 2)], [], { over: (g, P) => faiscas(g, ...P(24.5, 7, -2), 260, u + 0.2, 9) }));
// 34. o povo comemorou
frase(34,
  (u, t, k) => vale(cam(0, 8.6, -3, zoom(30, 26, k), 0.08, 0.06), t, [], [povo(t, 'festa'), p('davi', t, 0, 2, 'festa')], fs(u, 540, 420, 460, 12)));
// 35. venceu porque confiou
frase(35,
  (u, t, k) => vale(cam(0, 8, 0, zoom(19, 16, k), -0.1), t, [], [p('davi', t, 0, 0, 'orar', { boca: 'riso' })], { ceu: 'manha', ...luz(540, 0.5) }),
  (u, t, k) => vale(cam(0, 7.6, -1, zoom(27, 25, k), 0.12), t, [], [p('davi', t, 0, 0, 'erguer', { boca: 'riso' }), p('saul', t, 4.4, -3, 'festa'), p('irmao1', t, -4.4, -3, 'festa')], { ceu: 'manha' }));
// 36. não foi o tamanho
frase(36,
  (u, t, k) => vale(cam(0, 13, -5, zoom(34, 31, k), -0.16, -0.02), t, [golias(t, 4, -8, 'triste', { giro: -0.5, boca: 'sorriso' })], [p('davi', t, -4, 0, 'parado', { giro: 0.6, boca: 'riso' })]));
// 37. a fé no coração
frase(37,
  (u, t, k) => vale(cam(0, 7.8, 0, zoom(13, 11, k)), t, [], [p('davi', t, 0, 0, 'orar', { boca: 'riso' })], { ceu: 'tarde', ...coracaoEm(u, 540, 370) }));
// 38. Bento entendeu
frase(38,
  (u, t, k) => escola(cam(0, 7.4, 0, zoom(19, 17, k), 0.08), t, [livros(1, 5.4, -8)], [bento(t, { x: -2.4, giro: 0.35, boca: 'riso' }), jesus(t, { x: 2.4, giro: -0.35, ato: 'falar' })]),
  (u, t, k) => escola(cam(-2.4, 8, 0, zoom(12, 10.5, k), -0.1), t, [], [bento(t, { x: -2.4, boca: 'riso' })], fs(u, 540, 560, 400)));
// 39. o medo foi embora
frase(39,
  (u, t, k) => escola(cam(0, 9, -2, zoom(27, 24, k), 0.14, 0.02), t, [livros(mix(1, 0.34, suave(0, 1.4, u)), 2.6, -2)], [bento(t, { x: -3, giro: 0.6 })], fs(u, 720, 900, 320, 7)));
// 40. Bento orou
frase(40,
  (u, t, k) => escola(cam(0, 6, 0, zoom(21, 19, k), 0.08), t, [], [bento(t, { x: -2.2, ato: 'orar', ajoelha: 1, giro: 0.2 }), jesus(t, { giro: -0.35 })], { ceu: 'tarde', ...luz(380, 0.3) }),
  (u, t, k) => escola(cam(-2.2, 5.4, 0, zoom(11, 10, k), 0.16), t, [], [bento(t, { x: -2.2, ato: 'orar', ajoelha: 1, giro: 0.15 })], { ceu: 'tarde', ...fs(u, 540, 700, 420) }));
// 41. com Deus eu consigo
frase(41,
  (u, t, k) => escola(cam(0, 8, -2, zoom(20, 18, k), -0.1, -0.02), t, [livros(0.34, 4.4, -3)], [bento(t, { x: -1.4, ato: 'erguer', boca: 'riso' })], { ceu: 'tarde', ...luz(470, 0.4) }));
// 42. mesmo quando parece grande
frase(42,
  (u, t, k) => escola(cam(0, 10, -5, zoom(32, 29, k), 0, 0.06), t, [livros(1.05, 5, -7)], [bento(t, { x: -3, giro: 0.7, boca: 'riso' }), jesus(t, { x: 1.4, z: -0.6, giro: 0.3, ato: 'apontar' })], { ceu: 'tarde' }));
// 43. com Jesus não precisa ter medo: a dupla grande no final
frase(43,
  (u, t, k) => escola(cam(0, 7.4, 0, zoom(17, 15, k)), t, [], [bento(t, { x: -2.1, giro: 0.2, boca: 'riso' }), jesus(t, { x: 2.1, giro: -0.2, bE: [0.4, 1.4] })], { ceu: 'tarde', ...fs(u, 540, 520, 440, 9) }));

// ---------- som: só o que aparece na tela ----------
const PARTES = [[0, 'Am F C G'], [inicio(3), 'Am Dm Am E'], [inicio(6), 'F C G C'], [inicio(8), 'C G Am F'], [inicio(12), 'Am Dm F E'], [inicio(18), 'F G C Am'], [inicio(26), 'Am F Dm E'], [inicio(34), 'C F G C'], [inicio(38), 'F C G C']];
const REF = { texto: '1 Samuel 17:45', ini: inicio(28), fim: inicio(29) };
const INICIOS = TOMADAS.map(c => c[0]);
const ef = (n, i, tipo, d = 0, dur) => EFEITOS.push([INICIOS.filter(x => x >= (n ? inicio(n) - 0.01 : 0))[i] + d, tipo, dur]);
ef(1, 0, 'brilho'); ef(2, 0, 'impacto', 0.7); ef(3, 1, 'pop', 0.2); ef(6, 1, 'chegada'); ef(7, 0, 'pop');
ef(8, 0, 'passaro', 0.1); ef(9, 1, 'passaro', 0.1); ef(12, 0, 'batida', 0.35); ef(12, 0, 'batida', 0.95); ef(16, 0, 'batida', 0.1); ef(16, 0, 'batida', 0.75);
ef(20, 0, 'agua', 0.1); ef(21, 1, 'agua'); ef(22, 0, 'pop', 0.3); ef(22, 0, 'pop', 0.7); ef(29, 0, 'pop', 0.2); ef(30, 1, 'brilho');
ef(32, 0, 'batida', 0.45); ef(33, 0, 'impacto', 0.7); ef(34, 0, 'festa'); ef(37, 0, 'batida', 0.1); ef(39, 0, 'brilho', 0.2); ef(40, 0, 'brilho'); ef(43, 0, 'chegada', 0.2);

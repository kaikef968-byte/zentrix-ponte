'use strict';
/* O barquinho na tempestade: as tomadas, frase por frase da narração. */
const quarto = (c, t, itens, spr, extra = {}) => cena('quartoTempestade', c, [chuva(t, -12), itens], { spr, ceu: 'tempestade', noite: 0.3, ...extra });
/* o lago: forca 0 = calmo, 1 = tempestade. As ondas ficam atrás e uma, baixa, na frente. */
function lago(t, c, forca, itens = [], extra = {}) {
  const agua = [coisa('mar', 0, -0.4, 0), [[-34, 1.6], [-18, 1.5], [-9, 1.1], [9, 0.55]].map(([z, a], i) => coisa('onda', 4 * Math.sin(t * (0.6 + forca) + i * 2), -0.9 + forca * a * (1 + 0.7 * Math.sin(t * 3.2 + i * 1.6)), z, 0, 1))];
  const vento = forca > 0.5 ? [nuvens(t, 1, 24, -40), chuva(t, -14), chuva(t, 4, 3)] : [];
  return cena('lago', c, [agua, vento, itens], { ceu: forca > 0.5 ? 'tempestade' : forca > 0.15 ? 'nublado' : 'dia', noite: 0.25 * forca, centro: [0, 3, -6], ...extra });
}
// barco com quem está dentro, balançando
function barco(t, forca, gentes = [], x = 0, z = 0, extra = []) {
  const M0 = M.de(M.t(x, forca * 1.3 * Math.sin(t * 3.1), z), M.rz(forca * 0.17 * Math.sin(t * 2.3)));
  return mover([coisa('barco', 0, 0, 0), gentes, extra], M0);
}
const abordo = (q, x, ato, t, o = {}) => gente(q, x, 0, o.giro || 0, ato, t, o, 0.45);
const tres = (t, ato, o = {}) => [abordo('pedro', -5.6, ato, t, { giro: 0.3, ...o }), abordo('tiago', -1.8, ato, t, o), abordo('joao', 2.0, ato, t, o)];
// Jesus dormindo na parte de trás, sobre a almofada
function jesusDorme(t, x = 0, y = 2.3) {
  const R = M.de(M.t(x, y + 1.4, 0.2), M.rz(PI / 2 - 0.08), M.t(0, -5.2, 0));
  return [coisa('almofada', x - 4.6, y + 0.9, 0.2), pessoa('jesusSono', 0, 0, 0, 0, { bE: [0, 0.05], bD: [0, 0.05], cab: [0.05, 0, 0.1 + 0.03 * Math.sin(t * 1.8)] }).map(p => ({ ...p, m: M.mul(R, p.m) }))];
}
const agua = (x, y, z, u, s = 1) => u < 0 || u > 0.7 ? [] : coisa('respingo', x, y + 3 * Math.sin(u / 0.7 * PI), z, 0, s * (0.4 + u * 1.4));
const sono = (t, x, y, z) => { const R = M.de(M.t(x, y + 1.4, z), M.rz(PI / 2 - 0.1), M.t(0, -5.2, 0)); return pessoa('bentoSono', 0, 0, 0, 0, { bE: [0, 0.05], bD: [0, 0.05], cab: [0.08, 0, 0.1 + 0.02 * Math.sin(t * 2)] }).map(p => ({ ...p, m: M.mul(R, p.m) })); };
const naCama = t => [sono(t, -9.2, 2.3, -4), coisa('cobertor', -7.6, 3.9, -3.4), coisa('travesseiro', -13.2, 3.2, -5)];
const escondido = t => [sono(t, -9.2, 2.3, -4), coisa('cobertor', -7.6, 3.9, -3.4), coisa('travesseiro', -12.5 + 0.12 * Math.sin(t * 34), 5.1, -3.2, 0.2, 1.05, -0.15)];

// 0. gancho: o barquinho no meio da tempestade, Bento e Jesus na frente
frase(0,
  (u, t, k) => lago(t, cam(0, 9, -3, zoom(35, 31, k), 0, 0.1), 1, [coisa('pier', 0, 0, 0), barco(t, 1, [tres(t, 'maos', { boca: 'susto' })], 0, -12)], { spr: [bento(t, { x: -3.8, z: 6, giro: 0.25, boca: 'susto' }), jesus(t, { x: 4.0, z: 6, giro: -0.25, ato: 'falar' })], over: g => relampago(g, u - 0.35, 820) }),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(36, 31, k), 0.2, 0.1), 1, [barco(t, 1, [tres(t, 'maos', { boca: 'susto' })]), agua(-8, 0, 4, u - 0.2, 1.4)]),
  (u, t, k) => lago(t, cam(1, 6.4, 0, zoom(22, 18, k), -0.2, 0.08), 0.85, [barco(t, 0.5, [abordo('jesus', 1, 'parado', t, { boca: 'sorriso' })])], { over: g => raioDeLuz(g, 540, 0.3) }));
// 1. o trovão e o travesseiro
frase(1,
  (u, t, k) => quarto(cam(0, 9, -6, zoom(27, 23, k)), t, [], [bento(t, { x: -2, z: -2, giro: PI - 0.3 })], { over: g => relampago(g, u - 0.25, 600) }),
  (u, t, k) => quarto(cam(-1.2, 7, 0, zoom(15, 13.5, k)), t, [], [bento(t, { x: -1.2, jx: 0.09 * Math.sin(t * 42), ato: 'maos', boca: 'susto' })], { over: g => coracao(g, 860, 720, 1.3 * bate(u)) }),
  (u, t, k) => quarto(cam(-10.4, 4.6, -4, zoom(19, 17, k), 0.12, 0.24), t, [escondido(t)], [], { over: g => relampago(g, u - 0.6, 900) }));
// 2. chama Jesus, que senta pertinho
frase(2,
  (u, t, k) => quarto(cam(-8.6, 6, -4, zoom(20, 18, k), 0.2, 0.18), t, [escondido(t)], []),
  (u, t, k) => quarto(cam(-6, 6.6, -4, zoom(40, 37, k), 0.06, 0.16), t, [naCama(t)], [jesus(t, { x: mix(4, -4.6, suave(0, 1.0, u)), z: -1.4, giro: -1.1, ...(u < 1 ? { passo: u * 10 } : {}) })], { noite: 0.2 }),
  (u, t, k) => quarto(cam(-6.6, 6, -3, zoom(36, 33, k), 0.1, 0.16), t, [naCama(t)], [jesus(t, { x: -4.6, z: -1, giro: -1.1, ajoelha: 1, ato: 'falar' })], { noite: 0.15, ceu: 'noite' }));
// 3. entrou no barco com os discípulos
frase(3,
  (u, t, k) => quarto(cam(0, 7, 0, zoom(16, 14.5, k), 0.14), t, [], [jesus(t, { x: 0, ato: 'falar', boca: 'riso' })]),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(38, 34, k), 0.05, 0.1), 0, [barco(t, 0.06, [abordo('jesus', 5.6, 'falar', t, { giro: -0.4 }), tres(t, 'parado')])]),
  (u, t, k) => lago(t, cam(3, 8, 0, zoom(22, 20, k), -0.15, 0.06), 0, [barco(t, 0.06, [abordo('jesus', 4.4, 'parado', t, { boca: 'riso' }), abordo('pedro', -0.6, 'falar', t, { giro: 0.5 })])]));
// 4. Pedro, Tiago e João pescando
const pescador = (q, x, c) => (u, t, k) => lago(t, cam(x, 8, 0, zoom(14, 12.5, k), c, 0.04), 0, [barco(t, 0.05, [abordo(q, x, 'maos', t, { boca: 'riso' })], 0, 0, [coisa('rede', x, 4.6 + 0.15 * Math.sin(t * 3), 3.4)])]);
frase(4,
  pescador('pedro', -5.6, 0.12), pescador('tiago', 0, -0.05), pescador('joao', 5.6, -0.14),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(36, 33, k), -0.06, 0.12), 0, [barco(t, 0.06, [tres(t, 'maos', { boca: 'riso' })], 0, 0, [coisa('rede', -2, 2.0, 3.4)]), [-7, 3, 8].map((x, i) => coisa('peixe', x, -0.6 + 3.2 * Math.max(0, Math.sin(t * 4 + i * 2)), 6, i, 1.2, 0.6 * Math.cos(t * 4 + i * 2)))]));
// nomes entram na palavra certa
{ const i = TOMADAS.findIndex(c => c[0] >= inicio(4) - 0.01); [0, 1, 3, 4].forEach((k, j) => { TOMADAS[i + j][0] = palavra(4, k); }); }
// 5. Jesus cansado dormiu atrás
frase(5,
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(30, 26, k), 0.08, 0.2), 0, [barco(t, 0.06, [jesusDorme(t, -1)])], { ceu: 'tarde' }),
  (u, t, k) => lago(t, cam(-4.6, 4.4, 0, zoom(14, 12, k), 0.16, 0.18), 0, [barco(t, 0.05, [jesusDorme(t, -1)])], { ceu: 'tarde', over: (g, P) => zzz(g, ...P(-4.5, 7, 0), t) }));
// 6. o vento forte
frase(6,
  (u, t, k) => lago(t, cam(0, 12, -20, zoom(40, 36, k), 0, 0.04), mix(0.2, 1, k), [nuvens(t, suave(0, 0.8, u), 24, -36), barco(t, mix(0.1, 0.6, k), [tres(t, 'parado', { boca: 'susto' })], 0, -6)], { over: g => relampago(g, u - 0.3, 300) }),
  (u, t, k) => lago(t, cam(0, 6, -4, zoom(37, 33, k), -0.18, 0.08), 1, [barco(t, 1, [tres(t, 'maos', { boca: 'susto' })]), coisa('onda', 3 * Math.sin(t), 1.0 + 1.6 * suave(0, 1, k), -7, 0, 1.3)]));
// 7. as ondas batem e a água entra
const poca = (y, t) => ({ peca: G.coisa.mar, m: M.de(M.t(0, y + 0.08 * Math.sin(t * 7), 0), M.s(0.072, 0.02, 0.034), M.t(0, 0, 20)) });
frase(7,
  (u, t, k) => lago(t, cam(-4, 5, 0, zoom(24, 21, k), 0.3, 0.14), 1, [barco(t, 1, [tres(t, 'maos', { boca: 'susto' })]), agua(-9, 0, 4, u, 1.8), agua(-5, 0, 5, u - 0.6, 1.4)]),
  (u, t, k) => lago(t, cam(3, 5, 0, zoom(23, 20, k), -0.25, 0.22), 1, [barco(t, 0.7, [abordo('tiago', 1, 'maos', t, { boca: 'susto', inclina: 0.3 }), abordo('joao', 6, 'maos', t, { boca: 'susto', inclina: 0.3 })], 0, 0, [poca(mix(0.6, 1.8, k), t)]), agua(8, 1, 3, u - 0.1, 1.5), agua(-2, 1, 3, u - 0.6, 1.1)]),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(37, 34, k), 0.1, 0.24), 1, [barco(t, 0.8, [tres(t, 'maos', { boca: 'susto' })], 0, 0, [poca(1.8, t)]), agua(7, 0, 5, u - 0.15, 2)], { over: g => relampago(g, u - 0.5, 760) }));
// 8. muito medo de afundar
frase(8,
  (u, t, k) => lago(t, cam(-3.6, 8.4, 0, zoom(14, 12.5, k), 0.1), 0.9, [barco(t, 0.35, [abordo('pedro', -5.4, 'maos', t, { boca: 'susto', jx: 0 }), abordo('tiago', -1.6, 'maos', t, { boca: 'susto' })])]),
  (u, t, k) => lago(t, cam(2, 8.4, 0, zoom(13, 11.5, k), -0.1), 0.9, [barco(t, 0.35, [abordo('joao', 2, 'maos', t, { boca: 'susto' })])], { over: g => coracao(g, 850, 600, 1.3 * bate(u)) }));
// 9. acordam Jesus
const emVolta = (t, o) => [mover([gente('pedro', -5, -1.6, 0.5, 'maos', t, o, 0.45), gente('joao', 4.4, -1.8, -0.5, 'maos', t, o, 0.45), gente('tiago', 0.4, -2.2, 0, 'erguer', t, o, 0.45)], M.id())];
frase(9,
  (u, t, k) => lago(t, cam(0, 6.4, 0, zoom(28, 25, k), 0.14, 0.2), 1, [barco(t, 0.3, [jesusDorme(t, -0.6), emVolta(t, { boca: 'susto' })])]),
  (u, t, k) => lago(t, cam(-1, 9, -1, zoom(15, 13.5, k), -0.1, 0.1), 1, [barco(t, 0.3, [jesusDorme(t, -0.6), abordo('pedro', -1.5, 'erguer', t, { boca: 'susto' })])], { over: g => relampago(g, u - 0.3, 300) }),
  (u, t, k) => lago(t, cam(-4.6, 5, 0, zoom(13, 11, k), 0.1, 0.18), 1, [barco(t, 0.25, [jesusDorme(t, -0.6)])], { over: g => { if (u > 0.5) faiscas(g, 540, 700, 300, u - 0.5, 5); } }));
// 10. Jesus levanta com calma
frase(10,
  (u, t, k) => { const q = suave(0.1, 1.2, u), R = M.de(M.t(-0.6 * (1 - q), mix(2.6, 0.45, q), 0), M.rz((PI / 2 - 0.08) * (1 - q)), M.t(0, -5.2 * (1 - q), 0)); return lago(t, cam(0, 7, 0, zoom(24, 21, k), 0.06, 0.12), 1, [barco(t, 0.3, [pessoa('jesus', 0, 0, 0, 0, {}).map(p => ({ ...p, m: M.mul(R, p.m) }))])]); },
  (u, t, k) => lago(t, cam(0, 8.6, 0, zoom(15, 13, k), -0.12), 1, [barco(t, 0.25, [abordo('jesus', 0, 'parado', t)])], { over: g => raioDeLuz(g, 540, 0.3) }));
// 11. fala com o vento e as ondas
frase(11,
  (u, t, k) => lago(t, cam(0, 7, -2, zoom(30, 27, k), 0.16, 0.1), 1, [barco(t, 0.55, [abordo('jesus', 2, 'erguer', t), abordo('pedro', -5.4, 'maos', t, { boca: 'susto', giro: 0.6 })])]),
  (u, t, k) => lago(t, cam(1, 8, -10, zoom(44, 40, k), -0.1, 0.12), 1, [barco(t, 0.6, [abordo('jesus', 0, 'erguer', t)])], { over: g => relampago(g, u - 0.2, 200) }));
// 12. "Aquieta-te, acalma-te"
frase(12,
  (u, t, k) => lago(t, cam(0, 8.8, 0, zoom(14, 12, k)), mix(1, 0.8, k), [barco(t, 0.15, [abordo('jesus', 0, 'apontar', t, { boca: 'riso' })])], { over: g => raioDeLuz(g, 540, 0.35) }),
  (u, t, k) => lago(t, cam(0, 7, 0, zoom(27, 24, k), 0.2, 0.1), mix(0.8, 0.4, k), [barco(t, mix(0.45, 0.2, k), [abordo('jesus', 1, 'erguer', t)])], { ceu: 'nublado', over: g => faiscas(g, 540, 600, 430, u, 10) }));
// 13. o vento parou
frase(13,
  (u, t, k) => lago(t, cam(0, 11, -20, zoom(42, 38, k), 0, 0.06), mix(0.45, 0, suave(0, 0.8, u)), [barco(t, mix(0.2, 0.02, k), [abordo('jesus', 1, 'parado', t)], 0, -4)], { over: g => raioDeLuz(g, 700, 0.35 * suave(0.2, 1, u)) }),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(38, 34, k), -0.12, 0.14), 0, [barco(t, 0.02, [tres(t, 'parado'), abordo('jesus', 5.8, 'parado', t, { giro: -0.4 })])], { over: g => faiscas(g, 540, 560, 460, u, 12) }),
  (u, t, k) => lago(t, cam(0, 14, -30, zoom(44, 40, k), 0.2, 0.02), 0, [barco(t, 0.02, [tres(t, 'parado'), abordo('jesus', 5.8, 'parado', t, { giro: -0.4 })], 4, -10)]));
// 14. discípulos admirados
frase(14,
  (u, t, k) => lago(t, cam(-1.8, 8, 0, zoom(22, 20, k), 0.1), 0, [barco(t, 0.03, [tres(t, 'parado', { boca: 'susto' })])]),
  (u, t, k) => lago(t, cam(-3.6, 9, 0, zoom(12.5, 11, k), -0.12), 0, [barco(t, 0.03, [abordo('pedro', -5.4, 'maos', t, { boca: 'riso', giro: 0.4 }), abordo('tiago', -1.6, 'parado', t, { boca: 'susto' })])], { over: g => faiscas(g, 540, 560, 420, u, 8) }));
// 15. quem é esse?
frase(15,
  (u, t, k) => lago(t, cam(-1.8, 8.4, 0, zoom(19, 17, k), -0.1), 0, [barco(t, 0.03, [abordo('pedro', -4.4, 'falar', t, { giro: 0.9, boca: 'susto' }), abordo('joao', 0.8, 'parado', t, { giro: -0.9, boca: 'susto' })])]),
  (u, t, k) => lago(t, cam(3.6, 8.6, 0, zoom(14, 12.5, k), 0.14), 0, [barco(t, 0.03, [abordo('jesus', 3.6, 'parado', t, { boca: 'sorriso' })])], { over: g => raioDeLuz(g, 540, 0.3) }));
// 16. por que tanto medo?
frase(16,
  (u, t, k) => lago(t, cam(0, 7.4, 0, zoom(30, 27, k), 0.12, 0.1), 0, [barco(t, 0.03, [abordo('jesus', 5.2, 'falar', t, { giro: -0.6 }), abordo('pedro', -4.6, 'triste', t, { giro: 0.5 }), abordo('tiago', -0.8, 'triste', t, { giro: 0.4 })])]),
  (u, t, k) => lago(t, cam(3, 8.8, 0, zoom(13, 11.5, k), -0.1), 0, [barco(t, 0.03, [abordo('jesus', 3, 'falar', t, { giro: -0.35 })])]));
// 17. a fé vence o medo
frase(17,
  (u, t, k) => lago(t, cam(-1.8, 8.2, 0, zoom(21, 19, k)), 0, [barco(t, 0.03, [tres(t, 'orar', { boca: 'sorriso' })])], { ceu: 'manha', over: g => raioDeLuz(g, 540, 0.3) }),
  (u, t, k) => lago(t, cam(1, 7, 0, zoom(28, 25, k), -0.14, 0.1), 0, [barco(t, 0.03, [abordo('jesus', 4.6, 'parado', t, { boca: 'riso' }), tres(t, 'festa')])], { ceu: 'manha', over: g => coracao(g, 540, 330, 1.2 * bate(u)) }));
// 18. o trovão já não assusta
frase(18,
  (u, t, k) => quarto(cam(-1, 7.4, -2, zoom(20, 18, k), 0.12), t, [], [bento(t, { x: -1.4, cab: [-0.06, 0, 0] })], { over: g => relampago(g, u - 0.5, 800) }),
  (u, t, k) => quarto(cam(-1.4, 7.4, 0, zoom(13, 11.5, k)), t, [], [bento(t, { x: -1.4, boca: 'riso', inclina: -0.04 - 0.05 * Math.sin(u * 3) })], { noite: 0.15, ceu: 'noite', over: g => faiscas(g, 540, 620, 380, u, 7) }));
// 19. Jesus está sempre pertinho
frase(19,
  (u, t, k) => quarto(cam(0, 6.6, 0, zoom(23, 21, k), -0.08), t, [], [bento(t, { x: -2.6, giro: 0.45 }), jesus(t, { giro: -0.45, ato: 'falar' })], { noite: 0.15, ceu: 'noite' }),
  (u, t, k) => quarto(cam(0, 7.2, 0, zoom(15, 13.5, k)), t, [], [bento(t, { x: -1.5, giro: 0.25, boca: 'riso' }), jesus(t, { x: 1.7, z: -0.4, giro: -0.2, bE: [0.4, 1.5], cab: [0.12, -0.25, -0.08] })], { noite: 0.1, ceu: 'noite', over: g => faiscas(g, 540, 620, 360, u, 7) }));
// 20 a 22. Marcos 4:39
frase(20,
  (u, t, k) => quarto(cam(0, 7.4, 0, zoom(24, 22, k)), t, [coisa('rolo', 0, 13.6 + 0.15 * Math.sin(t * 2), -1.5, 0, 0.2 + 0.8 * suave(0, 0.4, u))], [bento(t, { giro: 0.25, cab: [-0.2, 0.1, 0] }), jesus(t, { giro: -0.25, ato: 'erguer', boca: 'riso' })], { noite: 0.15, ceu: 'noite', over: (g, P) => faiscas(g, ...P(0, 13.6, -1.5), 280, u, 8) }),
  (u, t, k) => lago(t, cam(0, 8, -10, zoom(36, 33, k), 0.16, 0.08), 1, [barco(t, 0.6, [abordo('jesus', 0, 'parado', t)])], { over: g => relampago(g, u - 0.4, 800) }));
frase(21,
  (u, t, k) => lago(t, cam(0, 7.6, 0, zoom(24, 21, k), -0.12, 0.08), 1, [barco(t, 0.4, [abordo('jesus', 0, 'erguer', t)])]),
  (u, t, k) => lago(t, cam(0, 8.6, 0, zoom(15, 13.5, k), 0.1), mix(1, 0.6, k), [barco(t, 0.2, [abordo('jesus', 0, 'apontar', t, { boca: 'riso' })])], { over: g => raioDeLuz(g, 540, 0.35) }));
frase(22,
  (u, t, k) => lago(t, cam(0, 9, -6, zoom(34, 31, k), -0.14, 0.08), mix(0.5, 0.1, k), [barco(t, mix(0.3, 0.05, k), [abordo('jesus', 0, 'erguer', t)])], { ceu: 'nublado' }),
  (u, t, k) => lago(t, cam(0, 6, 0, zoom(38, 35, k), 0.1, 0.14), 0, [barco(t, 0.02, [tres(t, 'parado'), abordo('jesus', 5.8, 'parado', t, { giro: -0.4 })])], { over: g => faiscas(g, 540, 560, 460, u, 12) }));
// 23. Bento ora
frase(23,
  (u, t, k) => quarto(cam(0, 6.2, 0, zoom(21, 19, k), 0.1), t, [], [bento(t, { x: -2, ato: 'orar', ajoelha: 1, giro: 0.2 }), jesus(t, { giro: -0.35 })], { noite: 0.15, ceu: 'noite', over: g => raioDeLuz(g, 380, 0.25) }),
  (u, t, k) => quarto(cam(-2, 5.4, 0, zoom(11, 10, k), 0.16), t, [], [bento(t, { x: -2, ato: 'orar', ajoelha: 1, giro: 0.15 })], { noite: 0.15, ceu: 'noite', over: g => faiscas(g, 540, 700, 420, u, 8) }));
// 24. dorme tranquilo
frase(24,
  (u, t, k) => quarto(cam(-6.4, 6.6, -4, zoom(32, 29, k), 0.06, 0.16), t, [naCama(t)], [jesus(t, { x: -0.6, z: -3.6, giro: -0.9 })], { noite: 0.35, ceu: 'noite', over: (g, P) => zzz(g, ...P(-12, 7, -4), t) }),
  (u, t, k) => quarto(cam(-11, 4.6, -4, zoom(18, 16, k), 0.12, 0.28), t, [naCama(t)], [], { noite: 0.35, ceu: 'noite', over: (g, P) => zzz(g, ...P(-11.5, 6.5, -4), t) }));

// ---------- som: só o que aparece na tela ----------
const PARTES = [[0, 'Am Dm Am E'], [inicio(2), 'F C G C'], [inicio(3), 'C G Am F'], [inicio(6), 'Am Dm F E'], [inicio(9), 'Am F Dm E'], [inicio(13), 'F G C Am'], [inicio(18), 'C F G C'], [inicio(20), 'F C G Am'], [inicio(23), 'F C G C']];
const REF = { texto: 'Marcos 4:39', ini: inicio(20), fim: inicio(23) };
const INICIOS = TOMADAS.map(c => c[0]);
const tomada = (n, i = 0) => INICIOS.filter(x => x >= (n ? inicio(n) - 0.01 : 0))[i];
const ef = (n, i, tipo, d = 0, dur) => EFEITOS.push([tomada(n, i) + d, tipo, dur]);
ef(0, 0, 'chuva', 0, inicio(3) - 0.2); ef(0, 0, 'trovao', 0.37); ef(0, 1, 'agua', 0.2);
ef(1, 0, 'trovao', 0.27); ef(1, 1, 'batida', 0.1); ef(1, 1, 'batida', 0.75); ef(1, 2, 'trovao', 0.62);
ef(2, 1, 'chegada'); ef(4, 3, 'agua', 0.2); ef(6, 0, 'chuva', 0.2, inicio(12) - inicio(6)); ef(6, 0, 'trovao', 0.32);
ef(7, 0, 'agua'); ef(7, 0, 'agua', 0.6); ef(7, 1, 'agua', 0.1); ef(7, 2, 'agua', 0.15); ef(7, 2, 'trovao', 0.52);
ef(8, 1, 'batida', 0.1); ef(8, 1, 'batida', 0.75); ef(9, 1, 'trovao', 0.32); ef(11, 1, 'trovao', 0.22);
ef(12, 1, 'brilho'); ef(13, 1, 'chegada'); ef(14, 1, 'brilho', 0.1); ef(17, 1, 'festa');
ef(18, 0, 'chuva', 0, inicio(20) - inicio(18)); ef(18, 0, 'trovao', 0.52); ef(20, 0, 'pop'); ef(20, 1, 'trovao', 0.42); ef(22, 1, 'brilho'); ef(23, 0, 'brilho'); ef(24, 0, 'chuva', 0, EP.duracao - inicio(24) - 0.3);

'use strict';
/* Noé: as tomadas, frase por frase da narração. */
const m = (q, x, y, z, ry = 0, s = 1) => ({ peca: G.coisa[q], m: M.de(M.t(x, y, z), M.ry(ry), M.s(s)) });
const arca = (x = 0, y = 0, z = -14, rz = 0, s = 1) => coisa('arca', x, y, z, 0, s, rz);
const porta = (aberta, z = -9.3, x = 0, y = 0) => ({ peca: G.coisa.porta, m: M.de(M.t(x, y, z), M.rx(aberta * 1.52)) });
function ave(q, x, y, z, ry, t, s = 1) {
  const R = M.de(M.t(x, y, z), M.ry(ry), M.s(s)), a = 0.55 * Math.sin(t * 17 + x);
  return [{ peca: G.coisa[q], m: R }, { peca: G.coisa.asa, m: M.de(R, M.t(0.4, 0.2, 0), M.rz(a)) }, { peca: G.coisa.asa, m: M.de(R, M.t(-0.4, 0.2, 0), M.ry(PI), M.rz(a)) }];
}
// bicho andando de lado, com um balanço
const anda = (q, x, z, t, s = 1, ry = PI / 2) => coisa(q, x, 0.25 * Math.abs(Math.sin(t * 6 + x)), z, ry, s);
const fila2 = (q, x, z, t, s) => [anda(q, x, z, t, s), anda(q, x - 1.2, z + 3.6, t + 0.7, s * 0.92)];
const martelando = (quem, x, z, giro, t) => { const s = Math.abs(Math.sin(t * 8)); return [gente(quem, x, z, giro, 'parado', t, { bD: [0.7 + 1.2 * s, 0.1], inclina: 0.12, boca: 'sorriso' }), coisa('martelo', x + 2.6 * Math.cos(giro) + 1.8 * Math.sin(giro), 3.4 + 2.6 * s, z - 2.6 * Math.sin(giro) + 1.8 * Math.cos(giro), giro, 0.9, -0.5)]; };
const familia = (t, ato, z = 0, x = 0) => [gente('noe', x - 4.6, z, 0.2, ato, t), gente('esposa', x - 1.6, z - 1, 0.05, ato, t), gente('filho1', x + 1.6, z - 1, -0.05, ato, t), gente('filho2', x + 4.6, z, -0.2, ato, t)];
const vizinhos = (t, ato, z = 0, extra = {}) => [['vizinho1', -4.2, 0.25], ['vizinho2', 0, 0], ['vizinho3', 4.2, -0.25]].map(([q, x, g]) => gente(q, x, z - (x ? 0 : 1.2), g, ato, t, extra));
const altarAceso = (t, x, z) => [coisa('altar', x, 0, z), coisa('chama', x, 3.2 + 0.1 * Math.sin(t * 9), z, 0, 1 + 0.08 * Math.sin(t * 13))];
const tinta = cor => g => { g.fillStyle = cor; g.fillRect(0, 0, 1080, 1920); };

const quarto = (c, itens, spr, extra = {}) => cena('quartoNoe', c, itens, { spr, ...extra });
const campo = (c, itens, extra = {}) => cena('estaleiro', c, itens, extra);
const aguas = (t, c, nivel, itens, extra = {}) => cena('aguas', c, [coisa('mar', 0, nivel, 0), [-34, -16, 9].map((z, i) => coisa('onda', 3 * Math.sin(t * 0.7 + i * 2), nivel - 0.55 + 0.25 * Math.sin(t * 1.9 + i), z)), itens], extra);
const monte = (c, itens, extra = {}) => cena('monte', c, itens, extra);
const boiando = (t, nivel, x = 0, z = -18, s = 1) => arca(x, nivel - 0.9 + 0.3 * Math.sin(t * 1.7), z, 0.035 * Math.sin(t * 1.3), s);

// 0. gancho: a arca gigante no meio da terra seca
frase(0,
  (u, t, k) => campo(cam(0, 11, -6, zoom(42, 37, k), 0, 0.09), [arca(0, 0, -15), martelando('noe', -6.5, -6, 0.4, t)], { ceu: 'dia', spr: [bento(t, { x: -4.6, z: 9, giro: 0.25, boca: 'susto' }), jesus(t, { x: 4.8, z: 9, giro: -0.25, ato: 'falar' })] }),
  (u, t, k) => campo(cam(-4, 6.2, -5, zoom(17, 14.5, k), 0.25), [arca(2, 0, -15), martelando('noe', -5, -5, 0.5, t), coisa('tabua', -1.6, 2.4, -4, 0.4)], { over: g => faiscas(g, 640, 900, 220, u, 5) }),
  (u, t, k) => campo(cam(mix(-6, 4, k), 14, -14, zoom(58, 52, k), mix(-0.3, 0.15, k), 0.2), [arca(), martelando('noe', -12, -6, 0.6, t), nuvens(t, 0)], { centro: [0, 3, -12] }));
// 1. Bento vê a chuva e tem medo
frase(1,
  (u, t, k) => quarto(cam(0, 9.5, -8, zoom(26, 21, k)), [chuva(t, -12), nuvens(t, 1, 14, -26)], [], { ceu: 'chuva' }),
  (u, t, k) => quarto(cam(-1.5, 7, -2, zoom(24, 21, k), 0.1), [chuva(t, -12)], [bento(t, { x: -2.2, z: -3, giro: PI - 0.5, ato: 'parado' })], { ceu: 'chuva' }),
  (u, t, k) => quarto(cam(-0.8, 7.6, 0, zoom(13, 11.5, k)), [chuva(t, -12)], [bento(t, { x: -0.8, jx: 0.08 * Math.sin(t * 40), ato: 'maos', boca: 'susto' })], { ceu: 'chuva', over: g => coracao(g, 860, 700, 1.4 * bate(u)) }));
// 2. chama Jesus, que abraça com calma
frase(2,
  (u, t, k) => quarto(cam(-1.6, 6.6, 0, zoom(19, 17, k), -0.1), [chuva(t, -12)], [bento(t, { x: -2.6, ato: 'orar', boca: 'susto' })], { ceu: 'chuva' }),
  (u, t, k) => quarto(cam(0, 6.6, 0, zoom(24, 22, k)), [chuva(t, -12)], [bento(t, { x: -2.6, giro: 0.5, boca: 'sorriso' }), jesus(t, { x: mix(10, 1.6, suave(0, 0.9, u)), giro: -0.5, ...(u < 0.9 ? { passo: u * 10 } : {}) })], { ceu: 'chuva' }),
  (u, t, k) => quarto(cam(-0.2, 7.2, 0, zoom(15, 13.5, k)), [chuva(t, -12)], [bento(t, { x: -1.5, giro: 0.25, boca: 'sorriso' }), jesus(t, { x: 1.7, z: -0.4, giro: -0.2, bE: [0.4, 1.5], cab: [0.12, -0.25, -0.08] })], { ceu: 'chuva', over: g => faiscas(g, 540, 620, 360, u, 7) }));
// 3. as pessoas faziam maldade
frase(3,
  (u, t, k) => quarto(cam(0, 6.6, 0, zoom(22, 20.5, k), 0.12), [chuva(t, -12)], [bento(t, { x: -2.8, giro: 0.45 }), jesus(t, { giro: -0.4, ato: 'falar' })], { ceu: 'chuva' }),
  (u, t, k) => campo(cam(0, 6.5, -2, zoom(25, 22, k), -0.15), [gente('vizinho1', -4, -1, 0.9, 'apontar', t, { boca: 'triste' }), gente('vizinho2', 1, -2, -0.7, 'maos', t), gente('vizinho3', 5, 0, -1.1, 'apontar', t, { boca: 'triste' }), coisa('cesto', -0.5, 0, 2, 0, 1)], { ceu: 'nublado' }),
  (u, t, k) => campo(cam(0.4, 8.6, -1, zoom(13, 11.5, k), 0.1), [vizinhos(t, 'falar', 0, { boca: 'triste' })], { ceu: 'nublado', over: tinta('rgba(120,20,60,.14)') }));
// 4. Noé andava com Deus
frase(4,
  (u, t, k) => campo(cam(mix(-4, 1, k), 6.4, 0, zoom(22, 20, k), 0.1), [gente('noe', mix(-7, 1, k), 0, 0.5, 'parado', t, { passo: t * 8, boca: 'riso' })], { ceu: 'manha', over: g => raioDeLuz(g, 540, 0.3) }),
  (u, t, k) => campo(cam(0, 6.4, -1, zoom(14, 12, k), -0.1), [gente('noe', 0, -1, 0, 'orar', t, { ajoelha: 1 })], { ceu: 'manha', over: g => { raioDeLuz(g, 540, 0.4); faiscas(g, 540, 640, 400, u, 8); } }),
  (u, t, k) => campo(cam(0, 8.4, 0, zoom(11.5, 10.5, k), 0.2), [gente('noe', 0, 0, 0.2, 'cochichar', t, { boca: 'sorriso', cab: [-0.18, 0.1, 0] })], { ceu: 'manha', over: g => raioDeLuz(g, 700, 0.4) }));
// 5. vem uma grande chuva
frase(5,
  (u, t, k) => campo(cam(0, 9, 0, zoom(30, 27, k), 0, -0.02), [gente('noe', -1, 0, 0, 'erguer', t, { boca: 'susto' })], { ceu: 'manha', over: g => { raioDeLuz(g, 540, 0.45); faiscas(g, 540, 520, 420, u, 10); } }),
  (u, t, k) => campo(cam(0, 8.4, 0, zoom(14, 12.5, k), -0.14), [gente('noe', 0, 0, -0.1, 'parado', t, { cab: [-0.3, 0, 0], boca: 'susto' })], { ceu: 'nublado' }),
  (u, t, k) => campo(cam(0, 15, -8, zoom(42, 38, k), 0.05, -0.02), [gente('noe', -5, -2, 0.4, 'parado', t, { cab: [-0.25, 0, 0] }), nuvens(t, suave(0, 1, k * 1.4), 24, -24)], { ceu: 'nublado' }));
// 6. construir uma arca de madeira
frase(6,
  (u, t, k) => campo(cam(0, 7, 0, zoom(22, 20, k), 0.12), [gente('noe', -3.4, 0, 0.4, 'maos', t, { boca: 'riso' }), arca(2.6, 6.2 + 0.2 * Math.sin(t * 2), 0, 0, 0.2)], { ceu: 'manha', over: (g, P) => faiscas(g, ...P(2.6, 8, 0), 330, u, 9) }),
  (u, t, k) => campo(cam(9, 4.6, -3, zoom(19, 17, k), -0.2, 0.1), [coisa('tronco', 9, 0, -1, 0.1), coisa('tronco', 9.4, 1.4, -1.2, -0.05), coisa('tronco', 8.6, 0, -4, 0.3), gente('filho1', 4.2, -1, 0.8, 'apontar', t)], {}),
  (u, t, k) => campo(cam(0, 7, -12, zoom(46, 40, k), 0.3, 0.16), [coisa('costelas', 0, -8 * (1 - suave(0, 0.5, u)), -14), gente('noe', -10, -5, 0.5, 'apontar', t)], { centro: [0, 3, -12] }));
// 7. obedeceu sem ver nuvem
frase(7,
  (u, t, k) => campo(cam(0, 7.6, 0, zoom(15, 13.5, k)), [gente('noe', 0, 0, 0, 'parado', t, { boca: 'riso', cab: [-0.1, 0.1 * Math.sin(t * 3), 0] })], {}),
  (u, t, k) => campo(cam(0, 15, -4, zoom(36, 33, k), mix(-0.15, 0.1, k), -0.06), [gente('noe', 0, -2, 0.1, 'erguer', t, { boca: 'sorriso' }), coisa('costelas', 0, 0, -16)], {}),
  (u, t, k) => campo(cam(-5, 5.5, -3, zoom(18, 16, k), 0.35), [martelando('noe', -6, -3, 0.4, t), coisa('costelas', 3, 0, -14)], {}));
// 8. cortou, martelou, trabalhou muitos dias
frase(8,
  (u, t, k) => campo(cam(0, 4.6, -1, zoom(17, 15, k), 0.15, 0.08), [gente('noe', -3.6, -1.4, 0.6, 'parado', t, { bD: [1.0 + 0.3 * Math.sin(t * 14), -0.1], inclina: 0.2 }), coisa('tronco', 1, 1.2, -0.4, 0.05), coisa('serra', -0.6 + 0.9 * Math.sin(t * 14), 3.6, 0.3, 0, 0.9, -0.25)], { over: g => faiscas(g, 560, 1000, 180, u, 6) }),
  (u, t, k) => campo(cam(1, 5, -2, zoom(15, 13, k), -0.2, 0.08), [martelando('filho1', -1.8, -2, 0.3, t), coisa('tabua', 1.6, 2.4, -1, -0.2), martelando('noe', 5, -3, -0.7, t + 0.2)], { over: g => faiscas(g, 600, 960, 180, u, 6) }),
  (u, t, k) => campo(cam(0, 9, -12, zoom(46, 42, k), -0.2, 0.14), [coisa('meia', 0, 0, -14), martelando('noe', -11, -5, 0.6, t), martelando('filho1', 9, -6, -0.6, t + 0.3), gente('filho2', 0, -7, 0, 'maos', t)], { ceu: ['manha', 'dia', 'tarde', 'noite'][Math.min(3, Math.floor(k * 4))], noite: k > 0.75 ? 0.35 : 0, centro: [0, 3, -12] }));
// 9. as pessoas riam
frase(9,
  (u, t, k) => campo(cam(0, 6.6, 0, zoom(24, 22, k)), [vizinhos(t, 'festa', 0, { boca: 'riso', dy: 0.3 * Math.abs(Math.sin(t * 9)) }), coisa('meia', 0, 0, -18)], {}),
  (u, t, k) => campo(cam(3, 7.4, -1, zoom(17, 15, k), -0.3), [gente('vizinho1', 1, 0, -1.2, 'apontar', t, { boca: 'riso' }), gente('vizinho2', 5.5, -2, -1.0, 'apontar', t, { boca: 'riso' }), coisa('meia', -12, 0, -16)], {}),
  (u, t, k) => campo(cam(0, 8.4, -1, zoom(12.5, 11, k)), [martelando('noe', 0, -1, 0.1, t)], {}));
// 10. Noé continuou firme
frase(10,
  (u, t, k) => campo(cam(-1, 5.6, -2, zoom(17, 15, k), 0.3, 0.08), [martelando('noe', -1.6, -2, 0.5, t), coisa('tabua', 2, 2.6, -0.8, 0.5)], { ceu: 'tarde', over: g => faiscas(g, 640, 940, 220, u, 7) }),
  (u, t, k) => campo(cam(0, 11, -14, zoom(50, 45, k), 0.16, 0.14), [arca(), martelando('noe', -12, -5, 0.6, t), gente('filho1', 11, -6, -0.5, 'festa', t)], { ceu: 'tarde', centro: [0, 3, -12] }),
  (u, t, k) => campo(cam(0, 6, -1, zoom(14, 12.5, k), 0.14), [gente('noe', 0, -1, 0, 'orar', t, { ajoelha: 1, boca: 'riso' })], { ceu: 'tarde', over: g => raioDeLuz(g, 540, 0.35) }));
// 11. os animais, de dois em dois
frase(11,
  (u, t, k) => campo(cam(0, 11, -12, zoom(44, 41, k), 0, 0.14), [arca(0, 0, -15), porta(suave(0, 0.8, u), -10.3), gente('noe', -9, -5, 0.5, 'erguer', t)], { centro: [0, 3, -12] }),
  (u, t, k) => campo(cam(0, 6, 0, zoom(27, 24, k), 0.1, 0.1), [fila2('ovelha', mix(-9, -1, k), -1, t, 1.4), fila2('ovelha', mix(-1, 7, k), -2, t + 1, 1.4), arca(2, 0, -18)], {}),
  (u, t, k) => campo(cam(0, 6, 0, zoom(28, 25, k), -0.1, 0.1), [leao(mix(-8, -2, k), -1, PI / 2, t, { pe: 1, passo: u * 6 }), leao(mix(0, 6, k), 1.4, PI / 2, t, { pe: 1, passo: u * 6 + 1.5 }), arca(-3, 0, -18)], {}));
// 12. elefantes, girafas, leões e passarinhos
frase(12,
  (u, t, k) => campo(cam(0, 6, 0, zoom(26, 23, k), 0.2, 0.08), [fila2('elefante', mix(-6, 0, k), -1.6, t, 1.15), arca(4, 0, -18)], {}),
  (u, t, k) => campo(cam(0, 9.5, 0, zoom(34, 31, k), -0.14, 0.05), [fila2('girafa', mix(-5, 0, k), -1.6, t, 1.0), arca(-4, 0, -18)], {}),
  (u, t, k) => campo(cam(1, 5, 0, zoom(19, 17, k), 0.3, 0.1), [leao(mix(-3, 1, k), -1, PI / 2 - 0.5, t, { pe: 1, passo: u * 6 }), leao(mix(3, 7, k), -4, PI / 2 - 0.3, t, { pe: 1, passo: u * 6 + 2 })], {}),
  (u, t, k) => campo(cam(0, 9, 0, zoom(19, 17, k)), [ave('passaro1', mix(-5, 2, k), 10.5, 0, PI / 2, t, 1.3), ave('passaro2', mix(-7, 0, k), 8.0, 1, PI / 2, t + 1, 1.2), ave('passaro3', mix(-3, 4.5, k), 6.4, -1, PI / 2, t + 2, 1.1), ave('pomba', mix(-8.5, -1.5, k), 12.5, -2, PI / 2, t + 3, 1.2)], {}),
  (u, t, k) => campo(cam(0, 10, -8, zoom(48, 44, k), 0.1, 0.16), [arca(0, 0, -16), porta(1, -11.3), anda('elefante', mix(-15, -5, k), -5, t, 0.9), anda('girafa', mix(-23, -13, k), -4, t, 0.9), leao(mix(-6, 2, k), -2, PI / 2 + 0.6, t, { pe: 1, passo: u * 6, esc: 0.8 }), anda('ovelha', mix(6, 1, k), -7, t, 1.2, PI)], { centro: [0, 3, -12] }));
// 13. comida e porta fechada
frase(13,
  (u, t, k) => campo(cam(0, 5.4, -1, zoom(18, 16, k), 0.15, 0.12), [coisa('cesto', -2.6, 0, 1), coisa('cesto', 1, 0, -0.4, 0, 1.2), coisa('cesto', 4, 0, 1.2, 0, 0.9), gente('noe', -4.4, -2, 0.5, 'maos', t, { boca: 'riso' }), gente('esposa', 4.6, -2.4, -0.5, 'maos', t)], {}),
  (u, t, k) => cena('porao', cam(0, 6, -2, zoom(19, 17.5, k)), [gente('filho2', -3.6, -2, 0.4, 'maos', t), coisa('cesto', -1, 0, -1, 0, 1.2), coisa('cesto', 1.8, 0, -2.4), anda('ovelha', 4.6, -2, t * 0.2, 1.2, -0.6)], { centro: [0, 3, -4] }),
  (u, t, k) => campo(cam(0, 6.5, -10, zoom(24, 21, k), 0.06, 0.08), [arca(0, 0, -15), porta(1 - suave(0.1, 0.75, u), -10.3)], { ceu: 'nublado', centro: [0, 3, -10], over: g => { if (u > 0.75) faiscas(g, 540, 1000, 320, u - 0.75, 7); } }));
// 14. a chuva começa
frase(14,
  (u, t, k) => campo(cam(0, 13, -14, zoom(46, 42, k), -0.1, 0.06), [arca(), nuvens(t, suave(0, 0.5, u), 25, -26), u > 0.35 ? chuva(t, -5) : []], { ceu: 'chuva', noite: 0.2, centro: [0, 3, -12] }),
  (u, t, k) => campo(cam(0, 7.4, 0, zoom(18, 16, k)), [vizinhos(t, 'parado', 0, { boca: 'susto', cab: [-0.22, 0, 0] }), chuva(t, 3), chuva(t, -7, 3)], { ceu: 'chuva', noite: 0.25 }),
  (u, t, k) => campo(cam(-6, 8, -12, zoom(30, 26, k), 0.25, 0.06), [arca(0, 0, -15), porta(0, -10.3), chuva(t, -5), chuva(t, -9, 4)], { ceu: 'tempestade', noite: 0.3, centro: [0, 3, -12], over: g => relampago(g, u - 0.25, 760) }));
// 15. a água sobe e a arca flutua
frase(15,
  (u, t, k) => aguas(t, cam(0, 8, -16, zoom(40, 37, k), 0.05, 0.1), mix(0.3, 2.4, k), [arca(0, 0, -18), chuva(t, -6)], { ceu: 'chuva', noite: 0.2, centro: [0, 3, -14] }),
  (u, t, k) => aguas(t, cam(0, 9, -16, zoom(34, 31, k), -0.12, 0.08), mix(2.6, 4.8, k), [arca(0, 0.6 * suave(0, 1, k), -18), chuva(t, -6)], { ceu: 'chuva', noite: 0.2, centro: [0, 3, -14] }),
  (u, t, k) => aguas(t, cam(0, 12, -18, zoom(48, 44, k), 0.12, 0.12), 5, [boiando(t, 5), chuva(t, -5), nuvens(t, 1, 29, -30)], { ceu: 'chuva', noite: 0.2, centro: [0, 5, -14] }));
// 16. seguros com Deus
frase(16,
  (u, t, k) => cena('porao', cam(0, 6.6, -2, zoom(25, 23, k), 0, 0.06), [familia(t, 'parado', -1), leao(-8.6, -3, 0.8, t, { cab: 'dormindo', baixa: 1, esc: 0.8 }), coisa('ovelha', 8, 0, -1, -0.7, 1.2)], { centro: [0, 3, -4] }),
  (u, t, k) => cena('porao', cam(-1, 7.6, -2, zoom(13, 11.5, k), 0.16), [gente('noe', -2.4, -2, 0.25, 'falar', t, { boca: 'riso' }), gente('esposa', 0.8, -2.6, -0.2, 'parado', t)], { centro: [0, 3, -4] }),
  (u, t, k) => cena('porao', cam(0, 5.6, -2, zoom(20, 18, k), -0.14, 0.1), [familia(t, 'orar', -2), anda('ovelha', 5.4, 2, 0, 1.1, -0.9), ave('pomba', -5, 9.4, -3, 0.9, t * 0.15, 1.0)], { centro: [0, 3, -4], over: g => { raioDeLuz(g, 540, 0.3); faiscas(g, 540, 700, 440, u, 8); } }));
// 17. quarenta dias e quarenta noites
frase(17,
  (u, t, k) => aguas(t, cam(0, 12, -18, zoom(46, 43, k), -0.14, 0.1), 5, [boiando(t, 5), chuva(t, -5), chuva(t, -30, 4)], { ceu: 'chuva', noite: 0.2, centro: [0, 5, -14], over: g => contador(g, Math.round(mix(1, 20, k))) }),
  (u, t, k) => aguas(t, cam(-3, 11, -18, zoom(38, 35, k), 0.2, 0.08), 5, [boiando(t, 5), chuva(t, -5)], { ceu: 'noite', noite: 0.55, centro: [0, 5, -14], over: g => contador(g, Math.round(mix(21, 40, Math.min(1, k * 1.3)))) }),
  (u, t, k) => aguas(t, cam(5, 13, -18, zoom(27, 25, k), -0.25), 5, [boiando(t, 5), chuva(t, -8), chuva(t, -4, 3)], { ceu: 'noite', noite: 0.5, centro: [0, 5, -14], over: g => { contador(g, 40); relampago(g, u - 0.2, 300); } }));
// 18. o vento sopra e a água baixa
frase(18,
  (u, t, k) => aguas(t, cam(0, 14, -18, zoom(48, 45, k), 0.05, 0.06), 5, [boiando(t, 5), [0, 1, 2, 3].map(i => coisa('nuvemEscura', -12 + i * 9 + u * 16, 24 + (i % 2) * 4, -30, 0, 1.3))], { ceu: 'nublado', centro: [0, 5, -14] }),
  (u, t, k) => aguas(t, cam(0, 11, -18, zoom(44, 40, k), -0.1, 0.1), mix(5, 3.2, k), [boiando(t, mix(5, 3.2, k))], { ceu: 'dia', centro: [0, 4, -14], over: g => raioDeLuz(g, 760, 0.3) }),
  (u, t, k) => aguas(t, cam(0, 9, -18, zoom(40, 37, k), 0.15, 0.12), mix(3.2, 1.6, k), [boiando(t, mix(3.2, 1.6, k)), coisa('laje', -17, mix(-3, 0, k), -6), coisa('laje', 18, mix(-4, 0, k), -10)], { ceu: 'manha', centro: [0, 3, -14] }));
// 19. a pomba volta sem nada
frase(19,
  (u, t, k) => aguas(t, cam(0, 12, -10, zoom(19, 17, k), 0.05), 1, [arca(0, 0, -16), gente('noe', 0, -6, 0, 'erguer', t, {}, 3.2), ave('pomba', 2.6 * suave(0.2, 1.2, u), 13.6 + 3 * suave(0.3, 1.2, u), -5, 0.8, t, 1.2)], { ceu: 'manha', centro: [0, 5, -10] }),
  (u, t, k) => aguas(t, cam(0, 10, 0, zoom(26, 24, k), 0, 0.14), 1, [ave('pomba', mix(-6, 5, k), 10 + Math.sin(u * 4), 0, PI / 2 - 0.2, t, 2.0)], { ceu: 'manha' }),
  (u, t, k) => aguas(t, cam(0, 9.6, -2, zoom(15, 13.5, k)), 1, [arca(9, 0, -18), gente('noe', -1.6, -2, 0.3, 'apontar', t, { boca: 'triste' }, 0.8), ave('pomba', mix(8, 3.2, suave(0, 0.8, u)), mix(13, 9.4, suave(0, 0.8, u)), -1, -1.3, t, 1.3)], { ceu: 'manha' }));
// 20. volta com a folhinha verde
const comFolha = (x, y, z, ry, t, s) => [ave('pomba', x, y, z, ry, t, s), coisa('folha', x + Math.sin(ry) * 2.0 * s, y + 0.3 * s, z + Math.cos(ry) * 2.0 * s, ry, s * 1.1, 0.2)];
frase(20,
  (u, t, k) => aguas(t, cam(0, 10, 0, zoom(27, 24, k), 0, 0.12), 0.6, [comFolha(mix(7, -1, k), 11 - 1.5 * k, 0, -PI / 2 + 0.55, t, 1.9)], { ceu: 'manha' }),
  (u, t, k) => aguas(t, cam(0, 9, -1, zoom(12.5, 11, k), 0.1), 0.6, [gente('noe', -1.4, -1.4, 0.3, 'maos', t, { boca: 'riso' }), comFolha(2.0, 7.4 + 0.15 * Math.sin(t * 5), 0.6, -0.9, t * 0.4, 1.0)], { ceu: 'manha', over: (g, P) => faiscas(g, ...P(2.6, 8, 1), 260, u, 8) }),
  (u, t, k) => aguas(t, cam(0, 9, -1, zoom(17, 15, k), -0.14), 0.6, [familia(t, 'festa', -1), comFolha(0, 14, -1, 0.3, t, 1.1)], { ceu: 'manha' }));
// 21. terra seca de novo
frase(21,
  (u, t, k) => monte(cam(0, 9, -10, zoom(44, 38, k), mix(-0.2, 0, k), 0.16), [arca(-3, 0, -16, 0, 0.85)], { ceu: 'manha', centro: [0, 3, -10] }),
  (u, t, k) => monte(cam(0, 1.6, 1, zoom(12, 9.5, k), 0.2, 0.22), [[-3, 0, 1.4], [0, 1, 2], [3.2, -0.6, 1.6], [-1.4, 3, 1.1], [1.6, 3.4, 1.2]].map(([x, z, s], i) => coisa('broto', x, 0, z, i * 0.7, s * (0.05 + 0.95 * suave(i * 0.12, 0.6 + i * 0.12, u)))), { ceu: 'manha', over: g => faiscas(g, 540, 900, 420, u, 9) }),
  (u, t, k) => monte(cam(0, 6, 0, zoom(24, 22, k)), [gente('noe', 0, -1, 0, 'erguer', t, { boca: 'riso' }), arca(8, 0, -18, 0, 0.8)], { ceu: 'manha', over: g => raioDeLuz(g, 540, 0.3) }));
// 22. saem da arca
frase(22,
  (u, t, k) => monte(cam(0, 6.5, -8, zoom(28, 25, k), 0.05, 0.1), [arca(0, 0, -15), porta(suave(0, 0.5, u), -10.3), gente('noe', 0, mix(-9, -4, k), 0, 'parado', t, { passo: u * 9, boca: 'riso' })], { ceu: 'manha', centro: [0, 3, -10] }),
  (u, t, k) => monte(cam(0, 6, 0, zoom(27, 24, k), -0.1), [familia(t, 'festa', 0), arca(0, 0, -18)], { ceu: 'manha' }),
  (u, t, k) => monte(cam(0, 7, 0, zoom(32, 29, k), 0.14, 0.1), [anda('elefante', mix(-6, -2, k), -2, t, 0.95), anda('girafa', mix(-12, -8, k), 1, t, 0.8), anda('ovelha', mix(2, 6, k), 1, t, 1.3), leao(mix(3, 6, k), -5, PI / 2 - 0.4, t, { pe: 1, passo: u * 6 }), ave('passaro1', mix(-4, 5, k), 13, -3, PI / 2, t, 1.1), arca(0, 0, -20)], { ceu: 'manha' }));
// 23. o altar
frase(23,
  (u, t, k) => monte(cam(0, 6, -1, zoom(22, 19.5, k), 0.14), [altarAceso(t, 2, -2), gente('noe', -3.4, -1, 0.7, 'maos', t, { boca: 'riso' })], { ceu: 'tarde', sol: [0.95, 0.5, 0.5] }),
  (u, t, k) => monte(cam(-0.6, 5.4, -1, zoom(15, 13.5, k), -0.14, 0.08), [altarAceso(t, 2.6, -2.4), gente('noe', -2.2, -0.6, 0.55, 'orar', t, { ajoelha: 1, boca: 'riso' })], { ceu: 'tarde', sol: [0.95, 0.5, 0.5] }),
  (u, t, k) => monte(cam(0, 6, -2, zoom(25, 23, k)), [altarAceso(t, 0, -5), familia(t, 'orar', 0)], { ceu: 'tarde', sol: [0.95, 0.5, 0.5] }));
// 24. o arco-íris
const arcoNoCeu = (u, y = -2, z = -34, s = 1) => coisa('arcoiris', 0, y, z, 0, s * (0.05 + 0.95 * suave(0, 0.9, u)));
frase(24,
  (u, t, k) => monte(cam(0, 17, -12, zoom(54, 50, k), 0, -0.01), [arcoNoCeu(u, 0, -34, 0.72), familia(t, 'erguer', 3)], { ceu: 'dia', over: g => faiscas(g, 540, 560, 480, u, 12) }),
  (u, t, k) => monte(cam(-2, 15, -14, zoom(44, 40, k), 0.12, -0.04), [coisa('arcoiris', 0, 0, -34, 0, 0.75), gente('noe', -4, 0, 0.3, 'apontar', t, { boca: 'riso', cab: [-0.25, 0, 0] })], { ceu: 'dia' }));
// 25. sinal da promessa
frase(25,
  (u, t, k) => monte(cam(0, 9, 0, zoom(20, 18, k), 0, -0.03), [coisa('arcoiris', 0, 1, -34, 0, 0.6), gente('noe', 0, 0, 0, 'parado', t, { boca: 'riso' })], { ceu: 'dia' }),
  (u, t, k) => monte(cam(0, 14, -14, zoom(48, 45, k), mix(0.12, -0.12, k), 0.04), [coisa('arcoiris', 0, -1, -30, 0, 0.8), arca(0, 0, -20, 0, 0.6), familia(t, 'parado', 2)], { ceu: 'dia', over: g => faiscas(g, 540, 600, 500, u, 12) }));
// 26. o medo do Bento vai embora
frase(26,
  (u, t, k) => quarto(cam(-1, 7.4, -3, zoom(22, 20, k), 0.14), [chuva(t, -12)], [bento(t, { x: -1.6, z: -3.4, giro: PI - 0.35 })], { ceu: 'nublado' }),
  (u, t, k) => quarto(cam(-1.4, 7.4, 0, zoom(14, 12.5, k)), [chuva(t, -12)], [bento(t, { x: -1.4, ato: 'parado', boca: 'riso' })], { ceu: 'nublado', over: g => faiscas(g, 540, 620, 380, u, 8) }),
  (u, t, k) => quarto(cam(0, 6.6, 0, zoom(23, 21, k), -0.08), [chuva(t, -12)], [bento(t, { ato: 'festa' }), jesus(t, { giro: -0.3, boca: 'riso' })], { ceu: 'nublado' }));
// 27. confiar e obedecer
frase(27,
  (u, t, k) => quarto(cam(2.4, 8, 0, zoom(14, 12.5, k), -0.12), [chuva(t, -12)], [jesus(t, { x: 2.4, ato: 'falar', boca: 'riso' })], { ceu: 'nublado' }),
  (u, t, k) => quarto(cam(0, 6.6, 0, zoom(22, 20.5, k), 0.14), [chuva(t, -12)], [bento(t, { x: -2.8, giro: 0.4, cab: [0.08 * Math.sin(t * 7), 0, 0] }), jesus(t, { giro: -0.4, ato: 'falar' })], { ceu: 'nublado' }),
  (u, t, k) => campo(cam(0, 9, -14, zoom(42, 39, k), -0.16, 0.14), [coisa('meia', 0, 0, -14), martelando('noe', -6, -3, 0.5, t)], { ceu: 'dia', centro: [0, 3, -12], over: g => g.fillStyle = 'rgba(0,0,0,0)' }));
// 28. Gênesis 9:13
frase(28,
  (u, t, k) => quarto(cam(0, 7.4, 0, zoom(24, 22, k)), [chuva(t, -12), coisa('rolo', 0, 13.6 + 0.15 * Math.sin(t * 2), -1.5, 0, 0.2 + 0.8 * suave(0, 0.4, u))], [bento(t, { giro: 0.25, cab: [-0.2, 0.1, 0] }), jesus(t, { giro: -0.25, ato: 'erguer', boca: 'riso' })], { ceu: 'nublado', over: (g, P) => faiscas(g, ...P(0, 13.6, -1.5), 280, u, 8) }),
  (u, t, k) => quarto(cam(0.6, 7.6, 0, zoom(18, 16.5, k), -0.1), [chuva(t, -12), coisa('rolo', -0.4, 12.6, -0.5, 0, 0.9)], [jesus(t, { x: 3, ato: 'falar', boca: 'riso' })], { ceu: 'nublado' }));
// 29. o arco nas nuvens
frase(29,
  (u, t, k) => monte(cam(0, 18, -14, zoom(50, 46, k), 0, -0.05), [coisa('arcoiris', 0, 2, -34, 0, 0.72), nuvens(t, 1, 16, -36).slice(0, 2), coisa('nuvemEscura', -16, 2, -32, 0, 1.4), coisa('nuvemEscura', 16, 2, -32, 0, 1.4)], { ceu: 'nublado', over: g => faiscas(g, 540, 640, 460, u, 12) }),
  (u, t, k) => monte(cam(0, 9, -2, zoom(30, 27, k), 0.1), [coisa('arcoiris', 0, 0, -34, 0, 0.7), altarAceso(t, 3.4, -5), gente('noe', -2, -1, 0.2, 'erguer', t, { boca: 'riso' })], { ceu: 'dia' }));
// 30. Bento ora
frase(30,
  (u, t, k) => quarto(cam(0, 6.2, 0, zoom(21, 19, k), 0.1), [chuva(t, -12)], [bento(t, { x: -2, ato: 'orar', ajoelha: 1, giro: 0.2 }), jesus(t, { giro: -0.35 })], { ceu: 'tarde', sol: [0.95, 0.5, 0.5], over: g => raioDeLuz(g, 380, 0.25) }),
  (u, t, k) => quarto(cam(-2, 5.4, 0, zoom(11, 10, k), 0.16), [chuva(t, -12)], [bento(t, { x: -2, ato: 'orar', ajoelha: 1, giro: 0.15 })], { ceu: 'tarde', sol: [0.95, 0.5, 0.5], over: g => faiscas(g, 540, 700, 420, u, 8) }));
// 31. dorme tranquilo
const sono = (t, x, y, z) => { const R = M.de(M.t(x, y + 1.4, z), M.rz(PI / 2 - 0.1), M.t(0, -5.2, 0)); return pessoa('bentoSono', 0, 0, 0, 0, { bE: [0, 0.05], bD: [0, 0.05], cab: [0.08, 0, 0.1 + 0.02 * Math.sin(t * 2)] }).map(p => ({ ...p, m: M.mul(R, p.m) })); };
const naCama = t => [sono(t, -9.2, 2.3, -4), coisa('cobertor', -7.6, 3.9, -3.4), coisa('travesseiro', -13.2, 3.2, -5)];
frase(31,
  (u, t, k) => quarto(cam(-6.4, 6.6, -4, zoom(32, 29, k), 0.06, 0.16), [chuva(t, -12), naCama(t)], [jesus(t, { x: -0.6, z: -3.6, giro: -0.9, boca: 'sorriso' })], { ceu: 'noite', noite: 0.35, over: (g, P) => zzz(g, ...P(-12, 7, -4), t) }),
  (u, t, k) => quarto(cam(-11, 4.6, -4, zoom(18, 16, k), 0.12, 0.28), [chuva(t, -12), naCama(t)], [], { ceu: 'noite', noite: 0.35, over: (g, P) => zzz(g, ...P(-11.5, 6.5, -4), t) }));

// cada bicho entra na palavra que o nomeia
{ const i = TOMADAS.findIndex(c => c[0] >= inicio(12) - 0.01); [0, 1, 2, 4, 6].forEach((k, j) => { TOMADAS[i + j][0] = palavra(12, k); }); }

// ---------- som: só o que aparece na tela ----------
const PARTES = [[0, 'C G Am F'], [inicio(1), 'Am F Dm E'], [inicio(3), 'Am Dm Am E'], [inicio(4), 'F C G C'], [inicio(9), 'Am Dm F E'], [inicio(11), 'C F G C'], [inicio(14), 'Am Dm Am E'], [inicio(18), 'F G C Am'], [inicio(21), 'C G Am F'], [inicio(26), 'F C G C']];
const REF = { texto: 'Gênesis 9:13', ini: inicio(28), fim: inicio(30) };
const INICIOS = TOMADAS.map(c => c[0]);
const tomada = (n, i = 0) => INICIOS.filter(x => x >= (n ? inicio(n) - 0.01 : 0))[i]; // começo da i-ésima tomada da frase n
const ef = (n, i, tipo, d = 0, dur) => EFEITOS.push([tomada(n, i) + d, tipo, dur]);
for (const d of [0.1, 0.5, 0.9]) ef(0, 1, 'martelo', d);
ef(1, 0, 'chuva', 0, inicio(4) - inicio(1)); ef(2, 1, 'chegada'); ef(1, 2, 'batida', 0.1); ef(1, 2, 'batida', 0.75);
ef(5, 0, 'brilho'); ef(5, 2, 'trovao', 0.5); ef(6, 0, 'pop'); ef(6, 2, 'impacto', 0.45);
for (const d of [0.15, 0.55, 0.95]) { ef(8, 1, 'martelo', d); ef(10, 0, 'martelo', d); }
ef(11, 0, 'rolar'); ef(12, 0, 'elefante', 0.1); ef(12, 2, 'ronco', 0.1); ef(12, 3, 'passaro', 0.05); ef(13, 2, 'impacto', 0.7);
ef(14, 0, 'chuva', 0.6, inicio(16) - inicio(14)); ef(14, 2, 'trovao', 0.3); ef(15, 0, 'agua'); ef(15, 2, 'agua');
ef(17, 0, 'chuva', 0, inicio(18) - inicio(17)); ef(17, 2, 'trovao', 0.25); ef(18, 1, 'brilho');
ef(19, 0, 'pomba', 0.3); ef(19, 2, 'pomba', 0.8); ef(20, 1, 'brilho', 0.1); ef(21, 1, 'pop', 0.15); ef(22, 0, 'rolar'); ef(22, 1, 'festa');
ef(24, 0, 'chegada'); ef(26, 1, 'brilho'); ef(28, 0, 'pop'); ef(30, 0, 'brilho'); ef(31, 0, 'chuva', 0, EP.duracao - inicio(31) - 0.3);

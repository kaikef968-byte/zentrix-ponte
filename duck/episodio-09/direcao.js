'use strict';
/* Direção: câmera, lugares prontos, gente na rua e efeitos que os episódios 08 e 09 usam nas tomadas. */

const I = M.id();
const lugar = n => ({ peca: G.lugar[n], m: I, fixa: true }), por = (n, ...ms) => ({ peca: G[n], m: M.de(...ms) }), solto = (n, ...ms) => ({ peca: G[n], m: M.de(...ms), semSombra: true });
// câmera que orbita um alvo: distância d, giro g (0 = de frente), altura h em relação ao alvo
function orb(k, a0, a1, d0, d1, g0 = 0, g1 = g0, h0 = 2, h1 = h0, fov = 42, rola = 0) { const s = suave(0, 1, k), a = V.mix(a0, a1 || a0, s), d = mix(d0, d1, s), g = mix(g0, g1, s); return { olho: [a[0] + Math.sin(g) * d, a[1] + mix(h0, h1, s), a[2] + Math.cos(g) * d], alvo: a, fov: fov * GR, foco: d, rola }; }
const treme = (c, t, f) => { c.olho[0] += f * Math.sin(t * 43); c.olho[1] += f * Math.sin(t * 51 + 1); return c; };

const rua = t => [...cidade(t), ...carros(t)], ruaAviso = t => [...rua(t), lugar('avisos')], fora = (n, t) => [...ceu(t), lugar(n)];
const carros = t => [[0, 1, -52, 11], [2, 1, -98, 11], [1, -1, 6, -10], [0, -1, 42, -10]].map(([n, s, z0, v]) => por('carro' + n, M.t(s > 0 ? -12.8 : -7.0, -0.35 + 0.03 * Math.sin(t * 17 + z0), z0 + v * t), M.ry(s > 0 ? 0 : PI)));
const DENTRO = { sol: [-0.12, 1.0, 1.25], centro: [0, 3, -2] };

// ---------- gente ----------
const anda = (tipo, t, x, z, ang, v, m = {}) => pessoa(tipo, x + Math.sin(ang) * v * t, 0, z + Math.cos(ang) * v * t, ang, { passo: t * v * 1.75 + x + z, ...m });
const costasP = (tipo, t, x, z, ang, v, m = {}) => pessoa(tipo, x + Math.sin(ang) * v * t, 0, z + Math.cos(ang) * v * t, ang + PI, { passo: -t * v * 1.75 + x + z, amp: 0.42, ...m }); // anda na direção "ang", mas olhando para o lado contrário
const costas = (t, x, z, ang, v, m = {}) => duck(t, { x: x + Math.sin(ang) * v * t, z: z + Math.cos(ang) * v * t, giro: ang + PI, passo: -t * v * 1.75, amp: 0.42, ...m });
const passantes = (t, m = {}) => [['g1', -0.6, -14, 0, 2.6], ['g2', 3.0, -20, 0, 2.4], ['c1', -1.4, -27, 0, 2.7], ['g4', 2.6, -34, 0, 2.5], ['g3', -0.8, -42, 0, 2.6], ['c4', 3.2, -47, 0, 2.5], ['g2', -18.4, -8, 0, 2.6], ['g3', -18.2, -22, 0, 2.5], ['c3', -18.5, -36, 0, 2.6]].flatMap(([q, x, z, a, v]) => anda(q, t, x, z, a, v, m));
const POVO = ['g1', 'c2', 'g2', 'c1', 'g3', 'c4', 'g4', 'c3'];
const povo = (t, l, ato, boca, foco, extra = {}) => l.flatMap(([x, z, q], i) => gente(q || POVO[i % 8], x, 0, z, Math.atan2(foco[0] - x, foco[1] - z), ato, t + i * 0.7, { boca, ...extra }));
const FEIRA = [[-15, -11.4], [-11.2, -10], [-7.4, -11.6], [7.4, -11.6], [11.2, -10], [15, -11.4], [-3.8, -13], [3.8, -13]];
const RODA = [[-11.5, -1.5, 'g1'], [-9.4, -7, 'c2'], [-5.2, -10.6, 'g2'], [0.2, -12, 'padeira'], [5.4, -10.6, 'g3'], [9.4, -7, 'c4'], [11.5, -1.5, 'g4']]; // roda de gente em volta da Bia
const fala = t => Math.sin(t * 13) > -0.1 ? 'riso' : 'susto';

// ---------- efeitos ----------
const choro = (L, t) => [0, 1, 2, 3].map(i => { const f = (t * 0.8 + i * 0.27) % 1; return por('lagrima', M.de(L[1].m, M.t((i % 2 ? 0.66 : -0.66) * (1 + 0.1 * f), 1.2 - f * 1.5, 1.42 + 0.1 * f)), M.s(1.25 * (1 - f * 0.4))); });
const choroDuck = (L, t) => [0, 1].map(i => { const f = (t * 0.55 + i * 0.5) % 1; return por('lagrima', L[1].m, M.t(i ? 0.72 : -0.72, -0.42 - f * 0.9, 1.4), M.s(1.1 * (1 - f * 0.4))); });
const baloes = (t, l) => l.map(([x, y, z], i) => por('balao' + i % 6, M.t(x + 0.35 * Math.sin(t * 1.3 + i), y + 0.4 * Math.sin(t * 1.7 + i * 2), z), M.rz(0.1 * Math.sin(t * 1.5 + i))));
const BAL = [[-8, 14, -13], [-5.6, 16.4, -14], [5.8, 15.4, -13], [8.4, 13.6, -13], [-13, 15, -14], [13, 16, -14], [-2.4, 18, -15], [2.8, 18.6, -15]];
const moedas = (t, x, y, z, n = 8, w = 3.4) => [...Array(n)].map((_, i) => por('moeda', M.t(x + Math.sin(i * 2.4) * w, y - ((t * 6 + i * 1.73) % 11), z + Math.cos(i * 2.4) * 1.4), M.ry(t * 5 + i), M.s(1.25)));
const estrelas = (t, x, y, z, n = 8, q = 5) => [...Array(n)].map((_, i) => { const f = (t * 0.6 + i / n) % 1, a = i * 2.4; return solto('estrela', M.t(x + Math.cos(a) * q * (0.5 + 0.5 * f), y + Math.sin(a) * q * 0.7 + f * 1.4, z), M.rz(t * 2 + i), M.s(0.5 * Math.sin(f * PI) + 0.001)); });
const poeira = (f, x, y, z, n = 12, q = 4) => f <= 0 || f >= 1 ? [] : [...Array(n)].map((_, i) => { const a = i * 2.4, e = 0.4 + (i % 4) * 0.22; return solto('po', M.t(x + Math.cos(a) * q * f * e * 1.4, y + (i % 5) * 1.5 + f * 1.6, z + Math.sin(a) * q * f * e + 0.8), M.s((0.5 + e) * Math.sin(Math.sqrt(f) * PI) + 0.001)); });
const coracao = (t, x, y, z, s = 1) => solto('coracao', M.t(x, y, z), M.s(s * (1 + 0.24 * Math.pow(Math.abs(Math.sin(t * 6.5)), 6))));
const mesaDe = (x, z, ...o) => [por('mesa', M.t(x, 0, z)), ...o];
const naMao = (L, n, s = 1, ...ms) => por(n, MAO(L), ...ms, M.s(s)), maoDuck = (L, d = 1) => M.de(L[d > 0 ? 3 : 2].m, M.t(0, -3.3, 0));
const passaro = (i, t, x, y, z, g = 0, s = 1, voa = 0) => { const n = i === 3 ? 'aveterno' : 'ave' + i, R = M.de(M.t(x, y + (voa ? 0.5 * Math.sin(t * 7 + i) : 0.12 * Math.abs(Math.sin(t * 6 + i))), z), M.ry(g), M.s(s)), a = voa ? 1.2 + 0.9 * Math.sin(t * 22 + i) : 0.12; return [por(n, R), por('asa' + i, R, M.t(-0.75, 1.35, 0), M.rz(-a)), por('asa' + i, R, M.t(0.75, 1.35, 0), M.rz(a))]; };
const cachorro = (t, x, z, g, s = 1) => [por('cao', M.t(x, 0.1 * Math.abs(Math.sin(t * 8)), z), M.ry(g), M.s(s)), por('caorabo', M.t(x, 0, z), M.ry(g), M.s(s), M.t(0, 3.1, -1.7), M.rz(0.7 * Math.sin(t * 17)))];

'use strict';
/* Direção na cidade do Duck: câmera, lugares prontos, gente na rua, cobrança acontecendo e efeitos.
   Na avenida o corredor é estreito: gire a câmera (g) no máximo 0.33 para cada lado, senão ela entra num prédio. */

const I = M.id();
const lugar = n => ({ peca: lugarPronto(n), m: I, fixa: true }), por = (n, ...ms) => ({ peca: G[n], m: M.de(...ms) }), solto = (n, ...ms) => ({ peca: G[n], m: M.de(...ms), semSombra: true });
// câmera que orbita um alvo: distância d, giro g (0 = de frente), altura h em relação ao alvo
function orb(k, a0, a1, d0, d1, g0 = 0, g1 = g0, h0 = 2, h1 = h0, fov = 42, rola = 0) { const s = suave(0, 1, k), a = V.mix(a0, a1 || a0, s), d = mix(d0, d1, s), g = mix(g0, g1, s); return { olho: [a[0] + Math.sin(g) * d, a[1] + mix(h0, h1, s), a[2] + Math.cos(g) * d], alvo: a, fov: fov * GR, foco: d, rola }; }
const treme = (c, t, f) => { c.olho[0] += f * Math.sin(t * 43); c.olho[1] += f * Math.sin(t * 51 + 1); return c; };
const DENTRO = { clima: 'dentro', sol: [-0.12, 1.0, 1.25], centro: [0, 3, -2] };

// ---------- cenários com vida ----------
const fila = t => [por('carro0', M.t(2.9, -0.35 + 0.02 * Math.sin(t * 31), -15.6), M.ry(PI)), por('carro1', M.t(-2.9, -0.35 + 0.02 * Math.sin(t * 29 + 1), -34), I), por('onibus', M.t(-2.95, -0.35 + 0.03 * Math.sin(t * 23), -50), I), por('carro2', M.t(2.9, -0.35, -40 - t * 5), M.ry(PI))];
// fiscal sentado dentro da cabine: menor, com os braços para a frente
const naCabine = (t, x, z, q = 'fiscal') => pessoa(q, 0, 0, 0, 0, { bE: [1.35, -0.12], bD: [1.35 + 0.2 * Math.sin(t * 6), -0.12], cab: [0.05, 0.25 * Math.sin(t * 1.7), 0], boca: 'triste' }).map(o => ({ ...o, m: M.de(M.t(x, 1.25, z - 0.3), M.s(0.56), o.m) }));
const cobrador = t => naCabine(t, 0, PEDAGIO);
const avenida = (t, m = {}) => [...cidade(t, m), ...fila(t), ...cobrador(t)];
const avenidaRegra = (t, m) => [...avenida(t, m), por('regra', M.t(6.7, 0, -6.4), M.ry(-0.24)), por('regra', M.t(-6.9, 0, -11), M.ry(0.2))];
const OLHO_EM = { prefeitura: -34, praca: -72, beco: -78 };
const fora = (n, t) => [...(n === 'telhado' ? [dirigivel(t, -8, 26, -62)] : ceu(t)), lugar(n), ...(OLHO_EM[n] ? olhoVigia(t, 0, OLHO_EM[n]) : []), ...(n === 'telhado' ? olhoVigia(t, 0, -84).map(o => ({ ...o, m: M.mul(M.t(0, -26, 0), o.m) })) : []), ...(n === 'praca' ? estatuaPrefeito(-8.6, 5.4, -19) : [])];
const estatuaPrefeito = (x, y, z, g = 0.1) => pessoa('estatua', x, y, z, g, { bD: [1.5, 0.15], bE: [0.5, 0.5], cab: [0.1, 0, 0] });
const viatura = (t, x, z, g) => { const R = M.de(M.t(x, 0, z), M.ry(g)), a = Math.sin(t * 13) > 0; return [por('viatura', R), por(a ? 'sirene' : 'sirene0', R, M.t(-0.8, 4.95, -0.7)), por(a ? 'sirene0' : 'sirene', R, M.t(0.8, 4.95, -0.7))]; };
const barreira = (t, x, z, sobe = 0, l = 1) => [por('base', M.t(x, 0, z)), por('cancelalonga', M.t(x, 3.4, z + 0.4), M.ry(l > 0 ? 0 : PI), M.rz(1.4 * sobe + 0.02 * Math.sin(t * 11)))];

// ---------- gente ----------
const anda = (tipo, t, x, z, ang, v, m = {}) => pessoa(tipo, x + Math.sin(ang) * v * t, 0, z + Math.cos(ang) * v * t, ang, { passo: t * v * 1.75 + x + z, boca: 'triste', ...m });
const passantes = (t, m = {}) => [['g1', -7.4, -12, 0, 2.4], ['g2', 7.6, -20, 0, 2.2], ['c1', -7.8, -25, 0, 2.5], ['g4', 7.2, -36, 0, 2.3], ['g3', 7.4, 2, PI, 2.4], ['c4', -7.5, -40, 0, 2.3], ['c3', -7.2, 4, PI, 2.2]].flatMap(([q, x, z, a, v]) => anda(q, t, x, z, a, v, { cab: [0.18, 0, 0], ...m }));
const POVO = ['g1', 'c2', 'g2', 'c1', 'g3', 'c4', 'g4', 'c3'];
const povo = (t, l, ato, boca, foco, extra = {}) => l.flatMap(([x, z, q], i) => gente(q || POVO[i % 8], x, 0, z, Math.atan2(foco[0] - x, foco[1] - z), ato, t + i * 0.7, { boca, ...extra }));
const filaDe = (t, x, z, n = 5, passo = 3.1, dx = 0) => [...Array(n)].flatMap((_, i) => gente(POVO[(i * 3) % 8], x + dx * i, 0, z + i * passo, PI, 'parado', t + i, { boca: 'triste', cab: [0.12, 0.15 * Math.sin(t * 1.4 + i), 0] })); // fila de costas para a câmera
const RODA = [[-11.5, -1.5, 'g1'], [-9.4, -7, 'c2'], [-5.2, -10.6, 'g2'], [0.2, -12, 'padeira'], [5.4, -10.6, 'g3'], [9.4, -7, 'c4'], [11.5, -1.5, 'g4']];
const fala = t => Math.sin(t * 13) > -0.1 ? 'riso' : 'susto';

// ---------- efeitos ----------
const choro = (L, t) => [0, 1, 2, 3].map(i => { const f = (t * 0.8 + i * 0.27) % 1; return por('lagrima', M.de(L[1].m, M.t((i % 2 ? 0.66 : -0.66) * (1 + 0.1 * f), 1.2 - f * 1.5, 1.42 + 0.1 * f)), M.s(1.25 * (1 - f * 0.4))); });
const moedas = (t, x, y, z, n = 8, w = 3.4) => [...Array(n)].map((_, i) => por('moeda', M.t(x + Math.sin(i * 2.4) * w, y - ((t * 6 + i * 1.73) % 11), z + Math.cos(i * 2.4) * 1.4), M.ry(t * 5 + i), M.s(1.25)));
const poeira = (f, x, y, z, n = 12, q = 4) => f <= 0 || f >= 1 ? [] : [...Array(n)].map((_, i) => { const a = i * 2.4, e = 0.4 + (i % 4) * 0.22; return solto('po', M.t(x + Math.cos(a) * q * f * e * 1.4, y + (i % 5) * 0.8 + f * 1.6, z + Math.sin(a) * q * f * e + 0.8), M.s((0.5 + e) * Math.sin(Math.sqrt(f) * PI) + 0.001)); });
const estalos = (t, x, y, z, s = 1) => [...Array(8)].map((_, i) => { const f = (t * 2.86) % 1; return solto('raio', M.t(x, y, z), M.rz(i / 8 * 2 * PI + 0.2), M.t(0, (0.8 + f * 1.5) * s, 0), M.s(s * 0.75 * (1 - f) + 0.001)); });
const coracao = (t, x, y, z, s = 1) => solto('coracao', M.t(x, y, z), M.s(s * (1 + 0.24 * Math.pow(Math.abs(Math.sin(t * 6.5)), 6))));
const naMao = (L, n, s = 1, ...ms) => por(n, MAO(L), ...ms, M.s(s)), maoDuck = (L, d = 1) => M.de(L[d > 0 ? 3 : 2].m, M.t(0, -3.3, 0));

// ---------- atalhos para escrever uma tomada por frase ----------
// cena('começo da frase', 'lugar', ['medio', x, z], () => [atores], { clima, m }) ; TT é o tempo da tomada e KK vai de 0 a 1
let TT = 0, KK = 0, CENA_N = 0;
const Du = (x, z, o = {}) => duck(TT, { x, z, ...o }), Pe = (tipo, x, z, ato = 'parado', boca = 'triste', giro = 0, y = 0, extra = {}) => gente(tipo, x, y, z, giro, ato, TT, { boca, ...extra });
const Ob = (n, x, y, z, ry = 0, s = 1) => por(n, M.t(x, y, z), M.ry(ry), M.s(s)), Fio = (x, y, z, len = 40, g = 0) => por('fio', M.t(x, y, z), M.rz(g), M.s(1, len, 1));
const INTERNOS = new Set(['guiche', 'sala', 'casa', 'quarto', 'porta', 'porao', 'fardas']);
// enquadramentos: [nome, x, z, y]
const QUADRO = {
  geral: (k, x, z, y, g) => orb(k, [x, y ?? 8, z - 2], null, 42, 35, 0.16 * g, -0.04 * g, 6, 4, 46),
  medio: (k, x, z, y, g) => orb(k, [x, y ?? 6.6, z], null, 28, 23.5, 0.14 * g, -0.03 * g, 1.8, 1, 45),
  perto: (k, x, z, y, g) => orb(k, [x, y ?? 7.4, z], null, 16.5, 14, 0.1 * g, 0, 0.8, 0.4, 42),
  baixo: (k, x, z, y, g) => orb(k, [x, y ?? 7, z], null, 25, 20, -0.2 * g, -0.06 * g, -4.6, -3.6, 50),
  alto: (k, x, z, y, g) => orb(k, [x, y ?? 4, z], null, 31, 26, 0.12 * g, -0.06 * g, 17, 13, 45),
  ceu: (k, x, z, y, g) => orb(k, [x, y ?? 16, z], [x, (y ?? 16) + 3, z], 34, 30, 0.1 * g, -0.06 * g, -9, -10, 50)
};
function cena(frase, onde, [tipo, x = 0, z = 0, y], atores, o = {}) {
  const lado = CENA_N++ % 2 ? -1 : 1;
  return [frase, (t, d, k) => {
    TT = t; KK = k; const dentro = INTERNOS.has(onde), base = onde === 'avenida' ? avenida(t, o.m ? o.m(k) : {}) : dentro ? [lugar(onde)] : fora(onde, t), g = onde === 'avenida' || onde === 'beco' ? lado * 0.6 : lado;
    const c = QUADRO[tipo](k, x, z, y, g); if (o.treme) treme(c, t, o.treme);
    return { ...(dentro ? DENTRO : {}), ...(o.clima ? { clima: o.clima } : {}), L: [...base, ...atores(t, k)].flat(Infinity), c };
  }, o.som];
}
const Po = n => POSES[n](TT), Mk = (x, z, g = 0, s = 1) => por('regra', M.t(x, 0, z), M.ry(g), M.s(s));
// pessoa deitada (dormindo ou caída) e pessoa suspensa por um fio
const Deita = (tipo, x, y, z) => pessoa(tipo, 0, 0, 0, 0, { boca: 'sorriso', bE: [0, 0.05], bD: [0, 0.05] }).map(o => ({ ...o, m: M.de(M.t(x, y, z), M.rz(PI / 2), o.m) }));
const Voa = (tipo, x, y, z, giro = 0, ato = 'tremer', boca = 'susto') => { const b = y + 0.35 * Math.sin(TT * 3 + x * 2); return [...Pe(tipo, x, z, ato, boca, giro, b), Fio(x, b + 6.4 * TIPOS[tipo].esc, z - 0.9)]; };

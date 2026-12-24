'use strict';
/* Os lugares e os objetos do episódio. Ninguém pisa no chão: todo mundo fica na altura ALTO, em cima de ponte ou tábua. */

const ALTO = 2.2;
const tom = (c, r, v = 0.3) => cor(c).map(x => x * (1 - v / 2 + r() * v));

// ponte de tábuas entre dois pontos; o.lados: 'ambos', 'E', 'D' ou '' (corrimão)
function ponte(b, x0, z0, x1, z1, larg, r, o = {}) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0), y = o.y || ALTO, c = o.cor || 0xc08a4a, v = o.viga || 0x8a5a33, br = o.brilho || 0.12, lados = o.lados === undefined ? 'ambos' : o.lados;
  b.em(M.de(M.t(x0, 0, z0), M.ry(a)), q => {
    const n = Math.max(1, Math.round(L / 0.95)); for (let i = 0; i < n; i++) q.mat(tom(c, r, 0.34), o.ouro ? PLASTICO : MADEIRA, br).cx((i + 0.5) * L / n, y - 0.16, 0, L / n - 0.07, 0.32, larg + (r() - 0.5) * 0.16, 0.06);
    q.mat(v, o.ouro ? PLASTICO : MADEIRA, br); for (const s of [-1, 1]) q.cx(L / 2, y - 0.5, s * larg * 0.36, L, 0.4, 0.4, 0.06);
    const m = Math.max(1, Math.round(L / 5)); for (let i = 0; i <= m; i++) for (const s of [-1, 1]) q.cx(lim(i * L / m, 0.3, L - 0.3), y / 2 - 0.35, s * larg * 0.38, 0.5, y + 0.3, 0.5, 0.08);
    for (const s of [-1, 1]) if (lados === 'ambos' || lados === (s < 0 ? 'E' : 'D')) { const k = Math.max(1, Math.round(L / 3.2)); for (let i = 0; i <= k; i++) q.cx(lim(i * L / k, 0.2, L - 0.2), y + 0.75, s * (larg / 2 - 0.12), 0.32, 1.7, 0.32, 0.07); q.mat(o.corrimao || c, o.ouro ? PLASTICO : MADEIRA, br).cx(L / 2, y + 1.6, s * (larg / 2 - 0.12), L, 0.26, 0.42, 0.08).mat(v, o.ouro ? PLASTICO : MADEIRA, br); }
  });
}
function caixote(b, x, y, z, s, r, c = 0xc8924e) {
  b.em(M.de(M.t(x, y, z), M.ry((r() - 0.5) * 0.3), M.s(s)), q => {
    q.mat(tom(c, r, 0.2).map(k => k * 0.6), MADEIRA, 0.05).caixa(1.86, 1.86, 1.86, 0.04, 1);
    q.mat(tom(c, r, 0.25), MADEIRA, 0.12); for (const e of [-1, 1]) for (let i = -1; i <= 1; i++) q.cx(0, i * 0.62, e * 0.95, 2, 0.52, 0.14, 0.04, 1).cx(e * 0.95, i * 0.62, 0, 0.14, 0.52, 2, 0.04, 1).cx(i * 0.62, e * 0.95, 0, 0.52, 0.14, 2, 0.04, 1);
    q.mat(tom(c, r, 0.2).map(k => k * 0.78), MADEIRA, 0.1); for (const e of [-1, 1]) for (const f of [-1, 1]) q.cx(e * 0.92, 0, f * 1.03, 0.26, 2.04, 0.14, 0.04, 1);
  });
}
const tabuaSolta = (b, m, r, c = 0xb67c40, comp = 5) => b.em(m, q => q.mat(tom(c, r, 0.3), MADEIRA, 0.12).caixa(comp, 0.32, 1.25, 0.06).mat(0x6a6a72, PLASTICO, 0.7).bola(-comp / 2 + 0.3, 0.17, 0.35, 0.1, 0.05, 0.1, 6).bola(comp / 2 - 0.3, 0.17, -0.35, 0.1, 0.05, 0.1, 6));
function barraca(b, x, z, y, c1, r, tipo) {
  b.em(M.t(x, 0, z), q => {
    q.mat(0x9c6433, MADEIRA, 0.1); for (const s of [-1, 1]) for (const f of [-1, 1]) q.cx(s * 2.7, (y + 9.4) / 2, f * 1.1, 0.34, y + 9.4, 0.34, 0.05);
    q.cx(0, y + 1.4, 0.9, 5.4, 2.8, 1.8, 0.08).cx(0, y + 2.95, 1.0, 6, 0.32, 2.4, 0.06); for (let i = 0; i < 5; i++) q.mat(i % 2 ? 0xfaf5ea : c1, TECIDO, 0.1).cx(-2.2 + i * 1.1, y + 1.4, 1.86, 1.06, 2.4, 0.1, 0.03);
    for (let i = 0; i < 6; i++) { q.mat(i % 2 ? 0xfaf5ea : c1, TECIDO, 0.1); for (const f of [-1, 1]) q.em(M.de(M.t(-2.75 + i * 1.1, y + 9.6, f * 1.15), M.rx(f * 0.42)), e => e.caixa(1.1, 0.18, 2.9, 0.05)); q.cx(-2.75 + i * 1.1, y + 8.75, 2.5, 1.1, 0.8, 0.1, 0.05); }
    for (let i = 0; i < 12; i++) { const px = -2.3 + (i % 6) * 0.92, pz = 0.7 + (i / 6 | 0) * 0.8, py = y + 3.4; if (tipo === 'fruta') q.mat([0xe8481f, 0xf7a014, 0x6abf3a][(i / 2 | 0) % 3], PLASTICO, 0.4).bola(px, py + 0.1, pz, 0.42, 0.42, 0.42, 8); else if (tipo === 'doce') { q.mat([0xf0609a, 0x5ab8e8, 0xf7c02c, 0x9a6ad8][i % 4], PLASTICO, 0.7).bola(px, py + 0.9, pz, 0.42, 0.42, 0.16, 12).mat(0xffffff, PLASTICO, 0.3).cx(px, py + 0.2, pz, 0.1, 1, 0.1, 0.03); } else q.mat([0x5ab8e8, 0xf0b01c, 0x9a6ad8, 0xf08a3c][i % 4], PLASTICO, 0.4).cx(px, py + 0.25, pz, 0.62, 0.9, 0.62, 0.12); }
  });
}
const parque = (b, x, z, giro, r, i, w = 13, andares = 2) => predio(b, M.de(M.t(x, 0, z), M.ry(giro)), { w, andares, parede: [0xf2c14e, 0x58b7c9, 0xf08a5a, 0x9a7ad0, 0x7cc47a, 0xf3a6bd, 0x5f9be0][i % 7], detalhe: i % 2 ? 0xfff3d6 : 0xffffff, toldo: [0x2f8f5a, 0xe0508a, 0x2f63b0, 0xf0a01c, 0x3a9a8a][i % 5], placa: i % 7, porta: i % 2 ? 1 : -1 }, r);
function assoalho(b, c, parede, r, z = -9) { // sala fechada: chão, parede do fundo e dos lados
  for (let i = 0; i < 22; i++) b.mat(tom(c, r, 0.2), MADEIRA, 0.15).cx(-15.75 + i * 1.5, -0.3, 4, 1.46, 0.6, 34, 0.03);
  b.mat(parede, REBOCO, 0.04).cx(0, 13, z, 34, 28, 1, 0.02).cx(-14.5, 13, 3, 1, 28, 26, 0.02).cx(14.5, 13, 3, 1, 28, 26, 0.02).mat(0xfaf5ea, PLASTICO, 0.2).cx(0, 0.6, z + 0.6, 29, 1.2, 0.3, 0.05);
}
function quintalBase(b, r, guardado) {
  b.mat(0x5aa838, TERRA, 0.02).cx(0, -0.5, -10, 90, 1, 80, 0.02);
  // casa de tábuas azuis
  b.mat(0x7ab8d8, REBOCO, 0.1); for (let i = 0; i < 15; i++) b.mat(tom(0x7ab8d8, r, 0.16), REBOCO, 0.1).cx(0, 0.5 + i, -11, 22, 0.96, 5, 0.06);
  b.em(M.t(0, 15, -11), q => q.em(M.ry(PI / 2), e => telhadinho(e, 7.4, 23, 5, 0xc8553a, r)));
  b.mat(0xffffff, PLASTICO, 0.2); for (const s of [-1, 1]) b.cx(s * 10.9, 7.5, -8.4, 0.6, 15, 0.5, 0.06);
  for (const x of guardado ? [-7] : [-6.5, 6.5]) b.mat(0xffd890, JANELA, 0.5, 0, 0.5).cx(x, 8.4, -8.45, 4, 4.4, 0.16, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(x, 8.4, -8.35, 0.24, 4.4, 0.2, 0.03).cx(x, 8.4, -8.35, 4, 0.24, 0.2, 0.03).cx(x, 6.1, -8.2, 4.8, 0.3, 0.8, 0.05).cx(x, 10.7, -8.3, 4.6, 0.3, 0.4, 0.05);
  b.mat(0xd8743a, MADEIRA, 0.15).cx(0, ALTO + 4.2, -8.4, 4.2, 8.4, 0.3, 0.06).mat(0xffffff, PLASTICO, 0.2).cx(-2.3, ALTO + 4.2, -8.3, 0.5, 8.8, 0.5, 0.06).cx(2.3, ALTO + 4.2, -8.3, 0.5, 8.8, 0.5, 0.06).cx(0, ALTO + 8.6, -8.3, 5.2, 0.5, 0.6, 0.06).mat(0xf0c04a, PLASTICO, 0.9).bola(1.5, ALTO + 4, -8.1, 0.22);
  for (let i = 0; i < 26; i++) { const x = -31 + i * 2.5; if (Math.abs(x) < 11) continue; b.mat(tom(0xf2e6cc, r, 0.12), MADEIRA, 0.1).cx(x, 2.6, -12, 2.1, 5.6, 0.3, 0.1); }
  arvore(b, -16, -17, 1.15, r, 2200); arvore(b, 17, -18, 1.2, r, 2200); for (let i = 0; i < 6; i++) parque(b, -36 + i * 14.4, -36, 0, r, i, 13.6, 1 + i % 2);
}
function telhadinho(b, larg, prof, alt, c1, r) {
  const L = larg / 2 + 0.8, ang = Math.atan2(alt, L), comp = Math.hypot(alt, L); for (const s of [-1, 1]) b.em(M.de(M.t(s * L / 2, alt / 2, 0), M.rz(-s * ang)), q => { for (let f = 0; f < 6; f++) for (let k = 0; k < 16; k++) q.mat(tom(c1, r, 0.35), TECIDO, 0.18).em(M.de(M.t(-comp / 2 + (f + 0.5) * comp / 6, 0.1, -prof / 2 + (k + 0.5) * prof / 16), M.rz(s * -0.1)), e => e.caixa(comp / 6 * 1.2, 0.24, prof / 16 * 0.95, 0.07, 1)); });
}
function pracaBase(b, r) {
  // piso em xadrez claro, sem nada em volta do banco
  b.mat(0xb8a890, PISO, 0.1).cx(0, -0.6, -20, 150, 1, 130, 0.02); for (let i = -6; i <= 6; i++) for (let j = -7; j <= 5; j++) b.mat((i + j) % 2 ? 0xe6cfa4 : 0xd49a78, REBOCO, 0.12).cx(i * 4, -0.14, j * 4, 3.94, 0.2, 3.94, 0.04);
  for (let i = 0; i < 6; i++) parque(b, -34 + i * 13.6, -40, 0, r, i, 13.4, 2 + i % 2); for (let i = 0; i < 3; i++) { parque(b, -33, -32 + i * 13.6, PI / 2, r, i + 2, 13.4, 1); parque(b, 33, -32 + i * 13.6, -PI / 2, r, i + 4, 13.4, 2); }
  for (const [x, z] of [[-24, -27], [24, -27], [-13, -31], [13, -31]]) arvore(b, x, z, 1.05, r, 1500);
  // passarela da feira, atrás, com as barracas em cima
  ponte(b, -26, -11, 26, -11, 6.5, r, { lados: '' }); [[-17.5, 0xe0508a, 'x'], [-10.5, 0x2f8f5a, 'fruta'], [10.5, 0x9a4ad0, 'doce'], [17.5, 0x2f63b0, 'x']].forEach(([x, c, tp]) => barraca(b, x, -15.4, ALTO, c, r, tp)); ponte(b, -26, -16, 26, -16, 4, r, { lados: '' });
  // bandeirinhas
  for (const [A, B, q] of [[[-20, 19, -13], [0, 21, -20], 12], [[0, 21, -20], [20, 19, -13], 12], [[-24, 23, -24], [24, 23, -24], 22]]) { const at = t => [mix(A[0], B[0], t), mix(A[1], B[1], t) - 8 * t * (1 - t), mix(A[2], B[2], t)], P = []; for (let i = 0; i <= 20; i++) P.push(at(i / 20)); b.mat(0xf0e6d6, TECIDO, 0.1).tubo(P, () => [0.05, 0.05], 5, [0, 1, 0.2]); for (let i = 0; i < q; i++) { const p = at((i + 0.5) / q); b.mat([0xe0508a, 0xf7c02c, 0x3fa8d8, 0x5abf4a, 0xf08a3c][i % 5], TECIDO, 0.1, 0.03).em(M.t(...p), e => e.chapa([[-0.7, 0], [0.7, 0], [0, -1.6]], 0.06, 0.02)); } }
  b.mat(0x7a4a28, MADEIRA, 0.1); for (const x of [-20, 20]) b.cx(x, 9.6, -13, 0.5, 19.4, 0.5, 0.08); b.cx(0, 10.6, -20, 0.5, 21, 0.5, 0.08);
}
const PONTE_X = -3.4, BANCO = [3.4, 2.4]; // na praça: a ponte que quebra e o banco onde a Bia fica ilhada
const LUGARES = {
  // rede de pontes por cima da rua do teste 01
  pontes: (b, r) => {
    ponte(b, 0, 24, 0, -78, 5.2, r); for (const z of [-15, -42]) ponte(b, -20, z, -2.7, z, 4, r, { cor: 0xd0a060 }); for (const z of [-5, -26, -48]) ponte(b, 2.7, z, 6.4, z, 3.6, r, { lados: '', cor: 0xd0a060 }); ponte(b, -18.4, 12, -18.4, -76, 3.4, r, { cor: 0xa8743c });
  },
  avisos: b => { for (const [x, z, g] of [[4.6, -1, -0.25], [-5.2, -21, 0.2]]) b.em(M.de(M.t(x, 0, z), M.ry(g)), q => { q.mat(0x55515c, PLASTICO, 0.4).cx(0, 3.4, -0.25, 0.4, 6.8, 0.4, 0.08); placa(q, 12, 0.72, M.t(0, 6, 0)); }); },
  padaria: (b, r) => {
    b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.5, -6, 90, 1, 60, 0.02); b.mat(0x5b5f6b, TERRA, 0.05).cx(0, -0.48, 18, 90, 1, 24, 0.02);
    const T = 24; b.mat(0xf4c47a, REBOCO, 0.05).cx(-6.1, T / 2, -8, 7.8, T, 6, 0.06).cx(6.1, T / 2, -8, 7.8, T, 6, 0.06).cx(0, 5.4, -8, 4.6, 10.8, 6, 0.06).cx(0, T - 3.4, -8, 4.6, 6.8, 6, 0.06).mat(0x5a3018, REBOCO, 0).cx(0, 14, -10.4, 4.6, 6.6, 0.4, 0.02);
    b.mat(0xfff3d6, REBOCO, 0.1).cx(0, T + 0.3, -7.6, 21, 1, 7, 0.12).cx(-9.6, T / 2, -4.9, 0.9, T, 0.4, 0.06).cx(9.6, T / 2, -4.9, 0.9, T, 0.4, 0.06);
    b.mat(0x8a4a1c, MADEIRA, 0.2).cx(0, 10.7, -4.4, 6, 0.4, 2.2, 0.08).cx(-2.5, 14, -4.9, 0.5, 6.8, 0.5, 0.06).cx(2.5, 14, -4.9, 0.5, 6.8, 0.5, 0.06); for (let i = 0; i < 7; i++) b.mat(i % 2 ? 0xfaf5ea : 0xd8743a, TECIDO, 0.1).em(M.de(M.t(-3 + i, 17.6, -3.7), M.rx(0.5)), e => e.caixa(1, 0.18, 2.8, 0.05));
    placa(b, 0, 1.35, M.t(0, 21, -4.7)); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) pao(b, s * (1.1 + i * 0.12), 11.3 + i * 0.75, -4.3 - i * 0.2, 0.7);
    for (const s of [-1, 1]) { b.mat(0xffdf9e, JANELA, 0.4, 0, 0.5).cx(s * 6, 14, -4.95, 4, 4.4, 0.2, 0.03).mat(0xfff3d6, PLASTICO, 0.2).cx(s * 6, 14, -4.8, 0.24, 4.4, 0.24, 0.03).cx(s * 6, 14, -4.8, 4, 0.24, 0.24, 0.03).cx(s * 6, 11.7, -4.6, 4.8, 0.3, 0.8, 0.05); b.mat(0xe0a050, REBOCO, 0.05).cx(s * 6, 5, -4.9, 5, 7, 0.2, 0.04); }
    for (const [x, i] of [[-17.5, 1], [17.5, 5], [-31, 3], [31, 6]]) parque(b, x, -5, 0, r, i, 13.4, 2); ponte(b, -26, 0, 26, 0, 5.4, r, { lados: 'E' });
  },
  quintal: (b, r) => {
    quintalBase(b, r); const P = [[-9, 0], [-3.2, -1.4], [3.2, -1.4], [9, 0]]; P.forEach(([x, z]) => caixote(b, x, ALTO / 2 - 0.2, z, ALTO / 2 - 0.12, r)); for (let i = 0; i < 3; i++) { const [a, c] = P[i], [e, f] = P[i + 1]; tabuaSolta(b, M.de(M.t((a + e) / 2, ALTO - 0.16, (c + f) / 2), M.ry(Math.atan2(-(f - c), e - a))), r, 0xc08a4a, 6.6); } ponte(b, 0, -2.4, 0, -8.4, 3.4, r, { lados: '' });
    b.mat(0x8a5a33, MADEIRA, 0.1); for (const s of [-1, 1]) b.cx(s * 10.5, 6.8, -4.6, 0.5, 13.6, 0.5, 0.08).cx(s * 10.5, 13.2, -4.6, 0.4, 0.4, 2.2, 0.06); b.mat(0xf6f1e8, TECIDO, 0.1).tubo([[-10.5, 13.2, -4.6], [-5, 12.7, -4.6], [0, 12.5, -4.6], [5, 12.7, -4.6], [10.5, 13.2, -4.6]], () => [0.06, 0.06], 5, [0, 1, 0.2]);
    [[-8.2, 0xe0508a], [-5.6, 0xffffff], [5.4, 0xf7c02c], [8.1, 0x2f8fd0]].forEach(([x, c]) => b.mat(c, TECIDO, 0.1, 0.05).cx(x, 11, -4.6, 2, 3.2, 0.16, 0.06).cx(x - 1.2, 12, -4.6, 0.9, 1.2, 0.16, 0.06).cx(x + 1.2, 12, -4.6, 0.9, 1.2, 0.16, 0.06));
  },
  atras: (b, r) => { // atrás de casa: o esconderijo das tábuas
    quintalBase(b, r, true); ponte(b, -13, 0, 13, 0, 5.2, r, { lados: '' }); for (const [x, y, z, s] of [[7.4, 1.1, -5, 1.1], [9.6, 1.1, -4.6, 1.1], [8.4, 3.2, -5, 1.0], [5.4, 1.0, -5.2, 1.0]]) caixote(b, x, y, z, s, r);
    for (let i = 0; i < 7; i++) tabuaSolta(b, M.de(M.t(4.0 + i * 0.62, 5.2, -7.3 + (i % 2) * 0.3), M.rz(PI / 2 - 0.1 + i * 0.03), M.rx(PI / 2)), r, [0xb67c40, 0xd0a060, 0x9a6a3a][i % 3], 9 + (i % 3)); for (let i = 0; i < 5; i++) tabuaSolta(b, M.de(M.t(-8, 0.3 + i * 0.36, -5), M.ry((r() - 0.5) * 0.3)), r, 0xc08a4a, 6);
  },
  escola: (b, r) => {
    b.mat(0x5aa838, TERRA, 0.02).cx(0, -0.5, -10, 110, 1, 90, 0.02).mat(0xd2c3ae, PISO, 0.16).cx(0, -0.44, 2, 20, 1, 60, 0.02);
    b.mat(0xf2b04a, REBOCO, 0.05).cx(0, 9.5, -15, 34, 19, 6, 0.1).mat(0xc8553a, PLASTICO, 0.1).cx(0, 19.4, -14.8, 35.4, 1, 7.4, 0.1).mat(0xfff3d6, REBOCO, 0.08).cx(0, 13, -12.4, 11.6, 26, 3, 0.1).mat(0xc8553a, PLASTICO, 0.1).cx(0, 26.3, -12.3, 12.8, 1, 4, 0.1);
    for (const x of [-13.6, -9, 9, 13.6]) for (const y of [6.4, 13.6]) b.mat(0x9fdcf2, JANELA, 0.7, 0, 0.3).cx(x, y, -11.95, 3.2, 4.2, 0.2, 0.04).mat(0xffffff, PLASTICO, 0.2).cx(x, y, -11.8, 0.22, 4.2, 0.24, 0.03).cx(x, y, -11.8, 3.2, 0.22, 0.24, 0.03).cx(x, y - 2.3, -11.6, 3.9, 0.3, 0.8, 0.05);
    placa(b, 8, 1.5, M.t(0, 15.6, -10.8)); b.mat(0xffffff, PLASTICO, 0.3).em(M.de(M.t(0, 22, -10.9), M.rx(PI / 2)), q => q.cil(2, 2, 0.3, 28)).mat(0x1b1b24, PLASTICO, 0.3).cx(0, 22.6, -10.5, 0.2, 1.4, 0.1, 0.03).cx(0.45, 22, -10.5, 1.0, 0.2, 0.1, 0.03);
    b.mat(0x2f63b0, MADEIRA, 0.2).cx(0, ALTO + 4.6, -10.8, 5.6, 9.2, 0.3, 0.06).mat(0x9fdcf2, JANELA, 0.6, 0, 0.3).cx(-1.4, ALTO + 6, -10.6, 1.8, 3.6, 0.1, 0.03).cx(1.4, ALTO + 6, -10.6, 1.8, 3.6, 0.1, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(0, ALTO + 4.6, -10.6, 0.16, 9.2, 0.16, 0.03);
    ponte(b, 0, 26, 0, -5, 5.4, r); ponte(b, -9, -7.7, 9, -7.7, 5.8, r, { lados: '' }); arvore(b, -19, -6, 1.2, r, 2200); arvore(b, 19, -6, 1.2, r, 2200); for (const [x, i] of [[-31, 1], [31, 3], [-45, 4], [45, 0]]) parque(b, x, -18, 0, r, i, 13.6, 2);
  },
  sala: (b, r) => {
    assoalho(b, 0xc9995c, 0xa8dcc4, r); b.mat(0x8a5a33, MADEIRA, 0.15).cx(0, 15.6, -8.4, 17, 8.4, 0.4, 0.08).mat(0x1f5a44, REBOCO, 0.02).cx(0, 15.6, -8.2, 16, 7.4, 0.2, 0.03).cx(0, 11.3, -7.9, 16, 0.3, 0.9, 0.05); placa(b, 12, 1.5, M.t(0, 16.2, -8.05));
    for (const s of [-1, 1]) b.mat(0xbfe8ff, JANELA, 0.5, 0, 0.7).cx(s * 11.6, 13, -8.4, 3.6, 6, 0.2, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(s * 11.6, 13, -8.2, 0.24, 6, 0.24, 0.03).cx(s * 11.6, 13, -8.2, 3.6, 0.24, 0.24, 0.03).cx(s * 11.6, 9.8, -8, 4.4, 0.3, 0.8, 0.05);
    ponte(b, -14, -4, 14, -4, 6, r, { lados: '', cor: 0xd8a860 }); ponte(b, 0, 14, 0, -1, 5.6, r, { lados: '', cor: 0xd8a860 }); b.mat(0xe0508a, PLASTICO, 0.4).cx(-10.6, ALTO + 0.9, -6, 2, 1.8, 1.6, 0.1).mat(0x2f8fd0, PLASTICO, 0.4).cx(10.8, ALTO + 0.7, -6, 2.2, 1.4, 1.6, 0.1).mat(0xf0b01c, PLASTICO, 0.5).bola(10.8, ALTO + 2, -6, 0.7);
  },
  mercado: (b, r) => {
    b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.5, -6, 100, 1, 80, 0.02).mat(0xc8704a, REBOCO, 0.05).cx(0, 11, -13, 26, 22, 5, 0.1); for (let y = 0; y < 21; y++) for (let i = 0; i < 13; i++) if ((i * 7 + y * 3) % 5 < 2) b.mat(tom(0xb05a38, r, 0.3), REBOCO, 0.05).cx(-12 + i * 2 + (y % 2) * 0.8, 0.6 + y, -10.46, 1.6, 0.7, 0.12, 0.04);
    b.mat(0xfff3d6, REBOCO, 0.1).cx(0, 22.3, -12.6, 27, 1, 6.4, 0.12); placa(b, 9, 1.7, M.t(0, 18, -10.3)); for (let i = 0; i < 14; i++) b.mat(i % 2 ? 0xfaf5ea : 0x2f9a4a, TECIDO, 0.1).em(M.de(M.t(-9.75 + i * 1.5, 14.2, -8.6), M.rx(0.48)), e => e.caixa(1.5, 0.2, 4.2, 0.05));
    b.mat(0x5a3820, MADEIRA, 0.05).cx(0, 7, -10.3, 18, 11, 0.3, 0.04);
    for (const [x, y, z, s] of [[-8.4, 1.3, -6, 1.3], [-5.6, 1.3, -6.4, 1.3], [-7.2, 3.9, -6.2, 1.3], [-8.6, 6.3, -6.2, 1.1], [-5.9, 6.2, -6.6, 1.0], [6.2, 1.3, -6, 1.3], [9, 1.3, -6.4, 1.3], [7.6, 3.9, -6.3, 1.3], [7.4, 6.4, -6.4, 1.1], [-11, 1.2, -4.6, 1.2], [11.4, 1.2, -4.4, 1.2]]) caixote(b, x, y, z, s, r, r() < 0.5 ? 0xc8924e : 0xa8743c);
    for (let i = 0; i < 6; i++) tabuaSolta(b, M.de(M.t(-2.4 + i * 0.95, 5.4, -8.8), M.rz(PI / 2 + (i - 2.5) * 0.04), M.rx(PI / 2)), r, 0xb67c40, 9.5 + i % 3); for (let i = 0; i < 9; i++) b.mat([0xe8481f, 0xf7a014, 0x6abf3a][i % 3], PLASTICO, 0.4).bola(5.6 + (i % 3) * 0.8, 2.9, -6.4 + (i / 3 | 0) * 0.7, 0.42, 0.42, 0.42, 8);
    ponte(b, -26, 0, 26, 0, 5.4, r, { lados: '' }); for (const [x, i] of [[-21, 1], [21, 3], [-34.6, 4], [34.6, 6]]) parque(b, x, -10.5, 0, r, i, 13.4, 2);
  },
  casa: (b, r) => { // cozinha simples: tábuas em cima do chão
    assoalho(b, 0xa87848, 0xf0cfa0, r); ponte(b, -13, -1, 13, -1, 7.4, r, { lados: '', cor: 0xd0a060 });
    b.mat(0xbfe8ff, JANELA, 0.5, 0, 0.6).cx(-5.4, 14, -8.4, 5, 5.6, 0.2, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(-5.4, 14, -8.2, 0.26, 5.6, 0.26, 0.03).cx(-5.4, 14, -8.2, 5, 0.26, 0.26, 0.03).cx(-5.4, 11, -8, 6, 0.4, 0.9, 0.05).mat(0xe0508a, TECIDO, 0.1).cx(-8.4, 14, -8, 1.5, 6.6, 0.3, 0.1).cx(-2.4, 14, -8, 1.5, 6.6, 0.3, 0.1);
    b.mat(0xf6f1e8, PLASTICO, 0.4).cx(9.4, 5, -7, 4.6, 7, 3, 0.2, 3).mat(0x2b2c33, PLASTICO, 0.5).cx(9.4, 4.4, -5.45, 3.2, 2.8, 0.1, 0.05).mat(0x8a5a33, MADEIRA, 0.15).cx(8.8, 14, -7.8, 7, 0.4, 2, 0.06); for (let i = 0; i < 4; i++) b.mat([0x2f8fd0, 0xf0b01c, 0x5abf4a, 0xe8481f][i], PLASTICO, 0.5).em(M.t(6.4 + i * 1.6, 14.2, -7.7), q => q.cil(0.55, 0.6, 1.4 + (i % 2) * 0.4, 14)); b.mat(0x9a9aa4, PLASTICO, 0.8).em(M.t(9.4, 8.5, -6.8), q => q.cil(1.1, 1.2, 1.4, 18));
    b.mat(0xc8924e, MADEIRA, 0.15).cx(0, 13.4, -8.3, 0.1, 0.1, 0.1).cx(3.2, 14.6, -8.3, 3.2, 3.6, 0.3, 0.08).mat(0x7cc4e0, REBOCO, 0.05).cx(3.2, 14.6, -8.1, 2.6, 3, 0.1, 0.02).mat(0xf7c02c, PLASTICO, 0.3).bola(3.2, 14.8, -8.05, 0.6, 0.6, 0.1);
  },
  praca: pracaBase,
  pontepraca: (b, r) => ponte(b, PONTE_X, 24, PONTE_X, -8, 4.4, r, { cor: 0xd0a060 }),
  pontequebrada: (b, r) => {
    ponte(b, PONTE_X, 24, PONTE_X, 14, 4.4, r, { cor: 0xd0a060 }); ponte(b, PONTE_X, -5.6, PONTE_X, -8, 4.4, r, { cor: 0xd0a060 });
    for (const [x, y, z, a, e] of [[-4, 0.5, -3.6, 0.5, 0.35], [-6.4, 0.25, -1, 1.2, 0.05], [-7.6, 0.3, 4, -0.5, 0.05], [-6, 0.25, 7, 0.9, 0.04], [-3.4, 1.0, 12, 1.5, -0.5]]) tabuaSolta(b, M.de(M.t(x, y, z), M.ry(a), M.rz(e)), r, 0xa8804a, 4.2);
  },
  banco: (b, r) => { const [x, z] = BANCO; b.em(M.t(x, 0, z), q => { q.mat(0xb8743a, MADEIRA, 0.15); for (let i = 0; i < 3; i++) q.cx(0, 2.04, -0.7 + i * 0.8, 6, 0.32, 0.72, 0.07); for (let i = 0; i < 2; i++) q.cx(0, 3.2 + i * 0.95, -1.35, 6, 0.72, 0.24, 0.07); q.mat(0x27404a, PLASTICO, 0.4); for (const s of [-1, 1]) q.cx(s * 2.3, 0.95, 0.1, 0.36, 1.9, 2.2, 0.08).cx(s * 2.3, 2.9, -1.5, 0.3, 3.2, 0.24, 0.06); }); },
  // caminhos da cidade inteira, no fim
  caminhos: (b, r) => { for (const [x0, z0, dx, dz, n] of [[-9, -6, 0.1, 3.3, 7], [9, -6, -0.1, 3.3, 7], [-17, -6, 0.2, 3.3, 6], [16, -6, 0.4, 3.3, 6]]) for (let i = 0; i < n; i++) { const x = x0 + dx * i + (i % 2 ? 0.7 : -0.4), z = z0 + dz * i; if (i % 2) caixote(b, x, 0.8, z, 0.84, r); else { tabuaSolta(b, M.de(M.t(x, 0.16, z - 0.65), M.ry((r() - 0.5) * 0.2)), r, 0xc08a4a, 3.4); tabuaSolta(b, M.de(M.t(x, 0.16, z + 0.65), M.ry((r() - 0.5) * 0.2)), r, 0xd0a060, 3.4); } } }
};
function pao(b, x, y, z, s = 1) { b.em(M.de(M.t(x, y, z), M.s(s)), q => { q.mat(0xd9953f, REBOCO, 0.15).caixa(1.9, 0.95, 1.05, 0.42, 4).mat(0x8a5420, REBOCO, 0.1); for (let i = -1; i <= 1; i++) q.em(M.de(M.t(i * 0.48, 0.42, 0), M.ry(0.5)), e => e.caixa(0.12, 0.14, 0.8, 0.05)); }); }
function montarLugares() { for (const k in LUGARES) { const b = new Malha(); LUGARES[k](b, semente(k.length * 97 + 5)); G.lugar[k] = b.gpu(); } }

function montarObjetos() {
  const r = semente(41), faz = (n, f) => { const b = new Malha(); f(b); G[n] = b.gpu(); };
  faz('caixa', b => caixote(b, 0, 0, 0, 1, () => 0.5)); faz('tabua', b => tabuaSolta(b, M.id(), () => 0.5, 0xc08a4a, 5)); faz('pranchao', b => { tabuaSolta(b, M.t(0, 0, -0.64), () => 0.4, 0xc08a4a, 3.4); tabuaSolta(b, M.t(0, 0, 0.64), () => 0.65, 0xd0a060, 3.4); });
  faz('cola', b => { b.mat(0xf03a9a, PLASTICO, 0.95, 0, 0.25); for (let i = 0; i < 9; i++) { const a = i * 2.4, k = 0.5 + i * 0.22; b.bola(Math.cos(a) * k, 0, Math.sin(a) * k, 0.9 + r() * 0.5, 0.16 + r() * 0.12, 0.8 + r() * 0.4, 12); } });
  faz('fio', b => b.mat(0xf03a9a, PLASTICO, 0.95, 0, 0.25).pano(12, 10, (u, v) => { const a = u * 2 * PI, k = 0.13 + 0.3 * Math.pow(Math.abs(v - 0.45) * 1.8, 2); return [Math.cos(a) * k, v, Math.sin(a) * k]; }));
  faz('sapatos', b => { for (const [x, g] of [[-1.1, 0.12], [1.1, -0.2]]) b.em(M.de(M.t(x, 0.5, 0), M.ry(g)), q => q.mat(0x6a4426, TECIDO, 0.3).cx(0, 0.35, -0.5, 1.6, 1.4, 1.5, 0.3, 4).cx(0, 0.1, 0.4, 1.6, 0.9, 2.2, 0.36, 4).mat(0x1a1210, PLASTICO, 0).cx(0, 1.04, -0.5, 1.1, 0.1, 1.0, 0.04).mat(0xe8dcc0, TECIDO, 0.1).cx(0, 0.6, 0.35, 1.1, 0.12, 0.2, 0.04).cx(0, 0.52, 0.75, 1.1, 0.12, 0.2, 0.04)); });
  faz('camisa', b => b.mat(0xe8481f, TECIDO, 0.1, 0.05).cx(0, 0, 0, 2.2, 3.2, 0.2, 0.06).cx(-1.3, 1.0, 0, 0.9, 1.2, 0.2, 0.06).cx(1.3, 1.0, 0, 0.9, 1.2, 0.2, 0.06));
  faz('moeda', b => b.mat(0xf7c414, PLASTICO, 0.95, 0, 0.3).em(M.de(M.t(0, 0, -0.1), M.rx(PI / 2)), q => q.cil(0.5, 0.5, 0.2, 18)).mat(0xd99a10, PLASTICO, 0.8).cx(0, 0, 0, 0.24, 0.5, 0.28, 0.05));
  faz('cabine', b => { b.mat(0xe0393a, PLASTICO, 0.4).cx(0, 2.4, 0, 3.4, 4.8, 3.2, 0.2, 3).mat(0xffffff, PLASTICO, 0.4).cx(0, 2.4, 0, 3.44, 0.8, 3.24, 0.1); for (const a of [-1, 1]) for (const c of [-1, 1]) b.cx(a * 1.5, 7, c * 1.4, 0.3, 4.6, 0.3, 0.05); b.mat(0xe0393a, PLASTICO, 0.4).cx(0, 9.6, 0, 4.4, 0.8, 4.2, 0.2, 3).mat(0x9fdcf2, JANELA, 0.7, 0, 0.3).cx(0, 7, -1.3, 2.8, 4.4, 0.1, 0.02); placa(b, 10, 0.74, M.t(0, 11.2, 0.6)); b.mat(0x2b2c33, PLASTICO, 0.4).cx(0, 10.4, 0.4, 0.3, 1, 0.3, 0.05); });
  faz('cancela', b => { for (let i = 0; i < 8; i++) b.mat(i % 2 ? 0xffffff : 0xe0393a, PLASTICO, 0.4).cx(-0.4 - i * 0.8, 0, 0, 0.8, 0.44, 0.3, 0.05); b.mat(0x2b2c33, PLASTICO, 0.4).cx(0.2, 0, 0, 0.9, 0.9, 0.6, 0.1); });
  faz('pontecara', b => { const o = { ouro: 1, cor: 0xf0b428, viga: 0xc98a10, corrimao: 0xffd85a, brilho: 0.8, y: ALTO + 0.4 }; ponte(b, 0, 9, 0, -9, 5, () => 0.5, o); b.mat(0xc41a2a, TECIDO, 0.1).cx(0, ALTO + 0.44, 0, 2.6, 0.1, 18, 0.03); for (const s of [-1, 1]) for (const z of [-8.8, 8.8]) b.mat(0xf0b428, PLASTICO, 0.9).cx(s * 2.4, ALTO + 1.8, z, 0.7, 3.4, 0.7, 0.1).mat(0xffe07a, PLASTICO, 0.95, 0, 0.3).bola(s * 2.4, ALTO + 3.9, z, 0.55); });
  faz('placacara', b => { b.mat(0xc98a10, PLASTICO, 0.7).cx(0, 5, -0.3, 0.4, 10, 0.4, 0.08); placa(b, 11, 0.95, M.t(0, 10, 0)); placa(b, 15, 0.7, M.t(0, 7.3, 0.1)); });
  faz('proibido', b => { b.mat(0x55515c, PLASTICO, 0.4).cx(0, 3.6, -0.25, 0.4, 7.2, 0.4, 0.08); placa(b, 13, 0.85, M.t(0, 7.2, 0)); });
  faz('doce', b => { b.mat(0xffffff, PLASTICO, 0.4).cx(0, 0, 0, 0.16, 2.2, 0.16, 0.05); for (let k = 0; k < 5; k++) b.mat(k % 2 ? 0xffffff : 0xf0508a, PLASTICO, 0.8, 0, 0.1).em(M.de(M.t(0, 1.9, -0.16 + k * 0.03), M.rx(PI / 2)), q => q.cil(1.0 - k * 0.2, 1.0 - k * 0.2, 0.24 + k * 0.03, 24)); });
  faz('pao', b => pao(b, 0, 0, 0, 1)); ['e8481f', 'f7c02c', '2f8fd0', '5abf4a', 'e0508a', '9a6ad8'].forEach((c, i) => faz('balao' + i, b => b.mat(parseInt(c, 16), PLASTICO, 0.9, 0, 0.1).bola(0, 0, 0, 0.95, 1.15, 0.95, 16).cx(0, -1.2, 0, 0.25, 0.2, 0.25, 0.06).mat(0xffffff, TECIDO, 0).cx(0, -3.2, 0, 0.05, 4, 0.05, 0.01)));
  faz('gotas', b => { b.mat(0xbfe4ff, PLASTICO, 0.6, 0, 0.5); for (let i = 0; i < 340; i++) b.cx(-14 + r() * 28, r() * 26, -12 + r() * 26, 0.06, 1.1, 0.06, 0.01); });
  faz('lagrima', b => b.mat(0x7ad0ff, PLASTICO, 0.95, 0, 0.35).bola(0, 0, 0, 0.17, 0.24, 0.12, 10)); faz('mesa', b => { b.mat(0xa8683a, MADEIRA, 0.15).cx(0, 3.6, 0, 7, 0.4, 3.6, 0.08); for (const a of [-1, 1]) for (const c of [-1, 1]) b.cx(a * 3, 1.8, c * 1.4, 0.4, 3.6, 0.4, 0.08); });
  faz('pote', b => b.mat(0x9fdcf2, PLASTICO, 0.9).em(M.t(0, 0, 0), q => q.cil(0.8, 0.9, 1.5, 18))); faz('lampada', b => { b.mat(0xffe25a, JANELA, 0.4, 0, 1.6).bola(0, 0.4, 0, 0.95, 1.05, 0.95, 16).mat(0x9a9aa4, PLASTICO, 0.8).cx(0, -0.85, 0, 0.8, 0.8, 0.8, 0.2, 3); });
  faz('raio', b => b.mat(0xfff0a0, JANELA, 0.2, 0, 1.2).cx(0, 0, 0, 0.2, 1.1, 0.2, 0.08)); faz('mola', b => b.mat(0xffffff, PLASTICO, 0.4, 0, 0.6).cx(0, 0, 0, 1.5, 0.16, 0.16, 0.05)); faz('lona', b => b.mat(0x2f63b0, TECIDO, 0.1).pano(24, 12, (u, v) => [(u * 2 - 1) * 3.6, 3.2 * Math.sin(v * PI) * (1 - 0.35 * Math.pow(u * 2 - 1, 4)) + 0.12 * Math.sin(u * 22), (v * 2 - 1) * 1.9]));
  faz('teia', b => { b.mat(0xf4f4f8, PLASTICO, 0.2, 0, 0.4); for (let i = 0; i < 8; i++) b.em(M.rz(i * PI / 8), q => q.cx(0, 0, 0, 0.04, 3.2, 0.04, 0.01)); for (let k = 1; k < 5; k++) { const P = []; for (let i = 0; i <= 16; i++) P.push([Math.cos(i * PI / 8) * k * 0.36, Math.sin(i * PI / 8) * k * 0.36, 0]); b.tubo(P, () => [0.025, 0.025], 4); } });
}

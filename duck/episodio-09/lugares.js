'use strict';
/* Os lugares e os objetos comuns dos episodios 08 e 09. Aqui todo mundo pisa no chao: a altura ALTO e zero. */

const ALTO = 0;
const tom = (c, r, v = 0.3) => cor(c).map(x => x * (1 - v / 2 + r() * v));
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
function pao(b, x, y, z, s = 1) { b.em(M.de(M.t(x, y, z), M.s(s)), q => { q.mat(0xd9953f, REBOCO, 0.15).caixa(1.9, 0.95, 1.05, 0.42, 4).mat(0x8a5420, REBOCO, 0.1); for (let i = -1; i <= 1; i++) q.em(M.de(M.t(i * 0.48, 0.42, 0), M.ry(0.5)), e => e.caixa(0.12, 0.14, 0.8, 0.05)); }); }

function casinha(b, x, z, cp, ct, r, s = 1) { // casa pequena de vila, com telhado
  b.em(M.de(M.t(x, 0, z), M.s(s)), q => {
    q.mat(cp, REBOCO, 0.08).cx(0, 5, 0, 11, 10, 8, 0.08).mat(0xffffff, PLASTICO, 0.2); for (const e of [-1, 1]) q.cx(e * 5.4, 5, 4.05, 0.5, 10, 0.3, 0.05); q.em(M.t(0, 10, 0), e => e.em(M.ry(PI / 2), f => telhadinho(f, 9, 12, 4.4, ct, r)));
    q.mat(ct, MADEIRA, 0.15).cx(-2.4, 3.8, 4.1, 3, 7.6, 0.3, 0.06).mat(0xf0c04a, PLASTICO, 0.9).bola(-1.4, 3.8, 4.35, 0.2); q.mat(0xffd890, JANELA, 0.5, 0, 0.5).cx(2.5, 5.4, 4.1, 3.4, 3.4, 0.14, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(2.5, 5.4, 4.2, 0.22, 3.4, 0.2, 0.03).cx(2.5, 5.4, 4.2, 3.4, 0.22, 0.2, 0.03).cx(2.5, 3.5, 4.4, 4.2, 0.3, 0.8, 0.05);
    q.em(M.t(2.5, 3.9, 4.6), f => folhagem(f, 3.4, 0.6, 0.6, 70, r, 0.24)); for (let i = 0; i < 6; i++) q.mat([0xffffff, 0xffd23c, 0xff8fb8][i % 3], PLASTICO, 0.1).bola(1.1 + i * 0.56, 4.3, 4.85, 0.18, 0.18, 0.14, 6);
  });
}
const bancoDe = (b, x, z, g = 0) => b.em(M.de(M.t(x, 0, z), M.ry(g)), q => { q.mat(0xb8743a, MADEIRA, 0.15); for (let i = 0; i < 3; i++) q.cx(0, 2.04, -0.7 + i * 0.8, 6, 0.32, 0.72, 0.07); for (let i = 0; i < 2; i++) q.cx(0, 3.2 + i * 0.95, -1.35, 6, 0.72, 0.24, 0.07); q.mat(0x27404a, PLASTICO, 0.4); for (const s of [-1, 1]) q.cx(s * 2.3, 0.95, 0.1, 0.36, 1.9, 2.2, 0.08).cx(s * 2.3, 2.9, -1.5, 0.3, 3.2, 0.24, 0.06); });
const flores = (b, x, z, w, r) => { b.mat(0x9a949c, PEDRA, 0.1).cx(x, 0.35, z, w, 0.7, 2.2, 0.1); b.em(M.t(x, 1.0, z), q => folhagem(q, w - 0.5, 0.9, 1.7, 60 * w | 0, r, 0.26)); for (let i = 0; i < w * 3; i++) b.mat([0xffffff, 0xffd23c, 0xff8fb8, 0xf0508a][i % 4], PLASTICO, 0.1).bola(x - w / 2 + 0.5 + r() * (w - 1), 1.55 + r() * 0.2, z + (r() - 0.3) * 1.3, 0.2, 0.2, 0.2, 6); };
const LUGARES = {
  avisos: b => { for (const [x, z, g] of [[4.7, -4, -0.25], [-5.0, -21, 0.2]]) b.em(M.de(M.t(x, 0, z), M.ry(g)), q => { q.mat(0x55515c, PLASTICO, 0.4).cx(0, 4.6, -0.25, 0.4, 9.2, 0.4, 0.08); placa(q, 12, 0.78, M.t(0, 9.4, 0)); }); },
  padaria: (b, r) => {
    b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.5, -4, 100, 1, 60, 0.02); const T = 23;
    b.mat(0xf4c47a, REBOCO, 0.05).cx(-7.6, T / 2, -8, 6.2, T, 6, 0.06).cx(7.6, T / 2, -8, 6.2, T, 6, 0.06).cx(0, 1.7, -8, 9.2, 3.4, 6, 0.06).cx(0, 18, -8, 9.2, 10, 6, 0.06).mat(0xc07a34, REBOCO, 0, 0, 0.15).cx(0, 8, -10.6, 9.2, 10, 0.4, 0.02);
    b.mat(0xfff3d6, REBOCO, 0.1).cx(0, T + 0.3, -7.6, 23, 1, 7, 0.12).cx(-10.4, T / 2, -4.9, 0.9, T, 0.4, 0.06).cx(10.4, T / 2, -4.9, 0.9, T, 0.4, 0.06);
    b.mat(0x8a4a1c, MADEIRA, 0.2).cx(0, 3.6, -4.6, 10.2, 0.44, 2.6, 0.08).cx(-4.7, 8.2, -4.9, 0.5, 9.6, 0.5, 0.06).cx(4.7, 8.2, -4.9, 0.5, 9.6, 0.5, 0.06).cx(0, 9.6, -10, 8.8, 0.3, 1.2, 0.05).cx(0, 6.4, -10, 8.8, 0.3, 1.2, 0.05); for (let i = 0; i < 6; i++) { pao(b, -3.6 + i * 1.45, 10.1, -9.9, 0.62); pao(b, -3.6 + i * 1.45, 6.9, -9.9, 0.62); }
    for (let i = 0; i < 10; i++) b.mat(i % 2 ? 0xfaf5ea : 0xd8743a, TECIDO, 0.1).em(M.de(M.t(-5.2 + i * 1.155, 14.3, -3.7), M.rx(0.5)), e => e.caixa(1.155, 0.18, 2.8, 0.05));
    placa(b, 0, 1.6, M.t(0, 18.6, -4.7)); for (let i = 0; i < 3; i++) for (const s of [-1, 1]) pao(b, s * (3.3 + i * 0.1), 4.2 + i * 0.7, -4.4 - i * 0.2, 0.7);
    b.mat(0x2f63b0, MADEIRA, 0.2).cx(7.6, 4.6, -4.9, 3.6, 9.2, 0.3, 0.06).mat(0xbfe8ff, JANELA, 0.6, 0, 0.3).cx(7.6, 6, -4.7, 2.2, 3.8, 0.1, 0.03).mat(0xffdf9e, JANELA, 0.4, 0, 0.5).cx(-7.6, 7, -4.95, 3.6, 4.6, 0.2, 0.03); flores(b, -7.6, -3.6, 4, r);
    for (const [x, i] of [[-18.4, 1], [18.4, 5], [-32, 3], [32, 6]]) parque(b, x, -5, 0, r, i, 13.4, 2);
  },
  quintal: (b, r) => {
    quintalBase(b, r); b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.44, 2, 5, 1, 20, 0.02);
    b.mat(0x8a5a33, MADEIRA, 0.1); for (const s of [-1, 1]) b.cx(s * 10.5, 6.8, -4.6, 0.5, 13.6, 0.5, 0.08).cx(s * 10.5, 13.2, -4.6, 0.4, 0.4, 2.2, 0.06); b.mat(0xf6f1e8, TECIDO, 0.1).tubo([[-10.5, 13.2, -4.6], [-5, 12.7, -4.6], [0, 12.5, -4.6], [5, 12.7, -4.6], [10.5, 13.2, -4.6]], () => [0.06, 0.06], 5, [0, 1, 0.2]);
    [[-8.2, 0xe0508a], [-5.6, 0xffffff], [5.4, 0xf7c02c], [8.1, 0x2f8fd0]].forEach(([x, c]) => b.mat(c, TECIDO, 0.1, 0.05).cx(x, 11, -4.6, 2, 3.2, 0.16, 0.06).cx(x - 1.2, 12, -4.6, 0.9, 1.2, 0.16, 0.06).cx(x + 1.2, 12, -4.6, 0.9, 1.2, 0.16, 0.06)); flores(b, -7, -7, 6, r); flores(b, 7, -7, 6, r);
  },
  escola: (b, r) => {
    b.mat(0x5aa838, TERRA, 0.02).cx(0, -0.5, -10, 110, 1, 90, 0.02).mat(0xd2c3ae, PISO, 0.16).cx(0, -0.44, 2, 20, 1, 60, 0.02);
    b.mat(0xf2b04a, REBOCO, 0.05).cx(0, 9.5, -15, 34, 19, 6, 0.1).mat(0xc8553a, PLASTICO, 0.1).cx(0, 19.4, -14.8, 35.4, 1, 7.4, 0.1).mat(0xfff3d6, REBOCO, 0.08).cx(0, 13, -12.4, 11.6, 26, 3, 0.1).mat(0xc8553a, PLASTICO, 0.1).cx(0, 26.3, -12.3, 12.8, 1, 4, 0.1);
    for (const x of [-13.6, -9, 9, 13.6]) for (const y of [6.4, 13.6]) b.mat(0x9fdcf2, JANELA, 0.7, 0, 0.3).cx(x, y, -11.95, 3.2, 4.2, 0.2, 0.04).mat(0xffffff, PLASTICO, 0.2).cx(x, y, -11.8, 0.22, 4.2, 0.24, 0.03).cx(x, y, -11.8, 3.2, 0.22, 0.24, 0.03).cx(x, y - 2.3, -11.6, 3.9, 0.3, 0.8, 0.05);
    placa(b, 8, 1.5, M.t(0, 14.2, -10.8)); b.mat(0xffffff, PLASTICO, 0.3).em(M.de(M.t(0, 22, -10.9), M.rx(PI / 2)), q => q.cil(2, 2, 0.3, 28)).mat(0x1b1b24, PLASTICO, 0.3).cx(0, 22.6, -10.5, 0.2, 1.4, 0.1, 0.03).cx(0.45, 22, -10.5, 1.0, 0.2, 0.1, 0.03);
    b.mat(0x2f63b0, MADEIRA, 0.2).cx(0, 5, -10.8, 6.4, 10, 0.3, 0.06).mat(0x9fdcf2, JANELA, 0.6, 0, 0.3).cx(-1.6, 6.4, -10.6, 2, 4, 0.1, 0.03).cx(1.6, 6.4, -10.6, 2, 4, 0.1, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(0, 5, -10.6, 0.16, 10, 0.16, 0.03);
    arvore(b, -19, -6, 1.2, r, 2200); arvore(b, 19, -6, 1.2, r, 2200); flores(b, -11.4, -9.6, 7, r); flores(b, 11.4, -9.6, 7, r); for (const [x, i] of [[-31, 1], [31, 3], [-45, 4], [45, 0]]) parque(b, x, -18, 0, r, i, 13.6, 2);
    // amarelinha pintada no patio
    ['f0508a', '2f8fd0', 'f7c02c', '5abf4a'].forEach((c, i) => b.mat(parseInt(c, 16), REBOCO, 0.1).cx(-6.6 + (i % 2) * 0, 0.08, 3 - i * 2.2, 2, 0.06, 2, 0.02));
  },
  sala: (b, r) => {
    assoalho(b, 0xc9995c, 0xa8dcc4, r); b.mat(0x8a5a33, MADEIRA, 0.15).cx(0, 14.6, -8.4, 17, 8.4, 0.4, 0.08).mat(0x1f5a44, REBOCO, 0.02).cx(0, 14.6, -8.2, 16, 7.4, 0.2, 0.03).cx(0, 10.3, -7.9, 16, 0.3, 0.9, 0.05); placa(b, 12, 1.3, M.t(-3.4, 15.4, -8.05));
    for (const s of [-1, 1]) b.mat(0xbfe8ff, JANELA, 0.5, 0, 0.7).cx(s * 11.6, 13, -8.4, 3.6, 6, 0.2, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(s * 11.6, 13, -8.2, 0.24, 6, 0.24, 0.03).cx(s * 11.6, 13, -8.2, 3.6, 0.24, 0.24, 0.03).cx(s * 11.6, 9.8, -8, 4.4, 0.3, 0.8, 0.05);
    b.mat(0xe0508a, PLASTICO, 0.4).cx(-11.6, 1.4, -6.6, 3, 2.8, 2, 0.1).mat(0x2f8fd0, PLASTICO, 0.4).cx(11.6, 1.4, -6.6, 3, 2.8, 2, 0.1).mat(0xf0b01c, PLASTICO, 0.5).bola(11.6, 3.7, -6.6, 0.95); [0xe8481f, 0xf7c02c, 0x2f8fd0, 0x5abf4a].forEach((c, i) => b.mat(c, PLASTICO, 0.3).cx(-12.6 + i * 0.55, 3.8, -6.6, 0.45, 2 + (i % 2) * 0.4, 1.4, 0.04));
  },
  mercado: (b, r) => {
    b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.5, -6, 100, 1, 80, 0.02).mat(0xc8704a, REBOCO, 0.05).cx(0, 11, -13, 26, 22, 5, 0.1); for (let y = 0; y < 21; y++) for (let i = 0; i < 13; i++) if ((i * 7 + y * 3) % 5 < 2) b.mat(tom(0xb05a38, r, 0.3), REBOCO, 0.05).cx(-12 + i * 2 + (y % 2) * 0.8, 0.6 + y, -10.46, 1.6, 0.7, 0.12, 0.04);
    b.mat(0xfff3d6, REBOCO, 0.1).cx(0, 22.3, -12.6, 27, 1, 6.4, 0.12); placa(b, 9, 1.7, M.t(0, 18, -10.3)); for (let i = 0; i < 14; i++) b.mat(i % 2 ? 0xfaf5ea : 0x2f9a4a, TECIDO, 0.1).em(M.de(M.t(-9.75 + i * 1.5, 14.2, -8.6), M.rx(0.48)), e => e.caixa(1.5, 0.2, 4.2, 0.05));
    b.mat(0x5a3820, MADEIRA, 0.05).cx(0, 7, -10.3, 18, 11, 0.3, 0.04).mat(0xffdf9e, JANELA, 0.3, 0, 0.4).cx(0, 8.4, -10.1, 6, 6.4, 0.1, 0.03);
    for (const [x, y, z, s] of [[-8.4, 1.3, -6, 1.3], [-5.6, 1.3, -6.4, 1.3], [-7.2, 3.9, -6.2, 1.3], [6.2, 1.3, -6, 1.3], [9, 1.3, -6.4, 1.3], [7.6, 3.9, -6.3, 1.3], [-11, 1.2, -5.6, 1.2], [11.6, 1.2, -5.4, 1.2]]) { caixote(b, x, y, z, s, r, r() < 0.5 ? 0xc8924e : 0xa8743c); const c = [0xe8481f, 0xf7a014, 0x6abf3a, 0xf7d02c][(x * 3 + 40 | 0) % 4]; for (let i = 0; i < 6; i++) b.mat(c, PLASTICO, 0.4).bola(x - 0.8 + (i % 3) * 0.8, y + s + 0.3, z - 0.4 + (i / 3 | 0) * 0.8, 0.45, 0.45, 0.45, 8); }
    for (const [x, i] of [[-21, 1], [21, 3], [-34.6, 4], [34.6, 6]]) parque(b, x, -10.5, 0, r, i, 13.4, 2);
  },
  casa: (b, r) => {
    assoalho(b, 0xa87848, 0xf0cfa0, r); b.mat(0xe0508a, TECIDO, 0.1).cx(0, 0.06, 1, 15, 0.12, 8, 0.05).mat(0xfaf0dc, TECIDO, 0.1).cx(0, 0.1, 1, 13.4, 0.12, 6.4, 0.05);
    b.mat(0xbfe8ff, JANELA, 0.5, 0, 0.6).cx(-5.4, 13, -8.4, 5, 5.6, 0.2, 0.03).mat(0xffffff, PLASTICO, 0.2).cx(-5.4, 13, -8.2, 0.26, 5.6, 0.26, 0.03).cx(-5.4, 13, -8.2, 5, 0.26, 0.26, 0.03).cx(-5.4, 10, -8, 6, 0.4, 0.9, 0.05).mat(0xe0508a, TECIDO, 0.1).cx(-8.4, 13, -8, 1.5, 6.6, 0.3, 0.1).cx(-2.4, 13, -8, 1.5, 6.6, 0.3, 0.1);
    b.mat(0xf6f1e8, PLASTICO, 0.4).cx(9.4, 3.5, -7, 4.6, 7, 3, 0.2, 3).mat(0x2b2c33, PLASTICO, 0.5).cx(9.4, 2.9, -5.45, 3.2, 2.8, 0.1, 0.05).mat(0x8a5a33, MADEIRA, 0.15).cx(8.8, 12, -7.8, 7, 0.4, 2, 0.06); for (let i = 0; i < 4; i++) b.mat([0x2f8fd0, 0xf0b01c, 0x5abf4a, 0xe8481f][i], PLASTICO, 0.5).em(M.t(6.4 + i * 1.6, 12.2, -7.7), q => q.cil(0.55, 0.6, 1.4 + (i % 2) * 0.4, 14)); b.mat(0x9a9aa4, PLASTICO, 0.8).em(M.t(9.4, 7, -6.8), q => q.cil(1.1, 1.2, 1.4, 18));
    b.mat(0xc8924e, MADEIRA, 0.15).cx(3.2, 13.6, -8.3, 3.2, 3.6, 0.3, 0.08).mat(0x7cc4e0, REBOCO, 0.05).cx(3.2, 13.6, -8.1, 2.6, 3, 0.1, 0.02).mat(0xf7c02c, PLASTICO, 0.3).bola(3.2, 13.8, -8.05, 0.6, 0.6, 0.1);
  },
  praca: (b, r) => {
    b.mat(0xb8a890, PISO, 0.1).cx(0, -0.6, -20, 150, 1, 130, 0.02); for (let i = -7; i <= 7; i++) for (let j = -7; j <= 6; j++) b.mat((i + j) % 2 ? 0xe6cfa4 : 0xd49a78, REBOCO, 0.12).cx(i * 4, -0.1, j * 4, 3.94, 0.2, 3.94, 0.04);
    for (let i = 0; i < 6; i++) parque(b, -34 + i * 13.6, -40, 0, r, i, 13.4, 2 + i % 2); for (let i = 0; i < 3; i++) { parque(b, -33, -32 + i * 13.6, PI / 2, r, i + 2, 13.4, 1); parque(b, 33, -32 + i * 13.6, -PI / 2, r, i + 4, 13.4, 2); }
    for (const [x, z] of [[-24, -25], [24, -25], [-13, -29], [13, -29]]) arvore(b, x, z, 1.05, r, 1500); [[-18.5, 0xe0508a, 'x'], [-11.5, 0x2f8f5a, 'fruta'], [11.5, 0x9a4ad0, 'doce'], [18.5, 0x2f63b0, 'x']].forEach(([x, c, tp]) => barraca(b, x, -17, 0, c, r, tp));
    flores(b, -17, -4, 6, r); flores(b, 17, -4, 6, r); bancoDe(b, -17, 1, 0.5); bancoDe(b, 17, 1, -0.5);
    for (const [A, B, q] of [[[-20, 19, -13], [0, 21, -21], 12], [[0, 21, -21], [20, 19, -13], 12], [[-24, 23, -24], [24, 23, -24], 22]]) { const at = t => [mix(A[0], B[0], t), mix(A[1], B[1], t) - 8 * t * (1 - t), mix(A[2], B[2], t)], P = []; for (let i = 0; i <= 20; i++) P.push(at(i / 20)); b.mat(0xf0e6d6, TECIDO, 0.1).tubo(P, () => [0.05, 0.05], 5, [0, 1, 0.2]); for (let i = 0; i < q; i++) { const p = at((i + 0.5) / q); b.mat([0xe0508a, 0xf7c02c, 0x3fa8d8, 0x5abf4a, 0xf08a3c][i % 5], TECIDO, 0.1, 0.03).em(M.t(...p), e => e.chapa([[-0.7, 0], [0.7, 0], [0, -1.6]], 0.06, 0.02)); } }
    b.mat(0x7a4a28, MADEIRA, 0.1); for (const x of [-20, 20]) b.cx(x, 9.6, -13, 0.5, 19.4, 0.5, 0.08); b.cx(0, 10.6, -21, 0.5, 21, 0.5, 0.08);
  },
  parque: (b, r) => {
    b.mat(0x5aa838, TERRA, 0.02).cx(0, -0.5, -20, 130, 1, 110, 0.02).mat(0xe2cfa6, PISO, 0.1).cx(0, -0.43, -10, 9, 1, 90, 0.02).mat(0x4ab4e8, PLASTICO, 0.95, 0, 0.15).em(M.t(16, 0.02, -14), q => q.cil(8, 8, 0.1, 30)); for (let i = 0; i < 26; i++) b.mat(tom(0x9a949c, r, 0.3), PEDRA, 0.1).bola(16 + Math.cos(i * 0.2417) * 8.2, 0.2, -14 + Math.sin(i * 0.2417) * 8.2, 0.9, 0.6, 0.8, 7);
    for (const [x, z, s] of [[-10, -8, 1.1], [-14, -22, 1.3], [9, -27, 1.2], [-8, -36, 1.2], [22, -30, 1.3], [-24, -12, 1.2], [8.6, -4, 0.0]]) if (s) arvore(b, x, z, s, r, 2000); bancoDe(b, -7.6, -2.6, 0.5); bancoDe(b, 7.4, -7, -0.4); for (const [x, z] of [[-7.6, 5], [7.6, 3], [-7.4, -14], [7.2, -18]]) flores(b, x, z, 4.5, r); for (const x of [-5.4, 5.4]) for (const z of [-12, -30]) poste(b, x, z); for (let i = 0; i < 7; i++) parque(b, -42 + i * 14, -54, 0, r, i, 13.6, 2 + i % 3);
  },
  vila: (b, r) => {
    b.mat(0x5aa838, TERRA, 0.02).cx(0, -0.55, -20, 130, 1, 90, 0.02).mat(0xd2c3ae, PISO, 0.16).cx(0, -0.45, 3, 130, 1, 13, 0.02).mat(0x5b5f6b, TERRA, 0.05).cx(0, -0.7, 18, 130, 1, 17, 0.02);
    [[-19.5, 0xf3a6bd, 0x7a35b8], [-6.5, 0x7ab8d8, 0xc8553a], [6.5, 0xf2c14e, 0x2f8f5a], [19.5, 0x9ad08a, 0x2f63b0], [-32.5, 0xf08a5a, 0x3a9a8a], [32.5, 0xb79ae0, 0xd8743a]].forEach(([x, a, c]) => casinha(b, x, -10, a, c, r));
    for (let i = 0; i < 40; i++) { const x = -39 + i * 2; if (Math.abs((x + 41.4) % 13 - 0.5) < 1.6) continue; b.mat(0xfaf5ea, MADEIRA, 0.1).cx(x, 1.1, -3.8, 1.5, 2.4, 0.24, 0.08); } for (const x of [-13, 0, 13]) arvore(b, x, -18, 1.25, r, 1700); for (let i = 0; i < 7; i++) parque(b, -42 + i * 14, -36, 0, r, i + 3, 13.6, 2 + i % 2);
  },
  loja: (b, r) => { // a loja do prefeito; os produtos vêm de objetos.js
    b.mat(0xd2c3ae, PISO, 0.16).cx(0, -0.5, -6, 100, 1, 80, 0.02).mat(0x7a3aa8, REBOCO, 0.05).cx(0, 11.5, -13, 25, 23, 5, 0.1).mat(0xf0b428, PLASTICO, 0.7).cx(0, 23.2, -12.7, 26.2, 1, 6.2, 0.15); for (const x of [-12, 12]) b.cx(x, 11.5, -10.3, 1, 23, 0.6, 0.1);
    placa(b, 10, 1.9, M.t(0, 19, -10.3)); for (let i = 0; i < 16; i++) b.mat(i % 2 ? 0xffe9a8 : 0x5a1f6e, TECIDO, 0.1).em(M.de(M.t(-11.25 + i * 1.5, 15.2, -8.9), M.rx(0.48)), e => e.caixa(1.5, 0.2, 3.8, 0.05));
    b.mat(0x3a1450, REBOCO, 0.05).cx(0, 7, -10.4, 20, 13, 0.3, 0.04).mat(0xffe2a0, JANELA, 0.3, 0, 0.3).cx(0, 7, -10.25, 19, 12, 0.1, 0.03); b.mat(0xf0b428, PLASTICO, 0.7).cx(0, 2.6, -8.6, 21, 0.4, 3.2, 0.08).cx(0, 8.2, -9.4, 21, 0.4, 2, 0.08); for (let i = 0; i < 6; i++) { const x = -8.5 + i * 3.4; produto(b, M.t(x, 5.0, -8.4), i); produto(b, M.t(x, 10.4, -9.3), i + 3); }
    b.mat(0x5a1f6e, REBOCO, 0.05).cx(0, 1.2, -8.8, 20.6, 2.6, 3, 0.08).mat(0xc41a2a, TECIDO, 0.1).cx(0, 0.05, 2, 6, 0.12, 20, 0.03); for (const s of [-1, 1]) for (const z of [-4, 1, 6]) b.mat(0xf0b428, PLASTICO, 0.9).cx(s * 3.8, 1.8, z, 0.34, 3.6, 0.34, 0.08).bola(s * 3.8, 3.8, z, 0.4); for (const s of [-1, 1]) b.mat(0xa01424, TECIDO, 0.2).tubo([[s * 3.8, 3.2, -4], [s * 3.8, 2.4, -1.5], [s * 3.8, 3.2, 1], [s * 3.8, 2.4, 3.5], [s * 3.8, 3.2, 6]], () => [0.16, 0.16], 6, [1, 0, 0]);
    for (const [x, i] of [[-20.6, 1], [20.6, 3], [-34.2, 4], [34.2, 6]]) parque(b, x, -10.5, 0, r, i, 13.4, 2);
  }
};
function montarLugares() { for (const k in LUGARES) { const b = new Malha(); LUGARES[k](b, semente(k.length * 97 + 5)); G.lugar[k] = b.gpu(); } }

// ---------- objetos que os episódios 08 e 09 usam ----------
const faz = (n, f) => { const b = new Malha(); f(b); G[n] = b.gpu(); };
function montarComuns() {
  const r = semente(41); faz('caixa', b => caixote(b, 0, 0, 0, 1, () => 0.5));
  faz('moeda', b => b.mat(0xf7c414, PLASTICO, 0.95, 0, 0.3).em(M.de(M.t(0, 0, -0.1), M.rx(PI / 2)), q => q.cil(0.5, 0.5, 0.2, 18)).mat(0xd99a10, PLASTICO, 0.8).cx(0, 0, 0, 0.24, 0.5, 0.28, 0.05));
  faz('placacara', b => { b.mat(0xc98a10, PLASTICO, 0.7).cx(0, 5, -0.3, 0.4, 10, 0.4, 0.08); placa(b, 11, 0.95, M.t(0, 10, 0)); placa(b, 15, 0.7, M.t(0, 7.3, 0.1)); });
  faz('proibido', b => { b.mat(0x55515c, PLASTICO, 0.4).cx(0, 3.6, -0.25, 0.4, 7.2, 0.4, 0.08); placa(b, 13, 0.95, M.t(0, 7.4, 0)); });
  faz('doce', b => { b.mat(0xffffff, PLASTICO, 0.4).cx(0, 0, 0, 0.16, 2.2, 0.16, 0.05); for (let k = 0; k < 5; k++) b.mat(k % 2 ? 0xffffff : 0xf0508a, PLASTICO, 0.8, 0, 0.1).em(M.de(M.t(0, 1.9, -0.16 + k * 0.03), M.rx(PI / 2)), q => q.cil(1.0 - k * 0.2, 1.0 - k * 0.2, 0.24 + k * 0.03, 24)); });
  faz('pao', b => pao(b, 0, 0, 0, 1)); ['e8481f', 'f7c02c', '2f8fd0', '5abf4a', 'e0508a', '9a6ad8'].forEach((c, i) => { faz('balao' + i, b => b.mat(parseInt(c, 16), PLASTICO, 0.9, 0, 0.1).bola(0, 0, 0, 0.95, 1.15, 0.95, 16).cx(0, -1.2, 0, 0.25, 0.2, 0.25, 0.06).mat(0xffffff, TECIDO, 0).cx(0, -3.2, 0, 0.05, 4, 0.05, 0.01)); faz('cubo' + i, b => b.mat(parseInt(c, 16), PLASTICO, 0.5, 0, 0.3).caixa(1, 1, 1, 0.1)); });
  faz('lagrima', b => b.mat(0x7ad0ff, PLASTICO, 0.95, 0, 0.35).bola(0, 0, 0, 0.17, 0.24, 0.12, 10)); faz('mesa', b => { b.mat(0xa8683a, MADEIRA, 0.15).cx(0, 3.6, 0, 7, 0.4, 3.6, 0.08); for (const a of [-1, 1]) for (const c of [-1, 1]) b.cx(a * 3, 1.8, c * 1.4, 0.4, 3.6, 0.4, 0.08); });
  faz('carteira', b => { b.mat(0xd9a45c, MADEIRA, 0.15).cx(0, 3.7, 0, 3.4, 0.3, 2, 0.08).mat(0x2f63b0, PLASTICO, 0.3).cx(0, 3.2, 0, 3, 0.6, 1.7, 0.08); for (const a of [-1, 1]) for (const c of [-1, 1]) b.cx(a * 1.4, 1.6, c * 0.8, 0.22, 3.2, 0.22, 0.05); b.mat(0xffffff, REBOCO, 0.1).cx(0.2, 3.88, 0.1, 1.2, 0.05, 1.4, 0.01); });
  faz('pote', b => b.mat(0x9fdcf2, PLASTICO, 0.9).em(M.t(0, 0, 0), q => q.cil(0.8, 0.9, 1.5, 18))); faz('lampada', b => { b.mat(0xffe25a, JANELA, 0.4, 0, 1.6).bola(0, 0.4, 0, 0.95, 1.05, 0.95, 16).mat(0x9a9aa4, PLASTICO, 0.8).cx(0, -0.85, 0, 0.8, 0.8, 0.8, 0.2, 3); });
  faz('raio', b => b.mat(0xfff0a0, JANELA, 0.2, 0, 1.2).cx(0, 0, 0, 0.2, 1.1, 0.2, 0.08)); faz('estrela', b => { const P = []; for (let i = 0; i < 10; i++) { const a = i * PI / 5 + PI / 2, q = i % 2 ? 0.42 : 1; P.push([Math.cos(a) * q, Math.sin(a) * q]); } b.mat(0xffe25a, JANELA, 0.4, 0, 0.9).chapa(P, 0.3, 0.05, [0, 0]); });
  faz('teia', b => { b.mat(0xf4f4f8, PLASTICO, 0.2, 0, 0.4); for (let i = 0; i < 8; i++) b.em(M.rz(i * PI / 8), q => q.cx(0, 0, 0, 0.04, 3.2, 0.04, 0.01)); for (let k = 1; k < 5; k++) { const P = []; for (let i = 0; i <= 16; i++) P.push([Math.cos(i * PI / 8) * k * 0.36, Math.sin(i * PI / 8) * k * 0.36, 0]); b.tubo(P, () => [0.025, 0.025], 4); } });
  faz('coracao', b => { const P = []; for (let i = 0; i < 28; i++) { const t = i / 28 * 2 * PI; P.push([16 * Math.sin(t) ** 3 / 16, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16]); } b.mat(0xf0203a, PLASTICO, 0.8, 0, 0.35).chapa(P, 0.6, 0.16, [0, 0.1]); });
  faz('po', b => { b.mat(0xd2c6b4, NUVEM, 0.02, 0, 0.12); [[0, 0, 0, 0.62], [0.55, 0.2, 0.1, 0.42], [-0.5, 0.24, 0, 0.46], [0.1, 0.52, -0.1, 0.44], [-0.15, -0.36, 0.2, 0.4], [0.42, -0.3, 0, 0.34]].forEach(([x, y, z, q]) => b.bola(x, y, z, q, q, q, 14)); }); faz('vento', b => { const P = []; for (let i = 0; i <= 24; i++) P.push([-6 + i * 0.36, 0.35 * Math.sin(i * 0.26), 0]); for (let i = 1; i <= 26; i++) { const a = -PI / 2 + i * 0.26, q = 1.15 - i * 0.03; P.push([2.64 + q * Math.cos(a), 0.03 + 1.15 + q * Math.sin(a), 0]); } b.mat(0xffffff, JANELA, 0.1, 0, 0.7).tubo(P, k => { const g = 0.015 + 0.075 * Math.sin(PI * k); return [g, g]; }, 6); });
  // carros e ônibus (frente em +z)
  [0xf2b51c, 0x2f8fd0, 0xe0508a].forEach((c, i) => faz('carro' + i, b => {
    b.mat(c, PLASTICO, 0.8).cx(0, 1.75, 0, 4.4, 1.7, 9.4, 0.35, 4).em(M.t(0, 3.3, -0.5), q => q.caixa(3.9, 1.9, 5.2, 0.3, 4, p => { const k = 1 - 0.13 * (p[1] / 1.9 + 0.5); return [p[0] * k, p[1], p[2] * k]; })); b.mat(0x27384a, PLASTICO, 0.95).cx(0, 3.35, -0.5, 3.86, 1.1, 3.9, 0.08).cx(0, 3.3, -0.5, 3.0, 1.1, 5.16, 0.08);
    b.mat(0xe8eaf0, PLASTICO, 0.7); for (const s of [-1, 1]) b.cx(0, 1.15, s * 4.7, 4.5, 0.5, 0.4, 0.12); b.mat(0xfff2c0, JANELA, 0.6, 0, 0.9); for (const s of [-1, 1]) b.cx(s * 1.6, 1.95, 4.68, 0.8, 0.55, 0.12, 0.05); b.mat(0x17171c, PLASTICO, 0.2); for (const s of [-1, 1]) for (const z of [-2.9, 2.9]) b.em(M.de(M.t(s * 1.75, 0.95, z), M.rz(PI / 2)), q => q.cil(0.95, 0.95, 0.8, 16)).em(M.de(M.t(s * 2.2 - 0.4, 0.95, z), M.rz(PI / 2)), q => q.cil(0.95, 0.95, 0.6, 16)); }));
  faz('onibus', b => {
    b.mat(0xf7b81c, PLASTICO, 0.6).cx(0, 5.4, 0, 6.2, 8.4, 19, 0.6, 5).mat(0xffffff, PLASTICO, 0.4).cx(0, 9.75, 0, 5.8, 0.3, 18, 0.12).mat(0xe0393a, PLASTICO, 0.5).cx(0, 3.4, 0, 6.3, 0.7, 19.1, 0.2); b.mat(0x9fdcf2, JANELA, 0.8, 0, 0.35).cx(0, 6.7, 9.46, 5.2, 3.2, 0.2, 0.1); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.mat(0x9fdcf2, JANELA, 0.8, 0, 0.35).cx(s * 3.1, 6.7, -7.2 + i * 3.4, 0.14, 2.7, 2.8, 0.05);
    // gente nas janelas
    const T = [[0xe0a070, 0x24180f], [0xf2c29a, 0xb8642c], [0x7a4a2c, 0x1b1a1e], [0xf0b98a, 0x6e3a1c]]; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const [p, c] = T[(i + (s > 0 ? 1 : 0)) % 4]; b.em(M.t(s * 3.0, 6.3, -7.2 + i * 3.4), q => q.mat(p, PLASTICO, 0.2).cx(0, 0, 0, 0.7, 1.5, 1.6, 0.2, 3).mat(c, CABELO, 0.2).cx(0, 0.85, 0, 0.74, 0.5, 1.7, 0.15, 2).mat(0x0d0c10, PLASTICO, 0.3).cx(s * 0.36, 0.1, -0.35, 0.06, 0.36, 0.2, 0.02).cx(s * 0.36, 0.1, 0.35, 0.06, 0.36, 0.2, 0.02).cx(s * 0.36, -0.42, 0, 0.06, 0.26, 0.5, 0.02)); }
    b.mat(0xfff2c0, JANELA, 0.6, 0, 0.9); for (const s of [-1, 1]) b.cx(s * 2.2, 2.6, 9.5, 1, 0.8, 0.2, 0.1); b.mat(0x27384a, PLASTICO, 0.5).cx(0, 1.7, 9.4, 5.8, 0.8, 0.6, 0.15); placa(b, 12, 0.8, M.t(0, 9.2, 9.7)); b.mat(0x17171c, PLASTICO, 0.2); for (const s of [-1, 1]) for (const z of [-5.6, 5.8]) b.em(M.de(M.t(s * 3.2 + 0.45, 1.4, z), M.rz(PI / 2)), q => q.cil(1.45, 1.45, 0.9, 20)); b.mat(0xd8d8de, PLASTICO, 0.7); for (const s of [-1, 1]) for (const z of [-5.6, 5.8]) b.em(M.de(M.t(s * 3.25 + 0.5, 1.4, z), M.rz(PI / 2)), q => q.cil(0.7, 0.7, 1, 14)); });
  // passarinhos: comum e de terno
  const ave = (b, c, terno) => { b.mat(c, PLASTICO, 0.3).bola(0, 0.9, 0, 0.85, 0.85, 0.95, 14).bola(0, 1.95, 0.25, 0.66, 0.62, 0.62, 14).em(M.de(M.t(0, 0.9, -1.1), M.rx(0.35)), q => q.caixa(0.6, 0.2, 1.1, 0.08, 2)); b.mat(0xf7a014, PLASTICO, 0.4).em(M.de(M.t(0, 1.88, 0.8), M.rx(PI / 2)), q => q.cil(0.24, 0.02, 0.55, 8)).cx(-0.3, 0.05, 0.1, 0.12, 0.4, 0.12, 0.03).cx(0.3, 0.05, 0.1, 0.12, 0.4, 0.12, 0.03);
    b.mat(0x0d0c10, PLASTICO, 0.8); if (terno) { b.cx(-0.28, 2.05, 0.82, 0.46, 0.32, 0.14, 0.08, 2).cx(0.28, 2.05, 0.82, 0.46, 0.32, 0.14, 0.08, 2).cx(0, 2.1, 0.84, 0.2, 0.08, 0.1, 0.02).em(M.t(0, 0, 0.93), q => q.chapa([[-0.12, 1.4], [0.12, 1.4], [0.18, 0.75], [0, 0.55], [-0.18, 0.75]], 0.2, 0.03)); b.mat(0x2a130a, CABELO, 0.2); for (let i = 0; i < 14; i++) b.bola(Math.cos(i * 2.4) * 0.42, 2.45 + 0.12 * Math.sin(i * 5), 0.15 + Math.sin(i * 2.4) * 0.42, 0.24, 0.22, 0.24, 8); } else b.bola(-0.3, 2.08, 0.78, 0.09).bola(0.3, 2.08, 0.78, 0.09); };
  faz('ave0', b => ave(b, 0xf7c02c)); faz('ave1', b => ave(b, 0x3fa8d8)); faz('ave2', b => ave(b, 0xf08ab0)); faz('aveterno', b => ave(b, VERMELHO, 1)); ['f7c02c', '3fa8d8', 'f08ab0', 'b22a20'].forEach((c, i) => faz('asa' + i, b => b.mat(cor(parseInt(c, 16)).map(x => x * 0.75), PLASTICO, 0.3).bola(0, -0.45, -0.1, 0.13, 0.6, 0.5, 10)));
  // cachorro: em pé (com rabo solto) e dormindo
  const cao = (b, dorme) => { const y = dorme ? -1.5 : 0; b.mat(0xc98a4a, TECIDO, 0.1).cx(0, 2.5 + y, 0, 1.9, 1.7, 3.6, 0.4, 4).cx(0, dorme ? 1.0 : 4.2, 2.2, 2, 1.8, 1.9, 0.4, 4).mat(0xfaf0dc, TECIDO, 0.1).cx(0, dorme ? 0.75 : 3.9, 3.3, 1.1, 0.9, 0.8, 0.25, 3).mat(0x0d0c10, PLASTICO, 0.5).bola(0, dorme ? 1.15 : 4.3, 3.72, 0.24, 0.18, 0.16); for (const s of [-1, 1]) { b.mat(0x7a4a24, TECIDO, 0.1).cx(s * 1.08, dorme ? 1.1 : 4.3, 2.0, 0.34, 1.5, 0.9, 0.15, 3).mat(0x0d0c10, PLASTICO, 0.5); if (dorme) b.cx(s * 0.5, 1.4, 3.17, 0.46, 0.08, 0.06, 0.02); else b.bola(s * 0.5, 4.6, 3.12, 0.17, 0.22, 0.08); b.mat(0xb87a3c, TECIDO, 0.1); for (const z of [-1.3, 1.3]) if (dorme) b.cx(s * 0.9, 0.3, z + 0.7, 0.6, 0.6, 1.6, 0.2, 3); else b.cx(s * 0.62, 0.9, z, 0.62, 1.8, 0.7, 0.18, 3); } b.mat(0xe0393a, PLASTICO, 0.4).cx(0, dorme ? 0.9 : 3.3, 1.35, 1.7, 0.4, 0.5, 0.12); };
  faz('cao', b => cao(b)); faz('caodorme', b => cao(b, 1)); faz('caorabo', b => b.mat(0xc98a4a, TECIDO, 0.1).curva([0, 0, 0], [0, 0.9, -0.7], [0, 2, -0.5], 6, u => [0.3 * (1 - u * 0.6), 0.3 * (1 - u * 0.6)], 8));
}

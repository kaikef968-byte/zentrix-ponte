'use strict';
/* A vila do Bento (própria do canal) e os cenários da história de Daniel. Cada cenário é uma peça fixa na origem;
   a ação acontece perto de z = 0 e a câmera olha de +z. */
const fixa = n => ({ peca: G.lugar[n], m: M.id(), fixa: true });
const coisa = (n, x, y, z, ry = 0, s = 1, rz = 0) => ({ peca: G.coisa[n], m: M.de(M.t(x, y, z), M.ry(ry), M.rz(rz), M.s(s)) });

// ---------- peças comuns ----------
function chao(b, cor1, tipo = TERRA, y = -1) { b.mat(cor1, tipo, 0.08).cx(0, y, -20, 180, 2, 140, 0.05, 1); }
function arvore(b, x, z, e, r, tom = [0x2fb03a, 0x46c94a, 0x1f9130], fruta = 0) {
  b.mat(0x8a4f22, MADEIRA, 0.1).em(M.t(x, 0, z), q => q.cil(0.55 * e, 0.4 * e, 4.6 * e, 10));
  const P = [[0, 6.8, 0, 2.7], [-1.9, 5.4, 0.3, 1.9], [1.9, 5.5, 0.2, 2.0], [0.4, 8.6, -0.3, 1.8], [-0.9, 6.0, 1.5, 1.6]];
  for (const p of P) b.mat(tom[r() * 3 | 0], FOLHA, 0.12).bola(x + p[0] * e, p[1] * e, z + p[2] * e, p[3] * e, p[3] * e * 0.92, p[3] * e, 11);
  if (fruta) for (let i = 0; i < 16; i++) { const a = r() * PI * 2, h = 4.8 + r() * 3.4; b.mat(fruta, PLASTICO, 0.5, 0, 0.12).bola(x + Math.cos(a) * 2.3 * e, h * e, z + Math.abs(Math.sin(a)) * 2.4 * e, 0.34 * e); }
}
function moita(b, x, z, e, r) { for (let i = 0; i < 4; i++) b.mat([0x35b53c, 0x2a9c34, 0x55cc48][i % 3], FOLHA, 0.12).bola(x + (i - 1.5) * 0.9 * e, (0.7 + (i % 2) * 0.35) * e, z + r() * 0.5, 1.05 * e, 0.95 * e, 1.0 * e, 10); }
function flores(b, x, z, r, n = 5) { const c = [0xff5d8f, 0xffd21f, 0xffffff, 0x9a62e8, 0xff6a2a]; for (let i = 0; i < n; i++) { const px = x + (r() - 0.5) * 2.2, pz = z + (r() - 0.5) * 1.6; b.mat(0x2a8c2c, FOLHA).cx(px, 0.3, pz, 0.12, 0.6, 0.12, 0.02, 1).mat(c[r() * 5 | 0], PLASTICO, 0.5, 0, 0.1).bola(px, 0.7, pz, 0.32, 0.3, 0.32, 9); } }
function nuvem(b, x, y, z, e) { b.mat(0xffffff, NUVEM, 0.05, 0, 0.3).cx(x, y - 0.6 * e, z, 7 * e, 1.3 * e, 2.4 * e, 0.3, 2).bola(x - 1.8 * e, y, z, 1.8 * e, 1.3 * e, 1.3 * e).bola(x + 0.2 * e, y + 0.7 * e, z, 2.4 * e, 1.9 * e, 1.6 * e).bola(x + 2.2 * e, y, z, 1.7 * e, 1.2 * e, 1.2 * e); }
function casa(b, x, z, w, h, parede, telhado, janela = 0x7fd4ff) {
  b.mat(parede, REBOCO, 0.1).cx(x, h / 2, z, w, h, 6, 0.15, 2);
  const tri = [[-w / 2 - 0.8, 0], [w / 2 + 0.8, 0], [0, w * 0.42]];
  b.mat(telhado, PLASTICO, 0.25).em(M.t(x, h - 0.1, z), q => q.chapa(tri, 7, 0.15));
  b.mat(0x8a4f22, MADEIRA, 0.15).cx(x - w * 0.22, 1.9, z + 3.05, 2.0, 3.8, 0.2, 0.08).mat(0xffd21f, PLASTICO, 0.8).bola(x - w * 0.22 + 0.6, 1.9, z + 3.22, 0.16);
  for (const [dx, dy] of [[0.24, 0.36], [-0.22, 0.72], [0.24, 0.72]]) { b.mat(0xffffff, PLASTICO, 0.3).cx(x + dx * w, dy * h, z + 3.04, 2.2, 1.9, 0.16, 0.06).mat(janela, JANELA, 0.9, 0, 0.18).cx(x + dx * w, dy * h, z + 3.14, 1.8, 1.5, 0.1, 0.04).mat(0xffffff, PLASTICO, 0.3).cx(x + dx * w, dy * h, z + 3.22, 0.16, 1.5, 0.06, 0.02).cx(x + dx * w, dy * h, z + 3.22, 1.8, 0.16, 0.06, 0.02); }
}
function palmeira(b, x, z, e, r) {
  for (let i = 0; i < 9; i++) b.mat(i % 2 ? 0x9a6a34 : 0x86592a, MADEIRA, 0.1).em(M.t(x + Math.sin(i * 0.22) * e, i * 1.15 * e, z), q => q.cil(0.62 * e, 0.5 * e, 1.2 * e, 9));
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, bx = x + Math.sin(2) * e, by = 10.4 * e; b.mat(i % 2 ? 0x2fae3c : 0x238f33, FOLHA, 0.15, 0.05).curva([bx, by, z], [bx + Math.cos(a) * 3 * e, by + 2 * e, z + Math.sin(a) * 3 * e], [bx + Math.cos(a) * 5.2 * e, by - 1.2 * e, z + Math.sin(a) * 5.2 * e], 9, t => [(0.9 * Math.sin(PI * (t * 0.9 + 0.05))) * e, 0.09 * e], 6, [0, 1, 0]); }
  for (let i = 0; i < 4; i++) b.mat(0xc9781c, PLASTICO, 0.3).bola(x + Math.sin(2) * e + (i - 1.5) * 0.5 * e, 9.8 * e, z + 0.5 * e, 0.45 * e);
}
function tocha(b, x, y, z) { b.mat(0x5a3418, MADEIRA).em(M.t(x, 0, z), q => q.cil(0.2, 0.26, y + 1.4, 8)); b.mat(0xff9a1c, PLASTICO, 0.1, 0.12, 2.6).bola(x, y + 1.85, z, 0.42, 0.75, 0.42, 9).mat(0xffe14a, PLASTICO, 0.1, 0.12, 3.2).bola(x, y + 1.7, z + 0.15, 0.22, 0.42, 0.22, 8); }

// pecas soltas reaproveitadas
function montarSoltos() {
  G.coisa.laje = peca(b => { const r = semente(5); b.mat(0x9a6a48, PEDRA, 0.06).cx(0, 2.5, 0, 17, 5.2, 4.6, 1.6, 4); for (let i = 0; i < 16; i++) b.mat([0x8a5a44, 0xa87a50, 0x75485a][i % 3], PEDRA).bola(-8 + i * 1.07, 0.8 + r() * 2.6, 2.0 + r() * 0.5, 1.2 + r() * 0.8, 1.0 + r() * 0.6, 0.9, 9); });
  G.coisa.rolo = peca(b => { b.mat(0xfff0c8, PAPELAO, 0.1, 0, 0.15).cx(0, 0, 0, 4.6, 5.2, 0.18, 0.06); for (let i = 0; i < 6; i++) b.mat(0x6a3a22, PLASTICO).cx(-0.2 + (i % 2) * 0.2, 1.6 - i * 0.55, 0.12, 3.4 - (i % 3) * 0.4, 0.16, 0.04, 0.02, 1); for (const y of [2.75, -2.75]) b.mat(0x9a5a24, MADEIRA).em(M.de(M.t(-2.7, y, 0), M.rz(-PI / 2)), q => q.cil(0.36, 0.36, 5.4, 12)).mat(0xffc51c, PLASTICO, 0.8).bola(-2.8, y, 0, 0.42).bola(2.8, y, 0, 0.42); b.mat(0xc4232c, PLASTICO, 0.7).bola(1.3, -1.9, 0.15, 0.65, 0.65, 0.22); });
}

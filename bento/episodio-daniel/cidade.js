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

// ---------- 1. quintal e vila do Bento ----------
function cenarioQuintal() {
  return peca(b => {
    const r = semente(11); chao(b, 0x35b83a);
    // caminho de terra com pedras redondas, como na ficha aprovada
    b.mat(0xe89a45, TERRA, 0.05).em(M.t(0, 0.02, 0), q => q.caixa(8.5, 0.08, 56, 0.02, 1, p => [p[0] * (1 - p[2] / 190), p[1], p[2]]));
    for (let i = 0; i < 12; i++) b.mat(0xffe6b0, PEDRA, 0.1).em(M.t(Math.sin(i * 2.1) * 1.5, 0.05, 15 - i * 3.3), q => q.cil(1.15, 1.1, 0.2, 14));
    // cerca
    for (let x = -34; x <= 34; x += 1.7) { if (Math.abs(x) < 3.6) continue; b.mat(0xb8702e, MADEIRA, 0.12).cx(x, 1.6, -15, 0.9, 3.2, 0.35, 0.08, 1).em(M.t(x, 3.2, -15), q => q.cil(0.62, 0, 0.8, 4)); }
    for (const x of [-18.8, 18.8]) b.mat(0x9a5a24, MADEIRA).cx(x, 1.2, -15.3, 30.4, 0.4, 0.2, 0.05, 1).cx(x, 2.5, -15.3, 30.4, 0.4, 0.2, 0.05, 1);
    // casa do Bento e a vizinhança colorida
    casa(b, -13.5, -11, 9, 8, 0xffd23a, 0xd8432a);
    casa(b, -22, -30, 9, 9, 0x39b7e8, 0x7a3fc0); casa(b, -9, -33, 8, 7, 0xff7a4a, 0x1f8f7a); casa(b, 4, -36, 9, 10, 0xf25a9a, 0x2b5cc4); casa(b, 16, -31, 8, 8, 0x8fd43a, 0xd8432a); casa(b, 27, -27, 8, 9, 0xfff0d0, 0xe0801c);
    b.mat(0xfff0d0, REBOCO).cx(12, 9, -44, 5, 18, 5, 0.2, 2).mat(0xd8432a, PLASTICO).em(M.t(12, 18, -44), q => q.cil(3.8, 0, 6, 4)).mat(0xffd21f, PLASTICO, 0.8, 0, 0.4).bola(12, 15, -41.4, 1.1, 1.1, 0.2);
    arvore(b, -8.6, -17, 1.05, r); arvore(b, 10.5, -13, 1.15, r, undefined, 0xff8a14); arvore(b, 19, -18, 1.2, r); arvore(b, -23, -16, 1.3, r); arvore(b, 2, -24, 1.0, r);
    for (const [x, z, e] of [[-7.5, -5, 1.2], [8.5, -6, 1.35], [13, -2, 1.1], [-12, 0, 1.0], [6.8, -13, 1], [-5.5, -13, 0.9]]) moita(b, x, z, e, r);
    for (const [x, z] of [[-6.2, -1], [6.4, -2.5], [-8, 4], [8.2, 3], [-10, -7], [10, -8], [5.8, 8], [-5.9, 9]]) flores(b, x, z, r, 6);
    // casinha, balanço de pneu, varal
    casa(b, 14.5, -9, 3.6, 3, 0xe23a3a, 0x2456b8);
    b.mat(0x8a4f22, MADEIRA).cx(17.5, 5.5, -9, 0.4, 11, 0.4, 0.08, 1).cx(22, 5.5, -9, 0.4, 11, 0.4, 0.08, 1).cx(19.75, 11, -9, 5, 0.4, 0.4, 0.08, 1);
    b.mat(0xdddddd, PLASTICO).curva([-30, 7.5, -12], [-22, 6.2, -12], [-18.5, 7.5, -12], 12, () => [0.05, 0.05], 5);
    for (const [x, c] of [[-27, 0xff5d8f], [-24.5, 0x39b7e8], [-22, 0xffd21f]]) b.mat(c, TECIDO, 0.1, 0.06).cx(x, 5.5, -12, 1.9, 2.4, 0.12, 0.05, 2);
    // poste de luz e morros
    b.mat(0x2b3550, PLASTICO, 0.5).em(M.t(-5.4, 0, -14), q => q.cil(0.2, 0.16, 7.5, 10)).mat(0xffe27a, PLASTICO, 0.4, 0, 1.1).cx(-5.4, 8.0, -14, 1.0, 1.1, 1.0, 0.2, 2).mat(0x2b3550, PLASTICO).em(M.t(-5.4, 8.55, -14), q => q.cil(0.85, 0, 0.6, 4));
    for (const [x, rx, ry, c] of [[-34, 30, 13, 0x4aa83c], [8, 36, 9, 0x5cbf46], [42, 28, 14, 0x3f9a38]]) b.mat(c, FOLHA, 0).bola(x, -2, -62, rx, ry, 8, 18);
    nuvem(b, -13, 25, -46, 1.2); nuvem(b, 6, 30, -52, 1.6); nuvem(b, 20, 22, -48, 1.0); nuvem(b, -28, 19, -50, 0.9);
  });
}
// ---------- 2. a cova ----------
function cenarioCova() {
  return peca(b => {
    const r = semente(23); chao(b, 0xb5763a);
    const tons = [0x8a5a44, 0x75485a, 0x9a6a48, 0x66405a, 0xa87a50];
    // paredes de pedra em meia-lua, abertas no alto para o céu
    for (let an = 0; an < 4; an++) for (let i = 0; i <= 16; i++) { const a = PI * (0.93 + i / 16 * 1.14) + (an % 2) * 0.09, raio = 17.5 + an * 1.4, e = 2.5 + r() * 1.2; b.mat(tons[r() * 5 | 0], PEDRA, 0.06).bola(Math.cos(a) * raio, 1.4 + an * 3.3 + r(), Math.sin(a) * raio + 3, e, e * 0.82, e * 0.8, 9); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.mat(tons[r() * 5 | 0], PEDRA, 0.06).bola(s * (15 + r() * 2), 1.5 + i * 2.7, 6 + r() * 2, 2.8, 2.4, 2.8, 9);
    for (let i = 0; i < 260; i++) { const x = (r() - 0.5) * 30, z = (r() - 0.6) * 24; b.mat(r() < 0.5 ? 0xffcf4a : 0xe8a92c, PAPELAO, 0.1).em(M.de(M.t(x, 0.08, z), M.ry(r() * 6)), q => q.caixa(1.2, 0.08, 0.1, 0.02, 1)); }
    for (let i = 0; i < 26; i++) b.mat(tons[r() * 5 | 0], PEDRA).bola((r() - 0.5) * 30, 0.15, -12 + r() * 6, 0.5 + r() * 0.6, 0.35 + r() * 0.3, 0.5 + r() * 0.5, 7);
    tocha(b, -11.5, 5, -9.5); tocha(b, 11.5, 5, -9.5);
  });
}
function cenarioBocaDaCova() {
  return peca(b => {
    const r = semente(29); chao(b, 0xd99a52);
    b.mat(0x2a1a22, PEDRA, 0).em(M.de(M.t(0, 5.2, -7), M.rx(PI / 2)), q => q.cil(5.2, 5.2, 0.4, 28));
    const tons = [0x9a6a48, 0x8a5a44, 0xb0845a, 0x7a5060];
    for (let i = 0; i <= 14; i++) { const a = PI * (i / 14); b.mat(tons[i % 4], PEDRA, 0.06).bola(Math.cos(a) * 7.4, 4.4 + Math.sin(a) * 6.2, -7, 2.3, 2.1, 2.2, 9); }
    for (const s of [-1, 1]) for (let i = 0; i < 8; i++) b.mat(tons[r() * 4 | 0], PEDRA).bola(s * (8.5 + r() * 9), 1 + r() * 4, -9 - r() * 3, 2 + r() * 2.2, 2 + r() * 2, 2.4, 9);
    palmeira(b, -16, -18, 1.1, r); palmeira(b, 17, -22, 1.25, r);
    for (const [x, z, e] of [[-10, -2, 0.8], [10.5, -3, 0.9]]) moita(b, x, z, e, r);
    nuvem(b, -10, 27, -46, 1.1); nuvem(b, 13, 31, -50, 1.3);
  });
}
// ---------- 3. palácio do rei Dario ----------
function cenarioPalacio() {
  return peca(b => {
    const r = semente(31); b.mat(0xf2d9a6, PISO, 0.45).cx(0, -1, -5, 90, 2, 70, 0.05, 1);
    b.mat(0xc4232c, TECIDO, 0.08).cx(0, 0.06, 0, 7, 0.1, 30, 0.02, 1).mat(0xffc51c, PLASTICO, 0.6).cx(-3.6, 0.07, 0, 0.35, 0.12, 30, 0.02, 1).cx(3.6, 0.07, 0, 0.35, 0.12, 30, 0.02, 1);
    b.mat(0x1450b8, PLASTICO, 0.55).cx(0, 13, -16, 60, 26, 1, 0.1, 1);
    for (const y of [2.2, 16.5]) { b.mat(0xffc51c, PLASTICO, 0.7, 0, 0.08).cx(0, y, -15.4, 60, 0.7, 0.4, 0.1, 1); for (let x = -27; x <= 27; x += 2.6) b.mat(0xfff0c8, PLASTICO, 0.6).bola(x, y + 1.4, -15.45, 0.75, 0.75, 0.2, 10).mat(0xffc51c, PLASTICO, 0.7).bola(x, y + 1.4, -15.3, 0.32, 0.32, 0.2, 8); }
    // leões dourados em relevo, como nos portões da Babilônia
    for (const x of [-12, 12]) { const s = x < 0 ? 1 : -1; b.mat(0xf2a62c, PLASTICO, 0.5).cx(x, 8.6, -15.3, 5.2, 2.2, 0.5, 0.5, 3).bola(x + s * 2.8, 9.6, -15.2, 1.4, 1.4, 0.5).mat(0xb4530f, PLASTICO, 0.4).bola(x + s * 2.5, 9.5, -15.4, 1.9, 1.9, 0.4).mat(0xf2a62c, PLASTICO, 0.5); for (const dx of [-2, -0.9, 0.9, 2]) b.cx(x + dx, 6.6, -15.3, 0.6, 2.2, 0.4, 0.2, 2); b.curva([x - s * 2.6, 9.2, -15.3], [x - s * 4.4, 10.8, -15.3], [x - s * 3.9, 8.0, -15.3], 8, () => [0.22, 0.22], 6); }
    for (const x of [-18, -7.4, 7.4, 18]) { b.mat(0xfff0d0, REBOCO, 0.2).em(M.t(x, 0, -12.6), q => q.cil(1.25, 1.1, 17, 16)); b.mat(0xffc51c, PLASTICO, 0.7).cx(x, 17.5, -12.6, 3.4, 1.2, 3.4, 0.2, 2).cx(x, 0.5, -12.6, 3.4, 1.0, 3.4, 0.2, 2); }
    // trono em degraus
    for (let i = 0; i < 3; i++) b.mat(i % 2 ? 0xffc51c : 0xf4e2b8, PISO, 0.4).cx(0, 0.35 + i * 0.7, -9.5 - i * 0.5, 11 - i * 2, 0.7, 6 - i, 0.1, 1);
    b.mat(0xffc51c, PLASTICO, 0.8, 0, 0.06).cx(0, 3.2, -10.8, 4.6, 1.5, 3.2, 0.2, 2).cx(0, 7.2, -12.0, 5.0, 7.2, 0.8, 0.3, 3).bola(0, 11.3, -12.0, 1.1); for (const s of [-1, 1]) b.cx(s * 2.6, 4.6, -10.6, 0.8, 1.5, 3.2, 0.2, 2); b.mat(0xc4232c, TECIDO).cx(0, 7.0, -11.5, 3.6, 5.6, 0.2, 0.1, 1);
    for (const x of [-24, -2.9 - 20, 23]) { b.mat(0xc4232c, TECIDO, 0.1, 0.05).cx(x, 11, -15.0, 3.4, 9, 0.2, 0.05, 2).mat(0xffc51c, PLASTICO, 0.6).bola(x, 12, -14.8, 1.0, 1.0, 0.2); }
    for (const s of [-1, 1]) { b.mat(0xc9722c, PEDRA).em(M.t(s * 11.5, 0, -5), q => q.cil(1.1, 1.7, 2.2, 14)); palmeira(b, s * 11.5, -5, 0.55, r); tocha(b, s * 5.6, 5.2, -11.8); }
  });
}
// ---------- 4. ruas e pátio da Babilônia ----------
function cenarioPatio() {
  return peca(b => {
    const r = semente(41); b.mat(0xf0b566, PISO, 0.05).cx(0, -1, -15, 120, 2, 100, 0.05, 1);
    const bloco = (x, z, w, h, c) => { b.mat(c, REBOCO, 0.08).cx(x, h / 2, z, w, h, 7, 0.15, 2); for (let i = -w / 2 + 0.7; i < w / 2; i += 1.6) b.cx(x + i, h + 0.4, z + 3, 0.9, 0.9, 0.9, 0.05, 1); for (let i = -1; i <= 1; i++) { b.mat(0x5a2c34, PEDRA).cx(x + i * w * 0.28, h * 0.62, z + 3.45, 1.5, 2.2, 0.2, 0.05, 1).bola(x + i * w * 0.28, h * 0.62 + 1.1, z + 3.45, 0.75, 0.75, 0.1, 10); } };
    bloco(-19, -16, 11, 11, 0xf6c35a); bloco(-8, -23, 9, 9, 0xe88a4a); bloco(17, -17, 10, 13, 0xf2a85a); bloco(27, -10, 9, 9, 0xffd58a); bloco(-28, -8, 8, 10, 0xe07a52);
    for (let i = 0; i < 5; i++) b.mat([0xd9953c, 0x2a7ac8][i % 2], REBOCO).cx(4, 2 + i * 3.4, -50, 30 - i * 5.4, 3.4, 12, 0.2, 1);
    for (const [x, z, c] of [[-13, -9, 0xd8303a], [12.5, -10, 0x1f8fd0]]) { b.mat(0x8a4f22, MADEIRA).cx(x - 2.4, 2.5, z, 0.3, 5, 0.3).cx(x + 2.4, 2.5, z, 0.3, 5, 0.3); for (let i = 0; i < 6; i++) b.mat(i % 2 ? 0xfff0d0 : c, TECIDO, 0.1, 0.03).cx(x - 2.5 + i, 5.2, z + 0.6, 1.0, 0.25, 3, 0.04, 1); b.mat(0x8a4f22, MADEIRA).cx(x, 1.3, z + 0.6, 5, 0.4, 2.4, 0.08); for (let i = 0; i < 12; i++) b.mat([0xff8a14, 0xd8303a, 0x8a3fc0, 0x4ab83a][i % 4], PLASTICO, 0.4).bola(x - 2 + (i % 6) * 0.8, 1.85 + (i > 5 ? 0.3 : 0), z + (i > 5 ? 0.3 : 1.0), 0.45); }
    // coluna onde os invejosos cochicham
    b.mat(0xfff0d0, REBOCO, 0.2).em(M.t(-7.6, 0, -4), q => q.cil(1.5, 1.35, 16, 16)).mat(0x1450b8, PLASTICO, 0.5).cx(-7.6, 16.4, -4, 4, 1.2, 4, 0.2).cx(-7.6, 0.6, -4, 4, 1.2, 4, 0.2);
    palmeira(b, 8.5, -13, 1.0, r); palmeira(b, -15, -30, 1.2, r); palmeira(b, 22, -30, 1.3, r);
    nuvem(b, -14, 27, -55, 1.3); nuvem(b, 16, 32, -60, 1.5);
  });
}
// ---------- 5. o quarto de Daniel, janela aberta para Jerusalém ----------
function cenarioQuarto() {
  return peca(b => {
    const r = semente(53); b.mat(0xb8682c, MADEIRA, 0.2).cx(0, -1, -2, 40, 2, 22, 0.05, 1);
    const P = 0xf29a52, z = -8.5;
    b.mat(P, REBOCO, 0.05).cx(-13.5, 12, z, 15, 28, 1.2, 0.1, 1).cx(13.5, 12, z, 15, 28, 1.2, 0.1, 1).cx(0, 1.2, z, 12, 2.6, 1.2, 0.1, 1).cx(0, 21.5, z, 12, 9, 1.2, 0.1, 1);
    for (let i = 0; i <= 12; i++) { const a = PI * i / 12; b.mat(0x2a7ac8, PLASTICO, 0.5).bola(Math.cos(a) * 6, 13.6 + Math.sin(a) * 3.6, z + 0.5, 0.85, 0.85, 0.6, 9); }
    for (const s of [-1, 1]) b.mat(0x2a7ac8, PLASTICO, 0.5).cx(s * 6.1, 8, z + 0.55, 0.8, 11.4, 0.5, 0.15, 2).mat(0xb03a8a, TECIDO, 0.1, 0.04).cx(s * 7.6, 8.5, z + 0.9, 2.0, 13, 0.35, 0.2, 3);
    b.mat(0xfff0d0, MADEIRA).cx(0, 2.65, z + 0.6, 13.4, 0.5, 1.6, 0.1);
    // Jerusalém ao longe, do outro lado da janela
    b.mat(0x6abf4a, FOLHA).bola(0, -9, -44, 30, 12, 10, 18);
    for (let i = 0; i < 26; i++) { const x = -13 + i + (r() - 0.5), h = 1.6 + r() * 3.4; b.mat([0xffe3a0, 0xfff2cc, 0xf6c96a][r() * 3 | 0], REBOCO, 0.1, 0, 0.18).cx(x, 3 + h / 2 - Math.abs(x) * 0.12, -40 - r() * 4, 1.5 + r(), h, 2, 0.1, 1); }
    b.mat(0xfff2cc, REBOCO, 0.1, 0, 0.2).cx(1, 9, -42, 6, 4.4, 3, 0.15).mat(0xffc51c, PLASTICO, 0.8, 0, 0.35).bola(1, 11.4, -42, 2.2, 1.9, 1.8).cx(1, 13.8, -42, 0.3, 1.4, 0.3);
    nuvem(b, -5, 17, -46, 0.55);
    // tapete, mesa, jarro e lamparina
    b.mat(0x8a2bb0, TECIDO, 0.05).cx(0, 0.06, -1.5, 9, 0.12, 7, 0.02, 1).mat(0xffc51c, TECIDO).cx(0, 0.08, -1.5, 7.6, 0.12, 5.6, 0.02, 1).mat(0x1f8fd0, TECIDO).cx(0, 0.1, -1.5, 6.6, 0.12, 4.6, 0.02, 1);
    b.mat(0x8a4f22, MADEIRA).cx(-8.5, 2.4, -5.5, 4.4, 0.4, 2.6, 0.1).cx(-10.3, 1.2, -5.5, 0.35, 2.4, 2.2).cx(-6.7, 1.2, -5.5, 0.35, 2.4, 2.2);
    b.mat(0xd9702c, PLASTICO, 0.4).bola(-9.4, 3.55, -5.5, 0.85, 1.0, 0.85).em(M.t(-9.4, 4.3, -5.5), q => q.cil(0.32, 0.5, 0.7, 12));
    b.mat(0xc9a14a, PLASTICO, 0.8).bola(-7.4, 2.95, -5.2, 0.7, 0.35, 0.5).mat(0xffb01c, PLASTICO, 0.1, 0.05, 2.6).bola(-6.8, 3.45, -5.2, 0.16, 0.36, 0.16, 8);
    b.mat(0xc9722c, PEDRA).em(M.t(9.5, 0, -5.5), q => q.cil(0.9, 1.4, 2.2, 14)); moita(b, 9.5, -5.5, 0.9, r); b.mat(0x2fae3c, FOLHA).bola(9.5, 3.4, -5.5, 1.5, 1.8, 1.5);
    b.mat(0xf2b91f, TECIDO).cx(8.5, 0.6, -1.5, 3, 1.1, 3, 0.5, 3).mat(0xd8303a, TECIDO).cx(-8.8, 0.6, -0.5, 3, 1.1, 3, 0.5, 3);
  });
}
// ---------- 6. o quarto do rei, de noite ----------
function cenarioLeito() {
  return peca(b => {
    b.mat(0x8a5a34, PISO, 0.4).cx(0, -1, -2, 40, 2, 24, 0.05, 1);
    const z = -9, P = 0x6a3fa8;
    b.mat(P, REBOCO).cx(-13, 12, z, 16, 28, 1, 0.1, 1).cx(13, 12, z, 16, 28, 1, 0.1, 1).cx(0, 3, z, 10, 6, 1, 0.1, 1).cx(0, 23, z, 10, 14, 1, 0.1, 1);
    for (const s of [-1, 1]) b.mat(0xffc51c, PLASTICO, 0.7).cx(s * 5, 11, z + 0.6, 0.6, 10, 0.4).mat(0xc4232c, TECIDO, 0.1, 0.03).cx(s * 6.8, 11, z + 0.9, 2.4, 12, 0.4, 0.2, 3);
    b.mat(0xffc51c, PLASTICO, 0.7).cx(0, 6.1, z + 0.6, 10.6, 0.5, 0.8).cx(0, 16, z + 0.6, 10.6, 0.5, 0.8);
    b.mat(0xfff6c8, PLASTICO, 0.1, 0, 2.4).bola(2.2, 13, -24, 1.9, 1.9, 1.0, 18); for (const [x, y] of [[-3, 14], [-1.5, 9], [4, 9.5], [-4, 11], [0.5, 15], [5, 15]]) b.mat(0xffffff, PLASTICO, 0.1, 0, 3).bola(x * 1.6, y, -26, 0.16);
    b.mat(0xffc51c, PLASTICO, 0.7).cx(0, 1.6, -3.5, 11, 1.4, 6.4, 0.3, 2).cx(-5.6, 4.2, -3.5, 0.9, 6, 6.6, 0.3, 2).cx(5.6, 2.8, -3.5, 0.9, 3.2, 6.6, 0.3, 2);
    b.mat(0xfff2dd, TECIDO).cx(0, 2.7, -3.5, 10.4, 1.1, 6.0, 0.45, 3).cx(-3.9, 3.8, -3.5, 2.6, 1.2, 4.4, 0.55, 3);
    b.mat(0x8a4f22, MADEIRA).cx(9, 1.6, -3, 2.6, 3.2, 2.6, 0.15).mat(0xf4ead2, PLASTICO).em(M.t(9, 3.2, -3), q => q.cil(0.35, 0.35, 1.6, 10)).mat(0xffb01c, PLASTICO, 0.1, 0.05, 3).bola(9, 5.3, -3, 0.26, 0.55, 0.26, 9);
  });
}
// ---------- 7. praça da fonte, no meio da vila do Bento ----------
function cenarioPraca() {
  return peca(b => {
    const r = semente(61); chao(b, 0x3cb83e);
    // calçamento redondo em anéis
    for (const [raio, cor, y] of [[17, 0xf2d8a8, 0.02], [13, 0xe8a862, 0.04], [9, 0xf6e2b6, 0.06]]) b.mat(cor, PEDRA, 0.08).em(M.t(0, y - 0.04, -3), q => q.cil(raio, raio, 0.08, 40));
    // fonte: duas bacias, coluna e água
    const z = -10;
    b.mat(0xfff0d0, PEDRA, 0.2).em(M.t(0, 0, z), q => q.cil(5.2, 5.6, 1.5, 28)).mat(0x2fa8ff, PLASTICO, 0.9, 0, 0.25).em(M.t(0, 1.5, z), q => q.cil(4.6, 4.6, 0.2, 28));
    b.mat(0xfff0d0, PEDRA, 0.2).em(M.t(0, 1.5, z), q => q.cil(0.8, 0.6, 3.6, 14)).em(M.t(0, 5.0, z), q => q.cil(1.6, 2.6, 0.8, 22)).mat(0x2fa8ff, PLASTICO, 0.9, 0, 0.25).em(M.t(0, 5.8, z), q => q.cil(2.3, 2.3, 0.15, 22));
    b.mat(0xfff0d0, PEDRA, 0.2).em(M.t(0, 5.8, z), q => q.cil(0.4, 0.3, 1.6, 10)).mat(0x9fe0ff, PLASTICO, 0.9, 0, 0.5).bola(0, 7.7, z, 0.6);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, cs = Math.cos(a), sn = Math.sin(a); b.mat(0x9fe0ff, PLASTICO, 0.9, 0, 0.5).curva([cs * 0.3, 7.7, z + sn * 0.3], [cs * 2.0, 9.0, z + sn * 2.0], [cs * 2.3, 5.9, z + sn * 2.3], 10, () => [0.12, 0.12], 6).curva([cs * 2.4, 5.8, z + sn * 2.4], [cs * 3.6, 6.0, z + sn * 3.6], [cs * 3.9, 1.6, z + sn * 3.9], 10, () => [0.14, 0.14], 6); }
    // lojas coloridas com toldo listrado
    for (const [x, zz, w, h, p, t, c] of [[-19, -22, 9, 9, 0xff7a4a, 0x2b5cc4, 0x1f8f7a], [-7.5, -27, 8, 8, 0x8fd43a, 0xd8432a, 0xf25a9a], [8, -27, 9, 10, 0x39b7e8, 0x7a3fc0, 0xe23a3a], [19.5, -22, 8, 8.5, 0xffd23a, 0xd8432a, 0x2456b8]]) { casa(b, x, zz, w, h, p, t); for (let i = 0; i < 7; i++) b.mat(i % 2 ? 0xffffff : c, TECIDO, 0.1, 0.03).cx(x - w / 2 + 0.65 + i * (w - 1.3) / 6, 4.6, zz + 3.9, (w - 1.3) / 6, 0.3, 2.2, 0.05, 1); }
    // bandeirinhas
    for (const [y, zz] of [[15, -17], [12.5, -20]]) { b.mat(0xf4ead2, PLASTICO).curva([-24, y + 2, zz], [0, y - 2.6, zz], [24, y + 2, zz], 24, () => [0.06, 0.06], 5); for (let i = 1; i < 24; i++) { const k = i / 24, x = -24 + 48 * k, yy = y + 2 - 9.2 * k * (1 - k); b.mat([0xff5d8f, 0xffd21f, 0x39b7e8, 0x7ce04a, 0xb47cff][i % 5], TECIDO, 0.1, 0.1).em(M.t(x, yy, zz), q => q.chapa([[-0.6, 0], [0.6, 0], [0, -1.3]], 0.08, 0.02)); } }
    // bancos, postes e canteiros
    for (const s of [-1, 1]) { const x = s * 10.5; b.mat(0xb8702e, MADEIRA, 0.15).cx(x, 1.5, -6, 4.6, 0.35, 1.6, 0.1, 1).cx(x, 2.8, -6.8, 4.6, 1.2, 0.3, 0.1, 1).mat(0x2b3550, PLASTICO, 0.5).cx(x - 1.9, 0.75, -6, 0.3, 1.5, 1.4).cx(x + 1.9, 0.75, -6, 0.3, 1.5, 1.4);
      b.em(M.t(s * 14.5, 0, -11), q => q.cil(0.2, 0.16, 8, 10)).mat(0xffe27a, PLASTICO, 0.4, 0, 1.1).bola(s * 14.5, 8.4, -11, 0.75);
      arvore(b, s * 16, -13, 1.05, r, undefined, s > 0 ? 0xff5d8f : 0); moita(b, s * 13.5, -3, 1.1, r); flores(b, s * 7.6, -9, r, 7); flores(b, s * 9, 3, r, 6); }
    nuvem(b, -14, 27, -50, 1.3); nuvem(b, 12, 31, -54, 1.5); nuvem(b, 26, 22, -50, 0.9);
  });
}
// ---------- 8. colina da árvore grande, com a vila lá embaixo ----------
function cenarioColina() {
  return peca(b => {
    const r = semente(67);
    b.mat(0x3fb540, TERRA, 0.08).cx(0, -1, 17, 120, 2, 62, 0.05, 1);
    for (let x = -30; x <= 30; x += 7.5) b.mat(0x3fb540, FOLHA, 0).bola(x, -2.6, -14, 6, 3, 4, 14);
    // o vale e a vila vistos de cima
    b.mat(0x2f9a44, FOLHA, 0).cx(0, -6, -62, 180, 2, 90, 0.05, 1);
    for (let i = 0; i < 30; i++) { const x = -27 + (i % 10) * 6 + (r() - 0.5) * 3, z = -27 - Math.floor(i / 10) * 9 - r() * 3, base = -4.6 + Math.floor(i / 10) * 1.7, h = 3.4 + r() * 3, c = [0xffd23a, 0x39b7e8, 0xff7a4a, 0xf25a9a, 0xfff0d0, 0x8fd43a][r() * 6 | 0]; b.mat(c, REBOCO, 0.1, 0, 0.1).cx(x, base + h / 2, z, 3.4, h, 3, 0.1, 1).mat([0xd8432a, 0x2b5cc4, 0x7a3fc0][r() * 3 | 0], PLASTICO, 0.25).em(M.t(x, base + h, z), q => q.chapa([[-2.1, 0], [2.1, 0], [0, 2.2]], 3.4, 0.1)).mat(0xffe27a, PLASTICO, 0.3, 0, 1.4).cx(x, base + h * 0.6, z + 1.55, 0.9, 0.9, 0.1, 0.02); }
    for (const [x, rx, ry, c] of [[-40, 34, 14, 0x4aa83c], [6, 40, 9, 0x5cbf46], [46, 30, 16, 0x3f9a38]]) b.mat(c, FOLHA, 0).bola(x, -5, -82, rx, ry, 8, 18);
    // a árvore grande, com balanço
    arvore(b, -8, -8, 1.65, r, undefined, 0xff8a14);
    b.mat(0x8a4f22, MADEIRA, 0.1).cx(-4.4, 8.8, -6.5, 6.0, 0.6, 0.6, 0.2, 2).mat(0xf4ead2, TECIDO).cx(-4.2, 5.8, -6.5, 0.12, 6.0, 0.12, 0.02, 1).cx(-2.4, 5.8, -6.5, 0.12, 6.0, 0.12, 0.02, 1).mat(0xd8303a, MADEIRA, 0.2).cx(-3.3, 2.8, -6.5, 2.4, 0.35, 1.1, 0.1, 1);
    // cerquinha na beira, toalha de piquenique e lanternas
    for (let x = 6; x <= 20; x += 1.8) b.mat(0xb8702e, MADEIRA, 0.12).cx(x, 1.2, -9.5, 0.45, 2.4, 0.4, 0.08, 1);
    b.mat(0x9a5a24, MADEIRA).cx(13, 1.9, -9.5, 14.4, 0.35, 0.25, 0.05, 1);
    for (let i = 0; i < 16; i++) b.mat((i + (i >> 2)) % 2 ? 0xe23a3a : 0xfff2dd, TECIDO, 0.05).cx(8 + (i % 4) * 1.3, 0.08, -5.5 + (i >> 2) * 1.0, 1.3, 0.1, 1.0, 0.02, 1);
    b.mat(0xc9781c, MADEIRA, 0.15).cx(9.6, 0.75, -4.6, 1.8, 1.2, 1.3, 0.2, 2).mat(0xff8a14, PLASTICO, 0.4).bola(9.2, 1.55, -4.6, 0.4).bola(10.0, 1.55, -4.4, 0.4);
    for (const x of [8, 18]) b.mat(0x2b3550, PLASTICO, 0.5).em(M.t(x, 0, -9), q => q.cil(0.14, 0.12, 5.4, 8)).mat(0xffc14a, PLASTICO, 0.4, 0, 1.5).bola(x, 5.8, -9, 0.6, 0.75, 0.6);
    for (const [x, z] of [[-7, -2], [7, -8], [-13, 2], [13, 1], [-6, 8], [6.5, 9], [-2, -10]]) flores(b, x, z, r, 7);
    moita(b, 17, -6, 1.2, r); moita(b, -17, -3, 1.3, r);
    nuvem(b, -22, 24, -60, 1.3); nuvem(b, 14, 29, -64, 1.6); nuvem(b, 30, 17, -58, 0.9);
  });
}
function montarLugares() {
  G.lugar.praca = cenarioPraca(); G.lugar.colina = cenarioColina();
  G.lugar.quintal = cenarioQuintal(); G.lugar.cova = cenarioCova(); G.lugar.boca = cenarioBocaDaCova(); G.lugar.palacio = cenarioPalacio();
  G.lugar.patio = cenarioPatio(); G.lugar.quarto = cenarioQuarto(); G.lugar.leito = cenarioLeito();
  // coisas que se mexem
  G.coisa.pedra = peca(b => { b.mat(0xa89078, PEDRA, 0.08).bola(0, 0, 0, 5.9, 5.9, 1.7, 22).mat(0x7a6458, PEDRA).bola(-2, 1.6, 1.5, 1.2, 1.0, 0.45).bola(2.3, -1.4, 1.5, 0.9, 1.1, 0.4).bola(0.6, 3.2, 1.4, 0.7, 0.6, 0.35); });
  G.coisa.laje = peca(b => { const r = semente(5); b.mat(0x9a6a48, PEDRA, 0.06).cx(0, 2.5, 0, 17, 5.2, 4.6, 1.6, 4); for (let i = 0; i < 16; i++) b.mat([0x8a5a44, 0xa87a50, 0x75485a][i % 3], PEDRA).bola(-8 + i * 1.07, 0.8 + r() * 2.6, 2.0 + r() * 0.5, 1.2 + r() * 0.8, 1.0 + r() * 0.6, 0.9, 9); });
  G.coisa.rolo = peca(b => { b.mat(0xfff0c8, PAPELAO, 0.1, 0, 0.15).cx(0, 0, 0, 4.6, 5.2, 0.18, 0.06); for (let i = 0; i < 6; i++) b.mat(0x6a3a22, PLASTICO).cx(-0.2 + (i % 2) * 0.2, 1.6 - i * 0.55, 0.12, 3.4 - (i % 3) * 0.4, 0.16, 0.04, 0.02, 1); for (const y of [2.75, -2.75]) b.mat(0x9a5a24, MADEIRA).em(M.de(M.t(-2.7, y, 0), M.rz(-PI / 2)), q => q.cil(0.36, 0.36, 5.4, 12)).mat(0xffc51c, PLASTICO, 0.8).bola(-2.8, y, 0, 0.42).bola(2.8, y, 0, 0.42); b.mat(0xc4232c, PLASTICO, 0.7).bola(1.3, -1.9, 0.15, 0.65, 0.65, 0.22); });
  G.coisa.pergaminho = peca(b => { b.mat(0xfff0c8, PAPELAO, 0.1, 0, 0.1).cx(0, 0, 0, 2.6, 0.12, 1.7, 0.04); for (const x of [-1.4, 1.4]) b.mat(0x9a5a24, MADEIRA).em(M.de(M.t(x, 0.1, -0.95), M.rx(PI / 2)), q => q.cil(0.24, 0.24, 1.9, 10)); });
  G.coisa.pena = peca(b => b.mat(0xffffff, PLASTICO, 0.3, 0, 0.2).curva([0, 0, 0], [0.5, 1.0, 0], [1.2, 1.9, 0], 8, t => [0.28 * Math.sin(PI * (t * 0.85 + 0.1)), 0.04], 6, [0, 0, 1]));
}

'use strict';
/* Os lugares das histórias de Noé e do barquinho. A ação acontece perto de z = 0 e a câmera olha de +z. */
function quartoBento(parede, detalhe, colcha, noturno) {
  return peca(b => {
    const r = semente(101); b.mat(0xb8702e, MADEIRA, 0.2).cx(0, -1, -2, 44, 2, 24, 0.05, 1);
    const z = -8.5;
    b.mat(parede, REBOCO, 0.05).cx(-14.5, 15, z, 17, 34, 1.2, 0.1, 1).cx(14.5, 15, z, 17, 34, 1.2, 0.1, 1).cx(0, 1.6, z, 12, 3.4, 1.2, 0.1, 1).cx(0, 24.5, z, 12, 15, 1.2, 0.1, 1);
    // janela: moldura, travessas e beiral
    b.mat(0xfff6e4, MADEIRA, 0.2).cx(0, 3.4, z + 0.7, 13.4, 0.55, 1.6, 0.1).cx(0, 17.1, z + 0.6, 13.4, 0.55, 0.8, 0.1).cx(-6.2, 10.2, z + 0.6, 0.55, 14, 0.8, 0.1).cx(6.2, 10.2, z + 0.6, 0.55, 14, 0.8, 0.1).cx(0, 10.2, z + 0.2, 0.28, 13.6, 0.3, 0.06).cx(0, 11, z + 0.2, 12, 0.28, 0.3, 0.06);
    for (const s of [-1, 1]) b.mat(detalhe, TECIDO, 0.1, 0.03).cx(s * 7.8, 10.4, z + 1.1, 2.4, 14.6, 0.4, 0.3, 3).mat(0xffd21f, PLASTICO, 0.7).cx(s * 7.8, 8.4, z + 1.4, 2.6, 0.4, 0.2, 0.06);
    // a vila do Bento do lado de fora
    b.mat(0x4a9a44, FOLHA).bola(0, -10, -40, 30, 13, 10, 18);
    for (let i = 0; i < 7; i++) casa(b, -15 + i * 5, -30 - (i % 2) * 4, 4, 4 + (i % 3), [0xffd23a, 0x39b7e8, 0xff7a4a, 0xf25a9a][i % 4], [0xd8432a, 0x2b5cc4, 0x7a3fc0][i % 3], noturno ? 0xffd27a : 0x7fd4ff);
    // cama encostada à esquerda, mesinha, abajur, estante de brinquedos e tapete
    b.mat(0x8a4f22, MADEIRA, 0.15).cx(-9.5, 1.3, -4.5, 10.4, 1.2, 5.4, 0.3, 2).cx(-14.9, 3.6, -4.5, 0.9, 5.8, 5.6, 0.3, 2);
    b.mat(0xfff6e4, TECIDO).cx(-9.5, 2.4, -4.5, 9.8, 1.1, 5.0, 0.45, 3).mat(colcha, TECIDO, 0.08).cx(-7.6, 2.75, -4.5, 6.0, 0.7, 5.2, 0.3, 3).mat(0xfff6e4, TECIDO).cx(-13.2, 3.2, -4.5, 2.2, 1.0, 3.6, 0.45, 3);
    b.mat(0x8a4f22, MADEIRA).cx(9.6, 1.5, -5.6, 3, 3, 2.6, 0.2).mat(0x2b3550, PLASTICO).em(M.t(9.6, 3, -5.6), q => q.cil(0.18, 0.14, 1.6, 8)).mat(0xffc14a, PLASTICO, 0.2, 0, noturno ? 2.2 : 0.8).em(M.t(9.6, 4.4, -5.6), q => q.cil(1.3, 0.8, 1.5, 18));
    for (const y of [10, 14.5]) { b.mat(0x8a4f22, MADEIRA).cx(12, y, z + 1.2, 5.4, 0.35, 1.6, 0.08); for (let i = 0; i < 4; i++) b.mat([0xd8303a, 0x2b5cc4, 0x3ac83a, 0xffd21f, 0x8a3fc0][(i + (y > 12 ? 2 : 0)) % 5], PLASTICO, 0.4).cx(10.2 + i * 1.2, y + 1.0, z + 1.2, 0.8, 1.6 - (i % 2) * 0.4, 1.0, 0.12); }
    b.mat(detalhe, TECIDO, 0.05).em(M.t(0, 0.04, -0.5), q => q.cil(6.4, 6.4, 0.1, 30)).mat(0xffd21f, TECIDO).em(M.t(0, 0.08, -0.5), q => q.cil(4.6, 4.6, 0.1, 30)).mat(colcha, TECIDO).em(M.t(0, 0.12, -0.5), q => q.cil(3.0, 3.0, 0.1, 30));
  });
}
// estaleiro da arca: terra seca, longe de qualquer mar
function cenarioEstaleiro() {
  return peca(b => {
    const r = semente(103); chao(b, 0xd9a25a);
    for (let i = 0; i < 60; i++) { const x = (r() - 0.5) * 60, z = -28 + r() * 40; b.mat([0xb07a42, 0xc9904e, 0x9a6a3a][i % 3], PEDRA).bola(x, 0.05, z, 0.3 + r() * 0.5, 0.18, 0.3 + r() * 0.4, 7); }
    for (const [x, z] of [[-14, -7], [15, -5]]) for (let i = 0; i < 6; i++) b.mat(i % 2 ? 0x9a5a24 : 0xb0702e, MADEIRA, 0.1).em(M.de(M.t(x - 2.6 + (i % 3) * 0.3, 0.6 + Math.floor(i / 3) * 1.1, z + (i % 3) * 1.2), M.rz(-PI / 2)), q => q.cil(0.6, 0.6, 5, 12));
    for (const x of [-10.5, 11]) { b.mat(0x8a4f22, MADEIRA).cx(x, 2.0, -3, 3.6, 0.35, 0.7, 0.08); for (const s of [-1, 1]) b.cx(x + s * 1.4, 1.0, -3, 0.35, 2.0, 1.4, 0.06); }
    for (const [x, z, c] of [[-24, -18, 0xf2e0c0], [-17, -30, 0xe8a86a], [22, -24, 0xf2e0c0], [28, -12, 0xd98a5a]]) { b.mat(c, REBOCO, 0.08).cx(x, 3, z, 7, 6, 6, 0.3, 2).mat(0x8a4f22, MADEIRA).cx(x, 6.3, z, 8, 0.6, 7, 0.15, 1).cx(x, 1.8, z + 3.05, 1.8, 3.6, 0.2, 0.06); }
    palmeira(b, -20, -10, 1.0, r); palmeira(b, 21, -8, 1.1, r); palmeira(b, 10, -34, 1.2, r);
    for (const [x, rx, ry, c] of [[-34, 26, 12, 0xc98a4a], [10, 34, 8, 0xd99a52], [42, 24, 14, 0xb87c40]]) b.mat(c, PEDRA, 0).bola(x, -2, -66, rx, ry, 8, 18);
  });
}
// dentro da arca
function cenarioPorao() {
  return peca(b => {
    b.mat(0x8a5426, MADEIRA, 0.2).cx(0, -1, -3, 50, 2, 26, 0.05, 1);
    for (let i = 0; i < 12; i++) b.mat(i % 2 ? 0x9a5e2a : 0x855020, MADEIRA, 0.12).cx(0, 1.3 + i * 2.5, -11, 52, 2.4, 0.8, 0.12, 1);
    for (const x of [-17, -8.5, 8.5, 17]) b.mat(0x5e3614, MADEIRA).cx(x, 14, -10, 1.2, 30, 1.2, 0.2, 2);
    b.mat(0x5e3614, MADEIRA).cx(0, 17, -9.6, 50, 1.1, 1.1, 0.2, 1);
    for (const x of [-9, 9]) b.mat(0x2b3550, PLASTICO).cx(x, 15.4, -8.6, 0.15, 2.4, 0.15).mat(0xffb53a, PLASTICO, 0.3, 0, 2.6).bola(x, 13.7, -8.6, 0.85, 1.1, 0.85);
    b.mat(0x0f1a3a, JANELA, 0.5, 0, 0.3).cx(0, 13.5, -10.5, 5, 4, 0.3, 0.6, 3).mat(0xc4853c, MADEIRA).cx(0, 15.7, -10.3, 5.8, 0.5, 0.4).cx(0, 11.3, -10.3, 5.8, 0.5, 0.4);
    for (let i = 0; i < 160; i++) { const x = ((i * 37) % 340) / 10 - 17, z = ((i * 53) % 120) / 10 - 8; b.mat(i % 2 ? 0xffcf4a : 0xe8a92c, PAPELAO).em(M.de(M.t(x, 0.08, z), M.ry(i)), q => q.caixa(1.1, 0.07, 0.1, 0.02, 1)); }
  });
}
// céu aberto sobre as águas, com picos ao longe
function cenarioAguas() {
  return peca(b => { for (const [x, rx, ry] of [[-52, 18, 7], [-20, 10, 4], [34, 16, 9]]) b.mat(0x6a7a8a, PEDRA, 0).bola(x, -8, -78, rx, ry + 6, 8, 16); });
}
// monte do arco-íris
function cenarioMonte() {
  return peca(b => {
    const r = semente(107); b.mat(0x8aa84a, TERRA, 0.08).cx(0, -1, 8, 90, 2, 46, 0.05, 1);
    for (let x = -36; x <= 36; x += 8) b.mat(0x8a7a5a, PEDRA, 0).bola(x, -3, -15, 6.5, 3.4, 5, 12);
    b.mat(0x4a9a44, FOLHA, 0).cx(0, -9, -55, 200, 2, 90, 0.05, 1);
    for (const [x, rx, ry, c] of [[-46, 26, 17, 0x6a8a5a], [-10, 30, 10, 0x5cbf46], [30, 22, 20, 0x7a8a68], [56, 24, 12, 0x3f9a38]]) b.mat(c, PEDRA, 0).bola(x, -8, -74, rx, ry, 10, 18);
    for (let i = 0; i < 24; i++) flores(b, (r() - 0.5) * 34, -11 + r() * 22, r, 4);
    for (const [x, z, e] of [[-13, -5, 1.2], [13.5, -6, 1.3], [-17, 3, 1.0], [17, 2, 0.9]]) moita(b, x, z, e, r);
    arvore(b, -19, -10, 0.9, r); arvore(b, 19, -11, 1.0, r, undefined, 0xff8a14);
    for (let i = 0; i < 16; i++) b.mat([0x9a8a70, 0x7a6a58][i % 2], PEDRA).bola((r() - 0.5) * 36, 0.2, -12 + r() * 4, 0.6 + r(), 0.5, 0.7, 8);
    nuvem(b, -24, 30, -66, 1.5); nuvem(b, 22, 34, -70, 1.7);
  });
}
// lago da Galileia: água até o horizonte, colinas, praia e um píer
function cenarioLago() {
  return peca(b => {
    const r = semente(109);
    for (const [x, rx, ry, c] of [[-44, 28, 12, 0xb8a060], [-8, 30, 8, 0x8ab04a], [30, 24, 14, 0xa89858], [56, 22, 9, 0x6a9a48]]) b.mat(c, FOLHA, 0).bola(x, -2, -72, rx, ry, 9, 18);
    for (let i = 0; i < 9; i++) { const x = -30 + i * 7.5 + r() * 3; b.mat([0xfff0d0, 0xf6d9a0, 0xe8b880][i % 3], REBOCO, 0.1, 0, 0.1).cx(x, 1.8, -58, 3, 3.6, 3, 0.2, 1).mat(0xb0703a, PLASTICO).cx(x, 3.8, -58, 3.4, 0.5, 3.4, 0.1, 1); }
    palmeira(b, -30, -40, 1.1, r); palmeira(b, 31, -44, 1.3, r);
  });
}
function montarLugares() {
  G.coisa.pier = peca(b => {
    // píer na frente
    for (let i = 0; i < 9; i++) b.mat(i % 2 ? 0x9a5e2a : 0xa86a30, MADEIRA, 0.12).cx(0, -0.3, 2.6 + i * 1.5, 15, 0.6, 1.4, 0.1, 1);
    for (const x of [-7.4, 7.4]) for (const z of [3, 9]) b.mat(0x6e4018, MADEIRA).em(M.t(x, -3, z), q => q.cil(0.55, 0.5, 4.2, 10));
  });
  G.lugar.quartoNoe = quartoBento(0xf6c25a, 0x2f8f8f, 0x3a6fd0, 0);
  G.lugar.quartoTempestade = quartoBento(0x5a6fc8, 0xd9486a, 0x2f9e55, 1);
  G.lugar.estaleiro = cenarioEstaleiro(); G.lugar.porao = cenarioPorao(); G.lugar.aguas = cenarioAguas(); G.lugar.monte = cenarioMonte(); G.lugar.lago = cenarioLago();
}

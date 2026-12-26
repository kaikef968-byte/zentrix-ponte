'use strict';
/* Personagens, objetos e lugares da história de Davi, no mesmo traço de blocos. */
Object.assign(TIPOS, {
  davi:    { manto: 0xe8d3a0, faixa: 0x8a4f22, cinto: 0x8a4f22, pele: 0xd99a62, cabelo: 0x8a3f1a, nuca: 1, curto: 1, esc: 0.8 },
  golias:  { manto: 0x6b5a3a, faixa: 0xc9a14a, pele: 0xa8683e, cabelo: 0x17100c, barba: 0x17100c, elmo: 1, bravo: 1, curto: 1, esc: 2.1 },
  saul:    { manto: 0x2d4f9a, faixa: 0xf2b91f, pele: 0xc98a58, cabelo: 0x3a2414, barba: 0x6a5a4a, coroa: 1, capa: 0xc4232c, esc: 1.02 },
  irmao1:  { manto: 0xb03022, faixa: 0xc9a14a, pele: 0xd99a62, cabelo: 0x5a2a14, barba: 0x5a2a14, curto: 1 },
  irmao2:  { manto: 0x2f8f6a, faixa: 0xf4ead2, pele: 0xc58250, cabelo: 0x2b170c, curto: 1, esc: 0.96 },
  soldado: { manto: 0x4a67c0, faixa: 0xc9a14a, pele: 0xc98a58, cabelo: 0x17100c, barba: 0x17100c, elmo: 1, curto: 1 }
});

function tenda(b, x, z, cor, e = 1) {
  b.mat(cor, TECIDO, 0.1).em(M.t(x, 0, z), q => q.cil(3.4 * e, 0.2, 4.6 * e, 8)).mat(0x2a1608, MADEIRA).cx(x, 1.0 * e, z + 3.0 * e, 1.3 * e, 2.0 * e, 0.3, 0.3, 2);
  b.mat(0xffd21f, PLASTICO, 0.7).bola(x, 4.8 * e, z, 0.35 * e);
}
function montarDavi() {
  const C = (n, f) => { G.coisa[n] = peca(f); };
  C('pedrinha', b => b.mat(0xdfe6ee, PEDRA, 0.3, 0, 0.35).bola(0, 0, 0, 0.55, 0.42, 0.5, 14));
  C('funda', b => { const P = []; for (let i = 0; i <= 24; i++) { const a = i / 12 * PI; P.push([Math.cos(a) * 1.8, Math.sin(a) * 1.8, 0]); } b.mat(0x8a5a2c, TECIDO).tubo(P, () => [0.1, 0.1], 6, [0, 0, 1]).mat(0x5a3418, TECIDO).bola(1.8, 0, 0, 0.6, 0.45, 0.45); b.mat(0xdfe6ee, PEDRA, 0.3, 0, 0.3).bola(1.8, 0, 0.3, 0.4); });
  C('bolsa', b => { b.mat(0x9a5a24, TECIDO, 0.1).cx(0, 0, 0, 1.7, 1.7, 0.8, 0.6, 3).mat(0x6e4018, MADEIRA).cx(0, 0.75, 0.05, 1.8, 0.35, 0.9, 0.15, 2).mat(0xffd21f, PLASTICO, 0.7).bola(0, 0.55, 0.5, 0.2); });
  C('cajado', b => b.mat(0x8a4f22, MADEIRA, 0.1).curva([0, 0, 0], [0, 6, 0], [0, 9, 0], 10, () => [0.2, 0.2], 8, [1, 0, 0]).curva([0, 9, 0], [0, 10.8, 0], [1.3, 9.6, 0], 10, () => [0.2, 0.2], 8, [0, 0, 1]));
  C('lanca', b => { b.mat(0x6e4018, MADEIRA).cx(0, 11, 0, 0.55, 22, 0.55, 0.15, 2).mat(0xc9d2da, PLASTICO, 0.85).em(M.t(0, 22, 0), q => q.cil(0.9, 0, 3, 4)); });
  C('espada', b => b.mat(0xc9d2da, PLASTICO, 0.85).cx(0, 3.6, 0, 0.8, 5.6, 0.25, 0.08, 1).em(M.t(0, 6.4, 0), q => q.cil(0.4, 0, 1, 4)).mat(0xc9a14a, PLASTICO, 0.8).cx(0, 0.8, 0, 2.6, 0.45, 0.5, 0.12, 2).cx(0, -0.1, 0, 0.5, 1.4, 0.5, 0.15, 2));
  C('escudo', b => { b.mat(0xc9a14a, PLASTICO, 0.8).em(M.de(M.t(0, 0, 0), M.rx(PI / 2)), q => q.cil(3.0, 3.0, 0.5, 24)).mat(0x9a3f22, PLASTICO, 0.5).bola(0, 0, 0.35, 1.5, 1.5, 0.4); });
  C('paes', b => { b.mat(0xb87c34, MADEIRA, 0.1).cil(1.1, 1.4, 1.3, 16); for (let i = 0; i < 6; i++) b.mat(i % 2 ? 0xe8a54a : 0xd08a32, PAPELAO).bola(Math.cos(i * 1.05) * 0.7, 1.55 + (i % 2) * 0.25, Math.sin(i * 1.05) * 0.6, 0.75, 0.45, 0.55, 10); });
  C('livros', b => { const c = [0xd8303a, 0x2b5cc4, 0x3ac83a, 0xffb01f, 0x8a3fc0, 0x1fa0a8]; for (let i = 0; i < 14; i++) { const x = ((i * 7) % 5 - 2) * 0.28, y = 0.55 + i * 1.1; b.mat(c[i % 6], PLASTICO, 0.4).cx(x, y, 0, 6.2 - (i % 3) * 0.5, 1.05, 4.2, 0.18, 2).mat(0xfff6e4, PAPELAO).cx(x + 0.15, y, 2.06, 5.4 - (i % 3) * 0.5, 0.62, 0.15, 0.04, 1); } });
  C('mochila', b => { b.mat(0xd8303a, TECIDO, 0.15).cx(0, 1.4, 0, 2.4, 2.8, 1.4, 0.7, 3).mat(0x2b3550, TECIDO).cx(0, 0.9, 0.75, 1.7, 1.2, 0.3, 0.14, 2); });
  C('tenda', b => tenda(b, 0, 0, 0xc4232c, 1.6));
  C('riacho', b => { b.mat(0x2a9be8, PLASTICO, 0.85, 0, 0.12).cx(0, 0.02, 0, 80, 0.2, 5.4, 0.05, 1); const r = semente(131); for (let i = 0; i < 70; i++) { const s = i % 2 ? 1 : -1; b.mat([0xb0a898, 0x8a8278, 0xd0c8b8][i % 3], PEDRA, 0.1).bola((r() - 0.5) * 44, 0.15, s * (2.6 + r() * 0.8), 0.45 + r() * 0.5, 0.35, 0.45, 9); } });

  // pátio da escola
  G.lugar.escola = peca(b => {
    const r = semente(137); chao(b, 0xe2b878);
    b.mat(0xf6c25a, REBOCO, 0.05).cx(0, 9, -24, 34, 18, 6, 0.3, 2).mat(0xd8432a, PLASTICO, 0.2).em(M.t(0, 18, -24), q => q.chapa([[-19, 0], [19, 0], [0, 8]], 6.6, 0.2));
    b.mat(0xfff6e4, PLASTICO, 0.3).bola(0, 21, -20.4, 2.1, 2.1, 0.3).mat(PRETO, PLASTICO).cx(0, 21.6, -20, 0.22, 1.4, 0.1).cx(0.45, 21, -20, 1.0, 0.22, 0.1);
    b.mat(0x8a4f22, MADEIRA).cx(0, 4, -20.9, 5.4, 8, 0.4, 0.2, 2);
    for (const x of [-12.5, -7, 7, 12.5]) for (const y of [5, 12.5]) b.mat(0xfff6e4, MADEIRA).cx(x, y, -20.95, 4, 4.4, 0.3, 0.12, 1).mat(0x7fd4ff, JANELA, 0.5, 0, 0.3).cx(x, y, -20.75, 3.2, 3.6, 0.2, 0.06, 1);
    for (const x of [-22, 22]) arvore(b, x, -15, 1.1, r);
    for (const x of [-14, 14]) { moita(b, x, -12, 1.2, r); flores(b, x * 0.8, -11, r, 8); }
    for (let x = -34; x <= 34; x += 2.6) if (Math.abs(x) > 17) b.mat(0xfff6e4, MADEIRA).cx(x, 1.8, -20, 0.6, 3.6, 0.4, 0.1, 1);
    nuvem(b, -22, 32, -60, 1.5); nuvem(b, 20, 36, -64, 1.6);
  });
  // campo das ovelhas
  G.lugar.campo = peca(b => {
    const r = semente(139); chao(b, 0x7cc04a);
    for (const [x, rx, ry, c] of [[-40, 30, 15, 0x56b040], [2, 34, 9, 0x7ac852], [42, 28, 18, 0x3f9a38]]) b.mat(c, FOLHA, 0).bola(x, -4, -66, rx, ry, 10, 18);
    for (let x = -30; x <= 30; x += 3.4) b.mat(0x8a4f22, MADEIRA).cx(x, 1.6, -17, 0.55, 3.2, 0.55, 0.12, 1).cx(x + 1.7, 2.2, -17, 3.4, 0.35, 0.3, 0.08, 1).cx(x + 1.7, 1.2, -17, 3.4, 0.35, 0.3, 0.08, 1);
    for (let i = 0; i < 34; i++) flores(b, (r() - 0.5) * 40, -14 + r() * 22, r, 4);
    arvore(b, -17, -11, 1.2, r); arvore(b, 18, -13, 1.0, r, undefined, 0xff8a14); arvore(b, 27, -26, 1.1, r);
    for (const [x, z, e] of [[-12, -13, 1.1], [11, -15, 1.3]]) moita(b, x, z, e, r);
    nuvem(b, -20, 28, -60, 1.5); nuvem(b, 24, 34, -64, 1.7);
  });
  // vale da batalha: dois morros com acampamentos e o meio livre
  G.lugar.vale = peca(b => {
    const r = semente(149); chao(b, 0xc9a85a);
    for (const [x, rx, ry, c] of [[-36, 24, 17, 0x8a9a44], [36, 24, 17, 0xa8884a], [0, 30, 7, 0xb8a050]]) b.mat(c, PEDRA, 0).bola(x, -3, -52, rx, ry, 12, 18);
    for (const [x, y] of [[-30, 11], [-23, 9], [-37, 9]]) tendaEm(b, x, y, -42, 0xfff0d0);
    for (const [x, y] of [[30, 11], [23, 9], [37, 9]]) tendaEm(b, x, y, -42, 0xc4232c);
    for (let i = 0; i < 70; i++) { const x = (r() - 0.5) * 60, z = -30 + r() * 42; b.mat([0x9a8a68, 0xb09a70, 0x80705a][i % 3], PEDRA).bola(x, 0.05, z, 0.25 + r() * 0.5, 0.2, 0.3 + r() * 0.3, 7); }
    for (const [x, z, e] of [[-19, -14, 1.4], [20, -16, 1.5], [-26, -4, 1.1]]) moita(b, x, z, e, r);
    nuvem(b, -20, 34, -66, 1.5); nuvem(b, 22, 38, -70, 1.7);
  });
}
function tendaEm(b, x, y, z, cor) { b.mat(cor, TECIDO, 0.1).em(M.t(x, y, z), q => q.cil(3.2, 0.2, 4.4, 8)).mat(0x2a1608, MADEIRA).cx(x, y + 0.9, z + 2.8, 1.2, 1.8, 0.3, 0.3, 2); }

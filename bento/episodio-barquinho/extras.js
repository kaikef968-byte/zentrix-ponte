'use strict';
/* Personagens, animais e objetos das histórias de Noé e do barquinho, no mesmo traço de blocos. */
Object.assign(TIPOS, {
  bentoSono: { ...TIPOS.bento, sono: 1 },
  jesusSono: { ...TIPOS.jesus, sono: 1, aureola: 0 },
  noe:     { manto: 0x8a5a2c, faixa: 0xe8c36a, pele: 0xcf9060, cabelo: 0xe9e4d8, barba: 0xe9e4d8, nuca: 1 },
  esposa:  { manto: 0xc0486a, faixa: 0xf4d35e, pele: 0xd99a62, cabelo: 0x3a2414, gorro: 0xf4ead2, nuca: 1, esc: 0.94 },
  filho1:  { manto: 0x2f8f6a, faixa: 0xf4ead2, pele: 0xc98a58, cabelo: 0x2b170c, barba: 0x2b170c, esc: 0.95 },
  filho2:  { manto: 0x4a67c0, faixa: 0xf2b91f, pele: 0xd9a06a, cabelo: 0x55301e, esc: 0.86 },
  vizinho1: { ...TIPOS.inveja1 }, vizinho2: { ...TIPOS.inveja2 }, vizinho3: { ...TIPOS.inveja3 },
  pedro:   { manto: 0x2f6f8f, faixa: 0xe8a93a, pele: 0xc58250, cabelo: 0x4a2a18, barba: 0x4a2a18 },
  tiago:   { manto: 0x3f8a3a, faixa: 0xf4ead2, pele: 0xd99a62, cabelo: 0x2b170c, barba: 0x2b170c, esc: 0.97 },
  joao:    { manto: 0xd9702c, faixa: 0x6a2bb0, pele: 0xd9a06a, cabelo: 0x6a3a1c, nuca: 1, esc: 0.92 }
});

function montarExtras() {
  const C = (n, f) => { G.coisa[n] = peca(f); };
  const tabua = 0x8a4a1c, escura = 0x6e4018, clara = 0xc4853c;
  // ---------- a arca ----------
  const casco = [[-16, 11.4], [-12.6, 9.4], [12.6, 9.4], [16, 11.4], [10.5, 0], [-10.5, 0]];
  C('arca', b => {
    b.mat(tabua, MADEIRA, 0.15).chapa(casco, 9, 0.3);
    for (const y of [1.6, 3.5, 5.4, 7.3]) b.mat(0x4a2608, MADEIRA, 0.1).cx(0, y, 4.55, 2 * (10.5 + y * 0.22), 0.3, 0.12, 0.03, 1);
    b.mat(escura, MADEIRA, 0.1).cx(0, 9.5, 0, 28, 0.7, 9.6, 0.15, 1);
    b.mat(clara, MADEIRA, 0.15).cx(0, 11.7, 0, 14, 3.8, 7, 0.2, 2).mat(0x9a3f22, MADEIRA, 0.2).em(M.t(0, 13.5, 0), q => q.chapa([[-8.4, 0], [8.4, 0], [0, 3.4]], 8, 0.2));
    for (const x of [-6, -2, 2, 6]) b.mat(escura, MADEIRA).cx(x * 0.85, 11.7, 3.55, 2.0, 2.0, 0.2, 0.06, 1).mat(0xffd27a, PLASTICO, 0.3, 0, 0.9).cx(x * 0.85, 11.7, 3.68, 1.4, 1.4, 0.06, 0.02, 1);
    b.mat(0x2a1608, MADEIRA).cx(0, 2.9, 4.5, 5.4, 5.8, 0.15, 0.05, 1);
  });
  // porta/rampa: gira na base; aberta = deitada para a frente
  C('porta', b => { b.mat(clara, MADEIRA, 0.15).cx(0, 2.9, 0, 5.4, 5.8, 0.4, 0.1, 1); for (const y of [1, 2.4, 3.8, 5.0]) b.mat(escura, MADEIRA).cx(0, y, 0.24, 5.2, 0.25, 0.1, 0.03, 1); });
  // arca em construção: quilha e costelas; "meia" já tem as tábuas de baixo
  const costelas = b => { b.mat(escura, MADEIRA, 0.1).cx(0, 0.3, 0, 23, 0.6, 1.2, 0.1, 1); for (let i = -5; i <= 5; i++) { const x = i * 2.3; for (const s of [-1, 1]) b.mat(tabua, MADEIRA, 0.1).curva([x, 0.4, 0], [x, 0.6, s * 5.4], [x, 8.4, s * 4.6], 10, () => [0.28, 0.28], 6, [1, 0, 0]); } for (const s of [-1, 1]) b.mat(escura, MADEIRA).cx(0, 8.4, s * 4.6, 25, 0.4, 0.4, 0.08, 1); };
  C('costelas', costelas);
  C('meia', b => { costelas(b); b.mat(tabua, MADEIRA, 0.15).em(M.t(0, 0, 4.3), q => q.chapa([[-13, 4.6], [13, 4.6], [11, 0], [-11, 0]], 0.5, 0.1)); for (const y of [1.5, 3.0]) b.mat(escura, MADEIRA).cx(0, y, 4.65, 2 * (11 + y * 0.45), 0.2, 0.1, 0.03, 1); });
  C('tabua', b => b.mat(clara, MADEIRA, 0.15).cx(0, 0, 0, 6, 0.45, 1.3, 0.08, 1));
  C('tronco', b => b.mat(0x8a4f22, MADEIRA, 0.1).em(M.de(M.t(-3, 0.7, 0), M.rz(-PI / 2)), q => q.cil(0.7, 0.7, 6, 12)));
  C('martelo', b => b.mat(0x8a4f22, MADEIRA).cx(0, 0.7, 0, 0.3, 1.8, 0.3, 0.08, 1).mat(0x8a94a0, PLASTICO, 0.8).cx(0, 1.7, 0, 1.3, 0.65, 0.65, 0.12, 2));
  C('serra', b => { b.mat(0xc9d2da, PLASTICO, 0.85).cx(0, 0, 0, 3.4, 0.8, 0.12, 0.03, 1); for (let i = 0; i < 10; i++) b.em(M.de(M.t(-1.55 + i * 0.34, -0.55, 0), M.rz(PI)), q => q.cil(0.17, 0, 0.3, 4)); b.mat(0xb03022, MADEIRA).cx(2.1, 0.1, 0, 0.9, 1.0, 0.35, 0.2, 2); });
  C('cesto', b => { b.mat(0xb87c34, MADEIRA, 0.1).cil(1.1, 1.4, 1.5, 16); const c = [0xd8303a, 0xff8a14, 0x7ac83a, 0xffd21f, 0x8a3fc0]; for (let i = 0; i < 11; i++) b.mat(c[i % 5], PLASTICO, 0.5).bola(Math.cos(i * 2.4) * 0.8 * (i % 3 ? 1 : 0.3), 1.75 + (i % 3) * 0.18, Math.sin(i * 2.4) * 0.7, 0.45); });
  // ---------- animais ----------
  C('elefante', b => {
    const c = 0x8f9bb3; b.mat(c, PLASTICO, 0.15).cx(0, 3.6, -1, 4.2, 3.6, 5.4, 1.4, 4).cx(0, 4.9, 2.2, 3.2, 3.0, 2.6, 1.0, 4);
    for (const s of [-1, 1]) { for (const z of [-2.8, 0.8]) b.mat(c, PLASTICO, 0.15).cx(s * 1.3, 1.1, z, 1.35, 2.4, 1.35, 0.45, 3); b.mat(c, PLASTICO, 0.15).bola(s * 2.4, 5.0, 1.9, 1.5, 1.8, 0.35).mat(0xe9a0a8, PLASTICO, 0.15).bola(s * 2.4, 5.0, 2.2, 0.95, 1.2, 0.15).mat(0xfff6e0, PLASTICO, 0.5).curva([s * 0.8, 3.9, 3.4], [s * 1.0, 2.8, 4.4], [s * 1.0, 3.4, 5.0], 8, () => [0.2, 0.2], 7).mat(PRETO, PLASTICO, 0.6).bola(s * 0.8, 5.3, 3.52, 0.18, 0.25, 0.07, 10); }
    b.mat(c, PLASTICO, 0.15).curva([0, 4.6, 3.4], [0, 2.0, 4.8], [0, 2.6, 5.8], 14, k => [0.65 - 0.35 * k, 0.65 - 0.35 * k], 10);
  });
  C('girafa', b => {
    const c = 0xf5b93a, m = 0x9a5a24; b.mat(c, PLASTICO, 0.18).cx(0, 4.6, -1, 2.6, 2.6, 4.4, 0.9, 3);
    for (const s of [-1, 1]) for (const z of [-2.6, 0.6]) b.mat(c, PLASTICO, 0.18).cx(s * 0.8, 1.8, z, 0.7, 3.8, 0.7, 0.2, 2).mat(0x5a3418, MADEIRA).cx(s * 0.8, 0.25, z, 0.8, 0.5, 0.85, 0.12, 2);
    b.mat(c, PLASTICO, 0.18).em(M.de(M.t(0, 5.4, 0.8), M.rx(0.28)), q => { q.cx(0, 3.2, 0, 1.2, 6.6, 1.2, 0.4, 3); for (let i = 0; i < 5; i++) q.mat(m, PLASTICO, 0.18).bola((i % 2 ? 0.4 : -0.35), 1 + i * 1.2, 0.58, 0.38, 0.45, 0.1); });
    b.mat(c, PLASTICO, 0.18).cx(0, 12.0, 3.0, 1.8, 1.7, 2.4, 0.6, 3); for (const s of [-1, 1]) b.mat(m, PLASTICO, 0.2).cx(s * 0.45, 13.2, 2.4, 0.25, 0.9, 0.25, 0.1, 2).bola(s * 0.45, 13.75, 2.4, 0.25).mat(c, PLASTICO, 0.2).bola(s * 1.15, 12.6, 2.4, 0.5, 0.25, 0.2).mat(PRETO, PLASTICO, 0.6).bola(s * 0.45, 12.25, 4.22, 0.16, 0.22, 0.06, 10);
    for (const [x, y, z] of [[-1.3, 5, -2], [-1.3, 4.3, 0], [1.3, 5.1, -0.5], [1.3, 4.2, -2.2], [0, 5.9, -1.8]]) b.mat(m, PLASTICO, 0.18).bola(x, y, z, 0.25, 0.55, 0.65);
  });
  C('ovelha', b => { for (let i = 0; i < 9; i++) b.mat(0xfbf7ee, TECIDO, 0.05).bola(Math.cos(i * 2.4) * 0.8, 1.7 + Math.sin(i * 1.7) * 0.4, -0.5 + Math.sin(i * 2.4) * 1.1, 1.0); b.mat(0x3a2c28, PLASTICO, 0.2).cx(0, 2.2, 1.2, 1.1, 1.1, 1.1, 0.35, 3); for (const s of [-1, 1]) { for (const z of [-1.2, 0.4]) b.mat(0x3a2c28, PLASTICO).cx(s * 0.6, 0.45, z, 0.35, 0.9, 0.35, 0.1, 2); b.mat(0xffffff, PLASTICO, 0.6).bola(s * 0.28, 2.35, 1.76, 0.14, 0.18, 0.05, 8).mat(PRETO, PLASTICO, 0.6).bola(s * 0.28, 2.33, 1.8, 0.08, 0.12, 0.03, 8); } });
  const ave = (corpo, bico) => b => { b.mat(corpo, PLASTICO, 0.3, 0, 0.15).bola(0, 0, 0, 0.75, 0.7, 1.15).bola(0, 0.55, 0.95, 0.55).bola(0, 0.1, -1.2, 0.4, 0.15, 0.7); b.mat(bico, PLASTICO, 0.5).em(M.de(M.t(0, 0.5, 1.4), M.rx(PI / 2)), q => q.cil(0.18, 0, 0.45, 8)); b.mat(PRETO, PLASTICO, 0.6); for (const s of [-1, 1]) b.bola(s * 0.36, 0.72, 1.3, 0.1, 0.13, 0.08, 8); };
  C('broto', b => { b.mat(0x2f8a2c, FOLHA).cx(0, 0.8, 0, 0.18, 1.6, 0.18, 0.05, 1); b.mat(0x3fd04a, FOLHA, 0.2, 0, 0.25); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.5, 1.65, 0), M.rz(s * 0.45)), q => q.bola(0, 0, 0, 0.62, 0.16, 0.34)); });
  C('pomba', ave(0xffffff, 0xf2a62c)); C('passaro1', ave(0x2f9be0, 0xf2a62c)); C('passaro2', ave(0xe8503a, 0xffd21f)); C('passaro3', ave(0xf7c51c, 0xe06a1c));
  C('asa', b => b.mat(0xf4f8ff, PLASTICO, 0.3, 0, 0.2).bola(1.0, 0, 0, 1.2, 0.14, 0.6));
  C('folha', b => { b.mat(0x2fae3c, FOLHA, 0.2, 0, 0.4).bola(0.45, 0, 0, 0.6, 0.12, 0.3).bola(-0.35, 0.15, 0.1, 0.45, 0.1, 0.24); b.mat(0x6a4a22, MADEIRA).cx(0, 0, 0, 1.2, 0.09, 0.09, 0.02, 1); });
  C('peixe', b => { b.mat(0x6ac0f0, PLASTICO, 0.8, 0, 0.1).bola(0, 0, 0, 1.0, 0.55, 0.35).em(M.de(M.t(-1.3, 0, 0), M.rz(-PI / 2)), q => q.cil(0.55, 0, 0.6, 4)); b.mat(PRETO, PLASTICO, 0.6).bola(0.55, 0.12, 0.34, 0.1); });
  // ---------- céu e água ----------
  const gotas = (n, semn) => b => { const r = semente(semn); b.mat(0xcfe8ff, PLASTICO, 0.2, 0, 0.55); for (let i = 0; i < n; i++) b.em(M.de(M.t((r() - 0.5) * 44, r() * 34, (r() - 0.5) * 10), M.rz(0.12)), q => q.caixa(0.07, 1.0, 0.07, 0.02, 1)); };
  C('gotas', gotas(230, 71));
  C('nuvemEscura', b => { b.mat(0x5a6684, NUVEM, 0.05, 0, 0.12).cx(0, -0.6, 0, 9, 1.6, 3, 0.6, 2).bola(-2.6, 0, 0, 2.6, 1.9, 2).bola(0.3, 0.9, 0, 3.4, 2.6, 2.3).bola(3.1, 0, 0, 2.4, 1.7, 1.8); });
  C('arcoiris', b => { [0xff3a3a, 0xff9a1c, 0xffe01c, 0x3ac83a, 0x2aa8ff, 0x3a52e0, 0x9a4ae0].forEach((c, i) => { const R = 24 - i * 1.05, P = []; for (let k = 0; k <= 48; k++) { const a = PI * k / 48; P.push([Math.cos(a) * R, Math.sin(a) * R, 0]); } b.mat(c, PLASTICO, 0.2, 0, 1.0).tubo(P, () => [0.55, 0.3], 7, [0, 0, 1]); }); });
  C('mar', b => { b.mat(0x1c78c8, PLASTICO, 0.75, 0, 0.05).cx(0, -10, -20, 190, 20, 140, 0.05, 1); });
  C('onda', b => { const r = semente(83); for (let x = -36; x <= 36; x += 3.6) { const e = 0.8 + r() * 0.5; b.mat(0x2f8fdc, PLASTICO, 0.8).bola(x + r(), 0, 0, 2.6 * e, 1.15 * e, 1.3, 12); b.mat(0xeaf6ff, PLASTICO, 0.3, 0, 0.3).bola(x + r() - 0.4, 1.0 * e, 0.2, 1.1 * e, 0.28, 0.7, 9); } });
  C('respingo', b => { const r = semente(89); b.mat(0xd8f0ff, PLASTICO, 0.6, 0, 0.45); for (let i = 0; i < 26; i++) { const a = r() * PI; b.bola(Math.cos(a) * (1 + r() * 2.4), Math.sin(a) * (1 + r() * 3), r() - 0.5, 0.16 + r() * 0.3); } });
  // ---------- o barco ----------
  C('barco', b => {
    b.mat(tabua, MADEIRA, 0.15).em(M.t(0, 0, 2.7), q => q.chapa([[-10.2, 3.2], [-8, 2.3], [8, 2.3], [10.2, 3.4], [6.8, -0.8], [-6.8, -0.8]], 0.5, 0.12));
    b.em(M.t(0, 0, -2.7), q => q.chapa([[-10.2, 4.2], [-8, 3.3], [8, 3.3], [10.2, 4.4], [6.8, -0.8], [-6.8, -0.8]], 0.5, 0.12));
    b.mat(escura, MADEIRA, 0.1).cx(0, 0.2, 0, 14.5, 0.5, 5.2, 0.1, 1).cx(0, 2.35, 2.75, 16.4, 0.35, 0.7, 0.1, 1).cx(0, 0.9, 3.0, 15, 0.25, 0.1, 0.03, 1);
    for (const s of [-1, 1]) b.mat(tabua, MADEIRA).cx(s * 8.4, 1.6, 0, 0.6, 2.6, 5.2, 0.15, 2);
    b.mat(0x8a4f22, MADEIRA).em(M.t(2.6, 0.4, -2.2), q => q.cil(0.3, 0.22, 14, 10)).cx(2.6, 13.2, -2.2, 7.4, 0.3, 0.3, 0.08, 1);
    b.mat(0xf6ecd4, TECIDO, 0.1, 0.05).cx(2.6, 10.9, -2.45, 6.6, 4.4, 0.12, 0.05, 3);
  });
  C('rede', b => { b.mat(0xe8d8a8, TECIDO); for (let i = -5; i <= 5; i++) b.cx(i * 0.45, 0, 0, 0.09, 3.4, 0.09, 0.02, 1); for (let j = -3; j <= 3; j++) b.cx(0, j * 0.52, 0, 4.6, 0.09, 0.09, 0.02, 1); });
  C('almofada', b => b.mat(0xd8303a, TECIDO, 0.1).cx(0, 0, 0, 2.6, 1.0, 2.6, 0.45, 3));
  // ---------- quarto, altar ----------
  C('travesseiro', b => b.mat(0xfff6e4, TECIDO, 0.05, 0, 0.08).cx(0, 0, 0, 3.6, 1.3, 2.6, 0.6, 4));
  C('cobertor', b => { b.mat(0x2f9e8f, TECIDO, 0.08).cx(0, 0, 0, 7, 1.7, 3.6, 0.8, 4); b.mat(0xf4ead2, TECIDO).cx(-3.3, 0.25, 0, 0.8, 1.5, 3.7, 0.35, 3); });
  C('altar', b => { const r = semente(97); for (let i = 0; i < 22; i++) b.mat([0x9a8a78, 0x7a6a5c, 0xb0a090][i % 3], PEDRA, 0.06).bola((i % 5 - 2) * 0.9 + r() * 0.3, 0.5 + Math.floor(i / 5) * 0.65, (r() - 0.5) * 1.2, 0.75, 0.55, 0.75, 9); b.mat(0x6e4018, MADEIRA).cx(0, 3.1, 0, 3.4, 0.4, 0.6, 0.1, 1); });
  C('chama', b => { b.mat(0xff9a1c, PLASTICO, 0.1, 0.1, 2.6).bola(0, 0.9, 0, 0.8, 1.3, 0.6, 10).mat(0xffe14a, PLASTICO, 0.1, 0.1, 3.2).bola(0, 0.6, 0.25, 0.42, 0.7, 0.35, 8); });
}

'use strict';
/* Os lugares da cidade do Duck, cada um com cenário próprio. Todo mundo pisa em y = 0 e a cena acontece perto de (0, 0, 0).
   avenida (cidade.js) | prefeitura | praca | pedagio | guiche | escola | sala | casa | quarto | padaria | mercado | loja | beco | viaduto | telhado */

const ALTO = 0;
const chao = (b, c = 0x8b888b, tipo = PISO) => b.mat(c, tipo, 0.14).cx(0, -0.5, -20, 150, 1, 130, 0.02, 1);
// fila de prédios ao fundo, com torres atrás; "pula" deixa o meio livre
function fundo(b, r, z, i0 = 0, pula = 0, n = 6) {
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 12.4; if (Math.abs(x) < pula) continue; const k = i + i0, tipo = k % 3; bloco(b, M.t(x, 0, z), { w: 12.2, andares: 2 + (k * 2) % 4, tipo, cor: tipo === 1 ? [0x6a3f38, 0x5c4844][k % 2] : tipo === 2 ? 0x34353d : CINZA[k % 5], placa: [1, 5, 3, 17, 4, 2, 6][k % 7], cartaz: CART[k % 9], porta: k % 2 ? 1 : -1 }, r); }
  for (let i = 0; i < 11; i++) torre(b, -52 + i * 10.4 + r() * 3, z - 24 - r() * 16, 7 + r() * 2, 34 + r() * 30, CINZA[(i + i0) % 5]);
}
function salaFechada(b, r, parede, tipo, piso = 0x5a4a42, z = -9) { // chão de tábua escura e três paredes
  for (let i = 0; i < 22; i++) b.mat(tom(piso, r, 0.25), MADEIRA, 0.15).cx(-15.75 + i * 1.5, -0.3, 4, 1.46, 0.6, 34, 0.03, 1);
  b.mat(parede, tipo, 0.05).cx(0, 13, z, 34, 28, 1, 0.02, 1).cx(-14.5, 13, 3, 1, 28, 26, 0.02, 1).cx(14.5, 13, 3, 1, 28, 26, 0.02, 1).mat(PRETO, PLASTICO, 0.3).cx(0, 0.6, z + 0.6, 29, 1.2, 0.3, 0.05, 1);
}
function janelaCidade(b, x, y, z, w, h, r) { // janela com grade e a cidade cinza lá fora
  b.mat(0xc09a92, JANELA, 0.3, 0, 0.55).cx(x, y, z, w, h, 0.2, 0.02, 1); for (let i = 0; i < 5; i++) { const q = h * (0.3 + r() * 0.45); b.mat(CINZA[i % 5], FACHADA, 0.1).cx(x - w / 2 + (i + 0.5) * w / 5, y - h / 2 + q / 2, z + 0.12, w / 5 - 0.1, q, 0.1, 0.01, 1); }
  b.mat(PRETO, PLASTICO, 0.5); for (let i = 0; i <= 4; i++) b.cx(x - w / 2 + i * w / 4, y, z + 0.35, 0.18, h + 0.3, 0.2, 0.03, 1); for (const e of [-1, 0, 1]) b.cx(x, y + e * h / 2, z + 0.35, w + 0.4, 0.22, 0.26, 0.04, 1); b.mat(0x6c6a70, CONCRETO, 0.1).cx(x, y - h / 2 - 0.4, z + 0.5, w + 1.2, 0.4, 1, 0.05, 1);
}
const caixote = (b, x, y, z, s, r) => b.em(M.de(M.t(x, y, z), M.ry((r() - 0.5) * 0.3), M.s(s)), q => { q.mat(0x2c2826, MADEIRA, 0.05).caixa(1.86, 1.86, 1.86, 0.04, 1); q.mat(tom(0x6e5a4c, r, 0.25), MADEIRA, 0.1); for (const e of [-1, 1]) for (let i = -1; i <= 1; i++) q.cx(0, i * 0.62, e * 0.95, 2, 0.52, 0.14, 0.04, 1).cx(e * 0.95, i * 0.62, 0, 0.14, 0.52, 2, 0.04, 1).cx(i * 0.62, e * 0.95, 0, 0.52, 0.14, 2, 0.04, 1); q.mat(PRETO, PLASTICO, 0.5).cx(0, 0, 1.06, 2.06, 0.3, 0.1, 0.03, 1); });
function barraca(b, x, z, g, r, cartaz) { // banca de feira com taxa: lona vermelha e preta, caixa de ferro
  b.em(M.de(M.t(x, 0, z), M.ry(g)), q => {
    q.mat(METAL, PLASTICO, 0.5); for (const s of [-1, 1]) for (const f of [-1, 1]) q.cx(s * 3, 4.7, f * 1.3, 0.26, 9.4, 0.26, 0.04, 1); q.mat(0x4a4a52, CONCRETO, 0.1).cx(0, 1.5, 0.8, 6, 3, 2, 0.06, 1).mat(METAL, PLASTICO, 0.7).cx(0, 3.1, 0.9, 6.5, 0.3, 2.6, 0.06, 1);
    for (const f of [-1, 1]) q.mat(f > 0 ? SANGUE : PRETO, TECIDO, 0.1).em(M.de(M.t(0, 9.8, f * 1.4), M.rx(f * 0.4)), e => e.caixa(7, 0.18, 3.3, 0.05, 1)); q.mat(PRETO, TECIDO, 0.1).cx(0, 8.8, 2.9, 7, 0.9, 0.12, 0.04, 1); placa(q, cartaz, 0.62, M.t(0, 1.6, 1.95)); placa(q, 11, 0.36, M.t(0, 7.6, 3.05), 0.6);
    for (let i = 0; i < 12; i++) q.mat([0xb8322a, 0x8a8a90, 0xc8a06a][(i / 2 | 0) % 3], PLASTICO, 0.35).bola(-2.4 + (i % 6) * 0.95, 3.6, 0.5 + (i / 6 | 0) * 0.85, 0.42, 0.42, 0.42, 8);
  });
}
function pao(b, x, y, z, s = 1) { b.em(M.de(M.t(x, y, z), M.s(s)), q => { q.mat(0xc98a44, REBOCO, 0.15).caixa(1.9, 0.95, 1.05, 0.42, 4).mat(0x7a4a20, REBOCO, 0.1); for (let i = -1; i <= 1; i++) q.em(M.de(M.t(i * 0.48, 0.42, 0), M.ry(0.5)), e => e.caixa(0.12, 0.14, 0.8, 0.05)); }); }
const pedestal = (b, x, z, h = 5) => { b.mat(0x5c5a60, CONCRETO, 0.1).cx(x, h / 2, z, 8, h, 7, 0.12, 1).mat(0x77747a, CONCRETO, 0.1).cx(x, h, z, 9, 0.8, 8, 0.12, 1).cx(x, 0.5, z, 9.6, 1, 8.6, 0.12, 1); placa(b, 29, 0.95, M.t(x, h / 2 + 0.2, z + 3.6), 0.35); };
const grade = (b, x0, x1, z, h = 6) => { b.mat(PRETO, PLASTICO, 0.45); const n = Math.round(Math.abs(x1 - x0) / 0.8); for (let i = 0; i <= n; i++) b.cx(mix(x0, x1, i / n), h / 2, z, 0.16, h, 0.16, 0.03, 1).em(M.t(mix(x0, x1, i / n), h, z), q => q.cil(0.17, 0.01, 0.6, 6)); for (const y of [0.8, h - 0.6]) b.cx((x0 + x1) / 2, y, z, Math.abs(x1 - x0), 0.22, 0.24, 0.04, 1); };
const altofalante = (b, x, z, h = 13) => { b.mat(PRETO, PLASTICO, 0.4).cx(x, h / 2, z, 0.34, h, 0.34, 0.05, 1); for (const s of [-1, 1]) b.mat(0x8a888c, PLASTICO, 0.4).em(M.de(M.t(x + s * 0.3, h - 0.4, z), M.rz(-s * PI / 2)), q => q.cil(0.25, 1.05, 1.7, 16)).mat(SANGUE, PLASTICO, 0.4).em(M.de(M.t(x + s * 1.96, h - 0.4, z), M.rz(-s * PI / 2)), q => q.cil(1.1, 1.1, 0.12, 16)); };

const LUGARES = {
  prefeitura: (b, r) => { // ao pé da escadaria
    chao(b, 0x858287); prefeitura(b, M.t(0, 0, -34), r); b.mat(SANGUE, TECIDO, 0.05).cx(0, 0.05, -10, 5, 0.12, 24, 0.02, 1);
    for (const s of [-1, 1]) { corrente(b, s * 4.2, 4, s * 4.2, -18, 5); poste(b, s * 9, -6, s); altofalante(b, s * 12, -12); torre(b, s * 32, -44, 9, 46, CINZA[1]); torre(b, s * 43, -40, 9, 56, CINZA[3]); torre(b, s * 54, -44, 10, 44, CINZA[2]); }
  },
  praca: (b, r) => { // praça da feira com taxa; a Prefeitura aparece no fundo
    b.mat(0x5c5a60, PISO, 0.14).cx(0, -0.7, -20, 150, 1, 130, 0.02, 1); for (let i = -6; i <= 6; i++) for (let j = -7; j <= 4; j++) b.mat((i + j) % 2 ? 0x9a9698 : 0x77747a, CONCRETO, 0.12).cx(i * 4, -0.1, j * 4, 3.92, 0.2, 3.92, 0.04, 1);
    prefeitura(b, M.t(0, 0, -72), r); fundo(b, r, -44, 2, 17, 7); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) bloco(b, M.de(M.t(s * 31, 0, -34 + i * 12.4), M.ry(-s * PI / 2)), { w: 12.2, andares: 3 + i, tipo: i, cor: i === 1 ? 0x5c4844 : i === 2 ? 0x34353d : CINZA[1], placa: [5, 1, 3][i], cartaz: CART[i + 2], porta: 1 }, r);
    pedestal(b, -8.6, -19); [[-15.5, -9, 0.6, 20], [-1.4, -17.5, 0, 28], [7.8, -15, -0.2, 23], [15, -8, -0.6, 24]].forEach(([x, z, g, c]) => barraca(b, x, z, g, r, c)); altofalante(b, 12, -20, 15); for (const s of [-1, 1]) arvoreSeca(b, s * 20, -16, 1.3, r);
  },
  pedagio: (b, r) => { // praça de pedágio de frente, com três cabines
    b.mat(0x4a4b53, ASFALTO, 0.12).cx(0, -0.5, -20, 150, 1, 130, 0.02, 1); fundo(b, r, -52, 1); for (const x of [-7.4, 0, 7.4]) cabine(b, x, -8); b.mat(0xd8d4d0, PLASTICO, 0.1); for (const x of [-3.7, 3.7]) for (let i = 0; i < 7; i++) b.cx(x, 0.03, 8 - i * 6, 0.3, 0.06, 3, 0.02, 1);
    b.mat(PRETO, PLASTICO, 0.4); for (const s of [-1, 1]) b.cx(s * 12, 9.4, -8.4, 1.2, 18.8, 1.4, 0.08, 1); b.cx(0, 18, -8.4, 26, 2, 2, 0.1, 1).mat(BRASA, LISTRA, 0.3, 0, 0.1).cx(0, 16.6, -8, 24, 0.9, 1.4, 0.05, 1); placa(b, 0, 2.1, M.t(0, 21.9, -7.8), 0.45); for (const x of [-3.7, 3.7]) { placa(b, 11, 0.62, M.t(x, 15.0, -7.1), 0.7); }
    for (const s of [-1, 1]) { b.mat(BRASA, LISTRA, 0.3).cx(s * 12, 1.4, 2, 1.2, 2.8, 14, 0.1, 1); altofalante(b, s * 14, -4, 15); }
  },
  guiche: (b, r) => { // repartição por dentro: três guichês e o painel de senha
    salaFechada(b, r, 0x8f8c8f, CONCRETO, 0x4a4648); b.mat(SANGUE, REBOCO, 0.1).cx(0, 9.4, -8.45, 29, 0.8, 0.2, 0.03, 1).mat(0x3a3a42, CONCRETO, 0.15).cx(0, 1.8, -6.2, 28, 3.6, 2.6, 0.08, 1).mat(METAL, PLASTICO, 0.7).cx(0, 3.75, -6, 28.6, 0.34, 3.4, 0.08, 1);
    for (const x of [-8.6, 0, 8.6]) { b.mat(ACESO, JANELA, 0.3, 0, 0.5).cx(x, 6.4, -8.4, 5.8, 4.8, 0.2, 0.03, 1).mat(PRETO, PLASTICO, 0.5); for (let i = 0; i <= 7; i++) if (Math.abs(i - 3.5) > 1) b.cx(x - 2.9 + i * 0.83, 6.4, -5.2, 0.15, 5, 0.15, 0.03, 1); b.cx(x, 8.9, -5.2, 6.4, 0.4, 0.5, 0.06, 1); for (const s of [-1, 1]) b.cx(x + s * 3.1, 6.4, -5.2, 0.4, 5.4, 0.5, 0.06, 1); placa(b, x ? (x < 0 ? 4 : 1) : 5, 0.8, M.t(x, 10.6, -5.1), 0.4); }
    placa(b, 19, 1.7, M.t(0, 16, -8.2), 0.8); placa(b, 12, 1.05, M.t(-9.6, 15.6, -8.2)); placa(b, 26, 1.05, M.t(9.6, 15.6, -8.2)); for (const s of [-1, 1]) corrente(b, s * 3.4, 3, s * 3.4, -2.6, 2);
  },
  escola: (b, r) => { // fachada de presídio, com grade e catraca
    chao(b, 0x7a777c); b.mat(0x7e7b80, CONCRETO, 0.06).cx(0, 11, -16, 40, 22, 7, 0.08, 1).mat(0x55535a, CONCRETO, 0.08).cx(0, 22.4, -15.8, 41.4, 1.2, 8.4, 0.1, 1).mat(0x6a3f38, TIJOLO, 0.05).cx(0, 14, -12.4, 13, 28, 3, 0.08, 1).mat(0x3a3a42, CONCRETO, 0.08).cx(0, 28.4, -12.3, 14.2, 1, 4.2, 0.1, 1);
    for (const x of [-17, -12.6, -8.6, 8.6, 12.6, 17]) for (const y of [6.6, 14.8]) { const l = r() < 0.4; b.mat(l ? ACESO : 0x2c343f, JANELA, 0.7, 0, l ? 0.7 : 0.15).cx(x, y, -12.45, 2.8, 4.4, 0.2, 0.03, 1).mat(PRETO, PLASTICO, 0.5); for (let i = -1; i <= 1; i++) b.cx(x + i * 0.75, y, -12.2, 0.14, 4.5, 0.14, 0.03, 1); b.cx(x, y, -12.2, 2.8, 0.14, 0.16, 0.03, 1).mat(0x9a979a, CONCRETO, 0.08).cx(x, y - 2.5, -12.1, 3.4, 0.4, 0.9, 0.05, 1); }
    placa(b, 15, 1.75, M.t(0, 16.4, -10.7), 0.4); b.mat(PRETO, PLASTICO, 0.4).em(M.de(M.t(0, 23.6, -10.9), M.rx(PI / 2)), q => q.cil(2.2, 2.2, 0.4, 28)).mat(0xe8e2dc, PLASTICO, 0.3, 0, 0.3).em(M.de(M.t(0, 23.6, -10.6), M.rx(PI / 2)), q => q.cil(1.85, 1.85, 0.3, 28)).mat(BRASA, PLASTICO, 0.3).cx(0, 24.2, -10.2, 0.2, 1.4, 0.1, 0.03, 1).cx(0.45, 23.6, -10.2, 1.0, 0.2, 0.1, 0.03, 1);
    b.mat(SANGUE, PLASTICO, 0.3).cx(0, 5.6, -10.8, 7, 11.2, 0.3, 0.05, 1).mat(PRETO, PLASTICO, 0.4).cx(0, 5.6, -10.6, 0.2, 11.2, 0.2, 0.03, 1); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) b.cx(s * 1.75, 2.4 + i * 3.2, -10.6, 2.7, 0.2, 0.14, 0.03, 1);
    for (const s of [-1, 1]) { grade(b, s * 5.6, s * 24, -6.5, 7); bandeira(b, s * 5, 27, -10.6, 2.6, 9); altofalante(b, s * 10.5, -8, 12); bloco(b, M.t(s * 28, 0, -20), { w: 13, andares: 4, tipo: s > 0 ? 1 : 2, cor: s > 0 ? 0x5c4844 : 0x34353d, placa: s > 0 ? 1 : 5, cartaz: 23, porta: s }, r); } catraca(b, -2.7, -6.6, 4.4); catraca(b, 2.7, -6.6, 4.4); for (let i = 0; i < 9; i++) torre(b, -48 + i * 12, -40 - r() * 10, 8, 36 + r() * 24, CINZA[i % 5]);
  },
  sala: (b, r) => {
    salaFechada(b, r, 0x8a888c, CONCRETO, 0x5a4a42); b.mat(0x2c2826, MADEIRA, 0.15).cx(0, 14.6, -8.4, 16, 8.4, 0.4, 0.08, 1).mat(0x26282c, REBOCO, 0.02).cx(0, 14.6, -8.2, 15, 7.4, 0.2, 0.03, 1).cx(0, 10.3, -7.9, 15, 0.3, 0.9, 0.05, 1); placa(b, 12, 1.4, M.t(-2.6, 15.2, -8.05)); b.mat(0xe8e2dc, REBOCO, 0.05); for (let i = 0; i < 4; i++) b.cx(4.8, 17 - i * 1.3, -8.05, 3.6 - (i % 2) * 1.2, 0.16, 0.06, 0.02, 1);
    for (const s of [-1, 1]) janelaCidade(b, s * 11.4, 13.6, -8.4, 4, 6.4, r); placa(b, 28, 0.6, M.t(0, 20.6, -8.2), 0.4); for (const [x, c] of [[-11.6, 0x4a4c55], [11.6, SANGUE]]) { b.mat(c, PLASTICO, 0.4).cx(x, 3.4, -6.8, 3.4, 6.8, 2, 0.08, 1).mat(PRETO, PLASTICO, 0.4).cx(x, 3.4, -5.75, 0.12, 6.4, 0.1, 0.02, 1).cx(x + 0.5, 3.6, -5.7, 0.2, 0.8, 0.2, 0.04, 1); }
  },
  casa: (b, r) => { // cozinha apertada: tijolo, uma lâmpada quente e a parede de contas
    salaFechada(b, r, 0x7a5148, TIJOLO, 0x6a4c38); janelaCidade(b, -6.2, 13.2, -8.4, 5.6, 6, r); b.mat(0x6a4c38, MADEIRA, 0.12).cx(9.2, 2.6, -6.8, 7, 5.2, 3.2, 0.1, 1).mat(0x8a878a, CONCRETO, 0.2).cx(9.2, 5.3, -6.7, 7.4, 0.4, 3.6, 0.06, 1).mat(0x9a9aa4, PLASTICO, 0.8).em(M.t(10.4, 5.5, -6.6), q => q.cil(1.1, 1.2, 1.4, 18)).mat(0xb8b4b0, PLASTICO, 0.35).cx(-11.4, 5, -6.8, 4, 10, 3.2, 0.25, 3).mat(METAL, PLASTICO, 0.7).cx(-9.9, 6.6, -5.1, 0.2, 2.6, 0.2, 0.05, 1).cx(-11.4, 7.6, -5.15, 3.8, 0.1, 0.1, 0.02, 1);
    for (let i = 0; i < 9; i++) placa(b, [24, 23, 24, 11, 24, 28, 23, 24, 11][i], 0.3 + (i % 3) * 0.03, M.de(M.t(1.6 + (i % 3) * 2.1 + r() * 0.3, 15.8 - (i / 3 | 0) * 1.6, -8.3), M.rz((r() - 0.5) * 0.3)), 0.2); b.mat(PRETO, PLASTICO, 0.3).cx(0, 23, -2, 0.08, 8, 0.08, 0.02, 1).em(M.t(0, 18.2, -2), q => q.cil(1.8, 0.5, 1.2, 20)).mat(0xffd090, JANELA, 0.3, 0, 2.2).bola(0, 18.1, -2, 0.7, 0.7, 0.7, 12); b.mat(0x5c2a28, TECIDO, 0.05).cx(0, 0.06, 2, 13, 0.12, 8, 0.05, 1);
  },
  quarto: (b, r) => {
    salaFechada(b, r, 0x64626c, CONCRETO, 0x5a4a42); janelaCidade(b, -5.6, 13.6, -8.4, 6.4, 7, r); b.mat(SANGUE, TECIDO, 0.08); for (const x of [-9.6, -1.6]) b.cx(x, 13.4, -7.8, 1.6, 8.4, 0.4, 0.12, 1); b.mat(PRETO, PLASTICO, 0.5).cx(-5.6, 17.8, -7.8, 10.6, 0.26, 0.26, 0.05, 1);
    b.mat(0x4a3a32, MADEIRA, 0.15).cx(9.6, 2.4, -6.8, 5, 4.8, 3, 0.1, 1).mat(0xffc890, JANELA, 0.3, 0, 1.5).em(M.t(9.6, 6.2, -6.8), q => q.cil(1.4, 0.9, 1.7, 18)).mat(PRETO, PLASTICO, 0.4).cx(9.6, 5.4, -6.8, 0.3, 1.4, 0.3, 0.05, 1); placa(b, 26, 0.85, M.t(5.8, 14.4, -8.3)); b.mat(0x3a3a44, TECIDO, 0.05).cx(0, 0.06, 2, 14, 0.12, 9, 0.05, 1);
  },
  padaria: (b, r) => { // pão atrás da grade, com preço em tudo
    chao(b, 0x858287); b.mat(0x5e3a34, TIJOLO, 0.05).cx(-8.6, 12, -8, 8, 24, 6, 0.05, 1).cx(8.6, 12, -8, 8, 24, 6, 0.05, 1).cx(0, 1.7, -8, 9.4, 3.4, 6, 0.05, 1).cx(0, 19, -8, 9.4, 10, 6, 0.05, 1).mat(0x4a2c22, REBOCO, 0.05, 0, 0.1).cx(0, 9, -10.6, 9.4, 11, 0.4, 0.02, 1).mat(0x4a4850, CONCRETO, 0.08).cx(0, 24.4, -7.6, 26, 1, 7.2, 0.1, 1);
    b.mat(METAL, PLASTICO, 0.6).cx(0, 3.6, -4.5, 10.4, 0.44, 2.8, 0.08, 1).cx(0, 9.8, -10, 9, 0.24, 1.2, 0.05, 1).cx(0, 6.6, -10, 9, 0.24, 1.2, 0.05, 1); for (let i = 0; i < 6; i++) { pao(b, -3.6 + i * 1.45, 10.3, -9.9, 0.62); pao(b, -3.6 + i * 1.45, 7.1, -9.9, 0.62); } b.mat(ACESO, JANELA, 0.3, 0, 1.6).cx(0, 13.6, -9, 6, 0.3, 0.6, 0.05, 1);
    b.mat(PRETO, PLASTICO, 0.5); for (let i = 0; i <= 10; i++) if (Math.abs(i - 5) > 2) b.cx(-4.6 + i * 0.92, 8.6, -4.9, 0.16, 9.6, 0.16, 0.03, 1); b.mat(SANGUE, PLASTICO, 0.35).em(M.de(M.t(0, 14.6, -3.6), M.rx(0.34)), q => q.caixa(12, 0.2, 3.2, 0.05, 1)).mat(PRETO, PLASTICO, 0.4).cx(0, 13.9, -2.1, 12, 0.6, 0.14, 0.04, 1);
    placa(b, 14, 1.75, M.t(0, 19.2, -4.7), 0.4); placa(b, 28, 0.55, M.t(0, 1.7, -4.8), 0.4); placa(b, 23, 0.8, M.t(8.7, 11, -4.8), 0.35); placa(b, 20, 0.8, M.t(-8.7, 11, -4.8), 0.35); b.mat(0x33343c, PLASTICO, 0.4).cx(8.7, 4.2, -4.9, 4, 8.4, 0.3, 0.05, 1).mat(BRASA, JANELA, 0.3, 0, 2.2).bola(8.7, 9.0, -4.6, 0.32, 0.32, 0.32, 8); corrente(b, -8.6, 1, -3, -2.6, 2);
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) bloco(b, M.t(s * (19 + i * 12.4), 0, -5), { w: 12.2, andares: 3 + i * 2, tipo: i ? 2 : 0, cor: i ? 0x34353d : CINZA[s > 0 ? 1 : 3], placa: s > 0 ? 1 + i : 4 + i, cartaz: 24 - i, porta: s }, r); for (let i = 0; i < 9; i++) torre(b, -48 + i * 12, -34 - r() * 10, 8, 38 + r() * 24, CINZA[i % 5]);
  },
  mercado: (b, r) => { // tudo acorrentado
    chao(b, 0x7a777c); b.mat(0x6f6d74, CONCRETO, 0.05).cx(0, 12, -13, 30, 24, 5, 0.08, 1).mat(PRETO, PLASTICO, 0.4).cx(0, 24.4, -12.6, 31.4, 1.2, 6.6, 0.1, 1).cx(0, 7.4, -10.4, 20, 12.4, 0.3, 0.04, 1).mat(ACESO, JANELA, 0.3, 0, 0.45).cx(0, 8, -10.25, 18.8, 10.6, 0.1, 0.03, 1); placa(b, 16, 1.9, M.t(0, 19.2, -10.3), 0.4); b.mat(SANGUE, PLASTICO, 0.35).em(M.de(M.t(0, 14.6, -8.8), M.rx(0.3)), q => q.caixa(22, 0.2, 4, 0.05, 1)).mat(PRETO, PLASTICO, 0.4).cx(0, 14.0, -6.9, 22, 0.6, 0.14, 0.04, 1);
    b.mat(METAL, PLASTICO, 0.6); for (const y of [4.4, 8, 11.4]) b.cx(0, y, -9.6, 18, 0.24, 1.6, 0.04, 1); for (let i = 0; i < 33; i++) b.mat([0x9a2a24, 0xb4b0ae, 0x4a4c55, 0x7a4a34][(i * 5) % 4], PLASTICO, 0.35).cx(-8.2 + (i % 11) * 1.64, 5.3 + (i / 11 | 0) * 3.5, -9.6, 1.0, 1.5 + (i % 3) * 0.3, 0.9, 0.12, 1);
    for (const [x, y, z, s] of [[-8.6, 1.3, -5.4, 1.3], [-5.8, 1.3, -5.8, 1.3], [-7.4, 3.9, -5.6, 1.3], [6.4, 1.3, -5.4, 1.3], [9.2, 1.3, -5.8, 1.3], [7.8, 3.9, -5.7, 1.3]]) { caixote(b, x, y, z, s, r); if (y > 3) placa(b, x < 0 ? 28 : 11, 0.4, M.t(x, y + 2.3, z + 0.4), 0.5); } corrente(b, -11, -2.6, -4, -2.6, 2); corrente(b, 4, -2.6, 11, -2.6, 2);
    for (const s of [-1, 1]) bloco(b, M.t(s * 22, 0, -10.5), { w: 13, andares: 4, tipo: s > 0 ? 1 : 2, cor: s > 0 ? 0x5c4844 : 0x34353d, placa: s > 0 ? 3 : 5, cartaz: 24, porta: s }, r); for (let i = 0; i < 9; i++) torre(b, -48 + i * 12, -36 - r() * 10, 8, 38 + r() * 24, CINZA[i % 5]);
  },
  loja: (b, r) => { // a loja oficial do prefeito; o que ela vende vem de produto(), em objetos.js
    chao(b, 0x6c6a70); b.mat(0x202026, REBOCO, 0.5).cx(0, 12.5, -13, 27, 25, 5, 0.1, 1).mat(BRASA, PLASTICO, 0.5, 0, 0.25).cx(0, 25.2, -12.7, 28.2, 0.8, 6.2, 0.12, 1); for (const x of [-12.8, 12.8]) b.cx(x, 12.5, -10.3, 0.5, 25, 0.5, 0.08, 1); placa(b, 27, 2.0, M.t(0, 20.4, -10.3), 0.5); b.mat(0x5a1412, REBOCO, 0.1).cx(0, 8, -10.4, 21, 14, 0.3, 0.04, 1).mat(0xffd8b0, JANELA, 0.3, 0, 0.35).cx(0, 8, -10.25, 20, 13, 0.1, 0.03, 1);
    b.mat(PRETO, PLASTICO, 0.8).cx(0, 2.6, -8.6, 21, 0.4, 3.2, 0.08, 1).cx(0, 8.6, -9.4, 21, 0.4, 2, 0.08, 1).mat(0x2c2c34, REBOCO, 0.4).cx(0, 1.2, -8.8, 20.6, 2.6, 3, 0.08, 1); for (let i = 0; i < 6; i++) { const x = -8.5 + i * 3.4; produto(b, M.t(x, 4.6, -8.4), i); produto(b, M.t(x, 10.6, -9.3), i + 3); }
    b.mat(SANGUE, TECIDO, 0.1).cx(0, 0.05, 2, 6, 0.12, 20, 0.03, 1); for (const s of [-1, 1]) { corrente(b, s * 3.8, 6, s * 3.8, -4, 2); bandeira(b, s * 11.2, 24, -10, 2.2, 9); bloco(b, M.t(s * 21, 0, -10.5), { w: 13, andares: 5, tipo: s > 0 ? 0 : 1, cor: s > 0 ? CINZA[2] : 0x5c4844, placa: s > 0 ? 17 : 4, cartaz: 23, porta: s }, r); } for (let i = 0; i < 9; i++) torre(b, -48 + i * 12, -36 - r() * 10, 8, 40 + r() * 24, CINZA[i % 5]);
  },
  beco: (b, r) => { // viela estreita, canos, cartazes e a Prefeitura espiando no fim
    b.mat(0x4a4b53, ASFALTO, 0.12).cx(0, -0.5, -20, 40, 1, 120, 0.02, 1); for (const s of [-1, 1]) { b.mat(s > 0 ? 0x6a3f38 : 0x59504e, TIJOLO, 0.05).cx(s * 10.6, 17, -14, 9, 34, 84, 0.05, 1).mat(PRETO, PLASTICO, 0.5); for (const z of [2, -9, -20]) { cano(b, [s * 5.8, 0, z], [s * 5.8, 34, z], 0.26); b.cx(s * 5.6, 12 + z * 0.1, z - 3.4, 1.2, 0.3, 4.6, 0.05, 1); for (let i = 0; i < 6; i++) b.cx(s * 5.1, 13.2 + z * 0.1, z - 5.4 + i * 0.8, 0.1, 2.2, 0.1, 0.02, 1); }
      for (let i = 0; i < 5; i++) { placa(b, [30, 24, 23, 26, 12][(i + (s > 0 ? 0 : 2)) % 5], 0.62, M.de(M.t(s * 6.0, 6.4 + (i % 2) * 2.4, 4 - i * 7.2), M.ry(-s * PI / 2), M.rz((r() - 0.5) * 0.12)), 0.3); b.mat(i % 2 ? ACESO : 0x2c343f, JANELA, 0.5, 0, i % 2 ? 0.9 : 0.1).cx(s * 6.05, 18 + (i % 2) * 4, 1 - i * 7.2, 0.2, 3.4, 2.4, 0.03, 1); } }
    b.mat(METAL, PLASTICO, 0.3).cx(4.4, 1.7, -8, 2.8, 3.4, 5, 0.1, 1).mat(PRETO, PLASTICO, 0.3).cx(4.4, 3.5, -8, 3, 0.3, 5.2, 0.06, 1); caixote(b, -4.4, 1.2, -6, 1.2, r); caixote(b, -4.2, 1.2, -9, 1.2, r); caixote(b, -4.4, 3.5, -7.4, 1.1, r); prefeitura(b, M.t(0, 0, -78), r); b.mat(0x101014, PLASTICO, 0.2); for (const z of [0, -12, -25]) cano(b, [-6, 23, z], [6, 21, z - 2], 0.08); b.mat(ACESO, JANELA, 0.3, 0, 2).cx(-5.6, 13.6, -13, 0.8, 0.5, 1.2, 0.08, 1);
  },
  viaduto: (b, r) => { // embaixo do viaduto, com pilares numerados e faixa de barreira
    b.mat(0x4a4b53, ASFALTO, 0.12).cx(0, -0.5, -20, 150, 1, 130, 0.02, 1); b.mat(0x77747a, CONCRETO, 0.05).cx(0, 23, -12, 110, 3, 18, 0.1, 1).mat(0x5c5a60, CONCRETO, 0.05).cx(0, 25.8, -3.4, 110, 2.8, 0.8, 0.08, 1).mat(BRASA, LISTRA, 0.3, 0, 0.1).cx(0, 21.9, -2.9, 110, 0.9, 0.3, 0.04, 1);
    for (const x of [-26, -11, 11, 26]) b.mat(0x8a878a, CONCRETO, 0.05).cx(x, 11, -12, 4.4, 22, 5, 0.12, 1).cx(x, 20, -12, 8, 3, 7, 0.12, 1).mat(BRASA, LISTRA, 0.3).cx(x, 2, -9.42, 4.4, 3.4, 0.2, 0.03, 1); for (const x of [-11, 11]) placa(b, x < 0 ? 30 : 20, 0.66, M.t(x, 9.4, -9.3), 0.35); placa(b, 0, 1.5, M.t(0, 26.6, -2.7), 0.45); fundo(b, r, -44, 3); for (const s of [-1, 1]) { cabine(b, s * 6, -7); corrente(b, s * 4, 2, s * 11, 2, 2); }
  },
  telhado: (b, r) => { // laje com caixa d'água e a cidade inteira atrás, com a Prefeitura no meio
    b.mat(0x77747a, CONCRETO, 0.1).cx(0, -0.5, -2, 30, 1, 22, 0.05, 1).mat(0x5c5a60, CONCRETO, 0.08).cx(0, 0.9, -12.6, 30, 1.8, 0.9, 0.08, 1); for (const s of [-1, 1]) b.cx(s * 14.6, 0.9, -2, 0.9, 1.8, 22, 0.08, 1); b.mat(0x4a4c55, PLASTICO, 0.3).em(M.t(-8.4, 3.4, -8), q => q.cil(2.9, 2.9, 5, 20)).mat(PRETO, PLASTICO, 0.4); for (const [x, z] of [[-10, -9.6], [-6.8, -9.6], [-10, -6.4], [-6.8, -6.4]]) b.cx(x, 1.7, z, 0.3, 3.4, 0.3, 0.04, 1); altofalante(b, 9.4, -9, 11); b.mat(0xb4b2b0, PLASTICO, 0.3).cx(8.4, 1.5, -5, 3.4, 3, 2.6, 0.1, 1);
    b.em(M.t(0, -26, 0), q => { prefeitura(q, M.t(0, 0, -84), r); q.mat(0x4a4b53, ASFALTO, 0.1).cx(0, -0.5, -60, 180, 1, 120, 0.02, 1); for (let i = 0; i < 26; i++) { const x = -66 + (i % 13) * 11 + r() * 3; if (Math.abs(x) < 25 && i > 12) continue; torre(q, x, (i > 12 ? -92 : -34) - r() * 12, 8, (i > 12 ? 44 : 17) + r() * 12, CINZA[i % 5]); } });
  }
};
const G_MONTADO = {};
// só monta o lugar quando o episódio usa: chame lugar('nome') à vontade
function lugarPronto(n) { if (!G_MONTADO[n]) { if (!LUGARES[n]) throw new Error('A cidade do Duck não tem o lugar "' + n + '"'); const b = new Malha(); LUGARES[n](b, semente(n.length * 97 + 25)); G.lugar[n] = b.gpu(); G_MONTADO[n] = true; } return G.lugar[n]; }
function montarLugares() {}

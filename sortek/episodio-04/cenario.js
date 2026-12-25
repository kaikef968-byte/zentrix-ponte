'use strict';
/* Lugares, figurantes e objetos dos episódios. A rua (mundo.js) e o Sortek (sortek.js) vêm intocados do teste 01. */

const G = {}; // peças prontas na GPU

// ---------- figurantes em blocos ----------
const TIPOS = {
  feirante: { camisa: 0x3f9a4a, calca: 0x5a4632, cabelo: 0x3a2417, chapeu: 'bone', corChapeu: 0xf0ae1c },
  jogador: { camisa: 0xe8e4da, calca: 0x2f63b0, cabelo: 0x1b1a1e, faixa: 0xd8301f },
  goleiro: { camisa: 0xe8772e, calca: 0x24242a, cabelo: 0x6e4526, luva: 0xf6f1e8 },
  ganancia: { camisa: 0x23202b, calca: 0x23202b, cabelo: 0x55515c, chapeu: 'cartola', corChapeu: 0x1b1822, bigode: 1, faixa: 0xc9a227 },
  lili: { camisa: 0xf08ab0, calca: 0xf6f1e8, cabelo: 0x5a3418, coque: 1, esc: 0.62 },
  carteiro: { camisa: 0x2f63b0, calca: 0x27324a, cabelo: 0x6e3a1c, chapeu: 'bone', corChapeu: 0x2f63b0, faixa: 0xc98646 },
  diretora: { camisa: 0x8a2f4a, calca: 0x3a2a35, cabelo: 0x8f8790, coque: 1, pele: 0xc98a5a },
  crianca1: { camisa: 0xf7c414, calca: 0x3f74b8, cabelo: 0x24180f, esc: 0.66, pele: 0x9c6238 },
  crianca2: { camisa: 0x4caf3a, calca: 0x5a4632, cabelo: 0xc98a3c, esc: 0.64 },
  crianca3: { camisa: 0xd8301f, calca: 0x3a3a44, cabelo: 0x3a2417, esc: 0.68, coque: 1 },
  gente1: { camisa: 0x3a9a8a, calca: 0x3a3a44, cabelo: 0x24180f, pele: 0x8a5432 },
  gente2: { camisa: 0xd9772e, calca: 0x2f4a6a, cabelo: 0x6e4526, coque: 1 },
  gente3: { camisa: 0x6f8fc0, calca: 0x5a4632, cabelo: 0x9a949c },
  gente4: { camisa: 0xc05a8a, calca: 0x27324a, cabelo: 0x1b1a1e, coque: 1, pele: 0xc98a5a }
};
function montarPessoa(o) {
  const pele = o.pele || PELE; let b = new Malha();
  b.mat(o.camisa, TECIDO, 0.1).cx(0, 2, 0, 3.4, 4, 1.9, 0.16, 2).mat(o.calca, TECIDO, 0.1).cx(0, 0.15, 0, 3.46, 0.5, 1.96, 0.12, 2);
  if (o.faixa) b.mat(o.faixa, TECIDO, 0.2).cx(0, 2.3, 0.02, 0.55, 3.2, 1.96, 0.05);
  b.mat(pele, PLASTICO, 0.22).cx(0, 4.2, 0, 1.2, 0.7, 1.2, 0.1).cx(0, 5.72, 0, 3, 2.72, 2.7, 0.42, 5);
  b.mat(o.cabelo, CABELO, 0.3).cx(0, 6.85, -0.12, 3.2, 1.05, 2.95, 0.4, 3).cx(0, 5.9, -1.05, 3.2, 2.3, 1.0, 0.4, 3);
  if (o.coque) b.bola(0, 7.7, -0.6, 0.85, 0.75, 0.85, 10);
  b.mat(0x0d0c10, PLASTICO, 0.5); for (const s of [-1, 1]) b.cx(s * 0.6, 5.72, 1.36, 0.36, 0.66, 0.08, 0.03);
  b.mat(0xffffff, PLASTICO, 0.3, 0, 0.4); for (const s of [-1, 1]) b.cx(s * 0.6 - 0.07, 5.88, 1.41, 0.13, 0.16, 0.04, 0.01);
  b.mat(0x0d0c10, PLASTICO, 0.2).curva([-0.45, 5.02, 1.37], [0, 4.82, 1.4], [0.45, 5.02, 1.37], 6, () => [0.06, 0.05], 6);
  if (o.bigode) for (const s of [-1, 1]) b.curva([0, 5.28, 1.42], [s * 0.6, 5.3, 1.5], [s * 1.05, 5.55, 1.4], 6, t => [0.17 * (1 - t) + 0.03, 0.09], 6);
  if (o.chapeu === 'cartola') { b.mat(o.corChapeu, TECIDO, 0.3).em(M.t(0, 7.25, 0), q => q.cil(2.15, 2.15, 0.22, 20)).em(M.t(0, 7.4, 0), q => q.cil(1.4, 1.5, 2.1, 20)); b.mat(0x7a35b8, TECIDO, 0.3).em(M.t(0, 7.5, 0), q => q.cil(1.45, 1.46, 0.45, 20)); }
  if (o.chapeu === 'bone') b.mat(o.corChapeu, TECIDO, 0.2).cx(0, 7.25, 0, 3.25, 0.9, 3.0, 0.35, 3).cx(0, 6.95, 1.8, 2.6, 0.2, 1.4, 0.09);
  const corpo = b.gpu();
  b = new Malha().mat(o.camisa, TECIDO, 0.1).cx(0, -1.35, 0, 1.4, 3.3, 1.5, 0.15, 2).mat(o.luva || pele, PLASTICO, 0.25).cx(0, -3.5, 0, 1.25, 1.2, 1.25, 0.28, 3); const braco = b.gpu();
  b = new Malha().mat(o.calca, TECIDO, 0.1).cx(0, -1.5, 0, 1.66, 3.1, 1.7, 0.12, 2).mat(0x3a2f2a, PLASTICO, 0.3).cx(0, -3.72, 0.32, 1.78, 1.12, 2.5, 0.3, 3);
  return { corpo, braco, perna: b.gpu(), esc: o.esc || 1 };
}
/* p: bE/bD = [para a frente, para o lado] de cada braço; pE/pD = pernas */
function pessoa(tipo, x, z, giro, p = {}) {
  const q = G.gente[tipo], e = q.esc, R = M.de(M.t(x, (p.y || 0), z), M.ry(giro), M.s(e), M.t(0, ALT_QUADRIL, 0)), C = M.de(R, M.rx(p.inclina || 0), M.rz(p.ginga || 0));
  const bE = p.bE || [0, 0.12], bD = p.bD || [0, 0.12];
  return [{ peca: q.corpo, m: C }, { peca: q.braco, m: M.de(C, M.t(-2.42, 3.4, 0), M.rx(-bE[0]), M.rz(-bE[1])) }, { peca: q.braco, m: M.de(C, M.t(2.42, 3.4, 0), M.rx(-bD[0]), M.rz(bD[1])) },
    { peca: q.perna, m: M.de(R, M.t(-0.88, 0, 0), M.rx(p.pE || 0)) }, { peca: q.perna, m: M.de(R, M.t(0.88, 0, 0), M.rx(p.pD || 0)) }];
}

// ---------- lugares e objetos ----------
function banca(b, x, z, c1, cheia, r) {
  b.em(M.t(x, 0, z), q => {
    q.mat(0x9c6433, MADEIRA, 0.1).cx(0, 1.7, 0, 5.4, 3.0, 2.2, 0.08).cx(0, 3.3, 0.1, 5.9, 0.3, 2.7, 0.06);
    for (const s of [-1, 1]) q.cx(s * 2.6, 4.6, -0.8, 0.3, 9.2, 0.3, 0.05);
    for (let i = 0; i < 6; i++) q.mat(i % 2 ? 0xf6f1e8 : c1, TECIDO, 0.1).em(M.de(M.t(-2.5 + i, 9.1, 0.4), M.rx(0.32)), e => e.caixa(1.0, 0.16, 3.6, 0.05));
    for (let i = 0; i < 3; i++) {
      q.mat(0xb8743a, MADEIRA, 0.1).cx(-1.8 + i * 1.8, 3.75, 0.2, 1.55, 0.6, 1.7, 0.06); if (!cheia) { q.mat(0x4a2d18, MADEIRA, 0.02).cx(-1.8 + i * 1.8, 4.03, 0.2, 1.3, 0.08, 1.45, 0.02); continue; }
      for (let k = 0; k < 9; k++) q.mat([0xd8301f, 0xf7a014, 0x4caf3a][i], PLASTICO, 0.4).bola(-2.25 + i * 1.8 + (k % 3) * 0.45, 4.2 + r() * 0.15, -0.3 + (k / 3 | 0) * 0.5, 0.27, 0.27, 0.27, 7);
    }
  });
}
const gramado = b => b.mat(0x4d9a2c, TERRA, 0.02).cx(0, -0.4, -6, 34, 1.0, 38, 0.02);
const LUGARES = {
  rua: () => { },
  feira: (b, r) => { banca(b, -6.2, -9.6, 0xd8301f, true, r); banca(b, 6.2, -9.6, 0x3f74b8, true, r); banca(b, 0, -10.6, 0x7a2fc0, true, r); },
  feiravazia: (b, r) => { banca(b, -6.6, -10.6, 0xd8301f, true, r); banca(b, 6.6, -10.6, 0x3f74b8, true, r); banca(b, 0, -5, 0x7a2fc0, false, r); },
  campinho: b => {
    gramado(b); b.mat(0xf4f4ee, PLASTICO, 0.1); for (const [x, z, w, d] of [[0, -9, 30, 0.35], [0, -2.5, 18, 0.35], [-9, -5.75, 0.35, 6.5], [9, -5.75, 0.35, 6.5]]) b.cx(x, 0.08, z, w, 0.12, d, 0.02);
    for (const s of [-1, 1]) b.em(M.t(s * 6.6, 0, -9), q => q.cil(0.24, 0.24, 9.2, 12)); b.cx(0, 9.2, -9, 13.6, 0.48, 0.48, 0.2);
    b.mat(0xdfe4ea, TECIDO, 0.05); for (let i = 0; i <= 14; i++) b.cx(-6.6 + i * 13.2 / 14, 4.6, -11.2, 0.06, 9.2, 0.06, 0.01); for (let i = 0; i <= 10; i++) b.cx(0, i * 0.92, -11.2, 13.2, 0.06, 0.06, 0.01);
  },
  loja: b => {
    b.mat(0x6a35b0, REBOCO, 0.05).cx(0, 6.5, -12, 15, 13, 5, 0.12).mat(0xf0c04a, MADEIRA, 0.2).cx(0, 13, -11.8, 16, 0.8, 6, 0.1); for (const s of [-1, 1]) b.cx(s * 7.3, 6.5, -9.4, 0.7, 13, 0.5, 0.08);
    b.mat(0x3a1c1c, MADEIRA, 0.2).cx(0, 3.3, -9.4, 3.4, 6.6, 0.3, 0.06).mat(0xf0c04a, PLASTICO, 0.8).bola(1.2, 3.3, -9.1, 0.2); for (const s of [-1, 1]) { b.mat(0xffc873, JANELA, 0.5, 0, 0.7).cx(s * 4.6, 4.2, -9.45, 3.8, 4.2, 0.2, 0.04).mat(0xf0c04a, MADEIRA, 0.2).cx(s * 4.6, 2.0, -9.3, 4.4, 0.3, 0.7, 0.05); }
    for (let i = 0; i < 14; i++) b.mat(i % 2 ? 0xf6f1e8 : 0x3f9a4a, TECIDO, 0.1).em(M.de(M.t(-7 + i * 1.077, 7.3, -8.6), M.rx(0.45)), e => e.caixa(1.08, 0.16, 2.4, 0.04));
    b.em(M.de(M.t(0, 10.3, -9.2), M.s(1.45)), q => q.mat(0xffffff, LETREIRO, 0.1, 0, 0.25).caixa(6, 3, 0.4, 0.06));
  },
  escola: b => {
    b.mat(0xe8b05a, REBOCO, 0.05).cx(0, 7, -13, 20, 14, 5, 0.12).mat(0xb0452e, PLASTICO, 0.1).cx(0, 14.3, -12.8, 21, 0.9, 6, 0.1);
    for (const x of [-7, 7]) for (const y of [4, 9.6]) b.mat(0xbfe2f2, JANELA, 0.6, 0, 0.3).cx(x, y, -10.4, 3.4, 3.2, 0.2, 0.04).mat(0xf6f1e8, PLASTICO, 0.2).cx(x, y, -10.3, 0.2, 3.2, 0.2, 0.03).cx(x, y, -10.3, 3.4, 0.2, 0.2, 0.03);
    b.mat(0x6e4526, MADEIRA, 0.1).cx(0, 3.4, -10.4, 5, 6.8, 0.3, 0.06); b.em(M.de(M.t(0, 10.2, -10.2), M.s(1.35)), q => q.mat(0xffffff, LETREIRO, 0.1, 0, 0.2).caixa(6, 3, 0.4, 0.06));
    b.mat(0x9a949c, PEDRA, 0.1); for (const s of [-1, 1]) b.cx(s * 5.2, 3.6, -7, 1.5, 7.2, 1.5, 0.12).cx(s * 9.5, 1.6, -7, 7.2, 3.2, 0.9, 0.1);
    b.mat(0x2b2c33, PLASTICO, 0.4); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) b.cx(s * (4.3 - i * 0.12), 3.2, -6.6 + i * 0.7, 0.16, 6, 0.16, 0.04);
  },
  parque: b => {
    gramado(b); b.mat(0xb9b2b4, PEDRA, 0.15).em(M.t(-5.4, 0, -9), q => q.cil(3.6, 3.6, 1.2, 24)).em(M.t(-5.4, 0, -9), q => q.cil(0.6, 0.5, 4, 14)).em(M.t(-5.4, 3.8, -9), q => q.cil(1.0, 1.8, 0.5, 18)); b.mat(0x4aa8e0, PLASTICO, 0.9, 0, 0.2).em(M.t(-5.4, 1.1, -9), q => q.cil(3.2, 3.2, 0.2, 24)).em(M.t(-5.4, 4.2, -9), q => q.cil(1.6, 1.6, 0.15, 18));
    b.mat(0xd8301f, PLASTICO, 0.3); for (const x of [2.6, 9.4]) for (const s of [-1, 1]) b.em(M.de(M.t(x, 4.4, -9 + s * 1.2), M.rx(s * 0.27)), e => e.caixa(0.35, 9.2, 0.35, 0.08)); b.cx(6, 8.8, -9, 7.6, 0.35, 0.35, 0.1);
    b.mat(0x55515c, PLASTICO, 0.3); for (const x of [4.0, 5.2, 6.8, 8.0]) b.cx(x, 5.6, -9, 0.08, 6.2, 0.08, 0.02); b.mat(0xf7c414, PLASTICO, 0.3).cx(4.6, 2.5, -9, 1.6, 0.2, 0.9, 0.06).cx(7.4, 2.5, -9, 1.6, 0.2, 0.9, 0.06);
  },
  alagada: b => { b.mat(0x9a949c, PEDRA, 0.15); for (let i = 0; i < 7; i++) b.em(M.t(-9 + i * 3, 0.3, 0), e => e.caixa(2.5, 1.5, 3.0, 0.4, 3)); },
  bueiro: b => {
    b.mat(0xb5694a, REBOCO, 0.05).cx(0, 6, -10, 18, 12, 3, 0.1).mat(0x7d4a34, REBOCO, 0.05); for (let y = 0; y < 12; y++) for (let i = 0; i < 9; i++) if ((i + y) % 3 === 0) b.cx(-8 + i * 2 + (y % 2) * 0.8, 0.6 + y, -8.48, 1.6, 0.7, 0.12, 0.04);
    b.mat(0x9c6433, MADEIRA, 0.1).cx(-5.8, 1.5, -7, 3, 3, 2.6, 0.1).cx(-5.4, 4.2, -7, 2.4, 2.4, 2.2, 0.1).cx(6.6, 1.5, -7, 3, 3, 2.6, 0.1);
    b.mat(0x6f6a74, PEDRA, 0.2); for (const [x, z, w, d] of [[3, -1.5, 5, 0.8], [3, 2.7, 5, 0.8], [0.9, 0.6, 0.8, 5], [5.1, 0.6, 0.8, 5]]) b.cx(x, 0.3, z, w, 0.7, d, 0.12); b.mat(0x101015, PLASTICO, 0.1).cx(3, 0.05, 0.6, 3.6, 0.1, 3.6, 0.02);
  },
  porta: b => {
    b.mat(0x4d7f9a, REBOCO, 0.05).cx(0, 8, -6, 24, 16, 2, 0.1); for (let i = 0; i < 16; i++) b.mat(0x44738c, REBOCO, 0.05).cx(0, 0.6 + i, -4.98, 24, 0.12, 0.1, 0.02);
    b.mat(0x8a4a2a, MADEIRA, 0.2).cx(0, 5, -4.9, 5.4, 10, 0.4, 0.08).mat(0xf6f1e8, PLASTICO, 0.2).cx(-3, 5.2, -4.8, 0.6, 10.6, 0.7, 0.08).cx(3, 5.2, -4.8, 0.6, 10.6, 0.7, 0.08).cx(0, 10.6, -4.8, 7, 0.7, 0.8, 0.08);
    b.mat(0x6e3a20, MADEIRA, 0.15).cx(0, 7.2, -4.66, 3.6, 3.4, 0.12, 0.04).cx(0, 2.8, -4.66, 3.6, 3.4, 0.12, 0.04).mat(0xf0c04a, PLASTICO, 0.9).bola(2.0, 5, -4.4, 0.3);
    b.mat(0xffc04d, JANELA, 0.3, 0, 2.2).cx(5.4, 9, -4.4, 1.1, 1.6, 1.1, 0.2).mat(0x9a949c, PEDRA, 0.1).cx(0, 0.25, -2.6, 9, 0.5, 4.6, 0.1);
  },
  quarto: b => {
    b.mat(0xb8743a, MADEIRA, 0.15); for (let i = 0; i < 16; i++) b.mat(i % 2 ? 0xb8743a : 0xa86832, MADEIRA, 0.15).cx(-11.25 + i * 1.5, -0.3, 0, 1.46, 0.6, 26, 0.03);
    b.mat(0x8f7fc8, REBOCO, 0.04).cx(0, 13, -9.5, 26, 28, 1, 0.02).cx(-12, 13, 0, 1, 28, 24, 0.02).cx(12, 13, 0, 1, 28, 24, 0.02).mat(0xf6f1e8, PLASTICO, 0.2).cx(0, 0.6, -8.9, 24, 1.2, 0.3, 0.05);
    b.mat(0x24407a, JANELA, 0.6, 0, 0.5).cx(-5, 11.5, -8.95, 5, 5.4, 0.2, 0.03).mat(0xf6f1e8, PLASTICO, 0.2).cx(-5, 11.5, -8.8, 0.25, 5.4, 0.25, 0.03).cx(-5, 11.5, -8.8, 5.4, 0.25, 0.25, 0.03).cx(-5, 8.6, -8.7, 6, 0.4, 0.7, 0.05);
    b.mat(0x8a5a33, MADEIRA, 0.2).cx(4.5, 2.2, -5, 8.6, 1.0, 6.4, 0.1).cx(8.9, 4.2, -5, 0.6, 7, 6.6, 0.15); for (const x of [0.6, 8.4]) for (const z of [-7.8, -2.2]) b.cx(x, 0.9, z, 0.7, 1.9, 0.7, 0.08);
    b.mat(0xf6f1e8, TECIDO, 0.1).cx(4.6, 3.1, -5, 8.2, 1.0, 6, 0.3, 3).cx(7.4, 3.9, -5, 1.9, 0.9, 4.4, 0.35, 3).mat(0x7a35b8, TECIDO, 0.1).cx(3.0, 3.4, -5, 5.4, 0.9, 6.3, 0.3, 3);
    b.mat(0x9c6433, MADEIRA, 0.1).cx(-8.6, 2, -6.6, 3, 4, 3, 0.1).mat(0xffc04d, JANELA, 0.3, 0, 2.4).em(M.t(-8.6, 5.2, -6.6), q => q.cil(1.3, 0.8, 1.6, 16)).mat(0x4caf3a, TECIDO, 0.05).em(M.t(-1, 0.03, 1), q => q.cil(5.5, 5.5, 0.08, 30));
  }
};
const SEM_RUA = { quarto: 1 };

function montarCenario() {
  G.gente = {}; for (const k in TIPOS) G.gente[k] = montarPessoa(TIPOS[k]);
  G.lugar = {}; for (const k in LUGARES) { const b = new Malha(); LUGARES[k](b, semente(k.length * 97 + 5)); if (b.n) G.lugar[k] = b.gpu(); }
  const faz = (n, f) => { const b = new Malha(); f(b); G[n] = b.gpu(); };
  faz('agua', b => b.mat(0x2f86c8, PLASTICO, 0.95).cx(0, 0, -8, 40, 0.3, 44, 0.02));
  faz('bola', b => { b.mat(0xf6f1ea, PLASTICO, 0.5).bola(0, 0, 0, 1, 1, 1, 18).mat(0x24242a, PLASTICO, 0.4); for (const d of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]) b.bola(...V.mul(d, 0.8), 0.32, 0.32, 0.32, 8); });
  faz('saco', b => { b.mat(0xa87a42, TECIDO, 0.1).bola(0, 0, 0, 1.25, 1.35, 1.1, 14).cx(0, 1.5, 0, 0.9, 0.7, 0.8, 0.25, 3).mat(0x6e4526, TECIDO, 0.1).cx(0, 1.25, 0, 1.05, 0.22, 0.95, 0.1).mat(0xf7c414, PLASTICO, 0.9, 0, 0.2).em(M.de(M.t(0, 0, 1.05), M.rx(PI / 2)), q => q.cil(0.55, 0.55, 0.14, 18)); });
  faz('moeda', b => b.mat(0xf7c414, PLASTICO, 0.95, 0, 0.25).em(M.de(M.t(0, 0, -0.1), M.rx(PI / 2)), q => q.cil(0.6, 0.6, 0.2, 20)).mat(0xd99a10, PLASTICO, 0.8).cx(0, 0, 0.0, 0.3, 0.6, 0.3, 0.05));
  faz('cartaz', b => { b.mat(0x6e4526, MADEIRA, 0.1); for (const s of [-1, 1]) b.cx(s * 4.0, 6.5, -0.4, 0.5, 15, 0.5, 0.08); b.cx(0, 14.5, -0.15, 9.9, 5.3, 0.4, 0.1); b.em(M.de(M.t(0, 14.5, 0.1), M.s(1.55)), q => q.mat(0xffffff, CARTAZ, 0.05, 0, 0.3).caixa(6, 3, 0.4, 0.05)); });
  faz('brilho', b => b.mat(0, FOLHA, 0.4, 0, 1.3).trevo(4, 1.0, 0.18, 22, 0x2fbe3c, 0x9cff6a, false));
  faz('envelope', b => { b.mat(0xf6ead0, PAPELAO, 0.05).cx(0, 0, 0, 3.4, 2.2, 0.25, 0.05).mat(0xe0cfa4, PAPELAO, 0.05).chapa([[-1.65, 1.05], [1.65, 1.05], [0, -0.25]], 0.36, 0.02).mat(0xc0392b, PLASTICO, 0.5).bola(0, -0.1, 0.2, 0.32, 0.32, 0.12, 12); });
  faz('pomba', b => { b.mat(0xb8bcc8, TECIDO, 0.1).bola(0, 0, 0, 0.5, 0.45, 0.9, 10).bola(0, 0.45, 0.75, 0.33, 0.33, 0.33, 8).mat(0xf0a01c, PLASTICO, 0.2).cx(0, 0.42, 1.15, 0.12, 0.1, 0.3, 0.03); });
  faz('asa', b => b.mat(0xdfe2ea, TECIDO, 0.1).cx(0.75, 0, 0, 1.5, 0.1, 0.8, 0.04));
  faz('carrinho', b => { b.mat(0xf6f1e8, PLASTICO, 0.4).cx(0, 3, 0, 5.4, 3.6, 3, 0.25, 3).mat(0xf08ab0, PLASTICO, 0.4).cx(0, 3, 0.05, 5.5, 0.9, 3.05, 0.1).cx(0, 5, 0, 5.8, 0.4, 3.4, 0.1).mat(0x24242a, PLASTICO, 0.3); for (const s of [-1, 1]) b.em(M.de(M.t(s * 1.8, 1, 1.4), M.rx(PI / 2)), q => q.cil(1, 1, 0.3, 18)); b.mat(0x9a949c, PLASTICO, 0.4).cx(0, 7.5, -0.8, 0.2, 5, 0.2, 0.04); for (let i = 0; i < 6; i++) b.mat(i % 2 ? 0xf6f1e8 : 0x3fa8c8, TECIDO, 0.1).cx(-2.5 + i, 10, -0.4, 1, 0.2, 4, 0.05); b.mat(0xd8301f, PLASTICO, 0.4).cx(0, 6.1, 0.6, 0.9, 1.6, 0.4, 0.2, 3); });
  faz('cachorro', b => { b.mat(0xc98646, TECIDO, 0.1).cx(0, 1.3, 0, 1.3, 1.2, 2.2, 0.3, 3).cx(0, 2.4, 1.1, 1.5, 1.4, 1.4, 0.35, 3); for (const s of [-1, 1]) b.cx(s * 0.4, 0.4, 0.7, 0.4, 0.8, 0.4, 0.1).cx(s * 0.4, 0.4, -0.7, 0.4, 0.8, 0.4, 0.1); b.mat(0x7a4a22, TECIDO, 0.1); for (const s of [-1, 1]) b.cx(s * 0.85, 2.5, 1.0, 0.25, 1.1, 0.7, 0.1); b.cx(0, 2.0, -1.2, 0.3, 0.3, 0.8, 0.1).mat(0xf6e6cc, TECIDO, 0.1).cx(0, 2.1, 1.85, 0.8, 0.6, 0.5, 0.18, 3).mat(0x0d0c10, PLASTICO, 0.6).bola(0, 2.35, 2.1, 0.17).bola(-0.38, 2.7, 1.8, 0.14).bola(0.38, 2.7, 1.8, 0.14); });
  for (const [n, par] of [['tenis', 0xd8301f], ['tenisverde', 0x27902f]]) faz(n, b => { for (const s of [-1, 1]) b.em(M.t(s * 1.2, 0, 0), q => q.mat(0xf4f1ea, PLASTICO, 0.35).cx(0, 0.2, 0, 1.9, 0.4, 3, 0.15, 3).mat(s < 0 ? par : 0x27902f, TECIDO, 0.2).cx(0, 0.85, -0.3, 1.7, 1.0, 2.2, 0.3, 4).cx(0, 0.65, 0.8, 1.7, 0.65, 1.2, 0.3, 4)); });
  faz('carta', b => b.mat(0xfaf6ea, PAPELAO, 0.05).cx(0, 0, 0, 1.3, 0.85, 0.08, 0.02));
}

// placas: metade de cima = letreiro do lugar, metade de baixo = cartaz da cena
const telaPlaca = document.createElement('canvas'); telaPlaca.width = telaPlaca.height = 1024;
function pintarPlacas(letreiro, cartaz) {
  const g = telaPlaca.getContext('2d');
  const uma = (txt, y0, fundo, tinta) => {
    g.fillStyle = fundo; g.fillRect(0, y0, 1024, 512); g.strokeStyle = tinta; g.lineWidth = 16; g.strokeRect(24, y0 + 24, 976, 464); if (!txt) return;
    g.fillStyle = tinta; g.textAlign = 'center'; g.textBaseline = 'middle'; let tam = 200, linhas;
    do { tam -= 8; g.font = `900 ${tam}px "Arial Black", Arial, sans-serif`; linhas = ['']; for (const p of txt.toUpperCase().split(' ')) { const u = linhas.length - 1, n = (linhas[u] + ' ' + p).trim(); if (linhas[u] && g.measureText(n).width > 900) linhas.push(p); else linhas[u] = n; } } while (tam > 40 && (linhas.length * tam * 1.12 > 420 || linhas.some(l => g.measureText(l).width > 900)));
    linhas.forEach((l, i) => g.fillText(l, 512, y0 + 256 + (i - (linhas.length - 1) / 2) * tam * 1.12));
  };
  uma(letreiro, 0, '#3b1d66', '#ffd84a'); uma(cartaz, 512, '#fff6dc', '#b3261e'); subirPlaca(telaPlaca);
}

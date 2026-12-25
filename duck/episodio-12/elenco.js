'use strict';
/* O elenco do Duck em blocos, cada um com sua roupa, e os jeitos de atuar.
   Braços: [para a frente, para o lado, para dentro]. Pernas: negativo = para a frente. */

window.MALHA = Malha;
const G = { gente: {}, boca: {}, lugar: {} };
const TIPOS = {
  bia: { camisa: 0xf7c02c, calca: 0xf7c02c, saia: 1, pele: PELE, cachos: 1, laco: 0xf0609a, meia: 0xffffff, esc: 0.68 },
  mae: { camisa: 0x2a9d9a, calca: 0x2a9d9a, saia: 1, pele: PELE, cachos: 1, coque: 1, avental: 0xf6efe0, esc: 0.98 },
  rafa: { camisa: 0x2f9a48, calca: 0x2f4a7a, cabelo: 0xd9a23c, pele: 0xf0b98a, bone: 0x2456b8, listra: 0xffffff, esc: 0.9 },
  diretora: { camisa: 0x6a2f8f, calca: 0x3a2550, saia: 1, cabelo: 0x9a96a4, pele: 0xe2a878, coque: 1, oculos: 1, perolas: 1, esc: 0.98 },
  prefeito: { camisa: 0x1d2a5a, calca: 0x1d2a5a, cabelo: 0x4a4650, pele: 0xf0b48c, cartola: 1, bigode: 1, faixa: 0xf0b01c, barriga: 1, gravata: 0xc4201a, esc: 1.04 },
  fiscal: { camisa: 0xf07818, calca: 0x2a3444, cabelo: 0x2a1c14, pele: 0xc98a5a, bone: 0xf07818, colete: 1, bigode: 1, esc: 1 },
  padeiro: { camisa: 0xf6f3ea, calca: 0x6a7488, cabelo: 0xd8d4cc, pele: 0xf0b48c, avental: 0xe6d6b4, bigode: 1, chef: 1, esc: 0.98 },
  padeira: { camisa: 0xf08aa8, calca: 0xf08aa8, saia: 1, cabelo: 0xd8d4cc, pele: 0xf0b48c, coque: 1, oculos: 1, avental: 0xffffff, esc: 0.94 },
  menino: { camisa: 0x36a0d8, calca: 0x5a4632, cabelo: 0x2a1c14, pele: 0xd99a68, listra: 0xffffff, esc: 0.74 },
  // povo da cidade do Duck: roupa cinza, preta e vinho, para o Duck sobressair
  c1: { camisa: 0x7d2a2a, calca: 0x33343c, cabelo: 0x3a2417, pele: 0xf0b98a, esc: 0.8 },
  c2: { camisa: 0xb9b4b2, calca: 0x5a5a64, saia: 1, cabelo: 0x1b1a1e, pele: 0xc98a5a, coque: 1, esc: 0.78 },
  c3: { camisa: 0x54606e, calca: 0x2a2a30, cabelo: 0xb8642c, pele: 0xf2c29a, esc: 0.8 },
  c4: { camisa: 0xcfcac6, calca: 0x3a3a44, cabelo: 0x24180f, pele: 0x7a4a2c, oculos: 1, listra: 0x8a2a2a, esc: 0.78 },
  g1: { camisa: 0x6c7480, calca: 0x2f3036, cabelo: 0x24180f, pele: 0xe0a070, esc: 0.98 },
  g2: { camisa: 0x8a3434, calca: 0x3a3438, cabelo: 0x6e3a1c, pele: 0xc98a5a, coque: 1, saia: 1, esc: 0.95 },
  g3: { camisa: 0xa8a29c, calca: 0x42444e, cabelo: 0x1b1a1e, pele: 0x8a5432, bigode: 1, esc: 1 },
  g4: { camisa: 0x4a4e58, calca: 0x6a2428, cabelo: 0xd8a03c, pele: 0xf2c29a, saia: 1, esc: 0.95 },
  // estatua do prefeito, em pedra (fica na praca e na prefeitura)
  estatua: { camisa: 0x86868e, calca: 0x7a7a82, cabelo: 0x6a6a72, pele: 0x92929a, cartola: 1, bigode: 1, faixa: 0x9a2020, barriga: 1, esc: 1.9 }
};
// cabelo cacheado da família, o mesmo desenho de cacho do Duck
function cachos(b, r, cy, n = 330) {
  b.mat(0x2a130a, CABELO, 0.1).cx(0, cy + 0.98, -0.12, 3.15, 1.2, 2.9, 0.5, 4).cx(0, cy + 0.2, -0.9, 3.2, 2.5, 1.3, 0.45, 4);
  const tons = [0x34190d, 0x3e1f11, 0x2b140a, 0x482614], C = [0, cy + 0.55, -0.15], R = [1.76, 1.42, 1.6];
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y), d = [Math.cos(a) * q, y, Math.sin(a) * q], k = Math.pow(d.reduce((t, x) => t + Math.pow(Math.abs(x), 3), 0), -1 / 3), p = d.map((x, e) => C[e] + x * k * R[e]);
    if (p[1] < cy + (p[2] > 0.85 ? 0.95 : p[2] > 0.3 ? -0.3 : -1.2)) continue;
    const N = V.norm(d.map((x, e) => Math.sign(x) * x * x / R[e])), u = V.norm(V.cross(N, [0.3, 1, 0.2])), v = V.cross(N, u), g = r() * 2 * PI, t = 0.25 + r() * 0.08, L = 0.32, pts = [];
    for (let s = 0; s <= 6; s++) { const h = g + s / 6 * 4, ra = L * (1 - 0.45 * s / 6); pts.push([0, 1, 2].map(e => p[e] + (u[e] * Math.cos(h) + v[e] * Math.sin(h)) * ra + N[e] * (0.02 + 0.14 * s / 6))); }
    b.mat(tons[r() * 4 | 0], CABELO, 0.22).tubo(pts, k => { const z = t * Math.sqrt(Math.max(0.001, Math.min(1, k * 7, (1 - k) * 4))) * (1 - 0.25 * k); return [z, z]; }, 6, N);
  }
}
const ALT_P = 4.1; // altura do quadril do elenco
function montarPessoa(o, r, Malha = window.MALHA) {
  let b = new Malha(); const F = o.barriga ? 1.35 : 0.95, preto = 0x0d0c10;
  b.mat(o.camisa, TECIDO, 0.12).em(M.t(0, 2, 0), q => q.caixa(3.4, 3.9, 1.9, 0.18, 3, o.barriga ? p => [p[0] * (1 + 0.14 * Math.max(0, 0.3 - p[1] / 4)), p[1], p[2] * (1 + 0.42 * Math.max(0, 1 - Math.pow((p[1] + 0.7) / 1.7, 2)))] : null));
  if (o.saia) b.mat(o.calca, TECIDO, 0.1).em(M.t(0, -0.35, 0), q => q.caixa(3.5, 1.7, 2.0, 0.16, 3, p => { const k = 1.12 - 0.16 * (p[1] / 1.7 + 0.5); return [p[0] * k, p[1], p[2] * k * 1.06]; })); else b.mat(o.calca, TECIDO, 0.1).cx(0, 0.12, 0, 3.44, 0.46, 1.96, 0.12, 2);
  if (o.listra) b.mat(o.listra, TECIDO, 0.1).cx(0, 2.6, 0, 3.46, 0.5, 1.96, 0.08, 2).cx(0, 1.4, 0, 3.46, 0.5, 1.96, 0.08, 2);
  if (o.colete) b.mat(0xf6f26a, PLASTICO, 0.5, 0, 0.3).cx(0, 1.5, 0, 3.47, 0.36, 1.97, 0.06, 2).cx(-1.05, 2.4, 0, 0.36, 3.2, 1.97, 0.06, 2).cx(1.05, 2.4, 0, 0.36, 3.2, 1.97, 0.06, 2).mat(0xf4f4f0, PLASTICO, 0.8).bola(0, 2.7, 1.05, 0.22);
  if (o.avental) b.mat(o.avental, TECIDO, 0.1).cx(0, 1.0, 1.02, 2.7, 3.6, 0.16, 0.06).cx(0, 2.5, 0, 3.5, 0.26, 2.04, 0.06);
  if (o.gravata) { b.mat(0xffffff, TECIDO, 0.1).em(M.t(0, 0, F - 0.32), q => q.chapa([[-0.6, 3.9], [0.6, 3.9], [0, 2.3]], 0.12, 0.02)).mat(o.gravata, PLASTICO, 0.4).bola(-0.3, 3.62, F - 0.2, 0.3, 0.22, 0.14).bola(0.3, 3.62, F - 0.2, 0.3, 0.22, 0.14).bola(0, 3.62, F - 0.14, 0.15); }
  if (o.faixa) { b.mat(o.faixa, PLASTICO, 0.6).em(M.de(M.t(0, 2.0, o.barriga ? 0.22 : 0), M.rz(0.68)), q => q.caixa(0.62, 4.5, o.barriga ? 2.42 : 2.06, 0.1, 2)).mat(0xd01c14, PLASTICO, 0.7).bola(-1.1, 0.75, 1.36, 0.36, 0.36, 0.12, 12); }
  if (o.perolas) b.mat(0xfaf6ea, PLASTICO, 0.9), [...Array(7)].forEach((_, i) => b.bola(-0.66 + i * 0.22, 3.7 - 0.28 * Math.sin((i + 0.5) / 7 * PI), 1.0, 0.13, 0.13, 0.13, 8));
  b.mat(o.pele, PLASTICO, 0.22).cx(0, 4.15, 0, 1.3, 0.7, 1.2, 0.12);
  const corpo = b.gpu();
  // cabeça: origem no pescoço
  b = new Malha(); const cy = 1.5; b.mat(o.pele, PLASTICO, 0.22).cx(0, cy, 0, 2.95, 2.66, 2.66, 0.42, 5);
  if (o.cachos) cachos(b, r, cy); else { b.mat(o.cabelo, CABELO, 0.3).cx(0, cy + 1.1, -0.12, 3.2, 1.0, 2.94, 0.4, 3).cx(0, cy + 0.15, -1.05, 3.2, 2.4, 1.0, 0.4, 3); for (let i = 0; i < 4; i++) b.cx(-1.1 + i * 0.73, cy + 0.9 - (i % 2) * 0.14, 1.3, 0.7, 0.62, 0.3, 0.14, 2); }
  if (o.coque) { b.mat(o.cachos ? 0x3e1f11 : o.cabelo, CABELO, 0.25).bola(0, cy + 2.1, -0.7, 0.95, 0.85, 0.95, 12); if (o.cachos) b.mat(0xf0609a, TECIDO, 0.2).em(M.t(0, cy + 1.55, -0.6), q => q.cil(0.85, 0.75, 0.25, 16)); }
  if (o.laco) { b.mat(o.laco, TECIDO, 0.3); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.55, cy + 2.0, 0.5), M.rz(s * 0.25)), q => q.caixa(0.95, 0.8, 0.35, 0.15, 3)); b.bola(0, cy + 2.0, 0.55, 0.3); }
  b.mat(preto, PLASTICO, 0.5); for (const s of [-1, 1]) b.bola(s * 0.6, cy + 0.02, 1.32, 0.23, 0.37, 0.07, 14); b.mat(0xffffff, PLASTICO, 0.3, 0, 0.4); for (const s of [-1, 1]) b.bola(s * 0.6 - 0.07, cy + 0.18, 1.38, 0.08, 0.09, 0.03, 8);
  b.mat(o.cachos ? 0x2a130a : o.cabelo, CABELO, 0.2); if (!o.oculos) for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.62, cy + 0.54, 1.36), M.rz(-s * 0.12)), q => q.caixa(0.62, 0.11, 0.08, 0.04));
  if (o.oculos) { b.mat(0x3a1c1c, PLASTICO, 0.6); for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 16; i++) P.push([s * 0.62 + 0.46 * Math.cos(i / 8 * PI), cy + 0.02 + 0.5 * Math.sin(i / 8 * PI), 1.42]); b.tubo(P, () => [0.06, 0.06], 6); } b.cx(0, cy + 0.08, 1.44, 0.36, 0.1, 0.08, 0.03); }
  if (o.bigode) { b.mat(o.cabelo, CABELO, 0.2); for (const s of [-1, 1]) b.curva([0, cy - 0.5, 1.4], [s * 0.5, cy - 0.38, 1.5], [s * 0.98, cy - 0.62, 1.38], 6, t => [0.18 * (1 - t) + 0.03, 0.09], 6); }
  if (o.bone) b.mat(o.bone, TECIDO, 0.2).cx(0, cy + 1.4, 0, 3.3, 0.95, 3.05, 0.38, 4).cx(0, cy + 1.08, 1.85, 2.6, 0.2, 1.4, 0.09).mat(0xffffff, PLASTICO, 0.4).bola(0, cy + 1.45, 1.5, 0.3, 0.3, 0.12, 10);
  if (o.cartola) { b.mat(0x17182a, TECIDO, 0.4).em(M.t(0, cy + 1.45, 0), q => q.cil(2.25, 2.25, 0.22, 26)).em(M.t(0, cy + 1.6, 0), q => q.cil(1.48, 1.62, 2.5, 26)); b.mat(0xf0b01c, PLASTICO, 0.6).em(M.t(0, cy + 1.7, 0), q => q.cil(1.53, 1.55, 0.5, 26)); }
  if (o.chef) { b.mat(0xffffff, TECIDO, 0.1, 0, 0.1).em(M.t(0, cy + 1.3, -0.05), q => q.cil(1.5, 1.45, 1.0, 22)); for (let i = 0; i < 7; i++) b.bola(Math.cos(i * 0.9) * 0.9, cy + 2.7, Math.sin(i * 0.9) * 0.9 - 0.05, 0.95, 0.8, 0.95, 10); }
  const cabeca = b.gpu();
  b = new Malha().mat(o.camisa, TECIDO, 0.12).cx(0, -1.3, 0, 1.3, 3.2, 1.42, 0.2, 3).mat(o.pele, PLASTICO, 0.25).cx(0, -3.4, 0, 1.18, 1.1, 1.18, 0.28, 3); const braco = b.gpu();
  b = new Malha().mat(o.saia ? o.meia || o.pele : o.calca, TECIDO, 0.1).cx(0, -1.5, 0, 1.56, 3.0, 1.6, 0.12, 2).mat(o.laco || 0x2a2224, PLASTICO, 0.4).cx(0, -3.5, 0.28, 1.72, 1.16, 2.4, 0.3, 3);
  return { corpo, cabeca, braco, perna: b.gpu(), esc: o.esc, bigode: !!o.bigode };
}
function montarElenco() {
  const r = semente(77); for (const k in TIPOS) G.gente[k] = montarPessoa(TIPOS[k], r);
  const boca = (n, f) => { const b = new Malha(); f(b); G.boca[n] = b.gpu(); }, PT = 0x0d0c10, Y = 0.75;
  boca('sorriso', b => b.mat(PT, PLASTICO, 0.2).curva([-0.48, Y + 0.05, 1.35], [0, Y - 0.21, 1.4], [0.48, Y + 0.05, 1.35], 8, () => [0.065, 0.05], 6));
  boca('triste', b => b.mat(PT, PLASTICO, 0.2).curva([-0.42, Y - 0.16, 1.35], [0, Y + 0.18, 1.4], [0.42, Y - 0.16, 1.35], 8, () => [0.065, 0.05], 6));
  boca('riso', b => { const D = k => { const P = [[-0.62 * k, 0.24 * k]]; for (let i = 0; i <= 10; i++) { const a = PI + i / 10 * PI; P.push([Math.cos(a) * 0.62 * k, 0.2 * k + Math.sin(a) * 0.62 * k]); } P.push([0.62 * k, 0.24 * k]); return P; }; b.mat(PT, PLASTICO, 0.2).em(M.t(0, Y, 1.33), q => q.chapa(D(1.12), 0.08)).mat(0x8a1f2b, PLASTICO, 0.2).em(M.t(0, Y, 1.37), q => q.chapa(D(0.95), 0.08)).mat(0xffffff, PLASTICO, 0.3).cx(0, Y + 0.12, 1.42, 0.98, 0.17, 0.05, 0.02); });
  boca('susto', b => b.mat(PT, PLASTICO, 0.2).bola(0, Y - 0.05, 1.32, 0.26, 0.33, 0.07, 14).mat(0x8a1f2b, PLASTICO, 0.2).bola(0, Y - 0.1, 1.37, 0.16, 0.2, 0.05, 10));
}
/* p: boca, cab [cima/baixo, lado, tomba], bE/bD, pE/pD, inclina, ginga, passo (fase da caminhada), amp */
function pessoa(tipo, x, y, z, giro, p = {}) {
  const q = G.gente[tipo], e = q.esc; let { pE = 0, pD = 0, bE = [0, 0.13], bD = [0, 0.13] } = p, cai = 0;
  if (p.passo !== undefined) { const s = Math.sin(p.passo) * (p.amp || 0.5); pE = s; pD = -s; if (!p.bE) bE = [s * 0.9, 0.13]; if (!p.bD) bD = [-s * 0.9, 0.13]; cai = ALT_P * (1 - Math.cos(s)); }
  const R = M.de(M.t(x, y + (p.dy || 0) - cai * e, z), M.ry(giro), M.s(e), M.t(0, ALT_P, 0)), C = M.de(R, M.rx(p.inclina || 0), M.rz(p.ginga || 0)), c = p.cab || [0, 0, 0], H = M.de(C, M.t(0, 4.3, 0), M.ry(c[1]), M.rx(c[0]), M.rz(c[2]));
  return [{ peca: q.corpo, m: C }, { peca: q.cabeca, m: H }, { peca: G.boca[p.boca || 'sorriso'], m: M.mul(H, M.t(0, q.bigode ? -0.2 : 0, 0)), semSombra: true },
    { peca: q.braco, m: M.de(C, M.t(-2.3, 3.35, 0), M.rz(-bE[1]), M.ry(bE[2] || 0), M.rx(-bE[0])) }, { peca: q.braco, m: M.de(C, M.t(2.3, 3.35, 0), M.rz(bD[1]), M.ry(-(bD[2] || 0)), M.rx(-bD[0])) },
    { peca: q.perna, m: M.de(R, M.t(-0.85, 0, 0), M.rx(pE)) }, { peca: q.perna, m: M.de(R, M.t(0.85, 0, 0), M.rx(pD)) }];
}
const MAO = (L, s = 1) => M.de(L[s > 0 ? 4 : 3].m, M.t(0, -3.5, 0)); // ponto da mão, para segurar coisas
function atuar(ato, t, i = 0) {
  const s = Math.sin(t * 6 + i * 1.7), r = Math.sin(t * 2.3 + i), B = { ginga: 0.025 * r, bE: [0.06 * r, 0.14], bD: [-0.06 * r, 0.14], cab: [0, 0.12 * r, 0.03 * s] };
  if (ato === 'aplaudir') return { bE: [1.4, 0, 0.5 * Math.abs(s)], bD: [1.4, 0, 0.5 * Math.abs(s)], dy: 0.3 * Math.abs(Math.sin(t * 5 + i)) };
  if (ato === 'festa') return { bE: [0, 2.5 + 0.25 * s], bD: [0, 2.5 - 0.25 * s], dy: 0.5 * Math.abs(s), cab: [-0.1, 0, 0.08 * s] };
  if (ato === 'rir') return { bE: [0.9, -0.35], bD: [0.9, -0.35], inclina: 0.1 + 0.08 * s, dy: 0.12 * Math.abs(s), cab: [-0.12, 0.1 * r, 0.06 * s] };
  if (ato === 'apontar') return { bD: [1.45 + 0.08 * s, 0.05], bE: [0.8, -0.3], inclina: 0.04 + 0.05 * s, cab: [-0.06, 0, 0.06 * s] };
  if (ato === 'falar') return { bD: [1.0 + 0.3 * s, 0.35], bE: [0.1, 0.15], cab: [0.05 * s, 0.08 * r, 0.03 * s] };
  if (ato === 'bravo') return { bD: [0.3, 2.35 + 0.35 * s], bE: [0.2, 0.55], inclina: 0.08, cab: [0.05, 0.14 * s, 0.04 * s] };
  if (ato === 'cruzar') return { bE: [1.15, -0.55], bD: [1.0, -0.55], cab: [0, 0.08 * r, 0] };
  if (ato === 'dedferoz') return { bD: [1.7 + 0.16 * s, 0.1], bE: [0.1, 0.5], inclina: 0.1 };
  if (ato === 'tremer') return { ginga: 0.03 * Math.sin(t * 31), bE: [0.5, 1.0 + 0.2 * Math.sin(t * 9)], bD: [0.5, 1.0 - 0.2 * Math.sin(t * 9)], cab: [0.22, 0.12 * r, 0] };
  if (ato === 'chorar') return { bE: [1.9, -0.42], bD: [1.9, -0.42], inclina: 0.14, cab: [0.24 + 0.05 * s, 0, 0], dy: 0.05 * s };
  return B;
}
const gente = (tipo, x, y, z, giro, ato, t, extra = {}) => pessoa(tipo, x, y, z, giro, { ...atuar(ato, t, x * 1.3 + z), ...extra });

// ---------- o Duck em cena: braços na mesma convenção do elenco ----------
function duck(t, m = {}) {
  const r = Math.sin(t * 2.6), p = { x: 0, y: ALTO, z: 0, giro: 0, torce: 0, achata: 1, inclina: 0, ginga: 0.012 * r, respira: 0.006 * r, pE: 0, pD: 0, sE: 0, sD: 0, abre: 0.05, bE: [0, 0.2 + 0.015 * r], bD: [0, 0.2 - 0.015 * r], cab: [0, 0.06 * Math.sin(t * 1.1), 0.02 * r], sobr: 0, boca: 0, ...m };
  if (m.passo !== undefined) { const a = m.amp || 0.48, s = Math.sin(m.passo) * a, c = Math.cos(m.passo); p.pE = s; p.pD = -s; p.sE = 0.3 * Math.max(0, -c); p.sD = 0.3 * Math.max(0, c); p.y -= ALT_QUADRIL * (1 - Math.cos(s)) * 0.6; if (!m.bE) p.bE = [s * 1.2, 0.2]; if (!m.bD) p.bD = [-s * 1.2, 0.2]; p.ginga = -0.035 * c; }
  p.bE = [-p.bE[0], p.bE[1]]; p.bD = [-p.bD[0], p.bD[1]]; return desenharDuck(p);
}

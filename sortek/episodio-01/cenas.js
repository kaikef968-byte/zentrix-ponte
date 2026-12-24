'use strict';
/* Episódio 01, NÃO PERCA A COROA: gente, lugares e cenas feitos à mão.
   Cada tomada começa quando a narração chega na frase indicada em TOMADAS (fim do arquivo). */

const I = M.id();

// ---------- gente da cidade: boca separada do corpo e coroa opcional ----------
Object.assign(TIPOS, {
  padeiro: { camisa: 0xf6f1e8, calca: 0x8a94a8, cabelo: 0x5a3418, bigode: 1, avental: 0xe9e2d2 },
  professora: { camisa: 0x2f8a7a, calca: 0x3a2a4a, cabelo: 0x6e3a1c, coque: 1, oculos: 1, pele: 0xd99a68 },
  crianca4: { camisa: 0x3fa8c8, calca: 0x3a2a35, cabelo: 0x1b1a1e, esc: 0.65, pele: 0xc98a5a }
});
TIPOS.carteiro.pele = 0xd99a68; TIPOS.carteiro.bigode = 1;
montarPessoa = function (o) {
  const pele = o.pele || PELE; let b = new Malha();
  b.mat(o.camisa, TECIDO, 0.1).cx(0, 2, 0, 3.4, 4, 1.9, 0.16, 2).mat(o.calca, TECIDO, 0.1).cx(0, 0.15, 0, 3.46, 0.5, 1.96, 0.12, 2);
  if (o.faixa) b.mat(o.faixa, TECIDO, 0.2).em(M.de(M.t(0, 2.1, 0), M.rz(0.62)), q => q.caixa(0.5, 4.3, 2.06, 0.08));
  if (o.avental) b.mat(o.avental, TECIDO, 0.1).cx(0, 1.5, 1.0, 2.6, 3.2, 0.14, 0.06).cx(0, 2.4, 0, 3.5, 0.25, 2.04, 0.06);
  b.mat(pele, PLASTICO, 0.22).cx(0, 4.2, 0, 1.2, 0.7, 1.2, 0.1).cx(0, 5.72, 0, 3, 2.72, 2.7, 0.42, 5);
  b.mat(o.cabelo, CABELO, 0.3).cx(0, 6.85, -0.12, 3.24, 1.0, 2.98, 0.4, 3).cx(0, 5.9, -1.05, 3.24, 2.3, 1.0, 0.4, 3);
  for (let i = 0; i < 4; i++) b.cx(-1.1 + i * 0.73, 6.62 - (i % 2) * 0.14, 1.32, 0.7, 0.62, 0.3, 0.14, 2);
  if (o.coque) b.bola(0, 7.3, -1.3, 0.9, 0.8, 0.85, 10);
  b.mat(0x0d0c10, PLASTICO, 0.5); for (const s of [-1, 1]) b.bola(s * 0.6, 5.72, 1.34, 0.24, 0.38, 0.07, 14);
  b.mat(o.cabelo, CABELO, 0.2); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.62, 6.24, 1.38), M.rz(-s * 0.12)), q => q.caixa(0.62, 0.11, 0.08, 0.04));
  b.mat(0xffffff, PLASTICO, 0.3, 0, 0.4); for (const s of [-1, 1]) b.bola(s * 0.6 - 0.07, 5.88, 1.4, 0.075, 0.085, 0.03, 8);
  if (o.oculos) { b.mat(0x3a1c1c, PLASTICO, 0.6); for (const s of [-1, 1]) { const P = []; for (let i = 0; i <= 16; i++) P.push([s * 0.62 + 0.46 * Math.cos(i / 8 * PI), 5.72 + 0.5 * Math.sin(i / 8 * PI), 1.44]); b.tubo(P, () => [0.055, 0.055], 6); } b.cx(0, 5.78, 1.46, 0.36, 0.09, 0.08, 0.03); }
  if (o.bigode) { b.mat(o.cabelo, CABELO, 0.2); for (const s of [-1, 1]) b.curva([0, 5.2, 1.42], [s * 0.5, 5.32, 1.52], [s * 0.95, 5.08, 1.4], 6, t => [0.17 * (1 - t) + 0.03, 0.09], 6); }
  if (o.chapeu === 'bone') b.mat(o.corChapeu, TECIDO, 0.2).cx(0, 7.25, 0, 3.3, 0.9, 3.05, 0.35, 3).cx(0, 6.95, 1.8, 2.6, 0.2, 1.4, 0.09).mat(0xf7c414, PLASTICO, 0.8).bola(0, 7.3, 1.5, 0.26, 0.26, 0.12, 10);
  const corpo = b.gpu();
  b = new Malha().mat(o.camisa, TECIDO, 0.1).cx(0, -1.35, 0, 1.4, 3.3, 1.5, 0.15, 2).mat(pele, PLASTICO, 0.25).cx(0, -3.5, 0, 1.25, 1.2, 1.25, 0.28, 3); const braco = b.gpu();
  b = new Malha().mat(o.calca, TECIDO, 0.1).cx(0, -1.5, 0, 1.66, 3.1, 1.7, 0.12, 2).mat(0x3a2f2a, PLASTICO, 0.3).cx(0, -3.72, 0.32, 1.78, 1.12, 2.5, 0.3, 3);
  return { corpo, braco, perna: b.gpu(), esc: o.esc || 1, chapeu: !!o.chapeu, bigode: !!o.bigode };
};
/* p.boca: sorriso, riso, triste ou susto. p.coroa: 0 a 4 = cor da coroa; sem o campo = sem coroa */
pessoa = function (tipo, x, z, giro, p = {}) {
  const q = G.gente[tipo], R = M.de(M.t(x, p.y || 0, z), M.ry(giro), M.s(q.esc), M.t(0, ALT_QUADRIL, 0)), C = M.de(R, M.rx(p.inclina || 0), M.rz(p.ginga || 0)), bE = p.bE || [0, 0.12], bD = p.bD || [0, 0.12];
  const o = [{ peca: q.corpo, m: C }, { peca: G.boca[p.boca || 'sorriso'], m: M.mul(C, M.t(0, q.bigode ? -0.22 : 0, 0)), semSombra: true },
    { peca: q.braco, m: M.de(C, M.t(-2.42, 3.4, 0), M.rx(-bE[0]), M.rz(-bE[1])) }, { peca: q.braco, m: M.de(C, M.t(2.42, 3.4, 0), M.rx(-bD[0]), M.rz(bD[1])) },
    { peca: q.perna, m: M.de(R, M.t(-0.88, 0, 0), M.rx(p.pE || 0)) }, { peca: q.perna, m: M.de(R, M.t(0.88, 0, 0), M.rx(p.pD || 0)) }];
  if (p.coroa !== undefined) o.push({ peca: G.coroas[p.coroa % 5], m: M.de(C, M.t(0, q.chapeu ? 7.5 : 7.1, 0), M.rz(0.07 * Math.sin(x * 3))) });
  return o;
};
const gente = (tipo, x, z, giro, ato, t, extra = {}) => pessoa(tipo, x, z, giro, { ...atuar(tipo, ato, t, x * 1.3 + z), ...extra });
const POVO = ['gente1', 'crianca1', 'gente2', 'crianca2', 'gente3', 'crianca3', 'gente4', 'crianca4'];
// fileiras de gente com coroa, olhando para o ponto "foco"
function povo(t, lugares, ato, boca, foco) {
  return lugares.flatMap(([x, z, y = 0], i) => { const a = { ...atuar('', ato, t, i * 1.7) }; a.y = (a.y || 0) + y; return pessoa(POVO[i % 8], x, z, Math.atan2(foco[0] - x, foco[1] - z), { ...a, boca, coroa: i }); });
}

// ---------- lugares novos ----------
function parede(b, c, z = -9.5, piso = 0xb8743a) {
  for (let i = 0; i < 20; i++) b.mat(cor(piso).map(x => x * (i % 2 ? 1 : 0.84)), MADEIRA, 0.15).cx(-14.25 + i * 1.5, -0.3, 3, 1.46, 0.6, 32, 0.03);
  b.mat(c, REBOCO, 0.04).cx(0, 14, z, 32, 30, 1, 0.02).cx(-14, 14, 3, 1, 30, 26, 0.02).cx(14, 14, 3, 1, 30, 26, 0.02).mat(0xf6f1e8, PLASTICO, 0.2).cx(0, 0.6, z + 0.6, 28, 1.2, 0.3, 0.05);
}
function pao(b, x, y, z, c, s = 1) { b.em(M.de(M.t(x, y, z), M.s(s)), q => { q.mat(c, REBOCO, 0.15).caixa(1.9, 0.95, 1.05, 0.42, 4); q.mat(c.map(k => k * 0.6), REBOCO, 0.1); for (let i = -1; i <= 1; i++) q.em(M.de(M.t(i * 0.48, 0.42, 0), M.ry(0.5)), e => e.caixa(0.12, 0.14, 0.8, 0.05)); }); }
function relva(b, n, r, x0, x1, z0, z1) {
  for (let i = 0; i < n; i++) {
    const x = mix(x0, x1, r()), z = mix(z0, z1, r()), h = 0.3 + r() * 0.45, a = r() * PI, dx = Math.cos(a) * 0.07, dz = Math.sin(a) * 0.07, c = cor([0x5fae22, 0x4d9a1c, 0x7cc432, 0x3f8a18][r() * 4 | 0]), o = b.n, N = V.norm([(r() - 0.5) * 0.3, 1, 0.2]);
    b.a = [FOLHA, 0.06, 0, 0]; b.vert([x - dx, -0.05, z - dz], N, c.map(k => k * 0.4)); b.vert([x + dx, -0.05, z + dz], N, c.map(k => k * 0.4)); b.a = [FOLHA, 0.06, 0.03, 0]; b.vert([x + (r() - 0.5) * 0.3, h, z + (r() - 0.5) * 0.3], N, c); b.i.push(o, o + 1, o + 2);
  }
}
Object.assign(LUGARES, {
  padaria: (b, r) => {
    parede(b, 0xf0c890, -9.5, 0xc98a56);
    // forno de tijolo
    for (let y = 0; y < 11; y++) for (let i = 0; i < 9; i++) { const x = -4 + i + (y % 2 ? 0.5 : 0); if (Math.hypot(x, (y * 0.9 - 4.2) * 1.05) < 2.7) continue; b.mat(cor(0xb5583c).map(k => k * (0.75 + r() * 0.5)), PEDRA, 0.05).cx(x, 0.5 + y * 0.9, -7.6, 0.94, 0.82, 2.4, 0.1); }
    b.mat(0x1a1210, PEDRA, 0).cx(0, 4.4, -8.3, 6, 6, 0.6, 0.02).mat(0xff7a1c, JANELA, 0.2, 0, 2.2).cx(0, 2.3, -7.6, 4, 0.5, 0.6, 0.2); for (let i = 0; i < 5; i++) b.bola(-1.4 + i * 0.7, 2.9 + r() * 0.5, -7.7, 0.4, 0.75, 0.3, 8);
    b.mat(0x8a5a33, MADEIRA, 0.1).cx(0, 10.6, -7.4, 10.4, 0.7, 3.2, 0.1).mat(0xb5583c, PEDRA, 0.05).cx(0, 14.5, -8, 4, 7.6, 1.8, 0.1);
    // prateleiras com pão bom
    for (const s of [-1, 1]) for (const y of [5.4, 8.6]) { b.mat(0x9c6433, MADEIRA, 0.1).cx(s * 9, y, -8, 6, 0.35, 2.2, 0.05); for (let i = 0; i < 3; i++) pao(b, s * 9 - 1.9 + i * 1.9, y + 0.65, -7.9, cor(0xd9953f), 0.9); }
    // balcão
    b.mat(0x9c6433, MADEIRA, 0.1).cx(0, 1.55, 3.4, 13, 3.1, 2.6, 0.08).mat(0xf6f1e8, PLASTICO, 0.4).cx(0, 3.25, 3.4, 13.6, 0.36, 3.2, 0.08); for (let i = 0; i < 7; i++) b.mat(0x84502a, MADEIRA, 0.1).cx(-5.4 + i * 1.8, 1.6, 4.76, 1.4, 2.3, 0.12, 0.05);
  },
  sala: (b, r) => {
    parede(b, 0xbcd8c4, -9.5, 0xc9995c);
    b.mat(0x8a5a33, MADEIRA, 0.15).cx(0, 9.6, -8.9, 15.4, 8.4, 0.4, 0.08).cx(0, 5.3, -8.4, 14, 0.25, 0.8, 0.05).em(M.de(M.t(0, 9.6, -8.85), M.s(2.4)), q => q.mat(0xffffff, LETREIRO, 0.05, 0, 0.12).caixa(6, 3, 0.4, 0.02));
    b.mat(0xffc873, JANELA, 0.4, 0, 0.6).cx(-13.4, 11, 1, 0.2, 6, 6, 0.05).mat(0x9c6433, MADEIRA, 0.1).cx(8.6, 2.6, -4.6, 5, 0.35, 2.8, 0.06).cx(6.5, 1.3, -4.6, 0.4, 2.6, 2.4, 0.05).cx(10.7, 1.3, -4.6, 0.4, 2.6, 2.4, 0.05);
    b.mat(0xd8301f, PLASTICO, 0.6).bola(8, 3.3, -4.4, 0.5).mat(0x3f74b8, TECIDO, 0.2).cx(9.6, 3.0, -4.6, 1.5, 0.35, 1.1, 0.05).mat(0x4caf3a, TECIDO, 0.2).cx(9.6, 3.32, -4.6, 1.4, 0.3, 1.0, 0.05);
    for (const [x, z] of [[-5.4, 4.2], [0, 4.2], [5.4, 4.2]]) b.mat(0xd9a45a, MADEIRA, 0.15).cx(x, 2.5, z - 1.6, 3.8, 0.28, 2.2, 0.06).mat(0x55515c, PLASTICO, 0.3).cx(x - 1.6, 1.25, z - 1.6, 0.2, 2.5, 0.2, 0.04).cx(x + 1.6, 1.25, z - 1.6, 0.2, 2.5, 0.2, 0.04).mat(0xffffff, PAPELAO, 0.05, 0, 0.1).cx(x, 2.68, z - 1.5, 1.4, 0.06, 1.1, 0.01);
  },
  // o "reflexo" é outro Sortek atrás de uma moldura vazada
  espelho: b => {
    for (let i = 0; i < 20; i++) b.mat(cor(0xb8743a).map(x => x * (i % 2 ? 1 : 0.84)), MADEIRA, 0.15).cx(-14.25 + i * 1.5, -0.3, 2, 1.46, 0.6, 34, 0.03);
    b.mat(0x8f7fc8, REBOCO, 0.04).cx(-10.4, 14, 0, 12, 30, 0.6, 0.02).cx(10.4, 14, 0, 12, 30, 0.6, 0.02).cx(0, 23, 0, 9, 12, 0.6, 0.02);
    b.mat(0xa394d6, REBOCO, 0.04).cx(0, 14, -11, 30, 30, 0.6, 0.02);
    b.mat(0xd9a02c, PLASTICO, 0.7).cx(-4.5, 8.6, 0.3, 0.9, 17.6, 0.9, 0.2, 3).cx(4.5, 8.6, 0.3, 0.9, 17.6, 0.9, 0.2, 3).cx(0, 17.1, 0.3, 9.9, 0.9, 0.9, 0.2, 3).cx(0, 0.3, 0.3, 9.9, 0.7, 0.9, 0.2, 3);
    b.mat(0, FOLHA, 0.4).em(M.t(0, 17.3, 0.8), q => q.trevo(4, 0.9, 0.2, 18, 0x2f9e2c, 0x78d84c, false));
    b.mat(0xffc04d, JANELA, 0.3, 0, 1.6).bola(-7.4, 11, 1.2, 0.8).bola(7.4, 11, 1.2, 0.8).mat(0x9c6433, MADEIRA, 0.1).cx(-8.6, 2, 1.8, 3.4, 4, 2.6, 0.1).cx(8.8, 1.4, 1.8, 3, 2.8, 2.6, 0.1);
  },
  patio: (b, r) => {
    b.mat(0x9c6433, MADEIRA, 0.12).cx(0, 2.45, 0, 9, 0.4, 2.2, 0.08); for (const y of [3.7, 4.7]) b.cx(0, y, -1.2, 9, 0.7, 0.25, 0.08);
    b.mat(0x2b2c33, PLASTICO, 0.4); for (const s of [-1, 1]) b.cx(s * 3.8, 1.2, 0, 0.4, 2.4, 2, 0.06).cx(s * 3.8, 3.7, -1.3, 0.3, 3, 0.25, 0.05);
  },
  telhadoalto: (b, r) => {
    b.mat(0x4d9a2c, TERRA, 0.02).cx(0, -15, -20, 160, 1, 140, 0.02);
    b.mat(0xf3dcae, REBOCO, 0.05).cx(0, -6, -1, 13, 12, 12, 0.05); b.em(M.t(0, 0, -1), q => telhado(q, 13, 12, 5, cor(0x6a35b0), r));
    for (let y = 0; y < 7; y++) for (let i = 0; i < 2; i++) b.mat(cor(0xb5583c).map(k => k * (0.75 + r() * 0.5)), PEDRA, 0.05).cx(4.0 + i * 1.3 + (y % 2) * 0.12, 1.5 + y * 0.8, -3.5, 1.26, 0.74, 2.4, 0.1); b.mat(0x7d7a84, PEDRA, 0.1).cx(4.7, 7.2, -3.5, 3.4, 0.5, 3, 0.1);
    b.em(M.t(0, -14.5, 0), q => { arvore(q, -13, -14, 1.1, r, 2500, 14, 1); arvore(q, 14, -20, 1.2, r, 2500, 14, 1); arvore(q, -4, -40, 1.4, r, 1200, 4); for (const [x, z, p, k] of [[-12, -30, 0xe88a7a, 0x3f8ab8], [10, -34, 0x79c08a, 0xd9772e], [0, -26, 0xf0c04a, 0x7a3fc0], [24, -40, 0x3f74b8, 0x6d2fb5]]) casa(q, { x, z, giro: 0, s: 1.15, parede: p, viga: 0xf3e3c4, telha: k, corPorta: 0x7a35b8, porta: 1.55, flor: 0xd08a34 }, r); });
  },
  // rio entre z = 3 (margem da cidade) e z = -15 (margem da Lili)
  rio: (b, r) => {
    b.mat(0x4d8f24, TERRA, 0.02).cx(0, -2.5, 28, 90, 5, 50, 0.3).cx(0, -2.5, -50, 90, 5, 70, 0.3).mat(0x3a4a3a, TERRA, 0.02).cx(0, -5, -6, 90, 1, 24, 0.02);
    for (let i = 0; i < 26; i++) for (const z of [3.1, -15.1]) b.mat(cor(0x9a949c).map(k => k * (0.7 + r() * 0.5)), PEDRA, 0.1).cx(-26 + i * 2.1, -0.9 + r() * 0.3, z, 2.0, 2.2, 1.0, 0.35, 3);
    for (const [x, z] of PEDRAS.slice(1, -1)) b.mat(cor(0x8f8a94).map(k => k * (0.85 + r() * 0.3)), PEDRA, 0.2).em(M.t(x, -1.6, z), q => q.caixa(2.9, 3.4, 2.5, 0.7, 4));
    // ponte quebrada
    b.mat(0x8a5a33, MADEIRA, 0.1);
    for (const [a, e] of [[3, 0.2], [-15, -11.4]]) { const n = 4, s = Math.sign(e - a); for (let i = 0; i < n; i++) b.mat(cor(0xa86c38).map(k => k * (0.8 + r() * 0.4)), MADEIRA, 0.1).em(M.de(M.t(-7, 0.35 - (i === n - 1 ? 0.35 : 0), a + s * i * 1.0), M.rx(i === n - 1 ? s * 0.4 : 0), M.rz((r() - 0.5) * 0.08)), q => q.caixa(4.6, 0.32, 0.88, 0.06)); }
    b.mat(0x7a4a28, MADEIRA, 0.1); for (const x of [-9.4, -4.6]) for (const z of [4, 0.4, -11.6, -16]) b.cx(x, 0.8, z, 0.5, 5, 0.5, 0.08); for (const x of [-9.4, -4.6]) b.cx(x, 2.7, 2.2, 0.28, 0.3, 4.2, 0.06).cx(x, 2.7, -13.8, 0.28, 0.3, 4.6, 0.06);
    arvore(b, -11, -25, 1.05, r, 3000, 20, 2); arvore(b, 10.5, -23, 0.95, r, 3000, 20, 2); arvore(b, 13, -50, 1.3, r, 1500, 6); arvore(b, -20, -40, 1.5, r, 900, 4); arvore(b, 20, -42, 1.5, r, 900, 4);
    arvore(b, 14, 19, 1, r, 2000, 12, 2); arvore(b, -15, 20, 1.1, r, 2000, 12, 2);
    for (const [x, p, k, v] of [[-7.6, 0xf3dcae, 0x6a35b0, 0xc98a3c], [1, 0x3f74b8, 0xd9772e, 0xf3e3c4], [9.4, 0xf0c04a, 0x3a9a8a, 0x8a4fc4]]) casa(b, { x, z: 42, giro: PI, s: 1.15, parede: p, viga: v, telha: k, corPorta: 0x7a35b8, porta: 1.55, flor: 0xb06a34 }, r);
    for (let i = 0; i < 18; i++) { const x = -45 + i * 5.2, h = 14 + r() * 12; b.mat([0x4d9a3a, 0x3f8a3a, 0x7d5fb0][i % 3], REBOCO, 0.02).cx(x, h / 2, -78, 7, h, 7, 0.3).cx(x, h / 2, 74, 7, h, 7, 0.3); }
    relva(b, 9000, r, -16, 16, 3.8, 14); relva(b, 9000, r, -16, 16, -28, -15.8);
    for (let i = 0; i < 26; i++) { const s = i % 2, x = -14 + r() * 28, z = s ? 4.6 + r() * 6 : -17 - r() * 8; if (Math.abs(x) > 3) flor3d(b, x, 0.75, z, 0.28, [0xffffff, 0xffc928, 0xff8fb8][i % 3], s ? 0.6 : 0.6); }
  }
});
Object.assign(LUGARES, {
  // visto de baixo da cama, olhando para fora
  sobcama: (b, r) => {
    for (let i = 0; i < 20; i++) b.mat(cor(0xb8743a).map(x => x * (i % 2 ? 1 : 0.84)), MADEIRA, 0.15).cx(-14.25 + i * 1.5, -0.3, 0, 1.46, 0.6, 40, 0.03);
    b.mat(0x8f7fc8, REBOCO, 0.04).cx(0, 14, 17, 32, 30, 0.6, 0.02).mat(0xf6f1e8, PLASTICO, 0.2).cx(0, 0.6, 16.6, 30, 1.2, 0.3, 0.05).mat(0x4caf3a, TECIDO, 0.05).em(M.t(0, 0.03, 8), q => q.cil(6.5, 6.5, 0.08, 30));
    b.mat(0x8a5a33, MADEIRA, 0.15).cx(0, 9.9, -5, 17, 1.2, 9, 0.1); for (let i = 0; i < 6; i++) b.cx(0, 9.2, -8.6 + i * 1.5, 16, 0.3, 0.8, 0.05); for (const s of [-1, 1]) b.cx(s * 5.6, 4.6, -1.2, 1.0, 9.4, 1.0, 0.1);
    b.mat(0x7a35b8, TECIDO, 0.1); for (let i = 0; i < 9; i++) b.cx(-8 + i * 2, 9.4 - (i % 2) * 0.25, -0.2, 2.02, 2.0 + (i % 2) * 0.5, 0.35, 0.16, 3);
    b.mat(0xf6f1ea, PLASTICO, 0.5).bola(-3.2, 0.75, -4.2, 0.75).mat(0xd8301f, TECIDO, 0.2).cx(3.2, 0.3, -4.4, 1.5, 0.6, 1.1, 0.1).mat(0x8f8a94, NUVEM, 0.02); for (let i = 0; i < 6; i++) b.bola(-2.4 + r() * 5, 0.25, -5 + r() * 3, 0.3, 0.25, 0.3, 7);
  }
});
const PEDRAS = [[0.6, 5.6], [-1.5, 0.6], [1.4, -2.2], [-1.2, -5.2], [1.5, -8.2], [-0.8, -11.4], [0.4, -17.6]];

// ---------- objetos ----------
function coroaSimples(c, c2) {
  const b = new Malha().mat(c, PAPELAO, 0.12), n = 7, tot = n * 6, pico = u => 0.62 + 0.72 * (1 - Math.abs(((u * n + 0.5) % 1) - 0.5) * 2), at = (u, r) => [Math.cos(u * 2 * PI + PI / 2) * r, Math.sin(u * 2 * PI + PI / 2) * r];
  b.pano(tot, 2, (u, v) => { const p = at(u, 1.45); return [p[0], v * pico(u), p[1]]; }).pano(tot, 2, (u, v) => { const p = at(u, 1.36); return [p[0], (1 - v) * pico(u), p[1]]; }).pano(tot, 1, (u, v) => { const p = at(u, 1.45 - 0.09 * v); return [p[0], pico(u), p[1]]; });
  b.mat(c2, PLASTICO, 0.4).bola(0, 0.55, 1.45, 0.27, 0.27, 0.12, 10); return b.gpu();
}
function montarEpisodio() {
  const faz = (n, f) => { const b = new Malha(); f(b); G[n] = b.gpu(); }; G.boca = {}; const r = semente(5);
  const boca = (n, f) => { const b = new Malha(); f(b); G.boca[n] = b.gpu(); }, PT = 0x0d0c10;
  boca('sorriso', b => b.mat(PT, PLASTICO, 0.2).curva([-0.48, 5.02, 1.37], [0, 4.76, 1.42], [0.48, 5.02, 1.37], 8, () => [0.065, 0.05], 6));
  boca('triste', b => b.mat(PT, PLASTICO, 0.2).curva([-0.42, 4.78, 1.37], [0, 5.12, 1.42], [0.42, 4.78, 1.37], 8, () => [0.065, 0.05], 6));
  boca('riso', b => { const D = k => { const P = [[-0.62 * k, 0.24 * k]]; for (let i = 0; i <= 10; i++) { const a = PI + i / 10 * PI; P.push([Math.cos(a) * 0.62 * k, 0.2 * k + Math.sin(a) * 0.62 * k]); } P.push([0.62 * k, 0.24 * k]); return P; }; b.mat(PT, PLASTICO, 0.2).em(M.t(0, 4.96, 1.36), q => q.chapa(D(1.12), 0.08)).mat(0x8a1f2b, PLASTICO, 0.2).em(M.t(0, 4.96, 1.4), q => q.chapa(D(0.95), 0.08)).mat(0xffffff, PLASTICO, 0.3).cx(0, 5.08, 1.45, 0.98, 0.17, 0.05, 0.02); });
  boca('susto', b => b.mat(PT, PLASTICO, 0.2).bola(0, 4.9, 1.35, 0.26, 0.33, 0.07, 14).mat(0x8a1f2b, PLASTICO, 0.2).bola(0, 4.84, 1.4, 0.16, 0.2, 0.05, 10));
  G.coroas = [coroaSimples(0xe0a83c, 0xd8301f), coroaSimples(0xd98a9a, 0xf7c414), coroaSimples(0x7ab0d8, 0xf6f1e8), coroaSimples(0x8fc46a, 0xf7c414), coroaSimples(0xb08ad0, 0x4caf3a)];
  faz('queimado', b => { b.mat(0x6f7078, PLASTICO, 0.7).cx(0, 0.12, 0, 6.6, 0.24, 2.5, 0.08).cx(0, 0.3, 1.2, 6.6, 0.3, 0.15, 0.05).cx(0, 0.3, -1.2, 6.6, 0.3, 0.15, 0.05); for (let i = 0; i < 3; i++) pao(b, -2.1 + i * 2.1, 0.72, 0, cor(0x2a1c18)); });
  faz('fumo', b => b.mat(0x55505a, NUVEM, 0.02).caixa(1, 1, 1, 0.24, 3));
  faz('manha', b => b.mat(0x9fdcf7, JANELA, 0.4, 0, 1.1).cx(-5, 11.5, -8.83, 4.9, 5.3, 0.1, 0.02));
  faz('apagador', b => b.mat(0x9c6433, MADEIRA, 0.1).cx(0, 0, 0, 1.8, 0.7, 0.5, 0.08).mat(0xe9e2d2, TECIDO, 0.05).cx(0, 0, -0.3, 1.8, 0.7, 0.25, 0.05));
  faz('apagado', b => b.mat(0, FOLHA, 0.05).trevo(4, 0.62, 0.2, 20, 0x55585c, 0x7d8084, false));
  faz('cintura', b => { // capa amarrada na cintura
    b.mat(AMARELO, CAPA, 0.1).cx(0, 0.55, 0, 3.72, 0.7, 2.2, 0.3, 4).bola(-0.9, 0.5, 1.2, 0.42, 0.4, 0.34, 14);
    for (const s of [-1, 1]) b.curva([-0.9, 0.4, 1.25], [-0.9 + s * 0.4, 0, 1.42], [-0.9 + s * 0.65, -1.3, 1.3], 10, t => { const k = Math.sin(PI * lim(t * 0.72 + 0.2, 0, 1)); return [0.33 * k + 0.01, 0.1 * k + 0.01]; }, 10);
    b.pano(20, 8, (u, v) => { const x = u * 2 - 1; return [x * (1.8 + 0.3 * v), 0.7 - v * 2.9, -1.12 - 0.35 * v + Math.sin(x * 8) * 0.12 * v]; });
  });
  faz('caixa', b => { b.mat(0x9c6433, MADEIRA, 0.1); for (let y = 0; y < 3; y++) b.mat(cor(0x9c6433).map(k => k * (0.85 + r() * 0.3)), MADEIRA, 0.1).cx(0, 0.5 + y * 0.95, 1.9, 6.4, 0.9, 0.3, 0.06).cx(0, 0.5 + y * 0.95, -1.9, 6.4, 0.9, 0.3, 0.06).cx(-3.1, 0.5 + y * 0.95, 0, 0.3, 0.9, 3.8, 0.06).cx(3.1, 0.5 + y * 0.95, 0, 0.3, 0.9, 3.8, 0.06); b.mat(0x5a3820, MADEIRA, 0.05).cx(0, 1.4, 0, 6, 0.2, 3.6, 0.02).mat(0xd9a02c, PLASTICO, 0.8).cx(0, 1.5, 2.1, 1.0, 1.1, 0.14, 0.06); b.mat(0x84502a, MADEIRA, 0.1).em(M.de(M.t(0, 3.0, -2), M.rx(-0.5)), q => q.cx(0, 1.9, 0, 6.6, 3.8, 0.3, 0.06)); });
  faz('mochila', b => { b.mat(0x2f8a7a, TECIDO, 0.1).cx(0, 2.4, 0, 4, 4.6, 2.4, 0.6, 4).mat(0x24705f, TECIDO, 0.1).cx(0, 1.7, 1.35, 3, 2.2, 0.8, 0.3, 3).mat(0xf7c414, PLASTICO, 0.5).cx(0, 2.6, 1.78, 0.5, 0.3, 0.1, 0.04).mat(0x1a3a34, TECIDO, 0).cx(0, 4.66, 0, 3, 0.2, 1.5, 0.05); });
  faz('livro', b => b.mat(0xd8301f, TECIDO, 0.2).cx(0, 0, 0, 1.3, 1.7, 0.4, 0.05).mat(0xfaf6ea, PAPELAO, 0.05).cx(0.08, 0, 0, 1.25, 1.55, 0.3, 0.02));
  faz('pipoca', b => { // carrinho de pipoca
    b.mat(0xd8301f, PLASTICO, 0.4).cx(0, 2.7, 0, 5.6, 2.8, 3.4, 0.2, 3).mat(0xf6f1e8, PLASTICO, 0.4); for (let i = 0; i < 4; i++) b.cx(-2.1 + i * 1.4, 2.7, 1.72, 0.6, 2.6, 0.08, 0.03);
    b.mat(0xf7c414, PLASTICO, 0.6); for (const x of [-2.5, 2.5]) for (const z of [-1.4, 1.4]) b.cx(x, 6, z, 0.24, 4, 0.24, 0.05); b.mat(0xd8301f, PLASTICO, 0.4).cx(0, 8.2, 0, 6.2, 0.7, 4, 0.2, 3).cx(0, 8.8, 0, 4.2, 0.7, 2.6, 0.2, 3);
    b.mat(0xfff3cc, NUVEM, 0.05, 0, 0.15); for (let i = 0; i < 90; i++) b.bola((r() - 0.5) * 4.4, 4.2 + r() * 1.7 * (1 - Math.abs(r() - 0.5)), (r() - 0.5) * 2.4, 0.26 + r() * 0.12, 0.24, 0.26, 6);
    for (const s of [-1, 1]) for (const z of [-1.8, 1.8]) b.mat(0x24242a, PLASTICO, 0.3).em(M.de(M.t(s * 1.8, 1.05, z), M.rx(PI / 2), M.t(0, -0.15, 0)), q => q.cil(1.05, 1.05, 0.3, 20)).mat(0xf7c414, PLASTICO, 0.6).bola(s * 1.8, 1.05, z + Math.sign(z) * 0.16, 0.36, 0.36, 0.12, 10);
  });
  faz('graozinho', b => b.mat(0xfff3cc, NUVEM, 0.05, 0, 0.2).bola(0, 0, 0, 0.3, 0.26, 0.28, 6).bola(0.18, 0.1, 0, 0.2, 0.2, 0.2, 6));
  faz('grade', b => { b.mat(0x6f6a74, PEDRA, 0.2).cx(0, 0.08, 0, 4.4, 0.22, 3.4, 0.08).mat(0x08080c, PLASTICO, 0).cx(0, 0.16, 0, 3.6, 0.1, 2.6, 0.02).mat(0x3a3a44, PLASTICO, 0.6); for (let i = 0; i < 5; i++) b.cx(-1.44 + i * 0.72, 0.22, 0, 0.2, 0.14, 2.7, 0.04); });
  faz('tabua', b => b.mat(0xa86c38, MADEIRA, 0.1).cx(0, 0, 0, 4.6, 0.32, 0.9, 0.06));
  faz('banquinho', b => { b.mat(0x9c6433, MADEIRA, 0.15).em(M.t(0, 3.4, 0), q => q.cil(2.1, 2.1, 0.45, 24)); for (const x of [-1.2, 1.2]) for (const z of [-1.1, 1.1]) b.cx(x, 1.7, z, 0.4, 3.4, 0.4, 0.08); });
  faz('interroga', b => { b.mat(0xf7c414, PLASTICO, 0.4, 0, 0.35); const P = []; for (let i = 0; i <= 14; i++) { const a = PI - i / 14 * PI * 1.35; P.push([Math.cos(a) * 0.7, 1.6 + Math.sin(a) * 0.7, 0]); } P.push([0, 0.5, 0], [0, 0.15, 0]); b.tubo(P, () => [0.2, 0.2], 10).bola(0, -0.45, 0, 0.26); });
}

// ---------- ajudas de cena ----------
const lugar = n => ({ peca: G.lugar[n], m: I, fixa: true }), por = (n, ...ms) => ({ peca: G[n], m: M.de(...ms) });
const rua = t => desenharMundo(t, NUNCA, NUNCA), ceu = t => [{ peca: W.nuvens, m: M.t(t * 0.35, 0, 0), semSombra: true }, { peca: W.nuvens, m: M.de(M.t(-t * 0.35, 0, 0), M.ry(PI)), semSombra: true }];
/* Sortek na cena. op.coroa: false tira a coroa; op.capa: 'cintura'; op.trevo: 'apagado' ou 'aceso' */
let CENA = 0;
function sortek(p, t, op = {}) {
  let L = desenharSortek(p, t); const tr = L.find(d => d.peca === S.tronco).m;
  if (op.coroa === false) L = L.filter(d => d.peca !== S.coroa);
  if (op.capa === 'cintura') { L = L.filter(d => ![S.capa, S.manto, S.no].includes(d.peca)); L.push({ peca: G.cintura, m: tr }); }
  if (op.trevo === 'apagado' || (!op.trevo && !op.capa && CENA > 4 && CENA < 13)) L.push({ peca: G.apagado, m: M.de(tr, M.t(0, 3.5, 1.85)) });
  if (op.trevo === 'aceso') L.push({ peca: G.brilho, m: M.de(tr, M.t(0, 3.5, 2.0), M.rz(0.12 * Math.sin(t * 3)), M.s((op.tam || 1) * (1 + 0.1 * Math.sin(t * 7)))) });
  return L;
}
function cam(k, o0, o1, a0, a1 = a0, fov = 42) { const s = suave(0, 1, k), olho = V.mix(o0, o1, s), alvo = V.mix(a0, a1, s); return { olho, alvo, fov: fov * GR, foco: V.len(V.sub(olho, alvo)), rola: 0 }; }
const colo = p => { const B = M.de(M.t(p.x, p.y + 6.0, p.z), M.ry(p.giro), M.t(2.3, 0, 2.75), M.rz(PI / 2 - 0.15)); return pessoa('lili', 0, 0, 0, { bE: [0.5, -0.12], bD: [0.5, -0.12], pE: -0.5, pD: -0.5, boca: 'sorriso', coroa: 1 }).map(d => ({ ...d, m: M.mul(B, d.m) })); };
const mexe = (acao, t, dur, muda = {}) => Object.assign(pose(acao, t, dur), muda);
const SENTADO = { pE: -1.5, pD: -1.5, abre: 0.06 };
const agua = (y, t) => ({ peca: G.agua, m: M.de(M.t(0, y + 0.06 * Math.sin(t * 2), 4), M.s(2.2, 1, 0.62)), semSombra: true });
const CONTRA = [-0.5, 1.0, -0.72], MANHA = () => ({ peca: G.manha, m: I, semSombra: true }), MAOS = s => ({ bE: [-0.15 * s, 0.27 + 2.5 * s], bD: [-0.15 * s, 0.27 + 2.5 * s], ergueE: 0.8 * s, ergueD: 0.8 * s });
const RIO = (t, y = -0.9) => [...ceu(t), lugar('rio'), agua(y, t)];
// pulo de pedra em pedra; ida = para a Lili, volta = para a cidade
function pular(t, dur, volta) {
  const P = volta ? [...PEDRAS].reverse() : PEDRAS, n = P.length - 1, k = lim(t / dur, 0, 0.9999) * n, i = Math.floor(k), f = suave(0.22, 0.85, k - i), a = P[i], b = P[i + 1], alto = 4 * f * (1 - f), y = i => (i === 0 || i === n ? 0 : 0.1);
  const p = pose('parado', t, dur); p.x = mix(a[0], b[0], f); p.z = mix(a[1], b[1], f); p.y = mix(y(i), y(i + 1), f) + alto * (volta ? 1.2 : 2.0); p.giro = (volta ? 0 : PI) + Math.atan2(b[0] - a[0], Math.abs(b[1] - a[1])) * (volta ? 1 : -1) * 0.6;
  p.pE = -0.7 * alto; p.pD = 0.7 * alto; const bal = Math.sin(t * 9) * (1 - f) * 0.13; p.ginga = bal; p.achata = 1 - 0.1 * (1 - suave(0, 0.2, k - i)); p.aflito = 1; p.susto = volta ? 0 : 0.7; p.boca = volta ? 0 : 0.5;
  if (volta) { p.bE = [-1.25, -0.12]; p.bD = [-1.25, -0.12]; } else { p.bE = [0, 1.1 + alto * 0.6 + bal * 3]; p.bD = [0, 1.1 + alto * 0.6 - bal * 3]; } return p;
}
const MARGEM = [[-9, 7.4], [-6.4, 9.4], [-4.0, 7.6], [4.4, 7.6], [7.0, 9.6], [9.4, 7.4], [-1.8, 11.4], [2.2, 11.4]];
function lousa(k) { // contas a giz que somem da esquerda para a direita
  const g = telaPlaca.getContext('2d'); g.fillStyle = '#1f4a3a'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#f4f7ee'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = '700 104px "Comic Sans MS", "Segoe Print", cursive';
  ['PROVA DE HOJE', '7 + 5 = 12', '9 x 3 = 27'].forEach((l, i) => g.fillText(l, 70, 110 + i * 146)); const x = 1100 * k; g.fillStyle = '#1f4a3a'; g.fillRect(0, 0, x, 512); g.fillStyle = 'rgba(230,240,230,.13)'; for (let i = 0; i < 9; i++) g.fillRect(0, 30 + i * 54, x * (0.8 + 0.2 * Math.sin(i * 7)), 20); subirPlaca(telaPlaca);
}

// ---------- as tomadas: [cena do roteiro, frase da narração, função(t, dur, k), extras] ----------
const TOMADAS = [
  [1, 'Nessa cidade', (t, d, k) => ({ L: [...rua(t), ...povo(t, [[-6.6, -4], [-4.6, -7], [4.8, -7], [6.8, -4], [-2.2, -9.5], [2.4, -9.5]], 'gritar', 'riso', [0, 20]), ...sortek(mexe('acenar', t + 0.4, d + 0.6), t)], c: cam(k, [-1.5, 7.5, 34], [1.2, 7.5, 31], [0, 9.6, 0], [0, 9.2, 0]) })],
  [2, 'O padeiro perdeu', (t, d, k) => ({ L: [lugar('padaria'), ...gente('padeiro', 0, 0.4, 0, 'triste', t, { boca: 'triste', bE: [0.9, 1.9], bD: [0.9, 1.9], ginga: 0.05 * Math.sin(t * 5) }), por('queimado', M.t(0, 3.45, 3.5))], c: cam(k, [2.4, 9, 27], [1, 9, 24], [0, 7.2, 0]) })],
  [2, 'e o pão queimou', (t, d, k) => ({ L: [lugar('padaria'), ...gente('padeiro', 0, 0.2, 0, 'triste', t, { boca: 'susto', bE: [1.2, 0.4], bD: [1.2, 0.4], inclina: 0.12 }), por('queimado', M.t(0, 3.45, 3.5)), ...[...Array(16)].map((_, i) => { const f = (t * 0.45 + i / 16) % 1; const l = i % 2 ? 1 : -1; return por('fumo', M.t(l * (1.2 + (i % 3) * 0.6 + f * 1.7) + Math.sin(f * 6 + i) * 0.3, 4.4 + f * 8, 3.6 - f * 2), M.ry(i + t), M.rx(f * 2), M.s((0.3 + f * 0.75) * Math.min(1, (1 - f) * 3))); })], c: cam(k, [-2.4, 9.6, 24], [-1, 9, 20], [0, 6.8, 1]) })],
  [3, 'A professora perdeu', (t, d, k) => ({ antes: () => lousa(0), L: [lugar('sala'), ...gente('professora', -4.6, -2.6, 0.3, 'parado', t, { boca: 'susto', bE: [0, 2.6], bD: [0, 2.6], ginga: 0.04 * Math.sin(t * 6) }), ...ALUNOS(t)], c: cam(k, [1, 12, 29], [0, 11.6, 26], [0, 7.6, -5]) })],
  [3, 'e a lousa apagou', (t, d, k) => ({ antes: () => lousa(suave(0.1, 0.75, k)), L: [lugar('sala'), por('apagador', M.t(-6.6 + 12.4 * suave(0.1, 0.75, k), 9.6 + 2.6 * Math.sin(k * 26), -7.9), M.rz(0.3 * Math.sin(t * 9))), ...gente('professora', -4.6, -2.4, 0.9, 'parado', t, { boca: 'susto', bE: [1.5, 0], bD: [1.3, 0.3], inclina: -0.05 }), ...ALUNOS(t, 'susto')], c: cam(k, [0, 12, 28], [0, 12, 25], [0, 7.8, -6]) })],
  [4, 'E o Sortek', (t, d, k) => { const p = mexe('parado', t, d, { ...SENTADO, x: 2.6, y: 0.3, z: -1.7, giro: -0.6, pE: -1.25, pD: -1.25 }), e = pulso(0.1, 0.6, d - 0.7, d - 0.1, t); p.bE = [0, 0.3 + 2.3 * e]; p.bD = [0, 0.3 + 2.3 * e]; p.ergueE = p.ergueD = e; p.pisca = Math.max(p.pisca, 0.95 * (1 - suave(0.5, 0.9, t))); p.boca = 0.7 * e; p.aflito = 0; return { L: [lugar('quarto'), MANHA(), ...sortek(p, t, { coroa: false })], c: cam(k, [-5, 11, 27], [-3.4, 11, 24], [0.6, 7.6, -2]) }; }],
  [4, 'olhou no espelho', (t, d, k) => { const s = suave(0.35, 0.55, k), p = mexe('parado', t, d, { susto: s, aflito: 0.4 + 0.7 * s, boca: 0.75 * s, sorriso: 1 - 0.35 * s }); Object.assign(p, MAOS(s)); if (s > 0.4) p.labio = 'susto'; p.cab = [0, 0, 0.06 * Math.sin(t * 20) * s]; const L = sortek(p, t, { coroa: false }); return { L: [lugar('espelho'), ...L.map(x => ({ ...x, m: M.mul(M.t(0, 0, -4.2), x.m) })), ...L.map(x => ({ ...x, m: M.de(M.t(4.6, -2.2, 6.4), M.ry(PI), x.m) }))], c: cam(k, [-5, 11.5, 27], [-3.6, 11.5, 23], [0.2, 8.4, 0], [-0.2, 8.6, -3]) }; }],
  [5, 'Sem ela', (t, d, k) => ({ L: [...rua(t), ...sortek(mexe('triste', t, d, { vento: 0, labio: 'triste' }), t, { coroa: false, trevo: 'apagado' })], c: cam(k, [2.4, 7, 24], [1, 8, 17], [0, 7.8, 0], [0, 8.4, 0]) })],
  [5, 'e todo mundo na rua', (t, d, k) => ({ L: [...rua(t), ...povo(t, [[-5.6, -2.4], [-3.0, -5.4], [3.0, -5.4], [5.6, -2.4], [-6.8, -7.4], [6.6, -7.4], [0, -8.6]], 'apontar', 'riso', [0, 2]), ...sortek(mexe('triste', t, d, { vento: 0, z: 1.5, labio: 'triste' }), t, { coroa: false, trevo: 'apagado' })], c: cam(k, [-3, 10.5, 30], [2, 10, 27], [0, 7.8, -1]) })],
  [6, 'Na escola', (t, d, k) => ({ letreiro: 'ESCOLA', L: [...rua(t), { ...lugar('escola'), m: M.de(M.t(0, 0, 0), M.s(1.34)) }, lugar('patio'), ...sortek(mexe('triste', t, d, { ...SENTADO, pE: -1.2, pD: -1.2, giro: 0.5, y: -0.7, z: 0.4, x: 0, vento: 0, labio: 'triste' }), t, { coroa: false }), ...['crianca1', 'crianca2', 'crianca3', 'crianca4'].flatMap((c, i) => gente(c, [-7.4, -5.2, 5.4, 7.6][i], [-3.6, -5, -5, -3.6][i], [1.2, -0.9, 0.9, -1.2][i], 'parado', t, { boca: 'riso', coroa: i }))], c: cam(k, [2, 8.4, 33], [0.6, 7.6, 27], [0, 8.6, 0], [0, 8, 0]) })],
  [7, 'No futebol', (t, d, k) => { const J = [[-5.6, -4.4], [4.8, -7], [5.6, 0.6], [-5.2, 1.6]], n = Math.floor(t / 0.75), f = (t / 0.75) % 1, a = J[n % 4], b = J[(n + 1) % 4], p = mexe('triste', t, d, { x: 0, z: 0, vento: 0.05, labio: 'triste' }), u = pulso(0.3, 0.7, d * 0.45, d * 0.55, t); p.bD = [0, 0.2 + u * (2.4 + 0.25 * Math.sin(t * 12))]; p.ergueD = u; p.cab[0] *= 1 - u; p.olhar[1] *= 1 - u; p.giro = 0.35 * Math.sin(t * 2); return { L: [...rua(t).filter(x => x.peca !== W.grama), lugar('campinho'), ...['jogador', 'crianca2', 'crianca1', 'crianca4'].flatMap((c, i) => gente(c, J[i][0], J[i][1], Math.atan2(-J[i][0], -J[i][1]) * (i > 1 ? 0.5 : 0.6), 'parado', t, { boca: 'riso', coroa: i + 1, pD: n % 4 === i ? -0.9 * Math.sin(f * PI) : 0 })), por('bola', M.t(mix(a[0], b[0], f), 1 + 26 * f * (1 - f) * 2.4, mix(a[1], b[1], f) + 1), M.rx(-t * 7)), ...sortek(p, t, { coroa: false })], c: cam(k, [-3, 12.5, 36], [1.6, 11.5, 33], [0, 7, 0]) }; }],
  [8, 'Ele procurou a coroa', (t, d, k) => ({ L: [lugar('quarto'), MANHA(), por('interroga', M.t(-3.4, 14.4 + 0.3 * Math.sin(t * 4), 2), M.ry(Math.sin(t * 2) * 0.5)), ...sortek(mexe('parado', t, d, { x: -3.4, z: 2, giro: 0.9 * Math.sin(t * 3.2), aflito: 1, labio: 'triste', olhar: [0.9 * Math.sin(t * 5), 0], bE: [-0.6, 0.5], bD: [-0.6, 0.5] }), t, { coroa: false })], c: cam(k, [0, 10.5, 30], [-1.4, 10, 27], [-2.6, 8.6, 0]) })],
  [8, 'debaixo da cama', (t, d, k) => ({ sol: CONTRA.map((v, i) => i === 1 ? 0.7 : -v), L: [lugar('sobcama'), ...sortek(mexe('parado', t, d, { y: -2.9, z: 3.4, x: 0.8 * Math.sin(t * 3), giro: PI + 0.25 * Math.sin(t * 5), inclina: 0.62, pE: 1.3, pD: 1.3, bE: [-0.9, 0.25], bD: [-0.9, 0.25], pisca: 0, cab: [-0.5, 0.2 * Math.sin(t * 6), 0.18], olhar: [0.9 * Math.sin(t * 7), -0.3], aflito: 1, labio: 'triste' }), t, { coroa: false })], c: cam(k, [-1.4, 3.4, -17], [0.8, 3.2, -15], [0, 4.6, 0]) })],
  [8, 'dentro da mochila', (t, d, k) => ({ L: [lugar('quarto'), MANHA(), por('mochila', M.t(0, 0, 4.4), M.rz(0.06 * Math.sin(t * 14))), ...[...Array(7)].map((_, i) => { const f = (t * 1.1 + i / 7) % 1; return por(i % 3 ? 'carta' : 'livro', M.t((i % 2 ? 1 : -1) * (0.8 + (3.4 + i * 0.45) * Math.min(1, f * 1.6)), 4.6 + 15 * f * (1 - f) * 1.3 - 2 * f, 4.4 + (i % 3) * 0.5), M.rx(t * 6 + i), M.rz(t * 5 + i), M.s(Math.min(1, f * 5))); }), ...sortek(mexe('agachar', t + 1, d, { z: 0.4, labio: 'triste' }), t, { coroa: false })], c: cam(k, [2.4, 11, 29], [1.2, 10.4, 26], [0, 7, 1]) })],
  [8, 'até no telhado', (t, d, k) => ({ L: [...ceu(t), lugar('telhadoalto'), ...sortek(mexe('parado', t, d, { y: 4.3, z: 1.8, abre: 0.42, giro: 0.7 * Math.sin(t * 2.4), aflito: 1, labio: 'triste', vento: 0.5, bE: [-2.35, 0.42], bD: [0, 1.0 + 0.15 * Math.sin(t * 7)], ginga: 0.05 * Math.sin(t * 6) }), t, { coroa: false })], c: cam(k, [-7, 15, 31], [-3, 14, 29], [0, 9.6, 0]) })],
  [9, 'Aí o carteiro', (t, d, k) => ({ L: [...rua(t), ...CARTEIRO(t, 0, -1.2, 0, { bE: [0.9, 0.5], bD: [0.9, 0.5] })], c: cam(k, [-3, 10, 24], [-0.6, 9, 19], [0, 5.6, 1]) })],
  [9, 'avisou coroa perdida', (t, d, k) => ({ L: [...rua(t), ...CARTEIRO(t, 3.7, -1.4, -0.5, { bD: [1.4 + 0.12 * Math.sin(t * 6), 0], bE: [0.1, 0.2], boca: Math.sin(t * 13) > 0 ? 'susto' : 'sorriso' }), ...sortek(mexe('parado', t, d, { x: -3.6, z: 0, giro: 0.6, aflito: 1, labio: 'triste', olhar: [0.6, 0.1] }), t, { coroa: false })], c: cam(k, [2, 9.4, 38], [0, 9.4, 34], [0, 7, 0]) })],
  [10, 'Sortek tentou atravessar', (t, d, k) => { const x = mix(-17, 21, lim((t - d * 0.2) / (d * 0.72), 0, 1)), s = suave(d * 0.32, d * 0.44, t), j = lim((t - d * 0.36) / 0.6, 0, 1), alto = 4 * j * (1 - j), p = mexe('parado', t, d, { z: 1.2 - 4.4 * s, y: alto * 2.4, susto: s, labio: s > 0.3 ? 'susto' : null, aflito: 1, sobe: alto * 0.4 }); p.bE = [0, 0.3 + 1.9 * s]; p.bD = [0, 0.3 + 1.9 * s]; p.ergueE = p.ergueD = s; return { L: [...rua(t), por('pipoca', M.t(x, 0.15 * Math.abs(Math.sin(t * 14)), 3.0), M.rz(-0.07)), ...[...Array(22)].map((_, i) => { const f = (t * 0.9 + i / 22) % 1; return por('graozinho', M.t(x - 2 - f * 9, 6 + 9 * f * (1 - f) * 2 - 5 * f + Math.sin(i * 5), 3 + Math.sin(i * 3) * 1.6), M.rx(t * 5 + i), M.s(1.2)); }), ...sortek(p, t, { coroa: false })], c: cam(k, [2, 11, 35], [-1, 11, 32], [0, 7, 0]) }; }],
  [10, 'Tentou comprar um picolé', (t, d, k) => { const m = lim((t - d * 0.3) / (d * 0.5), 0, 1), x = mix(-1.4, 3.6, m), y = m < 0.92 ? 0.72 + Math.abs(Math.sin(m * 9)) * 1.6 * (1 - m) : mix(0.72, -0.8, (m - 0.92) / 0.08), p = mexe('agachar', t * 1.2, d, { x: -2.6, z: 0, giro: 0.5, aflito: 1.1, susto: m > 0.9 ? 0.8 : 0, labio: m > 0.9 ? 'susto' : 'triste' }); p.bD = [-1.3, 0.1]; return { L: [...rua(t), por('carrinho', M.t(3.4, 0, -5.4), M.ry(-0.25)), por('grade', M.t(3.7, 0.02, 3.6)), ...(m < 1 ? [por('moeda', M.t(x, y, 3.6), M.rz(-m * 14), M.s(1.15))] : []), ...sortek(p, t, { coroa: false })], c: cam(k, [2.4, 11, 31], [1.8, 10.4, 27], [0.3, 5.0, 0], [0.5, 4.2, 1]) }; }],
  [10, 'Todo mundo ria mais ainda', (t, d, k) => ({ L: [...rua(t), ...povo(t, [[-5.0, 1.6], [-2.6, -4.4], [2.6, -4.4], [5.0, 1.6], [-6.2, -5.6], [6.2, -5.6], [0, -7.4]], 'apontar', 'riso', [0, 1.5]), ...sortek(mexe('triste', t, d, { vento: 0, z: 0, labio: 'triste', bE: [-0.4, -0.2], bD: [-0.4, -0.2] }), t, { coroa: false, trevo: 'apagado' })], c: cam(k, [2, 16, 28], [-1, 13, 23], [0, 6.6, -1]) })],
  [11, 'Foi então que ele viu', (t, d, k) => ({ L: [...RIO(t, mix(-1.5, -1.1, k)), ...gente('lili', 0.4, -17.4, 0, 'gritar', t, { boca: 'susto', coroa: 1 })], c: cam(k, [2.6, 7, 8], [1.2, 5.6, -2], [0, 5, -17], [0.3, 4.6, -17.4]) })],
  [11, 'com a água subindo', (t, d, k) => ({ L: [...RIO(t, mix(-1.2, -0.45, k)), por('tabua', M.t(mix(-6, 7, k), mix(-0.8, -0.1, k) + 0.15 * Math.sin(t * 5), -5.5), M.ry(0.4 + t * 0.9), M.rz(0.12 * Math.sin(t * 4))), ...gente('lili', 0.4, -17.4, 0, 'gritar', t, { boca: 'susto', coroa: 1 })], c: cam(k, [6, 13, 13], [3, 12, 10], [-1, 1.5, -9]) })],
  [12, 'Ninguém queria atravessar', (t, d, k) => ({ placa: 'PROIBIDO SEM COROA', sol: CONTRA, L: [...RIO(t, -0.6), por('cartaz', M.t(4.4, 0, 5.2), M.ry(PI), M.s(0.66)), ...povo(t, MARGEM, 'triste', 'triste', [0, -17]), ...sortek(mexe('parado', t, d, { x: -2.6, z: 5.2, giro: PI, aflito: 1.1, labio: 'triste' }), t, { coroa: false })], c: cam(k, [-2, 9, -30], [0.6, 8.6, -27], [0.8, 6.6, 6]) })],
  [13, 'O Sortek amarrou', (t, d, k) => { const s = suave(0.25, 0.55, k), p = mexe('parado', t, d, { x: 0.6, z: 5.4, giro: PI, aflito: 0.5, sorriso: 0.6, olhar: [0, -0.6 * (1 - s)] }); p.bE = [-0.75 * (1 - s) + 0.12 * Math.sin(t * 9) * (1 - s), -0.3 * (1 - s) + 0.2 * s]; p.bD = [-0.75 * (1 - s) - 0.12 * Math.sin(t * 9) * (1 - s), -0.3 * (1 - s) + 0.2 * s]; p.cab[0] = 0.22 * (1 - s) - 0.08 * s; p.achata = 1 + 0.03 * Math.sin(suave(0.6, 1, k) * PI); return { sol: CONTRA, L: [...RIO(t, -0.6), ...povo(t, MARGEM, 'parado', 'susto', [0, -17]), ...sortek(p, t, { coroa: false, capa: 'cintura' })], c: cam(k, [-1.6, 6, -17], [1.6, 7.6, -20], [0.4, 5.0, 5.4], [0.6, 6.6, 5.4]) }; }],
  [13, 'e atravessou pulando', (t, d, k) => { const p = pular(t, d, false); return { sol: CONTRA, L: [...RIO(t, -0.55), ...povo(t, MARGEM, 'parado', 'susto', [0, -17]), ...sortek(p, t, { coroa: false, capa: 'cintura' })], c: cam(k, [3, 10, -29], [0.6, 9.6, -42], [0, 5.6, 2], [0, 6.4, -16]) }; }],
  [14, 'Ele pegou a Lili', (t, d, k) => { const p = mexe('carregar', t, d, { x: 0, z: -17.4, y: 0, giro: 0, pE: 0, pD: 0, ginga: 0 }); p.boca = 0.5; p.aflito = 0; return { L: [...RIO(t, -0.45), ...sortek(p, t, { coroa: false, capa: 'cintura' }), ...colo(p)], c: cam(k, [2.6, 9, 10], [0.6, 8.6, 7], [-0.6, 7, -17.4]) }; }],
  [14, 'e voltou pelo mesmo', (t, d, k) => { const p = pular(t, d * 1.02, true); return { L: [...RIO(t, -0.4), ...povo(t, [[-6.4, 6.4], [-8.4, 9.2], [6.6, 6.4], [8.6, 9.2]], 'parado', 'susto', [0, -8]), ...sortek(p, t, { coroa: false, capa: 'cintura' }), ...colo(p)], c: cam(k, [4, 12, 23], [1, 11.6, 33], [-0.6, 5, -13], [-0.6, 6.6, 3]) }; }],
  [15, 'Quando pisou na margem', (t, d, k) => { const s = suave(0.12, 0.4, k), p = mexe('parado', t, d, { x: 0, z: 6.4, giro: 0, olhar: [0, -0.8 * s], cab: [0.2 * s, 0, 0], susto: 0.6 * s, vento: 0.25 * s, sobe: 0.3 * s, aflito: 0.4 }); p.bE = [0, 0.3 + 0.55 * s]; p.bD = [0, 0.3 + 0.55 * s]; return { L: [...RIO(t, -0.5), ...sortek(p, t, { coroa: false, trevo: s > 0.02 ? 'aceso' : 'apagado', tam: 0.65 + 0.7 * s }), ...gente('lili', 6.0, 6.0, -0.8, 'aplaudir', t, { boca: 'riso', coroa: 1 }), ...[...Array(12)].map((_, i) => { const a = i / 12 * 2 * PI + t * 1.1, r = 2.6 + 1.6 * Math.sin(t * 2 + i); return por('brilho', M.t(Math.cos(a) * r, 8 + Math.sin(a) * r, 7.6), M.rz(t * 2 + i), M.s(0.24 * s)); })], c: cam(k, [-2, 8.4, 36], [0.6, 8.4, 34], [1.8, 7.2, 6.4]) }; }],
  [16, 'O carteiro abriu', (t, d, k) => { const s = suave(0.45, 0.75, k), p = mexe('parado', t, d, { x: -3.8, z: 0, giro: 0.6, olhar: [0.6, 0.2 * s], aflito: 0.3 }), L = sortek(p, t, { trevo: 'aceso', tam: 0.9 }), i = L.findIndex(x => x.peca === S.coroa); L[i] = { ...L[i], m: M.de(M.t(mix(2.6, 1.6, s), mix(3.4, 8.2, s), 2.6), M.rz(0.1), M.ry(-0.2)) }; return { L: [...rua(t), ...CARTEIRO(t, 3.7, -1.4, -0.4, { bE: [0.9 + 1.0 * s, 0.1], bD: [0.9 + 0.6 * s, 0.1] }), ...L], c: cam(k, [3, 9.6, 38], [0.6, 9.4, 34], [0, 7.2, 0]) }; }],
  [16, 'e colocou na cabeça', (t, d, k) => { const s = suave(0.1, 0.55, Math.min(1, t / 1.6)), p = mexe('parado', t, d, { x: -1.6, z: 0, giro: 0.25, aflito: 0.1, olhar: [0.3, 1 - s] }), L = sortek(p, t, { trevo: 'aceso', tam: 0.9 }), i = L.findIndex(x => x.peca === S.coroa); L[i] = { ...L[i], m: M.mul(M.t(0.8 * (1 - s), 3.4 * (1 - s), 0), L[i].m) }; return { L: [...rua(t), ...gente('carteiro', 4.6, -2, -0.6, 'parado', t, { bE: [2.5 - 1.3 * suave(1.6, 2.3, t), -0.25], bD: [0.2, 0.2], boca: t > 1.7 && Math.sin(t * 13) > 0 ? 'susto' : 'sorriso' }), ...gente('lili', -6.0, 1.4, 0.6, 'aplaudir', t, { boca: 'riso', coroa: 1 }), ...L], c: cam(k, [-1.6, 9, 34], [0.6, 9, 30], [0.2, 7.8, 0]) }; }],
  [16, 'mas você provou', (t, d, k) => { const p = mexe('parado', t, d, { x: -1.6, z: 0, giro: 0.1, aflito: -0.1, sorriso: 1.05, olhar: [0.5, -0.5] }); p.bD = [-0.5, 0.75]; return { L: [...rua(t), ...sortek(p, t, { trevo: 'aceso', tam: 0.9 }), ...gente('lili', 2.6, 1, -0.5, 'aplaudir', t, { boca: 'riso', coroa: 1 })], c: cam(k, [2.6, 8, 27], [0.6, 8.2, 24], [0, 7.4, 0]) }; }],
  [17, 'A cidade inteira aplaudiu', (t, d, k) => ({ L: [...desenharMundo(t, 0.35, NUNCA), ...povo(t, [[-5.8, -1.8], [-3.4, -5], [3.4, -5], [5.8, -1.8], [-6.6, -6.4], [6.6, -6.4], [0, -8.2]], 'aplaudir', 'riso', [0, 3]), ...gente('carteiro', -1.8, -9.6, 0, 'aplaudir', t, { boca: 'riso' }), ...sortek(mexe('feliz', t, d, { vento: 0.75 }), t, { trevo: 'aceso', tam: 0.8 })], c: cam(k, [-3.4, 5.4, 29], [2.4, 6.4, 27], [0, 8.8, 0]) })],
  [18, 'Mas naquela noite', (t, d, k) => { const s = suave(0.42, 0.52, k), p = mexe('parado', t, d, { ...SENTADO, x: 2.6, y: 0.3, z: -1.7, giro: -0.6, olhar: [-0.2, s], cab: [-0.26 * s, -0.15, 0.05], susto: s, aflito: 0.3 + 0.7 * s, pE: -1.25, pD: -1.25, labio: s > 0.4 ? 'susto' : null }), tr = Math.exp(-Math.max(0, t - d * 0.45) * 3) * (k > 0.45 ? 0.2 : 0), c = cam(k, [-2, 11, 32], [-1, 11, 29], [-0.6, 7.2, 0], [-0.6, 7.8, 0]); c.olho[1] += tr * Math.sin(t * 50); return { noite: 0.72, L: [lugar('quarto'), por('banquinho', M.t(-3.4, 0, 1.6)), { peca: S.coroa, m: M.de(M.t(-3.4, 3.9 + tr, 1.6), M.ry(0.2)) }, ...sortek(p, t, { coroa: false })], c }; }],
  [18, 'E a coroa tinha sumido', (t, d, k) => { const s = suave(0.18, 0.3, k), p = mexe('parado', t, d, { x: 2.6, z: -0.6, giro: -0.4, olhar: [-0.6, -0.6], susto: 1, aflito: 1.1, labio: 'susto', ...MAOS(s) }); return { noite: 0.72, L: [lugar('quarto'), por('banquinho', M.t(-3.4, 0, 3)), ...(k < 0.2 ? [{ peca: S.coroa, m: M.de(M.t(-3.4, 3.9, 3), M.ry(t * 14), M.s(1 - suave(0.08, 0.2, k) * 0.98)) }] : [...Array(9)].map((_, i) => { const f = lim((k - 0.2) * 2.4, 0, 1), a = i / 9 * 2 * PI; return por('brilho', M.t(-3.4 + Math.cos(a) * 3 * f, 4.8 + 1.6 * f + Math.sin(a) * 1.6 * f, 3.4), M.rz(t * 3 + i), M.s(0.55 * (1 - f) + 0.001)); })), ...sortek(p, t, { coroa: false })], c: cam(k, [-2.6, 11, 30], [-1.6, 10.4, 26], [-0.2, 7.2, 0]) }; }]
];
const ALUNOS = (t, boca = 'sorriso') => [['crianca1', -5.4], ['crianca3', 0], ['crianca2', 5.4]].flatMap(([c, x], i) => gente(c, x, 5.0, PI, 'parado', t, { boca, coroa: i + 2, y: -0.4, pE: -1.4, pD: -1.4 }));
const CARTEIRO = (t, x, z, giro, p) => [...gente('carteiro', x, z, giro, 'parado', t, p), por('caixa', M.t(x * 0.62, 0, z + 4.6), M.ry(giro * 0.5), M.s(0.9)), ...[[-1.7, 2.0, 0.3, 0], [0.1, 2.3, 0.5, 1], [1.8, 2.0, 0.2, 2], [-0.8, 2.9, -0.4, 3], [1.0, 3.0, -0.3, 4]].map(([a, y, c, i]) => ({ peca: G.coroas[i], m: M.de(M.t(x * 0.62 + a, y, z + 4.6 + c), M.rz((i - 2) * 0.16), M.rx(0.15), M.s(0.85)) }))];

const limpa = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim(), FALA = EP.palavras.map(p => limpa(p[1]));
let desde = 0;
function quando(frase) { const f = limpa(frase).split(/\s+/); for (let i = desde; i <= FALA.length - f.length; i++) if (f.every((w, j) => FALA[i + j] === w)) { desde = i + 1; return EP.palavras[i][0]; } throw new Error('Frase fora da narração ou da ordem: ' + frase); }
const C = TOMADAS.map(([cena, frase, faz]) => ({ cena, frase, faz, ini: quando(frase) })); C[0].ini = 0;
C.forEach((c, i) => { c.i = i; c.fim = i + 1 < C.length ? C[i + 1].ini : EP.duracao; c.dur = c.fim - c.ini; });
function montar(c, t) {
  CENA = c.cena;
  const r = c.faz(t, c.dur, lim(t / c.dur, 0, 1)), sol = V.norm(r.sol || [-0.62, 1.0, 0.72]); DIR_SOL.forEach((_, i) => { DIR_SOL[i] = sol[i]; }); NOITE = r.noite || 0;
  if (r.antes) r.antes(); else if (c.placas !== true) { pintarPlacas(r.letreiro || null, r.placa || null); }
  c.placas = !r.antes; r.c.olho[1] += 0.08 * Math.sin(t * 0.9); return { lista: r.L, cam: r.c };
}

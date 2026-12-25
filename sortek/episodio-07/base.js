'use strict';
/* Base dos episódios feitos à mão: gente, lugares, objetos e ajudas de cena, vindos do episódio 01.
   Cada tomada começa quando a narração chega na frase indicada em TOMADAS (cenas.js). */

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
  if (o.chapeu === 'cartola') { b.mat(o.corChapeu, TECIDO, 0.3).em(M.t(0, 7.2, 0), q => q.cil(2.2, 2.2, 0.22, 24)).em(M.t(0, 7.35, 0), q => q.cil(1.45, 1.6, 2.4, 24)); b.mat(0x7a35b8, TECIDO, 0.3).em(M.t(0, 7.45, 0), q => q.cil(1.5, 1.52, 0.5, 24)).mat(0xf7c414, PLASTICO, 0.8).bola(0, 7.75, 1.5, 0.3, 0.3, 0.12, 12); }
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
  if (p.trevo) o.push({ peca: p.trevo === 'apagado' ? G.apagado : G.brilho, m: M.de(C, M.t(0, 2.5, 1.15), M.s(p.trevo === 'apagado' ? 1 : 0.62)) });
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
  if (op.trevo === 'apagado') L.push({ peca: G.apagado, m: M.de(tr, M.t(0, 3.5, 1.85)) });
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

// ---------- desde o episódio 04 ----------
const hd = (x, z, esc = 1, y = 0) => [x, y + 9.9 * esc, z], semS = L => L.map(d => ({ ...d, semSombra: true })), semGrama = t => rua(t).filter(d => d.peca !== W.grama);
const PREDIO = () => ({ peca: G.lugar.escola, m: M.s(1.34), fixa: true }), QUARTO = () => [lugar('quarto'), { peca: G.piso, m: I, fixa: true }];
const FUNDO = [[-6.4, -3.4], [-3.6, -6.2], [3.6, -6.2], [6.4, -3.4], [-6.8, -7.4], [6.8, -7.4]], fala = t => Math.sin(t * 13) > 0 ? 'susto' : 'sorriso';
function turma(t, lugares, ato, boca, foco, extra = {}) { return lugares.flatMap(([x, z], i) => pessoa(POVO[i % 8], x, z, Math.atan2(foco[0] - x, foco[1] - z), { ...atuar('', ato, t, i * 1.7), boca, ...extra })); }
const passo = (t, v = 8, a = 0.55) => { const s = Math.sin(t * v) * a; return { pE: s, pD: -s, bE: [-s, 0.12], bD: [s, 0.12], y: -0.35 * Math.abs(s) }; };
const anda = (tipo, x, z, giro, t, extra = {}) => pessoa(tipo, x, z, giro, { boca: 'sorriso', ...passo(t + x * 0), ...extra });
const chove = t => { const y = (t * 27) % 24; return [0, 24].map(k => ({ peca: G.gotas, m: M.t(0, k - y, 0), semSombra: true })); };
function naCoroa(L, peca, tam, t) { const m = L.find(d => d.peca === S.coroa).m; return [...L, { peca, m: M.de(m, M.t(-0.02, 0.72, 1.8), M.rz(0.08 * Math.sin(t * 3)), M.s(tam)), semSombra: true }]; }
const estouro = (x, y, z, f, t, n = 9, r = 3) => [...Array(n)].map((_, i) => { const a = i / n * 2 * PI; return por('brilho', M.t(x + Math.cos(a) * r * f, y + Math.sin(a) * r * 0.7 * f, z), M.rz(t * 3 + i), M.s(f > 0 && f < 1 ? 0.5 * (1 - f) + 0.001 : 0.001)); });
function montarComuns() {
  const faz = (n, f) => { const b = new Malha(); f(b); G[n] = b.gpu(); }, r = semente(9);
  faz('piso', b => { for (let i = 0; i < 20; i++) b.mat(i % 2 ? 0xb8743a : 0xa86832, MADEIRA, 0.15).cx(-14.25 + i * 1.5, -0.3, 23, 1.46, 0.6, 20.1, 0.03); });
  faz('gotas', b => { b.mat(0xbfe4ff, PLASTICO, 0.6, 0, 0.5); for (let i = 0; i < 260; i++) b.cx(-12 + r() * 24, r() * 24, -9 + r() * 21, 0.05, 1.0, 0.05, 0.01); });
  faz('bilhete', b => b.mat(0xffffff, CARTAZ, 0.05, 0, 0.3).caixa(6, 3, 0.4, 0.05));
  // marcador da regra dentro do cenário: anel tracejado no chão e seta que pula
  faz('anel', b => { b.mat(0xffe03a, PLASTICO, 0.3, 0, 1.1); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * PI; b.em(M.de(M.ry(a), M.t(0, 0.16, 3.1)), q => q.caixa(0.85, 0.1, 0.34, 0.04)); } });
  faz('seta', b => b.mat(0xffe03a, PLASTICO, 0.3, 0, 0.9).chapa([[-0.45, 1.6], [-0.45, 0], [-1.15, 0], [0, -1.35], [1.15, 0], [0.45, 0], [0.45, 1.6]].reverse(), 0.4));
  // sombra do Sortek: recorte escuro que anda sozinho
  const ESC = 0x140d26, f = (b, x, y, w, h) => b.cx(x, y, 0, w, h, 0.08, 0.02);
  faz('sbCorpo', b => { b.mat(ESC, TERRA, 0); f(b, 0, 6.2, 3.5, 4.2); f(b, 0, 9.9, 3.3, 3.0); f(b, 0, 11.4, 2.9, 0.7); b.chapa([[-2.1, 8.4], [-2.9, 3.0], [2.9, 3.0], [2.1, 8.4]], 0.06); b.chapa([[-1.5, 11.6], [-1.8, 13.4], [-0.9, 12.6], [0, 13.8], [0.9, 12.6], [1.8, 13.4], [1.5, 11.6]].reverse(), 0.06); for (const s of [-1, 1]) { f(b, s * 1.9, 10.6, 0.8, 0.5); f(b, s * 1.95, 9.8, 0.6, 0.5); } });
  faz('sbBraco', b => f(b.mat(ESC, TERRA, 0), 0, -1.9, 1.35, 4.4)); faz('sbPerna', b => { f(b.mat(ESC, TERRA, 0), 0, -1.8, 1.6, 4.0); f(b, 0, -3.8, 1.9, 0.9); });
  montarNovos(faz);
  faz('sbOlhos', b => { b.mat(0xffffff, PLASTICO, 0.2, 0, 1.4); for (const s of [-1, 1]) b.bola(s * 0.7, 10, 0.1, 0.32, 0.5, 0.06, 14); });
}
const NOCHAO = (x, z, a = 0, s = 1) => M.de(M.t(x, 0.16, z), M.ry(a), M.rx(-PI / 2), M.s(s));
function silhueta(B, p = {}) { const o = [['sbCorpo', B], ['sbBraco', M.de(B, M.t(-2.1, 7.9, 0), M.rz(-(p.bE ?? 0.3)))], ['sbBraco', M.de(B, M.t(2.1, 7.9, 0), M.rz(p.bD ?? 0.3))], ['sbPerna', M.de(B, M.t(-0.9, 4.2, 0), M.rz(p.pE || 0))], ['sbPerna', M.de(B, M.t(0.9, 4.2, 0), M.rz(p.pD || 0))]]; if (p.olhos) o.push(['sbOlhos', B]); return o.map(([n, m]) => ({ peca: G[n], m, semSombra: true })); }
const corre = (t, v = 11) => ({ pE: 0.5 * Math.sin(t * v), pD: 0.5 * Math.sin(t * v + 0.6), bE: 1.6 + 0.6 * Math.sin(t * v), bD: 1.6 - 0.6 * Math.sin(t * v) });
const alerta = (t, x, y, z, s = 1) => ({ ...por('seta', M.t(x, y + 0.5 * Math.abs(Math.sin(t * 5)), z), M.s(s)), semSombra: true }), anel = (t, x, z, s = 1) => ({ ...por('anel', M.t(x, 0, z), M.ry(t * 0.9), M.s(s, 1, s)), semSombra: true });

// ---------- desde o episódio 07 ----------
function montarNovos(faz) {
  const talo = (b, c) => b.mat(c, FOLHA, 0.1).curva([0, 0, 0], [0.12, 1, 0], [0, 2, 0], 6, () => [0.12, 0.12], 7);
  faz('trevoV', b => { talo(b, 0x3f9a24); b.mat(0, FOLHA, 0.3, 0, 0.12).em(M.t(0, 2.6, 0.1), q => q.trevo(4, 1.0, 0.22, 20, 0x2f9e2c, 0x78d84c, false)); });
  faz('trevoM', b => { b.mat(0x7a6a30, FOLHA, 0.05).curva([0, 0, 0], [0.1, 2.2, 0], [1.1, 1.3, 0.1], 8, () => [0.1, 0.1], 7); b.mat(0, FOLHA, 0.05).em(M.de(M.t(1.3, 0.85, 0.2), M.rz(-2.4), M.s(0.72)), q => q.trevo(4, 1.0, 0.16, 18, 0x7d6420, 0xb59a44, false)); });
  faz('flor', b => { talo(b, 0x3f9a24); flor3d(b, 0, 2.3, 0.1, 0.8, 0xff8fb8, 0.15); }); faz('flor1', b => { talo(b, 0x3f9a24); flor3d(b, 0, 2.3, 0.1, 0.8, 0xffd23c, 0.15); });
  faz('botao', b => { talo(b, 0x3f9a24); b.mat(0xd06a90, PLASTICO, 0.1).bola(0, 2.3, 0, 0.36, 0.6, 0.36, 10); });
  faz('fiop', b => b.mat(0xffd23c, PLASTICO, 0.7, 0, 1.3).cx(0.5, 0, 0, 1.04, 1, 1, 0.1));
  faz('pingo', b => b.mat(0x8fdcff, PLASTICO, 0.8, 0, 0.6).bola(0, 0, 0, 0.1, 0.36, 0.1, 7));
  faz('lagrima', b => b.mat(0x6fd0ff, PLASTICO, 0.9, 0, 0.5).bola(0, 0, 0, 0.2, 0.3, 0.2, 8));
  faz('faisca', b => b.mat(0xffe680, PLASTICO, 0.3, 0, 2).cx(0, 0, 0, 1, 0.22, 0.12, 0.03).cx(0, 0, 0, 0.22, 1, 0.12, 0.03));
  faz('capinha', b => b.mat(AMARELO, CAPA, 0.08).pano(20, 12, (u, v) => { const a = PI + u * PI, x = Math.cos(a), z = Math.sin(a); return [x * (0.5 + 2.0 * v), 0.5 - 0.3 * v * v - 3.2 * Math.pow(v, 2.2), z * (0.5 + 1.7 * v) + Math.sin(u * 22) * 0.1 * v]; }));
  faz('nota', b => { b.mat(0x9a3ae0, PLASTICO, 0.4, 0, 0.7).bola(-0.3, 0, 0, 0.42, 0.32, 0.18, 12).cx(0.05, 0.8, 0, 0.14, 1.7, 0.14, 0.04).em(M.de(M.t(0.4, 1.4, 0), M.rz(-0.5)), q => q.caixa(0.8, 0.24, 0.14, 0.05)); });
}
const sk = (t, d, m = {}, op) => sortek(mexe(m.acao || 'parado', t, d, m), t, op), li = (x, z, giro, p = {}) => pessoa('lili', x, z, giro, { coroa: 1, ...p });
const sem = (...a) => ({ ...por(...a), semSombra: true }), junto = (p, x, y, z, ...r) => M.de(M.t(p.x || 0, p.y || 0, p.z || 0), M.ry(p.giro || 0), M.t(x, y, z), ...r);
const SEGURA = { bE: [-1.25, -0.12], bD: [-1.25, -0.12] }, REZA = { bE: [-1.5, -0.42], bD: [-1.5, -0.42] }, JOELHO = { y: -3.2, pE: 1.45, pD: 1.45, vento: 0 }, ALEGRE = { aflito: -0.2, sorriso: 1.05 }, MEDO = { susto: 0.9, aflito: 1.1, labio: 'susto' }, DOR = { aflito: 1.1, labio: 'triste' };
// de mãos dadas: Sortek à esquerda, Lili à direita
const dupla = (t, d, s = {}, l = {}) => { const x = s.x ?? -2.2, z = s.z || 0; return [...sk(t, d, { x, z, giro: 0.08, bD: [0, 0.32], ...s }), ...li(x + 6.2, z + 0.4, -0.12, { bE: [0, 0.9], ...l })]; };
const pulinho = (t, a = 0.8, v = 7) => a * Math.abs(Math.sin(t * v)), CHORA = t => ({ boca: 'triste', bE: [1.7 + 0.15 * Math.sin(t * 9), -0.35], bD: [1.7 - 0.15 * Math.sin(t * 9), -0.35], ginga: 0.03 * Math.sin(t * 9) });
const lagrimas = (t, x, y, z, s = 1) => [0, 1, 2, 3].map(i => { const f = (t * 0.9 + i / 4) % 1, l = i % 2 ? 1 : -1; return sem('lagrima', M.t(x + l * (0.8 + f * 0.7) * s, y - 2.4 * f * f * s, z + 1.5 * s), M.s(s)); });
const trevinho = (x, y, z, vivo, s = 1, a = 0) => vivo > 0.5 ? por('trevoV', M.t(x, y, z), M.ry(a), M.rz((1 - vivo) * 1.3), M.s(s * (0.7 + 0.3 * vivo))) : por('trevoM', M.t(x, y, z), M.ry(a), M.s(s));
const chuvinha = (x, z, y0, t, n = 12, r = 2.1) => [...Array(n)].map((_, i) => { const a = i * 2.4, q = r * (0.55 + 0.45 * ((i * 0.37) % 1)); return sem('pingo', M.t(x + Math.cos(a) * q, y0 - (t * 13 + i * 2.7) % y0, z + Math.sin(a) * q)); });
// linha brilhante entre dois pontos, passando perto de um terceiro
function fio(a, c, b, n = 12, g = 0.16, peca = 'fiop') {
  const at = k => [0, 1, 2].map(i => a[i] * (1 - k) * (1 - k) + 2 * c[i] * k * (1 - k) + b[i] * k * k), o = [];
  for (let i = 0; i < n; i++) { const p = at(i / n), q = at((i + 1) / n), d = V.sub(q, p), L = V.len(d) || 1e-4, x = V.mul(d, 1 / L), y = V.norm(V.cross(Math.abs(x[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], x)), z = V.cross(x, y); o.push({ peca: G[peca], m: [x[0] * L, x[1] * L, x[2] * L, 0, y[0] * g, y[1] * g, y[2] * g, 0, z[0] * g, z[1] * g, z[2] * g, 0, p[0], p[1], p[2], 1], semSombra: true }); } return o;
}
const notas = (t, x, y, z, n = 5) => [...Array(n)].map((_, i) => { const f = (t * 0.45 + i / n) % 1; return sem('nota', M.t(x + (i % 2 ? 1 : -1) * (0.8 + 2.6 * f) + 0.4 * Math.sin(t * 4 + i), y + 6 * f, z), M.rz(0.25 * Math.sin(t * 5 + i)), M.s(0.95 * Math.sin(PI * Math.min(1, f * 1.1 + 0.02)) + 0.001)); });
const luzes = (t, n, x, y, z, r, h) => [...Array(n)].map((_, i) => { const a = i * 2.4 + t * 0.9; return sem('faisca', M.t(x + Math.cos(a) * r * (0.4 + 0.6 * ((i * 0.31) % 1)), y + ((i * 1.7 + t * 1.8) % h), z + Math.sin(a) * r * 0.7), M.rz(t * 2 + i), M.s(0.35 + 0.35 * Math.abs(Math.sin(t * 5 + i)))); });
function escreve(letreiro, linhas, fundo, tinta) { // papel com texto próprio (material CARTAZ)
  pintarPlacas(letreiro, null); const g = telaPlaca.getContext('2d'); g.fillStyle = fundo; g.fillRect(0, 512, 1024, 512); g.fillStyle = tinta; g.textAlign = 'center'; g.textBaseline = 'middle'; const T = linhas.length > 2 ? 118 : 160; g.font = `900 ${T}px "Arial Black", Arial, sans-serif`; linhas.forEach((l, i) => g.fillText(l, 512, 768 + (i - (linhas.length - 1) / 2) * T * 1.15, 940)); subirPlaca(telaPlaca);
}

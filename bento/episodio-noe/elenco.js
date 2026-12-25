'use strict';
/* Secundários em blocos, no mesmo traço da ficha aprovada (olhos ovais, sorriso de meia-lua, faixa na diagonal),
   incluindo Bento e Jesus (mesmo molde de todos), com roupas da Babilônia; os leões mansos, o anjo, o gatinho do quintal. As cores e os traços do Bento e do
   Jesus vêm da ficha aprovada com bigode. */
const G = { gente: {}, boca: {}, lugar: {}, coisa: {} };
const PRETO = 0x14110f;
const peca = f => { const b = new Malha(); f(b); return b.gpu(); };

const TIPOS = {
  // Bento: menino de cabelo espetado, colete azul-petroleo com tres botoes, manga clara, bermuda e sapato marrom
  bento:   { manto: 0x0f858c, manga: 0xe9ddc2, bermuda: 0xd6ac66, pele: 0xdc9d66, cabelo: 0x55301e, espetos: 1, botoes: 1, esc: 0.84 },
  // Jesus: tunica branca, faixa vermelha na diagonal, cinto, bigode juntando na barba e aureola dourada
  jesus:   { manto: 0xeadcba, faixa: 0xbc1820, cinto: 0x70411d, pele: 0xdc9d66, cabelo: 0x55301e, barba: 0x55301e, aureola: 1, nuca: 1, esc: 1.02 },
  daniel:  { manto: 0x1f6fd0, faixa: 0xf2b91f, pele: 0xd99a62, cabelo: 0x4a2a18, barba: 0x5c3a22, gorro: 0xf4ead2 },
  rei:     { manto: 0x6a2bb0, faixa: 0xf2b91f, pele: 0xc98a58, cabelo: 0x1d1410, barba: 0x1d1410, coroa: 1, capa: 0xc4232c, esc: 1.04 },
  inveja1: { manto: 0xe0641c, faixa: 0x16566e, pele: 0xc58250, cabelo: 0x2b170c, barba: 0x2b170c, turbante: 0x8c1f30, bravo: 1 },
  inveja2: { manto: 0x138a86, faixa: 0x7a4a1c, pele: 0x9a5c38, cabelo: 0x17100c, barba: 0x17100c, turbante: 0xe0a21c, bravo: 1, esc: 1.03 },
  inveja3: { manto: 0x6f7a22, faixa: 0x4a2c14, pele: 0xd9a06a, cabelo: 0x3a2414, barba: 0xd8cfba, turbante: 0x2d4f9a, bravo: 1, esc: 0.96 },
  guarda:  { manto: 0xb03022, faixa: 0xc9a14a, pele: 0xb06f45, cabelo: 0x17100c, barba: 0x17100c, elmo: 1, curto: 1 },
  servo:   { manto: 0x2f9e55, faixa: 0xf4ead2, pele: 0xd99a62, cabelo: 0x2b170c, esc: 0.9 },
  anjo:    { manto: 0xfbfbff, faixa: 0xffcf2e, pele: 0xf2c59a, cabelo: 0xf0b93a, luz: 0.55, asas: 1, esc: 1.12 }
};
const ALT_Q = 4.1;
function montarPessoa(o) {
  const L = o.luz || 0;
  const corpo = peca(b => {
    b.mat(o.manto, TECIDO, 0.12, 0, L).cx(0, 2.0, 0, 3.4, 3.9, 1.9, 0.14, 2);
    if (o.faixa) { b.mat(o.faixa, PLASTICO, 0.35, 0, L).em(M.de(M.t(0, 2.0, 0), M.rz(-0.68)), q => q.caixa(0.6, 4.5, 2.06, 0.06, 1));
      b.mat(o.cinto || o.faixa, MADEIRA, 0.2, 0, L).cx(0, 0.25, 0, 3.52, 0.34, 2.02, 0.05, 1); }
    if (o.botoes) { b.mat(0xf1e6cc, TECIDO, 0.1).em(M.t(0, 0, 0.93), q => q.chapa([[-0.62, 3.97], [0.62, 3.97], [0, 3.05]], 0.08, 0.02)); for (const [y, c] of [[2.6, 0xe4541c], [1.75, 0x2b3f47], [0.9, 0xe4541c]]) b.mat(c, PLASTICO, 0.6).bola(0, y, 0.98, 0.17, 0.17, 0.08, 12); b.mat(0x0a656b, TECIDO, 0.1).cx(0, 1.55, 0.96, 0.09, 3.0, 0.05, 0.02, 1).cx(0, 0.14, 0, 3.46, 0.22, 1.96, 0.04, 1); }
    b.mat(o.pele, PLASTICO, 0.22).cx(0, 4.1, 0, 1.3, 0.6, 1.2, 0.1);
    if (o.capa) b.mat(o.capa, TECIDO, 0.2).em(M.t(0, 0.6, -1.15), q => q.caixa(3.9, 6.6, 0.35, 0.14, 3, p => [p[0] * (1 - p[1] / 22), p[1], p[2]]));
    if (o.asas) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) b.mat(0xffffff, PLASTICO, 0.4, 0, 0.75).em(M.de(M.t(s * (1.7 + i * 0.62), 3.7 + Math.sin(i * 0.55) * 1.25, -1.15 - i * 0.04), M.rz(s * (0.55 - i * 0.12))), q => q.caixa(0.75, 4.2 - i * 0.38, 0.28, 0.3, 3, p => [p[0], p[1] - 1.1, p[2]]));
  });
  const cabeca = peca(b => {
    const cy = 1.5; b.mat(o.pele, PLASTICO, 0.22, 0, L * 0.5).cx(0, cy, 0, 2.9, 2.7, 2.6, 0.18, 3);
    b.mat(o.cabelo, CABELO, 0.2, 0, L * 0.5).cx(0, cy + 1.25, -0.1, 3.1, 0.7, 2.85, 0.14, 2).cx(0, cy + 0.2, -1.12, 3.1, 2.6, 0.7, 0.14, 2);
    for (const s of [-1, 1]) b.cx(s * 1.48, cy + 0.35, -0.15, 0.3, 1.9, 2.2, 0.08, 1);
    if (o.espetos) { b.mat(o.cabelo, CABELO, 0.2); for (const [x, y, a, h] of [[-1.15, 1.5, 0.62, 1.15], [-0.55, 1.55, 0.3, 1.55], [0.12, 1.57, 0.02, 1.75], [0.75, 1.55, -0.34, 1.45], [1.2, 1.45, -0.7, 1.15]]) for (const z of [0.55, -0.55]) b.em(M.de(M.t(x, cy + y, z - 0.1), M.rz(a)), q => q.cil(0.46, 0, h * (z > 0 ? 1 : 0.85), 4)); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.72, cy + 1.02, 1.31), M.rz(s * 0.22)), q => q.caixa(1.35, 0.42, 0.16, 0.04, 1)); }
    if (o.nuca) { b.mat(o.cabelo, CABELO, 0.2); for (const s of [-1, 1]) b.cx(s * 1.46, cy - 0.45, -0.3, 0.42, 1.9, 1.9, 0.1, 2); b.cx(0, cy - 0.55, -1.12, 3.1, 1.7, 0.7, 0.14, 2); }
    if (o.aureola) { const P = []; for (let i = 0; i <= 28; i++) P.push([Math.cos(i / 14 * PI) * 1.15, cy + 2.45 + Math.sin(i / 14 * PI) * 0.16, -0.1 + Math.sin(i / 14 * PI) * 1.15]); b.mat(0xffc81e, PLASTICO, 0.85, 0, 0.75).tubo(P, () => [0.17, 0.17], 8, [0, 1, 0]); }
    b.mat(PRETO, PLASTICO, 0.45); for (const s of [-1, 1]) { if (o.sono) b.curva([s * 0.55 - 0.24, cy + 0.2, 1.33], [s * 0.55, cy - 0.04, 1.36], [s * 0.55 + 0.24, cy + 0.2, 1.33], 7, () => [0.06, 0.05], 6); else b.bola(s * 0.55, cy + 0.12, 1.31, 0.17, 0.25, 0.06, 10); }
    if (o.bravo) { b.mat(o.cabelo, CABELO, 0.2); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.58, cy + 0.55, 1.34), M.rz(s * 0.36)), q => q.caixa(0.7, 0.16, 0.08, 0.03)); }
    // bigode do Jesus: cheio e emendado nas laterais da barba
    if (o.aureola) { b.mat(o.barba, CABELO, 0.2); for (const s of [-1, 1]) b.em(M.de(M.t(s * 0.47, cy - 0.45, 1.34), M.rz(-s * 0.2)), q => q.caixa(1.0, 0.36, 0.2, 0.09)); }
    if (o.barba) { b.mat(o.barba, CABELO, 0.2); for (const s of [-1, 1]) b.cx(s * 1.08, cy - 0.65, 1.18, 0.75, 1.3, 0.4, 0.1, 2).em(M.de(M.t(s * 0.4, cy - 0.45, 1.36), M.rz(-s * 0.18)), q => q.caixa(0.85, 0.2, 0.16, 0.06)); b.cx(0, cy - 1.45, 1.15, 2.5, 0.85, 0.5, 0.14, 2).cx(0, cy - 2.05, 1.05, 1.4, 0.55, 0.42, 0.14, 2); }
    if (o.gorro) b.mat(o.gorro, TECIDO, 0.2).cx(0, cy + 1.7, -0.1, 3.0, 0.75, 2.7, 0.22, 3).mat(o.faixa, PLASTICO, 0.4).cx(0, cy + 1.42, -0.1, 3.18, 0.3, 2.9, 0.06, 1);
    if (o.turbante) b.mat(o.turbante, TECIDO, 0.25).cx(0, cy + 1.75, -0.1, 3.3, 0.9, 3.0, 0.4, 3).cx(0, cy + 2.4, -0.1, 2.2, 0.7, 2.2, 0.35, 3).mat(0xf2b91f, PLASTICO, 0.8, 0, 0.3).bola(0, cy + 1.85, 1.45, 0.25);
    if (o.coroa) { b.mat(0xffc51c, PLASTICO, 0.85, 0, 0.22).cx(0, cy + 1.75, 0, 3.0, 0.6, 2.75, 0.07, 1); for (let i = 0; i < 5; i++) b.em(M.t(-1.2 + i * 0.6, cy + 2.0, 1.15), q => q.cil(0.27, 0, i % 2 ? 0.75 : 1.1, 4)).em(M.t(-1.2 + i * 0.6, cy + 2.0, -1.15), q => q.cil(0.27, 0, 0.8, 4)); b.mat(0xd0202c, PLASTICO, 0.8, 0, 0.2).bola(0, cy + 1.75, 1.4, 0.2); }
    if (o.elmo) b.mat(0xc9a14a, PLASTICO, 0.85).cx(0, cy + 1.55, -0.1, 3.15, 0.9, 2.95, 0.4, 3).em(M.t(0, cy + 1.9, -0.1), q => q.cil(0.5, 0, 1.1, 10));
  });
  const braco = peca(b => b.mat(o.manga || o.manto, TECIDO, 0.12, 0, L).cx(0, -1.0, 0, 1.25, 2.6, 1.4, 0.12, 2).mat(o.pele, PLASTICO, 0.25, 0, L * 0.5).cx(0, -3.0, 0, 1.15, 1.6, 1.15, 0.12, 2));
  const perna = peca(b => { b.mat(o.pele, PLASTICO, 0.2).cx(0, -2.0, 0, 1.4, 3.6, 1.4, 0.1, 1).mat(0x5a3418, MADEIRA, 0.2).cx(0, -3.85, 0.25, 1.55, 0.5, 2.0, 0.12, 2); if (o.bermuda) b.mat(o.bermuda, TECIDO, 0.1).cx(0, -0.85, 0, 1.56, 1.9, 1.62, 0.1, 1); });
  const saia = peca(b => { if (o.bermuda) return void b.mat(o.bermuda, TECIDO, 0.1).cx(0, -0.15, 0, 3.3, 0.6, 1.8, 0.08, 1); const alto = o.curto ? 2.4 : 3.7; b.mat(o.manto, TECIDO, 0.1, 0, L).em(M.t(0, -alto / 2 + 0.15, 0), q => q.caixa(3.45, alto, 1.98, 0.12, 2, p => { const k = 1.1 - 0.12 * (p[1] / alto + 0.5); return [p[0] * k, p[1], p[2] * k]; })); b.mat(o.faixa, PLASTICO, 0.3, 0, L).cx(0, -alto + 0.35, 0, 3.86, 0.26, 2.22, 0.05, 1); });
  const joelho = peca(b => { if (o.bermuda) { for (const s of [-1, 1]) b.mat(o.bermuda, TECIDO, 0.1).cx(s * 0.85, -0.4, 0.35, 1.55, 1.4, 2.2, 0.15, 2).mat(o.pele, PLASTICO, 0.2).cx(s * 0.85, -0.82, -1.3, 1.4, 0.65, 2.3, 0.12, 2).mat(0x5a3418, MADEIRA, 0.2).cx(s * 0.85, -0.82, -2.6, 1.5, 0.75, 0.55, 0.12, 2); } else b.mat(o.manto, TECIDO, 0.1, 0, L).cx(0, -0.55, 0.25, 3.9, 1.5, 2.9, 0.4, 3).cx(0, -0.9, -1.5, 3.3, 0.8, 2.2, 0.3, 2); });
  return { corpo, cabeca, braco, perna, saia, joelho, esc: o.esc || 1, barba: !!o.barba };
}
function montarElenco() {
  for (const k in TIPOS) G.gente[k] = montarPessoa(TIPOS[k]);
  const boca = (n, f) => { G.boca[n] = peca(f); }, Y = 0.82;
  const meia = k => { const P = [[-0.46 * k, 0.08 * k]]; for (let i = 0; i <= 10; i++) { const a = PI + i / 10 * PI; P.push([Math.cos(a) * 0.46 * k, 0.06 * k + Math.sin(a) * 0.34 * k]); } P.push([0.46 * k, 0.08 * k]); return P; };
  boca('sorriso', b => b.mat(PRETO, PLASTICO, 0.2).em(M.t(0, Y, 1.33), q => q.chapa(meia(1), 0.06)));
  boca('riso', b => b.mat(PRETO, PLASTICO, 0.2).em(M.t(0, Y + 0.08, 1.33), q => q.chapa(meia(1.4), 0.06)).mat(0xffffff, PLASTICO, 0.3).cx(0, Y + 0.1, 1.38, 0.9, 0.13, 0.04, 0.02));
  boca('triste', b => b.mat(PRETO, PLASTICO, 0.2).curva([-0.38, Y - 0.18, 1.34], [0, Y + 0.16, 1.38], [0.38, Y - 0.18, 1.34], 8, () => [0.07, 0.05], 6));
  boca('susto', b => b.mat(PRETO, PLASTICO, 0.2).bola(0, Y - 0.08, 1.31, 0.24, 0.31, 0.07, 12));
  montarLeoes(); montarBichos();
}
/* p: boca, cab [cima/baixo, lado, tomba], bE/bD [frente, lado], inclina, passo, ajoelha */
function pessoa(tipo, x, y, z, giro, p = {}) {
  const q = G.gente[tipo], e = q.esc; let { bE = [0.05, 0.12], bD = [0.05, 0.12] } = p, pE = 0, pD = 0;
  const anda = p.passo !== undefined, s = anda ? Math.sin(p.passo) * (p.amp || 0.45) : 0;
  if (anda) { pE = s; pD = -s; if (!p.bE) bE = [s * 0.9, 0.12]; if (!p.bD) bD = [-s * 0.9, 0.12]; }
  const hq = p.ajoelha ? 1.15 : ALT_Q, sobe = y + (p.dy || 0) + (anda ? 0.22 * Math.abs(Math.cos(p.passo)) : 0);
  const R = M.de(M.t(x, sobe, z), M.ry(giro), M.s(e), M.t(0, hq, 0)), C = M.de(R, M.rx(p.inclina || 0), M.rz(p.ginga || 0)), c = p.cab || [0, 0, 0], H = M.de(C, M.t(0, 4.3, 0), M.ry(c[1]), M.rx(c[0]), M.rz(c[2]));
  const L = [{ peca: q.corpo, m: C }, { peca: q.cabeca, m: H }, { peca: G.boca[p.boca || 'sorriso'], m: M.mul(H, M.t(0, q.barba ? -0.12 : 0, 0.02)), semSombra: true },
    { peca: q.braco, m: M.de(C, M.t(-2.3, 3.45, 0), M.rz(-bE[1]), M.rx(-bE[0])) }, { peca: q.braco, m: M.de(C, M.t(2.3, 3.45, 0), M.rz(bD[1]), M.rx(-bD[0])) }];
  if (p.ajoelha) L.push({ peca: q.joelho, m: R });
  else L.push({ peca: q.saia, m: M.mul(R, M.rx(s * 0.12)) }, { peca: q.perna, m: M.de(R, M.t(-0.85, 0, 0), M.rx(pE)) }, { peca: q.perna, m: M.de(R, M.t(0.85, 0, 0), M.rx(pD)) });
  return L;
}
function atuar(ato, t, i = 0) {
  const s = Math.sin(t * 6 + i * 1.7), r = Math.sin(t * 2.3 + i), B = { ginga: 0.02 * r, bE: [0.05 * r, 0.13], bD: [-0.05 * r, 0.13], cab: [0.02 * s, 0.1 * r, 0.02 * s] };
  if (ato === 'festa') return { bE: [0, 2.5 + 0.25 * s], bD: [0, 2.5 - 0.25 * s], dy: 0.55 * Math.abs(s), cab: [-0.1, 0, 0.07 * s], boca: 'riso' };
  if (ato === 'orar') return { bE: [1.35, -0.55], bD: [1.35, -0.55], inclina: 0.08 + 0.015 * r, cab: [0.12 + 0.02 * s, 0, 0] };
  if (ato === 'falar') return { bD: [1.0 + 0.35 * s, 0.35], bE: [0.1, 0.15], cab: [0.06 * s, 0.08 * r, 0.03 * s] };
  if (ato === 'apontar') return { bD: [1.5 + 0.08 * s, 0.05], bE: [0.2, 0.2], inclina: 0.06, cab: [0, 0.05 * r, 0.04 * s] };
  if (ato === 'cochichar') return { bD: [2.0, -0.45], bE: [0.1, 0.2], inclina: 0.1, cab: [0.08, 0.22 * r, 0.14] };
  if (ato === 'maos') return { bE: [1.5 + 0.12 * s, -0.5], bD: [1.5 - 0.12 * s, -0.5], inclina: 0.05, cab: [0.05, 0.1 * r, 0] };
  if (ato === 'triste') return { bE: [0.35, -0.15], bD: [0.35, -0.15], inclina: 0.12, cab: [0.28 + 0.03 * r, 0.06 * r, 0], boca: 'triste' };
  if (ato === 'escrever') return { bD: [1.05 + 0.12 * Math.sin(t * 11), -0.15], bE: [0.9, -0.2], inclina: 0.14, cab: [0.2, 0.05 * r, 0] };
  if (ato === 'erguer') return { bE: [0.35, 2.15 + 0.06 * s], bD: [0.35, 2.15 - 0.06 * s], cab: [-0.15, 0, 0] };
  return B;
}
const gente = (tipo, x, z, giro, ato, t, extra = {}, y = 0) => pessoa(tipo, x, y, z, giro, { ...atuar(ato, t, x * 1.3 + z), ...extra });

// ---------- leões mansos ----------
const OURO = 0xf2a62c, JUBA = 0xb4530f, CREME = 0xffdf9a;
function montarLeoes() {
  G.coisa.leaoDeitado = peca(b => {
    b.mat(OURO, PLASTICO, 0.18).cx(0, 1.55, -1.6, 3.3, 2.5, 5.2, 0.8, 4);
    for (const s of [-1, 1]) b.mat(OURO, PLASTICO, 0.18).cx(s * 1.75, 1.05, -3.0, 1.3, 2.0, 2.5, 0.55, 3).cx(s * 1.05, 0.55, 1.75, 1.15, 1.05, 3.0, 0.4, 3).mat(CREME, PLASTICO, 0.2).cx(s * 1.05, 0.48, 3.15, 1.25, 0.9, 0.7, 0.3, 3);
    b.mat(CREME, PLASTICO, 0.2).cx(0, 1.0, 0.75, 2.4, 1.5, 0.8, 0.35, 3);
    b.mat(OURO, PLASTICO, 0.18).curva([1.2, 0.5, -4.0], [3.9, 0.3, -3.4], [3.0, 0.5, -0.6], 10, () => [0.24, 0.24], 8).mat(JUBA, CABELO, 0.2).bola(3.0, 0.55, -0.4, 0.55, 0.5, 0.75);
  });
  G.coisa.leaoPe = peca(b => {
    b.mat(OURO, PLASTICO, 0.18).cx(0, 3.5, -1.6, 3.0, 2.5, 5.2, 0.8, 4);
    for (const s of [-1, 1]) for (const z of [0.4, -3.4]) b.mat(OURO, PLASTICO, 0.18).cx(s * 1.0, 1.45, z, 1.1, 2.9, 1.2, 0.35, 3).mat(CREME, PLASTICO, 0.2).cx(s * 1.0, 0.38, z + 0.2, 1.3, 0.75, 1.6, 0.3, 3);
    b.mat(OURO, PLASTICO, 0.18).curva([0, 4.2, -4.0], [0, 5.6, -5.8], [1.0, 3.6, -5.9], 10, () => [0.22, 0.22], 8).mat(JUBA, CABELO, 0.2).bola(1.1, 3.4, -5.85, 0.5, 0.65, 0.5);
  });
  const cabeca = (olhos, boca) => peca(b => {
    b.mat(JUBA, CABELO, 0.22).cx(0, 0, -0.55, 4.5, 4.3, 1.7, 0.75, 4);
    for (let i = 0; i < 13; i++) { const a = i / 13 * 2 * PI; b.mat(i % 2 ? JUBA : 0x9c440a, CABELO, 0.22).bola(Math.cos(a) * 2.05, Math.sin(a) * 1.95, -0.5, 0.85, 0.85, 0.8, 9); }
    b.mat(OURO, PLASTICO, 0.2).cx(0, -0.05, 0.35, 3.0, 2.8, 1.5, 0.55, 4);
    for (const s of [-1, 1]) b.mat(OURO, PLASTICO, 0.2).bola(s * 1.35, 1.6, 0.25, 0.55, 0.55, 0.35).mat(0xe07a5a, PLASTICO, 0.2).bola(s * 1.35, 1.6, 0.52, 0.28, 0.28, 0.15);
    b.mat(CREME, PLASTICO, 0.2); for (const s of [-1, 1]) b.bola(s * 0.46, -0.6, 1.12, 0.62, 0.48, 0.5);
    b.mat(0x6a2a1a, PLASTICO, 0.5).cx(0, -0.18, 1.6, 0.72, 0.4, 0.3, 0.14, 3);
    b.mat(PRETO, PLASTICO, 0.5); for (const s of [-1, 1]) { if (olhos) b.bola(s * 0.68, 0.45, 1.13, 0.19, 0.27, 0.07, 10); else b.curva([s * 0.68 - 0.3, 0.45, 1.14], [s * 0.68, 0.18, 1.19], [s * 0.68 + 0.3, 0.45, 1.14], 7, () => [0.065, 0.05], 6); }
    if (boca === 'bocejo') { b.mat(0x5c1a14, PLASTICO, 0.2).bola(0, -1.15, 1.35, 0.62, 0.55, 0.22).mat(0xe8707a, PLASTICO, 0.3).bola(0, -1.38, 1.48, 0.36, 0.22, 0.14); b.mat(OURO, PLASTICO, 0.2).cx(0, -1.8, 0.75, 1.5, 0.45, 0.9, 0.2, 3); }
    else { b.mat(PRETO, PLASTICO, 0.3).curva([-0.42, -1.02, 1.42], [-0.2, -1.2, 1.55], [0, -0.95, 1.6], 6, () => [0.05, 0.05], 5).curva([0, -0.95, 1.6], [0.2, -1.2, 1.55], [0.42, -1.02, 1.42], 6, () => [0.05, 0.05], 5); }
  });
  G.coisa.cabAcordado = cabeca(true, ''); G.coisa.cabDormindo = cabeca(false, ''); G.coisa.cabBocejo = cabeca(false, 'bocejo'); G.coisa.cabRuge = cabeca(true, 'bocejo');
}
/* o: pe (em pé), cab ('acordado'|'dormindo'|'bocejo'), esc, baixa (0..1: cabeça nas patas), olha, passo */
function leao(x, z, giro, t, o = {}) {
  const e = o.esc || 1, resp = 1 + 0.018 * Math.sin(t * (o.cab === 'dormindo' ? 1.9 : 3.1) + x), R = M.de(M.t(x, (o.passo !== undefined ? 0.18 * Math.abs(Math.sin(o.passo)) : 0), z), M.ry(giro), M.s(e));
  const b = o.baixa || 0, cab = { acordado: G.coisa.cabAcordado, dormindo: G.coisa.cabDormindo, bocejo: G.coisa.cabBocejo, ruge: G.coisa.cabRuge }[o.cab || 'acordado'];
  const pos = o.pe ? [0, 4.9, 1.6] : [0, mix(3.6, 2.15, b), mix(0.9, 1.9, b)];
  return [{ peca: o.pe ? G.coisa.leaoPe : G.coisa.leaoDeitado, m: M.de(R, M.s(1, resp, 1)) },
    { peca: cab, m: M.de(R, M.t(pos[0], pos[1] + (resp - 1) * 3, pos[2]), M.ry(o.olha || 0), M.rx(b * 0.22 + (o.cab === 'bocejo' ? -0.2 : 0)), M.rz(b * 0.16 + 0.02 * Math.sin(t * 1.3 + z))) }];
}
// ---------- gatinho e balde do quintal ----------
function montarBichos() {
  G.coisa.gato = peca(b => {
    b.mat(0xf08a2a, PLASTICO, 0.2).cx(0, 0.9, -0.5, 1.5, 1.4, 2.0, 0.5, 3).cx(0, 2.15, 0.45, 1.8, 1.5, 1.4, 0.45, 3);
    for (const s of [-1, 1]) b.em(M.t(s * 0.55, 2.75, 0.45), q => q.cil(0.34, 0, 0.7, 4)).cx(s * 0.45, 0.35, 0.45, 0.45, 0.7, 0.6, 0.18, 2);
    b.curva([0, 1.0, -1.5], [0, 2.8, -2.3], [0.7, 2.6, -1.4], 10, () => [0.17, 0.17], 7);
    b.mat(PRETO, PLASTICO, 0.6); for (const s of [-1, 1]) b.bola(s * 0.4, 2.3, 1.17, 0.16, 0.22, 0.06, 10);
    b.mat(0xe86a7a, PLASTICO, 0.4).bola(0, 1.95, 1.2, 0.13, 0.09, 0.07, 8).mat(0xfff3dd, PLASTICO, 0.2).bola(0, 1.72, 1.05, 0.5, 0.26, 0.24);
  });
  G.coisa.balde = peca(b => { b.mat(0x2f8fd0, PLASTICO, 0.75).cil(0.75, 1.0, 1.7, 20); b.mat(0xdfe8ee, PLASTICO, 0.8).em(M.t(0, 1.62, 0), q => q.cil(1.06, 1.06, 0.14, 20)).curva([-1.0, 1.65, 0], [0, 3.0, 0], [1.0, 1.65, 0], 10, () => [0.07, 0.07], 6); });
}

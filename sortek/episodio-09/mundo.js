'use strict';
/* A rua: casas coloridas, árvores de bloco, trevos, postes, cercas, bandeirinhas e nuvens. */

const VERDES = [0x3c7d24, 0x4f942e, 0x2f6b1e, 0x66a63a, 0x45872a], W = {};

function folhagem(b, w, h, d, n, r, tam = 0.34, escuro = 0x2c6a18) { // bloco coberto de folhinhas
  b.mat(escuro, FOLHA, 0.02).caixa(w, h, d, 0.3, 2);
  for (let i = 0; i < n; i++) {
    const A = [h * d, w * d * 0.8, w * h], s = r() * (A[0] + A[1] + A[2]), e = s < A[0] ? 0 : s < A[0] + A[1] ? 1 : 2, H = [w / 2, h / 2, d / 2];
    const p = [0, 1, 2].map(k => (r() * 2 - 1) * H[k]), nn = [0, 0, 0], sg = r() < (e === 0 ? 0.5 : 0.8) ? 1 : -1; p[e] = sg * (H[e] + 0.03 + r() * 0.12); nn[e] = sg;
    const N = V.norm([nn[0] + (r() - 0.5) * 1.1, nn[1] + (r() - 0.5) * 1.1 + 0.15, nn[2] + (r() - 0.5) * 1.1]);
    const u = V.norm(V.cross(N, [r() - 0.5, r() - 0.5, r() - 0.5])), v = V.cross(N, u), k = tam * (0.65 + r() * 0.7), c = cor(VERDES[r() * 5 | 0]).map(x => x * (0.75 + r() * 0.6));
    b.a = [FOLHA, 0.12, 0.018, 0]; const o = b.n;
    b.vert(V.sub(p, V.mul(u, k)), N, c); b.vert(V.add(V.add(p, V.mul(v, k * 0.5)), V.mul(N, k * 0.14)), N, c); b.vert(V.add(p, V.mul(u, k)), N, c); b.vert(V.sub(p, V.mul(v, k * 0.5)), N, c);
    b.i.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
}
function trevosNoBloco(b, w, h, d, n, r, tam) {
  for (let i = 0; i < n; i++) {
    const f = r() < 0.72; const m = f ? M.t((r() - 0.5) * w * 0.94, (r() - 0.5) * h * 0.94, d / 2 + 0.2) : M.de(M.t((r() < 0.5 ? -1 : 1) * (w / 2 + 0.2), (r() - 0.5) * h * 0.9, (r() - 0.5) * d * 0.9), M.ry(PI / 2));
    b.mat(0, FOLHA, 0.25, 0.012).em(M.de(m, M.ry((r() - 0.5) * 0.7), M.rx((r() - 0.5) * 0.7), M.rz(r() * 6)), q => q.trevo(r() < 0.6 ? 3 : 4, tam * (0.7 + r() * 0.6), 0.14, 14, 0x37a02a, 0x78d84c));
  }
}
function arvore(b, x, z, s, r, n, trevos, alto = 0) { // alto = tronco extra, para a copa ficar acima das casas
  b.em(M.de(M.t(x, 0, z), M.s(s)), q => {
    q.mat(0x8a5a33, MADEIRA, 0.08);
    q.em(M.de(M.t(0, 3.4 + alto / 2, 0), M.s(1, 1 + alto / 6.9, 1)), e => e.caixa(1.5, 6.9, 1.5, 0.2, 3, p => { const k = 1 + 0.35 * Math.pow(lim(0.5 - p[1] / 6.9, 0, 1), 3); return [p[0] * k, p[1], p[2] * k]; }));
    q.em(M.de(M.t(1.15, 5.9 + alto, 0.1), M.rz(-0.75)), e => e.caixa(0.8, 3.6, 0.8, 0.15, 2)); q.em(M.de(M.t(-1.0, 6.1 + alto, 0), M.rz(0.7)), e => e.caixa(0.7, 3.2, 0.7, 0.15, 2));
    q.mat(0x6e4526, MADEIRA, 0.05); for (const [a, c] of [[0.6, 0.6], [-0.75, 0.45], [0.2, -0.8]]) q.em(M.de(M.t(a, 0.2, c), M.ry(a * 2)), e => e.caixa(0.7, 0.55, 1.1, 0.15));
    for (const [cx, cy, cz, w, h, d, k] of [[0, 9.3, 0, 7.4, 4.4, 6.0, 0.55], [0.5, 12.2, -0.3, 5.6, 2.4, 4.6, 0.25], [1.2, 7.1, 0.4, 4.4, 1.3, 4.0, 0.2]])
      q.em(M.t(cx, cy + alto, cz), e => { folhagem(e, w, h, d, n * k | 0, r); trevosNoBloco(e, w, h, d, trevos * k | 0, r, 0.52); });
  });
}
function telhado(b, larg, prof, alt, c1, r) { // duas águas com telhas em bloco
  const L = larg / 2 + 0.55, ang = Math.atan2(alt, L), comp = Math.hypot(alt, L), fil = 7, col = Math.round(prof / 0.95);
  for (const s of [-1, 1]) b.em(M.de(M.t(s * L / 2, alt / 2, 0), M.rz(-s * ang)), q => {
    q.mat(c1.map(x => x * 0.55), PLASTICO, 0.1).caixa(comp + 0.1, 0.16, prof + 0.7, 0.04);
    for (let f = 0; f < fil; f++) for (let k = 0; k <= col; k++) {
      const larguraT = (prof + 0.8) / (col + 1), z = -(prof + 0.8) / 2 + (k + 0.5 + (f % 2 ? 0.18 : -0.18)) * larguraT;
      q.mat(c1.map(x => x * (0.78 + r() * 0.45)), TECIDO, 0.18).em(M.de(M.t(-comp / 2 + (f + 0.5) * comp / fil, 0.17, z), M.rz(s * -0.1)), e => e.caixa(comp / fil * 1.22, 0.17, larguraT * 0.96, 0.06, 1));
    }
  });
  b.mat(c1.map(x => x * 0.8), PLASTICO, 0.2).em(M.t(0, alt + 0.12, 0), q => q.caixa(0.6, 0.34, prof + 0.95, 0.12));
}
function janela(b, x, y, z, w, h, moldura, flor, r) {
  b.em(M.t(x, y, z), q => {
    q.mat(0xffc873, JANELA, 0.5, 0, 0.75).cx(0, 0, 0, w, h, 0.1, 0.02);
    q.mat(0xfff0d8, TECIDO, 0.1, 0, 0.12).cx(-w * 0.36, 0, 0.06, w * 0.2, h, 0.06, 0.03).cx(w * 0.36, 0, 0.06, w * 0.2, h, 0.06, 0.03); // cortina
    q.mat(moldura, PLASTICO, 0.25); for (const s of [-1, 1]) q.cx(s * w / 2, 0, 0.1, 0.2, h + 0.34, 0.26, 0.05).cx(0, s * h / 2, 0.1, w + 0.34, 0.2, 0.28, 0.05);
    q.cx(0, 0, 0.1, 0.1, h, 0.14, 0.03).cx(0, 0, 0.1, w, 0.1, 0.14, 0.03).cx(0, -h / 2 - 0.12, 0.2, w + 0.6, 0.14, 0.5, 0.04);
    if (flor) {
      q.mat(flor, MADEIRA, 0.2).cx(0, -h / 2 - 0.42, 0.42, w + 0.5, 0.52, 0.62, 0.06);
      q.em(M.t(0, -h / 2 - 0.02, 0.42), e => { folhagem(e, w + 0.3, 0.45, 0.55, 90, r, 0.18); });
      for (let i = 0; i < 6; i++) flor3d(q, -w / 2 + i * w / 5, -h / 2 + 0.22 + r() * 0.12, 0.6 + r() * 0.12, 0.15, [0xffffff, 0xffd23c, 0xff8fb8][i % 3], 0.5);
    }
  });
}
function flor3d(b, x, y, z, s, c, deita = 0.6) {
  b.em(M.de(M.t(x, y, z), M.rx(-deita)), q => {
    q.mat(c, PLASTICO, 0.12); for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI; q.em(M.de(M.rz(a), M.t(s * 0.68, 0, 0)), e => e.caixa(s * 0.85, s * 0.5, s * 0.2, s * 0.09, 1)); }
    q.mat(0xf7b913, PLASTICO, 0.2).bola(0, 0, s * 0.1, s * 0.34, s * 0.34, s * 0.24, 7);
  });
}
function casa(b, o, r) {
  b.em(M.de(M.t(o.x, 0, o.z), M.ry(o.giro), M.s(o.s || 1)), q => {
    const w = 6.6, h = 5.6, d = 6, f = d / 2, viga = o.viga, C = cor(o.parede);
    if (o.tabua) for (let i = 0; i < 9; i++) q.mat(C.map(x => x * (0.82 + r() * 0.36)), REBOCO, 0.15).cx(0, 0.35 + i * 0.62, 0, w, 0.6, d, 0.06); else q.mat(C, REBOCO, 0.05).cx(0, h / 2, 0, w, h, d, 0.05);
    // frontão
    const alt = 4.0; q.mat(C, REBOCO, 0.05).em(M.t(0, h, 0), e => { for (const s of [-1, 1]) { const i = e.n; for (const p of [[-w / 2, 0], [w / 2, 0], [0, alt * 0.94]]) e.vert([p[0], p[1], s * (f - 0.02)], [0, 0, s]); e.i.push(i, i + 1, i + 2); } });
    q.mat(viga, MADEIRA, 0.12);
    for (const s of [-1, 1]) { q.cx(s * (w / 2 - 0.08), h / 2, f - 0.05, 0.42, h, 0.42, 0.06); q.em(M.de(M.t(s * w * 0.27, h + alt * 0.42, f + 0.12), M.rz(-s * Math.atan2(alt, w / 2 + 0.55))), e => e.caixa(w * 0.78, 0.42, 0.34, 0.06)); }
    q.cx(0, h, f + 0.03, w + 0.3, 0.42, 0.34, 0.06).cx(0, h + alt * 0.38, f + 0.02, 0.36, alt * 0.76, 0.24, 0.05);
    q.em(M.t(0, h, 0), e => telhado(e, w, d, alt, cor(o.telha), r));
    // base de pedra
    for (let i = 0; i < 13; i++) for (let j = 0; j < 2; j++) { const c = 0.8 + r() * 0.4; q.mat(cor(0x8d8790).map(x => x * c), PEDRA, 0.1).cx(-w / 2 + (i + (j ? 0.5 : 0.25)) * w / 12.6, 0.28 + j * 0.5, f + 0.08, w / 13.5, 0.46, 0.34, 0.09); }
    // porta com degraus
    const px = o.porta; q.mat(o.corPorta, MADEIRA, 0.2).cx(px, 2.15, f + 0.12, 1.75, 3.6, 0.22, 0.05);
    q.mat(viga, MADEIRA, 0.15); for (const s of [-1, 1]) q.cx(px + s * 1.0, 2.2, f + 0.2, 0.3, 3.9, 0.42, 0.05); q.cx(px, 4.12, f + 0.2, 2.4, 0.34, 0.48, 0.05);
    q.mat(cor(o.corPorta).map(x => x * 0.62), MADEIRA, 0.15); for (const y of [1.15, 1.95]) q.cx(px, y, f + 0.24, 1.2, 0.6, 0.06, 0.02);
    q.mat(0xffc873, JANELA, 0.5, 0, 0.6).cx(px, 3.15, f + 0.24, 0.95, 0.8, 0.06, 0.02); q.mat(0xc9ccd6, PLASTICO, 0.9).bola(px + 0.62, 2.1, f + 0.34, 0.12);
    q.mat(0x9a949c, PEDRA, 0.1).cx(px, 0.15, f + 0.9, 2.6, 0.3, 1.7, 0.08).cx(px, 0.38, f + 0.6, 2.2, 0.28, 1.0, 0.08);
    janela(q, -px * 0.95, 3.0, f + 0.08, 1.5, 1.9, 0xf6f1e8, o.flor, r); janela(q, 0.95, h + 1.35, f + 0.05, 0.9, 1.1, 0xf6f1e8, null, r);
    // chaminé
    q.mat(0xa35b48, PEDRA, 0.1).cx(w * 0.27, h + alt * 0.85, -1, 0.9, 2.2, 0.9, 0.06).mat(0x7d7a84, PEDRA, 0.1).cx(w * 0.27, h + alt * 0.85 + 1.15, -1, 1.15, 0.3, 1.15, 0.06);
  });
}
function poste(b, x, z) {
  b.em(M.t(x, 0, z), q => {
    q.mat(0x2b2c33, PLASTICO, 0.45).cx(0, 0.35, 0, 1.15, 0.7, 1.15, 0.1).cx(0, 1.2, 0, 0.8, 1.2, 0.8, 0.12).cx(0, 5.0, 0, 0.36, 7.4, 0.36, 0.1).cx(0, 2.0, 0, 0.58, 0.24, 0.58, 0.06).cx(0, 8.4, 0, 0.7, 0.24, 0.7, 0.06).cx(0, 8.65, 0, 1.15, 0.18, 1.15, 0.05);
    q.mat(0xffc04d, JANELA, 0.3, 0, 1.9).em(M.t(0, 9.45, 0), e => e.caixa(0.95, 1.4, 0.95, 0.05, 2, p => [p[0] * (1 + p[1] * 0.18), p[1], p[2] * (1 + p[1] * 0.18)]));
    q.mat(0x2b2c33, PLASTICO, 0.45); for (const a of [-1, 1]) for (const c of [-1, 1]) q.em(M.de(M.t(a * 0.52, 9.45, c * 0.52), M.rz(-a * 0.09), M.rx(c * 0.09)), e => e.caixa(0.12, 1.5, 0.12, 0.03, 1));
    q.cx(0, 10.22, 0, 1.55, 0.18, 1.55, 0.05); q.em(M.t(0, 10.55, 0), e => e.caixa(1.35, 0.55, 1.35, 0.05, 2, p => { const k = 1 - (p[1] + 0.27) * 1.1; return [p[0] * k, p[1], p[2] * k]; })); q.cx(0, 10.95, 0, 0.2, 0.4, 0.2, 0.08);
  });
}
function cerca(b, x0, z0, x1, z1, r) {
  const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / 0.72), a = Math.atan2(-(z1 - z0), x1 - x0);
  b.em(M.de(M.t(x0, 0, z0), M.ry(a)), q => {
    q.mat(0xb8743a, MADEIRA, 0.1); for (const y of [0.85, 1.75]) q.em(M.de(M.t(L / 2, y, -0.12), M.rz(PI / 2)), e => e.caixa(0.24, L, 0.14, 0.04, 1));
    for (let i = 0; i <= n; i++) { const h = 2.35 + r() * 0.15; q.mat(cor(0xc98646).map(c => c * (0.85 + r() * 0.3)), MADEIRA, 0.1).em(M.de(M.t(i * L / n, h / 2, 0), M.rz((r() - 0.5) * 0.05)), e => e.chapa([[-0.24, -h / 2], [0.24, -h / 2], [0.24, h / 2 - 0.3], [0, h / 2], [-0.24, h / 2 - 0.3]], 0.2, 0.03)); }
  });
}
function arbusto(b, x, z, w, h, d, r, n) {
  b.mat(0x6e4526, MADEIRA).cx(x, 0.4, z, 0.8, 1.0, 0.8, 0.1);
  b.em(M.t(x, 0.65 + h / 2, z), q => { folhagem(q, w, h, d, n, r, 0.27); trevosNoBloco(q, w, h, d, 15, r, 0.42); });
}
function canteiro(b, x, z, r) {
  b.em(M.de(M.t(x, 0, z), M.ry(0.12)), q => {
    for (let i = 0; i < 3; i++) q.mat(cor(0x9c6433).map(c => c * (0.8 + r() * 0.4)), MADEIRA, 0.1).em(M.de(M.t(0, 0.34 + i * 0.58, 0), M.rz(PI / 2)), e => e.caixa(0.55, 3.8, 2.2, 0.05));
    q.mat(0x70431f, MADEIRA, 0.1); for (const a of [-1, 1]) q.cx(a * 1.82, 0.95, 1.05, 0.34, 1.95, 0.3, 0.05); q.cx(0, 1.78, 1.1, 3.95, 0.24, 0.26, 0.05);
    q.em(M.t(0, 2.35, 0), e => { folhagem(e, 3.4, 1.3, 1.9, 420, r, 0.27); trevosNoBloco(e, 3.4, 1.5, 1.9, 26, r, 0.42); });
    for (const [a, c] of [[-1.0, 2.5], [0.5, 2.9], [1.25, 2.2]]) flor3d(q, a, c, 1.25, 0.3, 0xffffff, 0.2);
  });
}

function montarMundo() {
  const r = semente(2024); let b = new Malha();
  // chão, calçada e meio-fio
  b.mat(0x3f7d1c, TERRA, 0.02).cx(0, -0.55, -20, 130, 1, 130, 0.02);
  b.mat(0xa79fa2, PISO, 0.16).cx(0, -0.48, -14, 9.4, 1, 72, 0.02).cx(0, -0.482, -16.5, 60, 1, 5.5, 0.02);
  for (const s of [-1, 1]) for (let i = 0; i < 17; i++) { const z = 16 - i * 1.7; if (z < -13) continue; b.mat(cor(0x8f888e).map(c => c * (0.85 + r() * 0.3)), PEDRA, 0.1).cx(s * 4.85, 0.0, z, 0.42, 0.34, 1.62, 0.08); }
  // casas
  casa(b, { x: -8.7, z: -13.5, giro: 0.36, parede: 0xf3dcae, viga: 0xc98a3c, telha: 0x6a35b0, corPorta: 0xd08a34, porta: -1.55, flor: 0x7a35b8 }, r);
  casa(b, { x: 9.6, z: -14.5, giro: -0.38, parede: 0x3f74b8, viga: 0x7434b4, telha: 0x6d2fb5, corPorta: 0x2f63b0, porta: 1.55, flor: 0xb06a34, tabua: 1 }, r);
  casa(b, { x: 6.6, z: -31, giro: -0.2, s: 1.05, parede: 0xf0c04a, viga: 0x8a4fc4, telha: 0x7a3fc0, corPorta: 0x4d9a4a, porta: -1.55, flor: 0x7a35b8, tabua: 1 }, r);
  casa(b, { x: -5.8, z: -36, giro: 0.15, s: 1.1, parede: 0xe88a7a, viga: 0xf3e3c4, telha: 0x3f8ab8, corPorta: 0x7a35b8, porta: 1.55, flor: 0xd08a34 }, r);
  casa(b, { x: -16, z: -27, giro: 0.4, s: 1.2, parede: 0x79c08a, viga: 0xf3e3c4, telha: 0xd9772e, corPorta: 0xc0392b, porta: 1.55, flor: 0x7a35b8, tabua: 1 }, r);
  casa(b, { x: 17, z: -29, giro: -0.4, s: 1.2, parede: 0xefb5cc, viga: 0xffffff, telha: 0x3a9a8a, corPorta: 0x3f74b8, porta: -1.55, flor: 0xb06a34 }, r);
  // árvores
  arvore(b, -8.3, -2.2, 1.12, r, 8000, 60, 5.0); arvore(b, 9.6, -6.0, 0.95, r, 6000, 50, 4.2);
  for (const [x, z, s] of [[-14, -20, 1.1], [14.5, -20, 1.15], [1.5, -48, 1.3], [-11, -46, 1.5], [13, -47, 1.5], [-22, -38, 1.6], [23, -40, 1.6]]) arvore(b, x, z, s, r, 1100, 6);
  arbusto(b, 6.75, -0.6, 3.5, 2.8, 2.8, r, 1500); arbusto(b, 7.1, -9.3, 2.3, 1.7, 1.8, r, 500); arbusto(b, -6.2, -9.0, 1.9, 1.3, 1.5, r, 360); arbusto(b, -4.8, -24, 2.4, 1.9, 2, r, 300);
  canteiro(b, -6.7, 1.0, r);
  poste(b, -5.1, -7.6); poste(b, 5.3, -7.9); poste(b, -5.4, -24); poste(b, 5.4, -24);
  cerca(b, 5.9, -6.6, 13, -5.4, r); cerca(b, -12.5, -8.0, -6.0, -8.4, r); cerca(b, -4.9, -20.2, -11, -20.6, r); cerca(b, 5, -20.4, 12, -20.4, r);
  // prédios e morros de bloco ao fundo
  for (let i = 0; i < 34; i++) { const x = -52 + i * 3.2 + r() * 2, h = 9 + r() * 14 * (0.6 + Math.abs(x) / 50); b.mat([0x7d5fb0, 0xd9b45a, 0x8fa8c8, 0xa886c9, 0xc99a6a, 0x6f8fc0][i % 6], REBOCO, 0.05).cx(x, h / 2, -66 - r() * 14, 4.6, h, 5, 0.1); b.mat(0xffdf9a, JANELA, 0.3, 0, 0.4); }
  for (let i = 0; i < 26; i++) { const x = -60 + i * 4.8, h = 14 + r() * 12; b.mat([0x4d9a3a, 0x3f8a3a, 0x5aa84a][i % 3], REBOCO, 0.02).cx(x, h / 2, -92 - r() * 10, 7, h, 7, 0.3); }
  // bandeirinhas entre os postes
  const varal = (A, B, q, cai, tam) => {
    const at = t => [mix(A[0], B[0], t), mix(A[1], B[1], t) - cai * 4 * t * (1 - t), mix(A[2], B[2], t)], P = []; for (let i = 0; i <= 24; i++) P.push(at(i / 24));
    b.mat(0xe9dfd0, TECIDO, 0.1).tubo(P, () => [0.04, 0.04], 5, [0, 1, 0.2]);
    for (let i = 0; i < q; i++) { const p = at((i + 0.5) / q), k = tam * 0.5; b.mat([0x7a2fc0, 0xf7c414, 0x4caf3a, 0xf6f1ea][i % 4], TECIDO, 0.1, 0.03).em(M.de(M.t(p[0], p[1], p[2]), M.ry((r() - 0.5) * 0.4), M.rz((r() - 0.5) * 0.12)), e => e.chapa([[-k, 0], [k, 0], [0, -tam * 1.15]], 0.06, 0.02)); }
  };
  varal([-5.4, 10.9, -24], [5.4, 10.9, -24], 11, 1.2, 0.95); varal([-7.4, 12.6, -15.2], [7.6, 12.6, -15.6], 12, 1.7, 1.25);
  W.fixo = b.gpu();

  // grama, trevos e flores do gramado
  b = new Malha(); const livre = (x, z) => !(z < -13.6 && z > -19.4) && !(x < -4.6 && x > -8.7 && Math.abs(z - 1) < 1.2);
  for (let i = 0; i < 46000; i++) {
    const s = r() < 0.5 ? -1 : 1, x = s * (5.05 + Math.pow(r(), 1.5) * 11), z = 11 - Math.pow(r(), 1.15) * 34; if (!livre(x, z)) continue;
    const h = 0.28 + r() * 0.42, a = r() * PI, w = 0.045 + r() * 0.03, dx = Math.cos(a) * w, dz = Math.sin(a) * w, tx = (r() - 0.5) * 0.3, tz = (r() - 0.5) * 0.3, c = cor([0x5fae22, 0x4d9a1c, 0x7cc432, 0x3f8a18][r() * 4 | 0]), o = b.n, N = V.norm([tx, 1, tz + 0.35]);
    b.a = [FOLHA, 0.06, 0, 0]; b.vert([x - dx, -0.06, z - dz], N, c.map(k => k * 0.4)); b.vert([x + dx, -0.06, z + dz], N, c.map(k => k * 0.4)); b.a = [FOLHA, 0.06, 0.03, 0]; b.vert([x + tx, h, z + tz], N, c); b.i.push(o, o + 1, o + 2);
  }
  W.grama = b.gpu();
  b = new Malha();
  for (let i = 0; i < 130; i++) {
    const s = r() < 0.5 ? -1 : 1, x = s * (5.4 + r() * 6), z = 9 - r() * 21, h = 0.5 + r() * 0.6; if (!livre(x, z)) continue;
    if (i % 3) b.mat(0, FOLHA, 0.2, 0.02).em(M.de(M.t(x, h, z), M.ry(r() - 0.5), M.rx(-0.75 + r() * 0.4), M.rz(r() * 6)), q => q.trevo(r() < 0.5 ? 3 : 4, 0.32 + r() * 0.26, 0.13, 14, 0x2f9a28, 0x6fd048));
    else flor3d(b, x, h + 0.25, z, 0.26 + r() * 0.1, r() < 0.75 ? 0xffffff : 0xffc928, 0.45);
    b.mat(0x3f9a24, FOLHA, 0.1, 0.01).curva([x, 0, z], [x + 0.05, h * 0.5, z], [x, h + (i % 3 ? 0 : 0.2), z - 0.03], 3, () => [0.035, 0.035], 5);
  }
  W.flores = b.gpu();

  // nuvens de bloco
  b = new Malha().mat(0xffffff, NUVEM, 0.02, 0, 1.1);
  for (const [x, y, z, s] of [[-5, 41, -80, 1.7], [18, 36, -84, 1.9], [-20, 34, -86, 1.4], [6, 27, -92, 1.25], [-4, 25, -92, 1.0], [30, 46, -84, 1.7], [-34, 44, -84, 1.8], [40, 30, -92, 1.4], [6, 52, -78, 1.5]])
    b.em(M.de(M.t(x, y, z), M.ry(0.25), M.s(s)), q => { q.cx(0, 0, 0, 8.5, 1.5, 4.5, 0.25).cx(-0.8, 1.1, 0, 5.4, 1.5, 3.6, 0.25).cx(0.9, 1.9, -0.2, 2.8, 1.3, 2.6, 0.25).cx(-3.4, 0.5, 0.5, 2.8, 1.2, 3.4, 0.25).cx(3.5, 0.45, 0.6, 2.6, 1.0, 3.0, 0.25); });
  W.nuvens = b.gpu();
  W.trevo4 = new Malha().mat(0, FOLHA, 0.3).trevo(4, 0.42, 0.14, 18, 0x2f9e2c, 0x78d84c).gpu();
  W.trevo3 = new Malha().mat(0, FOLHA, 0.3).trevo(3, 0.42, 0.14, 18, 0x37a82e, 0x86e056).gpu();
  W.fumaca = new Malha().mat(0xe9e2da, NUVEM, 0.02, 0, 0.1).caixa(1, 1, 1, 0.22, 3).gpu();

  // trevos que caem (posição calculada pelo tempo) e trevos da explosão do pulo
  W.queda = []; for (let i = 0; i < 64; i++) W.queda.push({ x: -8 + r() * 16, z: -16 + r() * 27, y: r() * 20, v: 1.1 + r() * 1.0, f: r() * 6.3, g: r() * 2 - 1, q: r() < 0.5, s: 0.7 + r() * 0.65 });
  W.explode = []; for (let i = 0; i < 46; i++) { const a = r() * 2 * PI, k = 2.5 + r() * 5.5; W.explode.push({ vx: Math.cos(a) * k, vz: Math.sin(a) * k * 0.7, vy: 9 + r() * 8, f: r() * 6.3, g: r() * 2 - 1, q: r() < 0.8, s: 0.6 + r() * 0.7 }); }
  W.po = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI; W.po.push({ a, k: 2.2 + r() * 1.8, s: 0.35 + r() * 0.35 }); }
}

function desenharMundo(t, tPulo, tPouso) {
  const I = M.id(), o = [{ peca: W.fixo, m: I, fixa: true }, { peca: W.grama, m: I, semSombra: true }, { peca: W.flores, m: I, fixa: true }, { peca: W.nuvens, m: M.t(t * 0.35, 0, 0), semSombra: true }];
  for (const c of W.queda) {
    const y = ((c.y - c.v * t) % 20 + 20) % 20; const x = c.x + Math.sin(t * 1.3 + c.f) * 0.8, z = c.z + Math.cos(t + c.f) * 0.4; if (Math.abs(x) < 4.6 && z > -14 || z > 7) continue; // nada na frente do Sortek
    o.push({ peca: c.q ? W.trevo4 : W.trevo3, m: M.de(M.t(x, y, z), M.ry(t * c.g * 1.6 + c.f), M.rx(Math.sin(t * 1.7 + c.f) * 0.7), M.rz(t * c.g * 1.2 + c.f), M.s(c.s * Math.min(1, y * 2, (20 - y)))) });
  }
  const e = t - tPulo; if (e > 0) for (const c of W.explode) {
    const y = 1 + c.vy * e - 7.5 * e * e, ar = (1 - Math.exp(-e * 1.4)) / 1.4; if (y < 0.05) continue;
    o.push({ peca: c.q ? W.trevo4 : W.trevo3, m: M.de(M.t(c.vx * ar, y, 0.5 + c.vz * ar), M.ry(e * c.g * 6 + c.f), M.rx(e * 3 * c.g + c.f), M.s(c.s * Math.min(1, e * 6))) });
  }
  const k = t - tPouso; if (k > 0 && k < 0.8) for (const c of W.po) { const d = 1.6 + c.k * (1 - Math.exp(-k * 5)), s = c.s * Math.sin(PI * Math.min(1, k / 0.8 * 0.85 + 0.15)); o.push({ peca: W.fumaca, m: M.de(M.t(Math.cos(c.a) * d, 0.25 + k * 1.1, Math.sin(c.a) * d * 0.8 + 0.3), M.ry(c.a + k * 2), M.s(s)) }); }
  return o;
}

'use strict';
/* A rua da cidade: calçada com lojas à direita, avenida com carros andando à esquerda, prédios coloridos,
   semáforo, faixa de pedestres, postes, árvores, gente passando e nuvens. */

const VERDES = [0x3c7d24, 0x4f942e, 0x2f6b1e, 0x66a63a, 0x45872a], W = {};
const PLACAS = [['PADARIA', '#8a4a1c', '#fff1d0'], ['LIVROS', '#1d4f8f', '#ffffff'], ['PIZZA', '#1f7a43', '#fff1d0'], ['FLORES', '#7a2f8f', '#ffffff'], ['CAFÉ', '#4a2a18', '#ffd98a'], ['SORVETE', '#e0508a', '#ffffff'], ['JOGOS', '#26307a', '#ffd23c'], ['CINEMA', '#141a3a', '#ffd23c']];

function pintarPlacas() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  PLACAS.forEach(([txt, fundo, tinta], i) => {
    const x = i % 2 * 512, y = (i >> 1) * 256; g.fillStyle = fundo; g.fillRect(x, y, 512, 256); g.strokeStyle = tinta; g.lineWidth = 10; g.strokeRect(x + 18, y + 18, 476, 220);
    let t = 150; do { t -= 4; g.font = `900 ${t}px "Arial Black", Arial, sans-serif`; } while (g.measureText(txt).width > 430); g.fillStyle = tinta; g.fillText(txt, x + 256, y + 136);
  });
  subirPlaca(c);
}
const placa = (b, n, esc, m) => b.em(M.de(m, M.s(esc)), q => q.mat(0xffffff, LETREIRO + n, 0.1, 0, 0.25).caixa(6, 3, 0.4, 0.06));

function folhagem(b, w, h, d, n, r, tam = 0.34) { // bloco coberto de folhinhas (o mesmo do Sortek)
  b.mat(0x2c6a18, FOLHA, 0.02).caixa(w, h, d, 0.3, 2);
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
function arvore(b, x, z, s, r, n) {
  b.em(M.de(M.t(x, 0, z), M.s(s)), q => {
    q.mat(0x9a949c, PEDRA, 0.1).cx(0, 0.35, 0, 2.6, 0.7, 2.6, 0.1).mat(0x4a2d18, TERRA, 0.02).cx(0, 0.68, 0, 2.1, 0.1, 2.1, 0.02).mat(0x8a5a33, MADEIRA, 0.08).cx(0, 4.8, 0, 0.9, 8.6, 0.9, 0.15, 2);
    for (const [cx, cy, cz, w, h, d, k] of [[0, 10.4, 0, 5.2, 3.6, 5.0, 0.6], [0.3, 12.7, -0.2, 3.8, 1.9, 3.6, 0.25], [-0.6, 8.4, 0.3, 3.4, 1.0, 3.2, 0.15]]) q.em(M.t(cx, cy, cz), e => folhagem(e, w, h, d, n * k | 0, r));
  });
}
function poste(b, x, z) {
  b.em(M.t(x, 0, z), q => {
    q.mat(0x27404a, PLASTICO, 0.45).cx(0, 0.4, 0, 1.0, 0.8, 1.0, 0.1).cx(0, 6.6, 0, 0.36, 12.4, 0.36, 0.1).cx(-1.2, 12.7, 0, 2.8, 0.3, 0.3, 0.08).cx(-2.3, 12.5, 0, 1.4, 0.3, 0.8, 0.1);
    q.mat(0xffe2a0, JANELA, 0.3, 0, 1.2).cx(-2.3, 12.3, 0, 1.1, 0.16, 0.6, 0.04);
  });
}
// prédio: a frente fica virada para +z local; andares de cima com janelas, térreo com loja
function predio(b, m, o, r) {
  const w = o.w, T = 8.6, A = 6.2, H = T + o.andares * A, d = o.fundo || 9;
  b.em(m, q => {
    q.mat(o.parede, REBOCO, 0.05).cx(0, H / 2, -d / 2, w - 0.06, H, d, 0.06);
    q.mat(o.detalhe, REBOCO, 0.1).cx(0, H + 0.2, -d / 2 + 0.15, w + 0.1, 0.9, d + 0.7, 0.12).cx(0, T, 0.1, w, 0.5, 0.6, 0.08);
    for (const s of [-1, 1]) q.cx(s * (w / 2 - 0.35), H / 2, 0.08, 0.7, H, 0.34, 0.06);
    const col = Math.max(2, Math.round(w / 3.6)), passo = (w - 1.6) / col;
    for (let a = 0; a < o.andares; a++) for (let i = 0; i < col; i++) {
      const x = -(w - 1.6) / 2 + (i + 0.5) * passo, y = T + a * A + 3.3; q.em(M.t(x, y, 0.06), e => {
        const acesa = r() < 0.3; e.mat(acesa ? 0xffcf7a : 0x8fd0ee, JANELA, 0.7, 0, acesa ? 0.6 : 0.25).cx(0, 0, 0, 1.8, 3.0, 0.14, 0.03);
        e.mat(0xfaf5ea, PLASTICO, 0.2); for (const s of [-1, 1]) e.cx(s * 0.98, 0, 0.1, 0.24, 3.4, 0.34, 0.05).cx(0, s * 1.6, 0.1, 2.2, 0.24, 0.34, 0.05); e.cx(0, 0.3, 0.1, 1.8, 0.12, 0.2, 0.03).cx(0, 0, 0.1, 0.12, 3, 0.2, 0.03).cx(0, -1.75, 0.3, 2.5, 0.2, 0.8, 0.05);
        if ((i + a + o.placa) % 3 === 0) { e.mat(0xb06a34, MADEIRA, 0.1).cx(0, -1.42, 0.5, 2.2, 0.5, 0.6, 0.06); e.em(M.t(0, -1.05, 0.5), f => folhagem(f, 2.0, 0.4, 0.5, 40, r, 0.2)); for (let k = 0; k < 5; k++) e.mat([0xffffff, 0xffd23c, 0xff8fb8][k % 3], PLASTICO, 0.1).bola(-0.8 + k * 0.4, -0.75 + r() * 0.1, 0.62, 0.15, 0.15, 0.15, 6); }
      });
    }
    // loja: vitrine com produtos, porta, toldo e letreiro
    const px = o.porta * (w / 2 - 2.3), vx = -o.porta * 1.5, vw = w - 5.2;
    q.mat(0xffdf9e, JANELA, 0.4, 0, 0.55).cx(vx, 3.5, 0.02, vw, 4.4, 0.12, 0.03); for (let i = 0; i < 10; i++) q.mat([0xf0a01c, 0x3fa8c8, 0x7a35b8, 0x4caf3a, 0xf08ab0][(i + o.placa) % 5], PLASTICO, 0.3).cx(vx - vw / 2 + 0.6 + (i % 5) * (vw - 1.2) / 4, i < 5 ? 1.9 : 3.9, 0.22, 0.7, 0.8 + r() * 0.5, 0.3, 0.08);
    q.mat(0xfaf5ea, PLASTICO, 0.25).cx(vx, 1.2, 0.25, vw + 0.4, 0.3, 0.6, 0.05).cx(vx, 3.2, 0.2, vw, 0.14, 0.3, 0.03).cx(vx, 5.75, 0.2, vw + 0.4, 0.25, 0.4, 0.05); for (const s of [-1, 1]) q.cx(vx + s * vw / 2, 3.5, 0.2, 0.25, 4.6, 0.4, 0.05);
    q.mat(o.detalhe, REBOCO, 0.1).cx(vx, 0.55, 0.12, vw + 0.4, 1.1, 0.34, 0.06);
    q.mat(o.toldo, MADEIRA, 0.2).cx(px, 3.0, 0.12, 2.7, 6, 0.24, 0.05).mat(0x8fd0ee, JANELA, 0.6, 0, 0.3).cx(px, 3.7, 0.26, 1.8, 3.4, 0.08, 0.03).mat(0xf0c04a, PLASTICO, 0.9).bola(px + o.porta * -0.95, 2.6, 0.4, 0.17);
    const n = Math.round(w / 1.1); for (let i = 0; i < n; i++) q.mat(i % 2 ? 0xfaf5ea : o.toldo, TECIDO, 0.1).em(M.de(M.t(-w / 2 + 0.5 + (i + 0.5) * (w - 1) / n, 6.35, 1.15), M.rx(0.5)), e => e.caixa((w - 1) / n, 0.16, 2.6, 0.04, 1));
    placa(q, o.placa, 0.62, M.t(0, 8.1, 0.55));
    // placa de lado, virada para quem vem pela calçada
    if (o.lado) { q.mat(0x2b2c33, PLASTICO, 0.4).cx(o.lado * (w / 2 - 0.5), 12.3, 1.4, 0.2, 0.2, 2.8, 0.05); placa(q, o.placa, 0.55, M.de(M.t(o.lado * (w / 2 - 0.5), 11.2, 1.95), M.ry(o.lado * PI / 2))); }
  });
}
function semaforo(b, x, z) {
  b.em(M.t(x, 0, z), q => {
    q.mat(0x2b2c33, PLASTICO, 0.4).cx(0, 0.35, 0, 0.9, 0.7, 0.9, 0.1).cx(0, 5, 0, 0.36, 10, 0.36, 0.1).mat(0xf0b01c, PLASTICO, 0.4).cx(0, 9.9, 0.1, 1.5, 3.9, 1.1, 0.2, 3);
    for (const [y, c, l] of [[11.1, 0x5a1512, 0], [9.9, 0x5a4210, 0], [8.7, 0x35e06a, 1.6]]) q.mat(c, JANELA, 0.4, 0, l).em(M.de(M.t(0, y, 0.62), M.rx(PI / 2)), e => e.cil(0.42, 0.42, 0.12, 16));
  });
}
function carro(corpo, taxi) { // frente virada para +z
  const b = new Malha().mat(corpo, PLASTICO, 0.8);
  b.cx(0, 1.75, 0, 4.4, 1.7, 9.4, 0.35, 4).em(M.t(0, 3.3, -0.5), q => q.caixa(3.9, 1.9, 5.2, 0.3, 4, p => { const k = 1 - 0.13 * (p[1] / 1.9 + 0.5); return [p[0] * k, p[1], p[2] * k * (1 - 0.08 * (p[1] / 1.9 + 0.5))]; }));
  b.mat(0x27384a, PLASTICO, 0.95).cx(0, 3.35, -0.5, 3.86, 1.1, 3.9, 0.08).cx(0, 3.3, -0.5, 3.0, 1.1, 5.16, 0.08);
  b.mat(0xe8eaf0, PLASTICO, 0.7); for (const s of [-1, 1]) b.cx(0, 1.15, s * 4.7, 4.5, 0.5, 0.4, 0.12);
  b.mat(0xfff2c0, JANELA, 0.6, 0, 0.9); for (const s of [-1, 1]) b.cx(s * 1.6, 1.95, 4.68, 0.8, 0.55, 0.12, 0.05); b.mat(0xd01c14, JANELA, 0.6, 0, 0.5); for (const s of [-1, 1]) b.cx(s * 1.6, 1.95, -4.68, 0.8, 0.5, 0.12, 0.05);
  if (taxi) b.mat(0xfaf5ea, JANELA, 0.3, 0, 0.6).cx(0, 4.5, -0.5, 1.5, 0.5, 0.7, 0.1);
  return b.gpu();
}
const GENTE = [{ camisa: 0x3f74b8, calca: 0x3a3a44, cabelo: 0x24180f, pele: 0xe0a070 }, { camisa: 0xf0b01c, calca: 0x2f4a6a, cabelo: 0x6e3a1c, pele: 0xc98a5a, coque: 1 }, { camisa: 0x3a9a6a, calca: 0x5a4632, cabelo: 0x1b1a1e, pele: 0x8a5432 }];
function montarPessoa(o) {
  let b = new Malha(); b.mat(o.camisa, TECIDO, 0.1).cx(0, 1.8, 0, 3.0, 3.6, 1.7, 0.16, 2).mat(o.pele, PLASTICO, 0.2).cx(0, 4.9, 0, 2.5, 2.3, 2.3, 0.35, 4).mat(o.cabelo, CABELO, 0.3).cx(0, 5.9, -0.12, 2.7, 0.95, 2.5, 0.35, 3).cx(0, 5.2, -0.95, 2.7, 1.8, 0.8, 0.3, 3);
  if (o.coque) b.bola(0, 6.7, -0.6, 0.7, 0.65, 0.7, 10); b.mat(0x0d0c10, PLASTICO, 0.5); for (const s of [-1, 1]) b.cx(s * 0.5, 4.95, 1.16, 0.3, 0.52, 0.06, 0.03); const corpo = b.gpu();
  b = new Malha().mat(o.camisa, TECIDO, 0.1).cx(0, -1.1, 0, 1.1, 2.8, 1.2, 0.14, 2).mat(o.pele, PLASTICO, 0.2).cx(0, -2.8, 0, 1.0, 0.9, 1.0, 0.22, 3); const braco = b.gpu();
  b = new Malha().mat(o.calca, TECIDO, 0.1).cx(0, -1.4, 0, 1.42, 2.8, 1.45, 0.1, 2).mat(0xf0ece2, PLASTICO, 0.3).cx(0, -3.0, 0.25, 1.5, 0.6, 2.0, 0.2, 3); return { corpo, braco, perna: b.gpu() };
}
function pessoaAndando(q, x, z, giro, fase) {
  const s = Math.sin(fase) * 0.5, R = M.de(M.t(x, 3.3 - 3.0 * (1 - Math.cos(s)), z), M.ry(giro));
  return [[q.corpo, 0, 0, 0], [q.braco, -2.05, 3.0, -s], [q.braco, 2.05, 3.0, s], [q.perna, -0.75, 0, s], [q.perna, 0.75, 0, -s]].map(([peca, a, y, g]) => ({ peca, m: M.de(R, M.t(a, y, 0), M.rx(g)) }));
}

const CALC_E = -3.9, LOJAS = 6.2, RUA_E = -15.9, OUTRO = -20.5;
function montarCidade() {
  pintarPlacas(); const r = semente(1224); let b = new Malha();
  // chão, avenida, calçadas e meio-fio
  b.mat(0x5b5f6b, TERRA, 0.05).cx(0, -0.85, -40, 160, 1, 170, 0.02);
  b.mat(0xd2c3ae, PISO, 0.16).cx((CALC_E + 12) / 2, -0.5, -23, 12 - CALC_E, 1, 90, 0.02).cx((RUA_E - 34) / 2, -0.5, -23, 34 + RUA_E, 1, 90, 0.02).cx(0, -0.5, -93, 160, 1, 22, 0.02);
  for (const x of [CALC_E, RUA_E]) for (let i = 0; i < 38; i++) b.mat(cor(0xb9b4b4).map(c => c * (0.88 + r() * 0.24)), PEDRA, 0.1).cx(x, -0.12, 20 - i * 2.35, 0.55, 0.46, 2.28, 0.08);
  b.mat(0xffd23c, PLASTICO, 0.1); for (let i = 0; i < 16; i++) { const z = 16 - i * 5.6; if (z < -23 && z > -34) continue; b.cx((CALC_E + RUA_E) / 2, -0.34, z, 0.32, 0.06, 3.2, 0.02); }
  b.mat(0xf6f4ee, PLASTICO, 0.1); for (let i = 0; i < 7; i++) b.cx(RUA_E + 1.3 + i * 1.58, -0.34, -28.5, 0.86, 0.06, 6.4, 0.02);
  // lojas do lado direito (frente virada para a avenida, com sol)
  const D = [[3, 0xf2c14e, 0xffffff, 0x2f8f5a, 4], [2, 0x58b7c9, 0xfff3d6, 0xe0508a, 5], [3, 0xf08a5a, 0xfff3d6, 0x2f63b0, 1], [2, 0x9a7ad0, 0xffffff, 0xf0a01c, 6], [3, 0x7cc47a, 0xfff3d6, 0x8a4a1c, 0], [4, 0xf3a6bd, 0xffffff, 0x3a9a8a, 3], [3, 0x5f9be0, 0xfff3d6, 0xf0a01c, 2]];
  D.forEach(([andares, parede, detalhe, toldo, n], i) => predio(b, M.de(M.t(LOJAS, 0, 6 - i * 10.6), M.ry(-PI / 2)), { w: 10.5, andares, parede, detalhe, toldo, placa: n, porta: i % 2 ? 1 : -1, lado: 1 }, r));
  // prédios do outro lado
  const E = [[1, 0x6fb7e8, 0xffffff, 0xf0a01c, 6], [2, 0xf5b85c, 0xffffff, 0x2f63b0, 0], [2, 0x8fcf8a, 0xfff3d6, 0xe0508a, 5], [3, 0xf2938a, 0xffffff, 0x3a9a8a, 4], [3, 0xb79ae0, 0xfff3d6, 0x2f8f5a, 3], [4, 0xf4d06a, 0xffffff, 0x7a35b8, 1]];
  E.forEach(([andares, parede, detalhe, toldo, n], i) => predio(b, M.de(M.t(OUTRO, 0, -4 - i * 10.6), M.ry(PI / 2)), { w: 10.5, andares, parede, detalhe, toldo, placa: n, porta: i % 2 ? 1 : -1, lado: -1 }, r));
  // fim da avenida: cinema e vizinhos virados para a câmera
  [[-25, 4, 0xf2a65a, 0xffffff, 0x2f63b0, 0], [-10.5, 3, 0x4f8fd8, 0xffe9b0, 0xf0a01c, 7], [4, 5, 0xf2c86a, 0xffffff, 0x2f8f5a, 2], [18.5, 4, 0xa98ad8, 0xffffff, 0xe0508a, 5], [-39.5, 3, 0x7cc47a, 0xffffff, 0x8a4a1c, 1]].forEach(([x, andares, parede, detalhe, toldo, n]) => predio(b, M.t(x, 0, -84), { w: 14.2, andares, parede, detalhe, toldo, placa: n, porta: 1 }, r));
  // torres ao fundo, com janelas em faixa
  for (let i = 0; i < 22; i++) { const x = -66 + i * 6.2 + r() * 2, h = 42 + r() * 26, z = -104 - r() * 14, w = 5.4; b.mat([0x6f9fd8, 0xe8b56a, 0x9a86cc, 0x7fc0b8, 0xe59a8a][i % 5], REBOCO, 0.05).cx(x, h / 2, z, w, h, 6, 0.1); b.mat(0xd8f0ff, JANELA, 0.3, 0, 0.3); for (let y = 26; y < h - 2; y += 3.2) b.cx(x, y, z + 3.02, w - 1.2, 1.4, 0.1, 0.02); }
  // calçada: postes, árvores, semáforo, banco, hidrante, vasos, caixa de correio
  for (const z of [-9, -39, -62]) poste(b, CALC_E + 0.45, z); for (const z of [-19, -48]) poste(b, RUA_E - 0.9, z);
  arvore(b, CALC_E + 1.4, -23.2, 0.92, r, 3200); arvore(b, CALC_E + 1.4, -48, 1.0, r, 1600); for (const z of [-10, -39, -57]) arvore(b, RUA_E - 1.6, z, 0.95, r, 1300);
  semaforo(b, CALC_E + 0.8, -32.6); semaforo(b, RUA_E - 0.8, -24.4);
  b.em(M.t(4.7, 0, -7), q => { q.mat(0xb8743a, MADEIRA, 0.15); for (let i = 0; i < 3; i++) q.cx(-0.5 + i * 0.5, 1.7, 0, 0.42, 0.2, 5, 0.05).cx(0.9, 2.3 + i * 0.55, 0, 0.18, 0.42, 5, 0.05); q.mat(0x2b2c33, PLASTICO, 0.4); for (const s of [-1, 1]) q.cx(0, 0.8, s * 1.9, 1.5, 1.6, 0.25, 0.06).cx(0.95, 2.2, s * 1.9, 0.2, 2.6, 0.25, 0.06); });
  b.em(M.t(CALC_E + 0.7, 0, -5), q => q.mat(0xf0b01c, PLASTICO, 0.4).cx(0, 0.2, 0, 1.3, 0.4, 1.3, 0.1).cx(0, 1.2, 0, 0.9, 2, 0.9, 0.2, 3).cx(0, 1.6, 0, 1.6, 0.5, 0.5, 0.12, 3).bola(0, 2.3, 0, 0.5, 0.42, 0.5));
  b.em(M.t(CALC_E + 1, 0, -36.5), q => q.mat(0x2f63b0, PLASTICO, 0.4).cx(0, 2.1, 0, 1.7, 3.0, 1.5, 0.4, 4).cx(0, 0.4, 0, 1.3, 0.8, 1.1, 0.06).mat(0xffffff, PLASTICO, 0.3).cx(0, 2.9, 0.76, 1.0, 0.16, 0.06, 0.02));
  for (const z of [0.6, -15.4, -25.8, -36.4]) b.em(M.t(5.2, 0, z), q => { q.mat(0xc8643a, PLASTICO, 0.2).cx(0, 0.7, 0, 1.3, 1.4, 1.3, 0.12); q.em(M.t(0, 2.0, 0), e => folhagem(e, 1.4, 1.5, 1.4, 160, r, 0.24)); for (let i = 0; i < 6; i++) q.mat([0xffffff, 0xffd23c, 0xff8fb8][i % 3], PLASTICO, 0.1).bola(-0.6 + r() * 1.2, 2.2 + r() * 0.7, 0.78, 0.17, 0.17, 0.12, 6); });
  W.fixo = b.gpu();

  W.carros = [carro(0xf2b51c, 1), carro(0x2f8fd0), carro(0x4caf6a), carro(0xf3f1ea), carro(0x8a4fc4)];
  b = new Malha().mat(0x141418, PLASTICO, 0.2).em(M.de(M.t(-0.3, 0, 0), M.rz(-PI / 2)), q => q.cil(0.95, 0.95, 0.6, 20)).mat(0xc8ccd4, PLASTICO, 0.8).cx(0, 0, 0, 0.68, 1.0, 0.24, 0.04).cx(0, 0, 0, 0.68, 0.24, 1.0, 0.04); W.roda = b.gpu();
  W.gente = GENTE.map(montarPessoa);
  b = new Malha().mat(0xffffff, NUVEM, 0.02, 0, 1.1);
  for (const [x, y, z, s] of [[-9, 47, -96, 1.7], [14, 56, -98, 1.9], [-24, 62, -96, 1.6], [4, 72, -98, 1.5], [30, 48, -96, 1.7], [-38, 50, -98, 1.8]])
    b.em(M.de(M.t(x, y, z), M.ry(0.25), M.s(s)), q => { q.cx(0, 0, 0, 8.5, 1.5, 4.5, 0.25).cx(-0.8, 1.1, 0, 5.4, 1.5, 3.6, 0.25).cx(0.9, 1.9, -0.2, 2.8, 1.3, 2.6, 0.25).cx(-3.4, 0.5, 0.5, 2.8, 1.2, 3.4, 0.25).cx(3.5, 0.45, 0.6, 2.6, 1.0, 3.0, 0.25); });
  W.nuvens = b.gpu();
}

// carros: [modelo, sentido (-1 = indo embora, 1 = vindo), posição inicial, velocidade]
const TRAFEGO = [[0, 1, -62, 11], [2, 1, -96, 11], [4, 1, -132, 11], [1, -1, -4, 10], [3, -1, 24, 10], [0, -1, 62, 10]];
function desenharCidade(t) {
  const I = M.id(), o = [{ peca: W.fixo, m: I, fixa: true }, { peca: W.nuvens, m: M.t(t * 0.35, 0, 0), semSombra: true }];
  for (const [n, s, z0, v] of TRAFEGO) {
    const z = z0 + s * v * t, x = s < 0 ? -7.1 : -12.7; if (z < -76 || z > 24) continue;
    const m = M.de(M.t(x, -0.35 + 0.03 * Math.sin(t * 17 + z0), z), M.ry(s < 0 ? PI : 0)); o.push({ peca: W.carros[n], m });
    for (const a of [-1, 1]) for (const c of [-3, 3]) o.push({ peca: W.roda, m: M.de(m, M.t(a * 2.05, 0.95, c), M.rx(v * t / 0.95)) });
  }
  o.push(...pessoaAndando(W.gente[0], 4.0, -64 + t * 3.2, 0, t * 5.4), ...pessoaAndando(W.gente[1], -18.2, -58 + t * 3.4, 0, t * 5.7), ...pessoaAndando(W.gente[2], 2.6, -70 + t * 3.0, 0, t * 5.2 + 1));
  return o;
}

'use strict';
/* O personagem: Duck em blocos, igual à ficha oficial (referencia/duck-ficha-oficial.png).
   Jovem, sem barba nem bigode, cabelo cacheado castanho, óculos de sol pretos, terno vermelho,
   camisa e gravata pretas, sapatos pretos. Origem do tronco = quadril. */

const PELE = 0x915636, VERMELHO = 0xb22a20, VERM_ESC = 0x96211a, LINHA = 0x1a0f10, CAMISA = 0x1b1b20, GRAVATA = 0x0b0b0e, SAPATO = 0x101013;
const ALT_QUADRIL = 3.2, CALCANHAR = -0.9, BICO = 1.3;
const S = {}; // peças prontas na GPU

function montarDuck() {
  let b = new Malha();
  // ---- paletó: um pouco mais largo embaixo ----
  const corte = p => { const k = 1 + 0.07 * (0.5 - p[1] / 3.3); return [p[0] * k, p[1], p[2] * k]; };
  b.mat(VERMELHO, TECIDO, 0.18).em(M.t(0, 1.95, 0), q => q.caixa(3.4, 3.3, 2.0, 0.18, 3, corte));
  b.mat(VERM_ESC, TECIDO, 0.12).cx(0, 0.12, 0, 3.4, 0.5, 1.94, 0.12, 3); // cós da calça
  const F = 1.0; // frente do paletó
  // camisa preta no decote, até a barra
  b.mat(CAMISA, TECIDO, 0.2).em(M.t(0, 0, F), q => q.chapa([[-0.62, 3.58], [0.62, 3.58], [0.5, 2.2], [0.3, 0.95], [0.36, 0.32], [-0.36, 0.32], [-0.3, 0.95], [-0.5, 2.2]], 0.14, 0.02, [0, 1.6]));
  // lapelas: a linha escura fica por baixo e a peça vermelha por cima
  for (const s of [-1, 1]) {
    const lap = [[s * 0.52, 3.6], [s * 0.98, 3.6], [s * 1.16, 2.85], [s * 0.86, 2.72], [s * 1.08, 2.45], [s * 0.3, 0.98], [s * 0.42, 2.1]], C = [s * 0.7, 2.6];
    const maior = lap.map(p => { const d = V.norm([p[0] - C[0], p[1] - C[1], 0]); return [p[0] + d[0] * 0.055, p[1] + d[1] * 0.055]; });
    b.mat(LINHA, TECIDO, 0.05).em(M.t(0, 0, F + 0.05), q => q.chapa(maior, 0.12, 0.01, C));
    b.mat(VERMELHO, TECIDO, 0.18).em(M.t(0, 0, F + 0.08), q => q.chapa(lap, 0.2, 0.035, C));
    // bolsos: os triângulos pretos da ficha, na frente e nas costas
    b.mat(LINHA, TECIDO, 0.1); for (const z of [1.07, -1.07]) b.em(M.t(0, 0, z), q => q.chapa([[s * 1.62, 0.42], [s * 1.2, 0.42], [s * 1.6, 1.3]], 0.07, 0.01));
    // gola da camisa
    b.mat(0x26262c, TECIDO, 0.25).em(M.t(0, 0, F + 0.12), q => q.chapa([[s * 0.05, 3.5], [s * 0.6, 3.66], [s * 0.56, 3.12], [s * 0.34, 3.0]], 0.14, 0.03));
  }
  // gravata
  b.mat(GRAVATA, PLASTICO, 0.55).em(M.t(0, 0, F + 0.17), q => { q.chapa([[-0.2, 3.46], [0.2, 3.46], [0.13, 3.06], [-0.13, 3.06]], 0.24, 0.05); q.chapa([[-0.13, 3.05], [0.13, 3.05], [0.27, 1.25], [0, 0.88], [-0.27, 1.25]], 0.16, 0.05); });
  // costura das costas e pescoço
  b.mat(VERM_ESC, TECIDO, 0.05).cx(0, 1.95, -1.02, 0.05, 3.1, 0.06, 0.01);
  b.mat(PELE, PLASTICO, 0.22).cx(0, 3.75, 0, 1.55, 0.7, 1.4, 0.2, 3);
  S.tronco = b.gpu();

  // ---- braço quadrado, punho e mão fechada de bloco (pivô no ombro) ----
  for (const s of [-1, 1]) {
    b = new Malha().mat(VERMELHO, TECIDO, 0.2);
    b.em(M.t(0, -1.1, 0), q => q.caixa(1.3, 2.9, 1.42, 0.26, 4, p => { const k = 1 + 0.05 * (0.5 - p[1] / 2.9); return [p[0] * k, p[1], p[2] * k]; }));
    b.mat(VERM_ESC, TECIDO, 0.1).cx(0, -2.5, 0, 1.3, 0.2, 1.42, 0.07);
    b.mat(PELE, PLASTICO, 0.28).cx(0, -2.68, 0, 0.84, 0.4, 0.9, 0.14, 3).cx(0, -3.22, 0, 1.16, 0.92, 1.16, 0.28, 4);
    b.cx(-s * 0.5, -3.1, 0.34, 0.36, 0.7, 0.5, 0.17, 4); // polegar
    b.mat(cor(PELE).map(x => x * 0.45), PLASTICO, 0.1); for (const z of [-0.2, 0.12]) b.cx(s * 0.555, -3.4, z, 0.06, 0.5, 0.05, 0.02); // dedos
    S[s < 0 ? 'bracoE' : 'bracoD'] = b.gpu();
  }

  // ---- pernas quadradas com sapato social (pivô no quadril) ----
  for (const s of [-1, 1]) {
    b = new Malha().mat(VERMELHO, TECIDO, 0.18).cx(0, -1.12, 0, 1.66, 2.5, 1.72, 0.13, 3);
    b.mat(VERM_ESC, TECIDO, 0.1).cx(0, -2.32, 0, 1.74, 0.2, 1.8, 0.07, 2);
    const frente = (y, h, d, w, z, r, baixa) => b.em(M.t(0, y, z), q => q.caixa(w, h, d, r, 5, p => { const f = lim(p[2] / (d / 2), 0, 1); return [p[0] * (1 - 0.1 * f * f), p[1] - (p[1] + h / 2) * baixa * f * f, p[2]]; }));
    b.mat(SAPATO, PLASTICO, 0.8); frente(-2.72, 0.7, 2.05, 1.74, 0.17, 0.3, 0.2);
    b.mat(0x050507, PLASTICO, 0.3); frente(-3.1, 0.2, BICO - CALCANHAR, 1.86, (BICO + CALCANHAR) / 2, 0.08, 0);
    S[s < 0 ? 'pernaE' : 'pernaD'] = b.gpu();
  }

  // ---- cabeça (origem no centro) ----
  b = new Malha().mat(PELE, ROSTO, 0.22).caixa(2.84, 2.5, 2.6, 0.4, 6);
  // cabelo: base escura e cachos por cima
  b.mat(0x2a130a, CABELO, 0.1).cx(0, 1.28, -0.1, 3.0, 1.35, 2.72, 0.55, 5).cx(0, 0.25, -0.78, 3.06, 2.3, 1.36, 0.45, 5);
  const r = semente(12), tons = [0x34190d, 0x3e1f11, 0x2b140a, 0x482614], n = 520, C = [0, 0.62, -0.12], R = [1.66, 1.52, 1.54];
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, a = i * 2.39996, q = Math.sqrt(1 - y * y), d = [Math.cos(a) * q, y, Math.sin(a) * q];
    const k = Math.pow(d.reduce((t, x) => t + Math.pow(Math.abs(x), 3), 0), -1 / 3), p = d.map((x, e) => C[e] + x * k * R[e]); // esfera "quadrada"
    const limite = p[2] > 0.85 ? 0.92 : p[2] > 0.3 ? -0.2 : p[2] > -0.5 ? 0.05 : -0.95; if (p[1] < limite) continue; // testa, costeleta, orelha e nuca
    // cada cacho é uma vírgula gorda deitada na cabeça, girada ao acaso
    const N = V.norm(d.map((x, e) => Math.sign(x) * x * x / R[e])), u = V.norm(V.cross(N, [0.3, 1, 0.2])), v = V.cross(N, u), g = r() * 2 * PI, t = 0.215 + r() * 0.075, lado = r() < 0.5 ? -1 : 1, L = 0.27 + r() * 0.08, pts = [];
    for (let s = 0; s <= 9; s++) { const h = g + lado * s / 9 * 4.0, ra = L * (1 - 0.45 * s / 9); pts.push([0, 1, 2].map(e => p[e] + (u[e] * Math.cos(h) + v[e] * Math.sin(h)) * ra + N[e] * (0.02 + 0.14 * s / 9))); }
    b.mat(tons[r() * 4 | 0], CABELO, 0.22).tubo(pts, k => { const z = t * Math.sqrt(Math.max(0.001, Math.min(1, k * 7, (1 - k) * 4))) * (1 - 0.25 * k); return [z, z]; }, 8, N);
  }
  // óculos de sol
  const lente = (w, h, c) => { const P = []; [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([x, y], q) => { for (let i = 0; i <= 5; i++) { const a = (q + i / 5) * PI / 2; P.push([x * (w / 2 - c) + Math.cos(a) * c, y * (h / 2 - c) + Math.sin(a) * c]); } }); return P; };
  b.mat(0x0c0c0f, PLASTICO, 0.7);
  for (const s of [-1, 1]) {
    b.em(M.t(s * 0.68, 0.12, 1.38), q => q.chapa(lente(1.26, 0.96, 0.27), 0.26, 0.05));
    b.em(M.de(M.t(s * 1.47, 0.3, 0.5), M.ry(0)), q => q.caixa(0.12, 0.2, 1.9, 0.05, 2)).cx(s * 1.36, 0.3, 1.38, 0.26, 0.2, 0.16, 0.05);
  }
  b.cx(0, 0.28, 1.38, 0.3, 0.17, 0.2, 0.05);
  for (const s of [-1, 1]) {
    b.mat(0x24262c, PLASTICO, 0.95).em(M.t(s * 0.68, 0.12, 1.47), q => q.chapa(lente(1.04, 0.74, 0.2), 0.12, 0.02));
    b.mat(0x6b7079, PLASTICO, 0.6).em(M.t(s * 0.68 - 0.18, 0.13, 1.53), q => { q.chapa([[-0.14, -0.26], [0.02, -0.26], [0.22, 0.26], [0.06, 0.26]], 0.02, 0); q.chapa([[0.1, -0.26], [0.16, -0.26], [0.36, 0.26], [0.3, 0.26]], 0.02, 0); });
  }
  S.cabeca = b.gpu();
}

// ---- rosto desenhado: sobrancelhas e boca (os olhos ficam atrás dos óculos) ----
const telaRosto = document.createElement('canvas'); telaRosto.width = telaRosto.height = 512;
function pintarRosto(p) {
  const g = telaRosto.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 512, 512); g.setTransform(160, 0, 0, -160, 256, 256); g.lineCap = g.lineJoin = 'round';
  if (p.sobr > 0.02) for (const s of [-1, 1]) { const y = 0.6 + 0.12 * p.sobr; g.globalAlpha = Math.min(1, p.sobr * 2); g.strokeStyle = '#2a130a'; g.lineWidth = 0.075; g.beginPath(); const q = p.triste ? 0.1 : 0; g.moveTo(s * 0.95, y - 0.08 - q); g.quadraticCurveTo(s * 0.68, y + 0.08, s * 0.38, y + q); g.stroke(); }
  g.globalAlpha = 1; g.save(); g.translate(0, -0.72); const a = p.boca, w = 0.3 + 0.17 * a;
  g.strokeStyle = '#1c0b08'; g.lineWidth = 0.05;
  if (p.assobio) { g.fillStyle = '#5a1216'; g.beginPath(); g.ellipse(0, -0.05, 0.085, 0.1, 0, 0, 7); g.fill(); g.lineWidth = 0.07; g.stroke(); g.lineWidth = 0.035; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * 0.08, -0.05, 0.2, s > 0 ? -0.6 : PI - 0.6, s > 0 ? 0.6 : PI + 0.6); g.stroke(); } }
  else if (p.susto) { g.fillStyle = '#5a1216'; g.beginPath(); g.ellipse(0, -0.06, 0.13, 0.17, 0, 0, 7); g.fill(); g.stroke(); }
  else if (p.triste) { g.beginPath(); g.moveTo(-0.27, -0.1); g.quadraticCurveTo(0, 0.09, 0.27, -0.1); g.stroke(); }
  else if (a < 0.08) { g.beginPath(); g.moveTo(-w, 0.03); g.quadraticCurveTo(0, -0.1, w, 0.03); g.stroke(); }
  else {
    const B = new Path2D(); B.moveTo(-w, 0.08); B.quadraticCurveTo(0, 0.0, w, 0.08); B.quadraticCurveTo(w * 0.75, -0.05 - 0.36 * a, 0, -0.05 - 0.36 * a); B.quadraticCurveTo(-w * 0.75, -0.05 - 0.36 * a, -w, 0.08); B.closePath();
    g.fillStyle = '#5a1216'; g.fill(B); g.save(); g.clip(B); g.fillStyle = '#e0565a'; g.beginPath(); g.ellipse(0, -0.42 * a, 0.27, 0.16, 0, 0, 7); g.fill(); g.fillStyle = '#ffffff'; g.fillRect(-1, 0.05 - 0.1 * a, 2, 0.4); g.restore(); g.stroke(B);
  }
  g.restore(); subirRosto(telaRosto);
}

function desenharDuck(p) {
  pintarRosto(p);
  const e = p.achata, raiz = M.de(M.t(p.x, p.y, p.z), M.ry(p.giro), M.s(1 + (1 - e) * 0.45, e, 1 + (1 - e) * 0.45)), quadril = M.de(raiz, M.t(0, ALT_QUADRIL, 0));
  const tronco = M.de(quadril, M.ry(p.torce), M.rx(p.inclina), M.rz(p.ginga), M.s(1, 1 + p.respira, 1)), o = [], por = (n, m) => o.push({ peca: S[n], m });
  por('tronco', tronco); por('cabeca', M.de(tronco, M.t(0, 5.18, 0.05), M.ry(p.cab[1]), M.rx(p.cab[0]), M.rz(p.cab[2])));
  por('bracoE', M.de(tronco, M.t(-2.22, 3.0, 0), M.rz(-p.bE[1]), M.rx(p.bE[0]))); por('bracoD', M.de(tronco, M.t(2.22, 3.0, 0), M.rz(p.bD[1]), M.rx(p.bD[0])));
  por('pernaE', M.de(quadril, M.t(-0.9, p.sE, 0), M.rx(p.pE), M.rz(-p.abre))); por('pernaD', M.de(quadril, M.t(0.9, p.sD, 0), M.rx(p.pD), M.rz(p.abre)));
  return o;
}

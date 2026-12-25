'use strict';
/* O personagem: Sortek em blocos, no modelo Roblox (cabeça, tronco, 2 braços e 2 pernas quadrados).
   Lado E = esquerda da tela (tênis vermelho). Lado D = direita da tela (só meia listrada). */

const PELE = 0xeba268, ROXO = 0x5f2a9c, ROXO_ESC = 0x522388, PRETO = 0x24242a, AMARELO = 0xf0ae1c;
const S = {}; // peças prontas na GPU

function montarSortek() {
  let b = new Malha();
  // ---- tronco: moletom roxo ----
  b.mat(ROXO, TECIDO, 0.08);
  b.cx(0, 2.0, 0, 3.4, 4.0, 1.9, 0.16, 3);
  b.mat(ROXO_ESC, TECIDO, 0.08).cx(0, 0.2, 0, 3.52, 0.46, 2.02, 0.14, 3);
  // bolso canguru (camada de costura + bolso)
  const bolso = k => { const w = 1.5 * k, h = 0.66 * k, P = [[-w, -h], [w, -h], [w, -h * 0.35]]; for (let i = 0; i <= 6; i++) { const t = i / 6 * PI / 2; P.push([w - (w * 0.34) * Math.sin(t), -h * 0.35 + h * 1.35 * (1 - Math.cos(t)) * 0.8 + h * 0.27 * t / (PI / 2)]); } for (let i = 6; i >= 0; i--) { const t = i / 6 * PI / 2; P.push([-w + (w * 0.34) * Math.sin(t), -h * 0.35 + h * 1.35 * (1 - Math.cos(t)) * 0.8 + h * 0.27 * t / (PI / 2)]); } P.push([-w, -h * 0.35]); return P; };
  b.mat(0x47207a, TECIDO, 0.05).em(M.t(0, 1.12, 0.97), q => q.chapa(bolso(1.03), 0.1, 0.03));
  b.mat(0x642ea2, TECIDO, 0.08).em(M.t(0, 1.12, 1.0), q => q.chapa(bolso(0.98), 0.17, 0.06));
  // capuz caído atrás e gola
  b.mat(ROXO_ESC, TECIDO, 0.08).cx(0, 4.0, -0.75, 2.3, 0.8, 1.0, 0.35, 4);
  b.mat(PELE, PLASTICO, 0.25).em(M.t(0, 3.7, 0), q => q.cil(0.62, 0.6, 1.1, 20));
  // cordões com ponteira
  for (const s of [-1, 1]) {
    b.mat(0x7440b4, TECIDO, 0.15).curva([s * 0.38, 3.5, 0.98], [s * 0.44, 3.0, 1.12], [s * 0.42, 2.42, 1.03], 6, () => [0.055, 0.055], 8);
    b.bola(s * 0.42, 2.42, 1.05, 0.12).bola(s * 0.42, 2.22, 1.05, 0.085, 0.12, 0.085);
  }
  S.tronco = b.gpu();

  // ---- braço quadrado com punho e mão de bloco (pivô no ombro) ----
  for (const s of [-1, 1]) {
    b = new Malha().mat(ROXO, TECIDO, 0.08);
    b.em(M.t(0, -1.35, 0), q => q.caixa(1.4, 3.3, 1.5, 0.15, 3, p => [p[0] * (1 + 0.05 * (0.5 - p[1] / 3.3)), p[1], p[2]]));
    b.mat(ROXO_ESC, TECIDO, 0.08).cx(0, -3.05, 0, 1.56, 0.5, 1.64, 0.15, 3);
    b.mat(PELE, PLASTICO, 0.28);
    b.cx(0, -3.62, 0, 1.2, 0.95, 1.2, 0.26, 4);                  // palma
    b.cx(s * 0.2, -4.12, -0.02, 0.78, 0.7, 1.16, 0.24, 4);        // dedos juntos
    b.cx(-s * 0.46, -3.98, 0.12, 0.38, 0.72, 0.62, 0.18, 4);      // polegar
    S[s < 0 ? 'bracoE' : 'bracoD'] = b.gpu();
  }

  // ---- pernas quadradas (pivô no quadril) ----
  const perna = () => {
    const q = new Malha().mat(PRETO, TECIDO, 0.12);
    q.cx(0, -1.5, 0, 1.66, 3.1, 1.7, 0.12, 3);
    q.mat(0x1c1c21, TECIDO, 0.1).cx(0, -2.95, 0, 1.84, 0.44, 1.88, 0.12, 3); // barra dobrada
    return q;
  };
  b = perna(); // bolsos laterais
  b.mat(0x2c2c33, TECIDO, 0.1).cx(-0.62, -0.62, 0.85, 0.44, 0.9, 0.1, 0.05).cx(-0.85, -0.62, 0.25, 0.1, 0.9, 1.0, 0.05);
  // tênis vermelho
  const pe = (q, y, z, w, h, d, r, bico) => q.em(M.t(0, y, z), e => e.caixa(w, h, d, r, 5, p => { const f = lim((p[2] + d * 0.05) / (d * 0.55), 0, 1); return [p[0] * (1 - 0.1 * f * f), p[1] - (p[1] + h / 2) * bico * f * f, p[2]]; }));
  b.mat(0xf4f1ea, PLASTICO, 0.35); pe(b, -4.12, 0.42, 1.98, 0.36, 2.95, 0.16, 0);
  b.mat(0xd22a20, PLASTICO, 0.3); pe(b, -4.02, 0.42, 1.995, 0.1, 2.965, 0.04, 0);
  b.mat(0xd8301f, TECIDO, 0.25); pe(b, -3.48, 0.32, 1.8, 1.0, 2.6, 0.32, 0.42);
  b.mat(0xf8f5ee, PLASTICO, 0.4).em(M.t(0, -3.82, 1.1), q => q.bola(0, 0, 0, 0.84, 0.52, 0.74, 20)); // biqueira
  b.mat(0xc2261a, TECIDO, 0.2).em(M.de(M.t(0, -3.12, 0.86), M.rx(0.5)), q => q.caixa(0.9, 0.16, 1.0, 0.07, 3));
  b.mat(0xffffff, TECIDO, 0.2); // cadarço
  for (let i = 0; i < 3; i++) {
    const y = -3.02 - i * 0.14, z = 0.86 + i * 0.27;
    b.curva([-0.62, y - 0.08, z], [0, y + 0.2, z + 0.14], [0.62, y - 0.08, z + 0.1], 8, () => [0.09, 0.055], 8, [0, 1, 0.4]);
  }
  b.curva([0, -3.0, 1.02], [-0.75, -2.72, 1.3], [-0.72, -3.2, 1.42], 8, () => [0.06, 0.05], 8);
  b.curva([0, -3.0, 1.02], [0.75, -2.72, 1.3], [0.72, -3.2, 1.42], 8, () => [0.06, 0.05], 8);
  S.pernaE = b.gpu();
  b = perna();
  b.mat(0x2c2c33, TECIDO, 0.1).cx(0.62, -0.62, 0.85, 0.44, 0.9, 0.1, 0.05).cx(0.85, -0.62, 0.25, 0.1, 0.9, 1.0, 0.05);
  b.mat(0x27902f, MEIA, 0.08); pe(b, -3.68, 0.3, 1.72, 1.24, 2.6, 0.42, 0.32);
  S.pernaD = b.gpu();

  // ---- cabeça e cabelo (origem no centro da cabeça) ----
  b = new Malha().mat(PELE, ROSTO, 0.22).caixa(3.0, 2.72, 2.7, 0.42, 6);
  b.mat(PELE, PLASTICO, 0.22).cx(-1.52, -0.12, 0.05, 0.3, 0.62, 0.5, 0.14, 3).cx(1.52, -0.12, 0.05, 0.3, 0.62, 0.5, 0.14, 3);
  const PELO = 0x1b1a1e, mecha = (a, m, c, l, e, cima) => b.curva(a, m, c, 9, t => { const k = Math.pow(1 - t, 0.72) * (0.72 + 0.6 * t * (1 - t) * 2) + 0.004; return [l * k, e * k]; }, 9, cima);
  b.mat(PELO, CABELO, 0.32);
  b.cx(0, 1.0, -0.2, 3.24, 1.35, 2.86, 0.5, 5);
  b.cx(0, 0.0, -0.95, 3.2, 2.5, 1.3, 0.5, 5);
  // franja: mechas grossas apontadas para baixo
  for (const [x, dx, y, l] of [[-1.3, -0.24, 0.12, 0.4], [-0.86, -0.3, 0.5, 0.42], [-0.36, 0.12, 0.62, 0.44], [0.12, -0.08, 0.28, 0.46], [0.58, 0.22, 0.62, 0.42], [0.98, 0.34, 0.5, 0.42], [1.34, 0.2, 0.05, 0.4]])
    mecha([x * 0.9, 1.5, 0.85], [x, 1.45, 1.72], [x + dx, y, 1.5], l, 0.26, [0, 0.3, 1]);
  // laterais e pontas para fora
  const r = semente(77);
  for (const s of [-1, 1]) {
    for (const [y, z, out, dy, l] of [[1.3, 0.65, 0.95, 0.0, 0.62], [0.72, 0.7, 0.72, -0.42, 0.6], [0.1, 0.45, 0.42, -0.62, 0.5], [1.45, -0.5, 1.3, 0.35, 0.66], [0.6, -0.4, 1.0, -0.2, 0.64], [-0.3, -0.75, 0.5, -0.6, 0.56], [1.0, -1.1, 0.9, 0.05, 0.6]])
      mecha([s * 1.15, y + 0.15, z], [s * (1.5 + out * 0.55), y + 0.28, z + 0.12], [s * (1.5 + out) + (r() - 0.5) * 0.15, y + dy, z + 0.1 + (r() - 0.5) * 0.3], l, 0.3, [0, 0, 1]);
    mecha([s * 1.4, 0.75, 1.0], [s * 1.72, 0.3, 1.25], [s * 1.52, -0.42, 1.2], 0.26, 0.2, [0, 0, 1]); // costeleta
  }
  // topo e nuca
  for (const [x, z, dx, h, dz] of [[-0.9, -0.3, -0.7, 0.75, 0], [-0.3, -0.7, -0.3, 1.0, -0.3], [0.4, -0.6, 0.35, 1.1, -0.2], [1.0, -0.2, 0.75, 0.95, 0], [0.9, 0.5, 0.8, 0.6, 0.2], [0, -1.2, 0.1, 0.7, -0.8]])
    mecha([x, 1.35, z], [x + dx * 0.2, 1.75 + h * 0.4, z + dz * 0.2], [x + dx, 1.55 + h * 0.75, z + dz], 0.46, 0.4);
  for (let i = 0; i < 7; i++) { const x = -1.35 + i * 0.45; mecha([x, 0.4, -1.4], [x * 1.05, -0.3, -2.1], [x * 1.12, -1.3 - r() * 0.3, -1.75], 0.4, 0.3); }
  S.cabeca = b.gpu();

  // ---- coroa de papelão com trevo e fita ----
  b = new Malha(); const N = 8, sub = 6, tot = N * 2 * sub;
  // divide o contorno por comprimento, para os bicos sairem retos e iguais
  const arco = [0], bruto = a => { const k = 2 / 3.4, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), k) * 1.62, Math.sign(s) * Math.pow(Math.abs(s), k) * 1.45]; };
  for (let i = 1; i <= 2000; i++) { const p = bruto((i - 1) / 2000 * 2 * PI + PI / 2), q = bruto(i / 2000 * 2 * PI + PI / 2); arco.push(arco[i - 1] + Math.hypot(p[0] - q[0], p[1] - q[1])); }
  const angulo = u => { const L = lim(u, 0, 1) * arco[2000]; let i = 1; while (i < 2000 && arco[i] < L) i++; return (i - 1 + (L - arco[i - 1]) / (arco[i] - arco[i - 1])) / 2000 * 2 * PI + PI / 2; };
  const pto = (u, e) => { const a = angulo(u), c = Math.cos(a), s = Math.sin(a), k = 2 / 3.4; return [Math.sign(c) * Math.pow(Math.abs(c), k) * (1.62 - e), Math.sign(s) * Math.pow(Math.abs(s), k) * (1.45 - e)]; };
  const pico = u => { const f = ((u * N + 0.12) % 1 + 1) % 1; return 0.98 + 0.72 * (1 - Math.abs(f - 0.5) * 2); };
  b.mat(0xc48a4c, PAPELAO, 0.08);
  b.pano(tot, 4, (u, v) => { const [x, z] = pto(u, 0); return [x * (1 + 0.05 * v), v * pico(u), z * (1 + 0.05 * v)]; });
  b.mat(0xa87238, PAPELAO, 0.05).pano(tot, 4, (u, v) => { const [x, z] = pto(u, 0.1); return [x * (1 + 0.05 * (1 - v)), (1 - v) * pico(u), z * (1 + 0.05 * (1 - v))]; });
  b.mat(0xe0b070, PAPELAO, 0.05).pano(tot, 1, (u, v) => { const [x, z] = pto(u, 0.1 * v); return [x * 1.05, pico(u), z * 1.05]; }); // miolo claro
  b.pano(tot, 1, (u, v) => { const [x, z] = pto(u, 0.1 * (1 - v)); return [x, 0, z]; });
  b.mat(0x2a8f2a, PLASTICO, 0.25).em(M.de(M.t(-0.02, 0.72, 1.53), M.rx(0.03)), q => q.trevo(4, 0.42, 0.22, 24, 0x1f7d25, 0x3fa838));
  b.mat(0xe6d3a6, PLASTICO, 0.35);
  b.em(M.de(M.t(-1.2, 0.4, 1.36), M.ry(-0.42), M.rz(0.04)), q => q.caixa(0.36, 0.86, 0.06, 0.02));
  b.em(M.de(M.t(1.2, 0.5, 1.37), M.ry(0.42), M.rz(-0.05)), q => q.caixa(0.36, 0.86, 0.06, 0.02));
  S.coroa = b.gpu();

  // ---- nó da capa e pontas ----
  b = new Malha().mat(AMARELO, CAPA, 0.1);
  b.bola(0, 0, 0, 0.32, 0.29, 0.26, 18);
  for (const s of [-1, 1]) b.curva([s * 0.1, -0.08, 0.02], [s * 0.55, -0.25, 0.16], [s * 0.86, -1.02, 0.05], 12, t => { const k = Math.sin(PI * lim(t * 0.72 + 0.2, 0, 1)); return [0.29 * k + 0.01, 0.1 * k + 0.01]; }, 12, [0, 0, 1]);
  S.no = b.gpu();
  S.capa = new Peca(new Malha().mat(AMARELO).caixa(1, 1, 1)); S.manto = new Peca(new Malha().mat(AMARELO).caixa(1, 1, 1));
}

// capa de trás: tecido recalculado a cada quadro
function tecerCapa(t, vento, sobe) {
  const b = new Malha().mat(AMARELO, CAPA, 0.08);
  b.pano(44, 26, (u, v) => {
    const x = u * 2 - 1, larg = mix(2.35, 3.95, Math.pow(v, 0.8));
    const dobra = Math.sin(x * 9 + 0.6) * 0.17 * v + Math.sin(x * 4.2 + t * 2.1 + v * 2) * 0.15 * v;
    const onda = Math.sin(t * 5.2 - v * 4.5 + x * 1.3) * (0.1 + 0.4 * vento) * v;
    return [x * larg + Math.sin(t * 1.7 + v * 3) * 0.09 * v,
      3.95 - v * (5.75 - 1.4 * vento) + sobe * 2.6 * v * v + 0.12 * Math.cos(x * 9) * v,
      -1.0 - 0.75 * v - vento * 2.7 * Math.pow(v, 1.3) + dobra + onda - 0.35 * sobe * v + 0.25 * x * x * v];
  });
  S.capa.troca(b);
}
// manto nos ombros: contorna o pescoço e cai sobre os braços
function tecerManto(t, ombroE, ombroD) {
  const b = new Malha().mat(AMARELO, CAPA, 0.08);
  b.pano(72, 14, (u, v) => {
    const a = u * 2 * PI + PI / 2, c = Math.cos(a), s = Math.sin(a), k = 0.62;
    const ex = Math.sign(c) * Math.pow(Math.abs(c), k), ez = Math.sign(s) * Math.pow(Math.abs(s), k);
    const frente = Math.pow(Math.max(s, 0), 6), q = Math.pow(v, 0.85);
    const x = ex * mix(0.78, 3.42, q), z = ez * mix(0.8, 1.32, Math.min(1, q * 1.35));
    const lado = Math.min(1, Math.abs(x) / 3), ergue = (x < 0 ? ombroE : ombroD) * Math.pow(lado, 2);
    let y = 4.62 - 0.42 * Math.pow(q, 0.6) - 1.12 * Math.pow(q, 5) + frente * (0.45 * q - 0.42 * (1 - q)) + ergue * 1.0 * q;
    const pr = Math.sin(a * 9 + v * 3.0) * 0.055 * Math.sin(PI * Math.min(1, v * 1.2)) + Math.sin(a * 5 + 1) * 0.05 * v;
    return [x * (1 + pr * 0.25), y + pr + Math.sin(t * 2 + a * 3) * 0.02 * v, z + pr * 0.7 + frente * 0.05];
  });
  S.manto.troca(b);
}

// ---- rosto desenhado: olhos, sobrancelhas preocupadas e sorriso torto ----
const telaRosto = document.createElement('canvas'); telaRosto.width = telaRosto.height = 512;
function pintarRosto(p) {
  const g = telaRosto.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 512, 512); g.setTransform(160, 0, 0, -160, 256, 256);
  const preto = '#0d0c10', [ox, oy] = p.olhar; g.lineCap = g.lineJoin = 'round';
  for (const s of [-1, 1]) {
    const x = s * 0.56 + ox * 0.09, y = -0.02 + oy * 0.09, ry = 0.41 * (1 - p.pisca) * (1 + p.susto * 0.1) + 0.012;
    g.fillStyle = preto; g.beginPath(); g.ellipse(x, y, 0.255 + 0.02 * p.pisca, Math.max(ry, 0.035), 0, 0, 7); g.fill();
    if (p.pisca < 0.6) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - 0.06 + ox * 0.07, y + 0.17 * (1 - p.pisca) + oy * 0.06, 0.066, 0.076, 0, 0, 7); g.fill(); }
    const sy = 0.56 + p.susto * 0.1 + oy * 0.04; // ponta de dentro mais alta = preocupado
    g.strokeStyle = preto; g.lineWidth = 0.1; g.beginPath(); g.moveTo(s * 0.92 + ox * 0.05, sy - 0.2 * p.aflito); g.quadraticCurveTo(s * 0.66 + ox * 0.05, sy + 0.1, s * 0.34 + ox * 0.05, sy + 0.12 * p.aflito); g.stroke();
  }
  // boca de tristeza ou de susto, so para as cenas que pedem (p.labio); sem ela, o sorriso de sempre
  if (p.labio) {
    g.strokeStyle = preto; g.lineWidth = 0.085; g.beginPath();
    if (p.labio === 'triste') { g.moveTo(-0.34, -0.98); g.quadraticCurveTo(0.02, -0.68, 0.38, -0.96); g.stroke(); }
    else { g.fillStyle = '#7a1f2b'; g.ellipse(0.02, -0.88, 0.25, 0.27, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(0.02, -1.02, 0.15, 0.09, 0, 0, 7); g.fill(); }
    return subirRosto(telaRosto);
  }
  // boca
  g.save(); g.translate(0.17 + ox * 0.04, -0.77); g.rotate(0.2 * p.aflito); const w = 0.56 * p.sorriso, a = p.boca, B = new Path2D();
  B.moveTo(-w, -0.02); B.quadraticCurveTo(0, -0.02 - 0.08 * p.sorriso, w, 0.1); B.quadraticCurveTo(w * 1.12, -0.1 - a * 0.1, w * 0.72, -0.17 - a * 0.22); B.quadraticCurveTo(0, -0.3 - a * 0.34, -w * 0.8, -0.2 - a * 0.16); B.quadraticCurveTo(-w * 1.12, -0.12, -w, -0.02); B.closePath();
  g.fillStyle = a > 0.45 ? '#7a1f2b' : '#fff'; g.fill(B);
  if (a > 0.45) { g.save(); g.clip(B); g.fillStyle = '#fff'; g.fillRect(-1, -0.17, 2, 0.4); g.fillStyle = '#e8606a'; g.beginPath(); g.ellipse(0.05, -0.5, 0.32, 0.2, 0, 0, 7); g.fill(); g.restore(); }
  g.strokeStyle = preto; g.lineWidth = 0.055; g.stroke(B); g.restore();
  subirRosto(telaRosto);
}

const ALT_QUADRIL = 4.3;
function desenharSortek(p, t) {
  tecerCapa(t, p.vento, p.sobe); tecerManto(t, p.ergueE, p.ergueD); pintarRosto(p);
  const e = p.achata, raiz = M.de(M.t(p.x, p.y, p.z), M.ry(p.giro), M.s(1 + (1 - e) * 0.45, e, 1 + (1 - e) * 0.45));
  const quadril = M.de(raiz, M.t(0, ALT_QUADRIL, 0)), tronco = M.de(quadril, M.rx(p.inclina), M.rz(p.ginga), M.s(1, 1 + p.respira, 1));
  const cabeca = M.de(tronco, M.t(0, 5.72, 0.05), M.ry(p.cab[1]), M.rx(p.cab[0]), M.rz(p.cab[2]));
  const o = [], por = (n, m) => o.push({ peca: S[n], m });
  por('tronco', tronco); por('capa', tronco); por('manto', tronco); por('no', M.de(tronco, M.t(0, 3.62, 1.33), M.rz(p.no)));
  por('bracoE', M.de(tronco, M.t(-2.28, 3.35, 0), M.rx(p.bE[0]), M.rz(-p.bE[1]))); por('bracoD', M.de(tronco, M.t(2.28, 3.35, 0), M.rx(p.bD[0]), M.rz(p.bD[1])));
  por('pernaE', M.de(quadril, M.t(-0.92, 0, 0), M.rx(p.pE), M.rz(-p.abre))); por('pernaD', M.de(quadril, M.t(0.92, 0, 0), M.rx(p.pD), M.rz(p.abre)));
  por('cabeca', cabeca); por('coroa', M.de(cabeca, M.t(p.coroa[0], 1.42 + p.coroa[1], p.coroa[3] || 0), M.rz(p.coroa[2]), M.rx(p.coroa[4] || 0)));
  return o;
}

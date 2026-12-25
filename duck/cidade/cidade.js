'use strict';
/* CIDADE DO DUCK: a cidade injusta do prefeito vilão. Só do canal do Duck; nada aqui vem de outro canal.
   Avenida estreita e molhada entre prédios de concreto, tijolo escuro e chapa preta, com guichê de cobrança
   no térreo de todos. No meio, o pedágio. No fim, a Prefeitura gigante com o olho que vigia todo mundo.
   Paleta: vermelho, preto e cinza, céu pesado. Medidas: o Duck tem uns 9 de altura e a frente é +z. */

const W = {}, METAL = 0x3a3c44, PRETO = 0x1c1c22, SANGUE = 0x9c1f1c, BRASA = 0xd8261c, CINZA = [0x9a979a, 0x7c7b82, 0x63636c, 0xaaa49f, 0x54545e], ACESO = 0xff8648;
const tom = (c, r, v = 0.3) => cor(c).map(x => x * (1 - v / 2 + r() * v));

// ---------- placas (32 lugares; 12, 13 e 31 são do episódio) ----------
const BR = '#f4efe8', VM = '#b81c18', PR = '#17171b', CZ = '#8f8c8e';
const PLACAS = [
  ['PEDÁGIO', PR, BR], ['MULTAS', VM, BR], ['IMPOSTOS', PR, '#ff5a48'], ['TAXAS', BR, VM], ['COBRANÇA', VM, BR], ['GUICHÊ', PR, BR], ['CARTÓRIO', CZ, PR], ['PREFEITURA', '#d2cdc8', PR],
  ['PAGUE AQUI', VM, BR], ['PARE', VM, BR], ['PROIBIDO', BR, VM], ['R$ 50', PR, '#ff5a48'], ['REGRA', BR, VM], ['PROIBIDO', VM, BR], ['PADARIA', '#4a1a16', BR], ['ESCOLA', PR, BR],
  ['MERCADO', '#4a1a16', BR], ['PENHOR', PR, '#ff5a48'], ['FISCAL', CZ, PR], ['SENHA|9.999', PR, '#ff5a48'], ['PAGUE PRA|PASSAR', BR, VM], ['PROIBIDO|PARAR', VM, BR], ['TAXA DE|CALÇADA', BR, VM], ['VOCÊ|DEVE', VM, BR],
  ['MULTA', BR, VM], ['CATRACA', PR, BR], ['SORRIA, VOCÊ|ESTÁ SENDO|COBRADO', PR, BR], ['LOJA|OFICIAL', PR, '#e8c27a'], ['R$ 9.999', BR, PR], ['OBEDEÇA', VM, BR], ['PROCURA-SE|QUEM NÃO|PAGOU', BR, PR], ['', PR, BR]];
function pintarPlacas(marca) { // EP.placas = { 13: ['PROIBIDO|ASSOBIAR', fundo, tinta] } troca as do episódio; a 12 é sempre o marcador do episódio
  const c = document.createElement('canvas'); c.width = c.height = 2048; const g = c.getContext('2d'); g.textAlign = 'center'; g.textBaseline = 'middle';
  const lista = PLACAS.map((p, i) => (i !== 12 && EP.placas && EP.placas[i]) || (i === 12 ? [marca || (EP.marcador ? EP.marcador.titulo + '|' + EP.marcador.valores[0][1] : 'VOCÊ|DEVE'), BR, VM] : p));
  lista.forEach(([txt, fundo, tinta], i) => {
    const x = i % 4 * 512, y = (i >> 2) * 256; g.fillStyle = fundo; g.fillRect(x, y, 512, 256); g.strokeStyle = tinta; g.lineWidth = 12; g.strokeRect(x + 16, y + 16, 480, 224);
    const L = txt.split('|'); let t = L.length > 2 ? 70 : L.length > 1 ? 102 : 150; do { t -= 4; g.font = `900 ${t}px "Arial Black", Arial, sans-serif`; } while (Math.max(...L.map(l => g.measureText(l).width)) > 440); g.fillStyle = tinta; L.forEach((l, k) => g.fillText(l, x + 256, y + 134 + (k - (L.length - 1) / 2) * t * 1.08));
  });
  subirPlaca(c);
}
function quebra(s) { const P = s.split(' '); if (P.length < 2) return s; let m = 1, d = 1e9; for (let i = 1; i < P.length; i++) { const e = Math.abs(P.slice(0, i).join(' ').length - P.slice(i).join(' ').length); if (e < d) { d = e; m = i; } } return P.slice(0, m).join(' ') + '|' + P.slice(m).join(' '); }
const placa = (b, n, esc, m, luz = 0.25) => b.em(M.de(m, M.s(esc)), q => q.mat(0xffffff, LETREIRO + n, 0.1, 0, luz).caixa(6, 3, 0.4, 0.06));

// ---------- peças da cidade ----------
const cano = (b, a, c, r) => b.tubo([a, V.mix(a, c, 0.5), c], () => [r, r], 6, [0.3, 0.2, 1]);
// prédio: frente virada para +z local. tipo 0 concreto com aletas, 1 tijolo com grade, 2 chapa preta com faixa
function bloco(b, m, o, r) {
  const w = o.w || 11.2, T = 9, A = 5.4, H = T + o.andares * A, d = o.fundo || 10, tp = o.tipo, c = o.cor, corpo = [CONCRETO, TIJOLO, REBOCO][tp];
  b.em(m, q => {
    q.mat(c, corpo, tp === 2 ? 0.45 : 0.06).cx(0, H / 2, -d / 2, w - 0.06, H, d, 0.05, 1);
    const n = Math.max(2, Math.round(w / 3.4)), passo = (w - 1.2) / n;
    for (let a = 0; a < o.andares; a++) {
      const y = T + a * A + 2.7;
      if (tp === 2) { // janela corrida
        q.mat(0x232a34, JANELA, 0.9, 0, 0.12).cx(0, y, 0.05, w - 1.4, 2.5, 0.16, 0.03, 1); for (let i = 0; i < n * 2; i++) if (r() < 0.3) q.mat(r() < 0.2 ? BRASA : ACESO, JANELA, 0.4, 0, 0.75).cx(-(w - 1.6) / 2 + (i + 0.5) * passo / 2, y, 0.1, passo / 2 - 0.2, 2.3, 0.12, 0.02, 1);
        q.mat(METAL, PLASTICO, 0.6); for (let i = 0; i <= n * 2; i++) q.cx(-(w - 1.4) / 2 + i * (w - 1.4) / (n * 2), y, 0.18, 0.14, 2.6, 0.2, 0.03, 1); if (a % 3 === 1) q.mat(SANGUE, PLASTICO, 0.4).cx(0, y + 2.3, 0.1, w, 0.5, 0.3, 0.04, 1);
      } else for (let i = 0; i < n; i++) q.em(M.t(-(w - 1.2) / 2 + (i + 0.5) * passo, y, 0), e => {
        const s = r(); e.mat(PRETO, REBOCO, 0.1).cx(0, 0, 0.02, 2.1, 3.3, 0.14, 0.02, 1).mat(s < 0.28 ? ACESO : s < 0.34 ? BRASA : 0x2c343f, JANELA, 0.8, 0, s < 0.34 ? 0.8 : 0.15).cx(0, 0, 0.08, 1.75, 2.95, 0.12, 0.02, 1);
        if (tp) { e.mat(0x24242a, PLASTICO, 0.5); for (let k = -1; k <= 1; k++) e.cx(k * 0.55, 0, 0.34, 0.11, 3.1, 0.11, 0.03, 1); for (const h of [-1.35, 0, 1.35]) e.cx(0, h, 0.34, 2.1, 0.11, 0.13, 0.03, 1); } else e.mat(METAL, PLASTICO, 0.4).cx(0, 0, 0.16, 0.12, 2.95, 0.12, 0.02, 1);
        e.mat(tom(tp ? 0x8e8a88 : c, r, 0.15), CONCRETO, 0.08).cx(0, 1.85, 0.22, 2.6, 0.4, 0.55, 0.05, 1).cx(0, -1.85, 0.26, 2.6, 0.3, 0.7, 0.05, 1);
        if (r() < 0.2) e.mat(0xb4b2b0, PLASTICO, 0.3).cx(0, -1.1, 0.7, 1.5, 1.0, 0.9, 0.08, 1).mat(PRETO, PLASTICO, 0.2).em(M.de(M.t(0.2, -1.1, 1.12), M.rx(PI / 2)), f => f.cil(0.36, 0.36, 0.08, 12));
      });
    }
    if (!tp) { q.mat(tom(c, r, 0.1).map(x => x * 0.82), CONCRETO, 0.06); for (let i = 0; i <= n; i++) q.cx(-(w - 1.2) / 2 + i * passo, T + (H - T) / 2 + 0.4, 0.45, 0.5, H - T + 0.8, 0.95, 0.06, 1); }
    // topo: laje, caixa d'água, antena com luz e alto-falante
    q.mat(tp === 2 ? METAL : 0x5c5a60, CONCRETO, 0.08).cx(0, H + 0.35, -d / 2 + 0.3, w + 0.5, 0.8, d + 0.9, 0.08, 1).cx(0, T, 0.2, w, 0.7, 0.8, 0.06, 1);
    if (o.placa % 2) q.mat(0x4a4c55, PLASTICO, 0.3).em(M.t(-w * 0.2, H + 0.7, -3.4), e => e.cil(1.7, 1.7, 3.2, 14)); q.mat(PRETO, PLASTICO, 0.4).cx(w * 0.28, H + 3.6, -2.4, 0.16, 6, 0.16, 0.03, 1).cx(w * 0.28, H + 5, -2.4, 1.6, 0.12, 0.12, 0.03, 1).mat(BRASA, JANELA, 0.3, 0, 2.4).bola(w * 0.28, H + 6.8, -2.4, 0.26, 0.26, 0.26, 7);
    // térreo: guichê aceso com grade, balcão, porta de ferro e cobertura de chapa
    const l = o.porta || 1, gx = l * 1.7, gw = w - 5.6, px = -l * (w / 2 - 1.9);
    q.mat(0x2b2b32, CONCRETO, 0.1).cx(0, T / 2, 0.06, w - 0.2, T, 0.2, 0.03, 1).mat(ACESO, JANELA, 0.3, 0, 0.75).cx(gx, 4.5, 0.12, gw, 3.6, 0.2, 0.03, 1).mat(PRETO, PLASTICO, 0.5); const g = Math.round(gw / 0.75); for (let i = 0; i <= g; i++) q.cx(gx - gw / 2 + i * gw / g, 4.5, 0.42, 0.14, 3.7, 0.14, 0.03, 1); q.cx(gx, 6.35, 0.4, gw + 0.4, 0.3, 0.4, 0.05, 1).cx(gx, 3.6, 0.4, gw, 0.14, 0.16, 0.03, 1);
    q.mat(0x77747a, CONCRETO, 0.15).cx(gx, 1.3, 0.4, gw + 0.5, 2.6, 0.9, 0.06, 1).mat(METAL, PLASTICO, 0.7).cx(gx, 2.7, 0.75, gw + 0.8, 0.26, 1.7, 0.06, 1); placa(q, o.cartaz || 20, Math.min(0.42, gw / 13), M.t(gx, 1.25, 0.9));
    q.mat(o.cartaz % 2 ? SANGUE : 0x33343c, PLASTICO, 0.4).cx(px, 3.4, 0.2, 2.7, 6.8, 0.3, 0.05, 1).mat(PRETO, PLASTICO, 0.4); for (let i = 0; i < 4; i++) q.cx(px, 1.4 + i * 1.5, 0.38, 2.3, 0.16, 0.1, 0.02, 1); q.mat(BRASA, JANELA, 0.3, 0, 2.2).bola(px, 7.35, 0.5, 0.3, 0.3, 0.3, 8);
    q.mat(SANGUE, PLASTICO, 0.35).em(M.de(M.t(0, 7.6, 1.2), M.rx(0.28)), e => e.caixa(w - 0.3, 0.16, 2.5, 0.04, 1)).mat(PRETO, PLASTICO, 0.4).cx(0, 7.15, 2.4, w - 0.3, 0.45, 0.14, 0.04, 1);
    if (o.placa !== undefined) { placa(q, o.placa, 0.78, M.t(0, 10.0, 1.05), 0.45); q.mat(METAL, PLASTICO, 0.4).cx(-2, 9.4, 0.6, 0.16, 0.16, 0.9, 0.03, 1).cx(2, 9.4, 0.6, 0.16, 0.16, 0.9, 0.03, 1); }
    if (o.lado) { const x = o.lado * (w / 2 - 0.4); q.mat(PRETO, PLASTICO, 0.4).cx(x, 15.4, 1.7, 0.24, 0.24, 3.5, 0.05, 1); placa(q, o.cartaz2 || o.placa, 0.56, M.de(M.t(x, 14.2, 2.0), M.ry(o.lado * PI / 2)), 0.45); }
  });
}
const torre = (b, x, z, w, h, c, d = w) => b.mat(c, FACHADA, 0.2).cx(x, h / 2, z, w, h, d, 0.05, 1).mat(PRETO, CONCRETO, 0.05).cx(x, h + 0.5, z, w + 0.6, 1, d + 0.6, 0.08, 1).cx(x + w * 0.2, h + 4, z, 0.3, 7, 0.3, 0.05, 1).mat(BRASA, JANELA, 0.3, 0, 2.6).bola(x + w * 0.2, h + 7.8, z, 0.45, 0.45, 0.45, 7);
function poste(b, x, z, l = 1) { // poste preto com luz branca fria e bandeira vermelha da prefeitura
  b.em(M.t(x, 0, z), q => {
    q.mat(PRETO, PLASTICO, 0.45).cx(0, 0.5, 0, 0.9, 1, 0.9, 0.08, 1).cx(0, 7.4, 0, 0.32, 14, 0.32, 0.06, 1).cx(-l * 1.3, 14.3, 0, 3, 0.26, 0.4, 0.06, 1).mat(0xffe6cc, JANELA, 0.3, 0, 1.8).cx(-l * 2.2, 14.1, 0, 1.2, 0.16, 0.7, 0.04, 1);
    q.mat(PRETO, PLASTICO, 0.4).cx(l * 0.95, 11.9, 0, 1.9, 0.14, 0.14, 0.03, 1); bandeira(q, l * 1.05, 11.8, 0, 1.5, 4.2);
  });
}
function bandeira(b, x, y, z, w, h) { // pano vermelho com a cartola do prefeito
  b.mat(SANGUE, TECIDO, 0.08, 0.02).em(M.t(x, y - h / 2, z), q => q.chapa([[-w / 2, h / 2], [w / 2, h / 2], [w / 2, -h / 2], [0, -h / 2 + w * 0.32], [-w / 2, -h / 2]], 0.12, 0.02, [0, h * 0.1]));
  const e = w * 0.3; b.mat(PRETO, TECIDO, 0.1, 0.02).cx(x, y - h * 0.42, z, e * 2.3, e * 0.3, 0.2, 0.03, 1).cx(x, y - h * 0.42 + e * 0.8, z, e * 1.35, e * 1.4, 0.2, 0.03, 1);
}
function arvoreSeca(b, x, z, s, r) { // árvore sem folha, presa numa grade
  b.em(M.de(M.t(x, 0, z), M.s(s)), q => {
    q.mat(0x2a2524, MADEIRA, 0.05).tubo([[0, 0, 0], [0.15, 2.6, 0], [-0.1, 5.4, 0.1], [0.1, 8, 0]], k => [0.42 - k * 0.22, 0.42 - k * 0.22], 7); for (let i = 0; i < 9; i++) { const a = i * 2.4, y = 4 + i * 0.5, L = 3 - i * 0.18; q.curva([0, y, 0], [Math.cos(a) * L * 0.6, y + 0.6, Math.sin(a) * L * 0.6], [Math.cos(a) * L, y + 2 + r(), Math.sin(a) * L], 5, k => [0.17 * (1 - k * 0.8), 0.17 * (1 - k * 0.8)], 5); }
    q.mat(PRETO, PLASTICO, 0.4); for (let i = 0; i < 10; i++) { const a = i * PI / 5; q.cx(Math.cos(a) * 1.1, 1.7, Math.sin(a) * 1.1, 0.1, 3.4, 0.1, 0.03, 1); } for (const y of [0.4, 3.2]) { const P = []; for (let i = 0; i <= 14; i++) P.push([Math.cos(i * PI / 7) * 1.1, y, Math.sin(i * PI / 7) * 1.1]); q.tubo(P, () => [0.08, 0.08], 5, [0, 1, 0]); }
  });
}
function corrente(b, x0, z0, x1, z1, n) { // pinos pretos ligados por corrente: a fila obrigatória
  const at = i => [mix(x0, x1, i / n), mix(z0, z1, i / n)]; for (let i = 0; i <= n; i++) { const [x, z] = at(i); b.mat(PRETO, PLASTICO, 0.6).cx(x, 1.7, z, 0.36, 3.4, 0.36, 0.08, 1).cx(x, 0.12, z, 1.1, 0.24, 1.1, 0.06, 1).mat(BRASA, PLASTICO, 0.7).bola(x, 3.6, z, 0.3, 0.3, 0.3, 8);
    if (i < n) { const [u, v] = at(i + 1), P = []; for (let k = 0; k <= 6; k++) P.push([mix(x, u, k / 6), 3.1 - 3 * (k / 6) * (1 - k / 6), mix(z, v, k / 6)]); b.mat(0x9a9aa2, PLASTICO, 0.8).tubo(P, () => [0.09, 0.09], 5, [0.2, 1, 0.1]); } }
}
function catraca(b, x, z, w = 3.4) { // catraca de calçada
  b.em(M.t(x, 0, z), q => { for (const s of [-1, 1]) q.mat(METAL, PLASTICO, 0.7).cx(s * w / 2, 1.9, 0, 0.7, 3.8, 1.8, 0.1, 1).mat(BRASA, JANELA, 0.3, 0, 1.6).cx(s * w / 2, 3.4, 0.95, 0.4, 0.3, 0.1, 0.03, 1); q.mat(0xb8b8c0, PLASTICO, 0.9); for (let i = 0; i < 3; i++) q.em(M.de(M.t(-w / 2 + 0.35, 2.7, 0), M.rx(i * 2 * PI / 3), M.rz(-0.35)), e => e.cx(w * 0.4, 0, 0, w * 0.75, 0.16, 0.16, 0.05, 1)); q.mat(PRETO, PLASTICO, 0.4).cx(-w / 2, 5.4, 0, 0.18, 4, 0.18, 0.04, 1).cx(w / 2, 5.4, 0, 0.18, 4, 0.18, 0.04, 1); placa(q, 22, w / 6.4, M.t(0, 7.2, 0.1), 0.4); });
}
function cabine(b, x, z, s = 1) { // cabine de cobrança: o vidro fica aberto para o fiscal aparecer
  b.em(M.de(M.t(x, 0, z), M.s(s)), q => {
    q.mat(0x8c898c, CONCRETO, 0.1).cx(0, 0.35, 0, 3.6, 0.7, 5, 0.08, 1).mat(PRETO, PLASTICO, 0.4).cx(0, 2.4, 0, 2.9, 3.6, 3.6, 0.1, 1).mat(BRASA, LISTRA, 0.3).cx(0, 1.4, 1.86, 2.8, 1.1, 0.12, 0.03, 1); q.mat(METAL, PLASTICO, 0.6); for (const a of [-1, 1]) for (const c of [-1, 1]) q.cx(a * 1.35, 6.1, c * 1.7, 0.24, 4, 0.24, 0.04, 1);
    q.mat(ACESO, JANELA, 0.3, 0, 0.7).cx(0, 6, -1.7, 2.5, 3.6, 0.1, 0.02, 1).mat(SANGUE, PLASTICO, 0.4).cx(0, 8.4, 0, 3.9, 0.7, 5, 0.12, 2).mat(PRETO, PLASTICO, 0.4).cx(0, 4.3, 2.0, 2.9, 0.24, 1, 0.05, 1); placa(q, 8, 0.6, M.t(0, 9.8, 1.6), 0.5);
  });
}
function prefeitura(b, m, r) { // frente em +z; 46 de largura, torre com 62 de altura
  const C = 0xa39f9f, E = 0x6c6a70;
  b.em(m, q => {
    for (let i = 0; i < 9; i++) q.mat(i % 2 ? 0x8a878a : 0x7a777c, CONCRETO, 0.12).cx(0, 0.45 + i * 0.9, 12 - i * 1.35, 27 - i * 0.7, 0.92, 1.6, 0.05, 1).cx(0, (i + 1) * 0.45, 4 - i * 0.6, 27 - i * 0.7, (i + 1) * 0.9, 14, 0.04, 1);
    q.mat(SANGUE, TECIDO, 0.05); for (let i = 0; i < 9; i++) q.cx(0, 0.98 + i * 0.9, 12 - i * 1.35, 5, 0.14, 1.66, 0.02, 1);
    for (const s of [-1, 1]) q.mat(E, CONCRETO, 0.08).cx(s * 15, 4.6, 5, 3.4, 9.2, 15, 0.1, 1);
    q.mat(C, CONCRETO, 0.06).cx(0, 17, -10, 46, 34, 18, 0.1, 1).mat(PRETO, REBOCO, 0.1).cx(0, 18, -0.9, 30, 19.6, 0.5, 0.05, 1);
    q.mat(0xb4b0ae, CONCRETO, 0.08); for (let i = 0; i < 6; i++) { const x = -13.5 + i * 5.4; q.cx(x, 18, 0.6, 2.1, 19.6, 2.1, 0.1, 1).cx(x, 8.7, 0.6, 2.9, 1.2, 2.9, 0.1, 1).cx(x, 27.4, 0.6, 2.9, 1.2, 2.9, 0.1, 1); }
    q.mat(SANGUE, MADEIRA, 0.15).cx(0, 15, -0.5, 6.6, 13.4, 0.5, 0.06, 1).mat(PRETO, PLASTICO, 0.5).cx(0, 15, -0.2, 0.24, 13.4, 0.3, 0.03, 1); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) q.cx(s * 1.7, 10.4 + i * 3.1, -0.2, 2.5, 0.24, 0.2, 0.03, 1); q.mat(0xc8a868, PLASTICO, 0.9).bola(-0.7, 14.6, 0.1, 0.35, 0.35, 0.2, 10).bola(0.7, 14.6, 0.1, 0.35, 0.35, 0.2, 10);
    q.mat(0x4a4850, CONCRETO, 0.08).cx(0, 30.4, 0.8, 36, 5, 4.6, 0.12, 1).mat(C, CONCRETO, 0.06).cx(0, 33.6, 0.8, 38, 1.4, 5.4, 0.12, 1); placa(q, 7, 1.62, M.t(0, 30.5, 3.0), 0.35);
    for (const s of [-1, 1]) { for (let a = 0; a < 5; a++) for (const x of [17.4, 20.8]) { const l = r() < 0.4; q.mat(PRETO, REBOCO, 0.1).cx(s * x, 5 + a * 5.6, -0.9, 2.1, 4, 0.3, 0.03, 1).mat(l ? BRASA : 0x2c343f, JANELA, 0.7, 0, l ? 0.9 : 0.15).cx(s * x, 5 + a * 5.6, -0.8, 1.6, 3.4, 0.3, 0.03, 1); } bandeira(q, s * 19.1, 31, 0.4, 4.4, 15); }
    // torre com o olho
    q.mat(0x8f8b8d, CONCRETO, 0.06).cx(0, 45, -9, 14, 24, 12, 0.1, 1).mat(E, CONCRETO, 0.06); for (const s of [-1, 1]) q.cx(s * 6.6, 45.6, -3, 1.6, 25, 1.6, 0.08, 1); q.mat(0x3a3a42, CONCRETO, 0.1).cx(0, 58, -9, 16, 2, 14, 0.12, 1);
    q.mat(PRETO, PLASTICO, 0.4).em(M.t(0, 59, -9), e => e.cil(7.4, 7.4, 0.7, 26)).em(M.t(0, 59.6, -9), e => e.cil(4.6, 5.1, 8.4, 26)).mat(BRASA, PLASTICO, 0.4, 0, 0.35).em(M.t(0, 60, -9), e => e.cil(4.85, 4.9, 1.8, 26)); // a cartola gigante do prefeito
    q.mat(PRETO, PLASTICO, 0.6).em(M.de(M.t(0, 47, -3.2), M.rx(PI / 2)), e => e.cil(5.3, 5.3, 1, 36)).mat(0xf2ece4, PLASTICO, 0.6, 0, 0.5).em(M.de(M.t(0, 47, -2.8), M.rx(PI / 2)), e => e.cil(4.6, 4.6, 0.8, 36));
  });
}

// ---------- a avenida ----------
const BORDA = 5.6, PAREDE = 9.4, PEDAGIO = -25, FIM = -86, LOJAS_D = [5, 1, 14, 4, 17, 2, 6, 3, 18], LOJAS_E = [3, 16, 2, 5, 1, 6, 17, 4, 5], CART = [20, 28, 23, 11, 24, 30, 26, 21, 19];
function montarCidade() {
  pintarPlacas(); const r = semente(2512); let b = new Malha();
  b.mat(0x4a4b53, ASFALTO, 0.12).cx(0, -0.85, -20, BORDA * 2, 1, 150, 0.02, 1).mat(0x8b888b, PISO, 0.14); for (const s of [-1, 1]) b.cx(s * (BORDA + 12), -0.5, -20, 24, 1, 150, 0.02, 1);
  for (const s of [-1, 1]) for (let i = 0; i < 46; i++) b.mat(i % 2 ? 0xc9c4c0 : SANGUE, PEDRA, 0.1).cx(s * BORDA, -0.12, 30 - i * 2.4, 0.6, 0.5, 2.34, 0.07, 1); // meio-fio vermelho e cinza: proibido parar
  b.mat(0xd8d4d0, PLASTICO, 0.1); for (let i = 0; i < 16; i++) { const z = 26 - i * 5.6; if ((z < -4 && z > -12) || (z < -18 && z > -32)) continue; b.cx(0, -0.34, z, 0.34, 0.06, 3, 0.02, 1); } for (let i = 0; i < 7; i++) b.cx(-4.5 + i * 1.5, -0.34, -8, 0.8, 0.06, 5, 0.02, 1);
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const L = s > 0 ? LOJAS_D : LOJAS_E, tipo = (i * 2 + (s > 0 ? 0 : 1)) % 3; bloco(b, M.de(M.t(s * PAREDE, 0, 24 - i * 11.3), M.ry(-s * PI / 2)), { w: 11.2, andares: [5, 7, 4, 8, 6, 5, 9, 6, 7][(i + (s > 0 ? 0 : 4)) % 9], tipo, cor: tipo === 1 ? [0x6a3f38, 0x5c4844, 0x4f3a3a][i % 3] : tipo === 2 ? 0x34353d : CINZA[(i * 3 + (s > 0 ? 0 : 2)) % 5], placa: L[i], cartaz: CART[(i + (s > 0 ? 0 : 4)) % 9], cartaz2: [1, 3, 9, 4, 8, 10, 2, 5, 29][(i * 2 + (s > 0 ? 0 : 3)) % 9], porta: i % 2 ? 1 : -1, lado: s }, r); }
  prefeitura(b, M.t(0, 0, FIM), r); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) torre(b, s * (27 + i * 5.6 + r() * 2), -76 - r() * 34, 6 + r() * 3, 40 + r() * 34, CINZA[(i + 2) % 5]);
  // atrás da câmera, para quando ela olha para o outro lado
  for (let i = 0; i < 4; i++) bloco(b, M.de(M.t(-19.5 + i * 13, 0, 47), M.ry(PI)), { w: 12.8, andares: 7 + i % 3, tipo: i % 3, cor: CINZA[i], placa: [2, 4, 0, 17][i], cartaz: CART[i], porta: 1 }, r); for (let i = 0; i < 12; i++) torre(b, -44 + i * 8, 66 + r() * 14, 6.4, 46 + r() * 28, CINZA[i % 5]);
  // pedágio no meio da avenida
  b.em(M.t(0, 0, PEDAGIO), q => {
    cabine(q, 0, 0); q.mat(PRETO, PLASTICO, 0.4); for (const s of [-1, 1]) q.cx(s * 6.6, 8.6, 0, 0.9, 17.2, 1.2, 0.08, 1); q.cx(0, 16.6, 0, 14.4, 1.6, 1.6, 0.1, 1).mat(BRASA, LISTRA, 0.3, 0, 0.1).cx(0, 15.5, 0.4, 13.4, 0.7, 1.2, 0.05, 1); placa(q, 0, 1.75, M.t(0, 19.9, 0.4), 0.45);
    for (const s of [-1, 1]) { placa(q, 11, 0.5, M.t(s * 3.6, 14.2, 0.7), 0.7); q.mat(BRASA, JANELA, 0.3, 0, 2.4).bola(s * 5.6, 14.3, 0.8, 0.45, 0.45, 0.2, 10).mat(METAL, PLASTICO, 0.6).cx(s * 1.9, 1.9, 2.6, 0.7, 3.8, 0.7, 0.08, 1); }
  });
  for (const s of [-1, 1]) { for (const z of [12, -13, -38, -54]) poste(b, s * (BORDA + 0.7), z, s); catraca(b, s * 7.6, -16.4, 2.9); arvoreSeca(b, s * 7.4, -33, 1, r); corrente(b, s * (BORDA + 0.5), -40, s * (BORDA + 0.5), -52, 4);
    b.mat(PRETO, PLASTICO, 0.45).cx(s * 6.4, 5.4, -3.6, 0.28, 10.8, 0.28, 0.05, 1).cx(s * 6.0, 10.7, -3.6, 1.1, 0.2, 0.2, 0.04, 1); placa(b, s > 0 ? 21 : 20, 0.5, M.t(s * 6.9, 6.6, -3.4), 0.35); }
  b.mat(0x101014, PLASTICO, 0.2); for (const [z, y] of [[4, 27], [-14, 24], [-36, 28], [-50, 25]]) for (const d of [0, 1.1]) { const P = []; for (let i = 0; i <= 10; i++) { const k = i / 10; P.push([mix(-9.4, 9.4, k), y + d - 9 * k * (1 - k), z + d * 2 + k * 3]); } b.tubo(P, () => [0.07, 0.07], 5, [0, 1, 0.2]); }
  W.fixo = b.gpu();
  const faz = (n, f) => { const q = new Malha(); f(q); W[n] = q.gpu(); };
  faz('cancela', q => { q.mat(BRASA, LISTRA, 0.4, 0, 0.12).cx(2.35, 0, 0, 4.7, 0.42, 0.3, 0.06, 1).mat(PRETO, PLASTICO, 0.5).cx(-0.4, 0, 0, 1.1, 0.9, 0.7, 0.1, 1).mat(BRASA, JANELA, 0.3, 0, 2.4).bola(4.7, 0, 0.1, 0.24, 0.24, 0.24, 8); placa(q, 9, 0.24, M.t(2.6, 0, 0.16), 0.4); });
  faz('pupila', q => q.mat(BRASA, PLASTICO, 0.7, 0, 0.9).em(M.rx(PI / 2), e => e.cil(2.5, 2.5, 0.5, 30)).mat(0x0c0c10, PLASTICO, 0.9).em(M.de(M.t(0, 0, 0.3), M.rx(PI / 2)), e => e.cil(1.3, 1.3, 0.4, 26)).mat(0xffffff, JANELA, 0.3, 0, 1.5).bola(-0.7, 0.8, 0.7, 0.4, 0.4, 0.12, 10));
  faz('palpebra', q => q.mat(0x4a2524, PLASTICO, 0.3).em(M.rx(PI / 2), e => e.cil(4.7, 4.7, 0.3, 30)));
  faz('camera', q => q.mat(0xb8b6b8, PLASTICO, 0.5).cx(0, 0, 0.5, 0.95, 0.85, 2.2, 0.12, 2).mat(PRETO, PLASTICO, 0.9).em(M.de(M.t(0, 0, 1.6), M.rx(PI / 2)), e => e.cil(0.36, 0.36, 0.3, 16)).mat(BRASA, JANELA, 0.3, 0, 2.4).bola(0.3, 0.32, 1.62, 0.1, 0.1, 0.1, 6));
  faz('dirigivel', q => { q.mat(0x55545e, PLASTICO, 0.35).bola(0, 0, 0, 9, 3.4, 3.4, 26).mat(SANGUE, PLASTICO, 0.4).cx(0, 0, 0, 4, 6.94, 6.94, 3.2, 8); for (const a of [0, 1, 2, 3]) q.em(M.de(M.t(-7.4, 0, 0), M.rx(a * PI / 2)), e => e.chapa([[-2.2, 0.8], [1.4, 0.8], [0, 4], [-2.2, 4]], 0.3, 0.05)); q.mat(PRETO, PLASTICO, 0.5).cx(0.6, -3.8, 0, 4, 1.2, 1.6, 0.3, 3); placa(q, 29, 1.15, M.t(0.4, 0.1, 3.42), 0.6); placa(q, 29, 1.15, M.de(M.t(0.4, 0.1, -3.42), M.ry(PI)), 0.6); q.mat(BRASA, JANELA, 0.3, 0, 2.6).bola(0.6, -4.6, 0, 0.35, 0.35, 0.35, 8); });
  faz('multa', q => { placa(q, 24, 0.22, M.id(), 0.3); });
}

// ---------- o que se mexe ----------
const olhoVigia = (t, x = 0, z = FIM) => { const a = 1.5 * Math.sin(t * 0.7), pis = Math.pow(Math.max(0, Math.sin(t * 1.1 + 2)), 40), m = M.t(x, 47, z - 2.2); return [{ peca: W.pupila, m: M.de(m, M.t(a, 0.35 * Math.sin(t * 1.3) - 0.8, 0)), semSombra: true }, { peca: W.palpebra, m: M.de(m, M.t(0, 0.2 + 4.4 - 3.4 * pis, 0.9), M.s(1, 0.42 + 0.3 * pis, 1)), semSombra: true }]; };
const cancelas = (t, aberta = 0, z = PEDAGIO + 2.6) => [1, -1].map(s => ({ peca: W.cancela, m: M.de(M.t(s * 1.9, 3.7, z), M.ry(s > 0 ? 0 : PI), M.rz((s > 0 ? 1 : 1) * (0.03 * Math.sin(t * 9 + s) + 1.35 * (typeof aberta === 'function' ? aberta(s) : aberta)))) }));
const vigias = (t, alvo = [0, 6, 0]) => [1, -1].map(s => { const p = [s * 5.5, 10.2, -3.6], d = V.sub(alvo, p); return { peca: W.camera, m: M.de(M.t(...p), M.ry(Math.atan2(d[0], d[2]) + 0.2 * Math.sin(t * 1.4 + s)), M.rx(Math.atan2(-d[1], Math.hypot(d[0], d[2])))) }; });
const dirigivel = (t, x = -9, y = 40, z = -58, v = 1.3) => ({ peca: W.dirigivel, m: M.de(M.t(x + v * t, y + 0.6 * Math.sin(t * 0.8), z), M.ry(0.16), M.rz(0.02 * Math.sin(t))), semSombra: true });
const multas = (t, n = 10, w = 9, z = -4, y = 0) => [...Array(n)].map((_, i) => { const f = (t * 0.16 + i * 0.619) % 1; return { peca: W.multa, m: M.de(M.t(-w + ((i * 4.7 + t * 3.2) % (2 * w)), y + 15 * (1 - f) + 0.8 * Math.sin(t * 3 + i), z - (i % 4) * 3), M.ry(0.7 * Math.sin(t * 2.2 + i)), M.rx(0.8 * Math.sin(t * 2.9 + i * 2)), M.rz(0.5 * Math.sin(t * 1.7 + i))) }; });
const ceu = t => [dirigivel(t)];
const cidade = (t, m = {}) => [{ peca: W.fixo, m: M.id(), fixa: true }, dirigivel(t, -7, 60, -62), ...olhoVigia(t), ...cancelas(t, m.aberta), ...vigias(t, m.alvo)];

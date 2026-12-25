'use strict';
/* Base das tomadas: câmera, personagens, enfeites em 2D e o roteiro amarrado aos tempos de cada frase. */
const CEUS = {
  dia: [[.34, .92, 1.75], [.02, .25, 1.5]], tarde: [[1.45, .50, .13], [.08, .24, .92]], noite: [[.10, .12, .32], [.008, .012, .09]],
  manha: [[1.35, .62, .34], [.07, .36, 1.3]], nublado: [[.42, .52, .72], [.10, .16, .34]], chuva: [[.20, .25, .40], [.035, .055, .14]], tempestade: [[.11, .14, .26], [.012, .016, .06]]
};
function cam(x, y, z, h, giro = 0, elev = 0.03, fov = 32) {
  const F = fov * GR, d = h / (2 * Math.tan(F / 2));
  return { olho: [x + Math.sin(giro) * Math.cos(elev) * d, y + Math.sin(elev) * d, z + Math.cos(giro) * Math.cos(elev) * d], alvo: [x, y, z], fov: F, foco: d };
}
const zoom = (a, b, k) => mix(a, b, suave(0, 1, k));
// ---------- quem aparece ----------
const bento = (t, o = {}) => ({ q: 'bento', x: -2.9, y: 0, z: 0, t, ...o });
const jesus = (t, o = {}) => ({ q: 'jesus', x: 2.9, y: 0, z: 0, t, ...o });
function boneco(s) {
  const extra = {}; for (const k of ['boca', 'passo', 'ajoelha', 'inclina', 'ginga', 'dy', 'amp', 'cab', 'bE', 'bD']) if (s[k] !== undefined) extra[k] = s[k];
  return gente(s.q, s.x + (s.jx || 0), s.z, s.giro || 0, s.ato || 'parado', s.t, extra, s.y);
}
function cena(lugar, c, itens = [], extra = {}) {
  return { ...extra, L: [fixa(lugar), ...itens.flat(Infinity), ...(extra.spr || []).flatMap(boneco)], c, ceu: CEUS[extra.ceu || 'dia'], noite: extra.noite || 0, centro: extra.centro || [0, 3, -5] };
}
// deitado de lado, com a cabeça para a esquerda
function deitado(tipo, x, y, z, t, boca = 'sorriso') {
  const R = M.de(M.t(x, y + 1.4, z), M.rz(PI / 2 - 0.12), M.t(0, -5.2, 0));
  return pessoa(tipo, 0, 0, 0, 0, { boca, bE: [0.5, -0.2], bD: [0.9, -0.3], cab: [0.1, 0, 0.12 + 0.02 * Math.sin(t * 2)] }).map(p => ({ ...p, m: M.mul(R, p.m) }));
}
const mover = (lista, m) => lista.flat(Infinity).map(p => ({ ...p, m: M.mul(m, p.m), fixa: false }));
const pulo = (u, alt = 0.9, f = 5.5) => alt * Math.abs(Math.sin(u * f)) * Math.exp(-u * 0.7);
// chuva em três dimensões: duas cortinas que caem em ciclo
const chuva = (t, z = -13, x = 0) => [0, 1].map(i => coisa('gotas', x + i * 2, ((i * 17 - t * 30) % 34 + 34) % 34 - 6, z - i * 2));
const nuvens = (t, k = 1, y = 24, z = -30) => [[-15, 0], [0, 2.5], [15, -0.5], [-7, 6], [9, 7]].map(([x, dy], i) => coisa('nuvemEscura', x + (1 - k) * (i % 2 ? 34 : -34) + Math.sin(t * 0.5 + i), y + dy, z - i, 0, 1.25));

// ---------- enfeites em 2D ----------
function brilho(g, x, y, r, a = 0.6, cor = '255,226,120') { const G2 = g.createRadialGradient(x, y, 0, x, y, r); G2.addColorStop(0, `rgba(${cor},${a})`); G2.addColorStop(1, `rgba(${cor},0)`); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = G2; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function estrela(g, x, y, r, a = 1, cor = '#fff3a0') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = cor; g.beginPath(); for (let i = 0; i < 8; i++) { const q = i / 8 * 2 * PI, R = i % 2 ? r * 0.28 : r; g.lineTo(x + Math.cos(q) * R, y + Math.sin(q) * R); } g.closePath(); g.fill(); g.restore(); }
function faiscas(g, x, y, raio, u, n = 9) { for (let i = 0; i < n; i++) { const q = i * 2.39996, d = raio * (0.45 + 0.55 * ((i * 7 % n) / n)); estrela(g, x + Math.cos(q) * d, y + Math.sin(q) * d * 0.8, 20 + (i % 3) * 9, lim(Math.sin(u * 5 + i * 1.3) * 0.7 + 0.45, 0, 1) * suave(0, 0.2, u)); } }
function zzz(g, x, y, t) { g.save(); g.textAlign = 'center'; g.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const f = (t * 0.55 + i / 3) % 1; g.globalAlpha = Math.sin(f * PI); g.font = `900 ${44 + f * 46}px "Arial Black", Arial`; g.lineWidth = 10; g.strokeStyle = '#1b2a66'; const px = x + f * 90 + 14 * Math.sin(f * 7), py = y - f * 190; g.strokeText('z', px, py); g.fillStyle = '#dff0ff'; g.fillText('z', px, py); } g.restore(); }
function coracao(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(-105, -5, -72, -92, 0, -38); g.bezierCurveTo(72, -92, 105, -5, 0, 62); g.closePath(); g.lineWidth = 14; g.strokeStyle = '#3a0712'; g.stroke(); g.fillStyle = '#ff2f4f'; g.fill(); g.restore(); }
const bate = u => 1 + [0.1, 0.75, 1.4, 2.05].reduce((s, b) => s + (u >= b ? 0.3 * Math.exp(-(u - b) * 9) : 0), 0);
function raioDeLuz(g, x, a) { const G2 = g.createLinearGradient(0, 0, 0, 1500); G2.addColorStop(0, `rgba(255,244,190,${a})`); G2.addColorStop(1, 'rgba(255,244,190,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = G2; g.beginPath(); g.moveTo(x - 110, 0); g.lineTo(x + 110, 0); g.lineTo(x + 420, 1500); g.lineTo(x - 420, 1500); g.closePath(); g.fill(); g.restore(); }
// relâmpago: clarão curto e um raio desenhado no céu
function relampago(g, u, x = 700) { if (u < 0 || u > 0.4) return; const a = (u < 0.08 ? 1 : u < 0.14 ? 0.2 : u < 0.22 ? 0.8 : 1 - (u - 0.22) / 0.18); g.save(); g.fillStyle = `rgba(225,235,255,${0.42 * a})`; g.fillRect(0, 0, 1080, 1920); g.globalAlpha = a; g.strokeStyle = '#fffbe0'; g.lineWidth = 16; g.lineJoin = 'round'; g.shadowColor = '#bcd4ff'; g.shadowBlur = 40; g.beginPath(); [[0, 0], [-60, 190], [10, 210], [-80, 420], [-20, 430], [-110, 620]].forEach(([dx, dy], i) => i ? g.lineTo(x + dx, dy) : g.moveTo(x + dx, dy)); g.stroke(); g.restore(); }
function contador(g, n) { g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffd21f'; g.strokeStyle = '#2a1640'; g.lineWidth = 12; g.beginPath(); g.roundRect(390, 150, 300, 150, 40); g.fill(); g.stroke(); g.fillStyle = '#2a1640'; g.font = '900 92px "Arial Black", Arial'; g.fillText(n, 540, 215); g.font = '900 34px "Arial Black", Arial'; g.fillText('DIAS', 540, 272); g.restore(); }

// ---------- o roteiro nos tempos da voz ----------
const FRASES = (() => { const f = [[]]; for (const p of EP.palavras) { f[f.length - 1].push(p); if (/[.?!]$/.test(p[2])) f.push([]); } if (!f[f.length - 1].length) f.pop(); return f; })();
const inicio = n => n < FRASES.length ? FRASES[n][0][0] : EP.duracao;
const palavra = (n, k) => FRASES[n][Math.min(k, FRASES[n].length - 1)][0];
const TOMADAS = [], EFEITOS = [];
/* divide a frase n entre as tomadas, cortando sempre no começo de uma palavra */
function frase(n, ...tomadas) {
  const a = n ? inicio(n) : 0, b = inicio(n + 1), P = FRASES[n].map(p => p[0]); let ult = a;
  tomadas.forEach((f, i) => { let q = a; if (i) { const alvo = a + (b - a) * i / tomadas.length; q = P.filter(x => x > ult + 0.45).reduce((m, x) => Math.abs(x - alvo) < Math.abs(m - alvo) ? x : m, Infinity); if (!isFinite(q)) q = alvo; } ult = q; TOMADAS.push([q, f]); });
}
const som = (n, k, tipo, d = 0, dur) => EFEITOS.push([palavra(n, k) + d, tipo, dur]);

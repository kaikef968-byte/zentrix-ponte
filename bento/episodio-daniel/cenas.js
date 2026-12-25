'use strict';
/* As tomadas, na ordem da narração: [início em segundos, o que se vê]. Cada uma recebe (u = segundos dentro
   da tomada, t = tempo do filme, k = 0..1) e devolve a cena 3D, a câmera e, no presente, o Bento e o Jesus. */

const CEUS = {
  dia: [[.34, .92, 1.75], [.02, .25, 1.5]], tarde: [[1.45, .50, .13], [.08, .24, .92]], noite: [[.10, .12, .32], [.008, .012, .09]],
  cova: [[.55, .30, .55], [.05, .06, .30]], manha: [[1.35, .62, .34], [.07, .36, 1.3]], meio: [[.45, 1.1, 1.9], [.02, .3, 1.65]], fim: [[1.5, .34, .10], [.13, .05, .50]]
};
/* câmera que olha para (x, y, z) mostrando "h" unidades de altura */
function cam(x, y, z, h, giro = 0, elev = 0.03, fov = 32) {
  const F = fov * GR, d = h / (2 * Math.tan(F / 2));
  return { olho: [x + Math.sin(giro) * Math.cos(elev) * d, y + Math.sin(elev) * d, z + Math.cos(giro) * Math.cos(elev) * d], alvo: [x, y, z], fov: F, foco: d };
}
const zoom = (a, b, k) => mix(a, b, suave(0, 1, k));
function cena(lugar, c, itens = [], extra = {}) {
  return { ...extra, L: [fixa(lugar), ...itens.flat(Infinity), ...(extra.spr || []).flatMap(boneco)], c, ceu: CEUS[extra.ceu || 'dia'], noite: extra.noite || 0, centro: extra.centro || [0, 3, -5] };
}
// pessoa deitada de lado, com a cabeça para a esquerda
function deitado(tipo, x, y, z, t, boca = 'sorriso') {
  const R = M.de(M.t(x, y + 1.4, z), M.rz(PI / 2 - 0.12), M.t(0, -5.2, 0));
  return pessoa(tipo, 0, 0, 0, 0, { boca, bE: [0.5, -0.2], bD: [0.9, -0.3], cab: [0.1, 0, 0.12 + 0.02 * Math.sin(t * 2)] }).map(p => ({ ...p, m: M.mul(R, p.m) }));
}
// ---------- presente: Bento e Jesus, bonecos como os outros ----------
const bento = (t, o = {}) => ({ q: 'bento', x: -2.9, y: 0, z: 0, t, ...o });
const jesus = (t, o = {}) => ({ q: 'jesus', x: 2.9, y: 0, z: 0, t, ...o });
function boneco(s) {
  const extra = {}; for (const k of ['boca', 'passo', 'ajoelha', 'inclina', 'ginga', 'dy', 'amp', 'cab', 'bE', 'bD']) if (s[k] !== undefined) extra[k] = s[k];
  if (s.dy !== undefined && s.ato === 'festa') delete extra.dy;
  return gente(s.q, s.x + (s.jx || 0), s.z, s.giro || 0, s.ato || 'parado', s.t, extra, s.y);
}
const pulo = (u, alt = 0.9, f = 5.5) => alt * Math.abs(Math.sin(u * f)) * Math.exp(-u * 0.7);

// ---------- a linha do tempo foi desenhada sobre a narracao anterior; aqui ela passa para a voz nova ----------
const ANCORAS = (() => { const a = [[0, 0]]; for (const p of EP.palavras) if (p[3] > a[a.length - 1][0] + 0.001 && p[0] > a[a.length - 1][1] + 0.001) a.push([p[3], p[0]]); a.push([EP.duracaoAnterior, EP.duracao]); return a; })();
function novoTempo(t) { let i = 1; while (i < ANCORAS.length - 1 && ANCORAS[i][0] < t) i++; const [a0, n0] = ANCORAS[i - 1], [a1, n1] = ANCORAS[i]; return mix(n0, n1, (t - a0) / (a1 - a0)); }

// ---------- enfeites desenhados em 2D ----------
function brilho(g, x, y, r, a = 0.6, cor = '255,226,120') { const G2 = g.createRadialGradient(x, y, 0, x, y, r); G2.addColorStop(0, `rgba(${cor},${a})`); G2.addColorStop(1, `rgba(${cor},0)`); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = G2; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function estrela(g, x, y, r, a = 1, cor = '#fff3a0') { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = cor; g.beginPath(); for (let i = 0; i < 8; i++) { const q = i / 8 * 2 * PI, R = i % 2 ? r * 0.28 : r; g.lineTo(x + Math.cos(q) * R, y + Math.sin(q) * R); } g.closePath(); g.fill(); g.restore(); }
function faiscas(g, x, y, raio, u, n = 9) { for (let i = 0; i < n; i++) { const q = i * 2.39996, d = raio * (0.45 + 0.55 * ((i * 7 % n) / n)); estrela(g, x + Math.cos(q) * d, y + Math.sin(q) * d * 0.8, 20 + (i % 3) * 9, lim(Math.sin(u * 5 + i * 1.3) * 0.7 + 0.45, 0, 1) * suave(0, 0.2, u)); } }
function zzz(g, x, y, t) { g.save(); g.textAlign = 'center'; g.lineJoin = 'round'; for (let i = 0; i < 3; i++) { const f = (t * 0.55 + i / 3) % 1; g.globalAlpha = Math.sin(f * PI); g.font = `900 ${44 + f * 46}px "Arial Black", Arial`; g.lineWidth = 10; g.strokeStyle = '#1b2a66'; const px = x + f * 90 + 14 * Math.sin(f * 7), py = y - f * 190; g.strokeText('z', px, py); g.fillStyle = '#dff0ff'; g.fillText('z', px, py); } g.restore(); }
function coracao(g, x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(-105, -5, -72, -92, 0, -38); g.bezierCurveTo(72, -92, 105, -5, 0, 62); g.closePath(); g.lineWidth = 14; g.strokeStyle = '#3a0712'; g.stroke(); g.fillStyle = '#ff2f4f'; g.fill(); g.restore(); }
const batidas = [8.2, 8.98, 9.7]; // reposicionadas no fim do arquivo
const bate = t => 1 + batidas.reduce((s, b) => s + (t >= b ? 0.34 * Math.exp(-(t - b) * 9) : 0), 0);
function raioDeLuz(g, x, a) { const G2 = g.createLinearGradient(0, 0, 0, 1500); G2.addColorStop(0, `rgba(255,244,190,${a})`); G2.addColorStop(1, 'rgba(255,244,190,0)'); g.save(); g.globalCompositeOperation = 'screen'; g.fillStyle = G2; g.beginPath(); g.moveTo(x - 110, 0); g.lineTo(x + 110, 0); g.lineTo(x + 420, 1500); g.lineTo(x - 420, 1500); g.closePath(); g.fill(); g.restore(); }

// ---------- conjuntos que se repetem ----------
const leoesDormindo = t => [leao(-7.2, -1.5, 0.75, t, { cab: 'dormindo', baixa: 1 }), leao(7.4, -2, -0.8, t, { cab: 'dormindo', baixa: 1 }), leao(0.5, -7.5, 0.1, t, { cab: 'dormindo', baixa: 0.6 })];
const tresInvejosos = (t, ato, x = 0, z = 0, giro = 0) => [gente('inveja1', x - 4.3, z, giro + 0.2, ato, t), gente('inveja2', x, z - 1.2, giro, ato, t), gente('inveja3', x + 4.3, z, giro - 0.2, ato, t)];
const gatoNoQuintal = (t, x, z, s = 1.5, ry = -0.2) => coisa('gato', x, 0.08 * Math.abs(Math.sin(t * 4)), z, ry, s);
const sol = { manha: [-0.95, 0.55, 0.5], meio: [-0.2, 1.0, 0.45], fim: [0.95, 0.5, 0.5] };

// a cova vista do gancho: Daniel no alto, no meio dos leões
function alto(t, olhos) {
  const sobe = l => l.map(p => ({ ...p, m: M.mul(M.t(0, 5.2, 0), p.m) }));
  return [coisa('laje', 0, 0, -8.6), gente('daniel', 0, -8, 0, 'orar', t, { ajoelha: 1 }, 5.2),
    sobe(leao(-5.3, -7.6, 0.6, t, { cab: olhos, esc: 0.92 })), sobe(leao(5.4, -7.4, -0.65, t, { cab: 'dormindo', baixa: 1, esc: 0.92 }))];
}

const TOMADAS = [
  // ---------- gancho ----------
  [0.00, (u, t, k) => cena('cova', cam(0, 7.6, -3, zoom(31, 29, k), 0, 0.13), [alto(t, u < 0.45 ? 'acordado' : 'bocejo')], { ceu: 'cova', noite: 0.12, centro: [0, 3, -4], spr: [bento(t, { x: -4.3, z: 4.5, giro: 0.2, dy: pulo(u, 0.6) }), jesus(t, { x: 4.5, z: 4.5, giro: -0.2 })], over: g => faiscas(g, 540, 560, 230, u, 7) })],
  [1.15, (u, t, k) => cena('cova', cam(1.2, 6.4, -1, zoom(17, 14.5, k), 0.14, 0.05), [gente('daniel', -1.6, -2, 0.25, 'orar', t, { ajoelha: 1, boca: 'sorriso' }), leao(4.6, -1.2, -0.75, t, { cab: u < 0.15 ? 'acordado' : 'bocejo', esc: 1.05 })], { ceu: 'cova', noite: 0.12 })],
  [2.12, (u, t, k) => cena('cova', cam(0, 4.6, -2, zoom(27, 24, k), -0.1, 0.16), [deitado('daniel', 0.4, 0, -0.5, t), leoesDormindo(t)], { ceu: 'cova', noite: 0.2, over: g => zzz(g, 420, 820, t) })],
  [3.78, (u, t, k) => cena('cova', cam(0, 6.2, -2, zoom(20, 18, k), 0.05, 0.08), [gente('daniel', 0, -1.5, 0, 'erguer', t, { boca: 'riso' }), leoesDormindo(t)], { ceu: 'cova', over: g => { raioDeLuz(g, 540, 0.35); faiscas(g, 540, 760, 380, u); } })],
  [4.92, (u, t, k) => cena('cova', cam(0, 8.2, -1.5, zoom(11.5, 10, k)), [gente('daniel', 0, -1.5, 0, 'festa', t), leoesDormindo(t)], { ceu: 'cova', over: g => faiscas(g, 540, 820, 470, u, 11) })],
  // ---------- o medo do Bento ----------
  [6.12, (u, t, k) => cena('quintal', cam(-0.5, 6.8, 0, zoom(28, 25, k)), [coisa('balde', 3.6, 0, -2, 0, 1.3)], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { x: -2.4, cab: [0, 0.5, 0] })] })],
  [6.95, (u, t, k) => cena('quintal', cam(4.2, 2.4, -2, zoom(13, 11.5, k), -0.1, 0.16), [coisa('balde', 3.6 + 2.2 * suave(0.05, 0.5, u), 1.1 * suave(0.05, 0.45, u), -2, 0.3, 1.3, -1.62 * suave(0.05, 0.45, u))], { ceu: 'tarde', sol: sol.fim, over: g => faiscas(g, 560, 900, 260, u < 0.5 ? u : 0, 6) })],
  [8.10, (u, t, k) => cena('quintal', cam(-2.9, 7.4, 0, zoom(17, 15.5, k)), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { x: -3.5, jx: 0.09 * Math.sin(t * 40), ato: 'maos', boca: 'susto' })], over: g => coracao(g, 870, 760, 1.6 * bate(t)) })],
  [9.45, (u, t, k) => cena('quintal', cam(5.5, 3, -5, zoom(13, 11, k)), [coisa('balde', 5.8, 1.1, -2, 0.3, 1.3, -1.62)], { ceu: 'noite', noite: 0.45, over: g => { g.save(); g.fillStyle = 'rgba(8,10,40,.42)'; g.fillRect(0, 0, 1080, 1920); g.restore(); olhos(g, 500, 850, t); coracao(g, 870, 520, 1.3 * bate(t)); } })],
  [10.45, (u, t, k) => cena('quintal', cam(-2.4, 7, 0, zoom(21, 19, k), 0.08), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { x: -2.9, jx: 0.05 * Math.sin(t * 38) * (1 - k), ato: 'triste' })] })],
  [11.30, (u, t, k) => cena('quintal', cam(-0.6, 6.8, 0, zoom(23, 21.5, k)), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { x: -3, ato: 'orar', boca: 'sorriso', dy: pulo(u, 0.5) })], under: (g, P) => brilho(g, ...P(3.6, 6, 0), 520, 0.85 * suave(0.05, 0.7, u)), over: (g, P) => faiscas(g, ...P(3.6, 7, 0), 300, u) })],
  // ---------- Jesus chega ----------
  [13.08, (u, t, k) => cena('quintal', cam(0, 6.4, 0, zoom(27, 25, k)), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { giro: 0.45 * suave(0.2, 0.9, u) }), jesus(t, { x: mix(10.5, 2.9, suave(0, 1.15, u)), giro: -0.4, ...(u < 1.15 ? { passo: u * 10 } : {}) })], under: (g, P) => brilho(g, ...P(mix(10.5, 2.9, suave(0, 1.15, u)), 7, 0), 560, 0.65), over: (g, P) => faiscas(g, ...P(mix(10.5, 2.9, suave(0, 1.15, u)), 7, 0), 360, u) })],
  [14.48, (u, t, k) => cena('quintal', cam(2.9, 8.2, 0, zoom(17.5, 16, k), -0.05), [], { ceu: 'tarde', sol: sol.fim, spr: [jesus(t, { ato: 'falar', boca: 'riso' })], under: (g, P) => brilho(g, ...P(2.9, 9, 0), 700, 0.55) })],
  [15.68, (u, t, k) => cena('quintal', cam(0, 7.6, 0, zoom(25, 23.5, k), 0.06), [coisa('rolo', 0, 15.4 + 0.15 * Math.sin(t * 2), -1.5, 0, suave(0.3, 0.75, u) + 0.001)], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { giro: 0.2, cab: [-0.22, 0.1, 0] }), jesus(t, { giro: -0.2, ato: 'erguer', boca: 'riso' })], under: (g, P) => brilho(g, ...P(0, 15.4, -1.5), 420, 0.8 * suave(0.3, 0.8, u)), over: (g, P) => faiscas(g, ...P(0, 15.4, -1.5), 260, Math.max(0, u - 0.4)) })],
  // ---------- quem era Daniel ----------
  [17.28, (u, t, k) => cena('quarto', cam(0, 6.3, -2, zoom(22, 19.5, k), 0.12), [gente('daniel', 0, -2.5, 0, 'orar', t, { ajoelha: 1 })], { ceu: 'manha', sol: sol.manha, over: g => raioDeLuz(g, 620, 0.22) })],
  [18.42, (u, t, k) => cena('quarto', cam(0, 6.6, -2.5, zoom(12, 10.6, k), -0.08), [gente('daniel', 0, -2.5, 0, 'orar', t, { ajoelha: 1, cab: [-0.14, 0, 0] })], { ceu: 'manha', sol: sol.manha, over: g => faiscas(g, 540, 760, 440, u, 8) })],
  [19.74, (u, t, k) => cena('palacio', cam(-3.4, 6, 0, zoom(21, 19, k), 0.2), [gente('daniel', -4.5, -1, 0.35, 'escrever', t), coisa('pergaminho', -2.6, 5.2, 0.9, 0.35, 1.2), coisa('pena', -2.6 + 0.2 * Math.sin(t * 11), 5.4, 1.4, 0, 1)], {})],
  [20.54, (u, t, k) => cena('palacio', cam(0, 7.4, -5, zoom(27, 24, k)), [gente('rei', 0, -10.5, 0, 'parado', t, {}, 2.1), gente('daniel', -5.5, -3, 0.7, 'parado', t), gente('guarda', 6.4, -6, -0.4, 'parado', t)], {})],
  [21.45, (u, t, k) => cena('palacio', cam(-3, 5.8, 0, zoom(17, 15.5, k), -0.16, 0.08), [gente('daniel', -4.2, -1, 0.3, 'escrever', t, { boca: 'riso' }), coisa('pergaminho', -2.2, 4.9, 1.1, -0.2, 1.3), coisa('pergaminho', 0.6, 4.9 + 0.1 * Math.sin(t * 3), 0.6, 0.3, 1.0), gente('servo', 4.6, -2, -0.5, 'parado', t)], {})],
  [22.55, (u, t, k) => cena('palacio', cam(0, 8.6, 0, zoom(9.5, 8.4, k)), [coisa('rolo', 0, 8.6, 2, 0.12 * Math.sin(t * 1.6), suave(0, 0.2, u) * 0.6 + 0.4)], { over: g => faiscas(g, 540, 820, 470, u, 10) })],
  [23.68, (u, t, k) => cena('palacio', cam(0, 6.8, -1, zoom(20, 18, k), -0.1), [gente('rei', 2.7, -1.5, -0.35, 'apontar', t, { boca: 'riso' }), gente('daniel', -2.9, -0.8, 0.35, 'parado', t, { boca: 'riso' })], {})],
  [24.76, (u, t, k) => cena('palacio', cam(1.4, 9.2, -1.5, zoom(10, 9, k), 0.05), [gente('rei', 1.4, -1.5, -0.1, 'falar', t, { boca: 'riso' })], {})],
  // ---------- a inveja ----------
  [25.66, (u, t, k) => cena('patio', cam(0, 6.4, -1, zoom(25, 22, k), 0.1), [tresInvejosos(t, 'parado', 1.5, -1), gente('daniel', -8.5, -9, 0.4, 'escrever', t)], {})],
  [27.02, (u, t, k) => cena('patio', cam(1.5, 8.6, -1.5, zoom(13.5, 12, k), -0.08), [tresInvejosos(t, 'cruzar', 1.5, -1).map(x => x), gente('inveja2', 1.5, -0.8, 0, 'triste', t, { boca: 'triste' }).slice(0, 0)], { over: g => { g.fillStyle = 'rgba(70,160,30,.14)'; g.fillRect(0, 0, 1080, 1920); } })],
  [28.12, (u, t, k) => cena('patio', cam(-5.6, 6.6, -3, zoom(19, 17, k), 0.3), [gente('inveja1', -5.4, -1.4, -0.5, 'cochichar', t), gente('inveja2', -2.6, -2.6, -0.9, 'cochichar', t), gente('inveja3', -5.0, -5.8, 0.4, 'maos', t)], { ceu: 'tarde', sol: sol.fim })],
  [29.34, (u, t, k) => cena('patio', cam(-4, 8.6, -2, zoom(10.5, 9.4, k), 0.15), [gente('inveja1', -5.6, -2, 0.3, 'maos', t, { boca: 'riso' }), gente('inveja2', -2.0, -2.6, -0.3, 'maos', t, { boca: 'riso' })], { ceu: 'fim', sol: sol.fim })],
  [30.24, (u, t, k) => cena('palacio', cam(0, 6.6, -5, zoom(27, 24, k), -0.18), [gente('rei', 0, -10.5, 0, 'parado', t, {}, 2.1), tresInvejosos(t, 'falar', 0, -2, PI)], {})],
  [31.08, (u, t, k) => cena('palacio', cam(0, 8.4, -1, zoom(14, 12.5, k)), [coisa('rolo', 0, 8.6, 1.5, 0, suave(0, 0.18, u) + 0.001 + 0.12 * Math.exp(-u * 7) * Math.sin(u * 30)), gente('inveja1', -4.6, -1, 0.5, 'apontar', t), gente('rei', 4.6, -1.5, -0.5, 'parado', t)], {})],
  [31.86, (u, t, k) => cena('patio', cam(0, 8.2, -2, zoom(17, 15.5, k)), [{ peca: G.lugar.tabua, m: M.de(M.t(0, 9.6, -2), M.s(suave(0, 0.18, u) * 0.999 + 0.001)) }, gente('guarda', -5.4, -2.6, 0.35, 'parado', t), gente('guarda', 5.4, -2.6, -0.35, 'parado', t)], {})],
  [33.00, (u, t, k) => cena('patio', cam(0, 6, -1, zoom(20, 18, k), 0.14), [gente('servo', -2.6, -1, 0.4, 'orar', t, { ajoelha: 1, boca: 'susto' }), gente('guarda', 2.6, -0.5, -0.6, 'apontar', t, { boca: 'triste' })], {})],
  [34.36, (u, t, k) => cena('palacio', cam(1, 6, -3, zoom(24, 22, k), 0.32), [gente('rei', 5, -6, -1.1, 'parado', t), gente('servo', 0.5, -4.5, 1.35, 'maos', t, { ajoelha: 1 }), gente('inveja3', -4.5, -3.2, 1.35, 'maos', t), gente('daniel', -10, -9, 0.6, 'triste', t).slice(0, 0)], {})],
  [36.30, (u, t, k) => cena('patio', cam(0, 8, -1, zoom(15, 13.5, k), -0.1), [gente('guarda', 0, -1, -0.15, 'apontar', t, { boca: 'triste' }), gente('guarda', -5.8, -3, 0.3, 'parado', t)], { ceu: 'fim', sol: sol.fim })],
  [37.42, (u, t, k) => cena('cova', cam(0, 5, -3, zoom(23, 19.5, k), 0.06, 0.12), [leao(-5.4, -2.5, 0.55, t, { pe: 1, cab: 'acordado' }), leao(5.6, -3.5, -0.6, t, { pe: 1, cab: 'acordado' }), leao(0, -7, 0, t, { cab: u > 0.42 ? 'ruge' : 'acordado', esc: 1.1 })], { ceu: 'cova', noite: 0.3 })],
  // ---------- Daniel não para de orar ----------
  [38.82, (u, t, k) => cena('patio', cam(-0.4, 7, -1, zoom(18, 16, k), 0.18), [gente('daniel', -2.6, -1, 0.55, 'parado', t, { cab: [-0.08, 0.2, 0] }), coisa('rolo', 2.6, 8.2, -1.2, -0.4, 0.85)], {})],
  [39.62, (u, t, k) => cena('patio', cam(-2.6, 8.8, -1, zoom(9.6, 8.8, k)), [gente('daniel', -2.6, -1, 0.1, 'triste', t, { boca: 'triste' })], {})],
  [40.56, (u, t, k) => cena('quarto', cam(0, 6.4, -1, zoom(21, 19.5, k), -0.14), [gente('daniel', mix(7, 1, suave(0, 0.7, u)), -1, -1.0 + suave(0.5, 0.75, u), 'parado', t, u < 0.7 ? { passo: u * 11 } : {})], { ceu: 'meio', sol: sol.meio })],
  [41.26, (u, t, k) => cena('quarto', cam(0.6, 6, -1.5, zoom(15, 13.5, k), 0.2), [gente('daniel', 0.6, -1.5, 0, 'orar', t, { ajoelha: 1, dy: 1.6 * (1 - suave(0, 0.25, u)) })], { ceu: 'meio', sol: sol.meio })],
  [42.20, (u, t, k) => cena('quarto', cam(0, 6.8, -3, zoom(23, 22, k)), [gente('daniel', 0, -3, PI, 'orar', t, { ajoelha: 1 })], { ceu: 'manha', sol: sol.manha, over: g => marcador(g, 1, u) })],
  [42.94, (u, t, k) => cena('quarto', cam(0, 6.8, -3, zoom(22, 21, k)), [gente('daniel', 0, -3, PI, 'orar', t, { ajoelha: 1 })], { ceu: 'meio', sol: sol.meio, over: g => marcador(g, 2, u) })],
  [43.54, (u, t, k) => cena('quarto', cam(0, 6.8, -3, zoom(21, 20, k)), [gente('daniel', 0, -3, PI, 'orar', t, { ajoelha: 1 })], { ceu: 'fim', sol: sol.fim, over: g => marcador(g, 3, u) })],
  [44.08, (u, t, k) => cena('quarto', cam(1.6, 8.5, -6, zoom(20, 17, k), 0.36, 0.06), [gente('daniel', -1.6, -4, PI - 0.3, 'orar', t, { ajoelha: 1 })], { ceu: 'fim', sol: sol.fim })],
  [45.12, (u, t, k) => cena('quarto', cam(0.8, 7.5, -40, zoom(24, 20, k), 0, 0.01), [], { ceu: 'fim', sol: sol.fim, over: g => faiscas(g, 560, 780, 400, u, 7) })],
  [46.10, (u, t, k) => cena('patio', cam(0, 7.6, -1, zoom(21, 19, k), -0.22, -0.05), [gente('inveja1', -3.6, -0.5, PI - 0.5, 'apontar', t), gente('inveja2', 0.4, -2, PI, 'cochichar', t), gente('inveja3', 4.2, -0.8, 0.4, 'apontar', t, { cab: [-0.25, 0, 0] })], {})],
  [47.06, (u, t, k) => cena('quarto', cam(0, 7, -2.5, zoom(17, 13, k), 0.02), [gente('daniel', 0, -2.5, 0, 'orar', t, { ajoelha: 1 })], { ceu: 'meio', sol: sol.meio, over: g => moldura(g) })],
  [48.40, (u, t, k) => cena('patio', cam(0, 6, 0, zoom(23, 22, k)), ['inveja1', 'inveja2', 'inveja3'].map((q, i) => gente(q, -9 + i * 4 + u * 7, -0.5 - i * 0.7, PI / 2 - 0.25, 'parado', t, { passo: t * 13 + i * 2, amp: 0.7, inclina: 0.14 })), {})],
  [49.36, (u, t, k) => cena('palacio', cam(1, 7.2, -4, zoom(20, 18, k), 0.26), [gente('rei', 3.6, -4, -0.8, 'parado', t, { boca: 'susto' }), gente('inveja1', -3.2, -1.6, 0.9, 'apontar', t), gente('inveja2', -5.8, -4, 0.9, 'falar', t)], {})],
  // ---------- o rei triste e a lei ----------
  [50.18, (u, t, k) => cena('palacio', cam(0, 9, -9, zoom(19, 16, k)), [gente('rei', 0, -10.5, 0, 'triste', t, {}, 2.1)], {})],
  [51.02, (u, t, k) => cena('palacio', cam(0, 10.6, -10.3, zoom(9, 8.2, k), 0.12), [gente('rei', 0, -10.5, 0, 'triste', t, {}, 2.1)], {})],
  [52.12, (u, t, k) => cena('palacio', cam(0, 6.8, -2, zoom(21, 19, k), 0.2), [gente('rei', 2.8, -3, -0.5, 'triste', t), gente('daniel', -2.8, -1, 0.55, 'parado', t)], {})],
  [53.06, (u, t, k) => cena('palacio', cam(-2.8, 9, -1, zoom(9.8, 9, k), 0.3), [gente('daniel', -2.8, -1, 0.4, 'parado', t)], {})],
  [53.92, (u, t, k) => cena('palacio', cam(0, 8.6, 1, zoom(12.5, 11.5, k)), [coisa('rolo', 0, 8.6, 2, 0, 1.05 + 0.2 * Math.exp(-Math.max(0, u - 0.46) * 9) * suave(0.44, 0.46, u))], { over: g => { if (u > 0.46) faiscas(g, 640, 990, 220, u - 0.46, 7); } })],
  [54.70, (u, t, k) => cena('palacio', cam(1.6, 8.6, -2, zoom(13, 12, k), -0.15), [gente('rei', 1.6, -2, -0.1, 'triste', t)], { noite: 0.15, ceu: 'fim' })],
  [55.76, (u, t, k) => cena('patio', cam(0, 6.2, 0, zoom(22, 21, k)), [gente('guarda', -5.6 + u * 3.6, -0.6, PI / 2 - 0.2, 'parado', t, { passo: t * 8 }), gente('daniel', -1.6 + u * 3.6, -0.4, PI / 2 - 0.2, 'parado', t, { passo: t * 8 + 2, cab: [0.05, -0.5, 0] }), gente('guarda', 2.4 + u * 3.6, -0.6, PI / 2 - 0.2, 'parado', t, { passo: t * 8 + 4 })], { ceu: 'fim', sol: sol.fim })],
  [56.66, (u, t, k) => cena('boca', cam(0, 6.4, -3, zoom(24, 22, k)), [gente('daniel', 0, mix(2, -4.6, k), PI, 'parado', t, { passo: u * 8 }), gente('guarda', -7.2, -1, 0.9, 'parado', t), gente('guarda', 7.2, -1, -0.9, 'parado', t), coisa('pedra', 13.5, 5.4, -4.6, 0, 1, -0.4)], { ceu: 'fim', sol: sol.fim })],
  [57.48, (u, t, k) => { const x = mix(13.5, 5.2, suave(0, 1.05, u)); return cena('boca', cam(1, 6.6, -4, zoom(23, 21.5, k), -0.12), [coisa('pedra', x, 5.4, -4.4, 0, 1, x / 5.9), gente('guarda', x + 5.6, -3.4, -1.35, 'maos', t, { passo: u * 7, amp: 0.3 })], { ceu: 'fim', sol: sol.fim }); }],
  [58.54, (u, t, k) => { const x = mix(5.2, 0, suave(0, 0.6, u)), t2 = u > 0.6 ? 0.28 * Math.exp(-(u - 0.6) * 7) * Math.sin(u * 50) : 0; const R = cena('boca', cam(0, 6.4, -4, zoom(22, 20.5, k)), [coisa('pedra', x, 5.4, -4.4, 0, 1, x / 5.9)], { ceu: 'fim', sol: sol.fim, over: g => { if (u > 0.6) poeira(g, u - 0.6); } }); R.c.olho[0] += t2; R.c.alvo[0] += t2; return R; }],
  // ---------- dentro da cova ----------
  [59.88, (u, t, k) => cena('cova', cam(0, 5.2, -3, zoom(29, 25, k), -0.05, 0.14), [leao(-6.6 + u * 0.9, -1.5, 1.35, t, { pe: 1, passo: u * 6 }), leao(6.2, -3.5, -0.6, t, { pe: 1 }), leao(0, -8, 0, t, {})], { ceu: 'cova', noite: 0.28 })],
  [60.64, (u, t, k) => cena('cova', cam(3.8, 6.2, -1.5, zoom(9.4, 8, k), -0.3), [leao(4.6, -3, -0.4, t, { pe: 1, olha: 0.1 * Math.sin(t * 3) })], { ceu: 'cova', noite: 0.3 })],
  [61.24, (u, t, k) => cena('cova', cam(0, 5.6, -2, zoom(21, 19, k), 0.18, 0.08), [leao(-5.6, -1.5, 0.6, t, {}), leao(5.6, -2, -0.6, t, {}), gente('daniel', 0, -3, 0, 'parado', t, { boca: 'susto' })], { ceu: 'cova', noite: 0.25 })],
  [62.42, (u, t, k) => cena('cova', cam(0, 5.2, -2, zoom(23, 20, k), -0.14, 0.12), [gente('daniel', 0, -2, 0, 'orar', t, { ajoelha: 1, dy: 1.4 * (1 - suave(0, 0.35, u)) }), leao(-7.4, -2, 0.8, t, { pe: 1, passo: u * 4 }), leao(7.6, -3, -0.8, t, {}), leao(2.5, -9, -0.15, t, {})], { ceu: 'cova', noite: 0.2 })],
  [63.72, (u, t, k) => cena('cova', cam(0, 6.8, -2, zoom(10.4, 9.2, k)), [gente('daniel', 0, -2, 0, 'orar', t, { ajoelha: 1 })], { ceu: 'cova', noite: 0.15, over: g => raioDeLuz(g, 540, 0.2 * suave(0.2, 0.8, u)) })],
  [64.54, (u, t, k) => cena('cova', cam(0, 8.6, -3, zoom(29, 26, k), 0, 0.08), [gente('daniel', 0, -0.5, 0, 'orar', t, { ajoelha: 1 }), gente('anjo', 0, -6, 0, 'erguer', t, {}, mix(14, 2.6, suave(0.05, 1.0, u))), leao(-7.8, -2.5, 0.8, t, {}), leao(7.8, -2.5, -0.8, t, {})], { ceu: 'cova', over: g => { raioDeLuz(g, 540, 0.5 * suave(0, 0.4, u)); faiscas(g, 540, 620, 420, u, 12); } })],
  [65.56, (u, t, k) => cena('cova', cam(0, 11.2, -6, zoom(16, 14, k), 0.08), [gente('anjo', 0, -6, 0, 'maos', t, { boca: 'riso' }, 2.6 + 0.25 * Math.sin(t * 2.5))], { ceu: 'cova', over: g => faiscas(g, 540, 700, 480, u, 12) })],
  [66.60, (u, t, k) => cena('cova', cam(0.6, 6.6, -2, zoom(20, 18, k), 0.2, 0.05), [gente('anjo', -3.4, -4, 0.5, 'apontar', t, {}, 1.2 + 0.2 * Math.sin(t * 2.5)), leao(4.2, -1.5, -0.7, t, { cab: u < 0.42 ? 'ruge' : 'acordado', pe: 1 })], { ceu: 'cova', over: g => { if (u > 0.42) faiscas(g, 730, 960, 200, u - 0.42, 8); } })],
  [67.88, (u, t, k) => cena('cova', cam(3.6, 5, -1, zoom(9.4, 8.6, k), -0.2), [leao(4.2, -2.4, -0.45, t, { cab: u < 0.3 ? 'acordado' : 'dormindo' })], { ceu: 'cova', over: g => faiscas(g, 540, 900, 440, u, 7) })],
  [69.12, (u, t, k) => cena('cova', cam(0, 5, -2, zoom(24, 22, k), 0.06, 0.14), [gente('daniel', 0, -3, 0, 'parado', t, { boca: 'riso' }), [-6.4, 6.6].map((x, i) => leao(x, -1.5, x < 0 ? 0.75 : -0.75, t, u < 0.45 + i * 0.25 ? { pe: 1 } : { cab: 'dormindo', baixa: suave(0.45 + i * 0.25, 1.2 + i * 0.25, u) }))], { ceu: 'cova' })],
  [70.48, (u, t, k) => cena('cova', cam(-5.4, 3.8, 0, zoom(9.4, 8.6, k), 0.45), [leao(-6.4, -1.5, 0.75, t, { cab: 'dormindo', baixa: 1 })], { ceu: 'cova', over: g => zzz(g, 640, 800, t) })],
  [71.56, (u, t, k) => cena('cova', cam(0, 4.2, -1, zoom(24, 21.5, k), -0.1, 0.12), [deitado('daniel', 0.6, 0.4, 0, t), leao(-0.8, -4.2, 0.55, t, { cab: 'dormindo', baixa: 1, esc: 1.15 }), leao(8, -2, -0.9, t, { cab: 'dormindo', baixa: 1 })], { ceu: 'cova', noite: 0.3, over: g => zzz(g, 360, 820, t) })],
  [72.74, (u, t, k) => cena('cova', cam(0, 7.5, -3, zoom(27, 30, k), 0.04, 0.2), [deitado('daniel', 0.6, 0, 0, t), leoesDormindo(t), gente('anjo', 5.5, -10, -0.3, 'parado', t, {}, 3 + 0.3 * Math.sin(t * 2))], { ceu: 'cova', noite: 0.35, over: g => zzz(g, 380, 900, t) })],
  // ---------- a noite do rei e o amanhecer ----------
  [73.82, (u, t, k) => cena('leito', cam(-0.6, 7, -3, zoom(22, 19.5, k), 0.14, 0.14), [gente('rei', -1.6, -3.2, 0.1, 'triste', t, { ajoelha: 1, inclina: -0.05 }, 1.9)], { ceu: 'noite', noite: 0.35 })],
  [74.74, (u, t, k) => cena('leito', cam(-1.6, 10.4, -3, zoom(8.6, 8, k), -0.12), [gente('rei', -1.6, -3.2, 0.05, 'parado', t, { boca: 'triste', cab: [-0.05, 0.45 * Math.sin(u * 4), 0] , ajoelha: 1 }, 1.9)], { ceu: 'noite', noite: 0.35 })],
  [75.70, (u, t, k) => cena('patio', cam(0, 6.4, 0, zoom(22, 21, k)), [gente('rei', -8 + u * 9, 0, PI / 2 - 0.3, 'parado', t, { passo: t * 14, amp: 0.75, inclina: 0.16 })], { ceu: 'manha', sol: sol.manha })],
  [76.74, (u, t, k) => cena('boca', cam(0, 6.6, -3, zoom(23, 21, k), 0.1), [coisa('pedra', 0, 5.4, -4.4), gente('rei', mix(10, 5.4, suave(0, 0.6, u)), -1, -1.0, 'parado', t, u < 0.6 ? { passo: t * 13, amp: 0.7 } : {})], { ceu: 'manha', sol: sol.manha })],
  [77.52, (u, t, k) => cena('boca', cam(1.4, 7, -3, zoom(19, 17.5, k), -0.12), [coisa('pedra', mix(0, -10.5, suave(0, 0.9, u)), 5.4, -4.4, 0, 1, mix(0, -10.5, suave(0, 0.9, u)) / 5.9), gente('rei', 5.6, -0.6, -1.05, 'falar', t, { inclina: 0.2, boca: 'susto' })], { ceu: 'manha', sol: sol.manha })],
  [78.54, (u, t, k) => cena('boca', cam(4.8, 9, -1, zoom(9.6, 9, k), -0.4), [gente('rei', 5.2, -1, -0.7, 'falar', t, { boca: 'susto' })], { ceu: 'manha', sol: sol.manha })],
  [79.12, (u, t, k) => cena('cova', cam(0, 6.6, -2, zoom(21, 18, k), 0.05, 0.06), [gente('daniel', 0, -2, 0, 'falar', t, { boca: 'riso', dy: pulo(u, 0.6) }), leoesDormindo(t)], { ceu: 'manha', sol: sol.manha, over: g => raioDeLuz(g, 540, 0.34) })],
  // ---------- Daniel 6:22 ----------
  [80.84, (u, t, k) => cena('cova', cam(0, 8.4, -3, zoom(22, 20, k), -0.08), [gente('daniel', -2.4, -1.5, 0.25, 'falar', t, { boca: 'riso' }), gente('anjo', 3.4, -5, -0.3, 'maos', t, {}, 2.4 + 0.25 * Math.sin(t * 2.4))], { ceu: 'manha', sol: sol.manha, over: g => faiscas(g, 680, 700, 360, u, 10) })],
  [82.66, (u, t, k) => cena('cova', cam(0, 3.8, -1, zoom(19, 17, k), 0.15, 0.1), [leoesDormindo(t)], { ceu: 'manha', sol: sol.manha, over: g => zzz(g, 300, 800, t) })],
  [84.02, (u, t, k) => cena('cova', cam(1.4, 5.6, -0.5, zoom(15.5, 14, k), 0.18), [gente('daniel', -1.4, -1, 0.55, 'parado', t, { bD: [1.25 + 0.2 * Math.sin(t * 6), 0.15], boca: 'riso' }), leao(4.2, -1.2, -0.8, t, { cab: 'dormindo', baixa: 0.3 })], { ceu: 'manha', sol: sol.manha })],
  [85.40, (u, t, k) => cena('cova', cam(0, 8.6, -1.5, zoom(12.5, 11.2, k), -0.1), [gente('daniel', 0, -1.5, 0, 'erguer', t, { boca: 'sorriso' })], { ceu: 'manha', sol: sol.manha, over: g => raioDeLuz(g, 540, 0.4) })],
  [86.22, (u, t, k) => cena('quintal', cam(0, 6.8, 0, zoom(26, 24.5, k), -0.06), [], { ceu: 'dia', spr: [bento(t, { giro: 0.3 }), jesus(t, { giro: -0.25, ato: 'falar' })], under: (g, P) => brilho(g, ...P(2.9, 9, 0), 620, 0.45) })],
  [87.40, (u, t, k) => cena('quintal', cam(1.2, 8.4, 0, zoom(18.5, 17, k), 0.07), [], { ceu: 'dia', spr: [bento(t, { giro: 0.3 }), jesus(t, { giro: -0.2, ato: 'falar', boca: 'riso' })], under: (g, P) => brilho(g, ...P(2.9, 10, 0), 700, 0.5) })],
  [88.96, (u, t, k) => cena('boca', cam(0, 6.4, -1, zoom(21, 19, k), 0.2), [gente('daniel', -2.8, -1, 0.75, 'falar', t, { inclina: 0.18 * suave(0.3, 0.9, u) }), gente('rei', 2.8, -1, -0.75, 'parado', t, { boca: 'riso' })], { ceu: 'manha', sol: sol.manha })],
  [90.12, (u, t, k) => cena('boca', cam(-1.4, 8.6, -1, zoom(11.5, 10.5, k), 0.55), [gente('daniel', -2.8, -1, 0.75, 'parado', t, { boca: 'riso' }), gente('rei', 2.8, -1, -0.75, 'parado', t)], { ceu: 'manha', sol: sol.manha })],
  [91.30, (u, t, k) => cena('boca', cam(1, 7.6, -1, zoom(17, 15.5, k), -0.1), [gente('rei', 1, -1, 0, 'festa', t)], { ceu: 'manha', sol: sol.manha, over: g => confete(g, u) })],
  [92.92, (u, t, k) => cena('boca', cam(0, 6.4, -2, zoom(22, 19, k)), [gente('daniel', 0, mix(-4.8, 1.2, suave(0, 0.8, u)), 0, u < 0.8 ? 'parado' : 'erguer', t, u < 0.8 ? { passo: u * 9, boca: 'riso' } : { boca: 'riso' }), gente('rei', 6.4, -1, -0.7, 'festa', t)], { ceu: 'manha', sol: sol.manha, over: g => { raioDeLuz(g, 540, 0.25); faiscas(g, 540, 860, 420, u, 9); } })],
  // ---------- Bento entendeu ----------
  [94.94, (u, t, k) => cena('quintal', cam(0, 6.8, 0, zoom(27, 25, k)), [], { ceu: 'dia', spr: [bento(t, { giro: 0.3, boca: 'riso', dy: pulo(u, 0.5) }), jesus(t, { giro: -0.25, ato: 'falar' })] })],
  [95.84, (u, t, k) => cena('quintal', cam(-2.9, 8, 0, zoom(16.5, 15.2, k), 0.1), [], { ceu: 'dia', spr: [bento(t, { ato: 'festa', dy: 0 })], under: (g, P) => brilho(g, ...P(-2.9, 10, 0), 640, 0.6), over: (g, P) => faiscas(g, ...P(-2.9, 10, 0), 430, u, 9) })],
  [96.82, (u, t, k) => cena('quintal', cam(2.4, 4.4, -2, zoom(20, 18, k), -0.06, 0.08), [gatoNoQuintal(t, mix(9.5, 5.2, suave(0.05, 0.6, u)), -2.5, 1.7, -0.45), coisa('balde', 5.8, 1.1, -2, 0.3, 1.3, -1.62)], { ceu: 'dia', spr: [bento(t, { x: -0.6, giro: 0.6, ato: 'apontar', boca: 'riso' })] })],
  [97.84, (u, t, k) => cena('quintal', cam(1.2, 5, -1, zoom(18.5, 17, k), 0.08, 0.06), [gatoNoQuintal(t, 4.4, -1, 1.7, -0.5)], { ceu: 'dia', spr: [bento(t, { x: -1.4, ato: 'festa' })], over: (g, P) => faiscas(g, ...P(-1.4, 11, 0), 300, u, 6) })],
  [98.92, (u, t, k) => cena('quintal', cam(0, 6.8, 0, zoom(25, 23, k), 0.05), [gatoNoQuintal(t, 7.2, -2, 1.4, -0.6)], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { ato: 'orar', ajoelha: 1, boca: 'sorriso', giro: 0.15 }), jesus(t, { giro: -0.35 })], under: (g, P) => { brilho(g, ...P(-2.9, 7, 0), 520, 0.7 * suave(0, 0.6, u)); raioDeLuz(g, 360, 0.25); } })],
  [100.06, (u, t, k) => cena('quintal', cam(-0.8, 7.8, 0, zoom(23, 21, k), -0.06), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { ato: 'orar', ajoelha: 1, boca: 'sorriso', giro: 0.15 }), jesus(t, { giro: -0.35 })], under: (g, P) => brilho(g, ...P(-2.9, 9, 0), 620, 0.6), over: (g, P) => faiscas(g, ...P(-2.9, 10, 0), 400, u, 8) })],
  [101.24, (u, t, k) => cena('quintal', cam(0, 8.6, 0, zoom(33, 29, k), 0.14, 0.08), [gatoNoQuintal(t, 7.4, -1.5, 1.4, -0.6)], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { giro: 0.2, boca: 'riso' }), jesus(t, { giro: -0.2, ato: 'falar' })] })],
  [102.44, (u, t, k) => cena('quintal', cam(0.7, 8.4, 0, zoom(23, 21, k), -0.07), [], { ceu: 'tarde', sol: sol.fim, spr: [bento(t, { giro: 0.25 }), jesus(t, { giro: -0.25, ato: 'falar', boca: 'riso' })], under: (g, P) => brilho(g, ...P(2.9, 10, 0), 680, 0.5) })],
  [103.04, (u, t, k) => cena('quintal', cam(0, 6.8, 0, zoom(24.5, 23.8, u / 3.2)), [gatoNoQuintal(t, 6.8, 2.2, 1.3, -0.5)], { ceu: 'dia', spr: [bento(t, { boca: 'riso', dy: pulo(u, 0.6) }), jesus(t, { ato: 'falar' })], under: (g, P) => brilho(g, ...P(2.9, 9, 0), 600, 0.4), over: g => faiscas(g, 540, 620, 360, Math.max(0, u - 0.9), 8) })]
];

// ---------- efeitos de som: um para cada acontecimento que aparece na tela [segundo, som] ----------
const EFEITOS = [
  [0.45, 'bocejo'], [1.32, 'bocejo'], [3.82, 'brilho'], [6.98, 'lata'], [8.2, 'batida'], [8.98, 'batida'], [9.7, 'batida'], [11.36, 'brilho'], [13.1, 'chegada'], [15.98, 'pop'],
  [22.55, 'pop'], [27.02, 'tensao'], [31.1, 'pop'], [31.86, 'ding'], [37.84, 'ronco'], [42.2, 'ding'], [42.94, 'ding'], [43.54, 'ding'], [54.38, 'impacto'],
  [57.5, 'rolar'], [59.14, 'impacto'], [64.6, 'chegada'], [67.02, 'pop'], [69.8, 'bocejo'], [77.54, 'rolar'], [91.34, 'festa'], [96.9, 'miau'], [98.95, 'brilho']
];

// ---------- marcadores dentro da cena ----------
function olhos(g, x, y, t) { const a = (t % 1.3) > 1.18 ? 0.1 : 1; g.save(); for (const dx of [-42, 42]) { brilho(g, x + dx, y, 70, 0.5, '255,240,90'); g.fillStyle = '#ffe43a'; g.beginPath(); g.ellipse(x + dx, y, 22, 30 * a, 0, 0, 2 * PI); g.fill(); g.fillStyle = '#20140a'; g.beginPath(); g.ellipse(x + dx, y, 8, 20 * a, 0, 0, 2 * PI); g.fill(); } g.restore(); }
function marcador(g, n, u) { // três vezes por dia: três bolas que acendem
  for (let i = 0; i < 3; i++) { const x = 400 + i * 140, on = i < n, s = i === n - 1 ? 1 + 0.35 * Math.exp(-u * 9) : 1; g.save(); g.translate(x, 210); g.scale(s, s); g.beginPath(); g.arc(0, 0, 48, 0, 2 * PI); g.fillStyle = on ? '#ffd21f' : 'rgba(30,20,50,.55)'; g.fill(); g.lineWidth = 11; g.strokeStyle = '#2a1640'; g.stroke(); g.fillStyle = on ? '#2a1640' : '#fff'; g.font = '900 50px "Arial Black", Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i + 1, 0, 3); g.restore(); }
}
function moldura(g) { // Daniel visto de fora, pela janela
  g.save(); g.fillStyle = '#c98a52'; g.beginPath(); g.rect(0, 0, 1080, 1920); g.roundRect(120, 330, 840, 1180, [420, 420, 24, 24]); g.fill('evenodd'); g.lineWidth = 34; g.strokeStyle = '#1f6fc0'; g.beginPath(); g.roundRect(120, 330, 840, 1180, [420, 420, 24, 24]); g.stroke(); g.restore();
}
function poeira(g, u) { g.save(); for (let i = 0; i < 16; i++) { const x = 130 + i * 55, r = 30 + (i % 4) * 16 + u * 90; g.globalAlpha = Math.max(0, 0.6 - u * 0.9); g.fillStyle = '#f0d3a8'; g.beginPath(); g.arc(x, 1310 - u * (60 + (i % 3) * 50), r, 0, 2 * PI); g.fill(); } g.restore(); }
function confete(g, u) { const c = ['#ff5d8f', '#ffd21f', '#39c0ff', '#7ce04a', '#b47cff']; g.save(); for (let i = 0; i < 70; i++) { const x = (i * 157) % 1080 + 30 * Math.sin(u * 4 + i), y = ((i * 89) % 900) - 500 + u * (620 + (i % 5) * 90); g.save(); g.translate(x, y); g.rotate(u * 6 + i); g.fillStyle = c[i % 5]; g.fillRect(-11, -6, 22, 12); g.restore(); } g.restore(); }

// reposiciona tudo na voz nova; o que acontece dentro de uma tomada mantem a mesma distancia do inicio dela
{
  const antes = TOMADAS.map(c => c[0]), depois = antes.map(novoTempo);
  const dentro = t => { let i = antes.length - 1; while (i > 0 && t < antes[i] - 1e-6) i--; return depois[i] + (t - antes[i]); };
  EFEITOS.forEach(e => { e[0] = dentro(e[0]); }); batidas.forEach((b, i) => { batidas[i] = dentro(b); });
  TOMADAS.forEach((c, i) => { c[0] = depois[i]; });
}
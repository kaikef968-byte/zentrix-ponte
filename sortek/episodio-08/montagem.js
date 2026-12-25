'use strict';
/* Liga cada tomada de cenas.js à hora da frase na narração e corta cada tomada em planos curtos, no ritmo dos virais.
   Tomada: [frase, desenho(t, dur, k), { pl: ['a','p',...], fx: [['ding', 0.3, 'o que aparece na tela']], cl: 't' ou 'n' }] */
const limpa = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim(), FALA = EP.palavras.map(p => limpa(p[1]));
let desde = 0;
function quando(frase) { const f = limpa(frase).split(/\s+/); for (let i = desde; i <= FALA.length - f.length; i++) if (f.every((w, j) => FALA[i + j] === w)) { desde = i + 1; return EP.palavras[i][0]; } throw new Error('Frase fora da narração ou da ordem: ' + frase); }
const C = TOMADAS.map(([frase, faz, op = {}], i) => ({ cena: i + 1, frase, faz, op, ini: quando(frase) })); C[0].ini = 0;
C.forEach((c, i) => { c.i = i; c.fim = i + 1 < C.length ? C[i + 1].ini : EP.duracao; c.dur = c.fim - c.ini; });

// ---------- planos: cada corte cai no começo de uma palavra ----------
const ALVO_PLANO = 1.38, RODA = ['p', 'm', 'b', 'p', 'c', 'm']; let vez = 0;
for (const c of C) {
  const n = Math.max(1, Math.round(c.dur / ALVO_PLANO)); c.planos = [{ ini: c.ini }];
  for (let j = 1; j < n; j++) {
    const alvo = c.ini + c.dur * j / n, ant = c.planos[c.planos.length - 1].ini; let m = alvo, q = 9;
    for (const p of EP.palavras) { const d = Math.abs(p[0] - alvo); if (d < q && d < 0.4 && p[0] - ant > 0.75 && c.fim - p[0] > 0.7) { q = d; m = p[0]; } }
    if (m - ant > 0.6 && c.fim - m > 0.6) c.planos.push({ ini: m });
  }
  c.planos.forEach((p, j) => { p.fim = j + 1 < c.planos.length ? c.planos[j + 1].ini : c.fim; p.j = j; p.tipo = c.op.pl ? c.op.pl[j % c.op.pl.length] : j ? RODA[vez++ % RODA.length] : 'a'; });
}
function resumoRitmo() { const d = C.flatMap(c => c.planos.map(p => p.fim - p.ini)), s = [...d].sort((a, b) => a - b); return `${C.length} tomadas, ${d.length} planos, ${((d.length - 1) / EP.duracao * 60).toFixed(1)} cortes/min, plano médio ${(EP.duracao / d.length).toFixed(2)} s, maior ${s[s.length - 1].toFixed(2)} s, até 2 s: ${(d.filter(x => x <= 2).length / d.length * 100).toFixed(0)}%`; }

/* a = câmera da tomada; p = rosto; m = meio corpo; b = de baixo; c = do alto; 1, 2... = câmera própria em r.cs. F = ponto de interesse (altura da cabeça) */
function enquadrar(c, F, tipo, k, j) {
  if (tipo === 'a') return c;
  const dx = c.olho[0] - F[0], dz = c.olho[2] - F[2], g = Math.atan2(dx, dz) * 0.6 + (dz < 0 ? Math.PI * 0.4 * Math.sign(dx || 1) : 0) + [0.2, -0.22, 0.14, -0.14][j % 4], s = 1 - 0.07 * k;
  const [D, sobe, mira] = { p: [17.5, 0.6, -1.3], m: [24, 0.8, -3.0], b: [25, -7.2, -2.6], c: [23, 11, -5.2] }[tipo], olho = [F[0] + Math.sin(g) * D * s, Math.max(1.3, F[1] + sobe), F[2] + Math.cos(g) * D * s], alvo = [F[0], F[1] + mira, F[2]];
  return { ...c, olho, alvo, foco: V.len(V.sub(olho, alvo)) };
}
function montar(c, t) {
  CENA = c.cena; const abs = c.ini + t, p = c.planos.find(p => abs < p.fim - 1e-6) || c.planos[c.planos.length - 1];
  const r = c.faz(t, c.dur, lim(t / c.dur, 0, 1)), sol = V.norm(r.sol || [-0.62, 1.0, 0.72]); DIR_SOL.forEach((_, i) => { DIR_SOL[i] = sol[i]; }); NOITE = r.noite || 0;
  if (r.antes) r.antes(); else if (c.placas !== true) { pintarPlacas(r.letreiro || null, r.placa || null); }
  c.placas = !r.antes;
  let F = r.fs ? r.fs[p.j % r.fs.length] : null; if (!F) { const h = r.L.find(d => d.peca === S.cabeca); F = h ? [h.m[12], h.m[13] + 0.6, h.m[14]] : r.c.alvo; }
  const base = r.cs && +p.tipo ? r.cs[+p.tipo - 1] : null, cam = base ? { ...base, olho: [...base.olho] } : enquadrar(r.c, F, p.tipo, lim((abs - p.ini) / (p.fim - p.ini), 0, 1), p.j + c.i); cam.olho = [cam.olho[0], cam.olho[1] + 0.06 * Math.sin(t * 0.9), cam.olho[2]]; return { lista: r.L, cam };
}
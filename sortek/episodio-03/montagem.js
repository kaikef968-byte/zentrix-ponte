'use strict';
/* Liga cada tomada de cenas.js à hora da frase na narração e desenha a cena do momento. */
const limpa = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim(), FALA = EP.palavras.map(p => limpa(p[1]));
let desde = 0;
function quando(frase) { const f = limpa(frase).split(/\s+/); for (let i = desde; i <= FALA.length - f.length; i++) if (f.every((w, j) => FALA[i + j] === w)) { desde = i + 1; return EP.palavras[i][0]; } throw new Error('Frase fora da narração ou da ordem: ' + frase); }
const C = TOMADAS.map(([cena, frase, faz]) => ({ cena, frase, faz, ini: quando(frase) })); C[0].ini = 0;
C.forEach((c, i) => { c.i = i; c.fim = i + 1 < C.length ? C[i + 1].ini : EP.duracao; c.dur = c.fim - c.ini; });
function montar(c, t) {
  CENA = c.cena;
  const r = c.faz(t, c.dur, lim(t / c.dur, 0, 1)), sol = V.norm(r.sol || [-0.62, 1.0, 0.72]); DIR_SOL.forEach((_, i) => { DIR_SOL[i] = sol[i]; }); NOITE = r.noite || 0;
  if (r.antes) r.antes(); else if (c.placas !== true) { pintarPlacas(r.letreiro || null, r.placa || null); }
  c.placas = !r.antes; r.c.olho[1] += 0.08 * Math.sin(t * 0.9); return { lista: r.L, cam: r.c };
}

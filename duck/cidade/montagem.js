'use strict';
/* Liga cada tomada de cenas.js à hora da frase na narração e desenha a cena do momento. */
const limpa = s => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9 ]/g, '').trim(), FALA = EP.palavras.map(p => limpa(p[1]));
// marcador e efeitos podem ser marcados pelo começo da frase em vez do segundo
const segundoDe = frase => { const f = limpa(frase).split(/\s+/), i = FALA.findIndex((_, i) => f.every((w, j) => FALA[i + j] === w)); if (i < 0) throw new Error('Frase que não está na narração: ' + frase); return EP.palavras[i][0]; };
if (EP.marcador) EP.marcador.valores = EP.marcador.valores.map(([q, v]) => [typeof q === 'number' ? q : segundoDe(q), v]);
let desde = 0, AGORA = 0; // AGORA = segundo do filme que esta sendo desenhado
const contados = T => 9 * lim((T - EP.contagem[0]) / (EP.contagem[1] - EP.contagem[0]), 0, 1); // segundos ja contados pelo relogio da praca (para no 9)
function quando(frase) { const f = limpa(frase).split(/\s+/); for (let i = desde; i <= FALA.length - f.length; i++) if (f.every((w, j) => FALA[i + j] === w)) { desde = i + 1; return EP.palavras[i][0]; } throw new Error('Frase fora da narração ou da ordem: ' + frase); }
const C = TOMADAS.map(([frase, faz], n) => ({ cena: n + 1, frase, faz, ini: typeof frase === 'number' ? frase : Math.max(0, quando(frase) - 0.08) })); C[0].ini = 0;
C.forEach((c, i) => { c.i = i; c.fim = i + 1 < C.length ? C[i + 1].ini : EP.duracao; c.dur = c.fim - c.ini; });
/* RITMO: toda tomada mais longa que ~2 s é recortada em planos de 1,2 a 1,5 s, mudando o enquadramento a cada corte. */
const CORTES_MIN = 44, cortesDe = c => c.n;
{ C.forEach(c => { c.n = 1; }); for (let s = C.length, alvo = Math.round(EP.duracao * CORTES_MIN / 60); s < alvo; s++) C.reduce((a, c) => c.dur / c.n > a.dur / a.n ? c : a).n++; }
const ENQUADRES = [[1, 0, 0], [0.78, 0, 0.6], [0.9, 0.17, 0], [0.78, -0.15, 0.3]]; // distância, giro, altura do olhar
function recortar(cam, c, t, dentro) {
  const n = cortesDe(c), k = Math.min(n - 1, Math.floor(t / c.dur * n)), [z, g, h] = ENQUADRES[k ? 1 + (k - 1 + c.i) % 3 : 0]; if (!k) return cam;
  const a = [cam.alvo[0], cam.alvo[1] + h, cam.alvo[2]], d = V.sub(cam.olho, cam.alvo), s = Math.sin(g * (dentro ? 0.6 : 1)), co = Math.cos(g * (dentro ? 0.6 : 1));
  return { ...cam, alvo: a, olho: [a[0] + (d[0] * co + d[2] * s) * z, a[1] + d[1] * z, a[2] + (d[2] * co - d[0] * s) * z], foco: cam.foco * z };
}
const planos = C => C.flatMap(c => Array(cortesDe(c)).fill(c.dur / cortesDe(c)));
const resumoRitmo = C => { const P = planos(C); return `Ritmo: ${(P.length / EP.duracao * 60).toFixed(1)} cortes por minuto, maior plano ${Math.max(...P).toFixed(2)} s, ${Math.round(P.filter(p => p <= 2).length / P.length * 100)}% com até 2 s`; };
function conferirRitmo(C) {
  if (EP.livre) return;
  const P = planos(C), cpm = P.length / EP.duracao * 60, abre = C.filter(c => c.ini < 2.95).reduce((s, c) => s + cortesDe(c), 0);
  if (cpm < 40 || cpm > 48) throw new Error('Fora do ritmo (40 a 48 cortes por minuto). ' + resumoRitmo(C));
  if (Math.max(...P) > 3) throw new Error('Há plano com mais de 3 s. ' + resumoRitmo(C));
  if (abre > 4) throw new Error('A abertura tem ' + abre + ' cortes; o máximo é 4.');
}
function montar(c, t) {
  AGORA = c.ini + t;
  const r = c.faz(t, c.dur, lim(t / c.dur, 0, 1)), sol = V.norm(r.sol || [-0.62, 1.0, 0.72]); DIR_SOL.forEach((_, i) => { DIR_SOL[i] = sol[i]; }); CLIMA = CLIMAS[r.clima || 'dia']; CENTRO = r.centro || [0, 3, -9];
  const cam = recortar(r.c, c, t, r.clima === 'dentro'); cam.olho[1] += 0.08 * Math.sin(t * 0.9); return { lista: r.L, cam };
}

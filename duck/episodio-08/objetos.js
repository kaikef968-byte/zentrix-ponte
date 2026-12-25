'use strict';
/* Objetos só do episódio 08: espelhos retrovisores, estátuas, setas de giz, bicicleta, poça, buraco e o caranguejo de terno. */

function espelhinho(b, ouro = 0) { // retrovisor: moldura e vidro dos dois lados
  b.mat(ouro ? 0xf0b428 : 0xe0393a, PLASTICO, 0.8).caixa(2.6, 1.7, 0.4, 0.3, 4); b.mat(0xa8e4ff, JANELA, 1, 0, 0.55).cx(0, 0, 0, 2.15, 1.25, 0.5, 0.2, 3); b.mat(0xffffff, JANELA, 0.9, 0, 0.9); for (const x of [-0.45, -0.1]) b.em(M.de(M.t(x, 0, 0), M.rz(-0.5)), q => q.caixa(0.13, 0.95, 0.56, 0.02));
}
const produto = (b, m, i) => b.em(m, q => { q.mat(0xc98a10, PLASTICO, 0.8).cx(0, -1.4, 0, 0.3, 1.6, 0.3, 0.06).cx(0, -2.1, 0, 1.4, 0.24, 0.9, 0.08); espelhinho(q, i % 2); });
class MalhaPedra extends Malha { mat(c, tipo, brilho) { const k = Array.isArray(c) ? c : cor(c), l = Math.pow(0.3 * k[0] + 0.6 * k[1] + 0.1 * k[2], 0.45) * 0.33 + 0.13; return super.mat([l * 0.97, l, l * 1.06], PEDRA, 0.08); } }

function montarObjetos() {
  montarComuns();
  { const Normal = Malha, r = semente(5); // elenco em pedra, para quem olhou pra trás
    for (const k of ['g1', 'g2', 'g3', 'g4', 'c1', 'c3', 'bia']) G.gente['e_' + k] = montarPessoa(TIPOS[k], r, MalhaPedra);
    const b = new MalhaPedra(); b.mat(0x0d0c10).bola(0, 0.7, 1.32, 0.26, 0.33, 0.07, 14); G.boca.pedra = b.gpu(); }
  faz('espelho', b => espelhinho(b)); faz('espelhoouro', b => espelhinho(b, 1));
  // retrovisor preso na cabeça (origem no pescoço, como a cabeça do elenco)
  faz('retro', b => { b.mat(0x2b2c33, PLASTICO, 0.6).tubo([[1.45, 1.6, 0.1], [2.1, 1.9, 0.5], [2.4, 2.2, 1.0]], () => [0.12, 0.12], 7).cx(1.5, 1.6, 0.1, 0.3, 0.8, 0.8, 0.1); b.em(M.de(M.t(2.55, 2.35, 1.2), M.ry(-0.25), M.s(0.86)), q => espelhinho(q)); });
  faz('espelhao', b => { // o espelho mais caro
    b.mat(0xf0b428, PLASTICO, 0.9).cx(0, 6.2, 0, 6.4, 10.4, 0.8, 0.5, 5).mat(0xa8e4ff, JANELA, 1, 0, 0.5).cx(0, 6.2, 0.1, 5, 9, 0.86, 0.3, 4).mat(0xffffff, JANELA, 0.9, 0, 0.8); for (const [x, w] of [[-1.1, 0.5], [-0.2, 0.2]]) b.em(M.de(M.t(x, 6.6, 0.2), M.rz(-0.45)), q => q.caixa(w, 6, 0.8, 0.04)); b.mat(0xffe07a, PLASTICO, 0.95, 0, 0.25).bola(0, 11.7, 0, 0.9, 0.9, 0.6); for (const s of [-1, 1]) b.bola(s * 2.9, 11.0, 0, 0.6).bola(s * 2.9, 1.4, 0, 0.6).mat(0xc98a10, PLASTICO, 0.8).cx(s * 2, 0.4, 0, 1.4, 0.8, 2.4, 0.2, 3).mat(0xffe07a, PLASTICO, 0.95, 0, 0.25); });
  faz('seta', b => b.mat(0xffffff, REBOCO, 0.1, 0, 0.45).em(M.de(M.t(0, 0.07, 0), M.rx(PI / 2)), q => { q.chapa([[-0.45, -1.7], [0.45, -1.7], [0.45, 0.3], [-0.45, 0.3]], 0.08, 0.02); q.chapa([[-1.25, 0.25], [1.25, 0.25], [0, 1.8]], 0.08, 0.02); }));
  faz('giz', b => b.mat(0xffffff, REBOCO, 0.1, 0, 0.3).cx(0, 0, 0, 0.3, 1.1, 0.3, 0.1));
  faz('pegada', b => { b.mat(0xffd21f, JANELA, 0.3, 0, 1.0).cx(0, 0.07, 0.5, 1.2, 0.1, 1.5, 0.05, 2).cx(0, 0.07, -0.85, 1.0, 0.1, 0.8, 0.05, 2); });
  faz('poca', b => { b.mat(0x4ab4f0, PLASTICO, 1, 0, 0.2); [[0, 0, 2.6, 1.7], [1.9, 0.6, 1.4, 1], [-1.8, -0.4, 1.5, 1.1]].forEach(([x, z, a, c]) => b.bola(x, 0.02, z, a, 0.1, c, 20)); });
  faz('gota', b => b.mat(0x6ac8ff, PLASTICO, 1, 0, 0.3).bola(0, 0, 0, 0.3, 0.42, 0.3, 8));
  faz('buraco', b => { b.mat(0x0a0a0e, REBOCO, 0).bola(0, 0.02, 0, 2.5, 0.08, 2, 22); for (let i = 0; i < 13; i++) b.mat([0x8a8078, 0x9a9088, 0x787068][i % 3], PEDRA, 0.05).em(M.de(M.t(Math.cos(i * 0.483) * 2.6, 0.12, Math.sin(i * 0.483) * 2.1), M.ry(i)), q => q.caixa(0.9, 0.4, 0.7, 0.08)); b.mat(0xf07818, PLASTICO, 0.3).em(M.t(3.7, 0, 0.6), q => q.cil(0.9, 0.15, 2.8, 16)).cx(3.7, 0.1, 0.6, 2, 0.2, 2, 0.06).mat(0xffffff, PLASTICO, 0.3).em(M.t(3.7, 1.1, 0.6), q => q.cil(0.64, 0.46, 0.6, 16)); });
  faz('bike', b => { const roda = z => { b.mat(0x17171c, PLASTICO, 0.3); const P = []; for (let i = 0; i <= 24; i++) P.push([0, 1.7 + 1.5 * Math.sin(i * PI / 12), z + 1.5 * Math.cos(i * PI / 12)]); b.tubo(P, () => [0.16, 0.16], 7, [1, 0, 0]); b.mat(0xd8d8de, PLASTICO, 0.8); for (let i = 0; i < 6; i++) b.em(M.de(M.t(0, 1.7, z), M.rx(i * PI / 6)), q => q.caixa(0.05, 2.9, 0.05, 0.01)); }; roda(2.4); roda(-2.4); b.mat(0x2f8fd0, PLASTICO, 0.8); const t = (a, c) => b.tubo([a, c], () => [0.15, 0.15], 7, [1, 0, 0]); t([0, 1.7, -2.4], [0, 3.6, -0.9]); t([0, 1.7, -2.4], [0, 1.6, -0.1]); t([0, 1.6, -0.1], [0, 3.9, -1.0]); t([0, 1.6, -0.1], [0, 3.9, 1.6]); t([0, 3.6, -0.9], [0, 3.9, 1.6]); t([0, 1.7, 2.4], [0, 5.0, 1.4]); b.mat(0x17171c, PLASTICO, 0.3).cx(0, 4.1, -1.05, 0.8, 0.3, 1.5, 0.12, 2).cx(0, 5.1, 1.3, 2.6, 0.22, 0.22, 0.08); });
  faz('caranguejo', b => { // de terno vermelho e gravata, igual ao dono do apelido
    b.mat(0xd8341e, PLASTICO, 0.6).bola(0, 1.5, 0, 1.9, 1.1, 1.2, 18); for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) b.curva([s * 1.4, 1.2, -0.5 + i * 0.5], [s * 2.6, 1.7, -0.5 + i * 0.5], [s * 2.9, 0.05, -0.6 + i * 0.6], 6, u => [0.2 * (1 - u * 0.6), 0.2 * (1 - u * 0.6)], 7); b.curva([s * 1.5, 1.8, 0.6], [s * 2.9, 2.0, 0.8], [s * 2.8, 3.1, 0.9], 6, () => [0.24, 0.24], 8).bola(s * 2.8, 3.6, 0.9, 0.75, 0.7, 0.45, 14); b.em(M.de(M.t(s * 2.5, 4.3, 0.9), M.rz(s * 0.4)), q => q.caixa(0.4, 1.1, 0.4, 0.15, 3)).em(M.de(M.t(s * 3.2, 4.2, 0.9), M.rz(-s * 0.4)), q => q.caixa(0.34, 0.9, 0.4, 0.15, 3)); b.cx(s * 0.6, 2.7, 0.5, 0.18, 0.7, 0.18, 0.05); }
    b.mat(0x0c0c0f, PLASTICO, 0.9); for (const s of [-1, 1]) b.cx(s * 0.62, 3.1, 0.75, 1.0, 0.72, 0.3, 0.2, 3); b.cx(0, 3.2, 0.75, 0.4, 0.14, 0.2, 0.04).em(M.t(0, 0, 1.2), q => q.chapa([[-0.45, 2.1], [0.45, 2.1], [0.25, 0.8], [-0.25, 0.8]], 0.16, 0.02)).mat(0xffffff, PLASTICO, 0.3).em(M.t(0, 0, 1.32), q => q.chapa([[-0.12, 1.95], [0.12, 1.95], [0.2, 1.05], [0, 0.8], [-0.2, 1.05]], 0.1, 0.02)); });
  [[0xe0508a, 'x'], [0x2f63b0, 'fruta'], [0xf0a01c, 'x']].forEach(([c, tp], i) => faz('tenda' + i, b => barraca(b, 0, 0, 0, c, semente(9 + i), tp)));
}

'use strict';
/* Episódio 11, NÃO ABRA PRA VOZ: depois da meia-noite a câmera copia a voz de quem você ama. */

LUGARES.porta = (b, r) => { // a sala de entrada: porta com interfone, janela com a câmera da rua e o sofá
  salaFechada(b, r, 0x6e5a58, TIJOLO, 0x5a4a42);
  b.mat(0x2c1a16, MADEIRA, 0.15).cx(1, 5.6, -8.3, 6.6, 11.6, 0.3, 0.06, 1).mat(0x6a2a22, MADEIRA, 0.2).cx(1, 5.5, -8.1, 5.6, 10.8, 0.3, 0.08, 1); for (const y of [3, 8]) b.mat(0x52201a, MADEIRA, 0.15).cx(1, y, -7.9, 4.2, 3.8, 0.12, 0.05, 1); b.mat(0xd8a438, PLASTICO, 0.9).bola(-1, 5.4, -7.7, 0.34, 0.34, 0.3, 10);
  b.mat(0x3a3c44, PLASTICO, 0.7).cx(5.9, 7, -8.2, 2.2, 3.6, 0.5, 0.2, 2).mat(PRETO, PLASTICO, 0.4); for (let i = 0; i < 6; i++) b.cx(5.9, 8.1 - i * 0.3, -7.9, 1.4, 0.12, 0.1, 0.02, 1); b.mat(BRASA, JANELA, 0.3, 0, 1.6).bola(5.9, 5.9, -7.85, 0.34, 0.34, 0.2, 10);
  janelaCidade(b, -7.4, 11, -8.4, 5.4, 5.6, r); b.mat(0xb8b6b8, PLASTICO, 0.5).cx(-7.4, 12, -7.7, 1.2, 0.9, 0.9, 0.12, 2).mat(PRETO, PLASTICO, 0.9).bola(-7.4, 12, -7.1, 0.34, 0.34, 0.2, 10);
  placa(b, 31, 0.75, M.t(1, 14.2, -8.3), 0.6); b.mat(0x3a3a46, TECIDO, 0.05).cx(-6.2, 1.5, -3.4, 8.4, 2.2, 3.8, 0.4, 3).cx(-6.2, 3.4, -5.1, 8.4, 4, 1, 0.4, 3); for (const x of [-10.4, -2]) b.cx(x, 2.6, -3.4, 1, 3.6, 3.8, 0.35, 3);
  b.mat(0x5c2a28, TECIDO, 0.05).cx(1, 0.06, -1, 9, 0.12, 7, 0.05, 1);
};

function montarDoEpisodio() {
  faz('quadroMarca', b => placa(b, 12, 0.75, M.id(), 0.45));
  faz('cama', b => { b.mat(0x4a3a32, MADEIRA, 0.15).cx(0, 1, 0, 11, 1.4, 5, 0.2, 2).cx(-5.6, 2.6, 0, 0.8, 5, 5.2, 0.2, 2).mat(0xd8d4d0, TECIDO, 0.05).cx(0, 2, 0, 10.6, 0.8, 4.6, 0.35, 3).mat(0xf4efe8, TECIDO, 0.05).cx(-4, 2.7, 0, 2, 0.8, 3.4, 0.4, 3).mat(0x7a1c1a, TECIDO, 0.05).cx(2.4, 2.5, 0.2, 5.6, 0.5, 4.8, 0.2, 2); });
  faz('vermelha', b => b.mat(0xff2a1c, JANELA, 0.3, 0, 3.2).bola(0, 0, 0, 0.3, 0.3, 0.3, 10));
  faz('onda', b => { const P = []; for (let i = 0; i <= 12; i++) { const a = -0.9 + i * 0.15; P.push([Math.cos(a) * 1.4, Math.sin(a) * 1.4, 0]); } b.mat(0xffd0b0, JANELA, 0.3, 0, 1.6).tubo(P, () => [0.11, 0.11], 6); });
  faz('botao', b => { b.mat(0x3a3c44, PLASTICO, 0.7).cx(0, 0, 0, 4.4, 6, 0.6, 0.3, 3).mat(PRETO, PLASTICO, 0.4); for (let i = 0; i < 7; i++) b.cx(0, 2.3 - i * 0.42, 0.35, 3, 0.16, 0.1, 0.02, 1); b.mat(BRASA, JANELA, 0.3, 0, 1.2).bola(0, -1.6, 0.4, 0.9, 0.9, 0.5, 16); });
  faz('silenciador', b => { b.mat(0x202026, PLASTICO, 0.8).cx(0, 0, 0, 2.6, 3.4, 1.4, 0.3, 3).mat(0xe8c27a, PLASTICO, 0.9).cx(0, 0.9, 0.75, 1.9, 0.9, 0.12, 0.08, 2).mat(BRASA, PLASTICO, 0.5).em(M.de(M.t(0, -0.6, 0.8), M.rz(PI / 4)), q => q.caixa(1.9, 0.3, 0.2, 0.05, 1)); });
  faz('sinal13', b => { b.mat(PRETO, PLASTICO, 0.5).cx(0, 3.6, -0.3, 0.4, 7.2, 0.4, 0.06, 1); placa(b, 13, 0.95, M.t(0, 7.4, 0), 0.4); });
  produto = (b, m) => b.em(m, q => q.mat(0x202026, PLASTICO, 0.8).caixa(1.6, 2.2, 1.1, 0.2, 2).mat(0xe8c27a, PLASTICO, 0.9).cx(0, 0.5, 0.6, 1.2, 0.5, 0.1, 0.05, 1));
}

// ---------- atores do episódio ----------
const Voz = (x, y, z, ry = 0) => [0, 1, 2].map(i => { const f = (TT * 1.4 + i / 3) % 1; return solto('onda', M.t(x, y, z), M.ry(ry), M.t(f * 2.6, 0, 0), M.s(0.5 + f * 1.1)); });
const Luz = (x, y, z, s = 1) => Math.sin(TT * 9) > -0.2 ? [Ob('vermelha', x, y, z, 0, s)] : [];
const Interfone = () => Voz(6.6, 7, -7.4, -0.6);
const BiaDorme = () => pessoa('bia', 0, 0, 0, 0, { boca: 'sorriso', bE: [0, 0.05], bD: [0, 0.05] }).map(o => ({ ...o, m: M.de(M.t(-8.4, 3.6, -2.6), M.rz(-PI / 2), o.m) }));
const Cams = () => vigias(TT, [0, 6, 2]);
const Vizinhos = (boca = 'susto', ato = 'parado') => povo(TT, [[-6.4, -5, 'g1'], [-4, -8, 'c2'], [4, -8, 'g2'], [6.4, -5, 'c4']], ato, boca, [0, 3]);
const Mae = (x, z, ato = 'parado', boca = 'sorriso', g = 0) => Pe('mae', x, z, ato, boca, g);

const TOMADAS = [
  // ---- abertura: a mão na maçaneta, a voz promete cancelar a multa e a Bia de verdade dorme atrás ----
  [0, abertura({ lugar: 'porta', camera: 'porta', pose: 'segredo', x: 1.8, z: -3.6, giro: 0.95, alvo: [0.4, 5.6, -4],
    duck: () => ({ bD: [1.45, -0.15], bE: [0.1, 0.3], inclina: 0.04, sobr: 0.9 }),
    regra: (t) => { TT = t; return [...Interfone(), ...BiaDorme(), ...Luz(-7.4, 12, -6.9), Ob('quadroMarca', 5.4, 11.4, -7.9)]; } })],

  cena('O relógio da sala', 'porta', ['perto', 1, -8, 13], () => [], { treme: 0.03 }),
  cena('O interfone tocou', 'porta', ['perto', 5.6, -6, 7], () => Interfone()),
  cena('Saiu a voz', 'porta', ['medio', 2.6, -5], () => [...Interfone(), Du(0.2, -2.6, { giro: 2.3, ...Po('congelado') })]),
  cena('A Bia de verdade', 'porta', ['medio', -2.4, -3, 5], () => [...BiaDorme(), Du(1.6, -2, { giro: -0.9, ...Po('assustado') })]),
  cena('A luz vermelha', 'porta', ['perto', -7.4, -7, 11.4], () => Luz(-7.4, 12, -6.9, 1.4)),
  cena('A voz prometeu', 'porta', ['medio', 2.4, -5], () => [...Interfone(), por('conta', M.t(3, 7, -3), M.rz(0.15 * Math.sin(TT * 4))), Du(-0.6, -2.4, { giro: 2.2, sobr: 0.8 })]),

  cena('Depois da meia-noite,', 'prefeitura', ['ceu', 0, -34, 22], () => [], { clima: 'noite' }),
  cena('As câmeras copiam', 'avenida', ['medio', 0, -3, 9], () => [...Cams(), Du(0, 1, { cab: [-0.35, 0, 0], sobr: 0.7 }), ...Voz(-4, 10.4, -3.4)], { clima: 'noite' }),
  cena('Pode ser sua', 'casa', ['geral', 0, -1], () => [...Mae(-4, -1, 'falar'), ...Pe('g1', 0, -2, 'falar', 'sorriso'), ...Pe('bia', 4, -1, 'falar', 'sorriso')]),
  cena('Quem abre a', 'avenida', ['medio', 0, -2], () => [...Pe('g2', -1, -1, 'tremer', 'susto', 0.3), ...Pe('fiscal', 2.8, -2, 'dedferoz', 'triste', -0.7), por('conta', M.t(0.6, 6.4, 0)), ...multas(TT, 8, 6, -3, 2)], { clima: 'noite' }),
  cena('Depois entra pra', 'guiche', ['geral', 0, -3, 8], () => [...filaDe(TT, -1, -3, 3), ...Pe('diretora', 0, -7.4, 'cruzar', 'triste', 0, 0.6)]),
  cena('A fila anda', 'guiche', ['alto', 0, -1, 4], () => [...filaDe(TT, -4, -4, 4), ...filaDe(TT, 3.4, -4, 4)]),

  cena('O prefeito vende', 'loja', ['medio', 0, -1], () => [...Pe('prefeito', -2, -1, 'festa', 'riso', 0.2), Ob('silenciador', 2.2, 7, 1, -0.3)]),
  cena('O silenciador de', 'loja', ['perto', 0, 0, 7.4], () => [Ob('silenciador', 0, 7.6, 1, 0.3 * Math.sin(TT * 2), 1.5), Ob('preco', 4, 0, -2, -0.3, 0.9)]),
  cena('Ninguém da minha', 'casa', ['medio', 0, -0.5], () => { const L = Mae(2.8, -1, 'chorar', 'triste', -0.4); return [L, choro(L, TT), por('mesa', M.t(0, 0, 1.4)), Ob('moeda', 0, 3.9, 1.6), Du(-2.6, -0.8, { triste: 1, giro: 0.4 })]; }),
  cena('Ele lucra com', 'loja', ['baixo', 0, -1, 9], () => [...Pe('prefeito', 0, -1, 'festa', 'riso'), ...moedas(TT, 0, 17, 0, 14, 4)]),
  cena('As placas de', 'avenida', ['alto', 0, -10, 8], () => [Ob('redonda', -4.6, 0, -6, 0.3), Ob('redonda', 4.6, 0, -10, -0.3), Mk(-3, -14, 0.2), ...multas(TT, 10, 7, -8, 3), ...passantes(TT)], { clima: 'tarde' }),
  cena('Uma placa manda', 'avenida', ['medio', 2, -3, 7], () => [Ob('sinal13', 4.2, 0, -5, -0.3), Du(0, 0, { giro: 0.5, cab: [-0.25, 0.4, 0], triste: 1 })], { clima: 'tarde' }),

  cena('Minha voz é', 'avenida', ['medio', 0, -2], () => [Du(0, 1, { ...Po('aponta') }), ...Cams()], { clima: 'noite' }),
  cena('Nunca saiu um', 'porta', ['perto', 5.6, -6, 7], () => [por('proibido', M.t(3.4, 3.6, -5), M.s(0.45))]),
  cena('Os vizinhos começaram', 'avenida', ['geral', 0, -3], () => [...povo(TT, [[-4.6, -3], [-2, -6], [2, -6], [4.6, -3]], 'cruzar', 'triste', [0, 3]), Du(0, 2.4, { giro: PI, cab: [0.2, 0, 0] })], { clima: 'noite' }),
  cena('Eles acham que', 'praca', ['medio', 0, -1], () => [...Pe('g1', -3, -1, 'apontar', 'triste', 0.7), ...Pe('g2', 3, -1, 'falar', 'triste', -0.7), Du(0, -2.6, { triste: 1 }), ...Pe('prefeito', -5.4, -7, 'rir', 'riso', 0.4)]),
  cena('Na padaria, o', 'padaria', ['medio', 0, -1], () => [...Pe('padeira', 1, -7, 'cruzar', 'triste', 0, 0.4), ...Pe('c3', -3, -1.6, 'parado', 'triste', 2.2), ...Pe('g3', 3, -1.6, 'parado', 'triste', -2.2), Du(0, 2, { giro: PI })]),
  cena('Volto pra casa', 'beco', ['medio', 0, -1], () => [Du(-0.6, 2 + 1.4 * KK, { ...Po('corre'), passo: TT * 5, amp: 0.45, cab: [0.25, 0.3 * Math.sin(TT * 2), 0], triste: 1 }), ...Pe('c4', -3.4, -6, 'falar', 'triste', 0.5), ...Pe('c2', -1.8, -7, 'falar', 'triste', -0.4)], { clima: 'noite' }),

  cena('Minha mãe ensinou', 'casa', ['medio', 0, -0.5, 6], () => [...Mae(2.4, -0.6, 'falar', 'sorriso', -0.5), Du(-2.2, 0.4, { giro: 0.6 }), ...Pe('bia', -4.6, -0.8, 'parado', 'sorriso', 0.6)]),
  cena('A cópia nunca', 'porta', ['perto', 3, -6, 7], () => [...Interfone(), por('proibido', M.t(2, 3.4, -5), M.s(0.5))]),
  cena('Ela copia a', 'casa', ['perto', 1.6, -0.6, 7.6], () => [...Mae(1.6, -0.6, 'falar', 'sorriso', -0.2)]),
  cena('Se perguntar direito,', 'casa', ['medio', 0, -0.5, 6.4], () => [...Mae(2.6, -0.6, 'dedferoz', 'sorriso', -0.6), Du(-2, 0.4, { giro: 0.6, sobr: 0.6, boca: 0.3 })]),
  cena('A Bia decorou', 'quarto', ['medio', 0, 0, 6], () => [...Pe('bia', 1.8, 0.4, 'falar', 'riso', -0.5), Du(-1.6, 0.2, { giro: 0.5, ...Po('segredo') })]),
  cena('A gente treinou', 'quarto', ['perto', 0, 0, 5.6], () => [...Pe('bia', 1.4, 0.4, 'parado', 'sorriso', -0.7), Du(-1.4, 0.2, { giro: 0.7, bD: [1.5, -0.2], boca: 0.4 + 0.3 * Math.sin(TT * 9) })], { clima: 'noite' }),

  cena('Numa madrugada, o', 'porta', ['perto', 5.9, -7, 7], () => [...Interfone(), ...Luz(-7.4, 12, -6.9)], { treme: 0.12 }),
  cena('Saiu a voz da minha', 'porta', ['medio', 2.6, -5], () => [...Interfone(), ...estalos(TT, 6, 7, -7, 0.8), Du(-0.6, -2.4, { giro: 2.2, ...Po('assustado') })]),
  cena('Ela chorava, falando', 'porta', ['perto', 5.6, -6, 7], () => [...Interfone(), por('lagrima', M.t(6.8, 6.4 - (TT * 2) % 1.6, -6.6), M.s(2)), por('lagrima', M.t(5, 6 - (TT * 2 + 0.8) % 1.6, -6.6), M.s(2))]),
  cena('A Bia acordou', 'porta', ['medio', -1, -3, 5.6], () => [...Pe('bia', -5 + 4.6 * suave(0, 1, KK), -4, 'tremer', 'susto', 1.6), Du(4, -2.4, { giro: -1.2, ...Po('assustado') })]),
  cena('Minha mãe de verdade', 'quarto', ['geral', 0, -1, 6], () => [Ob('cama', 0, 0, -2), ...Deita('mae', 4.4, 3.4, -2), ...Luz(-6, 14, -7)], { clima: 'noite' }),
  cena('Segurei a maçaneta', 'porta', ['medio', -0.6, -5, 6], () => [Du(-0.6, -5.4, { giro: 0.15, bD: [1.5, 0.3], bE: [0.3, 1.2], sobr: 1 }), ...Pe('bia', -0.2, -1.4, 'tremer', 'susto', PI + 0.1)], { treme: 0.08 }),

  cena('A voz lá', 'porta', ['perto', 5.9, -7, 7.4], () => [...Interfone(), ...estalos(TT, 6, 7, -7, 1.2)], { treme: 0.14 }),
  cena('Ela prometeu cancelar', 'porta', ['medio', 3, -5, 7], () => [...Interfone(), ...multas(TT, 6, 4, -5, 0), Du(-1, -3, { giro: 2.2 })]),
  cena('Prometeu tirar a', 'guiche', ['medio', 0, -2], () => [...filaDe(TT, 0, -4, 3), por('proibido', M.t(3.6, 0, -1), M.s(0.7))]),
  cena('A Bia chorava,', 'porta', ['perto', -0.4, -4, 5], () => { const L = Pe('bia', -0.4, -4, 'chorar', 'triste', -0.2); return [L, choro(L, TT), Du(3, -4.6, { giro: -0.8, bD: [1.4, 0.2], sobr: 0.7 })]; }),
  cena('A rua inteira acordou', 'avenida', ['geral', 0, -6], () => [...Vizinhos(), ...povo(TT, [[-5, -12], [5, -14], [-2, -16]], 'parado', 'susto', [0, 4])], { clima: 'noite', treme: 0.05 }),
  cena('As câmeras dos', 'avenida', ['baixo', 0, -3, 10], () => [...Cams(), Ob('vermelha', -5.2, 10.6, -1.8), Ob('vermelha', 5.2, 10.6, -1.8), ...Luz(0, 11, -6, 2)], { clima: 'noite' }),

  cena('Respirei fundo e', 'porta', ['perto', 3, -5, 6.6], () => [Ob('botao', 4.4, 6.6, -4, -0.3), Du(1, -3.4, { giro: 1.3, bD: [1.5 + 0.2 * suave(0.4, 0.6, KK), 0.1], sobr: 0.8 })]),
  cena('Perguntei se ela era', 'porta', ['medio', 2.4, -5, 6.4], () => [Du(1.4, -4, { giro: 1.0, ...Po('aponta') }), por('botao', M.t(5.9, 7, -7.6), M.s(0.6))]),
  cena('A voz ficou', 'porta', ['perto', 5.9, -7, 7], () => []),
  cena('Depois respondeu não,', 'porta', ['perto', 5.4, -6, 7], () => [...Interfone(), por('proibido', M.t(3.6, 3.2, -4.6), M.s(0.55))], { treme: 0.08 }),
  cena('A Bia parou', 'porta', ['perto', -0.4, -3, 5.4], () => [...Pe('bia', -0.4, -3, 'parado', 'susto', 0), Du(3, -5, { giro: -0.6, ...Po('congelado') })]),
  cena('Os vizinhos abriram', 'avenida', ['geral', 0, -5, 9], () => [...Vizinhos(), ...povo(TT, [[-6, -10, 'g3'], [6, -10, 'padeira']], 'parado', 'susto', [0, 4])], { clima: 'noite' }),

  cena('A voz tentou', 'porta', ['medio', 3, -5, 7], () => [...Interfone(), ...Pe('bia', 0.6, -2.6, 'tremer', 'susto', 1.9)]),
  cena('Perguntei se a Bia', 'porta', ['medio', 1.6, -4], () => [Du(1.4, -4, { giro: 1.1, ...Po('aponta') }), ...Pe('bia', -1.8, -2.4, 'parado', 'triste', 0.8)]),
  cena('Ela respondeu não,', 'porta', ['perto', 5.4, -6, 7], () => [...Interfone(), por('proibido', M.t(4, 3.2, -4.6), M.s(0.55))], { treme: 0.1 }),
  cena('A rua inteira começou', 'avenida', ['geral', 0, -5], () => [...Vizinhos('riso', 'rir'), ...povo(TT, [[-5, -12], [0, -10], [5, -12]], 'rir', 'riso', [0, 4])], { clima: 'noite' }),
  cena('O sistema não', 'avenida', ['baixo', 0, -4, 9.6], () => [...Cams(), ...estalos(TT, -5.4, 10.4, -3, 1), ...estalos(TT + 0.2, 5.4, 10.4, -3, 1)], { clima: 'noite', treme: 0.1 }),
  cena('A cópia só', 'porta', ['medio', 3, -5, 7], () => [...Interfone(), Du(0, -3, { giro: 1.6, ...Po('desafio') })]),

  cena('Aí os alto-falantes', 'praca', ['ceu', 8, -18, 13], () => [...Voz(13, 15, -20, 0), ...Voz(11, 15, -20, PI)], { clima: 'noite', treme: 0.1 }),
  cena('Saiu a voz do prefeito', 'prefeitura', ['medio', 0, -4, 7], () => [...Pe('prefeito', 0, -4, 'dedferoz', 'riso'), ...Voz(1.6, 8, -3.6), ...Voz(-1.6, 8, -3.6, PI)], { clima: 'noite' }),
  cena('Ele falou que', 'avenida', ['medio', 0, -2], () => [...multas(TT, 16, 7, -3, 1), ...povo(TT, [[-3, -2], [3, -2]], 'tremer', 'susto', [0, 6])], { clima: 'noite' }),
  cena('Peguei o interfone', 'porta', ['perto', 2.8, -5, 7], () => [Ob('botao', 4.8, 6.8, -4.6, -0.4), Du(1.2, -3.8, { giro: 1.2, bD: [1.6, 0.1], sobr: 1, boca: 0.3 })]),
  cena('Perguntei se ele', 'porta', ['medio', 2.4, -5, 6.4], () => [Du(1, -3.8, { giro: 1.0, ...Po('desafio') }), ...Interfone(), ...moedas(TT, 6, 13, -5, 6, 1)]),
  cena('A cópia respondeu', 'avenida', ['ceu', 0, -16, 12], () => [...moedas(TT, 0, 22, -14, 16, 5), dirigivel(TT, -6, 20, -30), ...Voz(3, 13, -12)], { clima: 'noite', treme: 0.08 }),

  cena('As câmeras repetiram', 'avenida', ['geral', 0, -8, 9], () => [...Cams(), ...Voz(-4, 11, -8), ...Voz(4, 11, -14, PI), ...Voz(-4, 11, -22)], { clima: 'noite' }),
  cena('A fila da senha', 'guiche', ['geral', 0, -2, 7], () => [...filaDe(TT, -3, -4, 4), ...povo(TT, [[2.6, -3], [5.4, -1]], 'parado', 'susto', [0, -9])]),
  cena('Ninguém abriu a', 'porta', ['geral', 0, -4], () => [Du(-0.4, -5, { giro: 0.1, ...Po('desafio') }), ...Pe('bia', 3, -4, 'parado', 'sorriso', -0.4), ...Mae(5.6, -3, 'parado', 'sorriso', -0.6)]),
  cena('O sistema ficou', 'prefeitura', ['alto', 0, -10, 4], () => [...Voz(-3, 8, -10), ...Voz(3, 8, -14, PI)], { clima: 'tarde' }),
  cena('De manhã, a', 'loja', ['geral', 0, -2], () => [Mk(0, -3, 0, 1), por('proibido', M.t(-4.6, 0, -4), M.s(0.9)), por('proibido', M.t(4.6, 0, -4), M.s(0.9))], { clima: 'tarde' }),
  cena('O silenciador caro', 'loja', ['medio', 0, 0, 5], () => [por('silenciador', M.t(0, 7 - 6 * suave(0, 0.6, KK), 1.6), M.rz(1.5 * suave(0, 0.6, KK))), ...poeira((KK - 0.55) * 2.4, 0, 0.3, 1.6)]),

  cena('Hoje, a rua', 'avenida', ['geral', 0, -3], () => [...povo(TT, [[-4.6, -3], [-2, -6], [2, -6], [4.6, -3]], 'festa', 'riso', [0, 5]), Du(0, 0, Po('aceno'))], { clima: 'dia' }),
  cena('Depois da meia-noite, ninguém', 'porta', ['medio', 2, -5, 6.6], () => [Du(0.6, -4, { giro: 1.1, ...Po('segredo') }), ...Interfone(), ...Luz(-7.4, 12, -6.9)], { clima: 'noite' }),
  cena('Os vizinhos pedem', 'avenida', ['medio', 0, -1], () => [...Pe('g1', -2.8, -0.6, 'falar', 'sorriso', 0.8), ...Pe('g2', 2.8, -0.6, 'parado', 'sorriso', -0.8, 0, { cab: [0.3, 0, 0] }), Du(0, 0.4, { boca: 0.3 })]),
  cena('A Bia dorme', 'porta', ['medio', -4.4, -3, 4], () => [...BiaDorme()], { clima: 'noite' }),
  cena('Ela sabe que', 'porta', ['medio', -2, -3, 5], () => [...BiaDorme(), Du(1.6, -2, { giro: -1.0, boca: 0.3, cab: [0.2, 0, 0] })]),
  cena('A câmera copia', 'avenida', ['baixo', 0, -2, 8.6], () => [...Cams(), Du(0, 1, Po('desafio')), ...Pe('bia', 3, 0, 'festa', 'riso', -0.3), ...povo(TT, [[-6, -5], [-3.6, -8], [3.6, -8], [6, -5]], 'aplaudir', 'riso', [0, 4])], { clima: 'tarde' })
];

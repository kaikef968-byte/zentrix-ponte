# Vigia da ponte

Fica de olho na ponte e gera o próximo episódio do Sortek sozinho, um por vez.

## Ligar e desligar

| Arquivo (dois cliques) | O que faz |
|---|---|
| `CONECTAR-GITHUB.cmd` | Só na primeira vez: abre a janela do GitHub para você entrar |
| `LIGAR-VIGIA.cmd` | Confere o login e liga o vigia, escondido |
| `DESLIGAR-VIGIA.cmd` | Para em poucos segundos, mesmo no meio de um render |

O vigia não liga junto com o Windows. Se reiniciar o PC, ligue de novo.

## O que ele faz a cada 2 minutos

1. `git pull` na `main`.
2. Lê `sortek/roteiros/FILA.md` e pega o primeiro episódio que ainda não tem pasta na `main`.
3. Espera se `sortek/episodio-01` ainda não chegou, ou se falta o roteiro da vez.
4. Gera o código, renderiza e só então cria `sortek/episodio-XX`.
5. Faz commit e push dessa pasta e do `LOG.md`, e de mais nada.

O MP4 fica neste PC, em `sortek/episodio-XX/saida`, e não vai para o Git.
Roteiro que não está na fila entra no fim dela.

## Se der erro

Ele escreve o motivo em `sortek/roteiros/LOG.md` e para. Não fica tentando. Resolva e ligue de novo.
O andamento normal fica em `estado/vigia.log`, só neste PC. A pasta `estado` também guarda os rascunhos; o vigia nunca apaga nada dela.

## O que o roteiro precisa ter

- Nome `episodio-XX-roteiro.md`, com o número em dois dígitos.
- `## Roteiro`: a narração completa.
- `## Cenas`: lista numerada, uma linha por cena.
- `**124,8s medidos**` no topo. Sem isso, o tempo é estimado pelo número de palavras.
- `Carimbo no frame 1: TEXTO.` no topo.

## Limites

- As cenas são montadas por palavras-chave, não por uma IA. Ele conhece rua, feira, loja, campinho, parque, escola, quarto, porta, bueiro e rua alagada, mais os personagens dos episódios 02 e 03. O resto fica de fora ou vira a rua padrão.
- O vídeo sai sem som, e a legenda segue uma estimativa do ritmo da fala.
- Para ajustar uma cena, edite `episodio.js` na pasta do episódio e rode `render.ps1`.
- Para ensinar lugares, gente ou objetos novos: `modelo/cenario.js` (desenho) e `gerar.ps1` (palavras-chave).

## Teste

`exemplo/episodio-02-roteiro.md` é um roteiro de 10 segundos para testar numa cópia da ponte. Não copie para `sortek/roteiros`, porque lá já existe o episódio 02 de verdade.

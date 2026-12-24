# Sortek, Episódio 01: NÃO PERCA A COROA

Vídeo aprovado pelo Kaique em 24/12/2026. Feito à mão em código, no padrão do teste 01 e no preset leve: 18 cenas em 34 tomadas, vertical 1080x1920, 30 quadros por segundo, 119,2 segundos, com narração e legenda palavra por palavra.

Render completo no PC do Kaique (vídeo integrado): 1 min 51 s. Em meia resolução e sem som: 56 s.

## Gerar o vídeo

1. Salve a narração em `saida\audio\episodio-01-narracao.mp3`. O link está em `sortek/roteiros/PARA-O-CLAUDE.md` e vence em 26/12/2026. Sem esse arquivo, o vídeo sai mudo.
2. Nesta pasta:

```powershell
powershell -ExecutionPolicy Bypass -File .\render.ps1
```

O vídeo sai em `saida\sortek-episodio-01.mp4` (uns 115 MB). A pasta `saida` não vai para o Git; o vídeo que está na ponte é o `saida-real.mp4`, em 1080x1920 e abaixo de 95 MB.

Outras opções:

- `-Quadros cenas`: uma foto de cada tomada. Com `-Ponto 0.1`, pega o começo dela.
- `-Ponte`: o mesmo vídeo em 1080x1920, abaixo de 95 MB, para caber no GitHub.
- `-Escala 0.5`: rascunho em meia resolução.
- `-Analise`: mede as pausas da narração e mostra a hora de cada palavra.

## Arquivos

- `cenas.js`: gente, lugares e tomadas deste episódio. Cada tomada começa quando a narração chega na frase indicada.
- `episodio.js`: carimbo, duração e a hora de cada palavra. Os tempos vieram das pausas da voz. A lista `cenas` dele não é usada aqui.
- `som.js`: lê a narração, encaixa as palavras, grava o som no MP4 e confere o atraso.
- `sortek.js`: o personagem do teste 01, com duas bocas a mais (triste e susto).
- `cenario.js`, `mundo.js`, `motor.js`, `filme.js`: cenários, rua, motor 3D e montagem do vídeo.

Nada deve ser postado sem aprovação do Kaique.

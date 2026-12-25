# Sortek, Episódio 08: NÃO GASTE O PEDIDO

Feito em 25/12/2026, em código, com o ritmo do `RITMO-VIRAIS.md`: 54 tomadas e 106 planos, vertical 1080x1920, 30 quadros por segundo, 143,4 segundos, com a narração do Muzi e legenda palavra por palavra.

- Abertura: a moeda dourada cai na água da fonte, o reflexo do Sortek aparece sem coroa e a estrela mostra o número 1. Sem placa de nome e sem carimbo.
- Ritmo: 43,9 cortes por minuto.
- Som: cama contínua, volume geral perto de -14 LUFS, sem silêncio.
- Efeitos: 17 no vídeo inteiro, cada um preso a um acontecimento que aparece na tela (a lista está nos `fx` de `cenas.js`). Nenhum whoosh.
- A narração foi mantida como veio. Ela é mais lenta que as 250 a 280 palavras por minuto do `RITMO-VIRAIS.md`.

Render completo no PC do Kaique (vídeo integrado): 2 min 31 s.

## Gerar o vídeo

1. Salve a narração em `saida\audio\episodio-08-narracao.mp3`. O link está em `sortek/roteiros/PARA-O-CLAUDE.md`. Sem esse arquivo, o vídeo sai mudo.
2. Nesta pasta:

```powershell
powershell -ExecutionPolicy Bypass -File .\render.ps1 -Ponte
```

O vídeo sai em `saida\sortek-episodio-08-ponte.mp4`. A pasta `saida` não vai para o Git; o vídeo da ponte é o `saida-real.mp4`.

Outras opções:

- `-Quadros planos`: uma foto de cada plano, com a medida de cortes, volume, silêncio e cor. Com `-Ponto 0.1`, pega o começo de cada um.
- `-Escala 0.5`: rascunho em meia resolução.

## Arquivos

- `cenas.js`: gente, lugares, objetos e tomadas deste episódio.
- `montagem.js`: começa cada tomada na frase indicada e divide em planos curtos.
- `som.js`: narração, cama de som, efeitos e ajuste de volume, tudo gerado em código.
- `base.js`, `cenario.js`, `mundo.js`, `sortek.js`, `motor.js`, `filme.js`: partes comuns, personagem, cor e montagem do vídeo.
- `episodio.js`: duração e a hora de cada palavra.

Nada deve ser postado sem aprovação do Kaique.

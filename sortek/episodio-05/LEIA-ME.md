# Sortek, Episódio 05: NÃO ANDE DE COSTAS

Feito em 25/12/2026, em código, com o ritmo novo do `RITMO-VIRAIS.md`: 18 cenas em 37 tomadas e 85 planos, vertical 1080x1920, 30 quadros por segundo, 116,0 segundos, com a narração do Muzi e legenda palavra por palavra.

- Abertura: no corredor de casa, o Sortek vem andando de costas com o relógio da parede girando ao contrário. Sem placa de nome e sem carimbo.
- Ritmo: 43,4 cortes por minuto.
- Som: cama contínua, 13,4 efeitos por minuto, sem whoosh, volume geral perto de -14 LUFS, sem silêncio.
- A narração foi mantida como veio. Ela é mais lenta que as 250 a 280 palavras por minuto do `RITMO-VIRAIS.md`.

Render completo no PC do Kaique (vídeo integrado): 2 min 25 s.

## Gerar o vídeo

1. Salve a narração em `saida\audio\episodio-05-narracao.mp3`. O link está em `sortek/roteiros/PARA-O-CLAUDE.md`. Sem esse arquivo, o vídeo sai mudo.
2. Nesta pasta:

```powershell
powershell -ExecutionPolicy Bypass -File .\render.ps1 -Ponte
```

O vídeo sai em `saida\sortek-episodio-05-ponte.mp4`. A pasta `saida` não vai para o Git; o vídeo da ponte é o `saida-real.mp4`.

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

# Bento com Jesus: Por que o barquinho não afundou no meio da tempestade?

Vídeo vertical 1080x1920, 30 quadros por segundo, 85 s, em `saida-real.mp4`. Feito no padrão do Daniel v2. Nada foi postado.

## Como ficou

- **Bento e Jesus:** os mesmos bonecos em blocos aprovados.
- **Lugares novos:** o lago da Galileia e o quarto do Bento durante a tempestade.
- **Novos personagens:** Pedro, Tiago e João, o barco, a rede e os peixes.
- **Cortes:** 59 tomadas.
- **Legenda:** palavra por palavra, pelas pausas da narração.
- **Som:** cama contínua e 31 efeitos ligados ao que aparece na tela. Sem whoosh. No render: -14,0 LUFS, pico -1,3 dB.
- **Versículo:** referência pequena "Marcos 4:39".

Conferido por quadros e pela medição do som. O áudio não foi escutado.

## Para o Muzi revisar

A narração diz que Pedro, Tiago e João "estavam pescando" quando Jesus entrou no barco. Em Marcos 4:35-41 eles estão atravessando o lago, não pescando. O vídeo segue a narração gravada. Para corrigir, é preciso trocar essa frase e gravar de novo.

## Gerar de novo

Salve a narração (link em `../../fila/2026-12-25-bento-barquinho.md`) em `saida/audio/narracao.mp3` e rode:

```powershell
powershell -ExecutionPolicy Bypass -File bento/episodio-barquinho/render.ps1 -Ponte
```

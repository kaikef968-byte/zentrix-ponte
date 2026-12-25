# Bento com Jesus: Por que os leões não comeram Daniel? (teste no modelo novo)

Vídeo vertical 1080x1920, 30 quadros por segundo, 106 s, em `saida-real.mp4`. Mesmo roteiro e mesma narração. Nada foi postado.

## O que tem

- **Bento e Jesus:** recortados da ficha aprovada com bigode (`arte/bento.png`, `arte/jesus.png`), sem remodelar e sem filtro de cor. Eles se movem como peça inteira (andar, pulo, tremor, inclinar): braços, pernas e rosto não mexem, e não há pose de oração. No Bento, o braço direito e o pé direito estavam encobertos na ficha e usam o espelho do esquerdo.
- **Cidade própria do Bento:** quintal e vila coloridos, mais cova, boca da cova, palácio, pátio da Babilônia, quarto de Daniel e quarto do rei.
- **Secundários:** Daniel, rei Dario, os três invejosos, guardas, servo, anjo, leões mansos e o gatinho que explica o barulho no quintal.
- **Cortes:** 95 tomadas, seguindo a narração.
- **Legenda:** palavra por palavra, pelos tempos de `../roteiros/daniel-words.json`.
- **Som:** narração, cama contínua e 28 efeitos, cada um ligado a algo que aparece na tela. Sem whoosh. Volume medido no render: -14,0 LUFS, pico -1,3 dB.
- **Abertura:** tela cheia, sem placa e sem carimbo. No verso, só a referência pequena "Daniel 6:22".

## Como gerar de novo

Precisa só do Chrome (ou Edge). A narração não fica no repositório: baixe pelo link em `../roteiros/PARA-O-CLAUDE.md` e salve em `saida/audio/bento-daniel-narracao.mp3`.

```powershell
powershell -ExecutionPolicy Bypass -File bento/episodio-daniel/render.ps1 -Ponte
```

`recortar.ps1` só é preciso para refazer os recortes: salve a ficha com bigode em `saida/fonte/ficha-jesus-bigode-aprovado.jpg`.

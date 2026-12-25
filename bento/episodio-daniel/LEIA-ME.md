# Bento com Jesus: Por que os leões não comeram Daniel? (v2)

Vídeo vertical 1080x1920, 30 quadros por segundo, 115 s, em `saida-real.mp4`. Segue `../roteiros/CORRECAO-DANIEL-V2.md`. Nada foi postado.

## O que tem

- **Bento e Jesus:** bonecos 3D em blocos, no mesmo molde dos outros personagens (`elenco.js`), com as cores e os traços da ficha aprovada: Bento de cabelo espetado, colete azul-petróleo e bermuda; Jesus com bigode emendado na barba, túnica branca, faixa vermelha e auréola.
- **Narração:** a voz nova aprovada (114 s).
- **Cidade própria do Bento:** quintal e vila coloridos, mais cova, boca da cova, palácio, pátio da Babilônia, quarto de Daniel e quarto do rei.
- **Lugares novos (regra de 2 a cada 3 vídeos):** a praça da fonte, onde Jesus conta a história e o Bento a entende, e a colina da árvore grande, para a oração e o final.
- **Secundários:** Daniel, rei Dario, os três invejosos, guardas, servo, anjo, leões mansos e o gatinho que explica o barulho no quintal.
- **Cortes:** 95 tomadas, seguindo a narração.
- **Legenda:** palavra por palavra. Os tempos vêm de `alinhar.js`, que encaixa o roteiro nas pausas da voz.
- **Som:** narração, cama contínua e 28 efeitos, cada um ligado a algo que aparece na tela. Sem whoosh. Volume medido no render: -14,0 LUFS, pico -1,3 dB.
- **Abertura:** tela cheia, sem placa e sem carimbo. No versículo, só a referência pequena "Daniel 6:22".

## Como gerar de novo

Precisa só do Chrome (ou Edge). A narração não fica no repositório: baixe pelo link em `../roteiros/CORRECAO-DANIEL-V2.md` e salve em `saida/audio/bento-daniel-narracao-voz2.mp3`.

```powershell
powershell -ExecutionPolicy Bypass -File bento/episodio-daniel/render.ps1 -Ponte
```

Se a narração mudar, `render.ps1 -Analise` mede o tempo de cada palavra para atualizar `episodio.js`.

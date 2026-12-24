# Duck, episódio 07: NÃO TOQUE NO CHÃO

Vídeo 3D vertical (1080x1920, 30 quadros por segundo, 2min47) feito só com código, no mesmo modelo dos episódios do Sortek. O vídeo pronto é o `saida-real.mp4`. Nada foi postado.

- **Duck**: o mesmo personagem aprovado no teste 01, com duas bocas a mais (triste e surpresa).
- **Voz**: a narração final (voz 1 desacelerada), dentro do vídeo, nivelada para perto de -14 LUFS.
- **Legenda**: palavra por palavra, com a hora de cada palavra tirada desta narração.
- **Cenas**: 86 tomadas curtas. Cada uma começa quando a voz chega na frase dela.
- **Regra da história**: ninguém pisa no chão. Todo mundo está em cima de ponte, tábua, caixa ou banco.

## Como gerar

Precisa só do Chrome (ou Edge). A narração não fica no repositório: baixe pelo link do roteiro e salve em `saida/audio/duck-ep7-narracao.mp3`.

```powershell
powershell -ExecutionPolicy Bypass -File duck/episodio-07/render.ps1 -Ponte
```

O resultado sai em `saida/duck-episodio-07-ponte.mp4`. Para ver só fotos das cenas, use `-Quadros cenas` ou `-Quadros "0,30,90"`.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `motor.js` | motor 3D (WebGL2): luz, sombra, materiais |
| `duck.js` | o Duck |
| `elenco.js` | Bia, mãe, Rafa, diretora, prefeito, fiscal, padeiro, povo e os jeitos de atuar |
| `cidade.js` | a rua do teste 01, sem carro nem pedestre no chão |
| `lugares.js` | pontes, padaria, casa, escola, mercado, praça da feira e objetos |
| `cenas.js` | as tomadas, na ordem da narração |
| `episodio.js` | carimbo, duração e a hora de cada palavra |
| `montagem.js` | liga cada tomada à hora da frase |
| `som.js` | lê a voz, acha as pausas, nivela o volume e codifica o áudio |
| `filme.js` | legenda, carimbo e gravação do MP4 |
| `render.ps1` | roda tudo no Chrome e salva em `saida/` |

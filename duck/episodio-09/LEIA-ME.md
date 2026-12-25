# Duck, episódio 09: NÃO FIQUE EM SILÊNCIO

Vídeo 3D vertical (1080x1920, 30 quadros por segundo, 2min57) feito só com código, no mesmo modelo dos episódios do Sortek. O vídeo pronto é o `saida-real.mp4`. Nada foi postado.

- **Duck**: o mesmo personagem aprovado no teste 01, com três bocas a mais (triste, surpresa e assobio).
- **Voz**: a narração final (voz 1 desacelerada), dentro do vídeo, nivelada para perto de -14 LUFS.
- **Legenda**: palavra por palavra, com a hora de cada palavra tirada desta narração.
- **Cenas**: 110 tomadas curtas. Cada uma começa quando a voz chega na frase dela.
- **Regra da história**: todo mundo faz barulho o tempo todo. Quem cala por dez segundos some. Só o Duck assobia (notas musicais). Na crise, a contagem de 10 a 1 aparece na tela e no relógio da praça.

## Como gerar

Precisa só do Chrome (ou Edge). A narração não fica no repositório: baixe pelo link do roteiro e salve em `saida/audio/duck-ep9-narracao.mp3`.

```powershell
powershell -ExecutionPolicy Bypass -File duck/episodio-09/render.ps1 -Ponte
```

O resultado sai em `saida/duck-episodio-09-ponte.mp4`. Para ver só fotos das cenas, use `-Quadros cenas` ou `-Quadros "0,30,90"`.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `motor.js` | motor 3D (WebGL2): luz, sombra, materiais |
| `duck.js` | o Duck |
| `elenco.js` | Bia, mãe, Rafa, diretora, prefeito, fiscal, padeiro, povo e os jeitos de atuar |
| `cidade.js` | a rua e as placas |
| `lugares.js` | padaria, escola, sala, mercado, casa, praça, parque, vila, loja e objetos comuns |
| `objetos.js` | caixinhas de som, notas, balões de fala, relógio da praça, telhado, quarto e banheiro |
| `direcao.js` | câmera, andar de costas, multidão, passarinhos e efeitos |
| `cenas.js` | as tomadas, na ordem da narração |
| `episodio.js` | carimbo, duração e a hora de cada palavra |
| `montagem.js` | liga cada tomada à hora da frase |
| `som.js` | lê a voz, acha as pausas, nivela o volume e codifica o áudio |
| `filme.js` | legenda, carimbo e gravação do MP4 |
| `render.ps1` | roda tudo no Chrome e salva em `saida/` |

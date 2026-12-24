# Sortek, teste 01

Cena de 10 segundos, vertical 9:16 (1080x1920, 30 quadros por segundo), sem som.
Tudo é gerado em código. Não usa imagens, modelos prontos nem bibliotecas.

## Como renderizar (Bigodão)

Só precisa de Windows com Chrome ou Edge. No PowerShell, dentro desta pasta:

```powershell
powershell -ExecutionPolicy Bypass -File .\render.ps1
```

O vídeo sai em `saida\sortek-teste-01.mp4`. Essa pasta não vai para o Git.

| Opção | O que faz |
|---|---|
| nenhuma | Render sem GPU, só no processador. Estimativa de 20 minutos num Ryzen 5 5600GT |
| `-Gpu` | Usa o vídeo da máquina, placa ou integrado. Menos de 20 segundos no mesmo Ryzen, sem placa separada |
| `-Gpu -Rascunho` | Meia resolução, para aprovar as cenas antes do vídeo final |
| `-Quadros "0,3.8,9.9"` | Gera só fotos desses segundos |
| `-Segundos 1` | Gera só o começo, para teste rápido |

Também dá para abrir o `index.html` com dois cliques: ele mostra a prévia e tem o botão "Gerar MP4".

## O que acontece na cena

| Tempo | Ação |
|---|---|
| 0,0 a 2,9 s | Sortek vem andando pela rua e a câmera desce até ele |
| 3,1 a 4,9 s | Para e acena |
| 5,0 a 6,8 s | A coroa escorrega e ele empurra de volta |
| 6,8 a 8,0 s | Agacha e pula, com explosão de trevos |
| 8,0 a 10 s | Pousa e termina na pose da imagem de referência |

## Onde mexer

- `sortek.js`: corpo, roupa, coroa, cabelo e rosto. As cores ficam no topo.
- `mundo.js`: casas, árvores, postes, cercas, bandeirinhas, nuvens e trevos.
- `filme.js`: movimentos (`pose`), câmera (`CAM`) e exportação do MP4.
- `motor.js`: motor 3D, luz, sombra e materiais.

## Para conferir antes de mostrar ao chefe

- O vídeo tem 10 segundos, 300 quadros e 1080x1920.
- Tênis vermelho no pé esquerdo da tela e meia verde listrada no direito.
- Coroa inclinada, com o trevo de quatro folhas na frente.

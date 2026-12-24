# Duck, teste 01

Cena de 10 segundos, vertical 9:16 (1080x1920, 30 quadros por segundo), sem som, no modelo do Sortek.
Tudo é gerado em código. A ficha oficial (`referencia/duck-ficha-oficial.png`) serviu só de guia e não aparece no vídeo.

O vídeo pronto é o `saida-real.mp4`. É só teste, para o Kaique aprovar o visual. Nada deve ser postado.

## Como renderizar

Só precisa de Windows com Chrome ou Edge. No PowerShell, dentro desta pasta:

```powershell
powershell -ExecutionPolicy Bypass -File .\render.ps1
```

O vídeo sai em `saida\duck-teste-01.mp4`. Essa pasta não vai para o Git.

| Opção | O que faz |
|---|---|
| nenhuma | Preset leve no vídeo integrado do processador, sem placa separada |
| `-SemGpu` | Usa só o processador, bem mais demorado |
| `-Quadros "0,3.8,9.9"` | Gera só fotos desses segundos |
| `-Escala 0.5` | Rascunho em meia resolução |
| `-Segundos 1` | Gera só o começo, para teste rápido |

Os tempos medidos estão em `duck/roteiros/LOG.md`.

## O que acontece na cena

| Tempo | Ação |
|---|---|
| 0,0 a 2,6 s | Carimbo "NESSA CIDADE" no topo, desde o primeiro quadro |
| 0,0 a 4,4 s | Duck anda pela calçada olhando a cidade |
| 4,4 a 5,2 s | Para e vira o rosto para a câmera |
| 5,2 a 8,9 s | Acena sorrindo |
| 8,9 a 10 s | Baixa o braço e fica parado, na pose da ficha |

## Onde mexer

- `duck.js`: corpo, terno, cabelo, óculos e boca. As cores ficam no topo.
- `cidade.js`: lojas, placas, prédios, carros, gente, árvores e postes.
- `filme.js`: movimentos (`pose`), câmera (`CAM`), carimbo e exportação do MP4.
- `motor.js`: o motor 3D dos episódios 01 a 03 do Sortek, com 8 placas de texto em vez de 2.

# Cidade do Duck

A cidade própria do canal do Duck, feita só com código. Todo episódio novo do Duck usa esta cidade e nenhuma outra. Os episódios 07, 08 e 09 ficam como estão.

O vídeo `saida-real.mp4` é uma demonstração de 42 segundos, sem som: cinco exemplos de abertura e uma volta pelos lugares. Nada foi postado.

## Identidade

- **História**: a cidade injusta do prefeito vilão. Tudo é cobrado, tudo tem placa, todo mundo é vigiado.
- **Cores**: vermelho, preto e cinza, com céu pesado de nuvem.
- **Marca da cidade**: a Prefeitura gigante com uma cartola no topo e um olho que se mexe, pisca e vigia a avenida.
- **Na rua**: pedágio com cancela e fiscal na cabine, catraca na calçada, guichê com grade no térreo dos prédios, câmeras que giram, dirigível "OBEDEÇA", multas voando.
- **Proibido aqui**: trevo, coroa de papelão, parque fofinho, cores roxo, amarelo e verde do Sortek no cenário, tom fofo.

O Duck não muda. O elenco principal (Bia, mãe, Rafa, diretora, prefeito, fiscal, padeira) continua com a mesma roupa. Só o povo da rua mudou, para cinza, preto e vinho.

## Lugares

`avenida`, `prefeitura`, `praca`, `pedagio`, `guiche`, `escola`, `sala`, `casa`, `quarto`, `padaria`, `mercado`, `loja`, `beco`, `viaduto`, `telhado`.

Climas para qualquer lugar: `dia`, `tarde`, `noite` e `dentro`.

## Começar um episódio

```powershell
powershell -ExecutionPolicy Bypass -File duck/cidade/novo-episodio.ps1 -Numero 10 -Carimbo "NÃO PISQUE"
```

Cria `duck/episodio-10` já com a cidade. Falta preencher `episodio.js` (duração e hora de cada palavra) e `cenas.js` (as tomadas), e salvar a narração em `saida/audio/`.

## Abertura variável

Os 3 primeiros segundos são uma cena própria da regra do episódio, escrita com `abertura({ lugar, camera, pose, regra })`:

- **Câmeras**: `chao`, `queda`, `olho` (só na avenida), `corrida`, `volta` (só em lugar aberto), `espia`, `cara`, `teto`, `frente`.
- **Poses do Duck**: `aceno`, `corre`, `desafio`, `encolhido`, `assustado`, `congelado`, `aponta`, `segredo`, `empurra`, `livre`.
- **regra**: as peças e pessoas que mostram a regra daquele episódio.

O programa não gera o vídeo se faltar o carimbo, se os 3 primeiros segundos não forem de abertura, ou se a abertura parecer com uma anterior. Para a trava funcionar, depois de cada episódio some a linha dele na lista `USADAS` de `duck/cidade/aberturas.js`.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `cidade.js` | a avenida, a Prefeitura, o pedágio, as placas e o que se mexe na rua |
| `lugares.js` | os outros 14 lugares |
| `objetos.js` | carros, viatura, ônibus, placas soltas, cofre, contas, barreira |
| `aberturas.js` | câmeras, poses e a trava contra abertura repetida |
| `direcao.js` | câmera, gente na rua, filas e efeitos |
| `motor.js` | desenho 3D: luz, climas, nuvens, asfalto molhado, concreto, tijolo |
| `duck.js`, `elenco.js` | o Duck e o elenco |
| `montagem.js`, `som.js`, `filme.js`, `render.ps1` | sincronia com a voz, som, legenda e geração do vídeo |
| `episodio.js`, `cenas.js` | a demonstração, que serve de exemplo |
| `novo-episodio.ps1` | começa um episódio novo |

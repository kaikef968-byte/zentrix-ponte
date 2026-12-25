# Cidade do Duck

A cidade própria do canal do Duck, feita só com código. Todo episódio novo do Duck usa esta cidade e nenhuma outra. Os episódios 07, 08 e 09 ficam como estão.

O vídeo `saida-real.mp4` é uma demonstração de 30 segundos no ritmo novo: sem narração, só legenda, cama de som e efeitos. Nada foi postado.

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

## Lugares novos a cada 3 vídeos (LUGARES-NOVOS-A-CADA-3.md)

Os episódios 13, 14 e 15 entram com 2 lugares novos, o lote seguinte com mais 2, e assim por diante. Eles são criados aqui na cidade, com a mesma identidade, e usados nas cenas do roteiro. Não contam como novos os da lista acima nem `torre`, `porta`, `porao` e `fardas`, que já apareceram nos episódios 10 a 12.

## Começar um episódio

```powershell
powershell -ExecutionPolicy Bypass -File duck/cidade/novo-episodio.ps1 -Numero 10 -Lugar padaria
```

Cria `duck/episodio-10` já com a cidade. Falta preencher `episodio.js` (duração, marcador e hora de cada palavra) e `cenas.js` (as tomadas), e salvar a narração em `saida/audio/`.

## Abertura (0 a 3 s)

Sem placa de nome e sem carimbo. A tela inteira é a cobrança acontecendo, com o marcador no cenário, legenda pequena e a regra falada (13 a 16 palavras). Ela é escrita com `abertura({ lugar, camera, pose, regra })`:

- **Câmeras**: `lance` (mostra a cena inteira, a melhor para a cobrança), `chao`, `queda`, `olho` (só na avenida), `corrida`, `volta` (só em lugar aberto), `espia`, `cara`, `teto`, `frente`.
- **Poses do Duck**: `aceno`, `corre`, `desafio`, `encolhido`, `assustado`, `congelado`, `aponta`, `segredo`, `empurra`, `livre`.
- **regra**: as peças e pessoas que mostram a cobrança.

## Ritmo, cor e som (RITMO-VIRAIS.md)

- **Cortes**: escreva uma cena por frase com `cena('Primeiras palavras', lugar, enquadramento, atores)`. O programa divide as cenas mais longas até dar cerca de 44 cortes por minuto, mudando o enquadramento.
- **Legenda**: pequena, no terço inferior, uma palavra por vez, no tempo da narração. Os tempos saem de `render.ps1 -Analise` (`som.js` acha os vales entre as frases) e vão para `EP.palavras`.
- **Marcador**: `EP.marcador` é a placa "VOCÊ DEVE" no cenário. O programa compara a imagem com o valor antigo e o novo: o ding só toca se a placa muda à vista, até 6 s depois da frase; se ela não aparecer, o número muda calado.
- **Cor**: saturação ajustada no `motor.js` (média 0,52 nas fotos da demonstração).
- **Som**: `trilha.js` cria a cama contínua a -30 dB e os efeitos (impacto, pop, ding, tensão, som de volta ao começo). **Sem whoosh.** Depois da abertura, nenhum efeito toca sem evento na tela: pop (ação importante), tensão (perigo) e impacto (virada) são escritos na própria cena, `cena(..., { som: 'pop' })` ou `{ som: ['impacto', 0.5] }` quando a ação acontece no meio dela.

O programa não gera o vídeo se: houver carimbo; faltar marcador, lugar principal, cobrança na abertura ou a regra falada; o lugar principal ou a abertura repetirem o episódio anterior; o ritmo ficar fora de 40 a 48 cortes por minuto ou algum plano passar de 3 s. Depois de cada episódio, some a linha dele na lista `USADAS` de `aberturas.js`.

A velocidade da fala (250 a 280 palavras por minuto) depende do roteiro e da narração, não do programa. O vídeo segue em 30 quadros por segundo.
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
| `montagem.js`, `som.js`, `filme.js`, `render.ps1` | sincronia com a voz, cortes, legenda e geração do vídeo |
| `trilha.js` | cama de som e efeitos |
| `episodio.js`, `cenas.js` | a demonstração, que serve de exemplo |
| `novo-episodio.ps1` | começa um episódio novo |

# Comeca um episodio novo do Duck ja com a cidade dele.
#   .\novo-episodio.ps1 -Numero 10 -Lugar padaria
# Cria duck\episodio-10 com o codigo da cidade e os arquivos de roteiro para preencher. Nao mexe em episodio que ja existe.
param([Parameter(Mandatory)][int]$Numero, [Parameter(Mandatory)][string]$Lugar, [string]$Em = (Split-Path $PSScriptRoot -Parent))
$ErrorActionPreference = 'Stop'
$n = $Numero.ToString('00'); $d = Join-Path $Em "episodio-$n"
if (Test-Path $d) { throw "Ja existe: $d" }
New-Item -ItemType Directory $d | Out-Null
$utf8 = New-Object Text.UTF8Encoding $false
foreach ($f in 'motor.js', 'cidade.js', 'duck.js', 'elenco.js', 'lugares.js', 'objetos.js', 'direcao.js', 'aberturas.js', 'montagem.js', 'som.js', 'trilha.js', 'filme.js', 'index.html', 'render.ps1', '.gitignore') { Copy-Item (Join-Path $PSScriptRoot $f) $d }
[IO.File]::WriteAllText((Join-Path $d 'episodio.js'), @"
'use strict';
/* Dados do episodio. A hora de cada palavra sai de: .\render.ps1 -Analise */
const EP = {
  nome: 'duck-episodio-$n',
  numero: '$n',
  duracao: 0, // segundos da narracao (alvo: 120 a 155)
  lugar: '$Lugar', // lugar principal: diferente do episodio anterior
  marcador: { titulo: 'VOCE DEVE', valores: [[0, 'R$ 5']] }, // placa no cenario; some um [segundo, valor] a cada cobranca (4 a 6 por minuto)
  efeitos: [], // [segundo, 'tensao'] no perigo e [segundo, 'impacto'] na virada
  placas: {}, // 13: ['PROIBIDO|...', '#b81c18', '#f4efe8'] troca uma placa so neste episodio
  destaque: /PROIBIDO/,
  palavras: [] // [segundo, 'palavra']
};
"@, $utf8)
[IO.File]::WriteAllText((Join-Path $d 'cenas.js'), @"
'use strict';
/* As tomadas, na ordem da narracao: ['comeco da frase', funcao]. Uma por frase; o corte em planos de 1,2 a 1,5 s e automatico.
   Os 3 primeiros segundos usam abertura(), com a cobranca acontecendo em tela cheia e sem placa de nome. */
function montarDoEpisodio() {} // objetos so deste episodio: faz('nome', b => ...)

const TOMADAS = [
  // [0, abertura({ lugar: '$Lugar', camera: 'lance', pose: 'empurra', regra: (t, k) => [] })],
];
"@, $utf8)
Write-Output "Criado: $d"
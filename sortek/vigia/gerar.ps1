# Transforma um roteiro (episodio-XX-roteiro.md) em codigo de episodio, no padrao do teste 01 com preset leve.
#   .\gerar.ps1 -Roteiro ..\roteiros\episodio-02-roteiro.md -Numero 02 -Destino C:\alguma\pasta
# So le o roteiro como texto: nada do que esta escrito nele e executado.
param([Parameter(Mandatory)][string]$Roteiro, [Parameter(Mandatory)][string]$Numero, [Parameter(Mandatory)][string]$Destino)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
$modelo = Join-Path $PSScriptRoot 'modelo'; $teste = Join-Path (Split-Path $PSScriptRoot) 'teste-01'
$utf8 = New-Object Text.UTF8Encoding($false)
function Read-Texto($p) { [IO.File]::ReadAllText($p, [Text.Encoding]::UTF8).Replace("`r`n", "`n") }
function Save-Texto($n, $t) { [IO.File]::WriteAllText((Join-Path $Destino $n), $t, $utf8) }
function Get-Liso([string]$s) { # minusculas e sem acento, para procurar palavras
  $o = New-Object Text.StringBuilder
  foreach ($c in $s.ToLowerInvariant().Normalize([Text.NormalizationForm]::FormD).ToCharArray()) { if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($c) -ne 'NonSpacingMark') { [void]$o.Append($c) } }
  $o.ToString()
}
function Get-Secao([string]$txt, [string]$titulo) {
  $dentro = $false; $r = @()
  foreach ($l in $txt.Split("`n")) { if ($l -match '^##\s') { $dentro = (Get-Liso $l) -match "^##\s+$titulo" } elseif ($dentro) { $r += $l } }
  ($r -join "`n").Trim()
}

# ---------- leitura ----------
$txt = Read-Texto $Roteiro
if ($txt.Length -gt 60000) { throw 'Roteiro grande demais.' }
$narracao = ((Get-Secao $txt 'roteiro') -replace '\s+', ' ').Trim()
$cenasTxt = @((Get-Secao $txt 'cenas').Split("`n") | Where-Object { $_ -match '^\s*\d+[.)]\s+\S' } | ForEach-Object { ($_ -replace '^\s*\d+[.)]\s+', '').Trim() })
if (-not $narracao) { throw 'O roteiro nao tem a secao "## Roteiro" com a narracao.' }
if (-not $cenasTxt.Count) { throw 'O roteiro nao tem a secao "## Cenas" com a lista numerada.' }
if ($cenasTxt.Count -gt 60) { throw 'Mais de 60 cenas.' }
$topo = ($txt -split '(?m)^##\s')[0]
$titulo = if ($txt -match '(?m)^#\s+(.+)$') { $Matches[1].Trim() } else { "Episodio $Numero" }
$carimbo = if ($topo -match '(?i)carimbo[^:\n]*:\s*([^.\n]+)') { $Matches[1].Trim() } elseif ($titulo -match ':\s*(.+)$') { $Matches[1] } else { '' }
$carimbo = ($carimbo -replace '[^\p{L}\p{N} !?,-]', '').Trim().ToUpperInvariant()
$palavras = @($narracao.Split(' ') | Where-Object { $_ -match '[\p{L}\p{N}]' })
$medido = $topo -match '(\d+(?:[.,]\d+)?)\s*s(?:eg\w*)?\s+medidos'
$duracao = if ($medido) { [double]::Parse($Matches[1].Replace(',', '.'), $inv) } else { [Math]::Round($palavras.Count * 0.37, 1) }
if ($duracao -lt 1 -or $duracao -gt 300) { throw "Duracao fora do limite: $duracao s." }

# ---------- tempo de cada palavra: proporcional ao tamanho, com pausa na pontuacao ----------
$peso = @($palavras | ForEach-Object { $p = $_.Length + 2; if ($_ -match '[.?!]"?$') { $p += 6 } elseif ($_ -match '[,:;]$') { $p += 3 }; $p })
$soma = ($peso | Measure-Object -Sum).Sum; $ac = 0.0; $ini = @()
foreach ($p in $peso) { $ini += [Math]::Round($ac / $soma * $duracao, 3); $ac += $p }

# ---------- frases e a qual cena cada uma pertence ----------
function Split-Frases([string]$fim) { $r = @(); $a = 0; for ($i = 0; $i -lt $palavras.Count; $i++) { if ($palavras[$i] -match $fim -or $i -eq $palavras.Count - 1) { $r += , @($a, $i); $a = $i + 1 } }; , $r }
$N = $cenasTxt.Count
# trechos entre pontuacoes: uma frase longa pode cobrir varias cenas, mas cortar no meio dela custa pontos
$F = Split-Frases '[.?!,:;]"?$'; if ($F.Count -lt $N) { $F = Split-Frases '.' }
if ($F.Count -lt $N) { throw 'Ha mais cenas do que palavras na narracao.' }
$S = $F.Count
function Get-Radicais([string]$s) { @([regex]::Matches((Get-Liso $s), '[a-z]{4,}') | ForEach-Object { $_.Value.Substring(0, [Math]::Min(5, $_.Value.Length)) } | Where-Object { $_ -notin 'sorte', 'dele', 'para', 'quem', 'mais', 'todo', 'cena' } | Select-Object -Unique) }
$radC = @($cenasTxt | ForEach-Object { , @(Get-Radicais $_) })
$radF = @($F | ForEach-Object { , @(Get-Radicais ($palavras[$_[0]..$_[1]] -join ' ')) })
if ($radF.Count -ne $S -or $radC.Count -ne $N) { throw 'Falha ao separar as frases.' }
$pre = New-Object 'double[,]' $N, ($S + 1)   # semelhanca acumulada cena x frase
for ($k = 0; $k -lt $N; $k++) { for ($j = 0; $j -lt $S; $j++) { $m = 0; foreach ($r in $radF[$j]) { if ($radC[$k] -contains $r) { $m++ } }; $pre[$k, ($j + 1)] = $pre[$k, $j] + $m } }
$tf = New-Object 'double[]' ($S + 1); for ($j = 0; $j -lt $S; $j++) { $tf[$j] = $ini[$F[$j][0]] }; $tf[$S] = $duracao
$quebra = New-Object 'double[]' ($S + 1); for ($j = 1; $j -lt $S; $j++) { if ($palavras[$F[$j - 1][1]] -notmatch '(?<!\.\.)[.?!]"?$') { $quebra[$j] = 0.8 } }
$media = $duracao / $N; $best = New-Object 'double[,]' ($N + 1), ($S + 1); $de = New-Object 'int[,]' ($N + 1), ($S + 1)
for ($k = 0; $k -le $N; $k++) { for ($j = 0; $j -le $S; $j++) { $best[$k, $j] = -1e9 } }; $best[0, 0] = 0
for ($k = 1; $k -le $N; $k++) { for ($j = $k; $j -le $S - ($N - $k); $j++) { for ($i = $k - 1; $i -lt $j; $i++) {
  if ($best[($k - 1), $i] -lt -1e8) { continue }
  $d = ($tf[$j] - $tf[$i]) / $media - 1; $v = $best[($k - 1), $i] + $pre[($k - 1), $j] - $pre[($k - 1), $i] - 0.45 * $d * $d - $quebra[$j]
  if ($v -gt $best[$k, $j]) { $best[$k, $j] = $v; $de[$k, $j] = $i }
} } }
$corte = New-Object 'int[]' ($N + 1); $corte[$N] = $S; for ($k = $N; $k -gt 0; $k--) { $corte[$k - 1] = $de[$k, $corte[$k]] }

# ---------- o que aparece em cada cena ----------
$lugares = [ordered]@{ rua = '\brua\b(?! alagad)'; quarto = 'quarto|\bcama\b'; porta = 'porta da casa|embaixo da porta'; campinho = 'campinho|campo|futebol|\bgol\b'; escola = 'escola|portao|diretora'; loja = '\bloja\b|ganancia'; feira = '\bfeira\b|barraca'; parque = 'parque|praca'; bueiro = 'bueiro|mercado'; alagada = 'alagad|pedras|\bagua\b|enchente' }
$pessoas = [ordered]@{ feirante = 'feirante'; jogador = 'jogador'; goleiro = 'goleiro'; ganancia = 'ganancia'; lili = '\blili\b'; carteiro = 'carteir'; diretora = 'diretora' }
$cenas = @(); $n = 0
foreach ($c in $cenasTxt) {
  $l = Get-Liso $c; $lugar = 'rua'; $pos = 99999
  foreach ($k in $lugares.Keys) { $m = [regex]::Match($l, $lugares[$k]); if ($m.Success -and $m.Index -lt $pos) { $pos = $m.Index; $lugar = $k } }
  if ($lugar -eq 'feira' -and $l -match 'vazi') { $lugar = 'feiravazia' }
  $gente = @(foreach ($k in $pessoas.Keys) { if ($l -match $pessoas[$k] -and -not ($k -eq 'diretora' -and $l -match 'placa nova da diretora') -and -not ($k -eq 'lili' -and $l -match 'joelho da lili' -and $l -notmatch 'sortek')) { $k } })
  if ($l -match 'crianca') { $gente += 'crianca1', 'crianca2', 'crianca3' }
  if ($l -match 'multidao|todo mundo|\bgente\b|cidade|\bfila\b|ninguem|adultos') { $gente += 'grupo' }
  $colo = if ($l -match '\bcolo\b|carregando') { if ($l -match 'cachorr') { 'cachorro' } else { 'lili' } } else { $null }
  $itens = @()
  if ($l -match '\bbola\b|chutando') { $itens += 'bola' }
  if ($l -match 'saco de moeda|oferecendo') { $itens += 'saco' } elseif ($l -match 'moeda' -and $l -notmatch 'envelope') { $itens += 'moeda' }
  if ($l -match 'cartaz' -or $l -match 'placa') { $itens += 'cartaz' }
  if ($l -match 'trevo[^,;.]*brilh|brilh[^,;.]*trevo') { $itens += 'brilho' }
  if ($l -match 'folhas') { $itens += 'folhas' }
  if ($l -match 'envelope') { $itens += 'envelope' }
  if ($l -match 'pomba') { $itens += 'pombas' }
  if ($l -match 'picole|sorvete') { $itens += 'carrinho' }
  if ($l -match 'cachorr') { $itens += 'cachorro' }
  if ($l -match '\bcartas\b') { $itens += 'cartas' }
  if ($l -match 'debaixo da cama') { $itens += 'tenis' }
  $sortek = $l -match 'sortek|coroa|no colo|pelas pedras|\bdele\b|\bele\b' -or (-not $gente.Count -and -not $itens.Count)
  $acao = if ($l -match 'pedra em pedra') { 'pedras' } elseif ($l -match 'pelas pedras') { 'pedrascolo' } elseif ($colo) { 'carregar' } elseif ($l -match 'rasgando|limpando|amarrando|agacha') { 'agachar' } elseif ($l -match 'dizendo nao|segurando a capa') { 'nao' } `
    elseif ($l -match 'olhando para os pes|de fora|sozinho|ninguem|apontando|\brindo\b|voando na cara|triste') { 'triste' } elseif ($l -match 'sorrindo|aplaudi|pulando|feliz|comemora') { 'feliz' } elseif ($l -match 'andando|caminhando|indo embora') { 'andar' } elseif ($n -eq 0) { 'acenar' } else { 'parado' }
  $ato = if ($l -match 'oferecendo') { 'oferecer' } elseif ($l -match 'chutando') { 'chutar' } elseif ($l -match 'goleiro') { 'defender' } elseif ($l -match 'tropec|joelho') { 'cair' } elseif ($l -match 'aplaudi') { 'aplaudir' } elseif ($l -match '\brindo\b|apontando') { 'apontar' } elseif ($l -match 'vazi|sem trevo|confus') { 'triste' } else { 'parado' }
  $atoG = if ($l -match 'aplaudi') { 'aplaudir' } elseif ($l -match 'gritando|comemora') { 'gritar' } elseif ($l -match 'apontando|\brindo\b|cochich') { 'apontar' } elseif ($l -match 'sem ajudar|apagando|sem conseguir') { 'triste' } else { 'parado' }
  $placa = $null
  if ($itens -contains 'cartaz') { $placa = if ($c -match '(?i)(?:cartaz|placa)[^:;.]*:\s*([^,;.]+)') { $Matches[1].Trim() } elseif ($l -match 'proibid') { 'PROIBIDO' } elseif ($l -match 'placa de rua') { 'RUA ERRADA' } elseif ($l -match 'arrancando') { 'REGRA CANCELADA' } else { 'AVISO' }; if ($placa.Length -gt 60) { $placa = $placa.Substring(0, 60) } }
  $noite = if ($l -match '\bnoite\b') { 1 } elseif ($l -match 'apagando') { 2 } else { 0 }
  $perto = if ($l -match 'close[^,.]*\bpes\b|olhando para os pes') { 'pes' } elseif ($l -match '\bclose\b') { 'peito' } else { $null }
  $cenas += [ordered]@{ ini = $tf[$corte[$n]]; fim = $tf[$corte[$n + 1]]; texto = $c; lugar = $lugar; noite = $noite; sortek = [bool]$sortek; acao = $acao; gente = @($gente); ato = $ato; atoGrupo = $atoG; itens = @($itens); colo = $colo; placa = $placa; letreiro = $(if ($lugar -eq 'loja') { 'LOJA DA SORTE' } elseif ($lugar -eq 'escola') { 'ESCOLA' } else { $null }); perto = $perto }
  $n++
}

# ---------- gravacao ----------
New-Item -ItemType Directory -Force $Destino | Out-Null
$nome = "sortek-episodio-$Numero"
$json = { param($o) ConvertTo-Json $o -Compress -Depth 6 }   # o ConvertTo-Json escapa < > & e aspas
$linC = ($cenas | ForEach-Object { '    ' + (& $json $_) }) -join ",`n"
$linP = (0..($palavras.Count - 1) | ForEach-Object { '[' + $ini[$_].ToString($inv) + ',' + (& $json ([string]$palavras[$_])) + ']' }) -join ', '
Save-Texto 'episodio.js' ("'use strict';`n/* Dados do episodio, gerados pelo vigia a partir do roteiro. Mexa aqui para trocar lugar, acao, gente, objetos ou tempos. */`nconst EP = {`n  nome: $(& $json $nome),`n  titulo: $(& $json $titulo),`n  carimbo: $(& $json $carimbo),`n  duracao: $($duracao.ToString($inv)),`n  cenas: [`n$linC`n  ],`n  palavras: [$linP]`n};`n")
foreach ($f in 'sortek.js', 'mundo.js') { Save-Texto $f (Read-Texto (Join-Path $teste $f)) }   # personagem e rua intocados
foreach ($f in 'motor.js', 'cenario.js') { Save-Texto $f (Read-Texto (Join-Path $modelo $f)) }
# o gravador de MP4 e o mesmo do teste 01, com metade da taxa de bits (video longo em PC de 8 GB)
$orig = Read-Texto (Join-Path $teste 'filme.js'); $a = $orig.IndexOf('function montarMP4'); $b = $orig.IndexOf('// ---------- p', $a)
if ($a -lt 0 -or $b -lt 0 -or -not $orig.Contains('16e6 *')) { throw 'Nao reconheci o gravador de MP4 do teste 01.' }
Save-Texto 'filme.js' ((Read-Texto (Join-Path $modelo 'filme.js')).Replace('//@@MP4@@', $orig.Substring($a, $b - $a).TrimEnd().Replace('16e6 *', '8e6 *')))
$html = (Read-Texto (Join-Path $teste 'index.html')) -replace '<title>.*?</title>', "<title>$nome</title>"
Save-Texto 'index.html' $html.Replace('<script src="filme.js">', "<script src=`"cenario.js`"></script>`n<script src=`"episodio.js`"></script>`n<script src=`"filme.js`">")
Save-Texto 'render.ps1' (Read-Texto (Join-Path $modelo 'render.ps1')).Replace('@@NOME@@', $nome)
Save-Texto '.gitignore' "saida/`n"
$tab = ($cenas | ForEach-Object { '| ' + $_.ini.ToString('0.0', $inv) + ' a ' + $_.fim.ToString('0.0', $inv) + ' s | ' + $_.lugar + ' | ' + $_.texto.Replace('|', '/') + ' |' }) -join "`n"
$obs = if ($medido) { 'medida no roteiro' } else { 'estimada pelo numero de palavras' }
Save-Texto 'LEIA-ME.md' "# $titulo`n`nGerado pelo vigia da ponte no padrao do teste 01, preset leve. Vertical 9:16, 30 quadros por segundo, $($duracao.ToString($inv)) segundos (duracao $obs).`n`nPara renderizar, nesta pasta:`n`n``````powershell`npowershell -ExecutionPolicy Bypass -File .\render.ps1`n```````n`nO video sai em ``saida\$nome.mp4`` e nao vai para o Git.`n`n- O video sai sem som. A legenda segue uma estimativa do ritmo da fala, nao o audio: confira ao juntar a narracao.`n- As cenas sao montadas por palavras-chave do roteiro. O que o gerador nao conhece fica de fora.`n- Nada deve ser postado sem aprovacao do video pronto.`n`n| Tempo | Lugar | Cena do roteiro |`n|---|---|---|`n$tab`n"
Write-Output ("{0} cenas, {1} palavras, {2} s" -f $cenas.Count, $palavras.Count, $duracao.ToString($inv))

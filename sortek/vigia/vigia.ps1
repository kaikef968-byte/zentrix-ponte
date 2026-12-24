# Vigia da ponte: a cada 2 minutos faz git pull, le a fila e gera o proximo episodio, um por vez.
# Nao posta nada, nao apaga nada da ponte. Qualquer erro vai para sortek/roteiros/LOG.md e o vigia para.
# Use LIGAR-VIGIA.cmd e DESLIGAR-VIGIA.cmd. Opcoes para teste:
#   -Ponte <pasta>  outra copia da ponte    -Segundos <n>  intervalo    -Voltas <n>  para depois de n voltas
#   -Testar         so confere git, login e navegador, e sai
param([string]$Ponte = (Split-Path (Split-Path $PSScriptRoot)), [int]$Segundos = 120, [int]$Voltas = 0, [switch]$SemGpu, [switch]$Testar)
$ErrorActionPreference = 'Stop'
$Ponte = (Resolve-Path $Ponte).Path
$estado = Join-Path $Ponte 'sortek\vigia\estado'; $chave = Join-Path $estado 'chave.txt'; $diario = Join-Path $estado 'vigia.log'
$roteiros = Join-Path $Ponte 'sortek\roteiros'
New-Item -ItemType Directory -Force $estado | Out-Null
$utf8 = New-Object Text.UTF8Encoding($false)
# nunca abre janela pedindo senha: sem login, da erro e para
$env:GIT_TERMINAL_PROMPT = '0'; $env:GCM_INTERACTIVE = 'never'; $env:GIT_MERGE_AUTOEDIT = 'no'

function Write-Diario([string]$t) { $l = '{0:dd/MM/yyyy HH:mm:ss}  {1}' -f (Get-Date), $t; [IO.File]::AppendAllText($diario, "$l`r`n", $utf8); Write-Output $l }
function Write-Log([string]$t) {
  $f = Join-Path $roteiros 'LOG.md'; New-Item -ItemType Directory -Force $roteiros | Out-Null
  if (-not (Test-Path $f)) { [IO.File]::WriteAllText($f, "# Log do vigia da ponte`n`n", $utf8) }
  [IO.File]::AppendAllText($f, ('- {0:dd/MM/yyyy HH:mm} - {1}' -f (Get-Date), ($t -replace '\s+', ' ')) + "`n", $utf8)
}
function Test-Ligado { -not ((Test-Path $chave) -and ([IO.File]::ReadAllText($chave).Trim() -eq 'desligar')) }

$git = (Get-Command git.exe -ErrorAction SilentlyContinue).Source
if (-not $git) { $git = Get-ChildItem "$env:LOCALAPPDATA\GitHubDesktop\app-*\resources\app\git\cmd\git.exe" -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1 -ExpandProperty FullName }
function Invoke-Git([string[]]$a, [switch]$Livre) {
  # cmd junta a saida de erro sem o PowerShell 5 tratar aviso do git como falha
  $ErrorActionPreference = 'Continue'
  $r = & $git -C $Ponte @a 2>&1 | ForEach-Object { "$_" }; $script:codigo = $LASTEXITCODE
  if ($script:codigo -ne 0 -and -not $Livre) { throw "git $($a[0]) falhou: $(($r | Select-Object -Last 3) -join ' ')" }
  $r
}
function Sync-Ponte { # pull com 3 tentativas; conflito e desfeito e vira erro
  for ($i = 1; ; $i++) {
    $r = Invoke-Git @('pull', '--no-rebase', '--no-edit', 'origin', 'main') -Livre
    if ($script:codigo -eq 0) { return }
    if (Test-Path (Join-Path $Ponte '.git\MERGE_HEAD')) { Invoke-Git @('merge', '--abort') -Livre | Out-Null; throw 'Conflito ao juntar com a main. Desfiz a juncao; precisa de alguem para resolver.' }
    if ($i -ge 3) { throw "git pull falhou 3 vezes: $(($r | Select-Object -Last 2) -join ' ')" }
    Start-Sleep -Seconds 10
  }
}
function Push-Ponte {
  Invoke-Git @('push', 'origin', 'HEAD:main') -Livre | Out-Null
  if ($script:codigo -ne 0) { Sync-Ponte; Invoke-Git @('push', 'origin', 'HEAD:main') | Out-Null }
}
function Test-NaMain([string]$caminho) { Invoke-Git @('cat-file', '-e', "origin/main:$caminho") -Livre | Out-Null; $script:codigo -eq 0 }

function Get-Proximo { # o primeiro da fila que ainda nao esta na main; devolve numero e motivo de espera
  $fila = Join-Path $roteiros 'FILA.md'
  if (-not (Test-Path $fila)) { return @{ espera = 'sem FILA.md' } }
  $ordem = @([IO.File]::ReadAllLines($fila, [Text.Encoding]::UTF8) | ForEach-Object { if ($_ -match '^\s*\d+[.)]\s*\**\s*Epis\S*dio\s+(\d{1,3})\b') { ([int]$Matches[1]).ToString('00') } })
  $novos = @(Get-ChildItem $roteiros -Filter 'episodio-*-roteiro.md' | Where-Object { $_.Name -match '^episodio-(\d{2,3})-roteiro\.md$' } | ForEach-Object { $_.Name -replace '^episodio-(\d+)-.*', '$1' } | Sort-Object { [int]$_ })
  $ordem += @($novos | Where-Object { $_ -notin $ordem })   # roteiro fora da fila vai para o fim
  if (-not (Test-NaMain 'sortek/episodio-01')) { return @{ espera = 'aguardando sortek/episodio-01 chegar na main (feito em outra conversa)' } }
  foreach ($n in $ordem) {
    if ($n -eq '01' -or (Test-NaMain "sortek/episodio-$n")) { continue }
    if (Test-Path (Join-Path $Ponte "sortek\episodio-$n")) { return @{ espera = "sortek/episodio-$n existe neste PC, mas nao na main; nao mexo nela" } }
    if ($n -notin $novos) { return @{ espera = "episodio $n e o proximo da fila, mas o roteiro ainda nao chegou" } }
    return @{ numero = $n }
  }
  @{ espera = 'fila em dia' }
}

function Invoke-Render([string]$pasta) { # roda separado, para o DESLIGAR funcionar no meio do render
  $sai = Join-Path $pasta 'render-saida.txt'; $err = Join-Path $pasta 'render-erro.txt'
  $a = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$(Join-Path $pasta 'render.ps1')`""); if ($SemGpu) { $a += '-SemGpu' }
  $p = Start-Process powershell.exe -ArgumentList $a -WindowStyle Hidden -PassThru -RedirectStandardOutput $sai -RedirectStandardError $err
  $null = $p.Handle   # sem isto o PowerShell 5 perde o codigo de saida
  while (-not $p.WaitForExit(1500)) { if (-not (Test-Ligado)) { & taskkill.exe /PID $p.Id /T /F | Out-Null; return $false } }
  $linhas = @(Get-Content $sai)
  if ($p.ExitCode -ne 0) { throw "Render falhou: $((Get-Content $err -Raw))" }
  $script:quemDesenhou = "$($linhas | Where-Object { $_ -match 'Desenhando com' } | Select-Object -First 1)" -replace '^.*Desenhando com: ', ''
  $true
}

function New-Episodio([string]$n) {
  $roteiro = Join-Path $roteiros "episodio-$n-roteiro.md"; $nome = "sortek-episodio-$n"
  $rasc = Join-Path $estado ("rascunho-$n-" + (Get-Date -Format 'yyyyMMdd-HHmmss'))   # so vira episodio-XX depois de pronto
  Write-Diario "Gerando o episodio $n"
  $rel = [Diagnostics.Stopwatch]::StartNew()
  $info = & (Join-Path $PSScriptRoot 'gerar.ps1') -Roteiro $roteiro -Numero $n -Destino $rasc
  $tCod = $rel.Elapsed; $rel.Restart()
  if (-not (Invoke-Render $rasc)) { Write-Diario "Desligado no meio do render do episodio $n. Nada foi enviado."; return }
  $tRen = $rel.Elapsed; $mp4 = Join-Path $rasc "saida\$nome.mp4"
  if (-not (Test-Path $mp4) -or (Get-Item $mp4).Length -lt 100KB) { throw "O video do episodio $n nao saiu." }
  $destino = Join-Path $Ponte "sortek\episodio-$n"; if (Test-Path $destino) { throw "sortek/episodio-$n apareceu durante a geracao; nao sobrescrevo." }
  New-Item -ItemType Directory $destino | Out-Null
  foreach ($f in 'index.html', 'motor.js', 'mundo.js', 'sortek.js', 'cenario.js', 'episodio.js', 'filme.js', 'render.ps1', '.gitignore', 'LEIA-ME.md') { Copy-Item (Join-Path $rasc $f) $destino }
  New-Item -ItemType Directory (Join-Path $destino 'saida') | Out-Null; Move-Item $mp4 (Join-Path $destino 'saida')
  $script:ultimo = "Episodio $n gerado: $info. Codigo em {0:N0} s, render em {1:hh\:mm\:ss} ({2}). Video em sortek/episodio-$n/saida/$nome.mp4 neste PC, aguardando aprovacao; nada foi postado." -f $tCod.TotalSeconds, $tRen, $script:quemDesenhou
  Write-Log $script:ultimo
  # so entram no commit a pasta do episodio e o LOG; o que outra conversa estiver mexendo fica de fora
  Invoke-Git @('add', '--', "sortek/episodio-$n", 'sortek/roteiros/LOG.md') | Out-Null
  Invoke-Git @('commit', '-q', '-m', "Vigia: episodio $n do Sortek em codigo", '--', "sortek/episodio-$n", 'sortek/roteiros/LOG.md') | Out-Null
  Push-Ponte
  Invoke-Git @('fetch', '-q', 'origin') | Out-Null
  if (-not (Test-NaMain "sortek/episodio-$n")) { throw "O episodio $n nao apareceu na main depois do push." }
  Write-Diario $script:ultimo
}

# ---------- comeco ----------
if (-not $git) { Write-Diario 'ERRO: nao achei o git (instale ou abra o GitHub Desktop).'; exit 2 }
if ($Testar) {
  $r = (Invoke-Git @('push', '--dry-run', 'origin', 'HEAD:main') -Livre) -join ' '
  # "rejected" quer dizer que o login passou e so falta um pull, que o vigia faz sozinho
  if ($script:codigo -ne 0 -and $r -notmatch 'rejected') { Write-Output "SEM LOGIN: $r"; exit 3 }
  Write-Output 'PRONTO'; exit 0
}
$hash = [BitConverter]::ToString([Security.Cryptography.MD5]::Create().ComputeHash([Text.Encoding]::UTF8.GetBytes($Ponte.ToLowerInvariant()))).Replace('-', '')
$trava = New-Object Threading.Mutex($false, "Local\VigiaPonte-$hash"); $minha = $false
try { $minha = $trava.WaitOne(0) } catch [Threading.AbandonedMutexException] { $minha = $true }
if (-not $minha) { Write-Output 'O vigia ja esta ligado.'; exit 0 }
try {
  (Get-Process -Id $PID).PriorityClass = 'BelowNormal'   # o render herda: o PC continua livre para voce
  [IO.File]::WriteAllText($chave, 'ligado', $utf8)
  Write-Diario "Vigia ligado (processo $PID), olhando a cada $Segundos s."
  $volta = 0; $antes = ''
  while (Test-Ligado) {
    $volta++
    if ("$(Invoke-Git @('rev-parse', '--abbrev-ref', 'HEAD'))" -ne 'main') { throw 'A ponte nao esta na branch main.' }
    Sync-Ponte
    # commit que ficou preso numa queda de internet sobe agora
    if ("$(Invoke-Git @('rev-list', '--count', 'origin/main..HEAD', '--', 'sortek/roteiros/LOG.md'))" -ne '0') { Push-Ponte }
    $q = Get-Proximo
    if ($q.numero) { New-Episodio $q.numero; $antes = '' } elseif ($q.espera -ne $antes) { Write-Diario $q.espera; $antes = $q.espera }
    if ($Voltas -and $volta -ge $Voltas) { break }
    for ($s = 0; $s -lt $Segundos -and (Test-Ligado); $s += 2) { Start-Sleep -Seconds 2 }
  }
  Write-Diario 'Vigia desligado.'
} catch {
  $m = "ERRO, vigia parado: $($_.Exception.Message)"
  Write-Diario $m; Write-Log $m
  # tenta avisar na ponte; se nao der, o registro fica neste PC
  try { Invoke-Git @('add', '--', 'sortek/roteiros/LOG.md') | Out-Null; Invoke-Git @('commit', '-q', '-m', 'Vigia: registra erro no LOG', '--', 'sortek/roteiros/LOG.md') | Out-Null; Push-Ponte } catch { Write-Diario "O registro do erro ficou so neste PC: $($_.Exception.Message)" }
  exit 1
} finally { [IO.File]::WriteAllText($chave, 'parado', $utf8); $trava.ReleaseMutex() }

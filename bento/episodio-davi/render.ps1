# Renderiza o Bento, episodio davi, usando so o Chrome (ou Edge) instalado.
#   .\render.ps1 -Ponte             video real 1080x1920 (abaixo de 95 MB) em saida-real.mp4
#   .\render.ps1 -Quadros "0,9.9"   so fotos desses segundos, em saida\
#   .\render.ps1 -Quadros cenas     uma foto de cada tomada
#   .\render.ps1 -Segundos 5        so o comeco, para teste
param([string]$Quadros = '', [string]$Ponto = '0.6', [double]$Segundos = 0, [switch]$SemGpu, [switch]$Ponte, [switch]$Analise, [int]$ParadoMin = 5, [int]$LimiteMin = 480)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
$nome = 'bento-davi' + $(if ($Segundos -gt 0) { '-parcial' }) + '.mp4'
$saida = Join-Path $PSScriptRoot 'saida'
New-Item -ItemType Directory -Force $saida | Out-Null
$nav = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $nav) { throw 'Nao achei Chrome nem Edge.' }
$modo = if ($Quadros) { "quadros=$Quadros&ponto=$Ponto" } else { 'render=1' + $(if ($Segundos -gt 0) { '&segundos=' + $Segundos.ToString($inv) }) }
if ($Analise) { $modo = 'analise=1' }
if ($Ponte) { $modo += '&taxa=5600000' }
if (-not $SemGpu) { $modo += '&gpu=1' }
$perfil = Join-Path $env:TEMP ('bento-' + [guid]::NewGuid().ToString('N'))
$arqs = 'index.html', 'motor.js', 'elenco.js', 'extras.js', 'cidade.js', 'novos.js', 'davi.js', 'episodio.js', 'comum.js', 'cenas.js', 'audio.js', 'alinhar.js', 'sons.js', 'filme.js'
# pede ao Windows uma porta livre
$l = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, 0); $l.Start(); $Porta = $l.LocalEndpoint.Port; $l.Stop()
$srv = New-Object Net.HttpListener
$srv.Prefixes.Add("http://localhost:$Porta/")
$srv.Start()
$proc = $null; $falha = $null; $relogio = [Diagnostics.Stopwatch]::StartNew(); $ultimo = 0
try {
  $a = @('--headless=new', "--user-data-dir=`"$perfil`"", '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--window-size=600,1000')
  if ($SemGpu) { $a += '--use-angle=swiftshader', '--enable-unsafe-swiftshader' }
  $a += "`"http://localhost:$Porta/?$modo`""
  $proc = Start-Process $nav -ArgumentList $a -PassThru
  $fim = $false
  while (-not $fim) {
    $espera = $srv.BeginGetContext($null, $null)
    while (-not $espera.AsyncWaitHandle.WaitOne(1000)) {
      if ($relogio.Elapsed.TotalMinutes - $ultimo -gt $ParadoMin) { throw "Render parado ha $ParadoMin minutos." }
      if ($relogio.Elapsed.TotalMinutes -gt $LimiteMin) { throw 'Passou do tempo limite.' }
    }
    $c = $srv.EndGetContext($espera); $rota = $c.Request.Url.AbsolutePath; $ultimo = $relogio.Elapsed.TotalMinutes
    if ($c.Request.HttpMethod -eq 'POST') {
      if ($rota -eq '/video' -or $rota -eq '/foto') {
        # grava direto no disco, sem segurar o video inteiro na memoria
        $f = if ($rota -eq '/video') { Join-Path $saida $nome } else { Join-Path $saida ('quadro-' + ([double]::Parse($c.Request.QueryString['t'], $inv) * 100).ToString('00000') + '.jpg') }
        $arq = [IO.File]::Create($f); try { $c.Request.InputStream.CopyTo($arq) } finally { $arq.Close() }
        Write-Output ('{0} ({1:N1} MB)' -f $f, ((Get-Item $f).Length / 1MB))
      } else {
        $texto = (New-Object IO.StreamReader($c.Request.InputStream, [Text.Encoding]::UTF8)).ReadToEnd()
        switch ($rota) {
          '/log'  { Write-Output ('[{0:hh\:mm\:ss}] {1}' -f $relogio.Elapsed, $texto) }
          '/erro' { $falha = $texto; $fim = $true }
          '/fim'  { $fim = $true }
        }
      }
    } else {
      $pedido = if ($rota -eq '/') { 'index.html' } else { $rota.TrimStart('/') }
      $narracao = Join-Path $saida 'audio\narracao.mp3'
      if ($pedido -eq 'narracao.mp3' -and (Test-Path $narracao)) {
        $d = [IO.File]::ReadAllBytes($narracao); $c.Response.ContentType = 'audio/mpeg'; $c.Response.OutputStream.Write($d, 0, $d.Length)
      } elseif ($arqs -contains $pedido) {
        $d = [IO.File]::ReadAllBytes((Join-Path $PSScriptRoot $pedido))
        $c.Response.ContentType = if ($pedido -like '*.js') { 'text/javascript; charset=utf-8' } else { 'text/html; charset=utf-8' }
        $c.Response.OutputStream.Write($d, 0, $d.Length)
      } else { $c.Response.StatusCode = 404 }
    }
    $c.Response.Close()
  }
} finally {
  if ($proc -and -not $proc.HasExited) { & taskkill.exe /PID $proc.Id /T /F | Out-Null }
  $srv.Stop()
  Start-Sleep -Milliseconds 800
  Remove-Item -Recurse -Force $perfil -ErrorAction SilentlyContinue  # perfil temporario criado acima
}
if ($falha) { throw "Erro na pagina: $falha" }
if ($Ponte -and $Segundos -eq 0 -and -not $Quadros) { Copy-Item (Join-Path $saida $nome) (Join-Path $PSScriptRoot 'saida-real.mp4') -Force }
Write-Output ('Pronto em {0:hh\:mm\:ss}' -f $relogio.Elapsed)

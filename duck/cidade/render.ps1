# Renderiza este episodio do Duck no preset leve, usando so o Chrome (ou Edge) instalado.
#   .\render.ps1                       gera saida\<episodio>.mp4 com o video integrado (sem placa)
#   .\render.ps1 -SemGpu               usa so o processador: bem mais demorado
#   .\render.ps1 -Quadros "0,3.8,9.9"  gera so fotos desses segundos
#   .\render.ps1 -Ponte               gera o video real 1080x1920 abaixo de 95 MB, que cabe no GitHub
#   .\render.ps1 -Leve                gera a copia leve 720x1280, abaixo de 20 MB, para conferencia
#   .\render.ps1 -Segundos 1           gera so o comeco, para teste rapido
param([string]$Quadros = '', [string]$Ponto = '0.6', [switch]$Analise, [double]$Escala = 1, [double]$Segundos = 0, [switch]$SemGpu, [switch]$Leve, [switch]$Ponte, [int]$ParadoMin = 5, [int]$LimiteMin = 480)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
$base = Split-Path $PSScriptRoot -Leaf
$nome = 'duck-' + $base + $(if ($Leve) { '-leve' } elseif ($Ponte) { '-ponte' }) + $(if ($Segundos -gt 0) { '-parcial' }) + '.mp4'
$saida = Join-Path $PSScriptRoot 'saida'
New-Item -ItemType Directory -Force $saida | Out-Null
$nav = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $nav) { throw 'Nao achei Chrome nem Edge.' }
$modo = if ($Quadros) { "quadros=$Quadros&ponto=$Ponto" } else { 'render=1' + $(if ($Segundos -gt 0) { '&segundos=' + $Segundos.ToString($inv) }) }
if ($Analise) { $modo = 'quadros=0&analise=1' }
if ($Leve) { $Escala = 2 / 3; $modo += '&taxa=1050000' }
if ($Ponte) { $modo += '&taxa=3900000' }
if (-not $SemGpu) { $modo += '&gpu=1' }
$perfil = Join-Path $env:TEMP ('duck-' + [guid]::NewGuid().ToString('N'))
$arqs = 'index.html', 'motor.js', 'cidade.js', 'duck.js', 'elenco.js', 'lugares.js', 'objetos.js', 'episodio.js', 'direcao.js', 'aberturas.js', 'cenas.js', 'montagem.js', 'som.js', 'trilha.js', 'filme.js'
# pede ao Windows uma porta livre
$l = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, 0); $l.Start(); $Porta = $l.LocalEndpoint.Port; $l.Stop()
$srv = New-Object Net.HttpListener
$srv.Prefixes.Add("http://localhost:$Porta/")
$srv.Start()
$proc = $null; $falha = $null; $relogio = [Diagnostics.Stopwatch]::StartNew(); $ultimo = 0
try {
  $a = @('--headless=new', "--user-data-dir=`"$perfil`"", '--no-first-run', '--no-default-browser-check', '--disable-extensions', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--window-size=600,1000')
  if ($SemGpu) { $a += '--use-angle=swiftshader', '--enable-unsafe-swiftshader' }
  $a += "`"http://localhost:$Porta/?$modo&escala=$($Escala.ToString($inv))`""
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
        $f = if ($rota -eq '/video') { Join-Path $saida $nome } else { Join-Path $saida ('quadro-' + ([double]::Parse($c.Request.QueryString['t'], $inv) * 100).ToString('00000') + '.png') }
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
      $narracao = Get-ChildItem (Join-Path $saida 'audio') -Filter *.mp3 -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
      if ($pedido -eq 'narracao.mp3' -and $narracao) {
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
Write-Output ('Pronto em {0:hh\:mm\:ss}' -f $relogio.Elapsed)

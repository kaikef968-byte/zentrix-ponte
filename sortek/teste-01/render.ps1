# Renderiza o teste do Sortek sem GPU, usando so o Chrome (ou Edge) instalado.
#   .\render.ps1                       gera saida\sortek-teste-01.mp4
#   .\render.ps1 -Quadros "0,3.8,9.9"  gera so fotos desses segundos
#   .\render.ps1 -Segundos 1           gera so o comeco, para teste rapido
#   .\render.ps1 -Gpu                  usa o video da maquina (placa ou integrado), bem mais rapido
#   .\render.ps1 -Gpu -Rascunho        meia resolucao, para aprovar as cenas antes do final
param([string]$Quadros = '', [double]$Escala = 1, [double]$Segundos = 10, [switch]$Gpu, [switch]$Rascunho, [int]$Porta = 8765, [int]$LimiteMin = 60)
$ErrorActionPreference = 'Stop'
if ($Rascunho) { $Escala = 0.5 }
$nome = 'sortek-teste-01' + $(if ($Segundos -lt 10) { '-parcial' }) + $(if ($Rascunho) { '-rascunho' }) + '.mp4'
$saida = Join-Path $PSScriptRoot 'saida'
New-Item -ItemType Directory -Force $saida | Out-Null
$nav = @("$env:ProgramFiles\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Google\Chrome\Application\chrome.exe", "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe", "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe") | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $nav) { throw 'Nao achei Chrome nem Edge.' }
$esc = $Escala.ToString([Globalization.CultureInfo]::InvariantCulture)
$modo = if ($Quadros) { "quadros=$Quadros" } else { 'render=1&segundos=' + $Segundos.ToString([Globalization.CultureInfo]::InvariantCulture) }
if ($Gpu) { $modo += '&gpu=1' }
$perfil = Join-Path $env:TEMP ('sortek-' + [guid]::NewGuid().ToString('N'))
$arqs = @{ '/' = 'index.html'; '/index.html' = 'index.html'; '/motor.js' = 'motor.js'; '/mundo.js' = 'mundo.js'; '/sortek.js' = 'sortek.js'; '/filme.js' = 'filme.js' }
$srv = New-Object Net.HttpListener
$srv.Prefixes.Add("http://localhost:$Porta/")
$srv.Start()
$proc = $null; $falha = $null; $relogio = [Diagnostics.Stopwatch]::StartNew()
try {
  $a = @('--headless=new', "--user-data-dir=`"$perfil`"", '--no-first-run', '--no-default-browser-check', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--window-size=600,1000')
  if (-not $Gpu) { $a += '--use-angle=swiftshader', '--enable-unsafe-swiftshader' }
  $a += "`"http://localhost:$Porta/?$modo&escala=$esc`""
  $proc = Start-Process $nav -ArgumentList $a -PassThru
  $fim = $false
  while (-not $fim) {
    $espera = $srv.BeginGetContext($null, $null)
    while (-not $espera.AsyncWaitHandle.WaitOne(1000)) { if ($relogio.Elapsed.TotalMinutes -gt $LimiteMin) { throw 'Passou do tempo limite.' } }
    $c = $srv.EndGetContext($espera); $rota = $c.Request.Url.AbsolutePath
    if ($c.Request.HttpMethod -eq 'POST') {
      $m = New-Object IO.MemoryStream; $c.Request.InputStream.CopyTo($m)
      $texto = { [Text.Encoding]::UTF8.GetString($m.ToArray()) }
      switch ($rota) {
        '/log'   { Write-Output ('[{0:mm\:ss}] {1}' -f $relogio.Elapsed, (& $texto)) }
        '/foto'  { $t = ([double]::Parse($c.Request.QueryString['t'], [Globalization.CultureInfo]::InvariantCulture) * 100).ToString('0000'); $f = Join-Path $saida "quadro-$t.png"; [IO.File]::WriteAllBytes($f, $m.ToArray()); Write-Output $f }
        '/video' { $f = Join-Path $saida $nome; [IO.File]::WriteAllBytes($f, $m.ToArray()); Write-Output ('{0} ({1:N1} MB)' -f $f, ($m.Length / 1MB)) }
        '/erro'  { $falha = & $texto; $fim = $true }
        '/fim'   { $fim = $true }
      }
    } elseif ($arqs.ContainsKey($rota)) {
      $d = [IO.File]::ReadAllBytes((Join-Path $PSScriptRoot $arqs[$rota]))
      $c.Response.ContentType = if ($rota -like '*.js') { 'text/javascript; charset=utf-8' } else { 'text/html; charset=utf-8' }
      $c.Response.OutputStream.Write($d, 0, $d.Length)
    } else { $c.Response.StatusCode = 404 }
    $c.Response.Close()
  }
} finally {
  if ($proc -and -not $proc.HasExited) { & taskkill.exe /PID $proc.Id /T /F | Out-Null }
  $srv.Stop()
  Start-Sleep -Milliseconds 800
  Remove-Item -Recurse -Force $perfil -ErrorAction SilentlyContinue
}
if ($falha) { throw "Erro na pagina: $falha" }
Write-Output ('Pronto em {0:mm\:ss}' -f $relogio.Elapsed)

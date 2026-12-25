# Vigia da ponte Zentrix - roda no PC do Kaique
# Olha a pasta fila/ do repositorio zentrix-ponte. Tarefa nova = chama o Claude sozinho.
# Uma tarefa por vez, com trava. Nao posta nada.
$ErrorActionPreference = "Continue"
$Repo = Join-Path $env:USERPROFILE "zentrix-ponte"
$Log  = Join-Path $Repo "vigia.log"
$Feitas = Join-Path $Repo ".vigia-feitas.txt"
function Log($m){ $linha = "$(Get-Date -Format 'yyyy-MM-dd HH:mm:ss') $m"; Add-Content $Log $linha; Write-Host $linha }
if (-not (Test-Path $Repo)) {
  Log "Clonando a ponte pela primeira vez..."
  git clone https://github.com/kaikef968-byte/zentrix-ponte.git $Repo
}
if (-not (Test-Path $Feitas)) { New-Item $Feitas -ItemType File | Out-Null }
Log "Vigia ligado. Olhando a fila a cada 60 segundos. Feche esta janela para desligar."
while ($true) {
  try {
    Set-Location $Repo
    git pull --quiet 2>$null | Out-Null
    $fila = Join-Path $Repo "fila"
    if (Test-Path $fila) {
      $tarefas = Get-ChildItem $fila -Filter *.md | Sort-Object Name
      foreach ($t in $tarefas) {
        $id = $t.Name
        if (Select-String -Path $Feitas -Pattern "^$([regex]::Escape($id))$" -Quiet) { continue }
        Log "Tarefa nova: $id - chamando o Claude..."
        Add-Content $Feitas $id
        $prompt = "Leia o arquivo fila/$id neste repositorio zentrix-ponte e execute exatamente o que ele pede. Nao poste nada em nenhuma rede. Ao terminar, faca commit e push do resultado e escreva no fim do arquivo fila/$id a linha: CONCLUIDO."
        claude -p $prompt --permission-mode acceptEdits 2>&1 | Tee-Object -Append $Log
        Log "Tarefa $id terminou. Voltando a olhar a fila."
      }
    }
  } catch { Log "Erro: $_" }
  Start-Sleep -Seconds 60
}

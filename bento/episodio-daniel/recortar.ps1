# Recorta o Bento e o Jesus da ficha APROVADA (com bigode), pixel a pixel, sem redesenhar.
# Fonte: ficha-jesus-bigode-aprovado.jpg (link em ../roteiros/PARA-O-CLAUDE.md), salva em saida\fonte\.
# Unica completacao: o braco direito e o pe direito do Bento aparecem encobertos na ficha
# (pelo braco do Jesus e por uma pedra do caminho); usam o espelho do braco e do pe esquerdo dele.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$fonte = Join-Path $PSScriptRoot 'saida\fonte\ficha-jesus-bigode-aprovado.jpg'
$src = New-Object System.Drawing.Bitmap $fonte

function New-Pontos([double[]]$v) {
  $l = New-Object 'System.Drawing.PointF[]' ($v.Length / 2)
  for ($i = 0; $i -lt $l.Length; $i++) { $l[$i] = New-Object System.Drawing.PointF ([single]$v[2 * $i]), ([single]$v[2 * $i + 1]) }
  , $l
}
# pinta o poligono com os pixels da ficha; -Espelho reflete em torno do eixo x dado
function Add-Parte($g, [double[]]$v, [double]$Espelho = -1) {
  $pincel = New-Object System.Drawing.TextureBrush $src
  $estado = $g.Save()
  if ($Espelho -ge 0) { $g.TranslateTransform([single](2 * $Espelho), 0); $g.ScaleTransform(-1, 1) }
  $g.FillPolygon($pincel, (New-Pontos $v))
  $g.Restore($estado); $pincel.Dispose()
}
function New-Tela {
  $b = New-Object System.Drawing.Bitmap $src.Width, $src.Height, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($b)
  $g.SmoothingMode = 'AntiAlias'; $g.PixelOffsetMode = 'Half'
  , @($b, $g)
}
function Save-Recorte($b, [string]$nome, [int]$x, [int]$y, [int]$w, [int]$h) {
  $c = $b.Clone((New-Object System.Drawing.Rectangle $x, $y, $w, $h), $b.PixelFormat)
  $c.Save((Join-Path $PSScriptRoot "arte\$nome.png"), [System.Drawing.Imaging.ImageFormat]::Png); $c.Dispose()
}
New-Item -ItemType Directory -Force (Join-Path $PSScriptRoot 'arte') | Out-Null

# ---------- Bento ----------
$bracoEsq = 73, 649, 100, 644, 173, 644, 175, 879, 76, 879
$t = New-Tela; $b = $t[0]; $g = $t[1]
Add-Parte $g $bracoEsq 294          # braco direito (encoberto na ficha)
Add-Parte $g $bracoEsq
Add-Parte $g @(174,466, 236,388, 232,427, 266,346, 274,455, 298,335, 336,460, 335,365, 361,413, 373,423, 417,472, 417,486,
  404,494, 404,565, 396,566, 396,572, 386,573, 385,645, 416,646, 417,880, 410,881, 409,1001, 298,1001, 298,1056, 186,1056,
  184,880, 171,880, 171,649, 208,645, 208,566, 189,566, 189,491, 197,490, 197,484, 179,476)
Add-Parte $g @(184,999, 298,999, 298,1056, 186,1056) 298   # pe direito (atras da pedra na ficha)
$g.Dispose(); Save-Recorte $b 'bento' 72 334 446 723; $b.Dispose()

# ---------- Jesus ----------
$t = New-Tela; $b = $t[0]; $g = $t[1]
Add-Parte $g @(591,343, 818,343, 818,400, 832,400, 832,421, 836,423, 833,512, 838,571, 965,571, 965,846, 845,846, 834,849,
  831,1057, 698,1057, 697,1051, 695,1057, 564,1057, 563,848, 554,846, 515,848, 515,879, 435,879, 435,571, 566,571,
  567,515, 565,513, 566,400, 586,400, 586,364)
$g.Dispose()
# aureola: separada do ceu pela cor (amarelo contra azul)
for ($y = 188; $y -lt 330; $y++) {
  for ($x = 564; $x -lt 832; $x++) {
    $p = $src.GetPixel($x, $y)
    $a = [math]::Max(0, [math]::Min(1, ($p.R - $p.B + 25) / 80.0))
    if ($a -gt 0.02) { $b.SetPixel($x, $y, [System.Drawing.Color]::FromArgb([int](255 * $a), $p.R, $p.G, $p.B)) }
  }
}
Save-Recorte $b 'jesus' 434 188 533 870; $b.Dispose()
$src.Dispose()
'arte\bento.png e arte\jesus.png prontos'

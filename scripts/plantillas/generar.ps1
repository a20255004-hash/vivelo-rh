# Genera assets/plantillas/*.xlsx. Se ejecuta desde la carpeta del proyecto:
#   $env:VIVELO_TMP = 'carpeta temporal'; & ([ScriptBlock]::Create([IO.File]::ReadAllText("$pwd\scripts\plantillas\generar.ps1", [Text.Encoding]::UTF8)))
# (se lee así porque Windows PowerShell 5.1 no reconoce las tildes de un archivo UTF-8 sin marca)
$ErrorActionPreference = 'Stop'
$RAIZ = "$pwd"; $DEST = "$RAIZ\assets\plantillas"; $TMP = $env:VIVELO_TMP; $IMG = "$TMP\img"; $VISTA = $env:VIVELO_VISTA
New-Item -ItemType Directory -Force $IMG | Out-Null
Add-Type -AssemblyName PresentationCore, WindowsBase
foreach ($f in 'foto\mesa-papeles', 'foto\cv-mano', 'foto\supervisa', 'foto2\acuerdo-manos', 'foto2\revisan') {
  $o = "$IMG\$(Split-Path $f -Leaf).jpg"; if (Test-Path $o) { continue }
  $d = [Windows.Media.Imaging.BitmapDecoder]::Create([Uri]"$RAIZ\assets\$f.webp", 'None', 'OnLoad')
  $e = New-Object Windows.Media.Imaging.JpegBitmapEncoder; $e.QualityLevel = 82; $e.Frames.Add($d.Frames[0]); $s = [IO.File]::Create($o); $e.Save($s); $s.Close()
}
$xl = New-Object -ComObject Excel.Application; $xl.Visible = $false; $xl.DisplayAlerts = $false; $xl.ScreenUpdating = $false
try {
  $SEP = $xl.International(5) # Range('A1:A3,C1:C3') exige el separador de listas de este Windows
  foreach ($a in 'base', 'planillas', 'otras', 'biblioteca') {
    $src = [IO.File]::ReadAllText("$RAIZ\scripts\plantillas\$a.ps1", [Text.Encoding]::UTF8)
    $src = [regex]::Replace($src, '(?<=Range\([''"])[^''"]*:[^''"]*,[^''"]*(?=[''"]\))', { param($m) $m.Value.Replace(',', $SEP) })
    . ([ScriptBlock]::Create($src))
  }
} finally { try { $xl.Quit() } catch {}; [void][Runtime.InteropServices.Marshal]::ReleaseComObject($xl); [GC]::Collect() }
python -I "$RAIZ\scripts\plantillas\impresion.py" $DEST

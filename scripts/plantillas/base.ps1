# Generador de las plantillas Excel de VÍVELO RH (usa el Excel instalado; no requiere descargas).
# Reglas de estilo: columna A y fila 1 siempre vacías, colores pastel, sin azules ni fondos oscuros.
# Uso: scripts\plantillas\generar.ps1

$PAL = @{
  tinta = '5A4E4A'; suave = '857872'; linea = 'E6DCD3'; blanco = 'FFFFFF'
  durazno = 'FCE3D4'; durazno2 = 'FEF3EC'
  salvia = 'DDEBD8'; salvia2 = 'F1F7EF'
  lavanda = 'E6DEF1'; lavanda2 = 'F6F2FA'
  rosa = 'F8DCE1'; rosa2 = 'FDF1F3'
  mantequilla = 'FFF1C9'
}
function Get-Bgr([string]$h) { [Convert]::ToInt32($h.Substring(4,2),16) * 65536 + [Convert]::ToInt32($h.Substring(2,2),16) * 256 + [Convert]::ToInt32($h.Substring(0,2),16) }
$SOL = '"S/" #,##0.00;-"S/" #,##0.00;"-"'
$PCT = '0.00%'
$FECHA = 'dd/mm/' + ([string]$xl.International(19) * 4) # la letra del año cambia con el idioma de Excel

function New-Libro([string]$color, [string]$color2) {
  $script:wb = $xl.Workbooks.Add(-4167)
  $script:C1 = $PAL[$color]; $script:C2 = $PAL[$color2]
  $script:primera = $true
}
function New-Hoja([string]$nombre, [double[]]$anchos, [string]$titulo, [string]$sub) {
  if ($script:primera) { $h = $wb.Worksheets.Item(1); $script:primera = $false }
  else { $h = $wb.Worksheets.Add([Type]::Missing, $wb.Worksheets.Item($wb.Worksheets.Count)) }
  $h.Name = $nombre
  $h.Activate(); $xl.ActiveWindow.DisplayGridlines = $false; $xl.ActiveWindow.Zoom = 100
  $h.Cells.Font.Name = 'Calibri'; $h.Cells.Font.Size = 11; $h.Cells.Font.Color = Get-Bgr $PAL.tinta
  $h.Cells.VerticalAlignment = -4108
  $h.Columns.Item(1).ColumnWidth = 3; $h.Rows.Item(1).RowHeight = 14
  for ($i = 0; $i -lt $anchos.Count; $i++) { $h.Columns.Item($i + 2).ColumnWidth = $anchos[$i] }
  $script:uc = $anchos.Count + 1
  $r = $h.Range($h.Cells.Item(2,2), $h.Cells.Item(3,$uc)); $r.Interior.Color = Get-Bgr $C1
  $h.Rows.Item(2).RowHeight = 34; $h.Rows.Item(3).RowHeight = 22
  $t = $h.Cells.Item(2,2); $t.Value2 = $titulo; $t.Font.Name = 'Georgia'; $t.Font.Size = 19; $t.IndentLevel = 1; $t.VerticalAlignment = -4107
  $t = $h.Cells.Item(3,2); $t.Value2 = $sub; $t.Font.Color = Get-Bgr '6E615C'; $t.IndentLevel = 1
  $h.Tab.Color = Get-Bgr $C1
  $h
}
# Windows PowerShell 5.1 recuerda el tipo del primer valor asignado; InvokeMember evita ese error al mezclar texto y números.
function Set-Val($k, $v) { [void][System.__ComObject].InvokeMember('Value2', 'SetProperty', $null, $k, @($v)) }
function Set-Celda($h, [int]$f, [int]$c, $v) {
  $k = $h.Cells.Item($f, $c)
  if ($v -is [string] -and $v.StartsWith('=')) { $k.Formula = $v } elseif ($null -ne $v -and "$v" -ne '') { Set-Val $k $v }
  $k
}
function Set-Seccion($h, [int]$f, [string]$t) {
  $k = $h.Cells.Item($f,2); $k.Value2 = $t; $k.Font.Name = 'Georgia'; $k.Font.Size = 13; $h.Rows.Item($f).RowHeight = 26
  $fin = if ($h.Name -eq 'Calculadora') { 4 } else { $uc }; $b = $h.Range($h.Cells.Item($f,2), $h.Cells.Item($f,$fin)).Borders.Item(9); $b.LineStyle = 1; $b.Weight = 4; $b.Color = Get-Bgr $C1
}
function Set-Linea($h, [int]$f1, [int]$c1, [int]$f2, [int]$c2) {
  $r = $h.Range($h.Cells.Item($f1,$c1), $h.Cells.Item($f2,$c2))
  foreach ($i in 9, 12) { try { $b = $r.Borders.Item($i); $b.LineStyle = 1; $b.Weight = 2; $b.Color = Get-Bgr $PAL.linea } catch {} }
  ,$r
}
function Set-Dato($r) { $r.Interior.Color = Get-Bgr $PAL.mantequilla }
function Set-Lista($r, [string]$ops) { $r.Validation.Delete(); [void]$r.Validation.Add(3, 1, 1, ($ops -replace ',', $xl.International(5))); $r.HorizontalAlignment = -4108 }
function Set-Rango($r, $min, $max, [string]$msg) { $r.Validation.Delete(); [void]$r.Validation.Add(2, 1, 1, "$min", "$max"); $r.Validation.ErrorMessage = $msg }

# Filas «concepto · valor · explicación». tipo: d = dato editable, c = cálculo, t = total
function Add-Filas($h, [int]$f, $filas) {
  $ini = $f
  foreach ($x in $filas) {
    [void](Set-Celda $h $f 2 $x[0]); $h.Cells.Item($f,2).IndentLevel = 1
    $v = Set-Celda $h $f 3 $x[1]; $v.NumberFormat = $x[2]; $v.HorizontalAlignment = -4152
    if ($x[2] -eq '@') { $v.HorizontalAlignment = -4131 }
    if ($x[3] -eq 'd') { Set-Dato $v }
    $n = Set-Celda $h $f 4 $x[4]; $n.WrapText = $true; $n.Font.Size = 10; $n.Font.Color = Get-Bgr $PAL.suave; $n.IndentLevel = 1
    if ($x[3] -eq 't') { $r = $h.Range($h.Cells.Item($f,2), $h.Cells.Item($f,3)); $r.Interior.Color = Get-Bgr $C1; $r.Font.Bold = $true; $h.Rows.Item($f).RowHeight = 24 }
    elseif ("$($x[4])".Length -gt 190) { $h.Rows.Item($f).RowHeight = 44 } elseif ("$($x[4])".Length -gt 92) { $h.Rows.Item($f).RowHeight = 31 } else { $h.Rows.Item($f).RowHeight = 21 }
    $f++
  }
  [void](Set-Linea $h $ini 2 ($f - 1) 4)
  $f
}
# Tabla con cabecera pastel. $datos: arreglo de filas.
function Add-Tabla($h, [int]$f, $cab, $datos, [double]$altoCab = 34, [double]$alto = 24) {
  for ($i = 0; $i -lt $cab.Count; $i++) { $h.Cells.Item($f, 2 + $i).Value2 = $cab[$i] }
  $r = $h.Range($h.Cells.Item($f,2), $h.Cells.Item($f, 1 + $cab.Count)); $r.Interior.Color = Get-Bgr $C1; $r.Font.Bold = $true; $r.WrapText = $true; $r.HorizontalAlignment = -4108; $h.Rows.Item($f).RowHeight = $altoCab
  $g = $f + 1
  foreach ($d in $datos) { for ($i = 0; $i -lt $d.Count; $i++) { [void](Set-Celda $h $g (2 + $i) $d[$i]) }; $h.Rows.Item($g).RowHeight = $alto; $g++ }
  $q = Set-Linea $h ($f + 1) 2 ($g - 1) (1 + $cab.Count); $q.WrapText = $true
  $g
}
function Add-Portada([string]$titulo, [string]$sub, [string]$foto, [string]$que, $pasos, $hojas) {
  $h = New-Hoja 'Empieza aquí' @(30, 62, 4, 40) $titulo $sub
  $h.Range('B5:C5').Merge(); $k = $h.Range('B5'); $k.Value2 = $que; $k.WrapText = $true; $k.VerticalAlignment = -4160; $k.Font.Size = 12; $h.Rows.Item(5).RowHeight = 66
  Set-Seccion $h 7 'Cómo usarla'; $h.Range('D7:E7').Borders.Item(9).LineStyle = -4142
  $f = 8; $n = 1
  foreach ($p in $pasos) { $a = $h.Cells.Item($f,2); $a.Value2 = "Paso $n"; $a.Font.Bold = $true; $a.IndentLevel = 1; $b = $h.Cells.Item($f,3); $b.Value2 = $p; $b.WrapText = $true; $h.Rows.Item($f).RowHeight = 32; $f++; $n++ }
  [void](Set-Linea $h 8 2 ($f - 1) 3)
  $f++; Set-Seccion $h $f 'Qué hay en cada hoja'; $h.Range($h.Cells.Item($f,4), $h.Cells.Item($f,5)).Borders.Item(9).LineStyle = -4142; $f++; $i0 = $f
  foreach ($x in $hojas) { [void]$h.Hyperlinks.Add($h.Cells.Item($f,2), '', "'$($x[0])'!B2", 'Ir a la hoja', $x[0]); $a = $h.Cells.Item($f,2); $a.Font.Name = 'Calibri'; $a.Font.Size = 11; $a.Font.Color = Get-Bgr '8A5A44'; $a.IndentLevel = 1; $b = $h.Cells.Item($f,3); $b.Value2 = $x[1]; $b.WrapText = $true; $h.Rows.Item($f).RowHeight = 32; $f++ }
  [void](Set-Linea $h $i0 2 ($f - 1) 3)
  $f++; Set-Dato $h.Cells.Item($f,2); $h.Cells.Item($f,2).Value2 = 'Celda amarilla suave'; $h.Cells.Item($f,2).IndentLevel = 1; $h.Cells.Item($f,3).Value2 = 'Dato que puedes cambiar. Todo lo demás se calcula solo.'
  $f++; $h.Cells.Item($f,2).Interior.Color = Get-Bgr $C1; $h.Cells.Item($f,2).Value2 = 'Celda de color'; $h.Cells.Item($f,2).IndentLevel = 1; $h.Cells.Item($f,3).Value2 = 'Cabecera o total.'
  $f += 2; $h.Range($h.Cells.Item($f,2), $h.Cells.Item($f,3)).Merge(); $k = $h.Cells.Item($f,2); $k.Value2 = 'Plantilla educativa de VÍVELO RH. Personas y empresas ficticias. Verifica montos, tasas y plazos vigentes antes de usarla con un caso real.'; $k.WrapText = $true; $k.Font.Size = 10; $k.Font.Color = Get-Bgr $PAL.suave; $h.Rows.Item($f).RowHeight = 30
  $c = $h.Range('E5'); $p = $h.Shapes.AddPicture($foto, 0, -1, $c.Left, $c.Top, -1, -1); $p.LockAspectRatio = -1; $p.Width = 214; if ($p.Height -gt 250) { $sobra = $p.Height - 250; $p.PictureFormat.CropBottom = $sobra / 2 / ($p.Height / $p.Height); $p.PictureFormat.CropTop = $sobra / 2 }
  $p.AlternativeText = 'Fotografía ilustrativa'; $p.AutoShapeType = 5; $p.Adjustments.Item(1) = 0.06
  $h
}
function Add-Dudas($filas) {
  $h = New-Hoja 'Errores frecuentes' @(44, 60, 46) 'Errores frecuentes' 'Lo que más se confunde y cómo se resuelve'
  $g = Add-Tabla $h 5 @('El error', 'Lo correcto', 'Por qué importa o en qué norma está') $filas 26 48
  $h.Range($h.Cells.Item(6,2), $h.Cells.Item($g - 1,4)).VerticalAlignment = -4108; $h.Range($h.Cells.Item(6,2), $h.Cells.Item($g - 1,4)).IndentLevel = 1
}
function Add-Grafico($h, [string]$rango, [int]$tipo, [string]$ancla, [double]$w, [double]$alto, [string]$titulo, $colores, [int]$por = 2) {
  $c = $h.Range($ancla); $o = $h.ChartObjects().Add($c.Left, $c.Top, $w, $alto); $g = $o.Chart
  $g.ChartType = $tipo; $g.SetSourceData($h.Range($rango.Replace(',', $SEP)), $por)
  $g.HasTitle = $true; $g.ChartTitle.Text = $titulo; $g.ChartTitle.Format.TextFrame2.TextRange.Font.Size = 13; $g.ChartTitle.Format.TextFrame2.TextRange.Font.Fill.ForeColor.RGB = Get-Bgr $PAL.tinta; $g.ChartTitle.Format.TextFrame2.TextRange.Font.Bold = 0
  $g.ChartArea.Format.Line.Visible = 0; $g.ChartArea.Format.Fill.ForeColor.RGB = Get-Bgr $C2
  $s = $g.SeriesCollection(1); $s.HasDataLabels = $true; $s.DataLabels().Font.Color = Get-Bgr $PAL.tinta
  for ($i = 1; $i -le $colores.Count; $i++) { try { $pt = $s.Points($i); $pt.Format.Fill.ForeColor.RGB = Get-Bgr $colores[$i-1] } catch {} }
  if ($tipo -ne -4120) { $g.HasLegend = $false; try { $g.Axes(2).MajorGridlines.Format.Line.ForeColor.RGB = Get-Bgr $PAL.linea; $g.Axes(2).Delete(); $g.ChartGroups(1).GapWidth = 60 } catch {}; if ($tipo -eq 57) { $g.Axes(1).ReversePlotOrder = $true } }
  else { $g.HasLegend = $true; $g.Legend.Position = -4107; $g.ChartGroups(1).DoughnutHoleSize = 58 }
  $g
}
function Save-Libro([string]$nombre) {
  foreach ($h in $wb.Worksheets) { $h.Activate(); [void]$h.Range('B2').Select() }
  $wb.Worksheets.Item(1).Activate(); $wb.Author = 'VÍVELO RH'
  $xl.Calculate(); $ruta = Join-Path $DEST "$nombre.xlsx"; if (Test-Path $ruta) { Remove-Item $ruta -Confirm:$false }
  $wb.SaveAs($ruta, 51); if ($VISTA) { Export-Vista $nombre }
  $wb.Close($false); "$nombre listo"
}
# Vista previa de cada hoja en PNG, para revisar el diseño sin abrir Excel ($env:VIVELO_VISTA = carpeta).
function Export-Vista([string]$nombre) {
  New-Item -ItemType Directory -Force $VISTA | Out-Null; $n = 1; $xl.ScreenUpdating = $true
  foreach ($h in @($wb.Worksheets)) {
    $h.Activate(); $u = $h.UsedRange; $f = $u.Row + $u.Rows.Count - 1; $c = $u.Column + $u.Columns.Count - 1
    foreach ($o in @($h.ChartObjects())) { $f = [Math]::Max($f, $o.BottomRightCell.Row); $c = [Math]::Max($c, $o.BottomRightCell.Column) }
    $r = $h.Range($h.Cells.Item(1,1), $h.Cells.Item($f, $c)); for ($q = 0; $q -lt 12; $q++) { try { [void]$r.CopyPicture(1, -4147); break } catch { Start-Sleep -Milliseconds 400 } }
    $o = $h.ChartObjects().Add(0, 0, $r.Width, $r.Height); [void]$o.Activate(); $o.Chart.ChartArea.Format.Line.Visible = 0; for ($q = 0; $q -lt 12; $q++) { try { [void]$o.Chart.Paste(); break } catch { Start-Sleep -Milliseconds 400 } }; [void]$o.Chart.Export("$VISTA\$nombre-$n.png", 'PNG'); [void]$o.Delete(); $n++
  }
  $xl.ScreenUpdating = $false
}
# ============ 1. Boleta de pago ============
New-Libro 'durazno' 'durazno2'
[void](Add-Portada 'Boleta de pago' 'De un sueldo básico a lo que llega a la cuenta, paso a paso' "$IMG\mesa-papeles.jpg" 'Calcula una boleta mensual del régimen laboral general y mira de dónde sale cada número. Trae diez trabajadores con situaciones distintas para que compares: con hijos y sin hijos, ONP y AFP, sueldo mínimo, horas extra y renta de quinta.' @(
  'Abre «Calculadora» y cambia solo las celdas amarillas. El neto se actualiza al instante.',
  'Abre «Planilla» y lee la última columna: dice qué enseña cada caso.',
  'En «Boleta» elige un nombre de la lista y tendrás su boleta lista para imprimir.',
  'Termina con «Errores frecuentes» antes de calcular tu propio caso.') @(
  ,@('Calculadora', 'Una persona, con la explicación de cada concepto y un gráfico.')
  ,@('Planilla', 'Diez trabajadores de ejemplo, todos con fórmulas.')
  ,@('Boleta', 'La boleta de quien elijas, en una hoja imprimible.')
  ,@('Errores frecuentes', 'Ocho confusiones que cuestan dinero o reclamos.')))

$h = New-Hoja 'Calculadora' @(46, 20, 74, 3, 16, 14) 'Calculadora de boleta' 'Cambia las celdas amarillas'
Set-Seccion $h 5 '1. Datos de la persona'
$f = Add-Filas $h 6 @(
  ,@('Remuneración mínima vital (RMV)', 1230, $SOL, 'd', 'S/ 1,230 desde el 1 de octubre de 2026 (D.S. 015-2026-TR).')
  ,@('Unidad Impositiva Tributaria (UIT)', 5500, $SOL, 'd', 'S/ 5,500 para 2026 (D.S. 301-2025-EF). Cambia cada año.')
  ,@('Sueldo básico mensual', 1500, $SOL, 'd', 'Lo que dice el contrato, sin sumar nada más.')
  ,@('¿Tiene hijos menores o en estudios?', 'SÍ', '@', 'd', 'Da derecho a la asignación familiar: 10% de la RMV (Ley 25129), un solo monto aunque tenga varios hijos.')
  ,@('Horas extra al 25%', 6, '0.0', 'd', 'Las dos primeras horas extra de cada día (D.S. 007-2002-TR, art. 10).')
  ,@('Horas extra al 35%', 2, '0.0', 'd', 'Desde la tercera hora extra del mismo día.')
  ,@('Bonificación por productividad', 100, $SOL, 'd', 'Es remuneración si la persona la recibe por su trabajo y dispone de ella (D.S. 003-97-TR, art. 6).')
  ,@('Sistema de pensiones', 'AFP', '@', 'd', 'Elige AFP u ONP.')
  ,@('AFP: comisión + prima de seguro', 0.0284, $PCT, 'd', 'Tasa de ejemplo. Varía por AFP y por tipo de comisión: consulta la vigente en la SBS. La prima tiene un tope de remuneración asegurable.'))
Set-Lista $h.Range('C9') 'SÍ,NO'; Set-Lista $h.Range('C13') 'AFP,ONP'
Set-Seccion $h 16 '2. Lo que gana'
$f = Add-Filas $h 17 @(
  ,@('Sueldo básico', '=C8', $SOL, 'c', '')
  ,@('Asignación familiar', '=IF(C9="SÍ",C6*10%,0)', $SOL, 'c', '10% de la RMV, no del sueldo.')
  ,@('Valor de una hora normal', '=(C17+C18)/30/8', $SOL, 'c', '(Básico + asignación familiar) ÷ 30 días ÷ 8 horas. Es referencia: no se suma al total.')
  ,@('Pago de horas extra', '=C19*1.25*C10+C19*1.35*C11', $SOL, 'c', 'Hora normal × 1.25 × horas, más hora normal × 1.35 × horas.')
  ,@('Bonificación', '=C12', $SOL, 'c', '')
  ,@('TOTAL DE INGRESOS', '=C17+C18+C20+C21', $SOL, 't', ''))
Set-Seccion $h 24 '3. Lo que se le descuenta'
$f = Add-Filas $h 25 @(
  ,@('Pensión: ONP o aporte al fondo de AFP', '=C22*IF(C13="ONP",13%,10%)', $SOL, 'c', 'ONP: 13% de los ingresos. AFP: 10% va a su cuenta de pensión.')
  ,@('AFP: comisión y seguro', '=IF(C13="AFP",C22*C14,0)', $SOL, 'c', 'Solo si está en AFP.')
  ,@('Renta de quinta (estimada)', '=MAX(0,(C22*14-7*C7)*8%/12)', $SOL, 'c', 'Estimación simple: (ingreso × 14 − 7 UIT) × 8% ÷ 12. Sirve hasta el primer tramo de 5 UIT. La retención real sigue el procedimiento de SUNAT mes a mes.')
  ,@('TOTAL DE DESCUENTOS', '=SUM(C25:C27)', $SOL, 't', ''))
Set-Seccion $h 30 '4. El resultado'
$f = Add-Filas $h 31 @(
  ,@('NETO A PAGAR', '=C22-C28', $SOL, 't', 'Lo que recibe en su cuenta.')
  ,@('EsSalud, a cargo de la empresa', '=MAX(C22,C6)*9%', $SOL, 'c', '9% (Ley 26790, art. 6). Nunca se descuenta al trabajador. La base mínima es la RMV.')
  ,@('Lo que le cuesta este mes a la empresa', '=C22+C32', $SOL, 't', 'Sin contar gratificaciones, CTS ni vacaciones.'))
$h.Range('F5').Value2 = 'Concepto'; $h.Range('G5').Value2 = 'Monto'; $h.Range('F6').Value2 = 'Neto'; $h.Range('G6').Formula = '=C31'; $h.Range('F7').Value2 = 'Pensión'; $h.Range('G7').Formula = '=C25+C26'; $h.Range('F8').Value2 = 'Renta de quinta'; $h.Range('G8').Formula = '=C27'
$h.Range('F5:G8').Font.Color = Get-Bgr $PAL.suave; $h.Range('F5:G8').Font.Size = 10; $h.Range('G6:G8').NumberFormat = $SOL
$g = Add-Grafico $h 'F5:G8' -4120 'F10' 270 290 '¿Adónde va cada sol?' @('BFD8B8', 'F6C6AC', 'D9CBEA')
$g.SeriesCollection(1).DataLabels().ShowPercentage = $true; $g.SeriesCollection(1).DataLabels().ShowValue = $false; $g.SeriesCollection(1).DataLabels().NumberFormat = '[>0.005]0%;;'

$h = New-Hoja 'Planilla' @(5, 27, 25, 13, 8, 8, 8, 12, 9, 10, 12, 12, 13, 12, 12, 13, 13, 13, 58) 'Planilla de noviembre' 'Textiles del Sur S.A.C. (empresa ficticia) · diez personas, diez situaciones'
$gente = @(
  ,@('Rosa Quispe Mamani', 'Operaria de producción', 1500, 'SÍ', 6, 2, 100, 'AFP', 'El caso completo: hijos, horas extra de ambos tipos y bono.')
  ,@('Edwin Huamán Soto', 'Ayudante de almacén', 1230, 'NO', 0, 0, 0, 'ONP', 'Gana la RMV: aun así aporta 13% a la ONP. El mínimo es antes de descuentos.')
  ,@('Milagros Chávez Ríos', 'Cortadora', 1650, 'SÍ', 10, 0, 0, 'ONP', 'Diez horas extra, todas al 25%: hizo dos por día, cinco días.')
  ,@('Luis Alberto Tello', 'Mecánico de máquinas', 2400, 'NO', 8, 6, 150, 'AFP', 'Muchas horas al 35%: se quedó más de dos horas extra varios días.')
  ,@('Carmen Inga Paredes', 'Supervisora de turno', 3200, 'SÍ', 0, 0, 300, 'AFP', 'Pasa las 7 UIT al año: aparece la renta de quinta.')
  ,@('Brayan Castro Luna', 'Auxiliar de calidad', 1400, 'NO', 4, 0, 0, 'ONP', 'Compáralo con Rosa: gana S/ 100 menos de básico y no tiene asignación familiar.')
  ,@('Nélida Ccori Apaza', 'Asistente de planillas', 2100, 'SÍ', 0, 0, 0, 'AFP', 'Tiene tres hijos y recibe la misma asignación que quien tiene uno.')
  ,@('Julio César Rengifo', 'Vigilante', 1350, 'NO', 12, 4, 0, 'ONP', 'Las horas extra pesan más que en otros puestos: revisa si son permanentes.')
  ,@('Fiorella Ramos Díaz', 'Analista de RR.HH.', 3500, 'NO', 0, 0, 0, 'AFP', 'Sin bonos ni horas extra, pero con renta de quinta por su sueldo.')
  ,@('Tomás Yupanqui Lazo', 'Jefe de mantenimiento', 4800, 'SÍ', 0, 0, 0, 'ONP', 'A mayor sueldo, la ONP descuenta 13% completo; la AFP tiene tope en el seguro.'))
$filas = @(); $r = 6; $n = 1
foreach ($p in $gente) {
  $tasa = if ($p[7] -eq 'AFP') { 0.0284 } else { 0 }
  $filas += ,@($n, $p[0], $p[1], $p[2], $p[3], $p[4], $p[5], $p[6], $p[7], $tasa, "=IF(F$r=""SÍ"",Calculadora!`$C`$6*10%,0)", "=(E$r+L$r)/30/8*(1.25*G$r+1.35*H$r)", "=E$r+L$r+M$r+I$r", "=N$r*IF(J$r=""ONP"",13%,10%+K$r)", "=MAX(0,(N$r*14-7*Calculadora!`$C`$7)*8%/12)", "=N$r-O$r-P$r", "=MAX(N$r,Calculadora!`$C`$6)*9%", "=N$r+R$r", $p[8]); $r++; $n++ }
$g = Add-Tabla $h 5 @('N.°', 'Nombre', 'Puesto', 'Básico', 'Hijos', 'H.E. 25%', 'H.E. 35%', 'Bono', 'Pensión', 'AFP com. y seg.', 'Asign. familiar', 'Horas extra', 'Total ingresos', 'Descuento pensión', 'Quinta (est.)', 'Neto', 'EsSalud empresa', 'Costo empresa', 'Qué enseña este caso') $filas 36 30
foreach ($c in 'E6:E15', 'I6:I15', 'L6:S15') { $h.Range($c).NumberFormat = $SOL }; $h.Range('K6:K15').NumberFormat = '0.00%;;"-"'
Set-Dato $h.Range('E6:K15'); $h.Range('F6:H15').HorizontalAlignment = -4108; $h.Range('J6:J15').HorizontalAlignment = -4108; $h.Range('B6:B15').HorizontalAlignment = -4108; $h.Range('Q6:Q15').Font.Bold = $true; $h.Range('T6:T15').Font.Size = 10; $h.Range('T6:T15').IndentLevel = 1
Set-Lista $h.Range('F6:F15') 'SÍ,NO'; Set-Lista $h.Range('J6:J15') 'AFP,ONP'
$h.Range('C16').Value2 = 'TOTAL'; foreach ($c in 'E', 'I', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S') { $h.Range("${c}16").Formula = "=SUM(${c}6:${c}15)"; $h.Range("${c}16").NumberFormat = $SOL }
$r = $h.Range('B16:T16'); $r.Interior.Color = Get-Bgr $C1; $r.Font.Bold = $true; $h.Rows.Item(16).RowHeight = 26
$h.Range('D6').Select(); $xl.ActiveWindow.FreezePanes = $true
[void](Add-Grafico $h 'C5:C15,Q5:Q15' 57 'C18' 620 290 'Neto de cada persona' @('F6C6AC','BFD8B8','D9CBEA','F3BFC8','F6E0A0','F6C6AC','BFD8B8','D9CBEA','F3BFC8','F6E0A0'))

$h = New-Hoja 'Boleta' @(36, 18, 4, 36, 18) 'Boleta de pago' 'Elige a la persona en la celda amarilla'
$h.Range('B5').Value2 = 'Trabajador/a'; $h.Range('C5').Value2 = 'Rosa Quispe Mamani'; Set-Dato $h.Range('C5:F5'); $h.Range('C5').Font.Bold = $true; $h.Rows.Item(5).RowHeight = 26
$h.Range('C5').Validation.Delete(); [void]$h.Range('C5').Validation.Add(3, 1, 1, '=Planilla!$C$6:$C$15')
$B = { param($c) "=INDEX(Planilla!`$$c`$6:`$$c`$15,MATCH(`$C`$5,Planilla!`$C`$6:`$C`$15,0))" }
$h.Range('B6').Value2 = 'Puesto'; $h.Range('C6').Formula = (& $B 'D'); $h.Range('B7').Value2 = 'Empleador'; $h.Range('C7').Value2 = 'Textiles del Sur S.A.C. (ficticia)'; $h.Range('B8').Value2 = 'Periodo'; $h.Range('C8').NumberFormat = '@'; $h.Range('C8').Value2 = 'Noviembre de 2026'
$h.Range('C5:C8').HorizontalAlignment = -4131
Set-Seccion $h 10 'Ingresos'; $h.Range('E10').Value2 = 'Descuentos'; $h.Range('E10').Font.Name = 'Georgia'; $h.Range('E10').Font.Size = 13
$k = 11; foreach ($x in @(,@('Sueldo básico', 'E', 'Pensión (ONP o AFP)', 'O') + ,@('Asignación familiar', 'L', 'Renta de quinta (estimada)', 'P') + ,@('Horas extra', 'M', '', '') + ,@('Bonificación', 'I', '', ''))) { $h.Cells.Item($k,2).Value2 = $x[0]; $h.Cells.Item($k,3).Formula = (& $B $x[1]); if ($x[2]) { $h.Cells.Item($k,5).Value2 = $x[2]; $h.Cells.Item($k,6).Formula = (& $B $x[3]) }; $k++ }
$h.Range('B15').Value2 = 'Total de ingresos'; $h.Range('C15').Formula = '=SUM(C11:C14)'; $h.Range('E15').Value2 = 'Total de descuentos'; $h.Range('F15').Formula = '=SUM(F11:F14)'; $h.Range('B15:F15').Font.Bold = $true
[void](Set-Linea $h 5 2 8 6); [void](Set-Linea $h 11 2 15 6)
$h.Range('B17').Value2 = 'NETO A PAGAR'; $h.Range('F17').Formula = '=C15-F15'; $h.Range('B17:F17').Interior.Color = Get-Bgr $C1; $h.Range('B17:F17').Font.Size = 14; $h.Range('B17:F17').Font.Bold = $true; $h.Rows.Item(17).RowHeight = 34
$h.Range('B19').Value2 = 'Aporte de la empresa: EsSalud (no se descuenta)'; $h.Range('B19:E19').Merge(); $h.Range('F19').Formula = (& $B 'R'); $h.Range('C11:C15,F11:F19').NumberFormat = $SOL
$h.Range('B24').Value2 = 'Firma del empleador'; $h.Range('E24').Value2 = 'Firma del trabajador/a'; foreach ($c in 'B24:C24', 'E24:F24') { $b = $h.Range($c).Borders.Item(8); $b.LineStyle = 1; $b.Color = Get-Bgr $PAL.suave; $h.Range($c).HorizontalAlignment = 7 }
$h.Range('B5:B19').IndentLevel = 1; for ($i = 6; $i -le 16; $i++) { $h.Rows.Item($i).RowHeight = 23 }

Add-Dudas @(
  ,@('Calcular la asignación familiar sobre el sueldo.', 'Es el 10% de la remuneración mínima vital, gane lo que gane la persona.', 'Ley 25129. Con una RMV de S/ 1,230 son S/ 123.')
  ,@('Pagar una asignación por cada hijo.', 'Es un solo monto por trabajador, tenga uno o cinco hijos.', 'Ley 25129.')
  ,@('Sumar el valor hora al total de ingresos.', 'El valor hora solo sirve para calcular las horas extra.', 'Es el error más común al armar la fórmula del total.')
  ,@('Pagar todas las horas extra al 25%.', 'Solo las dos primeras de cada día. Desde la tercera, 35%.', 'D.S. 007-2002-TR, art. 10. Se cuenta por día, no por mes.')
  ,@('Descontar EsSalud al trabajador.', 'EsSalud lo paga la empresa, aparte.', 'Ley 26790, art. 6.')
  ,@('Dejar fuera el bono al calcular la pensión.', 'Si el bono es remuneración, también es base de ONP o AFP.', 'D.S. 003-97-TR, art. 6.')
  ,@('Descontar quinta a todos por igual.', 'Solo si la proyección anual supera 7 UIT (S/ 38,500 en 2026).', 'La retención se recalcula durante el año.')
  ,@('Entregar la boleta solo si la piden.', 'La boleta se entrega siempre, en físico o por un medio digital.', 'D.S. 001-98-TR, sobre planillas y boletas.'))
Save-Libro 'boleta-de-pago'

# ============ 2. Gratificación y CTS ============
New-Libro 'salvia' 'salvia2'
[void](Add-Portada 'Gratificación y CTS' 'Los dos beneficios que más dudas traen a la oficina' "$IMG\acuerdo-manos.jpg" 'Calcula la gratificación de julio o diciembre, su bonificación extraordinaria y el depósito de CTS. Incluye ocho personas que entraron en fechas distintas, porque ahí es donde aparecen los errores.' @(
  'En «Calculadora» escribe el sueldo y los meses completos trabajados.',
  'En «Ocho casos» compara a quien trabajó el semestre entero con quien entró a la mitad.',
  'En «Calendario» revisa qué periodo cubre cada pago y cuándo vence.',
  'Usa «Errores frecuentes» como repaso antes de pagar.') @(
  ,@('Calculadora', 'Una persona, con la norma que sustenta cada línea.')
  ,@('Ocho casos', 'Ingresos en distintas fechas, comisiones, EPS y más.')
  ,@('Calendario', 'Qué se paga, qué periodo cubre y la fecha límite.')
  ,@('Errores frecuentes', 'Las confusiones que generan reclamos.')))
$h = New-Hoja 'Calculadora' @(50, 20, 74, 3, 24, 14) 'Calculadora de gratificación y CTS' 'Régimen laboral general · cambia las celdas amarillas'
Set-Seccion $h 5 '1. Datos de la persona'
[void](Add-Filas $h 6 @(
  ,@('Sueldo básico', 1500, $SOL, 'd', '')
  ,@('Remuneración mínima vital (RMV)', 1230, $SOL, 'd', 'S/ 1,230 desde el 1 de octubre de 2026 (D.S. 015-2026-TR).')
  ,@('¿Tiene hijos menores o en estudios?', 'SÍ', '@', 'd', 'Asignación familiar: 10% de la RMV (Ley 25129).')
  ,@('Promedio de horas extra o comisiones', 0, $SOL, 'd', 'Solo si las recibió con regularidad: al menos tres meses del semestre.')
  ,@('Meses completos del semestre (0 a 6)', 6, '0', 'd', 'Enero a junio, o julio a diciembre. Solo cuentan los meses calendario completos.')
  ,@('¿Está afiliado a una EPS?', 'NO', '@', 'd', 'Cambia la bonificación extraordinaria de 9% a 6.75%.')
  ,@('CTS: meses completos del periodo (0 a 6)', 6, '0', 'd', 'Mayo a octubre, o noviembre a abril.')
  ,@('CTS: días adicionales (0 a 29)', 0, '0', 'd', 'Los días del mes que no llegó a completar.')))
Set-Lista $h.Range('C8') 'SÍ,NO'; Set-Lista $h.Range('C11') 'SÍ,NO'; Set-Rango $h.Range('C10') 0 6 'Escribe de 0 a 6 meses.'; Set-Rango $h.Range('C12') 0 6 'Escribe de 0 a 6 meses.'; Set-Rango $h.Range('C13') 0 29 'Escribe de 0 a 29 días.'
Set-Seccion $h 15 '2. Gratificación'
[void](Add-Filas $h 16 @(
  ,@('Asignación familiar', '=IF(C8="SÍ",C7*10%,0)', $SOL, 'c', '')
  ,@('Remuneración computable', '=C6+C16+C9', $SOL, 'c', 'Básico + asignación familiar + promedio regular.')
  ,@('Gratificación', '=C17/6*C10', $SOL, 'c', 'Un sexto por cada mes completo (Ley 27735).')
  ,@('Bonificación extraordinaria', '=C18*IF(C11="SÍ",6.75%,9%)', $SOL, 'c', 'El 9% que la empresa ya no paga a EsSalud lo recibe la persona (Ley 30334).')
  ,@('RECIBE EN TOTAL', '=C18+C19', $SOL, 't', 'No se le descuenta ONP ni AFP. Sí puede tener renta de quinta.')))
Set-Seccion $h 22 '3. CTS'
[void](Add-Filas $h 23 @(
  ,@('Un sexto de la gratificación', '=C18/6', $SOL, 'c', 'Se suma a la base (D.S. 001-97-TR, art. 18).')
  ,@('Remuneración computable para CTS', '=C17+C23', $SOL, 'c', '')
  ,@('CTS A DEPOSITAR', '=C24/12*C12+C24/360*C13', $SOL, 't', 'Un dozavo por mes y un treintavo de ese dozavo por día (D.S. 001-97-TR, art. 21).')))
$h.Range('F5').Value2 = 'Concepto'; $h.Range('G5').Value2 = 'Monto'; $h.Range('F6').Value2 = 'Gratificación'; $h.Range('G6').Formula = '=C18'; $h.Range('F7').Value2 = 'Bonificación extraord.'; $h.Range('G7').Formula = '=C19'; $h.Range('F8').Value2 = 'CTS'; $h.Range('G8').Formula = '=C25'; $h.Range('G6:G8').NumberFormat = $SOL; $h.Range('F5:G8').Font.Size = 10; $h.Range('F5:G8').Font.Color = Get-Bgr $PAL.suave
[void](Add-Grafico $h 'F5:G8' 51 'F10' 300 270 'Lo que recibe en el semestre' @('BFD8B8', 'F6E0A0', 'D9CBEA'))

$h = New-Hoja 'Ocho casos' @(25, 40, 13, 9, 13, 10, 8, 10, 10, 14, 14, 14, 14, 14, 60) 'Ocho casos del segundo semestre' 'Gratificación de diciembre de 2026 y CTS de noviembre de 2026'
$casos = @(
  ,@('Rosa Quispe', 'Trabajó todo el semestre', 1500, 'SÍ', 0, 6, 'NO', 6, 0, 'El caso base: una remuneración completa y medio sueldo de CTS.')
  ,@('Alonso Vera', 'Ingresó el 1 de agosto', 1800, 'NO', 0, 5, 'NO', 3, 0, 'Agosto a diciembre son 5 meses de gratificación, pero la CTS solo cuenta agosto a octubre.')
  ,@('Yanina Flores', 'Ingresó el 15 de setiembre', 1600, 'NO', 0, 3, 'NO', 1, 16, 'Setiembre no cuenta para la gratificación porque no es completo; para la CTS sí valen sus 16 días.')
  ,@('Percy Mamani', 'Vendedor con comisiones regulares', 1300, 'SÍ', 850, 6, 'NO', 6, 0, 'El promedio de comisiones entra a la base. Olvidarlo le quita más de un tercio.')
  ,@('Claudia Ibarra', 'Afiliada a una EPS', 4200, 'NO', 0, 6, 'SÍ', 6, 0, 'Con EPS la bonificación es 6.75%, no 9%.')
  ,@('Jorge Luis Paz', 'Ingresó el 2 de noviembre', 1500, 'NO', 0, 1, 'NO', 0, 0, 'Noviembre está incompleto: solo cuenta diciembre. Su CTS empieza en el depósito de mayo.')
  ,@('Maritza Condori', 'Gana la RMV, con dos hijos', 1230, 'SÍ', 0, 6, 'NO', 6, 0, 'Dos hijos, una sola asignación familiar.')
  ,@('Renzo Aguilar', 'Hizo horas extra solo dos meses', 2000, 'NO', 0, 6, 'NO', 6, 0, 'Dos meses no alcanzan para ser regulares: sus horas extra no entran a la base.'))
$filas = @(); $r = 6
foreach ($p in $casos) { $filas += ,@($p[0], $p[1], $p[2], $p[3], $p[4], $p[5], $p[6], $p[7], $p[8], "=D$r+IF(E$r=""SÍ"",Calculadora!`$C`$7*10%,0)+F$r", "=K$r/6*G$r", "=L$r*IF(H$r=""SÍ"",6.75%,9%)", "=L$r+M$r", "=(K$r+L$r/6)/12*I$r+(K$r+L$r/6)/360*J$r", $p[9]); $r++ }
[void](Add-Tabla $h 5 @('Nombre', 'Situación', 'Básico', 'Hijos', 'Promedio variable', 'Meses grati.', 'EPS', 'Meses CTS', 'Días CTS', 'Remun. computable', 'Gratificación', 'Bonif. extraord.', 'Total diciembre', 'CTS noviembre', 'Qué enseña este caso') $filas 36 34)
foreach ($c in 'D6:D13', 'F6:F13', 'K6:O13') { $h.Range($c).NumberFormat = $SOL }; Set-Dato $h.Range('D6:J13'); $h.Range('E6:E13,G6:J13').HorizontalAlignment = -4108; $h.Range('N6:O13').Font.Bold = $true; $h.Range('B6:C13').IndentLevel = 1; $h.Range('P6:P13').Font.Size = 10; $h.Range('P6:P13').IndentLevel = 1
Set-Lista $h.Range('E6:E13') 'SÍ,NO'; Set-Lista $h.Range('H6:H13') 'SÍ,NO'
$h.Range('B15:P15').Merge(); $h.Range('B15').Value2 = 'Para simplificar, el sexto que se suma a la CTS usa la gratificación de la misma fila. En un caso real se usa la gratificación que la persona recibió dentro del periodo de la CTS: para el depósito de noviembre, la de julio.'; $h.Range('B15').WrapText = $true; $h.Range('B15').Font.Size = 10; $h.Range('B15').Font.Color = Get-Bgr $PAL.suave; $h.Rows.Item(15).RowHeight = 30
[void](Add-Grafico $h 'B5:B13,N5:N13' 57 'B17' 560 270 'Lo que recibe cada persona en diciembre' @('BFD8B8','F6E0A0','D9CBEA','F6C6AC','F3BFC8','BFD8B8','F6E0A0','D9CBEA'))

$h = New-Hoja 'Calendario' @(32, 30, 30, 60) 'Calendario de pagos' 'Lo que vence en el año y el periodo que cubre'
$g = Add-Tabla $h 5 @('Pago', 'Periodo que cubre', 'Fecha límite', 'Ten en cuenta') @(
  ,@('CTS de mayo', '1 de noviembre a 30 de abril', '15 de mayo', 'Entrega la hoja de liquidación de CTS dentro de los cinco días hábiles siguientes al depósito.')
  ,@('Gratificación de julio', '1 de enero a 30 de junio', '15 de julio', 'La persona debe estar trabajando en la fecha de pago, o de vacaciones o con licencia con goce.')
  ,@('CTS de noviembre', '1 de mayo a 31 de octubre', '15 de noviembre', 'Suma un sexto de la gratificación de julio.')
  ,@('Gratificación de diciembre', '1 de julio a 31 de diciembre', '15 de diciembre', 'Quien se fue antes recibe la parte proporcional en su liquidación.')) 28 38
$h.Range("B6:E$($g-1)").IndentLevel = 1; $h.Range("B6:B$($g-1)").Font.Bold = $true

Add-Dudas @(
  ,@('Contar un mes trabajado a medias para la gratificación.', 'Solo cuentan los meses calendario completos.', 'Ley 27735. Quien entra el 2 de noviembre empieza a contar en diciembre.')
  ,@('Descontar ONP o AFP de la gratificación.', 'La gratificación no está afecta a aportes ni descuentos, salvo renta de quinta y los que autorice la persona.', 'Ley 30334, art. 1; Ley 27735, art. 8-A.')
  ,@('Olvidar la bonificación extraordinaria.', 'Se paga junto con la gratificación: 9%, o 6.75% con EPS.', 'Ley 30334, art. 3.')
  ,@('Calcular la CTS solo con el básico.', 'Suma asignación familiar, promedios regulares y un sexto de la gratificación.', 'D.S. 001-97-TR, arts. 9 y 18.')
  ,@('Decir que la CTS es un sueldo al año.', 'Son dos depósitos de cerca de medio sueldo. Por el sexto, al año supera un sueldo.', 'Por eso conviene mostrar la fórmula y no solo el monto.')
  ,@('No pagar nada a quien ingresó hace poco.', 'Con un mes completo ya se genera la parte proporcional.', 'Es el reclamo típico de enero.')
  ,@('Incluir horas extra de un solo mes.', 'Las remuneraciones variables entran si se recibieron en al menos tres meses del semestre.', 'D.S. 005-2002-TR, art. 3; D.S. 001-97-TR, art. 16.'))
Save-Libro 'gratificacion-y-cts'

# ============ 3. Liquidación ============
New-Libro 'lavanda' 'lavanda2'
[void](Add-Portada 'Liquidación de beneficios' 'Lo que corresponde pagar cuando alguien se va' "$IMG\cv-mano.jpg" 'Calcula la liquidación de una persona al terminar su contrato. Compara cinco salidas distintas: una renuncia, un fin de contrato, unas vacaciones que nunca se tomaron, un cese a los veinte días y un despido sin causa.' @(
  'En «Calculadora» cambia sueldo, meses y días. Lee la explicación de cada línea.',
  'En «Cinco salidas» mira qué cambia según el motivo del cese.',
  'Usa «Lista de salida» para no olvidar documentos ni plazos.',
  'Recuerda: se paga dentro de las 48 horas del cese.') @(
  ,@('Calculadora', 'Un caso completo con la norma de cada concepto.')
  ,@('Cinco salidas', 'Cinco personas, cinco motivos, los mismos conceptos.')
  ,@('Lista de salida', 'Documentos, plazos y responsables del cese.')
  ,@('Errores frecuentes', 'Lo que termina en reclamo ante SUNAFIL.')))
$FL = { param($c) @(
  "=IF(${c}9=""SÍ"",${c}8*10%,0)", "=${c}7+${c}23+${c}10", "=${c}24/6*${c}14", "=${c}25*9%",
  "=(${c}24+${c}11/6)/12*${c}12+(${c}24+${c}11/6)/360*${c}13", "=${c}24/12*${c}15+${c}24/360*${c}16", "=${c}24/30*${c}17", "=${c}24/30*${c}18",
  "=${c}24/30*${c}19", "=MIN(12*${c}24,1.5*${c}24*${c}20/12)", "=SUM(${c}25:${c}32)", "=-(${c}28+${c}29+${c}31)*${c}21", "=${c}33+${c}34") }
$rot = @('Asignación familiar', 'Remuneración computable', 'Gratificación trunca', 'Bonificación extraordinaria (9%)', 'CTS trunca', 'Vacaciones truncas', 'Vacaciones ganadas y no gozadas', 'Indemnización por vacaciones vencidas', 'Remuneración por días trabajados', 'Indemnización por despido arbitrario', 'TOTAL BRUTO', 'Descuento de pensión', 'NETO A PAGAR')
$por = @('10% de la RMV (Ley 25129).', 'La vigente a la fecha del cese: básico + asignación familiar + promedios regulares.', 'Un sexto por mes calendario completo (Ley 27735, art. 7). Sin descuentos de pensión.', 'Se paga con la gratificación trunca (Ley 30334, art. 3). Con EPS sería 6.75%.', 'Dozavos por mes y treintavos por día (D.S. 001-97-TR, art. 21).', 'Dozavos y treintavos del año en curso (D.Leg. 713, art. 22). Exige al menos un mes de servicios (D.S. 012-92-TR, art. 23).', 'El descanso que ya había ganado y no tomó.', 'Solo por los días que debió descansar dentro del año siguiente y no pudo (D.Leg. 713, art. 23).', 'Los días del último mes que aún no se le pagan.', 'Una remuneración y media por año, con tope de doce remuneraciones (D.S. 003-97-TR, art. 38). Solo en despidos sin causa de contratos indeterminados.', '', 'Solo vacaciones y remuneración pagan pensión. Gratificación, CTS e indemnizaciones, no.', 'Antes de renta de quinta. Dentro de las 48 horas del cese.')
$h = New-Hoja 'Calculadora' @(50, 20, 84) 'Calculadora de liquidación' 'Rosa Quispe Mamani (ejemplo) · ingresó el 1 de febrero de 2025 y renunció el 10 de setiembre de 2026'
Set-Seccion $h 5 '1. Datos'
[void](Add-Filas $h 7 @(
  ,@('Sueldo básico', 1500, $SOL, 'd', '')
  ,@('Remuneración mínima vital a la fecha del cese', 1130, $SOL, 'd', 'Rosa cesó en setiembre de 2026, antes del aumento. Desde el 1 de octubre de 2026 es S/ 1,230 (D.S. 015-2026-TR).')
  ,@('¿Tiene hijos menores o en estudios?', 'SÍ', '@', 'd', '')
  ,@('Promedio de horas extra o comisiones', 0, $SOL, 'd', 'Solo si fueron regulares.')
  ,@('Última gratificación recibida', 1613, $SOL, 'd', 'La de julio de 2026. Su sexto se suma a la base de la CTS (D.S. 001-97-TR, art. 18).')
  ,@('CTS: meses completos desde el último depósito', 4, '0', 'd', 'El depósito de mayo cubrió hasta el 30 de abril. Van de mayo a agosto.')
  ,@('CTS: días adicionales', 10, '0', 'd', 'Del 1 al 10 de setiembre.')
  ,@('Gratificación: meses completos del semestre', 2, '0', 'd', 'Julio y agosto. Setiembre no se completó.')
  ,@('Vacaciones del año en curso: meses completos', 7, '0', 'd', 'Su año vacacional empezó el 1 de febrero: van de febrero a agosto.')
  ,@('Vacaciones del año en curso: días', 10, '0', 'd', '')
  ,@('Días de vacaciones ganados y no gozados', 0, '0', 'd', 'De años ya cumplidos. Rosa tomó los suyos en marzo.')
  ,@('De esos días, cuántos están vencidos', 0, '0', 'd', 'Pasó más de un año desde que los ganó sin descansar.')
  ,@('Días del último mes por pagar', 0, '0', 'd', 'En este ejemplo ya se pagaron en la planilla de setiembre.')
  ,@('Meses de servicio, si fue despido sin causa', 0, '0.0', 'd', 'Deja 0 si renunció, terminó su contrato o hubo una causa justa.')
  ,@('Descuento de pensión', 0.13, $PCT, 'd', 'ONP: 13%. En AFP suma aporte, comisión y prima vigentes.')))
$h.Rows.Item(6).RowHeight = 6; Set-Lista $h.Range('C9') 'SÍ,NO'
Set-Seccion $h 22 '2. Cálculo'
$ff = & $FL 'C'; $filas = @(); for ($i = 0; $i -lt 13; $i++) { $filas += ,@($rot[$i], $ff[$i], $SOL, $(if ($i -in 10, 12) { 't' } else { 'c' }), $por[$i]) }
[void](Add-Filas $h 23 $filas)

$h = New-Hoja 'Cinco salidas' @(46, 23, 23, 23, 23, 23) 'Cinco salidas, cinco liquidaciones' 'Cambia los datos amarillos de cualquier columna'
$cab = @('Concepto', 'Rosa', 'Kevin', 'Teresa', 'Ana', 'Raúl'); for ($i = 0; $i -lt 6; $i++) { $h.Cells.Item(5, 2 + $i).Value2 = $cab[$i] }
$mot = @('Motivo', 'Renuncia', 'Fin de contrato de 5 meses', 'Renuncia sin haber descansado', 'Renuncia a los 20 días', 'Despido sin causa'); for ($i = 0; $i -lt 6; $i++) { $h.Cells.Item(6, 2 + $i).Value2 = $mot[$i] }
$r = $h.Range('B5:G5'); $r.Interior.Color = Get-Bgr $C1; $r.Font.Bold = $true; $r.Font.Size = 13; $h.Rows.Item(5).RowHeight = 28; $h.Range('B6:G6').Interior.Color = Get-Bgr $C2; $h.Range('B6:G6').WrapText = $true; $h.Rows.Item(6).RowHeight = 34; $h.Range('C5:G6').HorizontalAlignment = -4108
$ent = @(
  ,@('Sueldo básico', $SOL, 1500, 1300, 2200, 1400, 2000)
  ,@('RMV a la fecha del cese', $SOL, 1130, 1130, 1130, 1130, 1130)
  ,@('¿Hijos?', '@', 'SÍ', 'NO', 'SÍ', 'NO', 'NO')
  ,@('Promedio variable', $SOL, 0, 0, 0, 0, 0)
  ,@('Última gratificación recibida', $SOL, 1613, 650, 2313, 0, 2000)
  ,@('CTS: meses', '0', 4, 4, 4, 0, 1)
  ,@('CTS: días', '0', 10, 0, 15, 0, 0)
  ,@('Gratificación: meses', '0', 2, 2, 2, 0, 5)
  ,@('Vacaciones en curso: meses', '0', 7, 5, 0, 0, 4)
  ,@('Vacaciones en curso: días', '0', 10, 0, 15, 0, 0)
  ,@('Días ganados y no gozados', '0', 0, 0, 60, 0, 0)
  ,@('De esos, días vencidos', '0', 0, 0, 30, 0, 0)
  ,@('Días del mes por pagar', '0', 0, 0, 15, 20, 0)
  ,@('Meses de servicio (despido)', '0', 0, 0, 0, 0, 40)
  ,@('Descuento de pensión', $PCT, 0.13, 0.13, 0.13, 0.13, 0.13))
$r = 7; foreach ($x in $ent) { $h.Cells.Item($r,2).Value2 = $x[0]; for ($i = 0; $i -lt 5; $i++) { Set-Val $h.Cells.Item($r, 3 + $i) $x[2 + $i]; $h.Cells.Item($r, 3 + $i).NumberFormat = $x[1] }; $h.Rows.Item($r).RowHeight = 20; $r++ }
Set-Dato $h.Range('C7:G21'); Set-Lista $h.Range('C9:G9') 'SÍ,NO'; $h.Rows.Item(22).RowHeight = 12
for ($i = 0; $i -lt 13; $i++) { $h.Cells.Item(23 + $i, 2).Value2 = $rot[$i]; $h.Rows.Item(23 + $i).RowHeight = 21 }
foreach ($c in 'C', 'D', 'E', 'F', 'G') { $ff = & $FL $c; for ($i = 0; $i -lt 13; $i++) { $h.Range("$c$(23 + $i)").Formula = $ff[$i] } }
$h.Range('C23:G35').NumberFormat = $SOL; [void](Set-Linea $h 7 2 21 7); [void](Set-Linea $h 23 2 35 7); foreach ($q in 33, 35) { $r = $h.Range("B${q}:G$q"); $r.Interior.Color = Get-Bgr $C1; $r.Font.Bold = $true; $h.Rows.Item($q).RowHeight = 25 }
$h.Range('B5:B35').IndentLevel = 1; $h.Range('C7:G35').HorizontalAlignment = -4152
$lec = @('Qué enseña', 'El caso más común. Lo trunco se paga aunque renuncie.', 'Terminar un contrato no quita beneficios: cobra todo lo proporcional.', 'Dos años sin descansar: 60 días ganados y 30 de indemnización. Es la salida más cara por un descuido.', 'No completó un mes: no genera beneficios truncos. Solo sus 20 días.', '3 años y 4 meses por 1.5 remuneraciones. La indemnización no paga pensión.')
for ($i = 0; $i -lt 6; $i++) { $k = $h.Cells.Item(37, 2 + $i); $k.Value2 = $lec[$i]; $k.WrapText = $true; $k.VerticalAlignment = -4160; $k.Font.Size = 10 }; $h.Rows.Item(37).RowHeight = 82; $h.Range('B37:G37').Interior.Color = Get-Bgr $C2; $h.Range('B37').Font.Bold = $true; $h.Range('B37').IndentLevel = 1
$h.Range('C7').Select(); $xl.ActiveWindow.FreezePanes = $true
[void](Add-Grafico $h 'B5:G5,B35:G35' 51 'B39' 560 270 'Neto de cada liquidación' @('D9CBEA','BFD8B8','F3BFC8','F6E0A0','F6C6AC') 1)

$h = New-Hoja 'Lista de salida' @(6, 50, 26, 26, 16, 44) 'Lista de salida' 'Lo que se entrega, se devuelve y se registra cuando alguien se va'
$tar = @(
  ,@(1, 'Recibir la carta de renuncia o emitir la de cese', 'RR.HH.', 'El mismo día', 'Listo', 'Con fecha y firma de recepción.')
  ,@(2, 'Definir si se exonera el preaviso de 30 días', 'Jefe directo y RR.HH.', 'Dentro de tres días', 'Listo', 'Si no se responde la solicitud, se entiende aceptada.')
  ,@(3, 'Dar de baja en el T-Registro', 'Planillas', 'Primer día hábil siguiente', 'Pendiente', '')
  ,@(4, 'Pagar la liquidación', 'Planillas', '48 horas', 'Pendiente', 'Después corren intereses.')
  ,@(5, 'Entregar la constancia para retirar la CTS', 'Planillas', '48 horas', 'Pendiente', 'La persona la presenta en su banco.')
  ,@(6, 'Entregar el certificado de trabajo', 'RR.HH.', '48 horas', 'Pendiente', 'Dice fechas y puesto. No se retiene por deudas ni por equipos.')
  ,@(7, 'Recibir equipos, uniforme y credencial', 'Jefe directo', 'Último día', 'Pendiente', 'Con un acta firmada por ambos.')
  ,@(8, 'Cerrar accesos a correo y sistemas', 'TI', 'Último día', 'Pendiente', 'No antes de que la persona se despida.')
  ,@(9, 'Conversar sobre su salida', 'RR.HH.', 'Última semana', 'Pendiente', 'Voluntaria. Pregunta qué la habría hecho quedarse.')
  ,@(10, 'Contarle al equipo', 'Jefe directo', 'Último día', 'Pendiente', 'Sin dar motivos personales.'))
$g = Add-Tabla $h 5 @('N.°', 'Tarea', 'Responsable', 'Plazo', 'Estado', 'Detalle') $tar 28 30
Set-Lista $h.Range("F6:F$($g-1)") 'Pendiente,En curso,Listo'; Set-Dato $h.Range("F6:F$($g-1)"); $h.Range("B6:B$($g-1)").HorizontalAlignment = -4108; $h.Range("C6:E$($g-1),G6:G$($g-1)").IndentLevel = 1
$fc = $h.Range("F6:F$($g-1)").FormatConditions.Add(1, 3, '="Listo"'); $fc.Interior.Color = Get-Bgr $PAL.salvia
Set-Seccion $h ($g + 1) 'Avance'; $h.Cells.Item($g + 2, 3).Value2 = 'Tareas listas'; $k = $h.Cells.Item($g + 2, 4); $k.Formula = "=COUNTIF(F6:F$($g-1),""Listo"")/COUNTA(F6:F$($g-1))"; $k.NumberFormat = '0%'; $k.Font.Bold = $true; $k.HorizontalAlignment = -4131

Add-Dudas @(
  ,@('Pagar la liquidación a fin de mes.', 'Se paga dentro de las 48 horas del cese.', 'D.S. 001-97-TR, art. 3. El retraso genera intereses.')
  ,@('Retener la liquidación hasta que devuelva la laptop.', 'La entrega de equipos se gestiona aparte, con un acta.', 'Retener el pago es una infracción, aunque la deuda exista.')
  ,@('Creer que quien renuncia pierde sus beneficios.', 'Renuncie o termine su contrato, cobra todo lo trunco.', 'Lo único que cambia es la indemnización por despido.')
  ,@('Pagar truncos a quien no completó un mes.', 'Necesita al menos un mes. Antes de eso, solo se pagan los días trabajados.', 'D.S. 012-92-TR, art. 23, para vacaciones.')
  ,@('Indemnizar todas las vacaciones no gozadas.', 'Solo las que pasaron más de un año sin gozarse. Las recientes se pagan, sin indemnización.', 'D.Leg. 713, art. 23.')
  ,@('Usar la RMV actual para un cese anterior.', 'Se usa la que estaba vigente el día del cese.', 'Rosa cesó en setiembre: S/ 1,130. En octubre ya serían S/ 1,230.')
  ,@('Descontar pensión de la CTS y la gratificación.', 'Solo se descuenta de vacaciones y remuneraciones.', 'Las indemnizaciones tampoco pagan pensión.'))
Save-Libro 'liquidacion'

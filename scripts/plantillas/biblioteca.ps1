# Plantillas de la Biblioteca de documentos: perfil del puesto, legajo, pliego de reclamos y cierre de planilla.
# Mismas reglas que las demás: columna A y fila 1 vacías, colores pastel, sin azules ni fondos oscuros.

function Set-Nota($h, [int]$f, [int]$c2, [string]$t, [double]$alto = 32) {
  $r = $h.Range($h.Cells.Item($f,2), $h.Cells.Item($f,$c2)); $r.Merge(); $k = $h.Cells.Item($f,2); $k.Value2 = $t; $k.WrapText = $true; $k.Font.Size = 10; $k.Font.Color = Get-Bgr $PAL.suave; $k.IndentLevel = 1; $h.Rows.Item($f).RowHeight = $alto
}
function Set-Estados($h, [string]$rango, $pares) { foreach ($x in $pares) { $fc = $h.Range($rango).FormatConditions.Add(1, 3, "=""$($x[0])"""); $fc.Interior.Color = Get-Bgr $x[1] } }
# Ficha «etiqueta · dato» con el dato combinado hasta la última columna
function Add-Ficha($h, [int]$f, $filas, [int]$c2, [double]$alto = 26) {
  $i0 = $f
  foreach ($x in $filas) { $a = $h.Cells.Item($f,2); $a.Value2 = $x[0]; $a.Font.Bold = $true; $a.IndentLevel = 1; $r = $h.Range($h.Cells.Item($f,3), $h.Cells.Item($f,$c2)); $r.Merge(); Set-Dato $r; $k = $h.Cells.Item($f,3); if ($x[1]) { $k.Value2 = $x[1] }; $k.WrapText = $true; $k.IndentLevel = 1; $h.Rows.Item($f).RowHeight = $alto; $f++ }
  [void](Set-Linea $h $i0 2 ($f - 1) $c2); $f
}

# ============ 6. Perfil del puesto ============
New-Libro 'durazno' 'durazno2'
[void](Add-Portada 'Perfil del puesto' 'Qué hace la persona, qué necesita saber y cómo lo vas a comprobar' "$IMG\cv-mano.jpg" 'Un perfil sirve para escribir el aviso, filtrar CV, preparar la entrevista y conversar con el jefe cuando pide «alguien proactivo». Aquí tienes dos ejemplos llenos, muy distintos entre sí, y una hoja en blanco.' @(
  'Lee los dos ejemplos y mira en qué se parecen: verbo, resultado y forma de comprobarlo.',
  'Reúnete quince minutos con quien pide la vacante y llena «En blanco».',
  'Pasa la «Revisión»: si algo dice «Revisar», corrígelo antes de publicar.') @(
  ,@('Almacén', 'Ejemplo 1: supervisor o supervisora de almacén en Lima.')
  ,@('Clínica', 'Ejemplo 2: técnica o técnico de enfermería en Arequipa.')
  ,@('En blanco', 'Para tu puesto. Solo se llenan las celdas amarillas.')
  ,@('Revisión', 'Ocho preguntas para no discriminar ni pedir de más.')
  ,@('Errores frecuentes', 'Lo que hace que un perfil no sirva para nada.')))

function Add-Perfil([string]$hoja, [string]$tit, [string]$sub, $ficha, $fun, $req, $com, $con) {
  $h = New-Hoja $hoja @(28, 58, 20, 54) $tit $sub
  $f = Add-Ficha $h 5 $ficha 5 28
  $f++; Set-Seccion $h $f 'Funciones: un verbo y un resultado'; $i = $f + 2; $g = Add-Tabla $h ($f + 1) @('N.°', 'Función', 'Frecuencia', 'Resultado que se espera') $fun 28 32
  $u = $g - 1; Set-Dato $h.Range("C${i}:E$u"); $h.Range("B${i}:B$u").HorizontalAlignment = -4108; $h.Range("D${i}:D$u").HorizontalAlignment = -4108; Set-Lista $h.Range("D${i}:D$u") 'Diaria,Semanal,Mensual,Por turno,Cuando ocurre'
  $k = $h.Cells.Item($g, 2); $k.Value2 = 'Control'; $k.Font.Bold = $true; $k.IndentLevel = 1; $h.Range("C${g}:E$g").Merge()
  $h.Range("C$g").Formula = "=IF(COUNTA(C${i}:C$u)=0,""Escribe las funciones."",IF(AND(COUNTA(C${i}:C$u)>=5,COUNTA(C${i}:C$u)<=7),""Bien: tiene ""&COUNTA(C${i}:C$u)&"" funciones (lo recomendado es de 5 a 7)."",""Revisa: tiene ""&COUNTA(C${i}:C$u)&"" funciones. Lo recomendado es de 5 a 7.""))"; $h.Rows.Item($g).RowHeight = 24
  $f = $g + 2; Set-Seccion $h $f 'Requisitos: todo lo que pidas debe poder comprobarse'; $i = $f + 2; $g = Add-Tabla $h ($f + 1) @('Aspecto', 'Requisito', '¿Indispensable?', 'Cómo se comprueba') $req 28 34
  $u = $g - 1; Set-Dato $h.Range("C${i}:E$u"); $h.Range("B${i}:B$u").Font.Bold = $true; $h.Range("B${i}:B$u").IndentLevel = 1; $h.Range("D${i}:D$u").HorizontalAlignment = -4108; Set-Lista $h.Range("D${i}:D$u") 'Sí,Deseable'
  $f = $g + 1; Set-Seccion $h $f 'Competencias: una conducta que se pueda ver'; $i = $f + 2; $g = Add-Tabla $h ($f + 1) @('Competencia', 'Qué se observa', 'Nivel (1 a 4)', 'Pregunta para la entrevista') $com 28 44
  $u = $g - 1; Set-Dato $h.Range("B${i}:E$u"); $h.Range("B${i}:B$u").Font.Bold = $true; $h.Range("B${i}:B$u").IndentLevel = 1; $h.Range("D${i}:D$u").HorizontalAlignment = -4108; Set-Rango $h.Range("D${i}:D$u") 1 4 'Usa un nivel de 1 a 4.'
  $f = $g + 1; Set-Seccion $h $f 'Condiciones'; [void](Add-Ficha $h ($f + 1) $con 5 26)
  $h
}
[void](Add-Perfil 'Almacén' 'Supervisor o supervisora de almacén' 'Distribuidora Andina S.A.C. (empresa ficticia)' @(
  ,@('Área', 'Operaciones y Logística')
  ,@('Reporta a', 'Jefe de Operaciones')
  ,@('Supervisa a', '6 almaceneros y 2 operadores de montacargas')
  ,@('Para qué existe', 'Asegurar que el almacén reciba, guarde y despache a tiempo y sin pérdidas, cuidando la seguridad de su equipo.')) @(
  ,@(1, 'Programar la recepción y el despacho según los pedidos del día', 'Diaria', '100 % de pedidos despachados en el día')
  ,@(2, 'Controlar el inventario con conteos por zonas', 'Semanal', 'Exactitud de inventario de 98 % o más')
  ,@(3, 'Verificar el uso del montacargas y de los equipos de protección', 'Diaria', 'Cero accidentes con descanso médico')
  ,@(4, 'Coordinar entradas y salidas con Compras y Transporte', 'Diaria', '95 % de entregas a tiempo o más')
  ,@(5, 'Registrar mermas, daños y diferencias, con su causa', 'Mensual', 'Mermas de 0.5 % o menos del valor almacenado')
  ,@(6, 'Enseñar y evaluar al equipo de almacén', 'Mensual', 'Rotación anual de 12 % o menos')) @(
  ,@('Formación', 'Técnica o universitaria en Logística, Administración o afín', 'Deseable', 'Certificado o título')
  ,@('Experiencia', '3 años en almacenes, 1 de ellos a cargo de personas', 'Sí', 'Referencias laborales')
  ,@('Conocimientos', 'Control de inventarios, Excel intermedio y un sistema de almacén', 'Sí', 'Prueba práctica de 30 minutos')
  ,@('Certificación', 'Licencia de montacargas, o sacarla en 60 días', 'Deseable', 'Licencia o plan de capacitación')
  ,@('Horario', 'Puede rotar turnos por semanas', 'Sí', 'Se pregunta por el horario, no por la familia')) @(
  ,@('Dirigir un turno', 'Reparte tareas, da instrucciones claras y corrige en el momento', 3, 'Cuéntame de un día en que tu equipo no llegó a la meta. ¿Qué hiciste?')
  ,@('Orden y precisión', 'Registra cada movimiento y cuadra las diferencias el mismo día', 4, '¿Cómo detectaste tu última diferencia de inventario?')
  ,@('Seguridad', 'Detiene una tarea si no hay condiciones', 4, '¿Cuándo paraste un trabajo aunque hubiera presión?')) @(
  ,@('Lugar', 'Almacén central, Ate (Lima)')
  ,@('Horario', 'Lunes a sábado, turnos rotativos de 8 horas')
  ,@('Banda salarial', 'S/ 3,200 a S/ 3,900 al mes, según experiencia')
  ,@('Contrato', 'Plazo indeterminado, con periodo de prueba de 3 meses')))
[void](Add-Perfil 'Clínica' 'Técnica o técnico de enfermería' 'Clínica del Misti S.A.C. (empresa ficticia) · piso de hospitalización' @(
  ,@('Área', 'Enfermería')
  ,@('Reporta a', 'Supervisora de piso')
  ,@('Supervisa a', 'Nadie. Acompaña a una persona nueva durante su primer mes')
  ,@('Para qué existe', 'Cuidar a cada paciente en su día a día y avisar a tiempo cuando algo cambia.')) @(
  ,@(1, 'Controlar signos vitales y registrarlos al momento', 'Por turno', 'Registros completos, sin horas en blanco')
  ,@(2, 'Avisar a la enfermera cualquier signo de alarma', 'Cuando ocurre', 'Aviso en menos de 5 minutos')
  ,@(3, 'Ayudar en la higiene, la alimentación y la movilización', 'Por turno', 'Cero caídas durante la ayuda')
  ,@(4, 'Preparar el material y verificar los descartadores', 'Por turno', 'Descartadores por debajo de tres cuartos')
  ,@(5, 'Entregar el turno por escrito y cama por cama', 'Por turno', 'Ningún pendiente sin responsable')) @(
  ,@('Formación', 'Título de técnica o técnico en enfermería', 'Sí', 'Registro de títulos y consulta al instituto')
  ,@('Experiencia', '1 año en hospitalización', 'Sí', 'Dos referencias, con preguntas iguales para todas')
  ,@('Horario', 'Turnos de 12 horas, con noches rotativas', 'Sí', 'Se dice en el aviso y se confirma en la entrevista')
  ,@('Idioma', 'Quechua o aimara', 'Deseable', 'Conversación corta')
  ,@('Salud', 'Examen médico de ingreso concluido', 'Sí', 'Salud Ocupacional informa «puede» o «todavía no»')) @(
  ,@('Avisar a tiempo', 'Reconoce lo que no sabe y pregunta antes de actuar', 4, 'Cuéntame de un paciente que empeoró. ¿Qué viste y a quién avisaste?')
  ,@('Trato', 'Explica lo que va a hacer antes de tocar al paciente', 3, '¿Cómo le hablas a alguien que está asustado?')
  ,@('Cuidado propio', 'Sigue los pasos con agujas y avisa si se pincha', 4, '¿Qué harías si te pinchas a las tres de la mañana?')) @(
  ,@('Lugar', 'Arequipa, piso 4')
  ,@('Horario', 'Turnos rotativos, con un máximo de noches al mes igual para todas')
  ,@('Banda salarial', 'Escribe la banda aprobada por tu empresa')
  ,@('Contrato', 'A plazo indeterminado, con periodo de prueba de 3 meses')))
$bf = @(); 1..7 | % { $bf += ,@([int]$_, $null, $null, $null) }; $bc = @(); 1..4 | % { $bc += ,@($null, $null, $null, $null) }
[void](Add-Perfil 'En blanco' 'Perfil del puesto' 'Llena solo las celdas amarillas' @(,@('Área', '') + ,@('Reporta a', '') + ,@('Supervisa a', '') + ,@('Para qué existe', '')) $bf @(,@('Formación', $null, $null, $null) + ,@('Experiencia', $null, $null, $null) + ,@('Conocimientos', $null, $null, $null) + ,@('Certificación', $null, $null, $null) + ,@('Horario', $null, $null, $null)) $bc @(,@('Lugar', '') + ,@('Horario', '') + ,@('Banda salarial', '') + ,@('Contrato', '')))
$h = New-Hoja 'Revisión' @(62, 16, 16, 60) 'Revisión antes de publicar' 'Responde Sí o No y mira la tercera columna'
$rv = @(,@('¿Pide sexo, edad, estado civil, foto o «buena presencia»?', 'No', 'No', 'Quita ese requisito.') + ,@('¿Cada requisito se relaciona con una función?', 'Sí', 'Sí', 'Elimina el que no se relacione con ninguna.') + ,@('¿Cada requisito se puede comprobar?', 'Sí', 'Sí', 'Cámbialo por un documento, una prueba o una conducta.') + ,@('¿Pide más años de experiencia de los que tenía quien hoy hace bien el trabajo?', 'Sí', 'No', 'Pregunta cuántos tenía. Suele ser menos.') + ,@('¿Dice el horario real, incluidas las noches?', 'Sí', 'Sí', 'Dilo. Quien no puede, se retira antes y no después.') + ,@('¿Pregunta por hijos, embarazo o planes familiares?', 'No', 'No', 'Pregunta si puede cumplir el horario. Nada más.') + ,@('¿Dice la banda salarial, al menos dentro de la empresa?', 'Sí', 'Sí', 'Pídela antes de publicar, no en la oferta.') + ,@('¿Una persona con discapacidad podría hacer las funciones con un ajuste?', 'Sí', 'Sí', 'Si dudas, conversa sobre qué ajuste haría falta.'))
$dt = @(); $r = 6; foreach ($x in $rv) { $dt += ,@($x[0], $x[1], "=IF(C$r=""$($x[2])"",""Bien"",""Revisar"")", $x[3]); $r++ }
$g = Add-Tabla $h 5 @('Pregunta', 'Respuesta', 'Estado', 'Si dice «Revisar»') $dt 28 34; $u = $g - 1
Set-Dato $h.Range("C6:C$u"); Set-Lista $h.Range("C6:C$u") 'Sí,No'; $h.Range("D6:D$u").HorizontalAlignment = -4108; $h.Range("B6:B$u,E6:E$u").IndentLevel = 1; Set-Estados $h "D6:D$u" @(,@('Bien', 'DDEBD8') + ,@('Revisar', 'F5C3C8'))
Set-Nota $h ($g + 1) 5 'Ley 26772: las ofertas de empleo no pueden incluir requisitos que discriminen. Un requisito diferente solo se justifica si el trabajo de verdad lo exige.'
Add-Dudas @(
  ,@('«Persona proactiva, dinámica y con ganas de aprender».', 'Describe una conducta: «avisa el mismo día cuando no llega a la meta».', 'Lo que no se puede ver no se puede evaluar.')
  ,@('Copiar el perfil de otra empresa.', 'Pregunta qué hace hoy la persona que mejor hace ese trabajo.', 'El puesto se llama igual y casi nunca es el mismo.')
  ,@('Poner quince funciones.', 'Entre cinco y siete. Lo demás son tareas.', 'Con quince, nadie sabe cuál importa.')
  ,@('Pedir «indispensable» todo.', 'Separa lo que se trae sabido de lo que se aprende el primer mes.', 'Cada requisito de más deja fuera a gente buena.')
  ,@('Pedir título universitario por costumbre.', 'Pídelo cuando la ley o la función lo exijan.', 'Reduce la búsqueda sin mejorar a quién encuentras.')
  ,@('Escribir el perfil sin el jefe.', 'Quince minutos con él y un ejemplo de un buen día y uno malo.', 'Si no lo conversan antes, lo conversarán con los finalistas.'))
Save-Libro 'perfil-del-puesto'

# ============ 7. Legajo del trabajador ============
New-Libro 'lavanda' 'lavanda2'
[void](Add-Portada 'Legajo del trabajador' 'Qué documentos debe tener cada persona y cuáles faltan' "$IMG\mesa-papeles.jpg" 'La lista de una trabajadora con sus veinte documentos, desde el ingreso hasta la salida, y un tablero con diez personas para ver de un vistazo a quién le falta algo.' @(
  'En «Legajo» cambia el estado de cada documento con la lista desplegable.',
  'Escribe la fecha de vencimiento: la alerta aparece sola 30 días antes.',
  'En «Tablero» mira qué se repite. Si a siete les falta lo mismo, el problema es el proceso.') @(
  ,@('Legajo', 'Veinte documentos por etapa, con alertas de vencimiento.')
  ,@('Tablero', 'Diez trabajadores y los seis documentos que más faltan.')
  ,@('Qué no guardar', 'Datos que no deberían estar en un legajo.')
  ,@('Errores frecuentes', 'Lo que más observa una inspección.')))
$h = New-Hoja 'Legajo' @(6, 46, 14, 13, 14, 15, 18, 19, 48) 'Legajo del trabajador' 'Hilandería Andina S.A. (empresa ficticia) · Rosa Mamani Quispe'
$h.Range('B5:C5').Merge(); $h.Range('B5').Value2 = 'Fecha de hoy'; $h.Range('B5').IndentLevel = 1; Set-Val $h.Range('D5') ([datetime]'2026-11-20').ToOADate(); $h.Range('D5').NumberFormat = $FECHA; Set-Dato $h.Range('D5'); $h.Range('D5').HorizontalAlignment = -4108; $h.Range('E5').Value2 = 'Escribe =HOY() para que se actualice sola.'; $h.Range('E5').Font.Size = 10; $h.Range('E5').Font.Color = Get-Bgr $PAL.suave; $h.Rows.Item(5).RowHeight = 24
$D = @(
  ,@('Copia del documento de identidad', 'Sí', 'Ingreso', '2028-05-14', 'Entregado', 'RR.HH.', '')
  ,@('Contrato firmado, con copia entregada', 'Sí', 'Ingreso', '', 'Entregado', 'RR.HH.', 'Si es a plazo fijo, anota la causa y la fecha de término.')
  ,@('Hoja de vida y certificados de estudios', 'Sí', 'Ingreso', '', 'Entregado', 'RR.HH.', '')
  ,@('Antecedentes, solo si el puesto lo exige', 'No', 'Ingreso', '', 'No aplica', 'RR.HH.', 'Pídelos solo cuando se relacionen con la función.')
  ,@('Aptitud del examen médico de ingreso', 'Sí', 'Ingreso', '2026-12-10', 'Entregado', 'Salud Ocupacional', 'Se guarda la aptitud. El resultado médico, no.')
  ,@('Registro de inducción en seguridad', 'Sí', 'Ingreso', '', 'Entregado', 'Seguridad', 'Con la fecha en que de verdad ocurrió.')
  ,@('Entrega de equipos de protección', 'Sí', 'Ingreso', '', 'Entregado', 'Seguridad', 'Una firma por cada entrega.')
  ,@('Constancia de alta en el T-Registro', 'Sí', 'Ingreso', '', 'Entregado', 'Planillas', '')
  ,@('Elección del sistema de pensiones', 'Sí', 'Ingreso', '', 'Entregado', 'Planillas', '')
  ,@('Derechohabientes y documentos de los hijos', 'No', 'Ingreso', '', 'Pendiente', 'Planillas', 'Sirve para la asignación familiar y el seguro.')
  ,@('Cargo del reglamento interno', 'Sí', 'Ingreso', '', 'Entregado', 'RR.HH.', '')
  ,@('Evaluación del periodo de prueba', 'Sí', 'Durante', '2026-06-02', 'Pendiente', 'Jefe directo', 'Se conversa antes de que termine, no después.')
  ,@('Evaluaciones de desempeño', 'No', 'Durante', '', 'No aplica', 'Jefe directo', '')
  ,@('Constancias de capacitación', 'No', 'Durante', '', 'Entregado', 'Capacitación', '')
  ,@('Vacaciones: solicitudes y convenios', 'Sí', 'Durante', '', 'Entregado', 'Planillas', 'Todo acuerdo de vacaciones, por escrito.')
  ,@('Descansos médicos y licencias', 'No', 'Durante', '', 'Entregado', 'Planillas', 'Fechas sí. Diagnóstico, no.')
  ,@('Felicitaciones y sanciones', 'No', 'Durante', '', 'Entregado', 'RR.HH.', 'Con cargo de recepción. Las felicitaciones también cuentan.')
  ,@('Carta de renuncia o de cese', 'Sí', 'Salida', '', 'No aplica', 'RR.HH.', '')
  ,@('Liquidación de beneficios firmada', 'Sí', 'Salida', '', 'No aplica', 'Planillas', '')
  ,@('Certificado de trabajo y baja en T-Registro', 'Sí', 'Salida', '', 'No aplica', 'RR.HH.', ''))
$dt = @(); $r = 8; $n = 1; foreach ($x in $D) { $v = if ($x[3]) { ([datetime]$x[3]).ToOADate() } else { $null }; $dt += ,@($n, $x[0], $x[1], $x[2], $v, $x[4], "=IF(G$r=""No aplica"",""-"",IF(AND(F$r<>"""",F$r<`$D`$5),""Vencido"",IF(AND(F$r<>"""",F$r-`$D`$5<=30),""Vence pronto"",IF(G$r=""Entregado"",""Al día"",""Falta""))))", $x[5], $x[6]); $r++; $n++ }
$g = Add-Tabla $h 7 @('N.°', 'Documento', '¿Obligatorio?', 'Etapa', 'Vence el', 'Estado', 'Alerta', 'Responsable', 'Observación') $dt 28 27; $u = $g - 1
$h.Range("F8:F$u").NumberFormat = $FECHA; Set-Dato $h.Range("D8:G$u"); Set-Dato $h.Range("I8:J$u"); Set-Lista $h.Range("D8:D$u") 'Sí,No'; Set-Lista $h.Range("G8:G$u") 'Entregado,Pendiente,No aplica'; $h.Range("B8:B$u").HorizontalAlignment = -4108; $h.Range("E8:F$u").HorizontalAlignment = -4108; $h.Range("H8:H$u").HorizontalAlignment = -4108; $h.Range("H8:H$u").Font.Bold = $true; $h.Range("J8:J$u").IndentLevel = 1
Set-Estados $h "H8:H$u" @(,@('Al día', 'DDEBD8') + ,@('Vence pronto', 'FFE3B8') + ,@('Vencido', 'F5C3C8') + ,@('Falta', 'FCE3D4') + ,@('-', 'F1EDEA'))
$f = $g + 1; foreach ($x in @(,@('Avance de los obligatorios', "=IFERROR(COUNTIFS(D8:D$u,""Sí"",G8:G$u,""Entregado"")/COUNTIFS(D8:D$u,""Sí"",G8:G$u,""<>No aplica""),0)", '0%') + ,@('Vencidos', "=COUNTIF(H8:H$u,""Vencido"")", '0') + ,@('Vencen en 30 días', "=COUNTIF(H8:H$u,""Vence pronto"")", '0') + ,@('Faltan', "=COUNTIF(H8:H$u,""Falta"")", '0'))) { $h.Range("B${f}:C$f").Merge(); $h.Range("B$f").Value2 = $x[0]; $h.Range("B$f").IndentLevel = 1; $h.Range("D$f").Formula = $x[1]; $h.Range("D$f").NumberFormat = $x[2]; $h.Range("D$f").HorizontalAlignment = -4108; $h.Range("B${f}:D$f").Font.Bold = $true; $h.Range("B${f}:D$f").Interior.Color = Get-Bgr $C1; $h.Rows.Item($f).RowHeight = 24; $f++ }

$h = New-Hoja 'Tablero' @(28, 20, 14, 14, 14, 14, 14, 14, 14) 'Tablero de legajos' 'Diez personas (ficticias) · escribe Sí o Falta'
$T = @(,@('Rosa Mamani', 'Hilandería', 'Sí', 'Sí', 'Sí', 'Sí', 'Falta', 'Sí') + ,@('Julio Apaza', 'Hilandería', 'Sí', 'Sí', 'Sí', 'Falta', 'Falta', 'Sí') + ,@('Carmen Soto', 'Tintorería', 'Sí', 'Sí', 'Falta', 'Sí', 'Falta', 'Sí') + ,@('Wilson Ramos', 'Tintorería', 'Falta', 'Sí', 'Sí', 'Sí', 'Falta', 'Falta') + ,@('Yolanda Quispe', 'Almacén', 'Sí', 'Sí', 'Sí', 'Sí', 'Sí', 'Sí') + ,@('Andrés Vilca', 'Almacén', 'Sí', 'Falta', 'Sí', 'Falta', 'Falta', 'Sí') + ,@('Milagros Pinto', 'Ventas', 'Sí', 'Sí', 'Sí', 'Sí', 'Sí', 'Falta') + ,@('José Huanca', 'Ventas', 'Sí', 'Sí', 'Sí', 'Falta', 'Falta', 'Sí') + ,@('Daniela Ríos', 'Oficina', 'Sí', 'Sí', 'Sí', 'Sí', 'Falta', 'Sí') + ,@('Pedro Calla', 'Seguridad', 'Falta', 'Sí', 'Falta', 'Sí', 'Falta', 'Sí'))
$dt = @(); $r = 6; foreach ($x in $T) { $dt += ,@($x[0], $x[1], $x[2], $x[3], $x[4], $x[5], $x[6], $x[7], "=COUNTIF(D${r}:I$r,""Sí"")/6"); $r++ }
$g = Add-Tabla $h 5 @('Trabajador', 'Área', 'Contrato', 'T-Registro', 'Aptitud médica', 'Inducción', 'Periodo de prueba', 'Pensiones', 'Avance') $dt 34 24; $u = $g - 1
Set-Dato $h.Range("B6:I$u"); Set-Lista $h.Range("D6:I$u") 'Sí,Falta'; $h.Range("J6:J$u").NumberFormat = '0%'; $h.Range("J6:J$u").HorizontalAlignment = -4108; $h.Range("B6:B$u").IndentLevel = 1; Set-Estados $h "D6:I$u" @(,@('Falta', 'F5C3C8') + ,@('Sí', 'DDEBD8'))
$h.Range("B$g").Value2 = 'A CUÁNTOS LES FALTA'; foreach ($c in 'D', 'E', 'F', 'G', 'H', 'I') { $h.Range("$c$g").Formula = "=COUNTIF(${c}6:$c$u,""Falta"")" }; $h.Range("J$g").Formula = "=AVERAGE(J6:J$u)"; $h.Range("J$g").NumberFormat = '0%'; $z = $h.Range("B${g}:J$g"); $z.Interior.Color = Get-Bgr $C1; $z.Font.Bold = $true; $h.Range("D${g}:J$g").HorizontalAlignment = -4108; $h.Range("B$g").IndentLevel = 1; $h.Rows.Item($g).RowHeight = 26
Set-Nota $h ($g + 1) 10 'Mira la columna «Periodo de prueba»: a ocho de diez les falta. No son ocho olvidos: nadie avisa a los jefes cuando se acerca la fecha.' 26
[void](Add-Grafico $h "D5:I5,D${g}:I$g" 51 "B$($g + 3)" 640 240 'Qué documento falta más' @('D9CBEA', 'D9CBEA', 'F6C6AC', 'D9CBEA', 'EFA9B1', 'D9CBEA') 1)

$h = New-Hoja 'Qué no guardar' @(40, 56, 56) 'Qué no guardar' 'Un legajo más grueso no es un legajo mejor'
$g = Add-Tabla $h 5 @('Lo que aparece', 'Por qué no va', 'Qué guardar en su lugar') @(
  ,@('Resultados del examen médico', 'Son datos de salud. Los custodia Salud Ocupacional.', 'La constancia de aptitud: apto, apto con restricciones o no apto.')
  ,@('El diagnóstico de un descanso médico', 'Quien paga la planilla no necesita saber de qué se enfermó.', 'Las fechas y el número del certificado.')
  ,@('Prueba de embarazo', 'No se puede exigir para contratar ni para conservar el trabajo.', 'Nada. Si ella informa su embarazo, se guarda su carta.')
  ,@('Capturas de sus redes sociales', 'No tienen relación con su trabajo.', 'Nada.')
  ,@('Notas como «conflictiva» o «reclama mucho»', 'Son opiniones, y reclamar un derecho no es una falta.', 'Hechos con fecha, y su respuesta.')
  ,@('Afiliación sindical anotada a mano', 'Es un dato sensible y no debe influir en ninguna decisión.', 'Solo la autorización de descuento de la cuota, en Planillas.')) 28 40
$h.Range("B6:D$($g-1)").IndentLevel = 1; $h.Range("B6:B$($g-1)").Font.Bold = $true
Set-Nota $h ($g + 1) 4 'Ley 29733, de Protección de Datos Personales: se guarda lo necesario, para una finalidad clara y con acceso restringido.'
Add-Dudas @(
  ,@('Hacer firmar todo el primer día, con fechas adelantadas.', 'Cada documento se firma cuando ocurre.', 'Un registro que miente no protege a nadie.')
  ,@('No dar copia del contrato.', 'Se entrega una copia y se guarda el cargo.', 'La persona tiene derecho a saber qué firmó.')
  ,@('Un solo archivador al que entra todo el mundo.', 'Acceso por función y registro de quién lo abre.', 'Ley 29733: medidas de seguridad.')
  ,@('Revisar el legajo solo cuando avisan de una inspección.', 'Diez legajos al azar cada mes.', 'En una mañana encuentras el error que se repite.')
  ,@('Botar el legajo cuando la persona se va.', 'Define un plazo de conservación con tu asesor legal.', 'Años después puede pedir su constancia, o reclamar.')
  ,@('Pedir antecedentes a todos.', 'Solo si el puesto lo exige.', 'Pedir de más también es un problema.'))
Save-Libro 'legajo-del-trabajador'

# ============ 8. Pliego de reclamos ============
New-Libro 'salvia' 'salvia2'
[void](Add-Portada 'Pliego de reclamos' 'Cuánto cuesta cada pedido y qué puedes proponer' "$IMG\acuerdo-manos.jpg" 'Antes de sentarte a negociar necesitas tres cosas: el costo de cada pedido, una contrapropuesta que puedas sostener y saber qué se responde en cada reunión. Aquí está un caso completo de una cooperativa de 300 trabajadores.' @(
  'En «Costeo» escribe cuántos trabajadores comprende el pliego y los montos de cada pedido.',
  'Llena tu propuesta: la diferencia se calcula sola.',
  'En «Escenarios» mira cuánto cuesta ceder un poco más en cada uno.') @(
  ,@('Costeo', 'Diez pedidos: costo anual, propuesta y diferencia.')
  ,@('Escenarios', 'Tres caminos posibles, comparados.')
  ,@('Bitácora', 'Qué se dijo en cada reunión y qué quedó pendiente.')
  ,@('Errores frecuentes', 'Lo que rompe una negociación que iba bien.')))
$h = New-Hoja 'Costeo' @(6, 44, 15, 15, 12, 17, 15, 17, 17, 50) 'Costeo del pliego' 'Cooperativa Agroindustrial Valle Verde (empresa ficticia)'
$h.Range('B5:C5').Merge(); $h.Range('B5').Value2 = 'Trabajadores comprendidos'; $h.Range('B6:C6').Merge(); $h.Range('B6').Value2 = 'Planilla anual (S/)'; Set-Val $h.Range('D5') 300; Set-Val $h.Range('D6') 9000000; $h.Range('D5:D6').NumberFormat = '#,##0'; Set-Dato $h.Range('D5:D6'); $h.Range('D5:D6').HorizontalAlignment = -4108; $h.Range('B5').IndentLevel = 1; $h.Range('B6').IndentLevel = 1; $h.Rows.Item(5).RowHeight = 24; $h.Rows.Item(6).RowHeight = 24
$P = @(
  ,@('Aumento general', 'Económico', 150, 12, 90, 'En dos tramos: S/ 50 en enero y S/ 40 en julio.')
  ,@('Bono por escolaridad', 'Económico', 500, 1, 350, 'Se paga en marzo, cuando de verdad se necesita.')
  ,@('Movilidad diaria (S/ 6 por 26 días)', 'Económico', 156, 12, 60, 'Bus propio en las dos rutas más lejanas y S/ 60 al resto.')
  ,@('Canasta navideña', 'Económico', 200, 1, 200, 'Se acepta. Es el pedido más barato y el más recordado.')
  ,@('Comedor subvencionado', 'Económico', 90, 12, 45, 'La empresa paga la mitad del menú.')
  ,@('Bono por turno de noche', 'Económico', 40, 12, 25, 'Además de la sobretasa que ya manda la ley.')
  ,@('Bonificación por cierre de pliego', 'Económico', 1000, 1, 600, 'Un solo pago, a la firma.')
  ,@('Licencia sindical para tres dirigentes', 'No económico', 0, 0, 0, 'Bolsa de horas al mes, con aviso de dos días.')
  ,@('Ropa de trabajo dos veces al año', 'No económico', 0, 0, 0, 'Se acepta. Ya estaba en el presupuesto de Seguridad.')
  ,@('Capacitación con certificado', 'No económico', 0, 0, 0, 'Se acepta, con un plan hecho entre ambas partes.'))
$dt = @(); $r = 9; $n = 1; foreach ($x in $P) { $dt += ,@($n, $x[0], $x[1], $x[2], $x[3], "=E$r*F$r*`$D`$5", $x[4], "=H$r*F$r*`$D`$5", "=G$r-I$r", $x[5]); $r++; $n++ }
$g = Add-Tabla $h 8 @('N.°', 'Pedido', 'Tipo', 'Piden por persona (S/)', 'Veces al año', 'Costo anual (S/)', 'Ofrecemos (S/)', 'Costo de la propuesta', 'Diferencia', 'Contrapropuesta o argumento') $dt 40 32; $u = $g - 1
$h.Range("E9:E$u").NumberFormat = '#,##0'; $h.Range("G9:J$($g + 2)").NumberFormat = '#,##0'; Set-Dato $h.Range("C9:F$u"); Set-Dato $h.Range("H9:H$u"); Set-Dato $h.Range("K9:K$u"); Set-Lista $h.Range("D9:D$u") 'Económico,No económico'; $h.Range("B9:B$u").HorizontalAlignment = -4108; $h.Range("E9:J$u").HorizontalAlignment = -4108; $h.Range("K9:K$u").IndentLevel = 1
$h.Range("B${g}:F$g").Merge(); $h.Range("B$g").Value2 = 'COSTO ANUAL TOTAL'; foreach ($c in 'G', 'I', 'J') { $h.Range("$c$g").Formula = "=SUM(${c}9:$c$u)" }; $z = $h.Range("B${g}:K$g"); $z.Interior.Color = Get-Bgr $C1; $z.Font.Bold = $true; $h.Rows.Item($g).RowHeight = 28
$a = $g + 1; $h.Range("B${a}:F$a").Merge(); $h.Range("B$a").Value2 = 'Por trabajador, al año'; $h.Range("G$a").Formula = "=IFERROR(G$g/`$D`$5,0)"; $h.Range("I$a").Formula = "=IFERROR(I$g/`$D`$5,0)"; $h.Range("J$a").Formula = "=G$a-I$a"
$b = $g + 2; $h.Range("B${b}:F$b").Merge(); $h.Range("B$b").Value2 = 'Como parte de la planilla anual'; $h.Range("G$b").Formula = "=IFERROR(G$g/`$D`$6,0)"; $h.Range("I$b").Formula = "=IFERROR(I$g/`$D`$6,0)"; $h.Range("J$b").Formula = "=G$b-I$b"; $h.Range("G${b}:J$b").NumberFormat = '0.0%'; $h.Range("G${g}:J$b").HorizontalAlignment = -4108; foreach ($q in $g, $a, $b) { $h.Range("B$q").IndentLevel = 1 }; $h.Rows.Item($a).RowHeight = 24; $h.Rows.Item($b).RowHeight = 24
Set-Nota $h ($b + 1) 11 'El costo no incluye el efecto en CTS, gratificaciones y aportes. Un aumento al básico sí los mueve: súmalo antes de decir una cifra en la mesa.' 26
[void](Add-Grafico $h 'C8:C15,G8:G15' 57 "B$($b + 3)" 700 280 'Cuánto cuesta cada pedido al año (S/)' @('BFD8B8', 'F6E0A0', 'F6C6AC', 'D9CBEA', 'F3BFC8', 'CFE0C6', 'F9CF96'))

$h = New-Hoja 'Escenarios' @(38, 20, 20, 20, 52) 'Tres escenarios' 'Qué porcentaje de lo pedido se acepta en cada camino'
$E = @(,@('Aumento general', 1, 0.3, 0.6, 0.8, 'Es el que se queda para siempre. Cédelo al final.') + ,@('Bonos de un solo pago', 0, 0.5, 0.7, 0.9, 'Pesan una vez. Buen lugar para acercarse.') + ,@('Movilidad y comedor', 0, 0.3, 0.45, 0.7, 'Mejor un servicio que un monto, si lo usan.') + ,@('Canasta', 0, 1, 1, 1, 'Decir que sí temprano a algo cambia el tono.'))
$dt = @(); foreach ($x in $E) { $dt += ,@($x[0], $x[2], $x[3], $x[4], $x[5]) }; $dt[0][0] = 'Aumento general'
$g = Add-Tabla $h 5 @('Grupo de pedidos', 'Prudente', 'Intermedio', 'Máximo', 'Para pensar') $dt 28 32
$h.Range('C6:E9').NumberFormat = '0%'; Set-Dato $h.Range('C6:E9'); $h.Range('C6:E9').HorizontalAlignment = -4108; $h.Range('B6:B9').IndentLevel = 1; $h.Range('F6:F9').IndentLevel = 1
$h.Range('B10').Value2 = 'COSTO ANUAL (S/)'; foreach ($c in 'C', 'D', 'E') { $h.Range("${c}10").Formula = "=${c}6*Costeo!G9+${c}7*(Costeo!G10+Costeo!G14+Costeo!G15)+${c}8*(Costeo!G11+Costeo!G13)+${c}9*Costeo!G12"; $h.Range("${c}11").Formula = "=IFERROR(${c}10/Costeo!`$D`$6,0)" }; $h.Range('B11').Value2 = 'Como parte de la planilla'; $h.Range('C10:E10').NumberFormat = '#,##0'; $h.Range('C11:E11').NumberFormat = '0.0%'; $h.Range('B10:F10').Interior.Color = Get-Bgr $C1; $h.Range('B10:F11').Font.Bold = $true; $h.Range('C10:E11').HorizontalAlignment = -4108; $h.Range('B10:B11').IndentLevel = 1; $h.Rows.Item(10).RowHeight = 28; $h.Rows.Item(11).RowHeight = 24
Set-Nota $h 13 6 'El máximo no es la meta: es el punto donde te levantas a llamar a Gerencia. Escríbelo antes de la primera reunión, porque a las nueve de la noche todo parece razonable.'
[void](Add-Grafico $h 'B5:E5,B10:E10' 51 'B15' 560 250 'Costo anual de cada escenario (S/)' @('BFD8B8', 'F6E0A0', 'F6C6AC') 1)

$h = New-Hoja 'Bitácora' @(13, 18, 52, 52, 24, 16) 'Bitácora de reuniones' 'Se escribe el mismo día y la leen ambas partes'
$bt = @(,@('2026-10-05', 'Trato directo 1', 'El sindicato explica el pliego. La movilidad es lo que más duele: hay quien toma tres combis.', 'La empresa pide el detalle de rutas.', 'RR.HH.', 'Cerrado') + ,@('2026-10-12', 'Trato directo 2', 'La empresa muestra el costeo, con las cifras a la vista.', 'Se acepta la canasta y la ropa de trabajo.', 'Ambas partes', 'Cerrado') + ,@('2026-10-20', 'Trato directo 3', 'Gerencia ofrece S/ 70 de aumento. El sindicato se levanta de la mesa.', 'Volver con los S/ 90 en dos tramos y el bus de prueba.', 'Gerencia', 'Cerrado') + ,@('2026-10-29', 'Trato directo 4', 'El dirigente reconoce que el bus les importa más que el monto.', 'Prueba del bus durante un mes, en dos rutas.', 'Operaciones', 'En curso') + ,@('2026-11-09', 'Trato directo 5', 'Se conversa el bono de cierre.', 'Redactar el acta con todo lo acordado.', 'Asesoría legal', 'Pendiente'))
$dt = @(); foreach ($x in $bt) { $dt += ,@(([datetime]$x[0]).ToOADate(), $x[1], $x[2], $x[3], $x[4], $x[5]) }; 1..5 | % { $dt += ,@($null, $null, $null, $null, $null, $null) }
$g = Add-Tabla $h 5 @('Fecha', 'Etapa', 'Qué se dijo', 'Qué quedó acordado o pendiente', 'Responsable', 'Estado') $dt 28 42; $u = $g - 1
$h.Range("B6:B$u").NumberFormat = $FECHA; Set-Dato $h.Range("B6:G$u"); Set-Lista $h.Range("C6:C$u") 'Trato directo 1,Trato directo 2,Trato directo 3,Trato directo 4,Trato directo 5,Conciliación,Arbitraje'; Set-Lista $h.Range("G6:G$u") 'Pendiente,En curso,Cerrado'; $h.Range("B6:B$u").HorizontalAlignment = -4108; $h.Range("D6:E$u").IndentLevel = 1; Set-Estados $h "G6:G$u" @(,@('Cerrado', 'DDEBD8') + ,@('En curso', 'FFE3B8') + ,@('Pendiente', 'F5C3C8'))
Set-Nota $h ($g + 1) 7 'Marco general: Ley de Relaciones Colectivas de Trabajo, TUO aprobado por D.S. 010-2003-TR. Confirma plazos y etapas con tu asesoría legal.' 24
Add-Dudas @(
  ,@('Responder «no hay presupuesto» sin mostrar cifras.', 'Lleva el costeo a la mesa y explícalo.', 'La negociación es de buena fe: se intercambia información.')
  ,@('Sumar los pedidos y asustarse con el total.', 'Pregunta cuál les importa más. Casi nunca es el más caro.', 'Con esa respuesta cambia todo el orden.')
  ,@('Olvidar CTS, gratificaciones y aportes.', 'Calcula el costo completo de lo que sube el básico.', 'Un sol de aumento cuesta más de un sol.')
  ,@('Prometer algo en el pasillo.', 'Todo acuerdo va a la bitácora y al acta.', 'Lo que no se escribe se recuerda distinto.')
  ,@('Tratar distinto a los dirigentes después de firmar.', 'Mismas reglas que para todos.', 'La libertad sindical está protegida. Las represalias, prohibidas.')
  ,@('Firmar y olvidarse.', 'Pon fecha y responsable a cada cláusula.', 'El siguiente pliego empieza con lo que no se cumplió.'))
Save-Libro 'pliego-de-reclamos'

# ============ 9. Cierre de planilla ============
New-Libro 'mantequilla' 'durazno2'
$script:C1 = 'FBE6B2'; $script:C2 = 'FFFAEC'
[void](Add-Portada 'Cierre de planilla' 'Lo que se revisa antes de pagar y antes de declarar' "$IMG\mesa-papeles.jpg" 'Tres controles que evitan casi todos los reclamos: la lista de cierre, las variaciones de sueldo de un mes a otro y la conciliación con la PLAME. El caso es noviembre de una comercial de 45 trabajadores.' @(
  'En «Lista de cierre» marca cada paso. El último renglón dice si ya puedes declarar.',
  'En «Variaciones» mira quién cambió más de 10 % y escribe por qué.',
  'En «Conciliación» la diferencia tiene que ser cero. Si no, no se declara.') @(
  ,@('Lista de cierre', 'Catorce pasos en orden, con responsable y fecha.')
  ,@('Variaciones', 'Doce trabajadores: este mes frente al anterior.')
  ,@('Conciliación', 'Planilla, PLAME y Contabilidad, una al lado de la otra.')
  ,@('Errores frecuentes', 'Los que se descubren el día de pago.')))
$h = New-Hoja 'Lista de cierre' @(6, 56, 26, 14, 16, 50) 'Lista de cierre' 'Comercial Inti S.A.C. (empresa ficticia) · noviembre de 2026'
$Q = @(,@('Altas y bajas del mes en el T-Registro', 'Asistente de planillas', '2026-11-23', 'Hecho', 'Dos ingresos y una salida.') + ,@('Asistencia cerrada y aprobada por cada jefe', 'Jefes de área', '2026-11-24', 'Hecho', 'Almacén la mandó tarde, otra vez.') + ,@('Horas extra autorizadas y valorizadas', 'Analista de planillas', '2026-11-24', 'Hecho', 'Si se trabajó, se paga, aunque falte la autorización.') + ,@('Descansos médicos y subsidios cargados', 'Asistente de planillas', '2026-11-24', 'Hecho', '') + ,@('Vacaciones del mes aplicadas', 'Asistente de planillas', '2026-11-24', 'Hecho', '') + ,@('Sueldos nuevos con su documento', 'Analista de planillas', '2026-11-25', 'Hecho', 'Tres aumentos, tres cartas.') + ,@('Asignación familiar revisada', 'Analista de planillas', '2026-11-25', 'Pendiente', 'Falta el acta de nacimiento de un hijo.') + ,@('Retenciones judiciales y adelantos', 'Asistente de planillas', '2026-11-25', 'Hecho', '') + ,@('Aportes a ONP, AFP y renta de quinta', 'Analista de planillas', '2026-11-26', 'Hecho', '') + ,@('Variaciones explicadas, una por una', 'Analista de planillas', '2026-11-26', 'Con problema', 'Ver la hoja «Variaciones»: hay una sin explicar.') + ,@('Neto conciliado con Tesorería', 'Contabilidad', '2026-11-27', 'Pendiente', '') + ,@('Boletas entregadas', 'Asistente de planillas', '2026-12-02', 'Pendiente', 'A más tardar al tercer día hábil después del pago.') + ,@('PLAME validada y presentada', 'Analista de planillas', '', 'Pendiente', 'La fecha depende del último dígito del RUC.') + ,@('Aportes y tributos pagados', 'Contabilidad', '', 'Pendiente', ''))
$dt = @(); $n = 1; foreach ($x in $Q) { $v = if ($x[2]) { ([datetime]$x[2]).ToOADate() } else { $null }; $dt += ,@($n, $x[0], $x[1], $v, $x[3], $x[4]); $n++ }
$g = Add-Tabla $h 5 @('N.°', 'Paso', 'Responsable', 'Para cuándo', 'Estado', 'Observación') $dt 28 27; $u = $g - 1
$h.Range("E6:E$u").NumberFormat = $FECHA; $h.Range("B6:B$u").HorizontalAlignment = -4108; $h.Range("E6:E$u").HorizontalAlignment = -4108; Set-Dato $h.Range("D6:G$u"); Set-Lista $h.Range("F6:F$u") 'Hecho,Pendiente,Con problema'; $h.Range("G6:G$u").IndentLevel = 1; Set-Estados $h "F6:F$u" @(,@('Hecho', 'DDEBD8') + ,@('Pendiente', 'FFE3B8') + ,@('Con problema', 'F5C3C8'))
$h.Range("B${g}:C$g").Merge(); $h.Range("B$g").Value2 = 'AVANCE'; $h.Range("D$g").Formula = "=COUNTIF(F6:F$u,""Hecho"")/COUNTA(F6:F$u)"; $h.Range("D$g").NumberFormat = '0%'; $h.Range("D$g").HorizontalAlignment = -4108; $h.Range("E${g}:G$g").Merge(); $h.Range("E$g").Formula = "=IF(COUNTIF(F6:F$($u - 2),""Hecho"")=COUNTA(F6:F$($u - 2)),""Ya puedes declarar."",""Todavía no: faltan ""&(COUNTA(F6:F$($u - 2))-COUNTIF(F6:F$($u - 2),""Hecho""))&"" pasos antes de declarar."")"; $z = $h.Range("B${g}:G$g"); $z.Interior.Color = Get-Bgr $C1; $z.Font.Bold = $true; $h.Range("B$g").IndentLevel = 1; $h.Rows.Item($g).RowHeight = 28

$h = New-Hoja 'Variaciones' @(28, 18, 18, 16, 14, 16, 54) 'Variaciones del mes' 'Todo cambio mayor al límite necesita una explicación'
$h.Range('B5').Value2 = 'Avisar si cambia más de'; Set-Val $h.Range('C5') (0.1); $h.Range('C5').NumberFormat = '0%'; Set-Dato $h.Range('C5'); $h.Range('C5').HorizontalAlignment = -4108; $h.Range('B5').IndentLevel = 1; $h.Rows.Item(5).RowHeight = 24
$W = @(,@('Ana Torres', 1850, 1850, '') + ,@('Luis Cárdenas', 2400, 2760, 'Comisiones de la campaña: 12 ventas más.') + ,@('Rocío Páucar', 1600, 1600, '') + ,@('Miguel Arce', 3200, 3200, '') + ,@('Sandra León', 1130, 1243, 'Asignación familiar desde este mes.') + ,@('Óscar Ticona', 2100, 1470, 'Nueve días de licencia sin goce.') + ,@('Kelly Bravo', 1750, 1750, '') + ,@('Jorge Salas', 1900, 2380, '') + ,@('Paola Neyra', 4100, 4500, 'Aumento con carta del 2 de noviembre.') + ,@('Raúl Condori', 1500, 1500, '') + ,@('Inés Flores', 2050, 2090, '') + ,@('Edgar Mori', 1680, 1680, ''))
$dt = @(); $r = 8; foreach ($x in $W) { $ex = if ($x[3]) { $x[3] } else { $null }; $dt += ,@($x[0], $x[1], $x[2], "=D$r-C$r", "=IFERROR(E$r/C$r,0)", "=IF(ABS(F$r)<`$C`$5,""Normal"",IF(H$r<>"""",""Explicada"",""Sin explicar""))", $ex); $r++ }
$g = Add-Tabla $h 7 @('Trabajador', 'Octubre (S/)', 'Noviembre (S/)', 'Diferencia (S/)', 'Cambio', 'Situación', 'Por qué cambió') $dt 28 24; $u = $g - 1
$h.Range("C8:D$g").NumberFormat = '#,##0'; $h.Range("E8:E$g").NumberFormat = '#,##0;-#,##0;"-"'; $h.Range("F8:F$g").NumberFormat = '0.0%;-0.0%;"-"'; $h.Range("C8:G$g").HorizontalAlignment = -4108; Set-Dato $h.Range("B8:D$u"); Set-Dato $h.Range("H8:H$u"); $h.Range("B8:B$g").IndentLevel = 1; $h.Range("H8:H$u").IndentLevel = 1; Set-Estados $h "G8:G$u" @(,@('Normal', 'F1EDEA') + ,@('Explicada', 'DDEBD8') + ,@('Sin explicar', 'F5C3C8'))
$h.Range("B$g").Value2 = 'TOTAL'; foreach ($c in 'C', 'D', 'E') { $h.Range("$c$g").Formula = "=SUM(${c}8:$c$u)" }; $h.Range("F$g").Formula = "=IFERROR(E$g/C$g,0)"; $h.Range("G$g").Formula = "=COUNTIF(G8:G$u,""Sin explicar"")&"" sin explicar"""; $z = $h.Range("B${g}:H$g"); $z.Interior.Color = Get-Bgr $C1; $z.Font.Bold = $true; $h.Rows.Item($g).RowHeight = 26
Set-Nota $h ($g + 1) 8 'Jorge Salas subió S/ 480 y nadie sabe por qué. Pueden ser horas extra bien pagadas o un concepto cargado dos veces. Se averigua hoy, no cuando él lo gaste.' 26

$h = New-Hoja 'Conciliación' @(36, 20, 20, 20, 17, 34) 'Conciliación' 'Planilla, PLAME y Contabilidad deben decir lo mismo'
$dt = @(); $r = 6; foreach ($x in @(,@('Remuneraciones brutas', 118400, 118400, 118400) + ,@('Aporte a la ONP', 4160, 4160, 4160) + ,@('Aporte a las AFP', 9830, 9810, 9830) + ,@('Renta de quinta categoría', 2210, 2210, 2210) + ,@('EsSalud (9 %)', 10656, 10656, 10656) + ,@('Neto a pagar', 102200, 102200, 102200))) { $dt += ,@($x[0], $x[1], $x[2], $x[3], "=MAX(C${r}:E$r)-MIN(C${r}:E$r)", "=IF(F$r=0,""Cuadra"",IF(C$r=E$r,""Revisar la PLAME"",IF(C$r=D$r,""Revisar Contabilidad"",""Revisar la planilla"")))"); $r++ }
$g = Add-Tabla $h 5 @('Concepto', 'Planilla (S/)', 'PLAME (S/)', 'Contabilidad (S/)', 'Diferencia', 'Por dónde empezar') $dt 28 28; $u = $g - 1
$h.Range("C6:E$u").NumberFormat = '#,##0'; $h.Range("F6:F$u").NumberFormat = '#,##0;-#,##0;"-"'; $h.Range("C6:G$u").HorizontalAlignment = -4108; Set-Dato $h.Range("C6:E$u"); $h.Range("B6:B$u").IndentLevel = 1; $h.Range("B6:B$u").Font.Bold = $true
$fc = $h.Range("G6:G$u").FormatConditions.Add(1, 3, '="Cuadra"'); $fc.Interior.Color = Get-Bgr 'DDEBD8'; $fc = $h.Range("G6:G$u").FormatConditions.Add(1, 4, '="Cuadra"'); $fc.Interior.Color = Get-Bgr 'F5C3C8'
Set-Nota $h ($g + 1) 7 'Bruto menos ONP, AFP y quinta categoría da el neto: 118,400 − 4,160 − 9,830 − 2,210 = 102,200. Los S/ 20 de la AFP salen de una persona que cambió de fondo a mitad de mes.'
Add-Dudas @(
  ,@('No pagar horas extra porque «no estaban autorizadas».', 'Si se trabajaron, se pagan. La autorización se conversa aparte.', 'El tiempo trabajado se paga.')
  ,@('Corregir a mano el archivo del banco.', 'Corrige la planilla y vuelve a generar el archivo.', 'Si no, boleta y depósito dirán cosas distintas.')
  ,@('Declarar primero y cuadrar después.', 'Concilia antes. Rectificar siempre toma más tiempo.', 'Usa la hoja «Conciliación».')
  ,@('Dejar una variación «para el próximo mes».', 'Escribe la causa o detén ese concepto.', 'El segundo mes ya nadie se acuerda.')
  ,@('Descontar sin avisar.', 'Explica el descuento antes de que llegue la boleta.', 'La sorpresa duele más que el monto.')
  ,@('Que una sola persona calcule y apruebe.', 'Quien calcula no aprueba.', 'Cuatro ojos. También te protege a ti.'))
Save-Libro 'cierre-de-planilla'

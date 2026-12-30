# ============ 4. Matriz IPERC ============
New-Libro 'mantequilla' 'durazno2'
$script:C1 = 'FBE3C0'; $script:C2 = 'FEF7EB'
[void](Add-Portada 'Matriz IPERC' 'Encontrar el peligro antes de que encuentre a alguien' "$IMG\supervisa.jpg" 'Identifica peligros, calcula el nivel de riesgo y decide qué controlar primero. El ejemplo es una obra de 14 pisos en Chiclayo, con catorce tareas que van desde el encofrado hasta la oficina de obra.' @(
  'Lee «Criterios» para saber qué significa cada puntaje de 1 a 3.',
  'En «Matriz» cambia los índices amarillos. El nivel, el color y la prioridad se actualizan solos.',
  'Mira «Mapa de riesgos»: te dice cuántas tareas hay en cada nivel.',
  'Lleva lo importante al «Plan de acción», con responsable y fecha.') @(
  ,@('Matriz', 'Catorce tareas evaluadas, con sus controles.')
  ,@('Mapa de riesgos', 'Cuántas tareas hay por nivel y qué hacer en cada uno.')
  ,@('Plan de acción', 'Quién hace qué y para cuándo.')
  ,@('Criterios', 'Cómo puntuar sin adivinar.')
  ,@('Errores frecuentes', 'Lo que vuelve inútil una matriz.')))
$h = New-Hoja 'Matriz' @(5, 15, 26, 25, 24, 10, 12, 12, 10, 12, 10, 9, 14, 10, 58, 20) 'Matriz IPERC' 'Constructora Lambayeque S.A.C. (empresa ficticia) · edificio de 14 pisos, Chiclayo'
$T = @(
  ,@('Estructuras', 'Encofrado de losa en el piso 9', 'Trabajo en altura', 'Caída a distinto nivel', 2, 2, 2, 3, 3, 'Eliminar: prefabricar en piso. Ingeniería: barandas y redes. Administrativo: permiso de altura. EPP: arnés con doble línea.', 'Residente de obra')
  ,@('Estructuras', 'Vaciado de concreto', 'Bomba de concreto en movimiento', 'Golpe o atrapamiento', 2, 1, 2, 2, 3, 'Ingeniería: zona delimitada. Administrativo: señalero y análisis diario. EPP: casco y chaleco.', 'Capataz')
  ,@('Estructuras', 'Corte y doblado de fierro', 'Cizalla y dobladora', 'Corte o amputación', 1, 2, 2, 3, 3, 'Ingeniería: guarda y parada de emergencia. Administrativo: solo personal autorizado. EPP: guantes anticorte.', 'Maestro fierrero')
  ,@('Excavación', 'Zanja de 2 m para desagüe', 'Talud inestable', 'Derrumbe y sepultamiento', 1, 3, 2, 2, 3, 'Ingeniería: entibado o talud tendido. Administrativo: inspección diaria y acceso controlado. EPP: casco.', 'Ingeniero de campo')
  ,@('Izaje', 'Subida de material con winche', 'Carga suspendida', 'Aplastamiento', 2, 2, 2, 3, 3, 'Ingeniería: zona de exclusión y pestillo en gancho. Administrativo: rigger certificado y plan de izaje.', 'Supervisor SST')
  ,@('Instalaciones', 'Conexiones eléctricas provisionales', 'Energía eléctrica', 'Contacto eléctrico', 1, 2, 2, 2, 3, 'Ingeniería: tablero con diferencial. Administrativo: bloqueo y etiquetado. EPP: guantes dieléctricos.', 'Electricista líder')
  ,@('Instalaciones', 'Soldadura de tuberías', 'Chispas y humos metálicos', 'Quemadura, incendio', 1, 2, 1, 2, 2, 'Administrativo: permiso en caliente y vigía. Ingeniería: biombo y extracción. EPP: careta y mandil.', 'Soldador')
  ,@('Acabados', 'Corte de cerámicos', 'Polvo de sílice', 'Enfermedad respiratoria', 2, 2, 3, 3, 3, 'Ingeniería: corte en húmedo. Administrativo: rotación y examen médico. EPP: respirador con filtro P100.', 'Supervisor SST')
  ,@('Acabados', 'Pintura en ambientes cerrados', 'Solventes', 'Intoxicación', 1, 2, 2, 2, 2, 'Sustituir: pintura al agua. Ingeniería: ventilación forzada. EPP: respirador para vapores.', 'Maestro pintor')
  ,@('Acabados', 'Uso de amoladora', 'Ruido mayor a 85 dB', 'Pérdida auditiva', 2, 1, 2, 3, 2, 'Ingeniería: discos de bajo ruido. Administrativo: tiempos de exposición. EPP: protección auditiva.', 'Capataz')
  ,@('Almacén', 'Carga manual de cemento (42.5 kg)', 'Sobreesfuerzo', 'Lesión lumbar', 3, 2, 2, 3, 2, 'Ingeniería: carretilla o estoca. Administrativo: carga entre dos y pausas. Capacitación en levantamiento.', 'Almacenero')
  ,@('Todas', 'Tránsito por la obra', 'Desorden y pisos irregulares', 'Caída al mismo nivel', 3, 1, 1, 3, 1, 'Administrativo: orden diario y señalización. EPP: calzado de seguridad.', 'Todos')
  ,@('Todas', 'Trabajo al sol en verano', 'Radiación y calor', 'Golpe de calor', 3, 2, 2, 2, 2, 'Ingeniería: toldos y agua fresca. Administrativo: pausas y horario temprano. EPP: cortaviento y bloqueador.', 'Residente de obra')
  ,@('Oficina de obra', 'Digitación de valorizaciones', 'Postura sostenida', 'Molestias musculares', 1, 1, 1, 2, 1, 'Ingeniería: silla regulable. Administrativo: pausas activas.', 'Administrador de obra'))
$filas = @(); $r = 6; $n = 1
foreach ($x in $T) { $niv = "=IF(M$r<=4,""Trivial"",IF(M$r<=8,""Tolerable"",IF(M$r<=16,""Moderado"",IF(M$r<=24,""Importante"",""Intolerable""))))"; $pri = "=IF(M$r<=4,""V"",IF(M$r<=8,""IV"",IF(M$r<=16,""III"",IF(M$r<=24,""II"",""I""))))"; $filas += ,@($n, $x[0], $x[1], $x[2], $x[3], $x[4], $x[5], $x[6], $x[7], "=SUM(G${r}:J$r)", $x[8], "=K$r*L$r", $niv, $pri, $x[9], $x[10]); $r++; $n++ }
$g = Add-Tabla $h 5 @('N.°', 'Proceso', 'Tarea', 'Peligro', 'Riesgo', 'Personas (1-3)', 'Procedi-mientos (1-3)', 'Capaci-tación (1-3)', 'Exposi-ción (1-3)', 'Probabi-lidad', 'Severidad (1-3)', 'Nivel', 'Clasificación', 'Prioridad', 'Controles, del más al menos eficaz', 'Responsable') $filas 48 48
$u = $g - 1; Set-Dato $h.Range("G6:J$u"); Set-Dato $h.Range("L6:L$u"); Set-Rango $h.Range("G6:J$u") 1 3 'Usa 1, 2 o 3.'; Set-Rango $h.Range("L6:L$u") 1 3 'Usa 1, 2 o 3.'
$h.Range("B6:B$u,G6:O$u").HorizontalAlignment = -4108; $h.Range("P6:P$u").Font.Size = 10; $h.Range("M6:N$u").Font.Bold = $true
foreach ($x in @(,@('Trivial', 'DDEBD8') + ,@('Tolerable', 'EDF3D3') + ,@('Moderado', 'FFF1C9') + ,@('Importante', 'FAD6BE') + ,@('Intolerable', 'F5C3C8'))) { $fc = $h.Range("M6:N$u").FormatConditions.Add(2, 0, "=`$N6=""$($x[0])"""); $fc.Interior.Color = Get-Bgr $x[1] }
$h.Range('E6').Select(); $xl.ActiveWindow.FreezePanes = $true

$h = New-Hoja 'Mapa de riesgos' @(18, 14, 12, 12, 64) 'Mapa de riesgos' 'Qué hay y qué se hace en cada nivel'
$g = Add-Tabla $h 5 @('Clasificación', 'Nivel', 'Prioridad', 'Tareas', 'Qué se hace') @(
  ,@('Trivial', '4', 'V', "=COUNTIF(Matriz!N`$6:N`$$u,B6)", 'No necesita una acción específica.')
  ,@('Tolerable', '5 a 8', 'IV', "=COUNTIF(Matriz!N`$6:N`$$u,B7)", 'Basta con mejoras de bajo costo y revisar cada cierto tiempo que siga controlado.')
  ,@('Moderado', '9 a 16', 'III', "=COUNTIF(Matriz!N`$6:N`$$u,B8)", 'Reducir el riesgo con medidas concretas en un plazo determinado.')
  ,@('Importante', '17 a 24', 'II', "=COUNTIF(Matriz!N`$6:N`$$u,B9)", 'No empezar el trabajo hasta reducir el riesgo.')
  ,@('Intolerable', '25 a 36', 'I', "=COUNTIF(Matriz!N`$6:N`$$u,B10)", 'No empezar ni continuar. Si no se puede reducir, el trabajo se prohíbe.')) 28 34
$i = 6; foreach ($c in 'DDEBD8', 'EDF3D3', 'FFF1C9', 'FAD6BE', 'F5C3C8') { $h.Range("B${i}:E$i").Interior.Color = Get-Bgr $c; $i++ }; $h.Range('B6:E10').HorizontalAlignment = -4108; $h.Range('B6:B10').Font.Bold = $true; $h.Range('F6:F10').IndentLevel = 1
$h.Range('B12:F12').Merge(); $h.Range('B12').Value2 = 'Niveles, prioridades y acciones: guía referencial de la R.M. 050-2013-TR, anexo 3.'; $h.Range('B12').Font.Size = 10; $h.Range('B12').Font.Color = Get-Bgr $PAL.suave
[void](Add-Grafico $h 'B5:B10,E5:E10' 51 'B14' 560 270 'Tareas por nivel de riesgo' @('BFD8B8', 'D8E3AE', 'F6E0A0', 'F4BE9A', 'EFA9B1'))

$h = New-Hoja 'Plan de acción' @(6, 40, 52, 24, 14, 15, 14) 'Plan de acción' 'Una matriz sin fechas no protege a nadie'
$pl = @(
  ,@(1, 'Encofrado de losa en el piso 9', 'Instalar baranda y red en los bordes del piso 9', 'Residente de obra', 'S/ 4,800', '2026-12-02', 'En curso')
  ,@(2, 'Corte de cerámicos', 'Cambiar a corte en húmedo y repartir respiradores P100', 'Supervisor SST', 'S/ 1,950', '2026-12-05', 'Pendiente')
  ,@(3, 'Subida de material con winche', 'Pintar la zona de exclusión y renovar pestillos', 'Supervisor SST', 'S/ 620', '2026-12-01', 'Listo')
  ,@(4, 'Zanja de 2 m para desagüe', 'Entibar y revisar el talud cada mañana', 'Ingeniero de campo', 'S/ 2,300', '2026-12-03', 'En curso')
  ,@(5, 'Corte y doblado de fierro', 'Reponer la guarda de la cizalla', 'Maestro fierrero', 'S/ 380', '2026-12-04', 'Pendiente')
  ,@(6, 'Carga manual de cemento', 'Comprar dos estocas y capacitar a los ayudantes', 'Almacenero', 'S/ 1,400', '2026-12-10', 'Pendiente'))
$g = Add-Tabla $h 5 @('N.°', 'Tarea', 'Qué se hará', 'Responsable', 'Costo', 'Fecha', 'Estado') $pl 28 34
for ($i = 6; $i -lt $g; $i++) { $d = [datetime]$pl[$i-6][5]; Set-Val $h.Range("G$i") $d.ToOADate(); $h.Range("G$i").NumberFormat = $FECHA }
Set-Dato $h.Range("C6:H$($g-1)"); Set-Lista $h.Range("H6:H$($g-1)") 'Pendiente,En curso,Listo'; $h.Range("B6:B$($g-1),F6:G$($g-1)").HorizontalAlignment = -4108
$fc = $h.Range("H6:H$($g-1)").FormatConditions.Add(1, 3, '="Listo"'); $fc.Interior.Color = Get-Bgr $PAL.salvia

$h = New-Hoja 'Criterios' @(24, 40, 48, 48) 'Criterios para puntuar' 'De 1, la mejor situación, a 3, la peor'
$g = Add-Tabla $h 5 @('Índice', '1', '2', '3') @(
  ,@('Personas expuestas', 'De 1 a 3 personas', 'De 4 a 12 personas', 'Más de 12 personas')
  ,@('Procedimientos', 'Existen y son suficientes', 'Existen, pero están incompletos', 'No existen')
  ,@('Capacitación', 'Entrenadas: conocen el peligro y lo previenen', 'Conocen el peligro, pero no lo controlan', 'No conocen el peligro')
  ,@('Exposición', 'Al menos una vez al año', 'Al menos una vez al mes', 'Al menos una vez al día')
  ,@('Severidad', 'Molestias o lesión sin descanso médico', 'Lesión con descanso, daño que se recupera', 'Daño permanente o muerte')) 28 34
$h.Range("B6:E$($g-1)").IndentLevel = 1; $h.Range("B6:B$($g-1)").Font.Bold = $true
$h.Range('B12:E12').Merge(); $h.Range('B12').WrapText = $true; $h.Rows.Item(12).RowHeight = 44; $h.Range('B12').Font.Size = 10; $h.Range('B12').Font.Color = Get-Bgr $PAL.suave
$h.Range('B12').Value2 = 'Probabilidad = suma de los cuatro primeros índices (de 4 a 12). Nivel de riesgo = probabilidad × severidad (de 4 a 36). Exposición y severidad siguen la R.M. 050-2013-TR; los otros índices, la práctica habitual en el Perú. Tu empresa puede usar otra metodología aprobada.'

Add-Dudas @(
  ,@('Copiar la matriz de otra obra.', 'Se levanta en el lugar y con quienes hacen el trabajo.', 'La zanja y el talud de tu obra no son los de otra.')
  ,@('Poner «usar EPP» como único control.', 'Primero eliminar, sustituir y controlar en el origen. El EPP va al final.', 'Ley 29783, art. 21: jerarquía de controles.')
  ,@('Bajar los puntajes para que salga verde.', 'El puntaje describe la situación real. Lo que baja es el riesgo, con controles.', 'Si hay un accidente, la matriz se revisa primero.')
  ,@('Confundir peligro con riesgo.', 'Peligro es lo que puede dañar (altura). Riesgo es lo que puede pasar (caer).', 'Si se mezclan, el control apunta a otro lado.')
  ,@('Hacerla una vez y archivarla.', 'Se actualiza al menos una vez al año y cuando cambian las condiciones o hay un accidente.', 'Ley 29783, art. 57.')
  ,@('Dejar controles sin responsable.', 'Cada control lleva un nombre y una fecha.', 'Usa la hoja «Plan de acción».'))
Save-Libro 'matriz-iperc'

# ============ 5. Kit de selección (nuevo) ============
New-Libro 'rosa' 'rosa2'
[void](Add-Portada 'Kit de selección' 'Del pedido del jefe a la persona elegida, en un solo archivo' "$IMG\revisan.jpg" 'Las cinco herramientas que una analista de selección abre todos los días: el seguimiento de vacantes, la matriz para filtrar CV, el embudo para calcular cuánta gente buscar, la hoja de entrevista y el cuadro de finalistas. Todo con ejemplos llenos.' @(
  'Empieza por «Seguimiento»: ahí se ve qué vacante está parada y por culpa de quién.',
  'En «Matriz de CV» cambia los pesos y mira cómo se mueve el orden.',
  'En «Embudo» escribe cuántas vacantes tienes y sabrás a cuántas personas contactar.',
  'En «Entrevista» cada evaluador puntúa por separado. Después se compara.') @(
  ,@('Seguimiento', 'Ocho procesos con etapa, días abiertos y próximo paso.')
  ,@('Matriz de CV', 'Catorce postulaciones por código, sin nombre ni foto.')
  ,@('Embudo', 'Cuánta gente necesitas al inicio para cubrir las vacantes.')
  ,@('Entrevista', 'Preguntas por competencia y qué respuesta vale cada puntaje.')
  ,@('Finalistas', 'Dos evaluadores, tres personas y las diferencias entre ambos.')
  ,@('Errores frecuentes', 'Lo que cuesta buenos candidatos o problemas legales.')))
$h = New-Hoja 'Seguimiento' @(30, 25, 13, 13, 11, 13, 26, 48, 13) 'Seguimiento de vacantes' 'Distribuidora Pacífico Sur S.A.C. (empresa ficticia)'
$h.Range('B5').Value2 = 'Fecha de hoy'; Set-Val $h.Range('C5') ([datetime]'2026-11-20').ToOADate(); $h.Range('C5').NumberFormat = $FECHA; Set-Dato $h.Range('C5'); $h.Range('C5').HorizontalAlignment = -4108; $h.Range('D5').Value2 = 'Escribe =HOY() para que se actualice sola.'; $h.Range('D5').Font.Size = 10; $h.Range('D5').Font.Color = Get-Bgr $PAL.suave; $h.Rows.Item(5).RowHeight = 24; $h.Range('B5').IndentLevel = 1
$V = @(
  ,@('Supervisor de almacén', 'Jefe de Operaciones', '2026-10-29', 30, 'Entrevistas', 'Tres entrevistas el viernes, con guía impresa', '2026-11-20')
  ,@('Operarios de almacén (4)', 'Jefe de Operaciones', '2026-11-11', 15, 'Filtro', 'Escribir por WhatsApp a quienes no contestaron', '2026-11-20')
  ,@('Vendedores de campo (3)', 'Gerente Comercial', '2026-11-05', 25, 'Esperando al jefe', 'Pedirle un ejemplo de qué le faltó a cada finalista', '2026-11-19')
  ,@('Asistente contable', 'Contadora general', '2026-10-09', 30, 'Perfil', 'Actualizar el perfil: ahora piden PLAME', '2026-11-23')
  ,@('Chofer de reparto', 'Jefe de Distribución', '2026-11-13', 20, 'Publicado', 'Solo dos postulantes: probar otro canal', '2026-11-24')
  ,@('Practicante de marketing', 'Gerente Comercial', '2026-11-16', 25, 'Publicado', 'Compartir en la bolsa de dos universidades', '2026-11-25')
  ,@('Auxiliar de despacho', 'Jefe de Operaciones', '2026-09-20', 20, 'Oferta', 'Aceptó y no llegó: llamar a la segunda opción', '2026-11-20')
  ,@('Asistente de tesorería', 'Contadora general', '2026-10-20', 30, 'Cerrado', 'Preguntar cómo va a los 30 días', '2026-12-10'))
$filas = @(); $r = 8; foreach ($x in $V) { $filas += ,@($x[0], $x[1], ([datetime]$x[2]).ToOADate(), "=`$C`$5-D$r", $x[3], "=IF(H$r=""Cerrado"",""Cerrado"",IF(E$r>F$r,""Fuera de plazo"",IF(E$r>F$r*0.7,""Atento"",""En plazo"")))", $x[4], $x[5], ([datetime]$x[6]).ToOADate()); $r++ }
$g = Add-Tabla $h 7 @('Vacante', 'Quién la pidió', 'Fecha del pedido', 'Días abierta', 'Meta (días)', 'Situación', 'Etapa', 'Próximo paso', 'Para cuándo') $filas 34 30
$u = $g - 1; $h.Range("D8:D$u,J8:J$u").NumberFormat = $FECHA; $h.Range("E8:F$u").NumberFormat = '0'; Set-Dato $h.Range("B8:D$u"); Set-Dato $h.Range("F8:F$u"); Set-Dato $h.Range("H8:J$u"); $h.Range("D8:H$u,J8:J$u").HorizontalAlignment = -4108
Set-Lista $h.Range("H8:H$u") 'Perfil,Publicado,Filtro,Entrevistas,Esperando al jefe,Oferta,Cerrado'
foreach ($x in @(,@('Fuera de plazo', 'F5C3C8') + ,@('Atento', 'FFE3B8') + ,@('En plazo', 'DDEBD8') + ,@('Cerrado', 'ECE7E3'))) { $fc = $h.Range("G8:G$u").FormatConditions.Add(1, 3, "=""$($x[0])"""); $fc.Interior.Color = Get-Bgr $x[1] }
$h.Range('B17').Value2 = 'Situación'; $h.Range('C17').Value2 = 'Vacantes'; $i = 18; foreach ($x in 'En plazo', 'Atento', 'Fuera de plazo', 'Cerrado') { $h.Range("B$i").Value2 = $x; $h.Range("C$i").Formula = "=COUNTIF(G`$8:G`$$u,B$i)"; $i++ }; $h.Range('B17:C17').Interior.Color = Get-Bgr $C1; $h.Range('B17:C17').Font.Bold = $true; $h.Range('C17:C21').HorizontalAlignment = -4108; [void](Set-Linea $h 18 2 21 3)
[void](Add-Grafico $h 'B17:C21' 51 'E17' 460 250 'Cómo están tus vacantes' @('BFD8B8', 'F9CF96', 'EFA9B1', 'D8D0CA'))

$h = New-Hoja 'Matriz de CV' @(11, 12, 13, 13, 12, 12, 12, 12, 12, 11, 12, 11, 48) 'Matriz de preselección' 'Supervisor de almacén · primero lo indispensable, después los puntos'
$h.Range('B5').Value2 = 'Peso de cada criterio'; $pes = @(30, 25, 20, 15, 10); for ($i = 0; $i -lt 5; $i++) { $k = $h.Cells.Item(5, 6 + $i); Set-Val $k ($pes[$i] / 100); $k.NumberFormat = '0%'; $k.HorizontalAlignment = -4108; Set-Dato $k }; $h.Range('K5').Formula = '=SUM(F5:J5)'; $h.Range('K5').NumberFormat = '0%'; $h.Range('L5').Formula = '=IF(ROUND(K5,4)=1,"Correcto","Debe sumar 100%")'; $h.Rows.Item(5).RowHeight = 24
$P = @(
  ,@('P-014', 'SÍ', 'SÍ', 'SÍ', 4, 3, 4, 5, 3, 'Seis años en una distribuidora. Lideró turnos de noche.')
  ,@('P-022', 'SÍ', 'SÍ', 'SÍ', 3, 5, 3, 3, 4, 'Implementó un sistema de almacén en su empleo actual.')
  ,@('P-031', 'SÍ', 'NO', 'SÍ', 5, 4, 4, 4, 4, 'Muy buena experiencia, pero no puede rotar turnos.')
  ,@('P-037', 'SÍ', 'SÍ', 'SÍ', 2, 2, 5, 4, 4, 'Jefa de turno en un supermercado: lidera a 15 personas.')
  ,@('P-045', 'SÍ', 'SÍ', 'NO', 5, 5, 4, 3, 5, 'Pide S/ 5,500. La banda llega a S/ 3,900.')
  ,@('P-052', 'SÍ', 'SÍ', 'SÍ', 5, 4, 4, 5, 5, 'Ocho años, con indicadores de exactitud de inventario.')
  ,@('P-058', 'SÍ', 'SÍ', 'SÍ', 3, 2, 3, 2, 3, 'Cumple lo básico. Experiencia en un almacén pequeño.')
  ,@('P-066', 'NO', 'SÍ', 'SÍ', 1, 3, 2, 2, 4, 'Egresado sin experiencia de supervisión.')
  ,@('P-073', 'SÍ', 'SÍ', 'SÍ', 4, 4, 3, 4, 3, 'Operador logístico minero. Usa SAP.')
  ,@('P-081', 'SÍ', 'SÍ', 'SÍ', 4, 1, 5, 4, 2, 'Veinte años en la empresa. Aún no domina Excel.')
  ,@('P-089', 'SÍ', 'SÍ', 'SÍ', 3, 3, 3, 3, 3, 'Perfil parejo, sin algo que lo distinga.')
  ,@('P-101', 'SÍ', 'SÍ', 'NO', 5, 4, 5, 4, 5, 'Diez años de supervisor. Fuera de la banda salarial.')
  ,@('P-118', 'SÍ', 'SÍ', 'SÍ', 3, 4, 4, 5, 4, 'Trabajó en agroexportación. Comunicación por escrito excelente.')
  ,@('P-126', 'SÍ', 'SÍ', 'SÍ', 2, 3, 2, 3, 3, 'Dos años supervisando, uno menos de lo deseable.'))
$filas = @(); $r = 7; foreach ($x in $P) { $filas += ,@($x[0], $x[1], $x[2], $x[3], $x[4], $x[5], $x[6], $x[7], $x[8], "=SUMPRODUCT(F${r}:J$r,`$F`$5:`$J`$5)", "=IF(COUNTIF(C${r}:E$r,""SÍ"")=3,""Pasa"",""No pasa"")", "=IF(L$r=""Pasa"",COUNTIFS(L`$7:L`$20,""Pasa"",K`$7:K`$20,"">""&K$r)+1,""-"")", $x[9]); $r++ }
$g = Add-Tabla $h 6 @('Código', '3 años en almacén', 'Puede rotar turnos', 'Pretensión en banda', 'Experiencia (1-5)', 'Sistemas (1-5)', 'Liderazgo (1-5)', 'Control de inventario', 'Excel (1-5)', 'Puntaje', 'Resultado', 'Puesto', 'Evidencia del CV') $filas 48 26
$h.Range('B7:M20').HorizontalAlignment = -4108; $h.Range('K7:K20').NumberFormat = '0.00'; Set-Dato $h.Range('C7:J20'); $h.Range('K7:M20').Font.Bold = $true; $h.Range('N7:N20').IndentLevel = 1; Set-Lista $h.Range('C7:E20') 'SÍ,NO'; Set-Rango $h.Range('F7:J20') 1 5 'Usa un puntaje de 1 a 5.'
$fc = $h.Range('L7:L20').FormatConditions.Add(1, 3, '="Pasa"'); $fc.Interior.Color = Get-Bgr $PAL.salvia; $fc = $h.Range('L7:L20').FormatConditions.Add(1, 3, '="No pasa"'); $fc.Interior.Color = Get-Bgr 'ECE7E3'; $fc = $h.Range('B7:B20').FormatConditions.Add(2, 0, '=$M7<=5'); $fc.Interior.Color = Get-Bgr $C1
$h.Range('B22:N22').Merge(); $h.Range('B22').Value2 = 'Los cinco primeros quedan pintados en la columna «Código». Se trabaja con códigos para que ni el nombre, ni la foto, ni la edad influyan. La evidencia es lo que dice el CV, no una impresión.'; $h.Range('B22').WrapText = $true; $h.Range('B22').Font.Size = 10; $h.Range('B22').Font.Color = Get-Bgr $PAL.suave; $h.Rows.Item(22).RowHeight = 30

$h = New-Hoja 'Embudo' @(40, 18, 18, 62) 'Embudo de selección' 'De atrás hacia adelante: cuántas personas necesitas en cada etapa'
$h.Range('B5').Value2 = 'Vacantes por cubrir'; Set-Val $h.Range('C5') 15; Set-Dato $h.Range('C5'); $h.Range('C5').HorizontalAlignment = -4108; $h.Range('C5').Font.Bold = $true; $h.Range('B5').IndentLevel = 1; $h.Rows.Item(5).RowHeight = 26
$g = Add-Tabla $h 7 @('Etapa', 'Pasa a la siguiente', 'Personas que necesitas', 'De dónde sale el porcentaje') @(
  ,@('Contactar', 0.45, '=ROUNDUP(D9/C8,0)', 'De cada 100 a quienes escribes, 45 responden con interés.')
  ,@('Responden y cumplen lo indispensable', 0.7, '=ROUNDUP(D10/C9,0)', 'De ellas, 7 de cada 10 tienen el horario y los documentos.')
  ,@('Llegan a la entrevista', 0.6, '=ROUNDUP(D11/C10,0)', 'Cuatro de cada diez no se presentan. Baja si confirmas el día anterior.')
  ,@('Reciben la oferta', 0.85, '=ROUNDUP(D12/C11,0)', 'Algunas encuentran otro trabajo antes.')
  ,@('Llegan el primer día', 0.9, '=ROUNDUP(D13/C12,0)', 'En una campaña, una de cada diez no aparece.')
  ,@('Siguen a las dos semanas', $null, '=C5', 'Este es el número que le importa al jefe.')) 30 30
$h.Range('C8:C12').NumberFormat = '0%'; Set-Dato $h.Range('C8:C12'); $h.Range('C8:D13').HorizontalAlignment = -4108; $h.Range('D8:D13').Font.Bold = $true; $h.Range('B8:B13,E8:E13').IndentLevel = 1
$h.Range('B15:E15').Merge(); $h.Range('B15').WrapText = $true; $h.Rows.Item(15).RowHeight = 32; $h.Range('B15').Font.Size = 10; $h.Range('B15').Font.Color = Get-Bgr $PAL.suave; $h.Range('B15').Value2 = 'Los porcentajes son de ejemplo. Reemplázalos por los de tus últimos procesos: después de dos campañas, tu embudo será mejor que cualquier promedio.'
[void](Add-Grafico $h 'B7:B13,D7:D13' 57 'B17' 640 290 'Personas en cada etapa' @('F3BFC8', 'F6C6AC', 'F6E0A0', 'BFD8B8', 'D9CBEA', 'E9B7C4'))


$h = New-Hoja 'Entrevista' @(24, 56, 42, 42, 42) 'Guía de entrevista' 'Las mismas preguntas para todas las personas'
$g = Add-Tabla $h 5 @('Competencia', 'Pregunta', 'Vale 1', 'Vale 3', 'Vale 5') @(
  ,@('Liderazgo', 'Cuéntame de una vez en que alguien de tu equipo no quería seguir una indicación. ¿Qué hiciste?', 'Habla en general: «yo siempre converso».', 'Cuenta un caso, pero no dice cómo terminó.', 'Caso concreto: qué pasó, qué hizo, qué resultó y qué cambiaría.')
  ,@('Control de inventario', '¿Cuál fue la diferencia más grande que encontraste en un inventario? ¿Cómo la rastreaste?', 'No recuerda ninguna o culpa a otra área.', 'Describe el proceso sin cifras.', 'Da cifras, causa y la medida que evitó que se repita.')
  ,@('Organización', 'Describe tu último turno en el que faltó gente. ¿Qué dejaste de hacer?', 'Dice que hizo todo.', 'Prioriza, sin explicar el criterio.', 'Explica qué dejó, por qué y a quién le avisó.')
  ,@('Seguridad', '¿Cuándo fue la última vez que paraste un trabajo por seguridad?', 'Nunca, o «no fue necesario».', 'Lo hizo porque se lo ordenaron.', 'Lo decidió, asumió la demora y lo sustentó.')
  ,@('Condiciones', 'El puesto rota turnos por semanas. ¿Puedes cumplir ese horario?', 'No puede.', 'Puede, con ajustes por conversar.', 'Puede, y ya trabajó así.')) 28 56
$h.Range("B6:F$($g-1)").IndentLevel = 1; $h.Range("B6:B$($g-1)").Font.Bold = $true
Set-Seccion $h ($g + 1) 'No se pregunta'; $k = $g + 2; foreach ($x in 'Si tiene o piensa tener hijos, con quién los deja, si está embarazada o su estado civil.', 'Su edad, religión, partido político, si está en un sindicato o si tiene una enfermedad.', 'Si necesitas saber si puede cumplir el horario, pregunta por el horario.') { $h.Range("B${k}:F$k").Merge(); $h.Range("B$k").Value2 = $x; $h.Range("B$k").IndentLevel = 1; $h.Rows.Item($k).RowHeight = 23; $k++ }

$h = New-Hoja 'Finalistas' @(26, 12, 15, 15, 15, 15, 15, 15) 'Cuadro de finalistas' 'Cada evaluador puntuó solo, antes de conversar'
$h.Range('D5').Value2 = 'Finalista A'; $h.Range('F5').Value2 = 'Finalista B'; $h.Range('H5').Value2 = 'Finalista C'; foreach ($c in 'D5:E5', 'F5:G5', 'H5:I5') { $h.Range($c).HorizontalAlignment = 7; $h.Range($c).Interior.Color = Get-Bgr $C2; $h.Range($c).Font.Bold = $true }
$g = Add-Tabla $h 6 @('Competencia', 'Peso', 'RR.HH.', 'Jefe', 'RR.HH.', 'Jefe', 'RR.HH.', 'Jefe') @(
  ,@('Liderazgo', 0.3, 3, 4, 4, 4, 5, 4)
  ,@('Control de inventario', 0.3, 5, 5, 5, 4, 3, 3)
  ,@('Organización', 0.2, 4, 4, 5, 5, 4, 4)
  ,@('Seguridad', 0.2, 3, 5, 4, 4, 4, 4)) 28 25
$h.Range('B11').Value2 = 'Puntaje de cada evaluador'; foreach ($c in 'D', 'E', 'F', 'G', 'H', 'I') { $h.Range("${c}11").Formula = "=SUMPRODUCT(`$C`$7:`$C`$10,${c}7:${c}10)" }
$h.Range('B12').Value2 = 'PROMEDIO'; $h.Range('D12').Formula = '=AVERAGE(D11:E11)'; $h.Range('F12').Formula = '=AVERAGE(F11:G11)'; $h.Range('H12').Formula = '=AVERAGE(H11:I11)'
$h.Range('B13').Value2 = 'Diferencia entre ambos'; $h.Range('D13').Formula = '=ABS(D11-E11)'; $h.Range('F13').Formula = '=ABS(F11-G11)'; $h.Range('H13').Formula = '=ABS(H11-I11)'
foreach ($q in 12, 13) { foreach ($c in 'D:E', 'F:G', 'H:I') { $a = $c.Split(':'); $h.Range("$($a[0])${q}:$($a[1])$q").HorizontalAlignment = 7 } }
$h.Range('C7:C10').NumberFormat = '0%'; $h.Range('D11:I13').NumberFormat = '0.00'; $h.Range('C7:I11').HorizontalAlignment = -4108; Set-Dato $h.Range('C7:I10'); Set-Rango $h.Range('D7:I10') 1 5 'Usa un puntaje de 1 a 5.'; $h.Range('B7:B13').IndentLevel = 1; [void](Set-Linea $h 11 2 13 9); $h.Range('B12:I12').Interior.Color = Get-Bgr $C1; $h.Range('B12:I12').Font.Bold = $true; for ($i = 11; $i -le 13; $i++) { $h.Rows.Item($i).RowHeight = 25 }
Set-Seccion $h 15 'Para conversar'
$k = 16; foreach ($x in 'Mira dónde difieren más: en Seguridad, el jefe le puso 5 al finalista A y RR.HH., 3. ¿Qué escuchó cada uno?', 'Un promedio más alto no decide solo: revisa pretensión, fecha de ingreso y referencias.', 'Escribe la recomendación en dos líneas. Quien la lea en un año debe entender por qué se eligió a esa persona.') { $h.Range("B${k}:I$k").Merge(); $h.Range("B$k").Value2 = $x; $h.Range("B$k").WrapText = $true; $h.Range("B$k").IndentLevel = 1; $h.Rows.Item($k).RowHeight = 32; $k++ }

Add-Dudas @(
  ,@('Publicar el mismo aviso de la última vez.', 'Conversa quince minutos con quien pidió la vacante: el puesto pudo cambiar.', 'Un perfil viejo trae a las mismas personas que ya no sirven.')
  ,@('Pedir sexo, edad, foto o «buena presencia».', 'Describe lo que el puesto exige y se puede comprobar.', 'Ley 26772: no se discrimina en las ofertas de empleo.')
  ,@('Descartar a quien no contestó una llamada.', 'Escribe un mensaje con horario y cómo confirmar.', 'Mucha gente está trabajando cuando llamas.')
  ,@('Que el jefe entreviste sin guía.', 'Mismas preguntas para todos y puntaje por separado.', 'Evita preguntas que no corresponden y permite comparar.')
  ,@('Reenviar CV por WhatsApp.', 'Comparte una carpeta con acceso limitado a los preseleccionados.', 'Ley 29733: los CV son datos personales.')
  ,@('No responder a quien no quedó.', 'Un mensaje corto y honesto a toda persona entrevistada.', 'También es tu próxima lista de candidatos.')
  ,@('Dar por cerrado el proceso con la firma.', 'Pregunta cómo va a los 30 y a los 90 días.', 'Ahí se sabe si elegiste bien.'))
Save-Libro 'kit-de-seleccion'

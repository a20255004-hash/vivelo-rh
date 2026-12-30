// Biblioteca de documentos de VÍVELO RH (diciembre de 2026).
// Cada documento se explica en lenguaje simple, se muestra con un ejemplo realista (empresas ficticias)
// y, cuando existe, se puede descargar en Excel. Todo el texto es bilingüe: L(español, english).
// Normas: se citan solo las verificadas en las plantillas y en las fichas de Academia.

const L = (es, en) => ({ es, en });

export const TIPOS = {
  sst: { c: '#E4572E', ink: '#FFFFFF', n: L('Seguridad y salud', 'Safety & health') },
  planillas: { c: '#F2A900', ink: '#0F2A3D', n: L('Planillas y pagos', 'Payroll & pay') },
  personas: { c: '#2F6B3F', ink: '#FFFFFF', n: L('Personas y puestos', 'People & roles') },
  relaciones: { c: '#0F2A3D', ink: '#FFFFFF', n: L('Relaciones laborales', 'Labor relations') },
  logistica: { c: '#7CC6EA', ink: '#0F2A3D', n: L('Operación', 'Operations') },
};

export const DOCS = [
  /* ───────────── IPERC ───────────── */
  {
    id: 'iperc', tipo: 'sst', glos: 'IPERC', foto: 'foto3/checklist.webp',
    n: L('Matriz IPERC', 'IPERC matrix'),
    sig: L('Identificación de Peligros, Evaluación de Riesgos y Controles', 'Hazard Identification, Risk Assessment and Controls'),
    lead: L('El mapa de lo que puede salir mal en cada tarea, qué tan grave sería y qué se hace para evitarlo.', 'The map of what can go wrong in each task, how serious it would be, and what is done to prevent it.'),
    que: [
      L('Una matriz IPERC es una tabla donde la empresa anota, tarea por tarea, qué <b>peligros</b> existen (algo que puede dañar: una altura, un cable, el polvo), qué <b>riesgo</b> generan (la posibilidad de que ese daño ocurra: una caída, una descarga), cómo se <b>evalúa</b> ese riesgo (probabilidad × severidad) y qué <b>controles</b> se aplican para bajarlo.', 'An IPERC matrix is a table where the company lists, task by task, which <b>hazards</b> exist (something that can cause harm: a height, a cable, dust), which <b>risk</b> they create (the chance that harm happens: a fall, a shock), how that risk is <b>assessed</b> (likelihood × severity) and which <b>controls</b> are applied to reduce it.'),
      L('Un peligro y un riesgo no son lo mismo: <b>el peligro es la fuente</b> («trabajo a 3 metros de altura») y <b>el riesgo es lo que podría pasar</b> («caída a distinto nivel»). La matriz los separa para que las medidas apunten a lo correcto.', 'A hazard and a risk are not the same thing: <b>the hazard is the source</b> (“working at a height of 3 meters”) and <b>the risk is what could happen</b> (“fall to a lower level”). The matrix separates them so that the measures target the right thing.'),
    ],
    para: [
      L('Decidir qué se arregla primero: lo más grave sale en rojo y no se empieza el trabajo hasta bajarlo.', 'Decide what gets fixed first: the most serious items show in red and work does not start until they are reduced.'),
      L('Dar sustento al plan anual de SST, a las capacitaciones y a la compra de equipos de protección.', 'Support the annual OSH plan, the training and the purchase of protective equipment.'),
      L('Demostrar ante una inspección que la empresa identificó y controló sus riesgos.', 'Show an inspector that the company identified and controlled its risks.'),
    ],
    quien: L('Lo elabora el equipo de SST con los supervisores y trabajadores de cada área; lo aprueba la gerencia y lo revisa el Comité de SST. RR.HH. interviene en la capacitación y en los registros.', 'It is prepared by the OSH team with the supervisors and workers of each area; management approves it and the OSH Committee reviews it. HR takes part in the training and the records.'),
    cuando: L('Antes de iniciar una actividad nueva, cuando cambia un proceso o una máquina, después de un accidente y, como mínimo, una vez al año.', 'Before starting a new activity, when a process or machine changes, after an accident and, at least, once a year.'),
    partes: [
      ['Proceso / Tarea', L('Qué se hace y dónde. Cada tarea distinta tiene su fila.', 'What is done and where. Each different task has its own row.')],
      ['Peligro', L('La fuente de daño. Ej.: energía eléctrica, altura, polvo de sílice.', 'The source of harm. E.g.: electrical energy, height, silica dust.')],
      ['Riesgo', L('Lo que podría ocurrir. Ej.: contacto eléctrico, caída, enfermedad respiratoria.', 'What could happen. E.g.: electrical contact, fall, respiratory disease.')],
      ['Probabilidad', L('Suma de cuatro índices del 1 al 3: personas expuestas, procedimientos, capacitación y exposición. Da de 4 a 12.', 'Sum of four indexes from 1 to 3: people exposed, procedures, training and exposure. Gives 4 to 12.')],
      ['Severidad', L('Qué tan grave sería el daño: 1 ligero, 2 dañino, 3 extremadamente dañino.', 'How serious the harm would be: 1 slight, 2 harmful, 3 extremely harmful.')],
      ['Nivel de riesgo', L('Probabilidad × Severidad (de 4 a 36). Se pinta de color y define la prioridad.', 'Likelihood × Severity (4 to 36). It is color-coded and sets the priority.')],
      ['Controles', L('Medidas, de la más fuerte a la más débil: eliminar, sustituir, ingeniería, administrativas y, al final, equipos de protección.', 'Measures, from strongest to weakest: eliminate, substitute, engineering, administrative and, last, protective equipment.')],
    ],
    ejemplo: { tipo: 'iperc' },
    pasos: [
      [L('Lista las tareas', 'List the tasks'), L('Recorre la obra o el área con quienes hacen el trabajo y anota cada tarea: «encofrado de losa», «carga de cemento».', 'Walk the site or area with the people who do the work and list each task: “slab formwork”, “cement loading”.')],
      [L('Identifica peligros y riesgos', 'Identify hazards and risks'), L('Para cada tarea pregunta: ¿qué puede dañar a alguien? y ¿cómo sería el daño?', 'For each task ask: what could harm someone? and what would the harm look like?')],
      [L('Puntúa la probabilidad', 'Score the likelihood'), L('Asigna 1, 2 o 3 a personas expuestas, procedimientos, capacitación y exposición. Se suman.', 'Give 1, 2 or 3 to people exposed, procedures, training and exposure. They are added up.')],
      [L('Puntúa la severidad', 'Score the severity'), L('1, 2 o 3 según el peor daño razonable. Multiplica: ese es el nivel de riesgo.', '1, 2 or 3 according to the worst reasonable harm. Multiply: that is the risk level.')],
      [L('Define controles', 'Define controls'), L('Empieza por eliminar el peligro; si no se puede, sustituye, aísla, organiza el trabajo y, al final, entrega equipos de protección.', 'Start by eliminating the hazard; if you cannot, substitute, isolate, organize the work and, last, provide protective equipment.')],
      [L('Asigna responsable y revisa', 'Assign an owner and review'), L('Cada control tiene un responsable y una fecha. Se vuelve a evaluar después de aplicarlo.', 'Each control has an owner and a date. It is assessed again after being applied.')],
    ],
    errores: [
      L('Copiar la matriz de otra empresa sin recorrer las tareas reales.', 'Copying another company’s matrix without walking through the real tasks.'),
      L('Confundir peligro con riesgo y terminar con controles que no se relacionan.', 'Mixing up hazard and risk and ending with controls that do not match.'),
      L('Poner «usar casco» como único control, cuando se puede eliminar o aislar el peligro.', 'Putting “wear a helmet” as the only control when the hazard could be eliminated or isolated.'),
      L('Hacerla una sola vez y guardarla: debe actualizarse al menos una vez al año o cuando algo cambia.', 'Doing it once and filing it away: it must be updated at least once a year or when something changes.'),
    ],
    base: [
      ['Ley 29783', L('Ley de Seguridad y Salud en el Trabajo: art. 50 (jerarquía de medidas de control) y art. 57 (evaluación de riesgos, al menos una vez al año o cuando cambian las condiciones).', 'Occupational Safety and Health Law: art. 50 (hierarchy of control measures) and art. 57 (risk assessment, at least once a year or when conditions change).')],
      ['D.S. 005-2012-TR', L('Reglamento de la Ley 29783.', 'Regulations of Law 29783.')],
      ['R.M. 050-2013-TR', L('Formatos referenciales de los registros obligatorios del sistema de gestión de SST; su guía referencial define exposición y severidad.', 'Reference formats for the mandatory records of the OSH management system; its reference guide defines exposure and severity.')],
    ],
    xlsx: { archivo: 'assets/plantillas/matriz-iperc.xlsx', n: L('Matriz IPERC en Excel', 'IPERC matrix in Excel'), d: L('Catorce tareas evaluadas, mapa de riesgos, plan de acción y criterios de puntuación. Cambias las celdas amarillas y todo se recalcula.', 'Fourteen assessed tasks, a risk map, an action plan and scoring criteria. Change the yellow cells and everything recalculates.'), hojas: ['Empieza aquí', 'Matriz', 'Mapa de riesgos', 'Plan de acción', 'Criterios', 'Errores frecuentes'] },
    puestos: ['asistente-sst', 'supervisor-sst', 'generalista-campo'],
  },

  /* ───────────── Boleta de pago ───────────── */
  {
    id: 'boleta', tipo: 'planillas', glos: 'Boleta de pago', foto: 'foto/revisa.webp',
    n: L('Boleta de pago', 'Payslip'),
    sig: L('Comprobante mensual de remuneraciones', 'Monthly pay statement'),
    lead: L('El papel (o archivo) donde cada persona ve cuánto ganó, qué se le descontó y cuánto cobra.', 'The paper (or file) where each person sees how much they earned, what was deducted and what they take home.'),
    que: [
      L('La boleta de pago detalla, para un mes, los <b>ingresos</b> del trabajador (sueldo, asignación familiar, horas extra, bonos), sus <b>descuentos</b> (pensiones, renta de quinta categoría) y el <b>neto a pagar</b>. También muestra los <b>aportes del empleador</b>, como EsSalud, que no se descuentan.', 'The payslip details, for one month, the worker’s <b>earnings</b> (salary, family allowance, overtime, bonuses), their <b>deductions</b> (pension, fifth-category income tax) and the <b>net pay</b>. It also shows the <b>employer contributions</b>, such as EsSalud, which are not deducted.'),
      L('Tiene que coincidir con lo que se declaró en la planilla. Si una boleta dice una cosa y la PLAME otra, hay un problema.', 'It has to match what was declared in the payroll. If a payslip says one thing and the PLAME another, there is a problem.'),
    ],
    para: [
      L('Que la persona entienda su pago y pueda reclamar con datos.', 'So the person understands their pay and can claim with facts.'),
      L('Que la empresa pruebe que pagó y entregó la boleta (la carga de la prueba es del empleador).', 'So the company can prove it paid and delivered the payslip (the burden of proof is on the employer).'),
    ],
    quien: L('La prepara Planillas; la revisa el analista o jefe; la recibe cada trabajador.', 'Payroll prepares it; the analyst or manager reviews it; each worker receives it.'),
    cuando: L('Cada periodo de pago. Se entrega a más tardar el tercer día hábil siguiente a la fecha de pago, en papel o por medios electrónicos si hay acuerdo con el trabajador.', 'Every pay period. It is delivered no later than the third business day after the payment date, on paper or electronically if the worker agrees.'),
    partes: [
      ['Datos', L('Empleador (RUC), trabajador (documento, cargo, fecha de ingreso), régimen pensionario.', 'Employer (tax ID), worker (ID, position, hire date), pension system.')],
      ['Ingresos', L('Todo lo que gana: sueldo básico, asignación familiar, horas extra (25 % y 35 %), bonificaciones.', 'Everything earned: base salary, family allowance, overtime (25% and 35%), bonuses.')],
      ['Descuentos', L('Lo que se retiene al trabajador: ONP o AFP y renta de quinta categoría si corresponde.', 'What is withheld from the worker: ONP or AFP and fifth-category tax if it applies.')],
      ['Neto', L('Ingresos − descuentos: lo que llega a la cuenta.', 'Earnings − deductions: what reaches the account.')],
      ['Aportes del empleador', L('EsSalud (9 %), a cargo de la empresa; no baja el neto.', 'EsSalud (9%), paid by the company; it does not reduce net pay.')],
    ],
    ejemplo: {
      tipo: 'boleta', emp: L('Textiles del Sur S.A.C. (empresa ficticia)', 'Textiles del Sur S.A.C. (fictional company)'), per: L('Noviembre de 2026', 'November 2026'), quien: L('Rosa Quispe Mamani (ejemplo)', 'Rosa Quispe Mamani (example)'), cargo: L('Operaria de producción', 'Production operator'),
      ing: [[L('Sueldo básico', 'Base salary'), 1500], [L('Asignación familiar', 'Family allowance'), 123], [L('Horas extra al 25 % (6 h)', 'Overtime at 25% (6 h)'), 50.72], [L('Horas extra al 35 % (2 h)', 'Overtime at 35% (2 h)'), 18.26], [L('Bonificación por productividad', 'Productivity bonus'), 100]],
      des: [[L('AFP: aporte al fondo (10 %)', 'AFP: fund contribution (10%)'), 179.2], [L('AFP: comisión + seguro', 'AFP: fee + insurance'), 50.89]],
      apo: [[L('EsSalud (9 %)', 'EsSalud (9%)'), 161.28]],
    },
    pasos: [
      [L('Reúne las novedades', 'Gather the changes'), L('Asistencia, horas extra, faltas, licencias, ingresos y ceses.', 'Attendance, overtime, absences, leave, hires and exits.')],
      [L('Calcula ingresos', 'Calculate earnings'), L('Sueldo, asignación familiar (10 % de la RMV si hay hijos), horas extra con su valor hora.', 'Salary, family allowance (10% of the minimum wage if there are children), overtime at its hourly value.')],
      [L('Aplica descuentos', 'Apply deductions'), L('Sistema de pensiones y renta de quinta si el ingreso proyectado lo exige.', 'Pension system and fifth-category tax if projected income requires it.')],
      [L('Revisa y aprueba', 'Review and approve'), L('Otra persona verifica totales y casos especiales antes del pago.', 'Someone else checks totals and special cases before payment.')],
      [L('Entrega y conserva', 'Deliver and keep'), L('Entrega la boleta en el plazo y guarda el duplicado cinco años.', 'Deliver the payslip on time and keep the duplicate for five years.')],
    ],
    errores: [
      L('Mezclar conceptos remunerativos y no remunerativos sin explicarlos.', 'Mixing remunerative and non-remunerative items without explaining them.'),
      L('Olvidar la asignación familiar o calcular mal el valor hora de las horas extra.', 'Forgetting the family allowance or miscalculating the overtime hourly value.'),
      L('No guardar constancia de entrega: si hay un reclamo, la prueba es de la empresa.', 'Not keeping proof of delivery: if there is a claim, the burden is on the company.'),
    ],
    base: [
      ['D.S. 001-98-TR', L('Arts. 13, 14 (contenido), 19 (entrega a más tardar el tercer día hábil), 20 (la firma no implica renunciar a lo que falte), 21 (conservar cinco años).', 'Arts. 13, 14 (content), 19 (delivery no later than the third business day), 20 (the signature does not waive missing amounts), 21 (keep for five years).')],
      ['Ley 25129', L('Asignación familiar: 10 % de la remuneración mínima vital.', 'Family allowance: 10% of the minimum wage.')],
      ['Ley 26790, art. 6', L('EsSalud: 9 % a cargo del empleador.', 'EsSalud: 9% paid by the employer.')],
    ],
    xlsx: { archivo: 'assets/plantillas/boleta-de-pago.xlsx', n: L('Boleta y cálculo de remuneración', 'Payslip and pay calculation'), d: L('Calculadora de neto y EsSalud, planilla de 10 trabajadores con casos distintos y una boleta que cambia al elegir el nombre.', 'Net pay and EsSalud calculator, a 10-person payroll with different cases and a payslip that changes with the name you pick.'), hojas: ['Empieza aquí', 'Calculadora', 'Planilla', 'Boleta', 'Errores frecuentes'] },
    puestos: ['asistente-personal', 'asistente-planillas', 'analista-planillas'],
  },

  /* ───────────── Liquidación ───────────── */
  {
    id: 'liquidacion', tipo: 'planillas', glos: 'Liquidación', foto: 'foto2/acuerdo-manos.webp',
    n: L('Liquidación de beneficios sociales', 'Final settlement'),
    sig: L('Lo que se paga al terminar el vínculo laboral', 'What is paid when employment ends'),
    lead: L('La cuenta final: todo lo que la empresa debe pagar cuando alguien se va.', 'The final account: everything the company must pay when someone leaves.'),
    que: [
      L('Es el cálculo de lo que se le debe a una persona cuando termina su vínculo: la <b>CTS trunca</b>, la <b>gratificación trunca</b> con su bonificación extraordinaria, las <b>vacaciones truncas</b> (y las vencidas, si las hubiera) y, según el caso, otros conceptos. «Trunco» significa que el periodo quedó incompleto y se paga en proporción a los meses y días trabajados.', 'It is the calculation of what a person is owed when their employment ends: the <b>pro-rata CTS</b>, the <b>pro-rata bonus</b> with its extraordinary bonus, the <b>pro-rata vacation</b> (and unused past vacation, if any) and, depending on the case, other items. “Pro-rata” means the period was left incomplete and is paid in proportion to the months and days worked.'),
    ],
    para: [
      L('Cerrar el vínculo con todo pagado y documentado, y evitar demandas.', 'Close the employment with everything paid and documented, and avoid lawsuits.'),
      L('Que la persona entienda cómo se llegó a cada monto.', 'So the person understands how each amount was reached.'),
    ],
    quien: L('Lo calcula Planillas o Relaciones Laborales; lo revisa el jefe de RR.HH.; lo firma el trabajador.', 'Payroll or Labor Relations calculates it; the HR manager reviews it; the worker signs it.'),
    cuando: L('Al cese, por renuncia, término de contrato, despido u otra causa. La CTS trunca se paga dentro de las 48 horas del cese.', 'At separation, by resignation, contract end, dismissal or another cause. The pro-rata CTS is paid within 48 hours of separation.'),
    partes: [
      ['Remuneración computable', L('La base de cálculo: sueldo, asignación familiar y promedio de variables regulares; para la CTS se suma un sexto de la última gratificación.', 'The calculation base: salary, family allowance and the average of regular variable pay; for CTS one sixth of the last bonus is added.')],
      ['Tiempo computable', L('Meses completos y días adicionales de cada concepto.', 'Complete months and extra days for each item.')],
      ['Conceptos', L('Gratificación trunca (1/6 por mes completo), CTS trunca, vacaciones truncas y, si corresponde, vencidas e indemnización vacacional.', 'Pro-rata bonus (1/6 per complete month), pro-rata CTS, pro-rata vacation and, if applicable, unused vacation and vacation indemnity.')],
      ['Descuentos', L('Aportes de pensiones sobre las vacaciones y la renta de quinta, según proyección.', 'Pension contributions on vacation pay and fifth-category tax, per projection.')],
    ],
    ejemplo: {
      tipo: 'tabla', t: L('Caso: Rosa Quispe, renuncia el 10 de setiembre de 2026 (ingresó el 1 de febrero de 2025)', 'Case: Rosa Quispe resigns on September 10, 2026 (joined on February 1, 2025)'),
      cols: [L('Concepto', 'Item'), L('Cómo se calcula', 'How it is calculated'), L('Monto (S/)', 'Amount (S/)')],
      filas: [
        [L('Gratificación trunca', 'Pro-rata bonus'), L('1/6 de S/ 1,623 por 2 meses completos (julio y agosto)', '1/6 of S/ 1,623 × 2 complete months (July and August)'), '541.00'],
        [L('Bonificación extraordinaria (9 %)', 'Extraordinary bonus (9%)'), L('9 % de la gratificación trunca', '9% of the pro-rata bonus'), '48.69'],
        [L('CTS trunca', 'Pro-rata CTS'), L('Dozavos y treintavos; 4 meses y 10 días', 'Twelfths and thirtieths; 4 months and 10 days'), '683.76'],
        [L('Vacaciones truncas', 'Pro-rata vacation'), L('7 meses y 10 días del récord en curso', '7 months and 10 days of the current vacation year'), '991.83'],
        [L('Total bruto', 'Gross total'), '', '2,265.28'],
        [L('Descuento de pensiones (13 % sobre vacaciones)', 'Pension deduction (13% on vacation pay)'), '', '−128.94'],
        [L('Neto a pagar (antes de renta de quinta)', 'Net pay (before fifth-category tax)'), '', '2,136.34'],
      ],
      enf: [4, 6],
    },
    pasos: [
      [L('Fija fechas', 'Set the dates'), L('Ingreso, cese y el último depósito de CTS.', 'Hire date, separation date and the last CTS deposit.')],
      [L('Determina la remuneración computable', 'Determine the computable pay'), L('Sueldo, asignación familiar y promedios; suma el sexto de la última gratificación para la CTS.', 'Salary, family allowance and averages; add one sixth of the last bonus for the CTS.')],
      [L('Cuenta meses y días', 'Count months and days'), L('Solo cuentan los meses completos; los días sobrantes se pagan en treintavos.', 'Only complete months count; leftover days are paid in thirtieths.')],
      [L('Calcula cada concepto', 'Calculate each item'), L('Con las fórmulas de cada ley (ver base legal).', 'With each law’s formulas (see legal basis).')],
      [L('Descuenta y entrega', 'Deduct and deliver'), L('Aplica descuentos, paga, entrega el certificado de trabajo y da de baja en T-Registro.', 'Apply deductions, pay, hand over the work certificate and file the exit in T-Registro.')],
    ],
    errores: [
      L('Contar meses incompletos como completos (o al revés).', 'Counting incomplete months as complete (or the opposite).'),
      L('Olvidar el sexto de la gratificación en la base de la CTS.', 'Forgetting the sixth of the bonus in the CTS base.'),
      L('Pagar tarde: la CTS trunca vence a las 48 horas del cese.', 'Paying late: the pro-rata CTS is due 48 hours after separation.'),
    ],
    base: [
      ['D.S. 001-97-TR', L('TUO de la Ley de CTS: art. 3 (pago a las 48 horas), art. 18 y 21 (base y dozavos).', 'Consolidated CTS Law: art. 3 (payment within 48 hours), arts. 18 and 21 (base and twelfths).')],
      ['Ley 27735', L('Gratificaciones de julio y diciembre; un sexto por mes completo.', 'July and December bonuses; one sixth per complete month.')],
      ['Ley 30334', L('Bonificación extraordinaria (9 %, o 6.75 % con EPS).', 'Extraordinary bonus (9%, or 6.75% with a private health plan).')],
      ['D.Leg. 713', L('Vacaciones: art. 22 (truncas) y art. 23 (vencidas e indemnización).', 'Vacation: art. 22 (pro-rata) and art. 23 (unused and indemnity).')],
    ],
    xlsx: { archivo: 'assets/plantillas/liquidacion.xlsx', n: L('Liquidación en Excel', 'Final settlement in Excel'), d: L('CTS, gratificación y vacaciones truncas, cinco salidas comparadas y la lista de lo que se entrega el último día.', 'Pro-rata CTS, bonus and vacation, five exits compared and a list of what is handed over on the last day.'), hojas: ['Empieza aquí', 'Calculadora', 'Cinco salidas', 'Lista de salida', 'Errores frecuentes'] },
    puestos: ['analista-relaciones', 'jefe-relaciones-laborales', 'analista-planillas'],
  },

  /* ───────────── Gratificación y CTS ───────────── */
  {
    id: 'grati', tipo: 'planillas', glos: 'Gratificación', foto: 'cargos/analista-compensaciones.webp',
    n: L('Gratificación y CTS', 'Bonus and CTS'),
    sig: L('Cálculo semestral de los beneficios de julio, diciembre, mayo y noviembre', 'Half-year calculation of the July, December, May and November benefits'),
    lead: L('Dos pagos que se repiten dos veces al año y que casi todo trabajador recibe: ¿cómo se calculan?', 'Two payments that repeat twice a year and that almost every worker receives: how are they calculated?'),
    que: [
      L('La <b>gratificación</b> es un pago extra en julio y diciembre: una remuneración por semestre completo (proporcional si faltan meses). Además se paga una <b>bonificación extraordinaria</b> del 9 %. La <b>CTS</b> (compensación por tiempo de servicios) se deposita en mayo y noviembre en la cuenta del trabajador, como un fondo para cuando termine el vínculo.', 'The <b>bonus</b> (“gratificación”) is an extra payment in July and December: one month’s pay per full half-year (pro-rata if months are missing). An <b>extraordinary bonus</b> of 9% is also paid. The <b>CTS</b> (compensation for time of service) is deposited in May and November into the worker’s account, as a fund for when employment ends.'),
    ],
    para: [L('Presupuestar el costo semestral de personas.', 'Budget the half-year people cost.'), L('Pagar y depositar a tiempo, sin recargos ni reclamos.', 'Pay and deposit on time, without surcharges or claims.')],
    quien: L('Planillas y Compensaciones; Tesorería hace el pago o el depósito.', 'Payroll and Compensation; Treasury makes the payment or deposit.'),
    cuando: L('Gratificación: julio y diciembre. CTS: depósito en mayo y noviembre.', 'Bonus: July and December. CTS: deposited in May and November.'),
    partes: [
      ['Remuneración computable', L('Sueldo + asignación familiar + promedio de variables regulares.', 'Salary + family allowance + average of regular variable pay.')],
      ['Gratificación', L('Una remuneración si se trabajó el semestre completo; si no, 1/6 por mes completo.', 'One month’s pay if the full half-year was worked; otherwise 1/6 per complete month.')],
      ['Bonificación extraordinaria', L('9 % de la gratificación (6.75 % con EPS).', '9% of the bonus (6.75% with a private health plan).')],
      ['CTS', L('Remuneración + 1/6 de la gratificación; un dozavo por mes completo y 1/30 de dozavo por día.', 'Pay + 1/6 of the bonus; one twelfth per complete month and 1/30 of a twelfth per day.')],
    ],
    ejemplo: {
      tipo: 'tabla', t: L('Caso: sueldo S/ 1,500 con asignación familiar, semestre completo', 'Case: S/ 1,500 salary with family allowance, full half-year'),
      cols: [L('Concepto', 'Item'), L('Cómo se calcula', 'How it is calculated'), L('Monto (S/)', 'Amount (S/)')],
      filas: [
        [L('Remuneración computable', 'Computable pay'), L('1,500 + 123 de asignación familiar', '1,500 + 123 family allowance'), '1,623.00'],
        [L('Gratificación', 'Bonus'), L('Una remuneración (6 meses completos)', 'One month’s pay (6 complete months)'), '1,623.00'],
        [L('Bonificación extraordinaria (9 %)', 'Extraordinary bonus (9%)'), L('9 % de la gratificación', '9% of the bonus'), '146.07'],
        [L('Total gratificación', 'Total bonus'), '', '1,769.07'],
        [L('Sexto de la gratificación', 'One sixth of the bonus'), L('1,623 ÷ 6', '1,623 ÷ 6'), '270.50'],
        [L('Remuneración computable para CTS', 'Computable pay for CTS'), L('1,623 + 270.50', '1,623 + 270.50'), '1,893.50'],
        [L('CTS a depositar (6 meses)', 'CTS to deposit (6 months)'), L('1,893.50 × 6 ÷ 12', '1,893.50 × 6 ÷ 12'), '946.75'],
      ],
      enf: [3, 6],
    },
    pasos: [
      [L('Cuenta meses completos', 'Count complete months'), L('Del semestre de la gratificación o del periodo de la CTS.', 'Of the bonus half-year or the CTS period.')],
      [L('Arma la base', 'Build the base'), L('Sueldo, asignación y promedio de variables regulares.', 'Salary, allowance and average of regular variable pay.')],
      [L('Calcula', 'Calculate'), L('Gratificación, bonificación y luego CTS con el sexto.', 'Bonus, extra bonus and then CTS with the sixth.')],
      [L('Paga o deposita en plazo', 'Pay or deposit on time'), L('Gratificación hasta el 15 de julio y el 15 de diciembre; CTS hasta el 15 de mayo y el 15 de noviembre.', 'Bonus by July 15 and December 15; CTS by May 15 and November 15.')],
    ],
    errores: [
      L('Excluir la asignación familiar de la base.', 'Leaving the family allowance out of the base.'),
      L('Calcular la CTS sin sumar el sexto de la gratificación.', 'Calculating the CTS without adding the sixth of the bonus.'),
      L('Contar meses incompletos como completos.', 'Counting incomplete months as complete.'),
    ],
    base: [
      ['Ley 27735', L('Gratificaciones de julio y diciembre.', 'July and December bonuses.')],
      ['Ley 30334', L('Bonificación extraordinaria y reglas de la CTS.', 'Extraordinary bonus and CTS rules.')],
      ['D.S. 001-97-TR', L('TUO de la Ley de CTS: arts. 18 y 21.', 'Consolidated CTS Law: arts. 18 and 21.')],
    ],
    xlsx: { archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', n: L('Gratificación y CTS en Excel', 'Bonus and CTS in Excel'), d: L('Calculadora con bonificación extraordinaria, ocho casos resueltos y calendario de pagos.', 'Calculator with the extraordinary bonus, eight solved cases and a payment calendar.'), hojas: ['Empieza aquí', 'Calculadora', 'Ocho casos', 'Calendario', 'Errores frecuentes'] },
    puestos: ['asistente-planillas', 'analista-compensaciones', 'generalista'],
  },

  /* ───────────── Perfil del puesto ───────────── */
  {
    id: 'perfil', tipo: 'personas', glos: 'Perfil del puesto', foto: 'foto/mesa-papeles.webp',
    n: L('Perfil del puesto y misión', 'Job profile and mission'),
    sig: L('Para qué existe un puesto y qué necesita quien lo ocupe', 'Why a position exists and what its holder needs'),
    lead: L('La base de todo: del aviso a la evaluación y al sueldo. Sin perfil, cada quien busca algo distinto.', 'The foundation of everything: from the job ad to the evaluation and the salary. Without a profile, everyone looks for something different.'),
    que: [
      L('El perfil del puesto describe <b>para qué existe</b> un puesto (su <b>misión</b>, una sola frase), <b>qué hace</b> (de 5 a 7 funciones con resultado), <b>qué requiere</b> (formación, experiencia, conocimientos) y <b>qué competencias</b> se necesitan, descritas como conductas que se pueden observar.', 'The job profile describes <b>why a position exists</b> (its <b>mission</b>, a single sentence), <b>what it does</b> (5 to 7 duties with a result), <b>what it requires</b> (education, experience, knowledge) and <b>which competencies</b> are needed, described as observable behaviors.'),
    ],
    para: [
      L('Redactar avisos claros y evaluar a todos con el mismo criterio.', 'Write clear job ads and assess everyone with the same criteria.'),
      L('Ubicar el puesto en una banda salarial justa.', 'Place the position in a fair salary band.'),
      L('Evitar requisitos discriminatorios.', 'Avoid discriminatory requirements.'),
    ],
    quien: L('Lo redacta RR.HH. junto con el jefe del puesto y con quien lo ocupa; lo aprueba la gerencia.', 'HR writes it together with the position’s manager and the person who holds it; management approves it.'),
    cuando: L('Antes de abrir una vacante, al crear un puesto y cada vez que sus funciones cambian.', 'Before opening a vacancy, when creating a position and whenever its duties change.'),
    partes: [
      ['Misión', L('Una frase: «Asegurar que el almacén reciba, guarde y despache a tiempo y sin pérdidas.»', 'One sentence: “Make sure the warehouse receives, stores and dispatches on time and without losses.”')],
      ['Funciones', L('Entre 5 y 7, cada una con verbo y resultado medible.', 'Between 5 and 7, each with a verb and a measurable result.')],
      ['Requisitos', L('Formación, experiencia y conocimientos que se puedan comprobar.', 'Education, experience and knowledge that can be verified.')],
      ['Competencias', L('Conductas observables con su nivel, no adjetivos sueltos.', 'Observable behaviors with their level, not loose adjectives.')],
      ['Condiciones', L('Lugar, horario, contrato y banda salarial.', 'Location, schedule, contract and salary band.')],
    ],
    ejemplo: {
      tipo: 'ficha', t: L('Supervisor/a de Almacén · Distribuidora Andina S.A.C. (ficticia)', 'Warehouse Supervisor · Distribuidora Andina S.A.C. (fictional)'),
      sec: [
        [L('Misión', 'Mission'), [L('Asegurar que el almacén reciba, guarde y despache a tiempo y sin pérdidas, cuidando la seguridad de su equipo.', 'Make sure the warehouse receives, stores and dispatches on time and without losses, protecting the safety of its team.')]],
        [L('Funciones (6)', 'Duties (6)'), [L('Programar la recepción y el despacho diario → 100 % de pedidos despachados en el día', 'Schedule daily receiving and dispatch → 100% of orders shipped the same day'), L('Controlar el inventario con conteos cíclicos → exactitud ≥ 98 %', 'Control inventory with cycle counts → accuracy ≥ 98%'), L('Supervisar montacargas y equipos de protección → cero accidentes con tiempo perdido', 'Supervise forklifts and protective equipment → zero lost-time accidents')]],
        [L('Requisitos', 'Requirements'), [L('Técnica o universitaria en Logística o afín', 'Technical or university degree in Logistics or similar'), L('3 años en almacenes, 1 supervisando personal', '3 years in warehouses, 1 supervising staff')]],
        [L('Competencias', 'Competencies'), [L('Liderazgo de equipos operativos (nivel 3): reparte tareas y corrige en el momento', 'Leadership of operational teams (level 3): assigns tasks and corrects on the spot'), L('Cultura de seguridad (nivel 4): detiene una tarea sin condiciones seguras', 'Safety culture (level 4): stops a task if conditions are unsafe')]],
        [L('Condiciones', 'Conditions'), [L('Ate (Lima) · turnos rotativos · S/ 3,200 a S/ 3,900', 'Ate (Lima) · rotating shifts · S/ 3,200 to S/ 3,900')]],
      ],
    },
    pasos: [
      [L('Escribe la misión', 'Write the mission'), L('Una frase con para qué existe y qué resultado aporta.', 'One sentence with why it exists and what result it brings.')],
      [L('Lista de 5 a 7 funciones', 'List 5 to 7 duties'), L('Cada una con verbo y resultado; si pasan de 7, agrúpalas.', 'Each with a verb and a result; if there are more than 7, group them.')],
      [L('Define requisitos verificables', 'Define verifiable requirements'), L('Si no puedes comprobarlo, probablemente sobra.', 'If you cannot verify it, it probably is not needed.')],
      [L('Describe competencias con conductas', 'Describe competencies with behaviors'), L('«Liderazgo» se vuelve «reparte tareas y corrige en el momento».', '“Leadership” becomes “assigns tasks and corrects on the spot”.')],
      [L('Revisa que no discrimine', 'Check that it does not discriminate'), L('Fuera sexo, edad, estado civil o «buena presencia».', 'Remove sex, age, marital status or “good looks”.')],
    ],
    errores: [
      L('Copiar el perfil de hace años: uno de 2023 pedía «sexo: masculino».', 'Copying an old profile: one from 2023 asked for “sex: male”.'),
      L('Pedir 15 requisitos de los cuales 10 no se relacionan con una función.', 'Asking for 15 requirements, 10 of which are unrelated to any duty.'),
      L('Competencias vacías como «proactivo» sin conductas.', 'Empty competencies like “proactive” without behaviors.'),
    ],
    base: [
      ['Ley 26772', L('Prohíbe ofertas de empleo con requisitos que alteren la igualdad de oportunidades.', 'Prohibits job offers with requirements that alter equal opportunity.')],
      ['Ley 30709', L('Prohíbe la discriminación remunerativa entre mujeres y hombres.', 'Prohibits pay discrimination between women and men.')],
    ],
    xlsx: { archivo: 'assets/plantillas/perfil-del-puesto.xlsx', n: L('Perfil del puesto en Excel', 'Job profile in Excel'), d: L('Dos ejemplos completos (almacén y clínica), una hoja en blanco y ocho preguntas para no discriminar.', 'Two full examples (warehouse and clinic), a blank sheet and eight questions to avoid discrimination.'), hojas: ['Empieza aquí', 'Almacén', 'Clínica', 'En blanco', 'Revisión', 'Errores frecuentes'] },
    puestos: ['analista-seleccion', 'generalista', 'analista-compensaciones'],
  },

  /* ───────────── Legajo ───────────── */
  {
    id: 'legajo', tipo: 'personas', glos: 'Legajo', foto: 'foto2/revisan.webp',
    n: L('Legajo del trabajador', 'Employee file'),
    sig: L('La carpeta de cada persona, de su ingreso a su salida', 'Each person’s folder, from entry to exit'),
    lead: L('Una carpeta (física o digital) donde está todo lo que respalda la relación laboral.', 'A folder (physical or digital) holding everything that backs the employment relationship.'),
    que: [
      L('El legajo reúne los documentos de cada trabajador en tres etapas: <b>ingreso</b> (DNI, contrato, examen médico, inducción de SST, alta en T-Registro), <b>durante</b> el vínculo (evaluaciones, capacitaciones, vacaciones, licencias, sanciones) y <b>salida</b> (carta de renuncia, liquidación, certificado de trabajo).', 'The file gathers each worker’s documents in three stages: <b>entry</b> (ID, contract, medical exam, OSH induction, T-Registro registration), <b>during</b> employment (evaluations, training, vacation, leave, sanctions) and <b>exit</b> (resignation letter, settlement, work certificate).'),
      L('Contiene datos personales: debe tener acceso restringido.', 'It contains personal data: access must be restricted.'),
    ],
    para: [L('Probar con documentos lo que se acordó y se pagó.', 'Prove with documents what was agreed and paid.'), L('Responder rápido a una inspección o a un reclamo.', 'Respond quickly to an inspection or a claim.'), L('Detectar vencimientos (examen médico, contratos temporales, periodo de prueba).', 'Detect expirations (medical exam, temporary contracts, probation period).')],
    quien: L('Lo custodia el área de Administración de Personal o RR.HH.', 'Personnel Administration or HR keeps it.'),
    cuando: L('Se abre el día del ingreso, se actualiza durante todo el vínculo y se cierra al cese.', 'It opens on the hiring day, is updated throughout employment and closes at separation.'),
    partes: [
      ['Ingreso', L('DNI, contrato, hoja de vida, examen médico, inducción de SST, entrega de equipos, alta en T-Registro, elección de pensiones.', 'ID, contract, resume, medical exam, OSH induction, equipment delivery, T-Registro registration, pension choice.')],
      ['Durante', L('Evaluaciones, constancias de capacitación, vacaciones, descansos médicos, memorandos con cargo de recepción.', 'Evaluations, training certificates, vacation, medical leave, memos with acknowledgment of receipt.')],
      ['Salida', L('Carta de renuncia o cese, liquidación firmada, certificado de trabajo, baja en T-Registro.', 'Resignation or termination letter, signed settlement, work certificate, T-Registro exit.')],
    ],
    ejemplo: {
      tipo: 'tabla', t: L('Legajo de Rosa Mamani · Hilandería Andina S.A. (ficticia)', 'File of Rosa Mamani · Hilandería Andina S.A. (fictional)'),
      cols: [L('Documento', 'Document'), L('Etapa', 'Stage'), L('Estado', 'Status')],
      filas: [
        [L('Contrato de trabajo firmado', 'Signed employment contract'), L('Ingreso', 'Entry'), 'ok:' + 'Entregado|Delivered'],
        [L('Examen médico de ingreso (vence 02/03/2027)', 'Entry medical exam (expires 03/02/2027)'), L('Ingreso', 'Entry'), 'ok:Entregado|Delivered'],
        [L('Declaración de derechohabientes', 'Dependents declaration'), L('Ingreso', 'Entry'), 'mid:Pendiente|Pending'],
        [L('Evaluación del periodo de prueba', 'Probation period evaluation'), L('Durante', 'During'), 'bad:Vencido|Overdue'],
        [L('Liquidación firmada', 'Signed settlement'), L('Salida', 'Exit'), 'na:No aplica|N/A'],
      ],
    },
    pasos: [
      [L('Define la lista mínima', 'Define the minimum list'), L('Solo lo que la ley o el puesto exigen: no guardes de más.', 'Only what the law or the position requires: do not over-collect.')],
      [L('Abre el legajo el día 1', 'Open the file on day 1'), L('Con los documentos de ingreso y el alta en T-Registro.', 'With the entry documents and the T-Registro registration.')],
      [L('Controla vencimientos', 'Track expirations'), L('Examen médico, contratos a plazo fijo, periodo de prueba.', 'Medical exam, fixed-term contracts, probation period.')],
      [L('Protege el acceso', 'Protect access'), L('Llave, clave o permisos: solo personal autorizado.', 'Key, password or permissions: authorized staff only.')],
      [L('Cierra al cese', 'Close at separation'), L('Con liquidación, certificado y baja.', 'With settlement, certificate and exit registration.')],
    ],
    errores: [
      L('Guardar documentos médicos o personales que el puesto no necesita.', 'Keeping medical or personal documents the position does not need.'),
      L('No registrar la fecha de vencimiento del examen médico.', 'Not recording the medical exam expiration date.'),
      L('Archivos sueltos en cajas sin índice: nadie encuentra nada.', 'Loose files in boxes without an index: nobody finds anything.'),
    ],
    base: [
      ['Ley 29733', L('Protección de datos personales: custodia y acceso restringido.', 'Personal data protection: custody and restricted access.')],
      ['Ley 29783', L('SST: inducción y examen médico ocupacional.', 'OSH: induction and occupational medical exam.')],
    ],
    xlsx: { archivo: 'assets/plantillas/legajo-del-trabajador.xlsx', n: L('Lista de control del legajo', 'File checklist'), d: L('Veinte documentos por etapa con alertas de vencimiento, un tablero de diez personas y lo que no se debe guardar.', 'Twenty documents by stage with expiry alerts, a ten-person dashboard and what should not be kept.'), hojas: ['Empieza aquí', 'Legajo', 'Tablero', 'Qué no guardar', 'Errores frecuentes'] },
    puestos: ['asistente-personal', 'asistente-rrhh', 'generalista'],
  },

  /* ───────────── PLAME ───────────── */
  {
    id: 'plame', tipo: 'planillas', glos: 'PLAME', foto: 'foto/supervisa.webp',
    n: L('PLAME y cierre de planilla', 'PLAME and payroll close'),
    sig: L('Planilla Mensual de Pagos: la declaración a SUNAT', 'Monthly Payroll Report: the declaration to the tax authority'),
    lead: L('Antes de declarar, una lista de verificación: así se evitan multas y descuadres.', 'Before declaring, a checklist: that is how fines and mismatches are avoided.'),
    que: [
      L('La Planilla Electrónica tiene dos partes: el <b>T-Registro</b> (quién trabaja en la empresa) y la <b>PLAME</b> (cuánto se pagó, qué se descontó y qué aportes corresponden cada mes). La PLAME se declara a SUNAT todos los meses según el cronograma de vencimientos, que depende del último dígito del RUC.', 'The Electronic Payroll has two parts: the <b>T-Registro</b> (who works at the company) and the <b>PLAME</b> (how much was paid, what was deducted and which contributions apply each month). The PLAME is declared to the tax authority every month according to the due-date schedule, which depends on the last digit of the tax ID (RUC).'),
    ],
    para: [L('Cumplir con la declaración y evitar multas.', 'Comply with the declaration and avoid fines.'), L('Asegurar que lo declarado coincida con las boletas y los pagos.', 'Ensure that what is declared matches the payslips and payments.')],
    quien: L('Planillas (analista o contador); Tesorería paga lo que corresponde.', 'Payroll (analyst or accountant); Treasury pays what is due.'),
    cuando: L('Cada mes, en la fecha que indica el cronograma de SUNAT para tu último dígito de RUC.', 'Every month, on the date the tax authority’s schedule gives for your last RUC digit.'),
    partes: [
      ['T-Registro', L('Alta dentro del día de ingreso; modificaciones y baja en sus plazos.', 'Registration within the hiring day; changes and exits within their deadlines.')],
      ['PLAME', L('Días laborados, horas extra, ingresos, descuentos, tributos y aportes del mes.', 'Days worked, overtime, earnings, deductions, taxes and contributions of the month.')],
      ['Conciliación', L('Comparar planilla, boletas, PLAME y pagos: la diferencia debe ser cero.', 'Compare payroll, payslips, PLAME and payments: the difference must be zero.')],
    ],
    ejemplo: {
      tipo: 'tabla', t: L('Cierre de noviembre 2026 · Comercial Inti S.A.C. (ficticia)', 'November 2026 close · Comercial Inti S.A.C. (fictional)'),
      cols: [L('Verificación', 'Check'), L('Responsable', 'Owner'), L('Estado', 'Status')],
      filas: [
        [L('Altas y bajas en T-Registro', 'Registrations and exits in T-Registro'), L('Asistente de planillas', 'Payroll assistant'), 'ok:Hecho|Done'],
        [L('Horas extra autorizadas y valorizadas', 'Authorized, valued overtime'), L('Analista de planillas', 'Payroll analyst'), 'ok:Hecho|Done'],
        [L('Variaciones de sueldo y asignación familiar', 'Salary and family allowance changes'), L('Analista de planillas', 'Payroll analyst'), 'mid:Pendiente|Pending'],
        [L('Neto conciliado con tesorería', 'Net pay reconciled with treasury'), L('Contabilidad', 'Accounting'), 'mid:Pendiente|Pending'],
        [L('PLAME presentada en plazo', 'PLAME filed on time'), L('Analista de planillas', 'Payroll analyst'), 'mid:Pendiente|Pending'],
      ],
    },
    pasos: [
      [L('Cierra novedades', 'Close changes'), L('Altas, bajas, asistencia, horas extra, descansos médicos y vacaciones.', 'Hires, exits, attendance, overtime, medical leave and vacation.')],
      [L('Calcula y concilia', 'Calculate and reconcile'), L('Planilla contra boletas y tesorería.', 'Payroll against payslips and treasury.')],
      [L('Genera y valida la PLAME', 'Generate and validate the PLAME'), L('Corrige los errores que marque el validador antes de enviar.', 'Fix the errors the validator flags before sending.')],
      [L('Presenta y paga', 'File and pay'), L('Dentro del plazo del cronograma; guarda las constancias.', 'Within the schedule’s deadline; keep the receipts.')],
    ],
    errores: [
      L('Declarar sin conciliar con las boletas.', 'Declaring without reconciling with the payslips.'),
      L('Dar de alta tarde en T-Registro a quien ya está trabajando.', 'Registering late in T-Registro someone who is already working.'),
      L('No guardar la constancia de presentación.', 'Not keeping the filing receipt.'),
    ],
    base: [
      ['D.S. 018-2007-TR', L('Planilla Electrónica: T-Registro y PLAME.', 'Electronic Payroll: T-Registro and PLAME.')],
      ['SUNAT', L('Cronograma de vencimientos mensuales según el último dígito del RUC.', 'Monthly due-date schedule by last RUC digit.')],
    ],
    xlsx: { archivo: 'assets/plantillas/cierre-de-planilla.xlsx', n: L('Lista de cierre y conciliación', 'Close checklist and reconciliation'), d: L('Catorce pasos con responsable, variaciones de sueldo de un mes a otro y conciliación con la PLAME.', 'Fourteen steps with an owner, month-to-month pay changes and a PLAME reconciliation.'), hojas: ['Empieza aquí', 'Lista de cierre', 'Variaciones', 'Conciliación', 'Errores frecuentes'] },
    puestos: ['asistente-personal', 'asistente-planillas', 'analista-planillas'],
  },

  /* ───────────── Pliego de reclamos ───────────── */
  {
    id: 'pliego', tipo: 'relaciones', glos: 'Pliego de reclamos', foto: 'foto2/tension.webp',
    n: L('Pliego de reclamos', 'List of union demands'),
    sig: L('Los pedidos del sindicato al iniciar una negociación colectiva', 'The union’s requests when a collective bargaining starts'),
    lead: L('Antes de sentarse a negociar, la empresa costea cada pedido y decide qué ofrecer.', 'Before sitting down to negotiate, the company costs each request and decides what to offer.'),
    que: [
      L('El pliego es el documento con el que el sindicato presenta sus <b>peticiones</b> (aumentos, bonos, condiciones de trabajo) a la empresa. Abre la negociación colectiva, que puede cerrar en un convenio. Para la empresa, el trabajo de RR.HH. es <b>costear cada petición</b>, separar lo económico de lo no económico y preparar contrapropuestas.', 'The list of demands is the document with which the union presents its <b>requests</b> (raises, bonuses, working conditions) to the company. It opens the collective bargaining, which can end in an agreement. For the company, HR’s job is to <b>cost each request</b>, separate the economic from the non-economic and prepare counterproposals.'),
    ],
    para: [L('Negociar con cifras y no con intuición.', 'Negotiate with numbers, not instinct.'), L('Ordenar las peticiones por prioridad y por costo.', 'Order the requests by priority and cost.')],
    quien: L('Relaciones Laborales con el abogado laboralista, Finanzas y la gerencia.', 'Labor Relations with the labor lawyer, Finance and management.'),
    cuando: L('Al recibir el pliego y durante toda la negociación.', 'When the list is received and throughout the negotiation.'),
    partes: [
      ['Petición', L('Lo que pide el sindicato, tal cual.', 'What the union asks for, as written.')],
      ['Costo anual', L('Monto × veces al año × trabajadores comprendidos.', 'Amount × times per year × covered workers.')],
      ['Postura', L('Aceptable, negociable o a revisar, con la razón.', 'Acceptable, negotiable or to review, with the reason.')],
      ['Contrapropuesta', L('Lo que la empresa ofrece a cambio.', 'What the company offers in return.')],
    ],
    ejemplo: {
      tipo: 'tabla', t: L('Cooperativa Valle Verde (ficticia) · 300 trabajadores', 'Valle Verde Cooperative (fictional) · 300 workers'),
      cols: [L('Petición', 'Request'), L('Costo anual (S/)', 'Annual cost (S/)'), L('Postura', 'Position')],
      filas: [
        [L('Aumento general de S/ 150 mensuales', 'General raise of S/ 150 per month'), '540,000', L('Negociable: S/ 90 en dos tramos', 'Negotiable: S/ 90 in two steps')],
        [L('Movilidad de S/ 6 diarios', 'Transport allowance of S/ 6 per day'), '561,600', L('Negociable: transporte en rutas principales', 'Negotiable: transport on main routes')],
        [L('Comedor subvencionado', 'Subsidized canteen'), '324,000', L('Revisar: subvención del 50 %', 'Review: 50% subsidy')],
        [L('Bono por escolaridad S/ 500', 'School bonus S/ 500'), '150,000', L('Negociable: S/ 350 en marzo', 'Negotiable: S/ 350 in March')],
        [L('Costo total del pliego', 'Total cost of the list'), '1,575,600', ''],
      ],
      enf: [4],
    },
    pasos: [
      [L('Recibe y registra', 'Receive and register'), L('Fecha de presentación y lista exacta de peticiones.', 'Filing date and the exact list of requests.')],
      [L('Costea', 'Cost it'), L('Cada petición económica con su costo anual y su porcentaje del total.', 'Each economic request with its annual cost and share of the total.')],
      [L('Prioriza', 'Prioritize'), L('A, B, C según importancia para la empresa.', 'A, B, C by importance to the company.')],
      [L('Prepara contrapropuestas', 'Prepare counterproposals'), L('Con argumentos y alternativas de menor costo.', 'With arguments and lower-cost alternatives.')],
    ],
    errores: [
      L('Responder sin costear: el compromiso queda caro.', 'Answering without costing: the commitment ends up expensive.'),
      L('Olvidar el costo indirecto (aportes sobre el aumento).', 'Forgetting indirect costs (contributions on the raise).'),
      L('Rechazar todo: la negociación se rompe.', 'Rejecting everything: the negotiation breaks down.'),
    ],
    base: [
      ['D.S. 010-2003-TR', L('TUO de la Ley de Relaciones Colectivas de Trabajo.', 'Consolidated Collective Labor Relations Law.')],
    ],
    xlsx: { archivo: 'assets/plantillas/pliego-de-reclamos.xlsx', n: L('Cuadro de peticiones y costeo', 'Request and costing table'), d: L('Costeo de diez pedidos, tres escenarios comparados y bitácora de reuniones.', 'Costing of ten requests, three scenarios compared and a meeting log.'), hojas: ['Empieza aquí', 'Costeo', 'Escenarios', 'Bitácora', 'Errores frecuentes'] },
    puestos: ['analista-relaciones', 'jefe-relaciones-laborales', 'abogado-laboralista'],
  },

  /* ───────────── Guía de remisión ───────────── */
  {
    id: 'guia', tipo: 'logistica', glos: 'Guías de remisión', foto: 'foto/cafe.webp',
    n: L('Guía de remisión', 'Delivery note'),
    sig: L('El documento que acompaña la mercadería', 'The document that travels with the goods'),
    lead: L('Sustenta qué sale del almacén, hacia dónde va y quién lo lleva.', 'It supports what leaves the warehouse, where it goes and who carries it.'),
    que: [
      L('La guía de remisión acompaña el <b>traslado de bienes</b> y muestra qué se envía, de dónde, hacia dónde, el motivo del traslado y el transportista. En RR.HH. aparece en operaciones con almacén: ayuda a controlar inventarios y a saber quién es responsable de cada movimiento.', 'The delivery note accompanies the <b>transport of goods</b> and shows what is shipped, from where, to where, the reason for the transfer and the carrier. In HR it appears in warehouse operations: it helps to control inventory and to know who is responsible for each movement.'),
    ],
    para: [L('Sustentar el traslado ante la autoridad y el cliente.', 'Support the transfer before the authority and the customer.'), L('Cuadrar inventario: lo que sale debe coincidir con lo que se registra.', 'Balance inventory: what leaves must match what is recorded.')],
    quien: L('Almacén y Logística; RR.HH. la conoce porque define puestos y capacitaciones del equipo.', 'Warehouse and Logistics; HR knows it because it defines the team’s positions and training.'),
    cuando: L('Cada vez que se traslada mercadería. Hoy suele emitirse de forma electrónica.', 'Every time goods are transferred. It is usually issued electronically today.'),
    partes: [
      ['Remitente', L('Quién envía la mercadería.', 'Who sends the goods.')],
      ['Destinatario', L('A quién se envía y dónde.', 'Who it is sent to and where.')],
      ['Bienes', L('Descripción, cantidad y unidad de cada ítem.', 'Description, quantity and unit of each item.')],
      ['Motivo y transporte', L('Venta, traslado entre almacenes u otro; vehículo y conductor.', 'Sale, transfer between warehouses or other; vehicle and driver.')],
    ],
    ejemplo: {
      tipo: 'ficha', t: L('Guía de remisión (ejemplo) · Distribuidora Andina S.A.C. (ficticia)', 'Delivery note (example) · Distribuidora Andina S.A.C. (fictional)'),
      sec: [
        [L('Remitente', 'Sender'), [L('Distribuidora Andina S.A.C. · Almacén central, Ate', 'Distribuidora Andina S.A.C. · Central warehouse, Ate')]],
        [L('Destinatario', 'Recipient'), [L('Bodega El Mercado E.I.R.L. · Huancayo', 'Bodega El Mercado E.I.R.L. · Huancayo')]],
        [L('Bienes', 'Goods'), [L('120 cajas de aceite vegetal (12 unidades)', '120 boxes of vegetable oil (12 units)'), L('40 sacos de azúcar de 50 kg', '40 sacks of sugar, 50 kg')]],
        [L('Motivo y transporte', 'Reason and transport'), [L('Venta · camión de 8 t · conductor con licencia vigente', 'Sale · 8-ton truck · driver with valid license')]],
      ],
    },
    pasos: [
      [L('Verifica el pedido', 'Check the order'), L('Cantidad y producto contra la orden de venta.', 'Quantity and product against the sales order.')],
      [L('Emite la guía', 'Issue the note'), L('Con los datos del envío y del transportista.', 'With the shipment and carrier details.')],
      [L('Carga y revisa', 'Load and check'), L('Compara lo cargado con la guía antes de partir.', 'Compare what is loaded with the note before departure.')],
      [L('Archiva la constancia', 'File the receipt'), L('Con la firma de recepción del destinatario.', 'With the recipient’s signed receipt.')],
    ],
    errores: [
      L('Cargar más o menos de lo que dice la guía.', 'Loading more or less than the note says.'),
      L('Salir sin guía: el traslado no tiene sustento.', 'Leaving without a note: the transfer has no support.'),
    ],
    base: [['SUNAT', L('Comprobantes de pago y guías de remisión electrónicas: consulta la norma vigente en el portal de SUNAT.', 'Electronic invoices and delivery notes: check the current rule on the tax authority’s portal.')]],
    xlsx: null,
    puestos: ['practicante'],
  },
];

export const porId = id => DOCS.find(d => d.id === id);

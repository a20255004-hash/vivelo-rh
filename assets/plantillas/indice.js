// Plantillas descargables (Excel) y en qué puestos se ofrecen. Se generan con scripts/plantillas/generar.ps1.
export const PLANTILLAS = {
  seleccion: { n: 'Kit de selección', archivo: 'assets/plantillas/kit-de-seleccion.xlsx', d: 'Seguimiento de vacantes, matriz para filtrar CV, embudo de campaña, guía de entrevista y comparación de finalistas, con ejemplos llenos y los errores más comunes.' },
  boleta: { n: 'Boleta de pago y planilla', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Calculadora de neto y EsSalud, planilla de 10 trabajadores con casos distintos y una boleta que cambia al elegir el nombre.' },
  grati: { n: 'Gratificación y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Calculadora con bonificación extraordinaria, ocho casos resueltos (ingresos a mitad de semestre, faltas, comisiones) y calendario de pagos.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'CTS, gratificación y vacaciones truncas, cinco salidas comparadas y la lista de lo que se entrega el último día.' },
  perfil: { n: 'Perfil del puesto', archivo: 'assets/plantillas/perfil-del-puesto.xlsx', d: 'Dos ejemplos completos (almacén y clínica), una hoja en blanco y ocho preguntas para no discriminar.' },
  legajo: { n: 'Legajo del trabajador', archivo: 'assets/plantillas/legajo-del-trabajador.xlsx', d: 'Veinte documentos por etapa con alertas de vencimiento, un tablero de diez personas y lo que no se debe guardar.' },
  pliego: { n: 'Pliego de reclamos', archivo: 'assets/plantillas/pliego-de-reclamos.xlsx', d: 'Costeo de diez pedidos, tres escenarios comparados y bitácora de reuniones.' },
  cierre: { n: 'Cierre de planilla', archivo: 'assets/plantillas/cierre-de-planilla.xlsx', d: 'Catorce pasos con responsable, variaciones de sueldo de un mes a otro y conciliación con la PLAME.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Catorce tareas evaluadas, mapa de riesgos, plan de acción y criterios de puntuación según la R.M. 050-2013-TR.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  practicante: PLANILLAS, 'asistente-personal': [...PLANILLAS, 'legajo', 'perfil'], 'asistente-rrhh': [...PLANILLAS, 'legajo', 'cierre'], 'asistente-planillas': [...PLANILLAS, 'cierre'],
  'analista-planillas': [...PLANILLAS, 'cierre'], 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion', 'pliego'],
  'jefe-relaciones-laborales': ['liquidacion', 'pliego'], 'analista-seleccion': ['seleccion', 'perfil'], 'asistente-seleccion': ['seleccion', 'perfil'], 'reclutador-masivo': ['seleccion'], 'talent-acquisition': ['seleccion', 'perfil'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

// Plantillas descargables (Excel) y en qué puestos se ofrecen. Se generan con scripts/plantillas/generar.ps1.
export const PLANTILLAS = {
  seleccion: { n: 'Kit de selección', archivo: 'assets/plantillas/kit-de-seleccion.xlsx', d: 'Seguimiento de vacantes, matriz para filtrar CV, embudo de campaña, guía de entrevista y comparación de finalistas, con ejemplos llenos y los errores más comunes.' },
  boleta: { n: 'Boleta de pago y planilla', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Calculadora de neto y EsSalud, planilla de 10 trabajadores con casos distintos y una boleta que cambia al elegir el nombre.' },
  grati: { n: 'Gratificación y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Calculadora con bonificación extraordinaria, ocho casos resueltos (ingresos a mitad de semestre, faltas, comisiones) y calendario de pagos.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'CTS, gratificación y vacaciones truncas, cinco salidas comparadas y la lista de lo que se entrega el último día.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Catorce tareas evaluadas, mapa de riesgos, plan de acción y criterios de puntuación según la R.M. 050-2013-TR.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  'analista-seleccion': ['seleccion'], 'asistente-seleccion': ['seleccion'], 'reclutador-masivo': ['seleccion'], 'talent-acquisition': ['seleccion'],
  practicante: PLANILLAS, 'asistente-personal': PLANILLAS, 'asistente-rrhh': PLANILLAS, 'asistente-planillas': PLANILLAS,
  'analista-planillas': PLANILLAS, 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion'],
  'jefe-relaciones-laborales': ['liquidacion'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

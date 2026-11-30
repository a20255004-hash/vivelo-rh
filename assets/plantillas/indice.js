// Plantillas descargables (Excel) y en qué puestos se ofrecen.
export const PLANTILLAS = {
  boleta: { n: 'Boleta de pago y cálculo de remuneración', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Sueldo, asignación familiar, horas extra, bonificación, AFP u ONP, neto y EsSalud, con gráfico.' },
  grati: { n: 'Gratificación, bonificación extraordinaria y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Cálculo semestral con meses trabajados y gráfico de beneficios.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'Caso completo al cese: CTS, gratificación y vacaciones truncas, indemnización vacacional, descuentos y neto.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Peligros, riesgos, nivel y prioridad por colores según la R.M. 050-2013-TR, criterios de puntuación, controles y gráfico.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  practicante: PLANILLAS, 'asistente-personal': PLANILLAS, 'asistente-rrhh': PLANILLAS, 'asistente-planillas': PLANILLAS,
  'analista-planillas': PLANILLAS, 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion'],
  'jefe-relaciones-laborales': ['liquidacion'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

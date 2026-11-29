// Plantillas descargables (Excel) y en qué puestos se ofrecen.
export const PLANTILLAS = {
  boleta: { n: 'Boleta de pago y cálculo de remuneración', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Sueldo, asignación familiar, horas extra, bonificación, AFP u ONP, neto y EsSalud, con gráfico.' },
  grati: { n: 'Gratificación, bonificación extraordinaria y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Cálculo semestral con meses trabajados y gráfico de beneficios.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'CTS, vacaciones y gratificación truncas al cese.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Peligros, riesgos, niveles por colores, controles y gráfico.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  practicante: PLANILLAS, 'asistente-personal': PLANILLAS, 'asistente-rrhh': PLANILLAS, 'asistente-planillas': PLANILLAS,
  'analista-planillas': PLANILLAS, 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion'],
  'jefe-relaciones-laborales': ['liquidacion'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

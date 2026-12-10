// Plantillas descargables (Excel) y en qué puestos se ofrecen.
export const PLANTILLAS = {
  boleta: { n: 'Boleta de pago y cálculo de remuneración', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Sueldo, asignación familiar, horas extra, bonificación, AFP u ONP, neto y EsSalud, con gráfico.' },
  grati: { n: 'Gratificación, bonificación extraordinaria y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Cálculo semestral con meses trabajados y gráfico de beneficios.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'Caso completo al cese: CTS, gratificación y vacaciones truncas, indemnización vacacional, descuentos y neto.' },
  perfil: { n: 'Perfil del puesto (plantilla)', archivo: 'assets/plantillas/perfil-del-puesto.xlsx', d: 'Misión, funciones, requisitos, competencias y condiciones de un puesto, listos para completar.' },
  legajo: { n: 'Legajo del trabajador (lista de control)', archivo: 'assets/plantillas/legajo-del-trabajador.xlsx', d: 'Qué documentos debe tener cada legajo, quién los entregó y qué falta, con alertas de vencimiento.' },
  pliego: { n: 'Pliego de reclamos: costeo de la negociación', archivo: 'assets/plantillas/pliego-de-reclamos.xlsx', d: 'Pedidos del sindicato, costo anual de cada uno y escenarios de respuesta.' },
  cierre: { n: 'Cierre de planilla (lista de control)', archivo: 'assets/plantillas/cierre-de-planilla.xlsx', d: 'Pasos y verificaciones del cierre mensual, en orden y con responsable.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Peligros, riesgos, nivel y prioridad por colores según la R.M. 050-2013-TR, criterios de puntuación, controles y gráfico.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  practicante: PLANILLAS, 'asistente-personal': [...PLANILLAS, 'legajo', 'perfil'], 'asistente-rrhh': [...PLANILLAS, 'legajo', 'cierre'], 'asistente-planillas': [...PLANILLAS, 'cierre'],
  'analista-planillas': [...PLANILLAS, 'cierre'], 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion', 'pliego'],
  'jefe-relaciones-laborales': ['liquidacion', 'pliego'], 'analista-seleccion': ['perfil'], 'asistente-seleccion': ['perfil'], 'talent-acquisition': ['perfil'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

// Plantillas descargables (Excel) y en qué puestos se ofrecen. Se generan con scripts/plantillas/generar.ps1.
export const PLANTILLAS = {
  seleccion: { n: 'Kit de selección', archivo: 'assets/plantillas/kit-de-seleccion.xlsx', d: 'Seguimiento de vacantes, matriz para filtrar CV, embudo de campaña, guía de entrevista y comparación de finalistas, con ejemplos llenos y los errores más comunes.' },
  boleta: { n: 'Boleta de pago y planilla', archivo: 'assets/plantillas/boleta-de-pago.xlsx', d: 'Calculadora de neto y EsSalud, planilla de 10 trabajadores con casos distintos y una boleta que cambia al elegir el nombre.' },
  grati: { n: 'Gratificación y CTS', archivo: 'assets/plantillas/gratificacion-y-cts.xlsx', d: 'Calculadora con bonificación extraordinaria, ocho casos resueltos (ingresos a mitad de semestre, faltas, comisiones) y calendario de pagos.' },
  liquidacion: { n: 'Liquidación de beneficios sociales', archivo: 'assets/plantillas/liquidacion.xlsx', d: 'CTS, gratificación y vacaciones truncas, cinco salidas comparadas y la lista de lo que se entrega el último día.' },
  perfil: { n: 'Perfil del puesto (plantilla)', archivo: 'assets/plantillas/perfil-del-puesto.xlsx', d: 'Misión, funciones, requisitos, competencias y condiciones de un puesto, listos para completar.' },
  legajo: { n: 'Legajo del trabajador (lista de control)', archivo: 'assets/plantillas/legajo-del-trabajador.xlsx', d: 'Qué documentos debe tener cada legajo, quién los entregó y qué falta, con alertas de vencimiento.' },
  pliego: { n: 'Pliego de reclamos: costeo de la negociación', archivo: 'assets/plantillas/pliego-de-reclamos.xlsx', d: 'Pedidos del sindicato, costo anual de cada uno y escenarios de respuesta.' },
  cierre: { n: 'Cierre de planilla (lista de control)', archivo: 'assets/plantillas/cierre-de-planilla.xlsx', d: 'Pasos y verificaciones del cierre mensual, en orden y con responsable.' },
  iperc: { n: 'Matriz IPERC (ejemplo de una constructora)', archivo: 'assets/plantillas/matriz-iperc.xlsx', d: 'Catorce tareas evaluadas, mapa de riesgos, plan de acción y criterios de puntuación según la R.M. 050-2013-TR.' },
};
const PLANILLAS = ['boleta', 'grati', 'liquidacion'];
export const POR_PUESTO = {
  practicante: PLANILLAS, 'asistente-personal': [...PLANILLAS, 'legajo', 'perfil'], 'asistente-rrhh': [...PLANILLAS, 'legajo', 'cierre'], 'asistente-planillas': [...PLANILLAS, 'cierre'],
  'analista-planillas': [...PLANILLAS, 'cierre'], 'analista-compensaciones': PLANILLAS, generalista: PLANILLAS, 'jefe-rrhh': PLANILLAS,
  'coordinador-gh': PLANILLAS, 'gerente-gestion-humana': ['liquidacion'], 'analista-relaciones': ['liquidacion', 'pliego'],
  'jefe-relaciones-laborales': ['liquidacion', 'pliego'], 'analista-seleccion': ['seleccion', 'perfil'], 'asistente-seleccion': ['seleccion', 'perfil'], 'reclutador-masivo': ['seleccion'], 'talent-acquisition': ['seleccion', 'perfil'], 'asistente-sst': ['iperc'], 'supervisor-sst': ['iperc'], 'generalista-campo': ['iperc', 'boleta'],
};

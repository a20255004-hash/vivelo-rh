/* Academia · capa visual de cada concepto (diciembre de 2026).
   Cada entrada reúne lo que hace que una ficha no sea «solo texto»:
     idea    → la frase que se debe recordar (se muestra grande, sobre una foto).
     cifras  → tres datos con número; si llevan un tercer valor (0-100), se dibujan como anillo.
     barras  → comparación con barras (opcional): { t: título, u: unidad, f: [[etiqueta, valor, nota], …] }.
     kusi    → un consejo práctico de Kusi.
     foto    → [archivo dentro de assets/, descripción].
   Todas las cifras salen del propio texto de la ficha (concepts.js / concepts-mas.js); aquí no hay datos nuevos. */

export const VIS = {
  feriados: {
    idea: "Lo que se decide «sobre la marcha» en un feriado se cobra meses después, en una inspección o en una liquidación.",
    cifras: [["16", "feriados nacionales en 2026"], ["100%", "sobretasa si se trabaja sin descanso sustitutorio", 100], ["0", "pago adicional si el feriado cae en el descanso semanal"]],
    barras: { t: "¿Cuánto se paga por la labor de un feriado?", u: "% de un día", f: [["Feriado no trabajado", 100, "Ya está en el sueldo mensual"], ["Trabajado con descanso sustitutorio", 100, "Sin sobretasa"], ["Trabajado sin descanso a cambio", 200, "El día más una sobretasa de 100 %"]] },
    kusi: "Antes de cada feriado, publica el rol: quién trabaja, quién descansa y en qué fecha. Lo que no se programa, se paga después.",
    foto: ["foto2/pasillo.webp", "Personas en movimiento por un pasillo de oficina"]
  },
  modales: {
    idea: "Un contrato temporal solo se sostiene si la causa es real, concreta y está escrita. Si no, ese trabajador es indeterminado.",
    cifras: [["9", "modalidades: 3 temporales, 3 accidentales y 3 de obra o servicio"], ["art. 77", "enumera cuándo el contrato se desnaturaliza"], ["1", "causa objetiva y concreta en cada contrato"]],
    kusi: "Si la causa se copia igual en todos los contratos, algo anda mal. Escribe el motivo real de cada uno.",
    foto: ["foto2/acuerdo-manos.webp", "Dos personas cerrando un acuerdo con un apretón de manos"]
  },
  igualdad: {
    idea: "La discriminación rara vez se escribe tal cual: aparece en un aviso, en una pregunta de entrevista o en quién siempre asciende.",
    cifras: [["4", "normas clave: Constitución, Ley 26772, Ley 30709 y Ley 29973"], ["art. 30", "del TUO del D.Leg. 728: la discriminación es acto de hostilidad"], ["Delito", "puede serlo: Código Penal, art. 323"]],
    kusi: "Revisa tus avisos: «buena presencia», la edad o el sexo como requisito son señales de alerta.",
    foto: ["foto2/collage.webp", "Ilustración de personas diversas conversando en un mismo equipo"]
  },
  onboarding: {
    idea: "Un buen onboarding es una lista de responsables y fechas, no un video de bienvenida.",
    cifras: [["90", "días de acompañamiento, desde la oferta aceptada"], ["3", "planos: administrativo-legal, funcional y cultural-social"], ["Día 1", "alta en T-Registro el mismo día de ingreso"]],
    kusi: "Antes de que llegue: computadora, accesos, un mentor y la agenda de la primera semana.",
    foto: ["foto/mentora.webp", "Una mentora acompaña a una persona recién llegada frente a la computadora"]
  },
  perfil: {
    idea: "Sin perfil, cada entrevistador busca algo distinto, como tres jueces sin reglas. Es la base del aviso, la evaluación y la banda salarial.",
    cifras: [["4", "partes: misión, funciones, requisitos y competencias"], ["5–7", "funciones principales"], ["Ley 26772", "prohíbe requisitos discriminatorios"]],
    kusi: "Cada requisito debe poder verificarse. Si no puedes comprobarlo, probablemente sobra.",
    foto: ["foto/mesa-papeles.webp", "Equipo revisando documentos sobre una mesa"]
  },
  entrevista: {
    idea: "La mejor pista de cómo actuará alguien es cómo actuó antes: pide hechos, no promesas.",
    cifras: [["4", "letras de STAR: Situación, Tarea, Acción y Resultado"], ["1", "misma escala para todos los candidatos"], ["Hechos", "pasados, no hipotéticos"]],
    kusi: "Cambia «¿cómo reaccionarías si…?» por «cuéntame una vez en que…».",
    foto: ["cargos/analista-seleccion.webp", "Un panel de tres entrevistadores frente a una postulante vista de espaldas"]
  },
  planilla: {
    idea: "La planilla no es solo pagar sueldos: es la prueba de que la empresa cumple.",
    cifras: [["S/ 1,230", "RMV vigente desde el 1 de octubre de 2026"], ["9%", "aporte de EsSalud a cargo del empleador", 9], ["2", "registros ante SUNAT: T-Registro y PLAME"]],
    kusi: "El alta en T-Registro se hace el día de ingreso. No esperes a fin de mes.",
    foto: ["foto/revisa.webp", "Una analista revisa documentos de planilla"]
  },
  beneficios: {
    idea: "Un error pequeño, repetido en cien trabajadores y varios años, se convierte en una deuda grande.",
    cifras: [["2", "gratificaciones al año: julio y diciembre"], ["2", "depósitos de CTS: mayo y noviembre"], ["30", "días de vacaciones por año completo"]],
    kusi: "Pon estas cuatro fechas en la agenda de planillas: mayo, julio, noviembre y diciembre.",
    foto: ["foto2/celebra-papel.webp", "Una trabajadora celebra al leer un documento"]
  },
  rotacion: {
    idea: "Si de cada 10 personas se van 4 al año, hay que preguntarse por qué: cada salida cuesta buscar, contratar y entrenar.",
    cifras: [["40%", "ejemplo: 18 salidas ÷ 45 trabajadores", 40], ["90", "días: antes de eso se llama rotación temprana"], ["2", "tipos: voluntaria e involuntaria"]],
    kusi: "Más importante que el número: ¿se van los buenos, se van pronto o siempre del mismo jefe?",
    foto: ["foto2/caminan.webp", "Siluetas de personas caminando en fila"]
  },
  ausentismo: {
    idea: "Una falta aislada no dice mucho; un patrón (muchos lunes, un área en particular) sí.",
    cifras: [["5%", "ejemplo: 33 días perdidos ÷ 660 programados", 5], ["660", "= 30 trabajadores × 22 días laborables"], ["Sensibles", "los datos de salud solo se analizan de forma agregada"]],
    kusi: "Mira por área, turno y tipo de ausencia. Nunca publiques diagnósticos.",
    foto: ["foto/oficina-abierta.webp", "Oficina abierta con muchos puestos de trabajo"]
  },
  clima: {
    idea: "El clima es el estado de ánimo de hoy; la cultura es la personalidad: lo que de verdad se premia y se tolera.",
    cifras: [["Meses", "lo que tarda en cambiar el clima"], ["Años", "lo que tarda en cambiar la cultura"], ["5", "dimensiones: liderazgo, comunicación, condiciones, reconocimiento y equidad"]],
    kusi: "Una encuesta sin devolución de resultados enseña a la gente a no responder.",
    foto: ["foto3/siluetas.webp", "Siluetas de personas de un equipo, unas conversando y otras trabajando, en tonos neutros"]
  },
  desempeno: {
    idea: "La evaluación no debería ser una sorpresa de fin de año: faltaron metas claras y conversaciones durante el camino.",
    cifras: [["3", "etapas del ciclo en el Estado: planificar, seguir y evaluar"], ["4", "calificaciones: distinguido, buen rendimiento, sujeto a observación y desaprobado"], ["360°", "evaluación con varias miradas, en el sector privado"]],
    kusi: "Agenda al menos una reunión formal de seguimiento a mitad de año: evita el «no sabía».",
    foto: ["foto2/presentacion.webp", "Una líder presenta resultados a su equipo"]
  },
  dnc: {
    idea: "No todo problema se resuelve con un curso: si la gente sabe, pero no puede, el curso no cambia nada.",
    cifras: [["3", "niveles del diagnóstico: organización, puesto y persona"], ["4", "capacitaciones de SST al año, como mínimo"], ["4", "niveles de Kirkpatrick: reacción, aprendizaje, conducta y resultados"]],
    kusi: "¿Falta conocimiento, tiempo, herramientas o incentivos? Solo el primero se arregla con un curso.",
    foto: ["foto3/capacitacion-aula.webp", "Participantes con chaleco reflectante en una capacitación de seguridad, vistos de espaldas"]
  },
  despido: {
    idea: "Aunque todos «sepan» lo que pasó, la persona tiene derecho a dar su versión: saltarse un paso puede anular un despido real.",
    cifras: [["6", "días naturales como mínimo para presentar descargos"], ["art. 25", "enumera las faltas graves"], ["art. 31", "exige la imputación por escrito"]],
    kusi: "Guarda actas, pruebas y la carta firmada: la decisión se toma con evidencia, no con certeza.",
    foto: ["foto2/tension.webp", "Reunión tensa alrededor de una mesa"]
  },
  hostigamiento: {
    idea: "La primera respuesta importa tanto como el procedimiento: escuchar sin juzgar, proteger de inmediato y explicar cada paso.",
    cifras: [["3", "días hábiles para dictar las medidas de protección"], ["15", "días calendario para el informe del Comité (sector privado)"], ["10", "días calendario para que la empresa decida"]],
    barras: { t: "Los plazos del procedimiento (sector privado)", u: "días", f: [["Medidas de protección", 3, "Días hábiles desde la queja"], ["Informe del Comité", 15, "Días calendario"], ["Decisión de la empresa", 10, "Días calendario"]] },
    kusi: "No se «arregla» conversando entre las partes ni moviendo a la víctima de oficina sin que ella lo pida.",
    foto: ["foto/cafe.webp", "Dos personas conversan con calma en un espacio tranquilo"]
  },
  regimenes: {
    idea: "Saber a qué régimen pertenece cada servidor es lo primero que se revisa antes de calcular un beneficio o aplicar una sanción.",
    cifras: [["4", "regímenes principales: 276, 728, 1057 (CAS) y 30057"], ["5", "años: plazo máximo de los contratos CAS determinados (Ley 32563)"], ["1", "régimen único al que transitan: el Servicio Civil"]],
    kusi: "Anota el régimen en la ficha de cada servidor: de ahí depende cada cálculo.",
    foto: ["foto/plano-equipo.webp", "Equipo revisando un plano sobre la mesa"]
  },
  concurso: {
    idea: "Lo que en una empresa privada sería una preferencia, en el sector público puede ser una irregularidad.",
    cifras: [["6", "etapas del concurso CAS: perfil, presupuesto, bases, publicidad, evaluación y contrato"], ["Talento Perú", "portal donde se difunden las convocatorias"], ["Ley 26771", "prohíbe el nepotismo"]],
    kusi: "Cada puntaje, cada requisito y cada publicación deja huella: documenta todo.",
    foto: ["foto2/entrevista-cv.webp", "Una evaluadora lee el currículum de una postulante"]
  },
  pad: {
    idea: "Si la entidad se demora, la potestad de sancionar prescribe y la falta queda sin consecuencia.",
    cifras: [["3", "años desde la falta para iniciar el procedimiento"], ["1", "año desde que RR.HH. toma conocimiento (dentro de los 3 años)"], ["1", "año máximo entre el inicio y la resolución"]],
    barras: { t: "Los plazos que no se pueden dejar pasar", u: "años", f: [["Para iniciar, desde la falta", 3, "Servidores"], ["Para iniciar, ex servidores", 2, "Desde la falta"], ["Desde que la ORH conoce", 1, "Si ocurre dentro de los 3 años"], ["Del inicio a la resolución", 1, "Máximo"]] },
    kusi: "La Secretaría Técnica anota la fecha de cada reporte el mismo día que llega.",
    foto: ["foto/supervisa.webp", "Una persona supervisa documentos junto a una colega"]
  },
  hrbp: {
    idea: "El HRBP no es «el de RR.HH. que atiende mi área»: entiende el negocio y moviliza a los especialistas.",
    cifras: [["3", "pilares: socios de negocio, centros de expertise y servicios compartidos"], ["Diagnostica", "prioriza y orquesta; no ejecuta cada proceso"], ["Datos", "lectura de datos y criterio en relaciones laborales"]],
    kusi: "Llega a la reunión con el problema del negocio, no con la lista de trámites de RR.HH.",
    foto: ["foto/reunion-jefa.webp", "Una jefa y su socia de RR.HH. conversan en la oficina"]
  },
  analytics: {
    idea: "Tener muchos datos no es tener respuestas: se empieza por una pregunta de negocio.",
    cifras: [["6", "pasos: pregunta, datos, limpieza, análisis, visualización y decisión"], ["Ley 29733", "protege los datos personales"], ["Sensibles", "salud, origen o vida sexual: protección especial"]],
    kusi: "Anonimiza, agrega y limita los accesos antes de analizar.",
    foto: ["cargos/analista-analytics.webp", "Una analista frente a su laptop con paneles de indicadores flotando a su alrededor"]
  },
  sst: {
    idea: "Un accidente casi siempre deja ver una falla de proceso, no solo «un descuido del trabajador».",
    cifras: [["20", "trabajadores o más: Comité de SST"], ["4", "capacitaciones de SST al año, como mínimo"], ["10", "años se conserva el registro de accidentes"]],
    barras: { t: "¿Cuánto tiempo se conservan los registros?", u: "años", f: [["Accidentes", 10, "Registro de accidentes"], ["Enfermedades ocupacionales", 20, "Registro más largo"], ["Otros registros", 5, "Los demás registros"]] },
    kusi: "Con menos de 20 trabajadores se elige un supervisor de SST.",
    foto: ["foto3/sst-mascarillas.webp", "Trabajadores de una planta con casco, chaleco y mascarilla, de pie y mirando al frente"]
  },
  compensacion: {
    idea: "Una banda salarial permite explicar por qué alguien gana lo que gana. Sin ella, gana más quien negoció mejor.",
    cifras: [["1.00", "compa-ratio: el sueldo está justo en el punto medio de la banda"], ["P50", "posicionamiento frecuente: el percentil 50 del mercado"], ["Ley 30709", "prohíbe la discriminación remunerativa"]],
    kusi: "Compa-ratio bajo 1.00: por debajo del centro de la banda. Sobre 1.00: por encima.",
    foto: ["cargos/analista-compensaciones.webp", "Collage con alcancía, gráficos, papeles y calculadora sobre remuneraciones"]
  },
  liquidacion: {
    idea: "La liquidación es el último contacto de la persona con la empresa, y se recuerda.",
    cifras: [["48 h", "plazo para pagarla desde el cese"], ["3", "partes: CTS trunca, gratificación trunca y vacaciones truncas"], ["9%", "bonificación extraordinaria sobre la gratificación trunca", 9]],
    kusi: "Entrega el detalle de cada concepto, el certificado de trabajo y la constancia de cese.",
    foto: ["foto/acuerdo.webp", "Dos personas cierran una conversación con un apretón de manos"]
  },
  categorias: {
    idea: "El cuadro ordena los puestos por su valor, sin mirar quién los ocupa.",
    cifras: [["art. 2", "obliga a tener un cuadro de categorías y funciones"], ["art. 6", "prohíbe despedir o no renovar por embarazo o lactancia"], ["Objetivos", "los criterios que explican diferencias: antigüedad, desempeño"]],
    kusi: "Si dentro de una misma categoría hay diferencias, déjalas explicadas y por escrito.",
    foto: ["foto/equipo-rojo.webp", "Equipo diverso trabajando junto a un tablero de datos"]
  },
  teletrabajo: {
    idea: "El teletrabajo cambia el lugar, no los derechos: sigue habiendo jornada, horas extra y seguridad.",
    cifras: [["12 h", "de desconexión digital continuas cada 24 horas", 50], ["Ley 31572", "regula el teletrabajo público y privado"], ["Por escrito", "es voluntario y reversible"]],
    kusi: "Define los equipos o la compensación de gastos, y respeta la desconexión: nada de mensajes de madrugada.",
    foto: ["foto/llamada.webp", "Una trabajadora atiende una llamada desde su escritorio"]
  },
  sobretiempo: {
    idea: "Las horas extra se registran siempre, aunque «sean pocas». Si no hay control, se presumen las que declare el trabajador.",
    cifras: [["25%", "recargo mínimo en las dos primeras horas", 25], ["35%", "recargo mínimo desde la tercera hora", 35], ["Voluntario", "nadie está obligado a quedarse"]],
    barras: { t: "Lo que vale una hora de trabajo", u: "% de la hora normal", f: [["Hora normal", 100, "Valor base"], ["Las 2 primeras horas extra", 125, "Mínimo 25 % más"], ["Desde la 3.ª hora extra", 135, "Mínimo 35 % más"]] },
    kusi: "Si lo toleraste, igual se paga: el sobretiempo aceptado tácitamente se debe.",
    foto: ["foto3/reloj-calendario.webp", "Una mano sostiene un reloj frente a un calendario, ilustración del control de horas"]
  },
  prueba: {
    idea: "El periodo de prueba comprueba si la persona y el puesto encajan. No permite pagar menos ni dejar de registrar.",
    cifras: [["3", "meses de prueba en el régimen general"], ["6", "meses como máximo, ampliado, en puestos calificados o de confianza"], ["12", "meses como máximo para el personal de dirección"]],
    barras: { t: "Duración máxima del periodo de prueba", u: "meses", f: [["Régimen general", 3, "Art. 10 del TUO del D.Leg. 728"], ["Calificados o de confianza", 6, "Si se pacta por escrito"], ["Personal de dirección", 12, "Si se pacta por escrito"]] },
    kusi: "Cualquier ampliación del periodo debe constar por escrito.",
    foto: ["foto/cv-mano.webp", "Un evaluador sostiene un currículum durante una reunión"]
  },
  vacaciones: {
    idea: "Las vacaciones se pueden partir en tramos y una parte se puede «vender»: todo se acuerda por escrito.",
    cifras: [["30", "días calendario por año completo de servicios"], ["260", "días de labor efectiva para ganarlas (210 si la jornada es de cinco días)"], ["15", "días se pueden «vender», por escrito"]],
    kusi: "Programa las vacaciones con el año: si no se gozan a tiempo, se pagan con una indemnización.",
    foto: ["foto2/celebra-laptop.webp", "Una trabajadora levanta los brazos frente a su laptop"]
  },
  cts: {
    idea: "Cada depósito equivale, más o menos, a medio sueldo por cada semestre completo trabajado.",
    cifras: [["2", "depósitos al año: mayo y noviembre"], ["15", "primeros días del mes para depositar"], ["4", "remuneraciones: lo que excede se puede retirar libremente"]],
    kusi: "Al cese, la CTS de un periodo menor a un semestre se paga directamente en 48 horas.",
    foto: ["foto2/celebra-tablet.webp", "Una trabajadora sonríe al revisar su tableta"]
  },
  gratificacion: {
    idea: "En julio y en diciembre: un sueldo completo por semestre trabajado, más una bonificación del 9 %.",
    cifras: [["9%", "bonificación extraordinaria (6.75 % si tiene EPS)", 9], ["1/6", "por cada mes completo, si el semestre no está completo"], ["0", "descuentos de AFP u ONP sobre la gratificación"]],
    kusi: "Se paga en la primera quincena de julio y de diciembre.",
    foto: ["foto2/celebra-brazos.webp", "Una trabajadora celebra con los brazos abiertos"]
  },
  jornada: {
    idea: "La empresa puede fijar una jornada menor, pero no una mayor sin pagar horas extra.",
    cifras: [["8 h", "jornada máxima al día (48 a la semana)"], ["45 min", "refrigerio mínimo"], ["+35%", "sobretasa mínima del trabajo nocturno (10 p. m. a 6 a. m.)", 35]],
    kusi: "Lleva un registro de ingreso y salida: es una obligación del empleador.",
    foto: ["foto3/reloj-calendario.webp", "Una mano sostiene un reloj frente a un calendario, ilustración de la jornada de trabajo"]
  },
  "descanso-medico": {
    idea: "Cuando alguien se enferma no pierde su ingreso: la empresa paga los primeros 20 días y EsSalud, desde el día 21.",
    cifras: [["20", "días al año los paga la empresa"], ["21", "desde este día paga el subsidio de EsSalud"], ["CITT", "certificado de incapacidad temporal"]],
    kusi: "RR.HH. registra días y fechas. El diagnóstico no se publica.",
    foto: ["foto2/mesa-mujeres.webp", "Un grupo de colegas conversa en una mesa"]
  },
  licencias: {
    idea: "Ninguno de estos derechos puede ser motivo de despido ni de una peor evaluación.",
    cifras: [["98", "días de descanso por maternidad (49 antes y 49 después)"], ["10", "días calendario de licencia por paternidad"], ["1 h", "diaria de lactancia hasta que el hijo cumpla un año"]],
    barras: { t: "Duración de cada licencia", u: "días", f: [["Maternidad", 98, "49 antes y 49 después del parto"], ["Paternidad", 10, "Días calendario consecutivos"]] },
    kusi: "El despido por embarazo o lactancia es nulo.",
    foto: ["foto2/reunion-circulos.webp", "Ilustración de un equipo en una reunión en círculos"]
  },
  renuncia: {
    idea: "Al terminar, RR.HH. organiza la entrega de cargo, paga la liquidación y entrega los documentos del cese.",
    cifras: [["30", "días de aviso por escrito"], ["3.er día", "si pides exonerar el aviso y no responden, se entiende aceptado"], ["48 h", "plazo para pagar la CTS trunca"]],
    kusi: "Da de baja en el T-Registro y entrega el certificado de trabajo y la constancia de cese.",
    foto: ["foto2/acuerdo-manos.webp", "Dos personas cierran una despedida con un apretón de manos"]
  },
  rit: {
    idea: "Una sanción que no está prevista, o que es desproporcionada, es fácil de cuestionar.",
    cifras: [[">100", "trabajadores: el RIT es obligatorio"], ["Automático", "queda aprobado con su presentación"], ["7", "temas: admisión, jornada, asistencia, permisos, derechos, disciplina y riesgos"]],
    kusi: "Aunque tengas menos de 100 trabajadores, tener un RIT ayuda a sancionar con justicia.",
    foto: ["foto/entrevista.webp", "Una conversación formal en una sala de oficina"]
  },
  "comite-sst": {
    idea: "La seguridad en el trabajo no la decide solo la empresa: el comité es paritario.",
    cifras: [["20", "trabajadores o más: se constituye el Comité"], ["4–12", "miembros, definidos por acuerdo de partes"], ["1", "reunión ordinaria cada mes"]],
    kusi: "Los acuerdos quedan en actas. RR.HH. suele organizar la elección y custodiar los registros.",
    foto: ["foto3/mesa-comite.webp", "Seis profesionales con casco alrededor de una mesa redonda, vistos desde arriba, revisando planos"]
  },
  practicas: {
    idea: "Las prácticas son una modalidad formativa, no un empleo barato.",
    cifras: [["6 h", "diarias en las preprofesionales (30 semanales)"], ["8 h", "diarias en las profesionales (48 semanales)"], ["12", "meses como máximo en las prácticas profesionales"]],
    barras: { t: "Jornada máxima por día", u: "horas", f: [["Preprofesionales", 6, "30 horas por semana"], ["Profesionales", 8, "48 horas por semana"]] },
    kusi: "Si el convenio no se cumple o encubre un trabajo, se desnaturaliza y pasa a ser relación laboral.",
    foto: ["foto/mentora.webp", "Una tutora guía a una practicante"]
  },
  feedback: {
    idea: "No es una crítica a la persona: es un hecho concreto que se puede mejorar, dicho a tiempo.",
    cifras: [["3", "partes del modelo SCI: situación, conducta e impacto"], ["4", "pasos para preparar una conversación difícil: qué pasó, qué impacto tuvo, qué se espera y qué apoyo habrá"], ["1", "fecha de seguimiento acordada"]],
    kusi: "Describe hechos, no juicios: «interrumpiste tres veces», no «eres irrespetuoso».",
    foto: ["foto/frente-a-frente.webp", "Dos personas conversan frente a frente en una sala"]
  },
  sucesion: {
    idea: "No se trata de elegir «favoritos»: se identifican los puestos críticos y se prepara a los posibles sucesores.",
    cifras: [["9", "cuadros de la matriz de desempeño y potencial"], ["3", "niveles de preparación: ahora, en 1 a 2 años o en más tiempo"], ["1", "revisión al año, como mínimo, en un comité de talento"]],
    kusi: "Cada sucesor necesita un plan con proyectos concretos, rotaciones o mentoría.",
    foto: ["foto/plano-equipo.webp", "Un equipo planifica sobre un plano"]
  },
  kpi: {
    idea: "Un buen tablero tiene pocos indicadores, cada uno con meta, responsable y acción. Más gráficos no significan mejor gestión.",
    cifras: [["8", "indicadores habituales: cobertura, costo, rotación, ausentismo, capacitación, evaluaciones, brecha salarial y accidentabilidad"], ["3", "datos de cada definición: fórmula, fuente y periodicidad"], ["1", "responsable por indicador"]],
    kusi: "Define cada indicador por escrito para que se calcule igual todos los meses.",
    foto: ["foto2/revisan.webp", "Colegas revisan un tablero de indicadores"]
  }
};

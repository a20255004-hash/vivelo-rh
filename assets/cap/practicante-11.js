// Practicante de RR.HH. · Capítulo 11 · «El segundo pedido» · Semana 3, lunes.
// Hilo de la semana 3: sesenta operarias más, un turno de noche completo y lo que cuesta hacer bien las cosas.
// Normas citadas:
// - D.S. 003-97-TR, art. 18: renuncia con 30 días de aviso; la exoneración pedida se entiende aceptada si no se rechaza por escrito dentro del tercer día.
// - Pago de beneficios y certificado de trabajo dentro de las 48 horas del cese (D.S. 001-96-TR, tercera disposición; orientación de SUNAFIL).
// - Baja en el T-Registro: al día siguiente de terminar la prestación (SUNAT).
// - Ley 28518: en prácticas profesionales, hasta 8 horas diarias y 48 semanales.

export const CAP = {
  n: 11, titulo: 'El segundo pedido', dia: 'Semana 3, lunes', foto: 'assets/foto2/pasillo.webp',
  lugar: 'Hilandería Andina · Parque Industrial de Arequipa',
  inicio: '07:20', fin: '19:30', cierreHora: '19:00',
  apertura: 'Hamburgo quiere más chompas para diciembre. Hacen falta sesenta operarias y un turno de noche completo. Y hoy Rosa te cuenta qué decidió.', boton: 'Subir a la oficina',
  kusi: 'Traje pan de tres puntas. Presiento que hoy no habrá almuerzo.',
  lead: 'Encontraste los atajos de un plan apurado, recibiste la carta de Rosa, ordenaste su salida y descubriste que la ley también habla de tus horas.',
  reflexion: 'Hiciste mucho por Rosa y se va. ¿Eso significa que lo hiciste mal?',
  siguiente: { n: 12, titulo: 'Veinte minutos', dia: 'Semana 3, martes' },
};

export const CARTERA = [
  { id: 'sesenta', p: '60 operarias para el segundo pedido', j: 'Carla · Don Teófilo', d: 0, e: 'Plan por revisar' },
  { id: 'noche', p: 'Turno de noche completo', j: 'Don Teófilo · Producción', d: 0, e: 'Empieza el miércoles' },
  { id: 'rosa', p: 'La decisión de Rosa', j: 'Carla · RR.HH.', d: 0, e: 'Viene hoy, a las 9:00' },
  { id: 'piloto', p: 'Piloto de madrinas', j: 'Justina · Producción', d: 0, e: 'Primer día' },
  { id: 'horario', p: 'Tu horario de prácticas', j: 'Carla · RR.HH.', d: 0, e: 'Hasta 8 horas al día' },
];

export const FUTURO = {
  plan_legal: ['Sacaste los atajos ilegales del plan antes de que llegara a Gerencia.', 'Las sesenta entrarán con examen, contrato y alta.'],
  plan_atajos: ['El plan del segundo pedido salió con atajos.', 'Alguno va a aparecer en el peor momento.'],
  rosa_se_fue_bien: ['Rosa se fue sin deudas y con la puerta abierta.', 'Guardó tu número.'],
  rosa_se_fue_dolida: ['Rosa se fue sintiendo que te debía algo.', 'Le va a costar volver a llamarte.'],
  salida_ordenada: ['La salida de Rosa quedó en regla, paso por paso.', 'Su certificado estará listo en 48 horas.'],
  horario_cuidado: ['Acordaste con Carla correr tu horario en lugar de alargarlo.', 'Trabajarás de noche, pero no el doble.'],
  horario_doble: ['Aceptaste sumar las noches a tus días.', 'El cansancio pasará la cuenta esta semana.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Hilandería', sub: 'Carla, Diego y tú', c: '#2F6B3F' },
  carla: { n: 'Carla Zegarra', sub: 'Jefa de RR.HH.', who: 'carla' },
  diego: { n: 'Diego Paredes', sub: 'Practicante de Contabilidad', who: 'diego' },
  rosa: { n: 'Rosa Huamaní', sub: 'Operaria · tejido', who: 'rosa' },
  justina: { n: 'Sra. Justina Mamani', sub: 'Supervisora de urdido', who: 'justina' },
};

export const WSP = [
  { chat: 'carla', t: '07:22', de: 'Carla', txt: 'Reunión a las 8:00. Producción ya mandó su plan. Léelo antes que yo: con el café no veo nada.' },
  { chat: 'justina', t: '10:05', de: 'Justina', txt: 'Hijita, mi primera ahijada ya remalla derechito. La segunda llora. La tercera no vino. ¿Eso se anota?', si: 'justina_madrina' },
  { chat: 'diego', t: '12:20', de: 'Diego', txt: '¿Almorzamos? Tengo que contarte algo y no sé si te va a gustar.' },
  { chat: 'grupo', t: '15:30', de: 'Carla', txt: 'Aprobado por Gerencia: 60 personas en tres grupos. El de noche arranca el miércoles con las que ya tenemos.' },
];

export const CORREOS = [
  { t: '07:25', de: 'Don Teófilo Ccama', para: 'RR.HH.; Gerencia de Planta', asunto: 'Plan de ingreso · 60 operarias', html: '<p>Adjunto mi plan. Está ajustado, pero sale. Hamburgo no espera y yo tampoco.</p><p>T. Ccama</p>' },
  { t: '14:10', de: 'Clínica ocupacional', para: 'RR.HH.', asunto: 'Cupos para exámenes de ingreso', html: '<p>Podemos atender a 15 personas por día desde mañana. Los resultados de aptitud salen en 24 horas.</p>' },
];

export const QUIZ = [
  { q: 'Rosa pide que la exoneren de los 30 días de aviso y nadie le responde por escrito. ¿Qué pasa al tercer día?', ops: ['Debe quedarse los 30 días', 'Se entiende que aceptaron su pedido', 'Pierde sus pagos', 'Tiene que presentar otra carta'], ok: 1, por: 'Si la empresa no la rechaza por escrito dentro del tercer día, la exoneración se entiende aceptada (D.S. 003-97-TR, art. 18).' },
  { q: '¿En cuánto tiempo se entrega el certificado de trabajo después del cese?', ops: ['48 horas', '15 días', 'Un mes', 'Solo si lo pide un juez'], ok: 0, por: 'El certificado y los pagos pendientes se entregan dentro de las 48 horas del cese.' },
  { q: 'Producción quiere «probar» a las nuevas tres días antes de firmar contrato. ¿Qué respondes?', ops: ['Que sí, si les pagan el pasaje', 'Que si trabajan, ya hay relación laboral: contrato y alta desde el primer día', 'Que sí, si firman una declaración', 'Que solo dos días'], ok: 1, por: 'Para eso existe el periodo de prueba, que va dentro del contrato y en planilla.' },
  { q: '¿Cuál es el máximo diario en prácticas profesionales?', ops: ['6 horas', '8 horas', '10 horas con permiso', 'No hay límite si la practicante acepta'], ok: 1, por: 'La Ley 28518 fija hasta 8 horas diarias y 48 semanales.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'k1', t: '07:30', ch: 'documento', who: null, titulo: 'Sesenta en tres semanas', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de RR.HH.', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: () => `<p>Don Teófilo escribió su plan a mano y alguien le tomó una foto torcida. Se nota que no durmió: hay números tachados y una mancha de té.</p><p>Muchas ideas son buenas. Otras son atajos. En media hora, esto estará en la mesa de Gerencia. <mark class="clave">Decide qué no puede llegar así</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que hay que cambiar antes de la reunión.',
    doc: { t: 'Plan de ingreso · Segundo pedido', sub: 'Preparado por: Producción' },
    lines: [
      { id: 'grupos', t: 'Tres grupos de 20 personas, uno por semana, para poder enseñarles bien.' },
      { id: 'prueba', t: 'Primeros tres días «de prueba», con pasaje y almuerzo. Contrato, solo para las que sirvan.', bad: 'ley', why: 'Si trabajan, ya hay relación laboral. El periodo de prueba existe, pero dentro del contrato y en planilla.' },
      { id: 'examen', t: 'Exámenes médicos «cuando la clínica pueda», para no atrasar el ingreso.', bad: 'ley', why: 'Son 15 cupos por día. Alcanza si se programa hoy. Entrar sin examen deja a la persona y a la empresa sin protección.' },
      { id: 'madrinas', t: 'Una madrina por cada cuatro nuevas, según el resultado del piloto.' },
      { id: 'he', t: 'Dos horas extra diarias para las antiguas hasta diciembre. «Ya hablé con ellas».', bad: 'ley', why: 'El sobretiempo es voluntario y se acuerda con cada una. Es lo que la empresa le prometió a la auditoría hace seis días.' },
      { id: 'noche', t: 'Turno de noche, con supervisor propio desde el miércoles.', duda: 'Es legal, y falta algo: cómo vuelven a su casa y quién atiende una emergencia.' },
      { id: 'pago', t: 'Pago quincenal, con la sobretasa nocturna configurada antes del ingreso.' },
    ],
    res: ({ missLey }) => ({
      out: missLey ? 'La gerente lee el plan en voz alta. Se detiene en una línea y mira a Carla: «¿Esto lo revisó RR.HH.?». Carla no te mira. Es peor.' : 'Carla lleva tu versión. Don Teófilo la lee entera: «Me ha quitado cuatro días, señorita». La gerente aprueba. El primer grupo entrará el jueves y no hoy, y Don Teófilo te lo va a recordar toda la semana.',
      flags: [missLey ? 'plan_atajos' : 'plan_legal'], cartera: { sesenta: missLey ? 'Aprobado con observaciones' : 'Aprobado, con exámenes y contratos' }, rel: { teofilo: missLey ? 0 : -1, carla: missLey ? 0 : 1 },
      pro: { ok: 'Corregir un plan no es frenarlo: es decir cómo sí se puede.', risk: 'Un atajo en el ingreso se paga cuando alguien se accidenta el segundo día.', info: 'Lleva siempre la alternativa: «15 exámenes por día, desde mañana».' },
      kusi: missLey ? ['preocupado', 'Algo se nos pasó en esa hoja…'] : ['pensando', 'Bien hecho. Pero Don Teófilo ya no está contento.'],
    }),
    rules: [[LEY, 'El periodo de prueba va dentro del contrato: no es un tiempo anterior sin planilla.'], [BP, 'Si quitas un atajo, propone el camino.']],
    mirada: { ve: 'Cuando hay prisa, nadie propone «incumplamos la ley». Proponen «probemos tres días» o «ya hablé con ellas». La profesional aprende a reconocer esas frases. Y sabe que decir que no tiene un costo: atrasa, incomoda y a veces te quedas sola con la razón.', visual: { tipo: 'cambio', titulo: 'Del atajo al camino', pares: [['Tres días de prueba sin contrato', 'Contrato con periodo de prueba'], ['Examen «cuando se pueda»', '15 por día, desde mañana'], ['«Ya hablé con ellas»', 'Acuerdo escrito con cada una']] } },
  },
  {
    id: 'k2', t: '09:00', ch: 'presencial', who: 'rosa', titulo: 'La hoja doblada', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Ventanilla de RR.HH.', show: ['personas', 'etica', 'confianza'],
    body: (n, F) => `<p>Rosa trae la misma hoja doblada del viernes. Ahora sí está escrita. Es su renuncia.</p><p>${F.has('rosa_se_queda') ? '«Me dieron el turno de día, señorita, y yo estaba contenta. Pero en el taller entro a las ocho y salgo a las cinco. Y está a tres cuadras.»' : '«Ya no quiero otra noche, señorita. El taller está a tres cuadras de mi casa.»'} Baja la voz: «Me pagan un poquito menos. Contrato me hacen después, dice la señora».</p><p><mark class="clave">«No se moleste conmigo»</mark>, te pide. «Usted hizo tanto…»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no te debe nada, recibir su carta y contarle, sin rodeos, qué arriesga si trabaja sin contrato.',
        res: { q: 'buena', fx: { personas: 4, etica: 4, confianza: 1 }, rel: { rosa: 1 }, flags: ['rosa_se_fue_bien'], cartera: { rosa: 'Renunció. Pide salir hoy' },
          out: 'Le explicas: sin contrato no hay seguro, y si no le pagan, será su palabra contra la de la señora. Rosa escucha. «Ya sé, señorita. Pero son tres cuadras.» Se va igual. Te quedas con su carta en la mano y un nudo que no esperabas.',
          pro: { ok: 'Le diste la información y no la usaste para retenerla.', risk: 'Te dolerá: hacer bien tu trabajo no garantiza que la gente se quede.', info: 'Anota tu número en un papel. No cuesta nada y puede importar.' }, kusi: ['triste', 'Se va. Y no hiciste nada mal.'] } },
      { id: 'b', label: 'Pedirle una semana más para conseguirle algo mejor: ya la conocen y sería una pena perder el avance.',
        res: { q: 'riesgosa', fx: { personas: -3, etica: -2 }, rel: { rosa: -1 }, flags: ['rosa_se_fue_dolida'], cartera: { rosa: 'Renunció, incómoda' },
          out: 'Rosa se queda callada. «Es que ya dije que sí, señorita.» Deja la carta y se disculpa tres veces. Por su cara, sale sintiendo que te falló a ti.',
          pro: { ok: 'Quieres ayudarla de verdad.', risk: 'Le pides tiempo por el avance de la planta y por el tuyo, no por el de ella.' }, kusi: ['pensando', '¿Se lo pediste por ella o por ti?'] } },
      { id: 'c', label: 'Recibir la carta con cariño y desearle suerte, sin mencionar lo del contrato: ya es una decisión tomada.',
        res: { q: 'aceptable', fx: { personas: 2, etica: -1 }, flags: ['rosa_se_fue_bien'], cartera: { rosa: 'Renunció. Pide salir hoy' },
          out: 'Rosa sonríe, aliviada de que no la regañes. Te da un abrazo rápido. Ya en la puerta duda: «¿Está bien que el contrato sea después?». La sirena tapa tu respuesta.',
          pro: { ok: 'Respetas su decisión.', risk: 'Respetar no obliga a callar. Te dio el dato para que le dijeras algo.' }, kusi: ['pensando', 'Lo del contrato quedó en el aire…'] } },
    ],
    rules: [[LEY, 'La renuncia es decisión de quien trabaja y se presenta por escrito (D.S. 003-97-TR, art. 18).'], [BP, 'Informa aunque ya haya decidido. Y no cobres los favores.']],
    mirada: { ve: 'Uno de los golpes del oficio es este: moviste turnos, discutiste y escribiste reglas para que una persona se quede, y se va por tres cuadras. No es ingratitud ni un fracaso. Su vida es más grande que tu empresa. Lo que sí depende de ti es que se vaya informada y sin sentir que te debe algo.', visual: { tipo: 'balanza', a: { t: 'Lo que tú ves', items: ['Seguro', 'Contrato', 'Pago puntual'] }, b: { t: 'Lo que ella ve', items: ['Tres cuadras', 'Joaquín no duerme solo', 'Salir a las cinco'] } } },
  },
  {
    id: 'k3', t: '10:20', ch: 'documento', who: null, titulo: 'Irse también es un proceso', banner: 'assets/esc/escritorio.webp', lugar: 'Oficina de RR.HH.', show: ['cumplimiento', 'calidad'],
    body: () => `<p>Has ayudado a entrar a cuarenta personas. Es la primera vez que ayudas a salir a una.</p><p>Rosa pide que la exoneren de los 30 días. Trabajó menos de un mes: todavía no le toca CTS, pero sí hasta el último día trabajado y cada noche con su sobretasa. <mark class="clave">Carla te pide el orden de los pasos</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena la salida de Rosa. Usa las flechas.', boton: 'Mostrárselo a Carla',
    items: [
      { id: 'carta', t: 'Recibir su carta y sellarle una copia con la fecha', por: 'La copia sellada la protege a ella y a la empresa.' },
      { id: 'exo', t: 'Responder por escrito su pedido de exoneración', por: 'Si no se rechaza por escrito dentro del tercer día, se entiende aceptado.' },
      { id: 'horas', t: 'Confirmar sus últimas horas y noches con el cuaderno de la línea', por: 'Se revisa antes de calcular. Así no se repite lo de su boleta.' },
      { id: 'baja', t: 'Darla de baja en el T-Registro', por: 'Al día siguiente de su último día.' },
      { id: 'pago', t: 'Pagarle lo pendiente y entregarle su certificado de trabajo', por: 'Dentro de las 48 horas del cese.' },
    ],
    res: (bien, total) => {
      const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, calidad: q === 'buena' ? 2 : 0 }, flags: q === 'riesgosa' ? [] : ['salida_ordenada'], cartera: { rosa: q === 'riesgosa' ? 'Salida por revisar' : 'Salida en curso: 48 horas' },
        out: q === 'buena' ? 'Carla firma la exoneración a las once. Al revisar el cuaderno aparece una noche que el sistema no tenía. Esta vez la encontraste antes de pagar.' : 'Carla corrige tu lista con lápiz: «Primero las horas y después el cálculo. Si no, pagamos dos veces el mismo error».',
        pro: { ok: 'Una salida ordenada cierra bien la historia y evita reclamos.', risk: 'Lo que se paga mal al final es lo que más se recuerda.', info: 'El certificado indica el tiempo de servicios y la labor que hizo.' },
        kusi: [q === 'buena' ? 'animo' : 'pensando', q === 'buena' ? 'Se va con todo en regla. Eso también es cuidarla.' : 'Horas primero, cuentas después.'] };
    },
    rules: [[LEY, 'Pagos pendientes y certificado de trabajo: dentro de las 48 horas del cese.'], [BP, 'Confirma las horas antes de calcular.']],
    mirada: { ve: 'En las prácticas se habla mucho de cómo entra la gente y casi nada de cómo sale. Pero la última impresión la lleva a su barrio. Quien se va con su pago completo y su certificado a tiempo puede recomendar la empresa, o volver.', visual: { tipo: 'linea', titulo: 'La salida de Rosa', hitos: [['Lunes', 'Carta y exoneración'], ['Lunes, 17:00', 'Último turno'], ['Martes', 'Baja en el T-Registro'], ['Miércoles', 'Pago y certificado']] } },
  },
  {
    id: 'k4', t: '11:50', ch: 'presencial', who: 'hugo', titulo: 'Lo que pasa de noche', banner: 'assets/foto/taller.webp', lugar: 'Taller de mantenimiento', show: ['personas', 'calidad'],
    body: () => `<p>Nadie de la oficina ha visto nunca un turno de noche. Hugo sí: lleva seis años en él. Se quedó hoy hasta el mediodía por una máquina, y tiene los ojos rojos.</p><p>«¿Usted va a venir de noche, señorita?» Se ríe, nervioso. «Entonces <mark class="clave">pregúnteme bien, porque yo no soy de hablar</mark>.»</p>`,
    type: 'ask', max: 2, prompt: 'Elige dos preguntas para Hugo.',
    opts: [
      { id: 'volver', label: '¿Cómo vuelven a su casa las que salen tarde?', info: '«Hay un bus de la empresa. Pero sale cuando se llena. Si son pocas, esperan. A veces alguien se ofrece a llevarlas.» No dice quién.' },
      { id: 'jefe', label: '¿Quién manda de noche?', info: '«El señor Oswaldo, de acabados. Es bueno en lo suyo, ¿ah? Con él la línea no se cae.» Mira la llave que tiene en la mano. «Con las nuevas es… bromista.» Y cambia de tema.' },
      { id: 'emergencia', label: 'Si alguien se corta a las dos de la mañana, ¿qué hacen?', info: '«Yo tengo la llave del botiquín.» Piensa un segundo. «Si estoy arriba, en la caldera, tienen que ir a buscarme.»' },
      { id: 'gusta', label: '¿Qué tiene de bueno la noche?', info: '«Que nadie te apura con papeles. Y se ve el Misti cuando amanece.» Es la primera vez que lo ves sonreír.' },
    ],
    res: picks => ({ q: null, fx: { personas: 2, calidad: picks.includes('jefe') || picks.includes('emergencia') ? 2 : 1 }, flags: picks.includes('jefe') ? ['hugo_aviso'] : [], cartera: { noche: 'Faltan respuestas sobre la noche' },
      out: 'Sales con dos respuestas y la sensación de que Hugo quería decirte una más. En la puerta agrega: «No diga que yo le dije». No sabes qué parte.',
      kusi: ['curioso', 'A veces importa más dónde se queda callado.'] }),
    mirada: { ve: 'La gente de noche siente que la oficina la olvida, y suele tener razón. Quien quiera entender un turno pregunta por lo concreto: cómo vuelven, quién manda y quién tiene la llave. Y escucha las pausas: «es bromista» puede no querer decir nada, o puede ser un aviso.' },
  },
  {
    id: 'k5', t: '13:00', ch: 'presencial', who: 'diego', titulo: 'Una sola vacante', banner: 'assets/foto/cafe.webp', lugar: 'Comedor de la planta', show: ['confianza', 'personas'],
    body: () => `<p>Hay chaque de tripas. Diego no ha tocado el suyo.</p><p>«Me enteré de algo por el presupuesto. En enero abren una plaza de asistente. <mark class="clave">Una. Y somos dos practicantes.</mark>» Mueve la cuchara. «Yo no debería haberte contado. Pero si te enterabas por otro lado, me ibas a odiar.»</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle la verdad: que tú también la quieres.',
        res: { q: null, fx: { confianza: 2 }, rel: { diego: 1 }, flags: ['diego_claro'], out: 'Se hace un silencio largo. «Ya, pues», dice al fin. «Al menos nadie va a tener que hacerse el sorprendido.» Te da su pan. No sabes si es un gesto de amistad o de tregua.', kusi: ['pensando', 'Honestos los dos. Igual pica un poquito.'] } },
      { id: 'b', label: 'Decirle que falta mucho para enero y hablar de otra cosa.',
        res: { q: null, fx: { confianza: -1 }, flags: ['diego_tenso'], out: 'Diego asiente demasiado rápido. Hablan del partido del domingo. Toda la tarde te preguntas si se dio cuenta. Se dio cuenta.', kusi: ['pensando', 'Eso sonó a «sí la quiero».'] } },
    ],
    mirada: { ve: 'Te pueden caer bien las personas con quienes compites. No hace falta elegir entre ser leal y tener ambición, pero sí conviene decirlo en voz alta. Lo que daña una amistad de trabajo pocas veces es la vacante. Es enterarse tarde. Además, ese dato salió de un presupuesto: Diego tampoco lo hace todo bien.' },
  },
  {
    id: 'k6', t: '16:30', ch: 'presencial', who: 'carla', titulo: '«Solo esta semana»', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Oficina de RR.HH.', show: ['cumplimiento', 'confianza', 'personas'],
    body: () => `<p>Carla cierra la puerta. Tiene tres pestañas de Excel abiertas y una galleta a medio comer.</p><p>«Necesito a alguien de RR.HH. en el arranque del turno de noche. Yo no puedo: mi mamá está mal y la cuido desde las siete.» Es la primera vez que te cuenta algo suyo. «¿Te puedes quedar hasta las diez y media, miércoles y jueves? <mark class="clave">Además de tu horario. Solo esta semana.</mark>»</p><p>Es la misma Carla que te hizo corregir tu convenio porque decía más de ocho horas.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Ofrecerte para la noche, pero entrando esos días a las dos: mismas horas, otro turno. Y decirle qué no saldrá en la mañana.',
        res: { q: 'buena', fx: { cumplimiento: 4, confianza: 2, tiempo: -2 }, rel: { carla: 0 }, flags: ['horario_cuidado'], cartera: { horario: 'Miércoles y jueves, de 14:00 a 22:30' },
          out: 'Carla mira la pantalla. «Yo misma te lo corregí en el convenio, ¿no?» Se frota la cara. «Ya. Entras a las dos.» Lo escribe en un correo. Pero los legajos de la mañana se quedan sin hacer, y esa noche Carla los hace en su casa. Lo sabes por la hora en que los sube: 23:52.',
          pro: { ok: 'Ayudas de verdad sin romper el límite que la ley pone por ti.', risk: 'Tu límite no desaparece el trabajo: alguien lo carga. Díganselo a Gerencia.', info: 'Pídelo por escrito: si pasa algo a las diez de la noche, tiene que constar por qué estabas ahí.' }, kusi: ['pensando', 'Era lo justo. Y a Carla igual le costó.'] } },
      { id: 'b', label: 'Aceptar: Carla nunca pide nada para ella, y son solo dos noches.',
        res: { q: 'riesgosa', fx: { cumplimiento: -4, confianza: 3, personas: 1 }, rel: { carla: 1 }, flags: ['horario_doble'], cartera: { horario: 'Días de 15 horas esta semana' },
          out: '«Eres un sol», dice Carla, y se le quiebra un poco la voz. Te sientes bien. También acabas de aceptar dos días de quince horas en unas prácticas que permiten ocho.',
          pro: { ok: 'La acompañas en un mal momento.', risk: 'Una practicante agotada se equivoca con datos de otras personas. Y la infracción la paga la empresa.' }, kusi: ['preocupado', 'Quince horas… ¿y quién te cuida a ti?'] } },
      { id: 'c', label: 'Recordarle que tu convenio dice ocho horas y que no puedes quedarte.',
        res: { q: 'aceptable', fx: { cumplimiento: 3, confianza: -2 }, rel: { carla: -1 }, flags: ['horario_cuidado'], cartera: { horario: 'Miércoles y jueves, de 14:00 a 22:30' },
          out: '«Tienes razón», dice Carla, muy formal. No vuelve a mencionar a su mamá. A las seis te escribe que mejor entres a las dos esos días. La solución estaba ahí. Faltó decírsela junto con el no.',
          pro: { ok: 'Conoces tu límite y lo dices.', risk: 'Te contó algo difícil y le contestaste con una cláusula.' }, kusi: ['pensando', 'Cierto, pero sonó a portazo.'] } },
    ],
    rules: [[LEY, 'Las prácticas profesionales tienen un máximo de 8 horas diarias y 48 semanales (Ley 28518).'], [BP, 'Un límite se dice junto con una alternativa.']],
    mirada: { ve: 'Quien mejor conoce la regla también la rompe cuando está cansada. Carla no es hipócrita: es una jefa sin equipo y una hija con miedo. Puedes entenderla y cuidarte a la vez. Los abusos que más cuesta frenar no llegan con gritos, sino de gente que quieres y que te lo pide por favor.', visual: { tipo: 'matriz', x: 'Cuidas a Carla', y: 'Te cuidas tú', cuadrantes: ['Te cierras', 'Propones otro turno', 'No dices nada', 'Aceptas el doble'], items: [['«Mi convenio dice 8 horas»', .2, .85], ['Entrar a las dos', .8, .85], ['Quedarte hasta las 22:30', .85, .15]] } },
  },
  {
    id: 'k7', t: '17:20', ch: 'whatsapp', who: null, titulo: 'El último mensaje a Rosa', banner: 'assets/esc/camino.webp', show: ['personas', 'cumplimiento'],
    body: () => `<p>Rosa salió a las cinco. Entregó su credencial y su mascarilla, y se despidió de la señora Justina, que no quiso soltarla.</p><p>Tiene que volver el miércoles por su pago y su certificado. <mark class="clave">Le escribes para que no se quede con dudas</mark>.</p>`,
    type: 'compose', enviaA: 'rosa', para: 'Para: Rosa Huamaní', boton: 'Enviar el WhatsApp', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué va a recibir', ops: [
        { id: 'q1', t: 'Rosa, el miércoles tendrás tu pago hasta hoy, con todas tus noches, y tu certificado de trabajo.', ok: true, por: 'Fecha y contenido claros.' },
        { id: 'q2', t: 'Rosa, tu liquidación se procesará según los plazos de ley.', ok: false, por: 'Es correcto, pero no le dice qué ni cuándo.' }] },
      { id: 'reclamo', t: 'Si algo no cuadra', ops: [
        { id: 'r1', t: 'Revísalo con calma antes de firmar. Si falta algo, me dices.', ok: true, por: 'Le das permiso para dudar.' },
        { id: 'r2', t: 'Ya lo revisamos todo, solo vienes a firmar.', ok: false, por: 'El primer día Rosa preguntó «¿firmo nomás?». No la devuelvas ahí.' }] },
      { id: 'puerta', t: 'Cómo te despides', ops: [
        { id: 'p1', t: 'Que te vaya bonito en el taller. Este es mi número, por cualquier cosa.', ok: true, por: 'Puerta abierta, sin promesas.' },
        { id: 'p2', t: 'Si te arrepientes, aquí siempre vas a tener tu puesto.', ok: false, por: 'Suena lindo y no depende de ti.' }] },
    ],
    res: sel => {
      const b = ['q1', 'r1', 'p1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 4 : 1, cumplimiento: q === 'buena' ? 2 : 0 }, flags: Object.values(sel).includes('p2') ? ['promesa_rosa'] : [], cartera: { rosa: 'Pago y certificado, el miércoles' },
        out: q === 'buena' ? 'Rosa responde con una foto: Joaquín en la puerta del taller, con una chompa que le queda grande. «Ya, señorita. Gracias.»' : 'Rosa responde «ya, señorita». Lo lees dos veces. Es lo mismo que decía cuando no entendía.',
        pro: { ok: 'Claro, con fecha y sin promesas que no son tuyas.', risk: 'Una promesa amable que no puedes cumplir duele más que un silencio.', info: 'Guarda la conversación con su salida: es la constancia de que se le informó.' },
        kusi: ['animo', 'Adiós, Rosa. O hasta luego.'] };
    },
    rules: [[BP, 'No prometas en nombre de la empresa lo que tú no decides.']],
    mirada: { ve: 'La Rosa del primer día quería firmar sin leer. La de hoy se va sabiendo que puede revisar y reclamar. Quizá eso fue lo que le dejaste, y no el turno. Las despedidas bien hechas son cortas: qué, cuándo y dónde encontrarte.' },
  },
];

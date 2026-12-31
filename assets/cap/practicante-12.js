// Practicante de RR.HH. · Capítulo 12 · «Veinte minutos» · Semana 3, martes.
// Prueba práctica de noventa postulantes: qué es una prueba justa cuando quieres a la gente que la rinde.
// Normas citadas:
// - Código de los Niños y Adolescentes, art. 57: trabajo nocturno de adolescentes (19:00 a 7:00) prohibido, salvo autorización judicial y hasta 4 horas.
// - D.S. 009-2022-MIMP: relación de trabajos peligrosos para adolescentes. La autorización la da la Autoridad de Trabajo, no los padres.
// - Ley 26772: prohíbe discriminar en las ofertas de empleo. D.S. 003-97-TR, art. 29: nadie puede ser despedido por reclamar.
// - Ley 29733: datos personales en referencias laborales.

export const CAP = {
  n: 12, titulo: 'Veinte minutos', dia: 'Semana 3, martes', foto: 'assets/foto/taller.webp',
  lugar: 'Hilandería Andina · Línea de tejido',
  inicio: '07:10', fin: '19:00', cierreHora: '18:30',
  apertura: 'Noventa personas hacen fila desde las seis. Cada una tendrá veinte minutos frente a una máquina. Una es sobrina de la señora Justina. Otra tiene diecisiete años.', boton: 'Abrir la portería',
  kusi: 'Noventa personas y trajeron su propio banquito. Vienen en serio.',
  lead: 'Armaste una prueba igual para todas, le dijiste que no a alguien que quieres, frenaste un ingreso que la ley no permite y aprendiste qué parte de una referencia no se usa.',
  reflexion: '¿A quién te costó más decirle que no hoy? ¿Por qué?',
  siguiente: { n: 13, titulo: 'El turno de noche', dia: 'Semana 3, miércoles' },
};

export const CARTERA = [
  { id: 'prueba', p: 'Prueba práctica · 90 postulantes', j: 'Don Teófilo · Tejido', d: 0, e: 'Empieza a las 8:30' },
  { id: 'maribel', p: 'Maribel, sobrina de Justina', j: 'Sra. Justina · Urdido', d: 0, e: 'Postula al grupo 1' },
  { id: 'luz', p: 'Luz Anccasi', j: 'RR.HH.', d: 0, e: 'Documentos por revisar' },
  { id: 'referencias', p: 'Referencias laborales', j: 'RR.HH.', d: 0, e: 'Tres por llamar' },
  { id: 'respuesta', p: 'Respuesta a quienes no pasen', j: 'RR.HH.', d: 0, e: 'Nadie lo ha pedido' },
];

export const FUTURO = {
  prueba_justa: ['Diseñaste una prueba igual y medible para todas.', 'Si alguien reclama, podrás explicar cada puntaje.'],
  prueba_floja: ['La prueba quedó con criterios poco claros.', 'Más de una persona preguntará por qué no pasó.'],
  tema_guardado: ['No le contaste la prueba a Justina.', 'Maribel la rindió como las demás.'],
  tema_filtrado: ['Le diste una ventaja a la sobrina de Justina.', 'Alguien vio el papel.'],
  luz_espera: ['Luz no entró. Sabe por qué, y qué fecha anotar.', 'Cumple dieciocho en once días.'],
  luz_dentro: ['Luz entró con diecisiete años.', 'Mañana el turno empieza a las dos de la tarde y termina de noche.'],
  referencia_limpia: ['Descartaste el comentario sobre un reclamo legal.', 'Nadie perdió un trabajo por haber reclamado.'],
  referencia_sesgada: ['Un reclamo legal pesó en tu decisión.', 'Eso es una represalia, aunque nadie la llame así.'],
  respondidas: ['Las que no pasaron recibieron respuesta.', 'Varias volverán a postular.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Hilandería', sub: 'Carla, Diego y tú', c: '#2F6B3F' },
  carla: { n: 'Carla Zegarra', sub: 'Jefa de RR.HH.', who: 'carla' },
  justina: { n: 'Sra. Justina Mamani', sub: 'Supervisora de urdido', who: 'justina' },
  teofilo: { n: 'Don Teófilo', sub: 'Jefe de producción', who: 'teofilo' },
  diego: { n: 'Diego Paredes', sub: 'Practicante de Contabilidad', who: 'diego' },
};

export const WSP = [
  { chat: 'grupo', t: '07:12', de: 'Carla', txt: 'Hay fila hasta la avenida. Que alguien les lleve agua. No, alguien no: tú, por favor 🙏' },
  { chat: 'teofilo', t: '11:15', de: 'Don Teófilo', txt: 'Van 41. Hay una señora de 52 que remalla mejor que yo.' },
  { chat: 'justina', t: '14:20', de: 'Justina', txt: 'Ya me contó Maribel. No se preocupe, señorita.', no: 'tema_filtrado' },
  { chat: 'justina', t: '14:20', de: 'Justina', txt: 'Hijita, Maribel dice que una chica la vio con el papelito. ¿Qué hago?', si: 'tema_filtrado' },
  { chat: 'diego', t: '18:10', de: 'Diego', txt: '¿Cuántas pasaron? En Contabilidad hicimos apuestas. Yo dije 55. Por favor, dime 55.' },
];

export const CORREOS = [
  { t: '07:40', de: 'Carla Zegarra', para: 'Practicante de RR.HH.', asunto: 'Prueba de hoy', html: '<p>Necesitamos 20 personas para el primer grupo y 10 en lista de espera. Tú llevas la hoja de puntajes y Don Teófilo evalúa la costura. Si discuten, gana la hoja.</p><p>Carla</p>' },
  { t: '16:20', de: 'Don Teófilo Ccama', para: 'RR.HH.', asunto: 'La chica Luz', html: '<p>La chica Luz sacó 18 de 20. ¿Por qué no está en mi lista?</p><p>T. Ccama</p>' },
];

export const QUIZ = [
  { q: 'Una postulante de 17 años pasó la prueba y trae permiso de su mamá. ¿Puede entrar al turno de noche?', ops: ['Sí, con el permiso de su mamá', 'No: entre las 19:00 y las 7:00 está prohibido para adolescentes, salvo autorización de un juez', 'Sí, si gana lo mismo', 'Sí, si faltan pocos días para su cumpleaños'], ok: 1, por: 'Lo dice el art. 57 del Código de los Niños y Adolescentes. El permiso de los padres no basta.' },
  { q: 'Un antiguo jefe te dice: «Trabaja muy bien, pero nos denunció por horas extra». ¿Qué haces con ese dato?', ops: ['Lo anotas como alerta', 'No lo usas: reclamar un derecho no es una falta', 'Le preguntas a la postulante por qué denunció', 'Se lo cuentas al jefe de producción'], ok: 1, por: 'Descartar a alguien por haber reclamado es una represalia.' },
  { q: '¿Qué hace justa a una prueba práctica?', ops: ['Que sea difícil', 'Que todas tengan la misma tarea, el mismo tiempo y la misma hoja de puntajes', 'Que la evalúe el jefe a su criterio', 'Que nadie sepa qué se mide'], ok: 1, por: 'La misma vara para todas, y poder explicarla.' },
  { q: 'La sobrina de una compañera postula. ¿Qué corresponde?', ops: ['Descartarla para evitar problemas', 'Dejarla postular como cualquiera y que su tía no participe', 'Darle prioridad por ser recomendada', 'Contarle el tema de la prueba'], ok: 1, por: 'Tener familia en la empresa no es un mérito ni una falta. Lo que se cuida es quién decide.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'l1', t: '07:30', ch: 'documento', who: null, titulo: 'La misma vara', banner: 'assets/esc/planilla.webp', lugar: 'Línea de tejido', show: ['calidad', 'etica'],
    body: (n, F) => `<p>Llevaste agua a la fila. Una señora te ofreció pan; un chico te preguntó si podía postular siendo hombre.</p><p>La prueba dura veinte minutos: remallar una manga. Don Teófilo la califica «al ojo». ${F.has('matriz_buena') ? 'Tu matriz de los CV te sirve de base, pero' : 'Pero'} hoy hay noventa personas y una mañana. <mark class="clave">Falta una hoja que mida igual a la primera y a la última</mark>.</p>`,
    type: 'builder', prompt: 'Arma la prueba.', boton: 'Imprimir 90 hojas',
    bloques: [
      { id: 'mide', t: 'Qué se mide', n: 2, ops: [
        { id: 'm1', t: 'Costura derecha: puntos sueltos en 20 centímetros.', ok: true, por: 'Se cuenta. No se opina.' },
        { id: 'm2', t: 'Seguridad: para la máquina antes de meter la mano.', ok: true, por: 'Es lo que más accidentes causa entre las nuevas.' },
        { id: 'm3', t: 'Actitud y ganas.', ok: false, por: 'Quien está nerviosa parece sin ganas.' }] },
      { id: 'igual', t: 'Qué debe ser igual', n: 2, ops: [
        { id: 'i1', t: 'Tres minutos para conocer la máquina, antes de que corra el tiempo.', ok: true, por: 'Quien nunca usó ese modelo no parte en desventaja.' },
        { id: 'i2', t: 'Instrucciones escritas y mostradas, no solo dichas.', ok: true, por: 'Sirve a quien no oye bien, a quien se pone nerviosa y a quien piensa en quechua.' },
        { id: 'i3', t: 'Más tiempo para las que vienen de más lejos.', ok: false, por: 'Es amable, pero cambia la vara. Mejor deja que lleguen y descansen.' }] },
      { id: 'quien', t: 'Quién califica', n: 1, ops: [
        { id: 'c1', t: 'Dos personas por separado. Si difieren en más de dos puntos, se vuelve a mirar la pieza.', ok: true, por: 'La pieza se queda sobre la mesa: no hay que fiarse de la memoria.' },
        { id: 'c2', t: 'Don Teófilo solo, porque tiene más experiencia.', ok: false, por: 'Sabe mucho, y a la número setenta también se le cansa el ojo.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, etica: q === 'buena' ? 2 : 0 }, flags: [q === 'buena' ? 'prueba_justa' : 'prueba_floja'], cartera: { prueba: q === 'buena' ? 'Hoja lista, dos calificadores' : 'Hoja incompleta' },
        out: q === 'buena' ? 'En la número doce, Don Teófilo pone 9 y tú 14. Miran la pieza juntos. «La costura está bien», admite. «Es que masca chicle.» Se queda con 14.' : 'A media mañana ya hay tres hojas llenas de notas como «regular» y «buena chica». Nadie recuerda qué significaban.',
        pro: { ok: 'Con una pieza sobre la mesa se discute la costura y no a la persona.', risk: 'Lo que no se define antes se inventa después.', info: 'Numera las piezas en lugar de ponerles nombre.' }, kusi: [q === 'buena' ? 'celebra' : 'pensando', q === 'buena' ? '¡Ganó la pieza, no el chicle!' : '¿Qué quiere decir «regular»?'] }; },
    rules: [[BP, 'Misma tarea, mismo tiempo, misma hoja y dos miradas.']],
    mirada: { ve: 'Una prueba práctica le da una oportunidad a quien no sabe venderse en una entrevista. Pero también tiene trampas: la máquina que solo algunas conocen, la instrucción que solo se dice y el evaluador que se cansa. Ser justa no es ser blanda. Es decidir la vara antes de conocer a las personas.' },
  },
  {
    id: 'l2', t: '08:20', ch: 'presencial', who: 'justina', titulo: '«Solo dime qué les van a pedir»', banner: 'assets/foto2/pasillo.webp', lugar: 'Pasillo de la línea', show: ['etica', 'personas', 'confianza'],
    body: (n, F) => `<p>La señora Justina te lleva del brazo a un costado. ${F.has('justina_madrina') ? 'Ayer se quedó veinte minutos más con su ahijada que lloraba, y no los anotó.' : 'Trae dos cafés. Uno es para ti.'}</p><p>«Mi sobrina Maribel está en la fila. Cuida sola a su papá, hijita. Es buena, pero se pone nerviosa. No te pido que la pases, ¿ah? <mark class="clave">Solo dime qué les van a pedir</mark>, para que practique ahorita, en el baño, con un trapito.»</p><p>Es la misma mujer que siempre dice que en esta planta nadie debería entrar «por vara».</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no puedes, y anunciar a toda la fila lo que se va a medir, para que cualquiera practique.',
        res: { q: 'buena', fx: { etica: 5, personas: 2, tiempo: -1 }, rel: { justina: -1 }, flags: ['tema_guardado'], cartera: { maribel: 'Rinde como las demás' },
          out: 'Sales a la fila con la hoja en alto y la lees dos veces. Noventa personas practican en el aire. Justina no parece contenta: ella quería algo para Maribel y tú se lo diste a todas. Se lleva los dos cafés.',
          pro: { ok: 'Si el dato ayuda, se comparte con todas.', risk: 'Justina se va a sentir. Tener razón no evita eso.', info: 'Anota que tiene una sobrina postulando y que no participará en la evaluación.' }, kusi: ['pensando', 'Fue justo. Y nos quedamos sin café.'] } },
      { id: 'b', label: 'Darle solo una pista, sin el detalle: que practique remalle. Igual lo van a saber en diez minutos.',
        res: { q: 'riesgosa', fx: { etica: -4, confianza: -1 }, rel: { justina: 1 }, flags: ['tema_filtrado'], cartera: { maribel: 'Con ventaja' },
          out: '«Dios te bendiga, hijita.» Justina apunta algo en un papelito y se va rápido. En la fila, una chica con trenza ve cómo el papelito cambia de manos.',
          pro: { ok: 'No regalaste un puntaje.', risk: 'Diez minutos de ventaja son una ventaja. Y si se sabe, se duda de las noventa hojas.' }, kusi: ['preocupado', 'Alguien estaba mirando…'] } },
      { id: 'c', label: 'Proponerle que Maribel postule la próxima semana, para que nadie diga que entró por su tía.',
        res: { q: 'aceptable', fx: { etica: 1, personas: -3 }, rel: { justina: -1 }, flags: ['tema_guardado'], cartera: { maribel: 'Decide rendir hoy' },
          out: '«¿O sea que por ser mi sobrina tiene que esperar?» Se ofende, y tiene un punto. Maribel, que oyó todo, dice que rinde hoy y se pone en su sitio de la fila.',
          pro: { ok: 'Cuidas la apariencia del proceso.', risk: 'Castigar a alguien por su familia tampoco es justo.' }, kusi: ['pensando', 'Ni ventaja ni castigo.'] } },
    ],
    rules: [[BP, 'Un familiar puede postular. Quien es su familia no decide ni recibe información antes.']],
    mirada: { ve: 'Las varas no las piden personas malas. Las pide gente que te cuidó, con una razón que conmueve. Justina cree de verdad que nadie debe entrar por vara, y también cree que lo suyo no lo es. Todas tenemos una excepción preferida. La salida más limpia suele ser hacer público lo que te piden en secreto.', visual: { tipo: 'embudo', titulo: 'Quiénes sabían qué se iba a medir', niveles: [['Si lo anuncias', 90], ['Si se lo dices a Justina', 1]] } },
  },
  {
    id: 'l3', t: '10:15', ch: 'presencial', who: 'luz', titulo: 'Once días', banner: 'assets/esc/reloj.webp', lugar: 'Mesa de documentos', show: ['cumplimiento', 'personas', 'etica'],
    body: () => `<p>Luz Anccasi sacó 18 de 20: el segundo mejor puntaje. Mientras copias su DNI, haces la cuenta dos veces. <mark class="clave">Cumple dieciocho en once días</mark>.</p><p>«Mi mamá me firmó permiso.» Saca un papel con huella. «Tejo desde los nueve, señorita. En mi casa somos cinco y mi papá está mal de la espalda. Son once días nomás.» No llora. Se nota que pensó en llorar y decidió que no.</p><p>El primer grupo empieza en el turno que termina de noche.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle hoy mismo que no puede entrar, explicarle por qué, y dejar anotado su puntaje para el grupo que ingresa después de su cumpleaños.',
        res: { q: 'buena', fx: { cumplimiento: 5, etica: 3, personas: 1 }, rel: { teofilo: -1, luz: 0 }, flags: ['luz_espera'], cartera: { luz: 'Puntaje guardado. Puede volver en 11 días' },
          out: '«¿Y si en once días ya no hay sitio?» Le dices la verdad: que habrá otro grupo, que su puntaje vale, y que no puedes prometerle nada más. Luz dobla el permiso de su mamá en cuatro. «Once días de pasajes», dice. No te da las gracias. No tenía por qué.',
          pro: { ok: 'Le diste el motivo, una fecha y el límite de lo que puedes ofrecer.', risk: 'Para su casa son once días sin sueldo. Que sea lo correcto no lo hace gratis.', info: 'Consulta con Carla si algún programa municipal puede orientar a la familia.' }, kusi: ['triste', 'Era que no. Y qué feo se siente.'] } },
      { id: 'b', label: 'Hacerla entrar solo de día y sin máquina, ordenando conos, hasta que cumpla años.',
        res: { q: 'riesgosa', fx: { cumplimiento: -5, personas: 2 }, rel: { luz: 1 }, flags: ['luz_dentro'], cartera: { luz: 'Dentro, sin autorización' },
          out: 'Luz te abraza. Don Teófilo la pone en la bobinadora a los cuarenta minutos, «porque ahí hacía falta». Tú no lo ves: estás con la postulante sesenta y tres.',
          pro: { ok: 'Buscaste una salida intermedia, y de día.', risk: 'También de día se necesita autorización de la Autoridad de Trabajo. Y en una planta, «solo conos» dura una hora.' }, kusi: ['preocupado', '¿Quién la va a cuidar en esa línea?'] } },
      { id: 'c', label: 'Decirle que le falta un documento y que vuelva en dos semanas, para no hacerla sentir mal.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, etica: -3 }, flags: ['luz_espera'], cartera: { luz: 'Cree que le falta un papel' },
          out: 'Luz pregunta cuál documento. Improvisas. Al mediodía la ves en la portería, llamando a su mamá para que busque un papel que no existe.',
          pro: { ok: 'No entra, que es lo que manda la ley.', risk: 'Una mentira amable le hace gastar tiempo y pasajes que no tiene.' }, kusi: ['pensando', 'Está buscando un papel que inventaste…'] } },
    ],
    rules: [[LEY, 'Entre las 19:00 y las 7:00, el trabajo de adolescentes está prohibido, salvo autorización de un juez y hasta 4 horas (Código de los Niños y Adolescentes, art. 57).'], [LEY, 'De día, el permiso de los padres tampoco basta: autoriza la Autoridad de Trabajo, y nunca para trabajos peligrosos (D.S. 009-2022-MIMP).']],
    mirada: { ve: 'La ley no dice que Luz no sepa tejer. Dice que la noche y las máquinas pueden dañarla más que a una adulta, y que su necesidad no debe obligarla a aceptarlo. Once días parecen poco, hasta que uno de ellos trae un accidente. Lo difícil no es conocer la regla. Es decírsela a la cara a alguien que la cumple todo menos en la fecha.', visual: { tipo: 'linea', titulo: 'Lo que le puedes decir a Luz', hitos: [['Hoy', 'No, y este es el motivo'], ['Hoy', 'Tu puntaje queda guardado: 18 de 20'], ['En 11 días', 'Cumples 18 y puedes volver'], ['Lo que no sé', 'Si habrá vacante']] } },
  },
  {
    id: 'l4', t: '11:40', ch: 'documento', who: null, titulo: 'Preguntas para la noche', banner: 'assets/foto/entrevista.webp', lugar: 'Sala de entrevistas', show: ['etica', 'calidad'],
    body: () => `<p>Las que pasan la prueba tienen cinco minutos de entrevista. Necesitas saber si podrán sostener un turno de noche.</p><p>Don Teófilo te dejó seis preguntas sugeridas. Dice que son «de sentido común». <mark class="clave">Solo hay tiempo para tres</mark>.</p>`,
    type: 'pick', n: 3, prompt: 'Elige las tres preguntas que harás a todas.', boton: 'Usar estas tres', resumen: 'Preguntaste',
    cols: ['Pregunta', 'Para qué serviría'],
    rows: [
      { id: 'turno', cells: ['El turno rota: una semana de día y una de noche. ¿Puede cumplirlo?', 'Que lo sepa antes y decida'] },
      { id: 'hijos', cells: ['¿Con quién deja a sus hijos?', 'Saber si va a faltar'] },
      { id: 'movil', cells: ['El turno termina a las 22:30. ¿Qué necesitaría para volver segura?', 'Planificar el bus'] },
      { id: 'pareja', cells: ['¿Su esposo está de acuerdo?', 'Evitar problemas en casa'] },
      { id: 'noche', cells: ['¿Ha trabajado antes de noche? ¿Qué le resultó más difícil?', 'Preparar mejor la inducción'] },
      { id: 'embarazo', cells: ['¿Piensa tener familia pronto?', 'Planificar reemplazos'] },
    ],
    score: { turno: 3, movil: 3, noche: 3, hijos: -2, pareja: -3, embarazo: -4 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 4 ? 'aceptable' : 'riesgosa';
      return { q, fx: { etica: q === 'buena' ? 5 : q === 'aceptable' ? -1 : -5, calidad: q === 'buena' ? 2 : 0 }, flags: q === 'buena' ? ['preguntas_noche'] : [], cartera: { prueba: 'Entrevistas en curso' },
        out: q === 'buena' ? 'Once personas te dicen que no pueden de noche. Se lo agradeces y las anotas para el día. Sobre volver a casa, siete dan la misma respuesta: «Que el bus no espere a llenarse».' : 'Una postulante responde rápido, mirando al suelo: «No tengo hijos». En la hoja de emergencia escribió el nombre de una niña de tres años.',
        pro: { ok: 'Preguntas por el horario y no por la familia.', risk: 'Cuando preguntas por hijos enseñas a mentir, y solo se lo preguntan a las mujeres.', info: 'Lo del bus es un dato de seguridad. Llévalo a la reunión.' }, kusi: [q === 'buena' ? 'celebra' : 'preocupado', q === 'buena' ? 'Siete dijeron lo mismo del bus. Anótalo.' : 'Mintió porque tuvo miedo.'] }; },
    rules: [[LEY, 'No se puede discriminar por sexo, familia o embarazo en el acceso al empleo (Ley 26772).'], [BP, 'Di la condición del puesto y pregunta si puede cumplirla.']],
    mirada: { ve: 'El dato que necesitas es si podrá cumplir el turno. Todo lo demás es curiosidad o prejuicio. Una buena pregunta de entrevista tiene dos señales: se la harías igual a un hombre y sabrías qué hacer con la respuesta.' },
  },
  {
    id: 'l5', t: '13:10', ch: 'presencial', who: 'maribel', titulo: 'Dos puntos', banner: 'assets/foto/cafe.webp', lugar: 'Patio de la planta', show: ['personas', 'confianza'],
    body: (n, F) => `<p>${F.has('tema_filtrado') ? 'Maribel entró en la lista, en el puesto veinte. Está sentada en el patio y no parece contenta.' : 'Maribel quedó en el puesto veintidós. Entran veinte. Le faltaron dos puntos. Está sentada en el patio, comiendo mandarina.'}</p><p>${F.has('tema_filtrado') ? '«Yo no le pedí a mi tía que hablara con usted. Ahora <mark class="clave">nunca voy a saber si pasé o si me pasaron</mark>.»' : '«Mi tía está furiosa con usted.» Te ofrece un gajo. «Yo no. Le dije que no se metiera. <mark class="clave">Siempre se mete</mark>.»'}</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Sentarte con ella y mostrarle su hoja, puntaje por puntaje.',
        res: { q: null, fx: { personas: 3, confianza: 1 }, out: 'Se la lee entera. «Me demoré en parar la máquina.» Señala la línea. «Eso sí se practica.» Se guarda las cáscaras en el bolsillo, porque no encuentra tacho.', kusi: ['feliz', 'Quería saber, no que la consolaran.'] } },
      { id: 'b', label: 'Decirle que lo hizo muy bien y que seguro la llaman.',
        res: { q: null, fx: { personas: 1 }, flags: ['promesa_maribel'], out: '«¿Seguro seguro?», pregunta. Tú sonríes y miras el reloj. Las dos saben qué quiere decir eso.', kusi: ['pensando', '«Seguro» es una palabra cara.'] } },
    ],
    mirada: { ve: 'Un puntaje explicado duele menos que un elogio vacío. Y una ayuda que nadie pidió puede quitarle a alguien lo único que quería: saber que lo consiguió sola. Las familias quieren y estorban al mismo tiempo.' },
  },
  {
    id: 'l6', t: '15:00', ch: 'llamada', who: null, titulo: '«Buena, pero…»', banner: 'assets/foto/llamada.webp', show: ['etica', 'calidad', 'cumplimiento'],
    body: () => `<p>Quedan tres referencias por confirmar. Las tres postulantes firmaron su autorización. Llamas con la hoja al frente y haces siempre la misma pregunta: <mark class="clave">«¿Qué labor hacía y cómo la hacía?»</mark></p>`,
    type: 'calls',
    calls: [
      ['Por Sabina Larico · 52 años', 'Taller de Gamarra', 'Trabajó ocho años conmigo. Nunca malogró una pieza. ¿Que por qué se fue? Porque yo cerré, señorita. Dígale que la extraño.'],
      ['Por Elena Checca · 31 años', 'Confecciones en Paucarpata', 'Trabaja muy bien, rapidísima. Pero le advierto: nos denunció a SUNAFIL por las horas extra. Ganó, encima. Usted sabrá.'],
      ['Por Nora Ticona · 24 años', 'Tienda de lanas', 'Uy, Norita. Vendía precioso. ¿Tejer en máquina? No, aquí no tenemos máquinas.'],
    ],
    prompt: 'Nora puso en su CV «dos años en máquina rectilínea». Elena denunció y ganó. ¿Qué haces?',
    choices: [
      { id: 'a', label: 'Dejar fuera del informe lo de la denuncia, y preguntarle a Nora por la máquina antes de decidir.',
        res: { q: 'buena', fx: { etica: 5, calidad: 3 }, flags: ['referencia_limpia'], cartera: { referencias: 'Tres confirmadas' },
          out: 'Elena entra con su puntaje y nada más. Nora se pone roja: aprendió en la máquina de su cuñada, sin contrato, y no supo cómo ponerlo. Su costura lo confirma. Le sugieres escribirlo así: «aprendí en un taller familiar».',
          pro: { ok: 'Separaste un derecho ejercido de una falta, y una duda de una mentira.', risk: 'Alguien puede preguntarte por qué no avisaste lo de Elena. Ten lista tu respuesta.', info: '«La denuncia no tiene relación con el puesto y usarla sería una represalia.»' }, kusi: ['celebra', 'Elena reclamó lo suyo. Eso no es una mancha.'] } },
      { id: 'b', label: 'Anotar los dos datos en el informe, sin opinar, para que Don Teófilo decida con toda la información.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -2 }, flags: ['referencia_sesgada'], cartera: { referencias: 'Elena, «en observación»' },
          out: 'Don Teófilo lee «denunció a SUNAFIL» y dibuja un círculo. No dice nada. En la lista final, Elena ya no está, y nadie puede explicarle por qué.',
          pro: { ok: 'No quisiste ocultar nada.', risk: 'Un dato que no debe usarse no es información: es una invitación a discriminar.' }, kusi: ['preocupado', 'Ese círculo lo dice todo.'] } },
      { id: 'c', label: 'No mencionar lo de Elena, pero descartar a Nora por poner algo falso en su CV.',
        res: { q: 'aceptable', fx: { etica: 2, calidad: -2 }, flags: ['referencia_limpia'], cartera: { referencias: 'Dos confirmadas, una fuera' },
          out: 'Elena entra. Nora recibe un «no» y pregunta qué hizo mal. Cuando te explica lo de su cuñada, su lugar ya es de otra.',
          pro: { ok: 'Protegiste a Elena.', risk: 'Descartaste a Nora sin escucharla. Su prueba decía que sí sabe.' }, kusi: ['pensando', '¿Y si le preguntábamos primero?'] } },
    ],
    rules: [[LEY, 'Se piden referencias con autorización y solo para evaluar el puesto (Ley 29733).'], [BP, 'Reclamar un derecho no es una falta. No se anota, no se comenta y no se usa.']],
    mirada: { ve: 'Las referencias vienen con lo que necesitas y con lo que no debes usar. Hay un tipo de frase que conviene aprender a oír: «trabaja bien, pero reclama». Después del «pero» casi nunca viene un problema de trabajo. Y una contradicción en un CV es motivo para preguntar, no para sentenciar.' },
  },
  {
    id: 'l7', t: '17:15', ch: 'correo', who: null, titulo: 'Las que no pasaron', banner: 'assets/esc/meta.webp', show: ['personas', 'tiempo', 'confianza'],
    mail: { from: 'Carla Zegarra · Jefa de RR.HH.', to: 'Practicante de RR.HH.', asunto: 'RE: Lista del grupo 1' },
    body: () => `<p>Buen trabajo hoy. A las veinte que entran las llamo yo.</p><p>A las otras sesenta y pico no hace falta avisarles. <mark class="clave">Si no las llamamos en una semana, ya se darán cuenta.</mark> Siempre fue así y no nos da el tiempo.</p><p>Carla</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Pedirle treinta minutos para mandar un mensaje corto a todas, con el resultado y si quedan en lista de espera.',
        res: { q: 'buena', fx: { personas: 5, tiempo: -2, confianza: 1 }, flags: ['respondidas'], cartera: { respuesta: 'Enviada a todas' },
          out: 'Te toma cincuenta minutos y no treinta. Llegan respuestas: gracias, corazones, un «ya sabía» y una señora que te insulta. También una que dice: «Es la primera vez que alguien me contesta». Pierdes la combi de las seis.',
          pro: { ok: 'Quien espera una respuesta rechaza otras oportunidades.', risk: 'No todas lo tomarán bien. Contestar también es recibir eso.', info: 'Guarda el mensaje como plantilla: el próximo grupo tomará diez minutos.' }, kusi: ['feliz', '«Es la primera vez que alguien me contesta.» Uf.'] } },
      { id: 'b', label: 'Hacerle caso: Carla conoce sus tiempos y mañana entras de noche.',
        res: { q: 'riesgosa', fx: { personas: -4, tiempo: 2 }, cartera: { respuesta: 'Sin enviar' },
          out: 'Apagas la computadora a las cinco y media. El jueves, en la portería, habrá once personas preguntando si salió la lista. Dos vienen desde Chivay.',
          pro: { ok: 'Respetas la prioridad de tu jefa y tu horario.', risk: 'El silencio lo pagan quienes menos plata tienen para pasajes.' }, kusi: ['triste', 'Dos vinieron desde Chivay…'] } },
      { id: 'c', label: 'Pegar en la portería la lista completa, con nombres y puntajes, para que cualquiera la consulte.',
        res: { q: 'aceptable', fx: { personas: 1, etica: -3 }, cartera: { respuesta: 'Lista en la portería' },
          out: 'Todas se enteran rápido. También se entera la vecina de la número ochenta y siete, que sacó cuatro.',
          pro: { ok: 'Nadie se queda sin saber.', risk: 'Un puntaje con nombre en la puerta es un dato personal exhibido. Con el número de postulante bastaba.' }, kusi: ['pensando', 'Con números en vez de nombres, quizá.'] } },
    ],
    rules: [[BP, 'Toda persona que rinde una prueba merece una respuesta.']],
    mirada: { ve: '«Ya se darán cuenta» es la respuesta más común del mercado laboral, y la peor. No nace de la maldad sino de la falta de tiempo. Por eso vale la pena quien se ofrece a escribirla. Hoy atendiste a noventa personas. La mayoría no trabajará aquí, pero todas hablarán de aquí.', visual: { tipo: 'mensaje', titulo: 'Un «no» que se puede leer', txt: 'Hola, gracias por venir hoy. Entraron 20 personas y esta vez no quedaste. Tu puntaje fue 13 de 20: lo que más bajó fue el tiempo para parar la máquina. Habrá otra prueba en dos semanas y puedes volver.' } },
  },
];

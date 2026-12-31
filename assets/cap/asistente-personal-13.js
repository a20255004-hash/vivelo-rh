// Analista de Administración de Personal · Capítulo 13 · «Setenta y dos» · Semana 3, miércoles.
// Hilo: el error de hoy es tuyo. Digitaste 72 donde iba 27 y 80 personas cobraron S/ 45 de más, el mismo día en que la empresa pide que le crean.
// Cifras: 80 personas x S/ 45 = S/ 3,600.
// Normas y criterios citados:
// - Resolución 037-2021-SUNAFIL/TFL: el empleador no puede descontar por su cuenta un pago en exceso; hace falta autorización.
//   https://lpderecho.pe/pagos-exceso-necesario-autorizacion-trabajador-descontarlo-liquidacion-resolucion-037-2021-sunafil-tfl
// - Informe 50-2017-MTPE/2/14.1: explicar el error, consentimiento expreso, cuotas y montos razonables.
//   https://www.elperuano.pe/noticia/65142-procede-descuento-por-el-pago-excesivo-de-utilidades

export const CAP = {
  n: 13, titulo: 'Setenta y dos', dia: 'Semana 3, miércoles', foto: 'assets/esc/alarma.webp',
  lugar: 'Agrícola Valle Verde · Planillas y comedor',
  inicio: '06:30', fin: '18:30', cierreHora: '18:15',
  apertura: 'Miércoles. A las 11:30 la empresa le pedirá a 222 personas que le crean. A las 6:50, Yusbely gira su pantalla hacia ti y señala una cifra que escribiste tú.', boton: 'Mirar la pantalla',
  kusi: 'Respira. Hoy el número equivocado tiene tu usuario al lado.',
  lead: 'Encontraste un error tuyo que ya estaba en ochenta cuentas, decidiste cuándo decirlo, estuviste en la reunión más difícil de la campaña y aprendiste que recuperar plata no es lo mismo que descontarla.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: 'Piensa en un error tuyo que afectó a otras personas. ¿Qué fue lo más difícil: reconocerlo, contarlo o repararlo?',
  siguiente: { n: 14, titulo: 'Noventa puestos', dia: 'Semana 3, jueves' },
};

export const CARTERA = [
  { id: 'movilidad', p: 'Movilidad del turno noche', j: 'Planillas · tú', d: 0, e: 'Pagada esta madrugada' },
  { id: 'reunion', p: 'Reunión del fundo 4', j: 'Mónica · Ricardo', d: 0, e: '11:30, comedor' },
  { id: 'fundo4', p: 'Cierre del fundo 4', j: 'Ricardo · Operaciones', d: 3, e: '132 personas sin definir' },
  { id: 'hojas', p: 'Cartas anuladas', j: 'Planillas', d: 1, e: 'Últimas devoluciones' },
  { id: 'carpeta', p: 'Requerimiento de SUNAFIL', j: 'Mónica · Legal', d: 6, e: 'Llega esta semana' },
];

export const FUTURO = {
  error_dicho: ['Le contaste tu error a Mónica antes de la reunión.', 'Ella pudo decidir cómo manejarlo.'],
  error_tarde: ['Esperaste a que pasara la reunión para contar tu error.', 'Mónica todavía se pregunta qué más esperas.'],
  error_tapado: ['Intentaste corregirlo sin decir nada.', 'El historial del sistema guardó tu usuario y la hora.'],
  devolucion_libre: ['La devolución es voluntaria, en cuotas y por escrito.', '71 de 80 aceptaron.'],
  devolucion_forzada: ['La empresa descontó sin preguntar.', 'Fidel presentará un reclamo, y tiene razón.'],
  sr_mauro_no: ['Don Mauro no quiso devolver, y se respetó.', 'Contará que en Planillas se puede decir que no.'],
  doble_mirada: ['Ningún archivo sale al banco sin una segunda persona que lo revise.', 'El viernes atrapará otro error.'],
  oferta_clara: ['La oferta de salida se explicó con plazo y con derecho a decir que no.', 'El jueves la gente llega con preguntas, no con miedo.'],
};

export const CHATS = {
  grupo: { n: 'Planillas Valle Verde', sub: 'Mónica, Joel, Wendy, Yusbely y tú', c: '#2F6B3F' },
  monica: { n: 'Mónica Uribe', sub: 'Jefa de Planillas', who: 'monica' },
  lucia: { n: 'Ing. Lucía Ñaupari', sub: 'Jefa de Packing', who: 'lucia' },
  fidel: { n: 'Fidel Choque', sub: 'Supervisor · cuadrilla 12', c: '#7A3E9D' },
  teresa: { n: 'Teresa Huamaní', sub: 'Caporala · cuadrilla 7', c: '#B5651D', who: 'teresa' },
  rocio: { n: 'Rocío Tasayco', sub: 'Embaladora · turno noche', c: '#0F766E', who: 'rocio' },
};

export const WSP = [
  { chat: 'lucia', t: '06:35', de: 'Lucía', txt: 'Mi gente de noche está feliz con la movilidad 😄 ¿Subió? Nadie me avisó.' },
  { chat: 'teresa', t: '08:10', de: 'Teresa', txt: 'Hoy es miércoles, señorita. Yo dije que hoy habría respuesta. A las once y media estamos ahí.', si: 'teresa_verdad' },
  { chat: 'teresa', t: '08:10', de: 'Teresa', txt: 'Vamos a ir a esa reunión. Pero yo no voy a decirle a nadie que les crea.', no: 'teresa_verdad' },
  { chat: 'monica', t: '10:55', de: 'Mónica', txt: 'Ricardo viene en camino. Se puso camisa de campo. Eso ya es algo.' },
  { chat: 'rocio', t: '14:15', de: 'Rocío', txt: 'Señorita, ¿lo de la movilidad hay que devolverlo hoy? Es que yo compré los inhaladores de mi hijito.' },
  { chat: 'fidel', t: '16:40', de: 'Fidel', txt: 'Oiga. Me contaron lo de los 45 soles. Si lo van a descontar así nomás, me avisa para ir sacando copias.' },
];

export const CORREOS = [
  { t: '06:42', de: 'Banco · Notificaciones', para: 'Planillas', asunto: 'Archivo procesado', html: '<p>Archivo <b>MOV-NOCHE-S3</b> procesado con éxito.</p><p>Registros: 80 · Total abonado: <b>S/ 5,760.00</b> · Hora: 04:12.</p>' },
  { t: '13:20', de: 'Legal · Lima', para: 'Planillas', asunto: 'RE: Pago en exceso', html: '<p>El criterio de SUNAFIL es claro: que el pago haya sido un error <b>no autoriza a descontarlo por cuenta propia</b>.</p><p>Lo que sí pueden hacer: explicar, pedir autorización expresa y acordar cuotas razonables. Si alguien no acepta, no se le descuenta. La empresa tendría que reclamarlo por otra vía, y ahí hay sentencias recientes que no le dan la razón al empleador.</p>' },
];

export const QUIZ = [
  { q: 'Por un error de Planillas, 80 personas cobraron S/ 45 de más. ¿Puedes descontarlo en la próxima boleta?', ops: ['Sí, porque el dinero es de la empresa', 'Solo con autorización expresa de cada persona', 'Sí, si avisas antes', 'Sí, si es menos de S/ 50'], ok: 1, por: 'El Tribunal de SUNAFIL (Res. 037-2021) considera inválido el descuento unilateral, aunque haya un pago en exceso.' },
  { q: 'Alguien no acepta devolver. ¿Qué haces?', ops: ['Descontarle igual', 'No llamarlo la próxima campaña', 'Respetarlo, registrarlo y no descontar', 'Publicar su nombre'], ok: 2, por: 'El consentimiento solo es real si se puede decir que no sin consecuencias.' },
  { q: 'Descubres un error tuyo horas antes de una reunión importante. ¿Cuándo lo dices?', ops: ['Cuando termine la reunión', 'De inmediato, con el tamaño del problema y una propuesta', 'Cuando alguien lo note', 'Nunca, si puedes corregirlo'], ok: 1, por: 'Tu jefa necesita decidir con toda la información. Enterarse después la deja expuesta.' },
  { q: '¿Qué control habría evitado digitar 72 en lugar de 27?', ops: ['Trabajar más tarde', 'Una segunda persona que compare el total con la semana anterior', 'Una clave más larga', 'Un correo de disculpas'], ok: 1, por: 'S/ 5,760 frente a S/ 2,160: el total gritaba. Nadie lo miró.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'c1', t: '06:50', ch: 'sistema', who: null, titulo: 'El usuario al lado', banner: 'assets/esc/alarma.webp', lugar: 'Oficina de Planillas', show: ['etica', 'confianza', 'tiempo'],
    body: () => `<p>Yusbely no te acusa. Solo pone el dedo en la pantalla: «Movilidad, turno noche. <b>S/ 72.00</b>. ¿No eran veintisiete?».</p><p>Eran veintisiete. Al costado se lee tu usuario y una hora: martes, 18:52, justo después de grabar el audio para Teresa. Se pagó a las 4:12 de la madrugada: ochenta personas, cuarenta y cinco soles de más cada una.</p><p>Mónica está preparando la reunión de las 11:30. <mark class="clave">Por ahora solo lo saben Yusbely y tú</mark>.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Llamar a Mónica ya, con el total, la causa y una idea de cómo seguir, aunque le arruines la preparación.',
        res: { q: 'buena', fx: { etica: 5, confianza: 2, tiempo: -2 }, rel: { monica: 0 }, flags: ['error_dicho'], cartera: { movilidad: 'S/ 3,600 de más. Mónica lo sabe' },
          out: 'Hay un silencio de los que se cuentan en segundos. «Justo hoy», dice Mónica. No te consuela. «No lo toques hasta después de la reunión. Y no me digas que lo sientes: dime cuántos son y a qué hora pagó.» Se lo dices. Cuelga sin despedirse.',
          pro: { ok: 'Le diste a tu jefa la oportunidad de decidir.', risk: 'Decirlo a tiempo no te ahorra el mal rato. Solo evita uno peor.', info: 'Orden útil: qué pasó, a cuántos afecta, qué ya está hecho y qué propones.' }, kusi: ['triste', 'Fue seca. Y aun así hiciste lo que tocaba.'] } },
      { id: 'b', label: 'Contárselo después de la reunión: hoy 222 personas dependen de que ella esté concentrada.',
        res: { q: 'aceptable', fx: { etica: -2, confianza: -2 }, rel: { monica: -1 }, flags: ['error_tarde'], cartera: { movilidad: 'S/ 3,600 de más. Solo lo sabe tu equipo' },
          out: 'A las 11:50, en plena reunión, un embalador levanta la mano: «¿Y la movilidad de setenta y dos se queda así?». Mónica voltea a verte. No sabía de qué hablaba. Tú sí.',
          pro: { ok: 'Pensaste en la reunión.', risk: 'La dejaste sin información delante de todos. Eso cuesta más que el error.' }, kusi: ['preocupado', 'Se enteró en público. Uf.'] } },
      { id: 'c', label: 'Corregirlo en el sistema y cargar un descuento de S/ 45 en la próxima quincena: es dinero de la empresa y así nadie se preocupa.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: -3 }, flags: ['error_tapado'], cartera: { movilidad: 'Descuento cargado sin avisar' },
          out: 'Yusbely te ve escribir. «Allá yo trabajé con alguien que hacía eso», dice, y vuelve a su silla. A las nueve, Joel llama: el sistema avisa cuando alguien modifica una planilla ya pagada. A él y a Mónica.',
          pro: { ok: 'Querías repararlo rápido.', risk: 'Un descuento escondido convierte un error en una falta. Y hace dos semanas peleaste por 87 personas por eso mismo.' }, kusi: ['triste', 'Las tijeras, ¿te acuerdas? Era igual.'] } },
    ],
    rules: [[BP, 'Un error propio se cuenta temprano, con su tamaño y una propuesta.']],
    mirada: { ve: 'Todos defienden la transparencia cuando el error es de otra persona. La prueba real llega cuando el usuario al lado del número es el tuyo. Fíjate en la excusa que aparece primero: «justo hoy no es buen momento». Casi siempre es cierta, y casi siempre sirve para callar.' },
  },
  {
    id: 'c2', t: '08:20', ch: 'documento', who: null, titulo: 'Qué tan grande es', banner: 'assets/esc/lupa.webp', lugar: 'Oficina de Planillas', show: ['calidad', 'tiempo'],
    body: () => `<p>Hay dos horas antes de que lleguen los buses. Wendy, que hace dos semanas estuvo en tu lugar, te trae un té sin decir nada.</p><p><mark class="clave">Arma la ficha del error</mark>: lo suficiente para decidir, sin convertirla en una confesión ni en una excusa.</p>`,
    type: 'builder', prompt: 'Elige lo que va en cada parte.', boton: 'Guardar la ficha',
    bloques: [
      { id: 'hecho', t: 'Qué pasó', n: 2, ops: [
        { id: 'h1', t: 'Se digitó S/ 72 en lugar de S/ 27 en la movilidad del turno noche. 80 personas, S/ 45 cada una, S/ 3,600 en total.', ok: true, por: 'Causa, alcance y monto.' },
        { id: 'h2', t: 'Lo cargué yo, el martes a las 18:52. Se abonó hoy a las 04:12.', ok: true, por: 'Asume sin dramatizar. La hora ayuda a entender.' },
        { id: 'h3', t: 'El sistema permitió cargar un monto incorrecto.', ok: false, por: 'Es verdad a medias. El sistema no digitó.' }] },
      { id: 'porque', t: 'Por qué no se detectó', n: 1, ops: [
        { id: 'p1', t: 'Nadie comparó el total con el de la semana anterior: S/ 5,760 frente a S/ 2,160.', ok: true, por: 'Señala el control que faltó, y ese se puede crear.' },
        { id: 'p2', t: 'Había mucho trabajo por el tema del fundo 4.', ok: false, por: 'Es cierto, y mañana también lo habrá. No se puede corregir.' }] },
      { id: 'no', t: 'Qué no se hará todavía', n: 1, ops: [
        { id: 'n1', t: 'Descontar. Primero, la consulta a Legal.', ok: true, por: 'Evita que alguien lo «arregle» mientras estás en la reunión.' },
        { id: 'n2', t: 'Avisar a los trabajadores, para no preocuparlos.', ok: false, por: 'Van a gastar un dinero que quizá les pidan. Tienen que saberlo pronto.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -2 }, cartera: { movilidad: 'Ficha lista. Consulta a Legal enviada' },
        out: q === 'buena' ? 'Wendy lee la ficha por encima de tu hombro. «La mía nunca la escribí», dice. «Tú me defendiste y ya. Me hubiera gustado escribirla.» Se queda un momento más antes de irse.' : 'Yusbely lee y pregunta: «Perdone, ¿y quién lo cargó?». La ficha no lo decía.',
        pro: { ok: 'Un buen registro de errores explica qué control faltó.', risk: 'Culparte de todo tampoco ayuda: si solo fue «mi descuido», no cambia nada.', info: 'Compara siempre dos números: cuántas personas y cuánto total. Con eso se detecta casi todo.' }, kusi: ['pensando', 'El total estaba gritando y nadie lo miró.'] }; },
    rules: [[BP, 'Qué, cuántos, cuándo, qué control faltó y qué no se debe tocar todavía.']],
    mirada: { ve: 'Cuando defendiste a Wendy, dijiste que era una falla del proceso. Fue justo. Ahora puedes comprobar si lo creías: una falla del proceso también necesita que alguien diga «lo hice yo». Asumir y buscar la causa no compiten entre sí.' },
  },
  {
    id: 'c3', t: '11:30', ch: 'presencial', who: 'ricardo', titulo: 'El comedor lleno', banner: 'assets/foto2/reunion-circulos.webp', lugar: 'Comedor del fundo 1', show: ['confianza', 'personas', 'cumplimiento'],
    body: (n, F) => `<p>No alcanzan las bancas. Ricardo sostiene el micrófono como si pesara. ${F.has('hojas_guardadas') ? 'Alguien grita desde el fondo: «¿Y nuestras cartas?». Todos voltean.' : 'En primera fila, doña Celestina tiene su carta anulada doblada en el bolsillo.'}</p><p>Explica lo de Rotterdam. Dice que noventa pasan a otros frentes y se escucha un murmullo. Llega a los otros 132 y se atasca. Te pasa el micrófono. <mark class="clave">«La señorita les explica la oferta.»</mark></p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Explicar las dos opciones: aceptar un acuerdo con un pago extra, o seguir hasta la fecha de su contrato con otras labores. Se responde hasta el lunes, y nadie firma hoy.',
        res: { q: 'buena', fx: { cumplimiento: 4, personas: 3, confianza: 2 }, flags: ['oferta_clara'], cartera: { reunion: 'Hecha. Respuestas hasta el lunes' },
          out: 'Silencio. Teresa pregunta: «¿Y si digo que no, me llaman el otro año?». Le contestas que decir que no no cambia nada, y miras a Ricardo. Él tarda un segundo de más. «Así es», dice. Lo escucharon doscientas personas.',
          pro: { ok: 'Dos opciones reales, un plazo y ninguna firma en caliente.', risk: 'El lunes tendrás que sostener cada palabra. Doscientos testigos también son una obligación.', info: 'Pega la oferta por escrito en el comedor hoy mismo. La memoria cambia los plazos.' }, kusi: ['animo', 'Dijo «así es». Tarde, pero lo dijo.'] } },
      { id: 'b', label: 'Explicar la oferta de salida y sus beneficios, con entusiasmo, para que la mayoría la acepte.',
        res: { q: 'riesgosa', fx: { etica: -4, confianza: -3 }, flags: [], cartera: { reunion: 'Hecha, con dudas' },
          out: 'Fidel levanta la mano. «¿Y si no quiero?» Respondes que tendrían que evaluarlo. «O sea que sí puedo», dice él, y se sienta. La gente empieza a hablar entre sí. Ya no te escuchan.',
          pro: { ok: 'Explicaste bien una mitad.', risk: 'La mitad que callaste era la importante. Y Fidel la conocía.' }, kusi: ['preocupado', 'Faltó decir que se puede decir que no.'] } },
      { id: 'c', label: 'Decir que cada caso se verá por separado en la oficina, para no generar desorden.',
        res: { q: 'aceptable', fx: { confianza: -1, tiempo: -3 }, flags: [], cartera: { reunion: 'Hecha. Consultas en ventanilla' },
          out: 'A las 12:15 hay ochenta personas en fila bajo el sol, y todas con la misma pregunta. La respondes ochenta veces. A la cuarenta ya la dices distinto.',
          pro: { ok: 'Algunas dudas sí necesitan privacidad.', risk: 'Lo que es igual para todos se dice frente a todos.' }, kusi: ['pensando', 'Una vez con micrófono valía por ochenta.'] } },
    ],
    rules: [[LEY, 'El mutuo disenso es un acuerdo escrito y libre. Quien no lo acepta conserva su contrato hasta la fecha pactada (D.S. 003-97-TR, arts. 16 y 19).'], [BP, 'Lo que es igual para todos, frente a todos. Lo personal, en privado.']],
    mirada: { ve: 'Ricardo vino con camisa de campo, admitió la mala noticia y se trabó en la parte difícil. No es poco: muchos mandan un correo. Tú pusiste las palabras que a él le faltaron. En RR. HH. pasa seguido, y cansa. Conviene decírselo después, a solas: la próxima vez la explica él.', visual: { tipo: 'balanza', a: { t: 'Acepta el acuerdo', items: ['Pago extra', 'Sale el viernes', 'La vuelven a llamar'] }, b: { t: 'No lo acepta', items: ['Sigue hasta su fecha', 'Otras labores', 'La vuelven a llamar'] } } },
  },
  {
    id: 'c4', t: '13:40', ch: 'documento', who: null, titulo: '«Autorizo»', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de Planillas', show: ['cumplimiento', 'etica'],
    body: () => `<p>Legal respondió: sin autorización, no hay descuento. Wendy encontró un formato viejo de «autorización por pago en exceso». <mark class="clave">Revísalo antes de que se parezca demasiado a la hoja de ayer</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que hay que cambiar.',
    doc: { t: 'Autorización de devolución', sub: 'Formato de una campaña anterior' },
    lines: [
      { id: 'exp', t: 'La empresa abonó por error S/ 45.00 de más por movilidad en la fecha indicada.' },
      { id: 'todo', t: 'Autorizo el descuento de este y de cualquier otro monto que la empresa determine.', bad: 'ley', why: 'Nadie puede autorizar un monto que no conoce. Es una firma en blanco.' },
      { id: 'cuotas', t: 'Prefiero devolverlo en: una cuota / dos cuotas / tres cuotas.' },
      { id: 'plazo', t: 'Si no devuelvo este formato en 24 horas, se entiende que acepto.', bad: 'ley', why: 'El silencio no es consentimiento. Tiene que ser expreso.' },
      { id: 'no', t: 'En caso de negativa, se comunicará al jefe de fundo.', bad: 'ley', why: 'Avisarle a su jefe convierte un «no» en un riesgo para la persona.' },
      { id: 'copia', t: 'Se entrega una copia a la persona.' },
      { id: 'disc', t: 'Lamentamos los inconvenientes ocasionados.', duda: 'No es ilegal. Pero queda mejor decir quién se equivocó: «Fue un error de Planillas».' },
    ],
    res: ({ missLey }) => ({ out: missLey ? 'Fidel recibe el formato, se pone los lentes y subraya una línea con la uña. «Esta me la quita, por favor.» Se la quitas.' : 'La versión nueva tiene seis líneas. En la última se lee: «Puede decir que no. No habrá descuento ni consecuencias». Mónica la lee dos veces y firma. «Póngale su nombre también», te dice. «Fue su error. Que sepan a quién preguntar.»',
      cartera: { movilidad: 'Formato listo: voluntario y en cuotas' }, pro: { ok: 'Un formato honesto dice también cómo negarse.', risk: 'Habrá quien no devuelva. Ese es el costo del error y le toca a la empresa.', info: 'Incluye siempre el monto exacto, las cuotas y una copia.' },
      kusi: missLey ? ['pensando', 'Fidel tiene buen ojo.'] : ['animo', '«Puede decir que no.» Qué línea tan corta.'] }),
    rules: [[LEY, 'El descuento por un pago en exceso necesita autorización expresa (Res. 037-2021-SUNAFIL/TFL).'], [LEY, 'Explicación previa, consentimiento y cuotas razonables (Informe 50-2017-MTPE/2/14.1).']],
    mirada: { ve: 'Ayer te indignó una hoja que la gente firmó sin entender. Hoy tenías en la mano una parecida, y esta vez te convenía a ti. Los formatos abusivos no siempre los escribe un villano: muchas veces los hereda una oficina apurada.' },
  },
  {
    id: 'c5', t: '14:50', ch: 'llamada', who: null, titulo: 'Cuarenta y cinco soles', banner: 'assets/foto/llamada.webp', lugar: 'Nave de packing', show: ['personas', 'etica', 'confianza'],
    body: () => `<p>El turno noche entra a las diez, así que llamas de día y despiertas a más de uno. Te presentas siempre igual: «Me equivoqué yo». Setenta aceptan casi sin preguntar. <mark class="clave">Con otros, cuarenta y cinco soles no son cuarenta y cinco soles</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Rocío Tasayco', 'Embaladora · 26 años', 'Ya los gasté, señorita. Fueron los inhaladores de mi hijito. Si me los quita de golpe, no llego al viernes. ¿Puede ser de a quince?'],
      ['Mauro Pisconte', 'Embalador · 58 años', 'No. El error fue suyo. Cuando ustedes me pagaron de menos el turno, tuve que reclamar tres veces. Ahora espere usted.'],
      ['Nelly Uchuya', 'Embaladora · 31 años', 'Yo me di cuenta y no dije nada. Me dio vergüenza. Descuéntemelo todo, pero no se lo cuente a la ingeniera Lucía.'],
    ],
    prompt: 'Don Mauro dijo que no. Y no le falta razón. ¿Qué haces?',
    choices: [
      { id: 'a', label: 'Aceptar su no, registrarlo sin comentarios y revisar aquel turno que tuvo que reclamar tres veces. Rocío, en tres cuotas.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, confianza: 2 }, flags: ['devolucion_libre', 'sr_mauro_no'], cartera: { movilidad: '71 aceptan · 9 no' },
          out: 'Revisas y es verdad: tres reclamos, un solo pago. «Tiene razón», le dices. Don Mauro se desconcierta. «¿Entonces no me van a descontar?» No. «Ah, ya.» Cuelga. No llama después para devolverlos. No todo el mundo termina las historias como en las películas.',
          pro: { ok: 'Respetaste un «no» que te costaba.', risk: 'Alguien dirá que premiaste al terco. Ten a la mano el criterio de Legal.', info: 'Registra solo «no autoriza». La razón que te dio no hace falta en el Excel.' }, kusi: ['pensando', 'No devolvió. Y estaba en su derecho.'] } },
      { id: 'b', label: 'Explicarle que los demás ya aceptaron y que sería injusto con sus compañeros.',
        res: { q: 'aceptable', fx: { etica: -2, confianza: -2 }, flags: ['devolucion_libre'], cartera: { movilidad: '74 aceptan · 6 no' },
          out: '«Ya, pues, descuente», dice al rato. En la firma aprieta tanto el lapicero que rompe el papel. Dijo que sí. No estás segura de que haya querido decirlo.',
          pro: { ok: 'No lo amenazaste.', risk: 'Usar al grupo para presionar también es presión.' }, kusi: ['pensando', 'Rompió el papel con el lapicero…'] } },
      { id: 'c', label: 'Descontarle igual: si se acepta un no, mañana son ochenta.',
        res: { q: 'riesgosa', fx: { etica: -4, personas: -3 }, flags: ['devolucion_forzada'], cartera: { movilidad: 'Descuento a los 80' },
          out: 'A las cinco, Fidel está en la ventanilla con don Mauro y una copia impresa de la resolución de SUNAFIL. «Página ocho», te dice. La tenía subrayada desde antes de venir.',
          pro: { ok: 'Pensaste en el conjunto.', risk: 'El criterio legal es claro y lo recibiste a la 1:20. Ya no es un error: es una decisión.' }, kusi: ['triste', 'Esta vez no fue un dedo mal puesto.'] } },
    ],
    rules: [[LEY, 'Si la persona no autoriza, la empresa no puede descontar por su cuenta.'], [BP, 'Las cuotas las propone quien paga, según lo que puede.']],
    mirada: { ve: 'Hoy conociste tres maneras de recibir el mismo error: Rocío lo gastó en algo que no podía esperar, don Mauro cobra una deuda antigua y Nelly se avergüenza de algo que hiciste tú. Ninguna es deshonesta. Una planilla los muestra iguales: ochenta filas, cuarenta y cinco soles.', visual: { tipo: 'embudo', titulo: 'Lo que se recuperó y lo que no', niveles: [['Personas con pago de más', 80], ['Autorizaron devolver', 71], ['Pidieron cuotas', 38]] } },
  },
  {
    id: 'c6', t: '17:10', ch: 'presencial', who: 'monica', titulo: 'Lo que Mónica no cuenta', banner: 'assets/foto/cafe.webp', lugar: 'Oficina de Planillas', show: ['confianza', 'personas'],
    body: () => `<p>Mónica apaga el ventilador para que no se vuelen los papeles. Se sienta en tu escritorio, algo que nunca hace.</p><p>«En mi segundo año le pagué doble a un fundo entero. No se lo dije a nadie. Lo repuse con mi plata, en ocho meses.» Mira la puerta. «Mi esposo todavía no lo sabe. <mark class="clave">Hoy te traté mal porque tú sí lo dijiste.</mark>»</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'No decir nada un momento y luego preguntarle si a su equipo le pasa lo mismo: tener miedo de avisarle.',
        res: { q: null, fx: { confianza: 3, personas: 2 }, rel: { monica: 1 }, out: 'Mónica se queda mirando el calendario. «Wendy tardó cuatro días en contarme lo de las tijeras», dice despacio. «Pensé que era cosa de ella.» No agrega nada más. Al irse, deja la puerta abierta. Suele cerrarla.', kusi: ['pensando', 'Eso le llegó. Se notó en la puerta.'] } },
      { id: 'b', label: 'Decirle que no se preocupe, que a todas les pasa.',
        res: { q: null, fx: { confianza: 1 }, out: 'Mónica sonríe, un poco. «Sí, a todas.» Se levanta y prende el ventilador. Tienes la sensación de que había algo más y que lo tapaste con una frase amable.', kusi: ['pensando', 'A veces consolar rápido cierra la puerta.'] } },
    ],
    mirada: { ve: 'La jefa que exige «cero errores» lleva catorce años escondiendo uno. Su exigencia no es frialdad: es miedo. Y ese miedo enseñó a Wendy a callar cuatro días. Los equipos no aprenden de lo que la jefa dice sobre los errores, sino de la cara que pone cuando alguien le cuenta uno.' },
  },
  {
    id: 'c7', t: '17:50', ch: 'correo', who: null, titulo: 'Dos pares de ojos', banner: 'assets/foto2/revisan.webp', show: ['calidad', 'confianza'],
    body: () => `<p>El viernes sale el archivo más delicado de la campaña: los pagos de quienes terminan. Antes de irte, le escribes al equipo <mark class="clave">la regla que hoy habría costado cinco minutos y ahorrado S/ 3,600</mark>.</p>`,
    type: 'compose', para: 'Para: Mónica, Wendy, Yusbely · Copia: Joel', boton: 'Enviar la regla', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'por', t: 'Por qué', ops: [
        { id: 'p1', t: 'Ayer cargué 72 en lugar de 27. Nadie lo vio, porque nadie tenía que verlo.', ok: true, por: 'Asume el error y muestra el hueco.' },
        { id: 'p2', t: 'Para evitar errores como los que se han presentado últimamente…', ok: false, por: 'Así escribe quien no quiere que se sepa que fue suya.' }] },
      { id: 'regla', t: 'La regla', ops: [
        { id: 'r1', t: 'Desde hoy, ningún archivo va al banco sin que otra persona compare cuántos son y cuánto suma contra la semana anterior.', ok: true, por: 'Quién, qué y contra qué se compara.' },
        { id: 'r2', t: 'Debemos tener más cuidado al digitar.', ok: false, por: 'El cuidado no es un control. Ya lo tenías.' }] },
      { id: 'quien', t: 'Quién empieza', ops: [
        { id: 'q1', t: 'El viernes lo cargo yo y lo revisa Wendy. Si algo no cuadra, ella lo detiene, aunque yo diga que está bien.', ok: true, por: 'La practicante puede frenar. Eso es un control de verdad.' },
        { id: 'q2', t: 'Lo revisará quien esté disponible.', ok: false, por: 'Quien esté disponible, un viernes de cierre, es nadie.' }] },
    ],
    res: sel => { const b = ['p1', 'r1', 'q1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -2, confianza: q === 'buena' ? 2 : 0 }, flags: Object.values(sel).includes('r1') ? ['doble_mirada'] : [], cartera: { movilidad: 'Cerrada, con regla nueva' },
        out: q === 'buena' ? 'Wendy responde primero: «¿O sea que yo te puedo decir que no?». Le contestas que sí. Manda un sticker de una llama con lentes. Es la primera vez que manda uno al grupo.' : 'Joel responde con un pulgar. Los demás, con nada. Una regla sin nombre ni fecha se pierde en el chat antes del viernes.',
        pro: { ok: 'Le diste a alguien con menos cargo el poder de detenerte.', risk: 'El control solo funciona si, cuando te frene, no te molestas.', info: 'Anota en el mismo archivo quién cargó y quién revisó.' }, kusi: [q === 'buena' ? 'feliz' : 'pensando', q === 'buena' ? '¡Una llama con lentes! Salí igualita.' : '¿Quién revisa el viernes?'] }; },
    rules: [[BP, 'Quien carga no revisa. Quien revisa puede detener.']],
    mirada: { ve: 'El día empezó con tu usuario al lado de un error y termina con tu nombre en una regla. No borra el dinero que no volverá. Pero hay algo que sí cambió: en esta oficina, hoy se vio que contar un error no te saca del equipo.' },
  },
];

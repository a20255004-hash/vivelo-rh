// Analista de Relaciones Laborales · Capítulo 15 · «Doscientos veintiocho» · Semana 3, viernes.
// Hilo: amanece con 61 personas en la puerta. Lucho y Jhon se sientan. Juntos representan a todos. Y Patricia encuentra quién le pagaba al asesor.
// Normas citadas: TUO de la LRCT (D.S. 010-2003-TR), art. 9 (representación conjunta de varios sindicatos) y art. 4 (prohibición de intervenir en los sindicatos).
//   https://lpderecho.pe/tres-reglas-para-interpretacion-art-9-tuo-ley-relaciones-colectivas-trabajo-casacion-35904-2022-lima
//   https://mentecorporativa.com/legislacion/tuo-ley-relaciones-colectivas-ds-010-2003-tr/articulo-4

export const CAP = {
  n: 15, titulo: 'Doscientos veintiocho', dia: 'Semana 3, viernes', foto: 'assets/foto2/reunion-circulos.webp',
  lugar: 'Conservas del Pacífico · Chimbote',
  inicio: '05:50', fin: '18:50', cierreHora: '18:35',
  apertura: 'Viernes, cinco y cincuenta. Neblina. En la puerta 1 hay una banderola con una D chiquita y 61 personas que se frotan las manos. Lucho las cuenta cada cinco minutos, como si el número pudiera cambiar.', boton: 'Salir a la puerta',
  kusi: 'Sesenta y uno. Él dijo sesenta.',
  lead: 'Saliste a la puerta sin comunicados, ayudaste a que dos personas heridas se sentaran, viste nacer un acuerdo que ninguno podía lograr solo y terminaste la semana con una factura que lo cambia todo.',
  fotoFin: 'assets/esc/alarma.webp',
  reflexion: 'Si algo que salió bien empezó con dinero sucio, ¿deja de ser bueno? ¿A quién se lo dirías primero?',
  siguiente: { n: 16, titulo: 'Quién pagó al asesor', dia: 'Semana 4, lunes' },
};

export const CARTERA = [
  { id: 'paro', p: 'Paro de 24 horas', j: 'Lucho', d: 0, e: '61 personas en la puerta' },
  { id: 'caldera', p: 'Guardia de caldera y frío', j: 'Jhon · doña Teodora', d: 0, e: 'Seis personas desde las 5:30' },
  { id: 'contratos', p: 'Contratos que vencen', j: 'Arturo', d: 0, e: 'Hoy' },
  { id: 'conjunta', p: 'Representación de los trabajadores', j: 'Lucho · Jhon', d: 0, e: 'Ninguno tiene mayoría' },
  { id: 'factura', p: 'Factura sin sustento', j: 'Patricia', d: 0, e: 'Cierre de mes' },
];

export const FUTURO = {
  puerta_cafe: ['Recibiste el paro con café y sin comunicados.', 'Lucho lo va a contar durante años.'],
  puerta_acta: ['Saliste a la puerta a registrar quiénes paraban.', 'Hay una foto tuya con la libreta.'],
  se_sentaron: ['Lucho y Jhon se sentaron en la misma mesa por primera vez.', 'Ninguno pidió perdón. Los dos devolvieron algo.'],
  se_fueron: ['La reunión entre Lucho y Jhon terminó antes de empezar.', 'Doña Teodora sigue sin decir lo que sabe.'],
  acuerdo_conjunto: ['Los dos sindicatos acordaron negociar juntos, con reglas para hablar y para votar.', 'Representan a los 430.'],
  acuerdo_fragil: ['Los dos sindicatos acordaron negociar juntos, sin escribir cómo.', 'El primer desacuerdo lo va a probar.'],
  factura_escalada: ['Llevaste la factura al doctor y a Valeria ese mismo viernes.', 'El lunes hay que decidir a quién se le dice.'],
  factura_enfrentada: ['Le preguntaste al gerente por la factura antes de asegurarla.', 'El lunes, el archivo ya no estaba.'],
  factura_callada: ['Decidiste esperar antes de hablar de la factura.', 'Patricia no va a esperar.'],
};

export const CHATS = {
  grupo: { n: 'Relaciones Laborales', sub: 'Arturo, Valeria y tú', c: '#0F2A3D' },
  arturo: { n: 'Dr. Arturo Benavides', sub: 'Jefe de Relaciones Laborales', who: 'arturo' },
  lucho: { n: 'Lucho Paredes', sub: 'Secretario general del sindicato', who: 'lucho' },
  jhon: { n: 'Jhon Rivas', sub: 'Sindicato de Trabajadores Jóvenes', c: '#2B6CB0', who: 'jhon' },
  gladys: { n: 'Gladys Ruiz', sub: 'Jefa de planta', who: 'gladys' },
  patricia: { n: 'Patricia Salcedo', sub: 'Jefa de Finanzas', c: '#6B4C8A', who: 'patricia' },
  rosa: { n: 'Rosa Ipanaqué', sub: 'Operaria de envasado', c: '#B0563A' },
  italo: { n: 'Ítalo Chunga', sub: 'Montacarguista · almacén', c: '#8A4B2A', who: 'italo' },
};

export const WSP = [
  { chat: 'italo', t: '05:55', de: 'Ítalo', txt: 'Estoy en la puerta 2. ¿Se puede entrar? Es la primera vez en mi vida que llego antes que el vigilante 😅', si: 'italo_plan' },
  { chat: 'gladys', t: '07:30', de: 'Gladys', txt: 'El frío aguanta. La caldera, tranquila. Jhon le habla bajito. A la caldera, digo.' },
  { chat: 'rosa', t: '12:30', de: 'Rosa', txt: '¿Entonces ahora sí hablan por mí? ¿Los dos? Bueno. A ver si se entienden.' },
  { chat: 'lucho', t: '15:30', de: 'Lucho', txt: 'Doña Teo me lo contó todo. Me dio un caramelo y me lo contó. No sé qué decirle, señorita. Gracias por no contármelo usted.', si: 'lucho_miedo' },
  { chat: 'patricia', t: '16:20', de: 'Patricia', txt: 'Encontré al dueño de la factura. Ven a mi oficina. No me escribas.' },
  { chat: 'jhon', t: '18:25', de: 'Jhon', txt: 'Señorita, le quiero agradecer al doctor Arana. Sin él no habríamos llegado. ¿Usted cree que le guste un pisco?' },
];

export const CORREOS = [
  { t: '09:00', de: 'Valeria Castro · Asesoría laboral', para: 'Relaciones Laborales', asunto: 'Si se sientan', html: '<p>Por si se da: dos sindicatos que <b>juntos</b> afilien a más de la mitad pueden representar a todos. Ellos deciden cómo: por turnos, en proporción o encargándoselo a uno.</p><p>Nosotros no opinamos sobre eso. Ponemos la sala y el café.</p>' },
  { t: '14:10', de: 'Dr. Arturo Benavides', para: 'Gladys Ruiz; Milagros Chero', asunto: 'Contratos de hoy', html: '<p>Procedan con los seis casos según lo aprobado. Los firmo yo.</p><p>Esta vez los leí.</p>' },
];

export const QUIZ = [
  { q: 'Un sindicato tiene 205 afiliados y el otro 23, en un ámbito de 430. ¿Qué pasa si deciden actuar juntos?', ops: ['Nada, siguen siendo minoría', 'Pueden representar a la totalidad, porque juntos superan la mitad', 'Deben fusionarse', 'La empresa elige a uno'], ok: 1, por: 'TUO de la LRCT, art. 9. Son 228 de 430: más de la mitad.' },
  { q: '¿Quién decide cómo se reparten la representación los dos sindicatos?', ops: ['La empresa', 'El más antiguo', 'Ellos mismos', 'El gerente general'], ok: 2, por: 'Puede ser a prorrata, en proporción a los afiliados o encargada a uno. Si no hay acuerdo, cada cual representa a los suyos.' },
  { q: 'Descubres que la empresa pagó en secreto al asesor de un sindicato. ¿Qué es?', ops: ['Una donación', 'Un gasto de representación', 'Una intervención prohibida en la vida sindical', 'Un apoyo al diálogo'], ok: 2, por: 'El art. 4 prohíbe intervenir en la creación, administración o sostenimiento de los sindicatos.' },
  { q: 'Tienes en la mano una prueba delicada contra tu gerente. ¿Qué haces primero?', ops: ['Enfrentarlo a solas', 'Publicarla', 'Asegurar el documento y llevarlo a tu jefe y a la asesora legal', 'Esperar a ver qué pasa'], ok: 2, por: 'Primero se protege la evidencia. Después se decide, entre varios, cómo y a quién se informa.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'w1', t: '06:05', ch: 'presencial', who: 'lucho', titulo: 'Sesenta y uno', banner: 'assets/foto2/tension.webp', lugar: 'Puerta 1', show: ['confianza', 'personas', 'cumplimiento'],
    body: (n, F) => `<p>${F.has('paro_amenaza') ? 'Iban a ser sesenta. Después del comunicado de ayer son más de cien, y traen pitos.' : 'Son 61. Los demás entraron por la puerta 2, rápido, mirando al piso.'} Marcos está en la vereda de enfrente, ni adentro ni afuera, con una bolsa de pan. ${F.has('reemplazos_traidos') ? 'El bus de Nor Pacífico llegó a las cinco. Yenny bajó tapándose la cara. Todos la vieron.' : ''}</p><p>El doctor sale contigo. Trae un termo y una bolsa de vasos. El vigilante te ofrece <mark class="clave">una libreta «para apuntar quiénes son»</mark>.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Dejar la libreta en la caseta, saludar a Lucho por su nombre y ayudar al doctor a repartir café. El registro de asistencia ya dirá quién trabajó.',
        res: { q: 'buena', fx: { confianza: 5, personas: 3, cumplimiento: 1 }, rel: { lucho: 1 }, flags: ['puerta_cafe'], cartera: { paro: 'Tranquilo. Se conversa a las 6:30' },
          out: 'Nadie sabe qué hacer con un vaso de café de la empresa en medio de un paro. Una señora lo acepta y se ríe. El doctor le sirve a Lucho. «Como en 2018», dice. «En 2018 usted me mandó a la policía», contesta Lucho. «Sí», dice el doctor. «Por eso traje café.» A las 6:30, Lucho le pasa el megáfono a otro. Es la primera vez que lo ves soltarlo.',
          pro: { ok: 'No fuiste a contar gente. Fuiste a acompañar un momento difícil.', risk: 'El gerente verá la foto y dirá que premiaste el paro. El día no trabajado igual no se paga: dilo claro.', info: 'Cuidado con los gestos. Este funcionó porque el doctor reconoció lo de 2018.' }, kusi: ['celebra', '¡Soltó el megáfono! ¿Lo viste?'] } },
      { id: 'b', label: 'Anotar los nombres con discreción: habrá que descontar el día y conviene tener respaldo.',
        res: { q: 'riesgosa', fx: { confianza: -5, etica: -3 }, flags: ['puerta_acta'], cartera: { paro: 'Tenso' },
          out: 'Anotas once nombres antes de que alguien te tome una foto. El reloj de la planta ya registra quién entró y quién no: no hacía falta. El doctor guarda el termo sin abrirlo.',
          pro: { ok: 'Pensaste en el sustento del descuento.', risk: 'Una lista en la puerta de un paro intimida, aunque tengas buenas intenciones. Y el dato ya existía.' }, kusi: ['triste', 'El termo se quedó cerrado.'] } },
      { id: 'c', label: 'Quedarte adentro y observar desde la ventana: cualquier cosa que hagas afuera puede malinterpretarse.',
        res: { q: 'aceptable', fx: { confianza: -1, tiempo: 1 }, flags: [], cartera: { paro: 'Sin incidentes' },
          out: 'El doctor sale solo con su termo. Desde la ventana lo ves conversar con Lucho, los dos mirando al suelo. No oyes nada. A las 6:30 entran juntos. Te enteras de lo que pasó como todos: porque te lo cuentan.',
          pro: { ok: 'No empeoraste nada.', risk: 'Llevas tres semanas construyendo una relación y la dejaste sola el día que servía.' }, kusi: ['pensando', 'Desde la ventana no se oye.'] } },
    ],
    rules: [[BP, 'En la puerta de un paro no se hacen listas. La asistencia ya la registra el reloj.']],
    mirada: { ve: 'Marcos en la vereda de enfrente, con su bolsa de pan, es la imagen más honesta del día. Le debe algo a Lucho y le debe un sueldo a su casa. En cada paro hay mucha gente parada justo ahí. Si solo cuentas los de adentro y los de afuera, no los ves.', visual: { tipo: 'embudo', titulo: 'Puerta 1, a las seis', niveles: [['Afiliados de Lucho', 205], ['Dijo que irían', 60], ['Fueron', 61]] } },
  },
  {
    id: 'w2', t: '07:00', ch: 'presencial', who: 'teodora', titulo: 'Dos sillas', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Comedor, vacío', show: ['personas', 'confianza', 'calidad'],
    body: () => `<p>Jhon sale de su guardia en la caldera con la cara negra de hollín. Lucho está sentado en una esquina del comedor. Entre los dos hay veintitrés mesas. Doña Teodora te mira: esto no lo puede arreglar la empresa, pero tú tienes la llave del comedor.</p><p><mark class="clave">¿Cómo haces que se sienten sin que nadie pierda?</mark></p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Ofrecerles el comedor hasta las nueve, sin nadie de la empresa. Pedirle a doña Teodora que se quede si los dos quieren, y salir.',
        res: { q: 'buena', fx: { personas: 4, confianza: 3, calidad: -1 }, flags: ['se_sentaron'], cartera: { conjunta: 'Conversan, a puerta cerrada' },
          out: 'Sales y cierras. Por la ventanita ves a Jhon sacarse una casaca vieja de la mochila y ponerla sobre la mesa. Lucho no la toma. Habla largo, con las manos. Jhon también. En un momento, los dos miran a doña Teodora, que está llorando y repartiendo caramelos. No sabrás qué se dijeron. A las 8:50 salen los tres. <b>Lucho lleva la casaca en el brazo.</b>',
          pro: { ok: 'Supiste cuándo tu mejor aporte era irte.', risk: 'No tienes idea de qué acordaron, y el gerente te lo va a preguntar. La respuesta es: «No lo sé, y está bien».', info: 'Que la empresa no esté presente también protege el resultado: nadie dirá que lo armaste tú.' }, kusi: ['triste', 'Le devolvió la casaca.'] } },
      { id: 'b', label: 'Moderar tú la conversación, con una agenda de tres puntos y turnos de cinco minutos.',
        res: { q: 'aceptable', fx: { calidad: 1, personas: -1, confianza: -1 }, flags: ['se_sentaron'], cartera: { conjunta: 'Conversan, con agenda' },
          out: 'Hablan por turnos, correctos, como dos abogados. A los veinte minutos, doña Teodora te toca el brazo. «Hijita, ¿nos traes un cafecito?» Tardas en entenderlo. Cuando vuelves con los cafés, se están gritando y riendo a la vez. Dejas la bandeja y te vas.',
          pro: { ok: 'Querías darles un espacio ordenado.', risk: 'Era una conversación entre personas, y tú eras la empresa. Doña Teodora lo resolvió con un café.' }, kusi: ['feliz', '«¿Nos traes un cafecito?» ¡Qué elegancia!'] } },
      { id: 'c', label: 'Decirles que, si se unen, podrían representar a todos, y explicarles el artículo 9 con un cuadro.',
        res: { q: 'riesgosa', fx: { etica: -2, confianza: -3, calidad: 1 }, flags: ['se_fueron'], cartera: { conjunta: 'Cada uno por su lado' },
          out: '«¿Y a la empresa por qué le interesa que nos juntemos?», pregunta Lucho. Jhon lo mira: por fin coinciden en algo. Se levantan los dos, cada uno hacia una puerta distinta. El cuadro estaba perfecto.',
          pro: { ok: 'El dato era correcto.', risk: 'Viniendo de ti, sonó a estrategia. Cómo se organizan es asunto de ellos.' }, kusi: ['pensando', 'El cuadro estaba bien. El momento, no.'] } },
    ],
    rules: [[LEY, 'Cómo se organizan o se unen los sindicatos lo deciden ellos, sin intervención de la empresa (TUO de la LRCT, arts. 4 y 9).']],
    mirada: { ve: 'Tres semanas de reuniones, actas y artículos, y lo que movió las cosas fue una casaca. Eso no vuelve inútil lo anterior. Sin el café de la puerta, la guardia de la caldera y tu silencio de anoche, nadie habría estado en ese comedor. El trabajo fue preparar el cuarto. Lo importante ocurrió cuando saliste.', visual: { tipo: 'linea', titulo: 'Lo que hizo falta', hitos: [['Lunes', 'Las mismas reglas'], ['Miércoles', 'Un secreto guardado'], ['Jueves', 'Seis firmas por una caldera'], ['Hoy, 7:00', 'Una llave']] } },
  },
  {
    id: 'w3', t: '10:00', ch: 'presencial', who: 'jhon', titulo: 'Cómo hablan dos', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Sala de reuniones', show: ['calidad', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>${F.has('se_fueron') ? 'Doña Teodora los trajo de vuelta. Nadie sabe cómo.' : 'Entran juntos. No se miran mucho, pero entran juntos.'} «Vamos a negociar los dos», anuncia Jhon. «Por todos», agrega Lucho. 228. Piden una hora de sala y que la empresa firme que recibió su comunicación.</p><p>El paro se levantó a las nueve. Te entregan su borrador y te preguntan, los dos a la vez, <mark class="clave">si «está bien escrito»</mark>. Puedes decirles qué falta por aclarar. No qué deben decidir.</p>`,
    type: 'builder', prompt: 'Elige qué preguntas les devuelves.', boton: 'Devolver el borrador',
    bloques: [
      { id: 'rep', t: 'Representación', n: 2, ops: [
        { id: 'r1', t: '¿Cómo van a hablar: por turnos, en proporción a sus afiliados o a través de uno?', ok: true, por: 'Es lo que la norma les pide definir, y solo a ellos.' },
        { id: 'r2', t: '¿Qué pasa si un punto lo quiere uno y el otro no?', ok: true, por: 'Va a pasar. Mejor escribirlo un viernes tranquilo.' },
        { id: 'r3', t: '¿No sería más práctico que Lucho hable por los dos?', ok: false, por: 'Es una opinión con signos de pregunta.' }] },
      { id: 'temas', t: 'Temas', n: 1, ops: [
        { id: 't1', t: '¿Qué puntos traen cada uno y en qué orden los quieren ver?', ok: true, por: 'Ahí entran, por fin, los contratos temporales de Jhon.' },
        { id: 't2', t: '¿Pueden dejar los contratos temporales para el próximo año?', ok: false, por: 'Le pides a Jhon que vuelva a escribir actas sin su punto.' }] },
      { id: 'emp', t: 'Lo que pone la empresa', n: 2, ops: [
        { id: 'e1', t: 'Recepción con cargo y una fecha para la primera reunión.', ok: true, por: 'Lo mismo que hiciste con el primer pliego.' },
        { id: 'e2', t: 'La misma información para los dos, el mismo día.', ok: true, por: 'Cumple la regla del martes.' },
        { id: 'e3', t: 'Un almuerzo de bienvenida para los dirigentes.', ok: false, por: 'Esta semana, mejor ningún ceviche.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -2, confianza: q === 'riesgosa' ? -2 : 3 }, flags: [q === 'riesgosa' ? 'acuerdo_fragil' : 'acuerdo_conjunto'], cartera: { conjunta: '228 de 430: representan a todos', paro: 'Levantado a las 9:00' },
        out: q === 'riesgosa' ? 'Lucho lee tu primera pregunta y sonríe de costado. «¿Eso es una duda o un consejo?» Jhon tacha la línea. Firman igual, sin definir cómo van a votar.' : 'Discuten cuarenta minutos sobre quién habla primero. Lo resuelven con una moneda. En la hoja, el punto 1 es la movilidad y el punto 2 dice, con letra de Jhon: <b>contratos de temporada</b>. Lucho lo lee y pone su inicial al lado. «Tres veces me lo pediste», murmura.',
        pro: { ok: 'Devolviste preguntas y no respuestas.', risk: 'Un acuerdo hecho en una mañana emotiva es frágil. El primer desacuerdo serio lo va a probar.', info: 'La empresa recibe la comunicación. No la aprueba.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'celebra', q === 'riesgosa' ? 'Falta decir cómo votan.' : '¡Punto dos! ¡Por fin entró en el acta!'] }; },
    rules: [[LEY, 'TUO de la LRCT, art. 9: los sindicatos que juntos afilian a más de la mitad pueden representar a todos. Ellos determinan la forma: a prorrata, proporcional o encomendada a uno.']],
    mirada: { ve: 'Mira qué curioso: el gerente quiso dividirlos para tener una negociación fácil, y ahora tiene enfrente a dos sindicatos que representan a los 430 y saben hacer actas. Para la empresa no es una mala noticia. Negociar con alguien que de verdad representa es la única forma de que lo firmado dure.', visual: { tipo: 'cambio', titulo: 'El punto de Jhon', pares: [['«Después del bono»', 'Tres veces'], ['Carta con abogado', 'Otro sindicato'], ['Una moneda al aire', 'Punto 2 del pliego']] } },
  },
  {
    id: 'w4', t: '13:00', ch: 'presencial', who: 'arturo', titulo: 'El doctor come en el comedor', banner: 'assets/foto/cafe.webp', lugar: 'Comedor de planta', show: ['personas', 'confianza'],
    body: () => `<p>El doctor Benavides hace la cola con su bandeja. En quince años nunca había almorzado aquí. Le sirven sudado de caballa. Lo mira con desconfianza y luego repite.</p><p>«El lunes que entraste pensé que no durabas», dice. «Eras muy correcta.» Mastica. <mark class="clave">«¿Qué hice mal yo en estas tres semanas? Dime una. Una sola, que estoy comiendo.»</mark></p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle una de verdad: «El miércoles me mandó sola a hablar con el gerente».',
        res: { q: null, fx: { confianza: 3, personas: 2 }, out: 'Deja el tenedor. «Me dio miedo», dice. Lo dice bajito, entre el ruido de las bandejas. «Quince años con él, y me dio miedo.» Toma agua. «No vuelve a pasar. Y si vuelve a pasar, me lo dices otra vez.» Después te cambia su plátano por tu gelatina. Es su forma de pedir disculpas.', kusi: ['animo', 'Te dio su plátano. Eso es serio.'] } },
      { id: 'b', label: 'Decirle que nada, que aprendiste muchísimo de él.',
        res: { q: null, fx: { confianza: -1, personas: 0 }, out: '«Correcta», repite, y sonríe sin ganas. «Pregunté en serio.» Terminan de almorzar hablando del clima. Te queda la sensación de haber cerrado una puerta que él abrió con esfuerzo.', kusi: ['pensando', 'Preguntó en serio.'] } },
    ],
    mirada: { ve: 'Cuando un jefe pide una crítica, suele traer la respuesta aprendida. A veces, no. Se nota en que pide una sola y en que pone una excusa para que duela menos. Si tienes algo cierto y útil que decir, ese es el momento. Con una basta.' },
  },
  {
    id: 'w5', t: '16:30', ch: 'documento', who: 'patricia', titulo: 'La factura con dueño', banner: 'assets/esc/lupa.webp', lugar: 'Oficina de Finanzas, persiana abajo', show: ['calidad', 'cumplimiento', 'etica'],
    body: (n, F) => `<p>Patricia no hace bromas hoy. Pone una hoja sobre el escritorio y la gira hacia ti con un dedo. ${F.has('asesor_raro') ? 'El nombre ya te sonaba. Desde el lunes te sonaba.' : 'El nombre te suena. Estaba al pie de una carta muy bien escrita.'}</p><p>«La busqué por la fecha», dice. «Mira cuándo empezó.» <mark class="clave">Lee la factura y marca lo que te hace apoyar la mano en la mesa</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que no cuadra.',
    doc: { t: 'Factura E001-118', sub: 'Arana Consultores E.I.R.L. · S/ 9,600' },
    lines: [
      { id: 'emisor', t: 'Emisor: Arana Consultores E.I.R.L. Representante: Félix Arana.', bad: 'bp', why: 'El asesor de Jhon. El que «no cobra».' },
      { id: 'concepto', t: 'Concepto: «Asesoría en clima laboral y acompañamiento a grupos juveniles».', bad: 'ley', why: 'Sostener o promover un sindicato desde la empresa está prohibido. Aunque se escriba con palabras bonitas.' },
      { id: 'ruc', t: 'Cliente: Conservas del Pacífico S.A.C.' },
      { id: 'periodo', t: 'Periodo del servicio: octubre y noviembre.', bad: 'bp', why: 'Arana buscó a Jhon en octubre. Antes del pliego. Antes de ti.' },
      { id: 'area', t: 'Área solicitante: Gerencia General. Informe del servicio: no adjunta.', bad: 'bp', why: 'Sin contrato, sin informe y sin nadie que lo sustente. Por eso Patricia llevaba tres días preguntando.' },
      { id: 'detrac', t: 'Detracción y datos de la cuenta, conforme.' },
    ],
    res: ({ missLey }) => ({ cartera: { factura: 'Arana Consultores · pedida por Gerencia' },
      out: `${missLey ? 'Patricia señala el concepto con la uña. «Léelo otra vez, despacio.» Lo lees.' : 'Patricia espera a que termines.'} Recuerdas la oficina del lunes, recién pintada, con escritorio y computadora. Nadie prepara eso en un fin de semana. <b>El sindicato de Jhon es de verdad: su rabia, su punto 2, su noche sin dormir. Y lo empujó la empresa, pagando.</b> «¿Él lo sabe?», pregunta Patricia. Piensas en el pisco que quiere regalarle a Arana.`,
      pro: { ok: 'Conectaste una factura con una carta, una oficina y una cena.', risk: 'Todavía no sabes qué hizo Arana ni qué sabía el gerente. Tienes un papel y una sospecha fuerte.', info: 'Patricia hizo lo correcto: no pagó, no escribió por chat y buscó a alguien.' }, kusi: ['triste', '«No nos cobra», dijo. Con orgullo.'] }),
    rules: [[LEY, 'TUO de la LRCT, art. 4: los empleadores no pueden intervenir en modo alguno en la creación, administración o sostenimiento de un sindicato.']],
    mirada: { ve: 'Vuelve atrás: una carta con palabras que Jhon no usa, un abogado que aparece en octubre, una oficina recién pintada, una cena aconsejada por el propio asesor. Nada probaba nada. Patricia hizo lo que casi nadie hace: no soltó una pregunta pequeña solo porque no era urgente.', visual: { tipo: 'linea', titulo: 'Lo que ya estaba a la vista', hitos: [['Octubre', 'Arana busca a Jhon'], ['Lunes', 'Una oficina ya lista'], ['Martes', 'Una cena por consejo de Arana'], ['Hoy', 'Factura E001-118']] } },
  },
  {
    id: 'w6', t: '17:15', ch: 'presencial', who: null, titulo: 'Lo que haces con un papel', banner: 'assets/esc/alarma.webp', lugar: 'Pasillo de Finanzas', show: ['etica', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>Desde la ventana se ve el patio. Lucho y Jhon enrollan juntos la banderola. ${F.has('acuerdo_conjunto') ? 'Hace siete horas firmaron que van a hablar por 430 personas.' : 'Hace siete horas decidieron probar juntos.'} Si esto se sabe mal, Jhon queda como un títere, Lucho como un tonto y el acuerdo no llega al lunes.</p><p>Si no se sabe, lo sabrán igual. <mark class="clave">El gerente sale de su oficina y te saluda con la mano</mark>. Parece contento: se levantó el paro.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Devolverle el saludo y seguir caminando. Pedirle a Patricia que resguarde el original y retenga el pago, y llevar una copia ahora mismo al doctor y a Valeria.',
        res: { q: 'buena', fx: { etica: 4, cumplimiento: 5, confianza: 0 }, flags: ['factura_escalada'], cartera: { factura: 'Original resguardado. Lo saben cuatro personas' },
          out: 'El doctor la lee de pie, junto a la ventana. Tarda mucho para ser una sola hoja. «Quince años defendiéndolo», dice. Valeria ya está en altavoz: «Nadie habla con nadie hasta el lunes. Ni con Gerencia, ni con los sindicatos». El doctor mira a los dos hombres del patio. «¿Y a esos muchachos qué les decimos?» Nadie contesta. Esta vez, ni siquiera Valeria.',
          pro: { ok: 'Aseguraste la prueba antes de mover una palabra.', risk: 'Cada hora que pase, Jhon le sigue agradeciendo a Arana. Callar hasta el lunes también tiene un costo, y lo paga él.', info: 'Escribe hoy, con hora, cómo llegó la factura a tus manos y a quién la entregaste.' }, kusi: ['preocupado', '¿Y el pisco?'] } },
      { id: 'b', label: 'Acercarte al gerente y preguntarle, a solas, por qué la empresa le paga a Arana. Merece explicarse antes que nadie.',
        res: { q: 'aceptable', fx: { etica: 2, cumplimiento: -3, confianza: -1 }, flags: ['factura_enfrentada'], cartera: { factura: 'Gerencia ya sabe que la tienen' },
          out: 'Deja de sonreír muy despacio. «¿Quién te dio eso?» No pregunta qué es. «Los muchachos ya estaban molestos. Yo solo les puse un abogado.» Y luego: «Dame el fin de semana». Lo miras irse hacia Finanzas. Recién entonces piensas que el original sigue ahí.',
          pro: { ok: 'Fuiste de frente, como te pidió el miércoles.', risk: 'Le avisaste a la única persona que podía hacer desaparecer el papel.' }, kusi: ['preocupado', 'Va hacia Finanzas…'] } },
      { id: 'c', label: 'Guardar la copia y esperar: hoy se logró algo enorme, y contarlo un viernes solo serviría para romperlo.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -3 }, flags: ['factura_callada'], cartera: { factura: 'En tu cajón' },
          out: 'Patricia te ve guardarla. «¿Y?», pregunta. Le dices que el lunes. «El lunes», repite ella, «yo ya tengo que haberla pagado o rechazado. ¿Qué pongo en el motivo?» No tienes una respuesta. Ella tampoco te ayuda a encontrarla.',
          pro: { ok: 'Querías proteger un acuerdo que vale.', risk: 'Ahora hay un secreto más, y esta vez la que lo guarda eres tú.' }, kusi: ['triste', '¿Qué pone en el motivo?'] } },
    ],
    rules: [[BP, 'Ante una prueba grave: resguardar el original, limitar quién la conoce y decidir con tu jefe y la asesora legal.']],
    mirada: { ve: 'El lunes te enseñaste a no favorecer a ningún sindicato. Hoy descubres que la empresa ya lo había hecho, antes de que llegaras. Lo más difícil no será la norma: el artículo 4 es clarísimo. Será explicarle a Jhon que su rabia era suya aunque otro pagara el abogado. Las dos cosas son ciertas. El lunes habrá que encontrar cómo decirlas juntas.', visual: { tipo: 'balanza', a: { t: 'Lo que es de Jhon', items: ['Su reclamo por los contratos', 'El «no» a los S/ 700', 'La casaca devuelta'] }, b: { t: 'Lo que pagó la empresa', items: ['La carta del viernes', 'El consejo de la cena', 'S/ 9,600'] } } },
  },
];

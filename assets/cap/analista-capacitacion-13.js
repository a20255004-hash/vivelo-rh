// Analista de Capacitación y Desarrollo · Capítulo 13 · «Diecinueve sobre veinte» · Semana 3, miércoles.
// Hilo: noventa personas sacan casi la misma nota, con los mismos dos errores. Alguien pasó las respuestas, y fue quien menos esperabas.
// Normas citadas:
// - Ley 29733, art. 6 (principio de finalidad): los datos se usan para lo que se dijo al recogerlos.
//   https://www.smv.gob.pe/Uploads/Ley_29733_vigente_2025.pdf

export const CAP = {
  n: 13, titulo: 'Diecinueve sobre veinte', dia: 'Semana 3, miércoles', foto: 'assets/esc/pendulo.webp',
  lugar: 'Agencia Cumbe · Cajamarca',
  inicio: '12:05', fin: '18:45', cierreHora: '18:30',
  apertura: 'Miércoles. La prueba de Víctor venció al mediodía y los resultados son extraordinarios: noventa personas, promedio de 19 sobre 20. Víctor ya está felicitando a todos.', boton: 'Abrir los resultados',
  kusi: 'Diecinueve. Todos. ¿Todos-todos?',
  lead: 'Miraste con cuidado unos resultados perfectos, encontraste miedo donde otros verían trampa, escuchaste a quien pasó las respuestas, cambiaste una prueba de palabras por una de oficio y le quitaste a Gerencia un titular muy bonito.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: '¿Qué harías tú si creyeras que una prueba decide tu trabajo y alguien te mandara las respuestas?',
  siguiente: { n: 14, titulo: 'Sandra no contesta', dia: 'Semana 3, jueves' },
};

export const CARTERA = [
  { id: 'prueba', p: 'Prueba de conocimientos', j: 'Víctor · Negocios', d: 1, e: 'Promedio: 19 de 20' },
  { id: 'intercambio', p: 'Semana de intercambio', j: 'Edelmira · Ruth', d: 2, e: 'Segundo día' },
  { id: 'puestos', p: 'Respuesta sobre los puestos', j: 'Elvira', d: 2, e: 'Sin respuesta' },
  { id: 'directorio', p: 'Informe al Directorio', j: 'Elvira', d: 0, e: 'Quiere un titular hoy' },
  { id: 'sandra', p: 'Facilitadores internos', j: 'Sandra', d: 5, e: 'Llega hoy a Cajamarca' },
];

export const FUTURO = {
  copia_vista: ['Descubriste que la prueba se había copiado mirando los errores, y no las notas.', 'Pudiste preguntar antes de acusar.'],
  copia_tarde: ['Celebraste los resultados antes de mirarlos bien.', 'Tuviste que desmentirte en público.'],
  prueba_anulada: ['La prueba se anuló sin castigar a nadie.', 'Se reemplazó por una observación en campo.'],
  prueba_castigo: ['Se buscó culpables por copiar.', 'Nadie en Cajamarca vuelve a contarte nada.'],
  prueba_vale: ['La prueba quedó como válida.', 'Ese 19 de promedio va a circular.'],
  edelmira_responsable: ['Edelmira contó ella misma que pasó las respuestas.', 'Perdió algo de autoridad y ganó otra cosa.'],
  observacion_lista: ['Diseñaste una evaluación que mira cómo trabaja la gente.', 'El viernes se usa por primera vez.'],
  titular_frenado: ['Le dijiste a Elvira que ese 19 no podía ir al Directorio.', 'Está molesta y no lo ha usado.'],
  titular_enviado: ['El Directorio recibió el promedio de 19.', 'Ahora esperan ver ese resultado en la mora.'],
};

export const CHATS = {
  grupo: { n: 'Desarrollo · Chimú', sub: 'Lorena y tú', c: '#2F6B3F' },
  lorena: { n: 'Lorena Villanueva', sub: 'Jefa de Desarrollo', who: 'lorena' },
  victor: { n: 'Víctor Alvarado', sub: 'Gerente regional', who: 'victor' },
  sandra: { n: 'Sandra Rojas', sub: 'Asesora de negocios', who: 'sandra' },
  kevin: { n: 'Kevin Paredes', sub: 'Asesor · El Porvenir', c: '#3D6E8F', who: 'kevin' },
  edelmira: { n: 'Edelmira Tafur', sub: 'Formadora · Cajamarca', c: '#7A5C1E', who: 'edelmira' },
};

export const WSP = [
  { chat: 'sandra', t: '07:45', de: 'Sandra', txt: 'Llegué. Dormí en el bus. Bueno, cerré los ojos en el bus. ¿A qué hora empiezo?' },
  { chat: 'victor', t: '12:10', de: 'Víctor', txt: '¡¡19 de promedio!! Retiro lo dicho sobre mi abuelita. ¿Quién los preparó?' },
  { chat: 'kevin', t: '13:20', de: 'Kevin', txt: 'Yo también di la prueba, por curiosidad. Saqué 13. ¿Ellos 19? Algo no cuadra. O yo soy muy malo.' },
  { chat: 'lorena', t: '16:50', de: 'Lorena', txt: 'Elvira me pide el promedio para la carta al Directorio. Le dije que tú le respondías. No es cobardía, es delegación 😬' },
  { chat: 'sandra', t: '18:20', de: 'Sandra', txt: 'Terminé las dos sesiones. Mañana 8 a. m. dicto en El Porvenir, así que tomo el bus de las 9. Todo ok.' },
];

export const CORREOS = [
  { t: '12:05', de: 'Sistema de evaluaciones', para: 'Negocios; Capacitación', asunto: 'Resultados · Prueba Cajamarca', html: '<p>Evaluados: 90 · Promedio: <b>19,0 / 20</b> · Nota mínima: 17 · Nota máxima: 20.</p><p>Descargue el detalle por pregunta y hora de envío en el archivo adjunto.</p>' },
  { t: '16:40', de: 'Elvira Cabanillas · Gerencia General', para: 'Lorena Villanueva; Analista de Capacitación', asunto: 'Una línea para el Directorio', html: '<p>El Directorio sesiona mañana. Quiero abrir con algo así: <i>«En 48 horas, el equipo de Cajamarca alcanzó 95 % en conocimientos Chimú».</i></p><p>¿Me lo confirman?</p>' },
];

export const QUIZ = [
  { q: 'Noventa personas sacan casi la misma nota alta. ¿Qué miras primero?', ops: ['El promedio, para celebrarlo', 'Si se equivocaron en las mismas preguntas y a qué hora enviaron', 'Quién es amigo de quién', 'La ortografía'], ok: 1, por: 'Acertar igual es posible. Equivocarse igual, en la misma respuesta rara, casi nunca es casualidad.' },
  { q: 'Descubres que copiaron porque creían que la prueba definía su puesto. ¿Qué corriges?', ops: ['Solo a los que copiaron', 'Primero, la amenaza que hizo de copiar una defensa', 'La hora de cierre', 'El tipo de letra'], ok: 1, por: 'Copiar estuvo mal. Y mientras el miedo siga, la siguiente prueba tampoco medirá nada.' },
  { q: '¿Qué mide mejor si alguien sabe evaluar un crédito?', ops: ['Veinte preguntas con términos técnicos', 'Observarlo en una visita con una lista de conductas', 'Preguntarle si se siente capaz', 'Su antigüedad'], ok: 1, por: 'Es una habilidad. Se demuestra haciéndola.' },
  { q: 'Gerencia quiere publicar un resultado que sabes que no es válido. ¿Qué haces?', ops: ['Confirmarlo, porque es su decisión', 'Decir que no es válido y ofrecer una frase cierta que sí pueda usar', 'No contestar', 'Redondearlo hacia abajo'], ok: 1, por: 'Un «no» con una alternativa verdadera se acepta mucho mejor.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'c1', t: '12:15', ch: 'sistema', who: null, titulo: 'Demasiado bien', banner: 'assets/esc/lupa.webp', lugar: 'Sala de la agencia', show: ['calidad', 'etica'],
    body: () => `<p>Sandra dictó toda la mañana y durmió diez minutos sentada. En la pantalla brilla el <b>19,0</b>. Ruth aplaude. Edelmira, no.</p><p>El archivo tiene muchas columnas y quieres mirar solo dos antes de decir nada. <mark class="clave">¿Cuáles?</mark></p>`,
    type: 'pick', n: 2, prompt: 'Elige dos columnas.', boton: 'Filtrar el archivo', resumen: 'Miraste',
    cols: ['Columna', 'Qué podrías ver'],
    rows: [
      { id: 'errores', cells: ['Qué pregunta falló cada uno y qué marcó', 'Si se equivocaron igual'] },
      { id: 'hora', cells: ['Hora de inicio y de envío', 'Cuánto demoró cada uno'] },
      { id: 'agencia', cells: ['Promedio por agencia', 'Qué agencia fue la mejor'] },
      { id: 'top', cells: ['Lista de quienes sacaron 20', 'A quién felicitar'] },
      { id: 'edad', cells: ['Edad y sexo', 'Quién se adapta mejor'] },
    ],
    score: { errores: 4, hora: 4, agencia: 1, top: -1, edad: -3 },
    res: (p, sc) => { const q = sc >= 8 ? 'buena' : sc >= 4 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 1 : -4 }, flags: [q === 'riesgosa' ? 'copia_tarde' : 'copia_vista'], cartera: { prueba: q === 'riesgosa' ? 'Celebrada antes de tiempo' : 'En duda: mismos errores' },
        out: q === 'riesgosa' ? 'Mandas una felicitación al grupo. A la una, Kevin te escribe que él sacó 13. Vuelves al archivo y lo ves: ochenta y una personas marcaron la misma respuesta equivocada en la 14. Tu felicitación tiene noventa reacciones.' : 'En la pregunta 14, la respuesta correcta es la B. Ochenta y una personas marcaron la D. En la 17, lo mismo. Y desde las nueve de la noche, casi todos tardaron seis minutos. Wilder había tardado cuarenta en tres preguntas.',
        pro: { ok: 'Los errores iguales cuentan más que los aciertos iguales.', risk: 'Sabes que hubo copia. Todavía no sabes por qué, y esa parte no está en el Excel.', info: 'Guarda el archivo original antes de filtrar. Más tarde alguien lo pedirá.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'curioso', q === 'riesgosa' ? 'Ya la felicitación voló…' : 'Todos la D. Hasta para equivocarse, juntos.'] }; },
    rules: [[BP, 'Un resultado muy bueno se revisa con el mismo cuidado que uno muy malo.']],
    mirada: { ve: 'Casi nadie audita una buena noticia. Víctor estaba feliz, Ruth aplaudía y tú querías que fuera cierto, porque te habría dado la razón. Fíjate en quién no aplaudió: Edelmira. A veces la mejor pista de la sala es una cara.' },
  },
  {
    id: 'c2', t: '13:00', ch: 'presencial', who: 'wilder', titulo: 'Seis minutos', banner: 'assets/foto/entrevista.webp', lugar: 'Puerta de la agencia', show: ['personas', 'confianza', 'etica'],
    body: (n, F) => `<p>Wilder come cancha de una bolsita. ${F.has('kevin_humilla') ? 'Después de lo de ayer, no tiene muchas ganas de hablar contigo.' : 'Te ofrece.'} Sacó 19, con la 14 y la 17 mal. Ayer, a las cinco y veinte, iba por la tercera pregunta.</p><p>No quieres interrogarlo. <mark class="clave">Quieres entender</mark>. Alcanza para dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige cómo preguntarle.',
    opts: [
      { id: 'que', label: '¿Qué crees que pasa con quien desaprueba?', info: '«Que se va, pues.» Lo dice como si fuera obvio. «El correo decía que lo iban a tomar en cuenta. Mi primo ya mandó su currículo a una caja.»' },
      { id: 'como', label: '¿Cómo te fue con las palabras difíciles?', info: 'Se ríe sin alegría. «Hasta la seis llegué solo, por mi mamá se lo juro. Después… llegó un mensaje.» Cierra la bolsita. «No me pregunte de quién.»' },
      { id: 'sabes', label: 'Si te muestro la 14 sin las palabras raras, ¿qué harías tú?', info: 'Se la cuentas como un caso: una señora con dos préstamos quiere un tercero en enero. «Le doy la mitad y con la cuota desde abril», dice al toque. Es la B. La correcta. La que casi nadie marcó.' },
      { id: 'quien', label: '¿Quién mandó las respuestas?', info: 'Wilder guarda la cancha en el bolsillo. «Tengo una visita», dice. No tiene ninguna visita.' },
    ],
    res: picks => ({ q: picks.includes('quien') ? 'aceptable' : 'buena', fx: { personas: picks.includes('quien') ? -1 : 4, confianza: picks.includes('quien') ? -2 : 2 }, cartera: { prueba: 'Copiada por miedo a perder el puesto' },
      out: picks.includes('quien') ? 'Se va rápido, sin mirar atrás. Obtuviste una respuesta de todos modos: hay alguien a quien quiere proteger.' : 'Te quedas en la vereda con dos certezas que no caben juntas en una nota: copiaron, y saben. Wilder cambió su respuesta correcta por la equivocada porque confió más en el mensaje que en él.',
      pro: { ok: 'Preguntar por la consecuencia que temen explica más que preguntar por el culpable.', risk: 'Entender no significa que esté bien. Copiaron, y eso tendrá que decirse.', info: 'Repite la 14 como caso con otras dos personas. Si aciertan, el problema es la prueba.' }, kusi: ['triste', 'Tenía la correcta. Y la cambió.'] }),
    rules: [[BP, 'Antes de «¿quién fue?», pregunta «¿qué creías que iba a pasar?».']],
    mirada: { ve: 'Wilder sabía la respuesta y la cambió por una falsa. Es lo más grave de hoy, y no es la trampa. Una prueba mal hecha y un correo ambiguo lograron que alguien capaz dudara de su propio oficio. Eso también es un resultado de la capacitación, aunque nadie lo mida.' },
  },
  {
    id: 'c3', t: '14:00', ch: 'documento', who: null, titulo: 'El mensaje que asustó a noventa', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Sala de la agencia', show: ['etica', 'cumplimiento', 'personas'],
    body: () => `<p>Vuelves al origen: el correo de Víctor y las instrucciones de la prueba. Víctor asegura que era «una pruebita». Los noventa leyeron otra cosa.</p><p><mark class="clave">Marca lo que convirtió una prueba en una amenaza</mark>.</p>`,
    type: 'flag', prompt: 'Marca las líneas que hay que cambiar.',
    doc: { t: 'Instrucciones de la prueba', sub: 'Negocios · enviada a 90 asesores' },
    lines: [
      { id: 'cuantas', t: 'Son 20 preguntas y tiene 60 minutos.' },
      { id: 'cuenta', t: '«Tomaremos en cuenta los resultados.»', bad: 'bp', why: '¿Para qué? Quien tiene miedo de perder su trabajo lo completa solo, y siempre con lo peor.' },
      { id: 'final', t: '«Los resultados podrán usarse para otras decisiones de personal.»', bad: 'ley', why: 'Una nota es un dato personal. Se usa para lo que se avisó al pedirla, y «otras decisiones» no avisa nada.' },
      { id: 'hora', t: '«Resuélvala fuera de su horario de atención.»', bad: 'ley', why: 'Es trabajo. Va dentro de la jornada.' },
      { id: 'palabras', t: '«Señale cómo mitigar la exposición crediticia del segmento.»', bad: 'bp', why: 'Mide vocabulario de Chimú. Wilder lo hace todas las semanas y no sabía que se llamaba así.' },
      { id: 'intento', t: 'Puede guardar su avance y continuar más tarde.' },
      { id: 'dudas', t: 'Para dudas, escriba a Negocios.', duda: 'Está bien, pero ¿quién iba a escribirle a su nuevo gerente que no entiende la pregunta 3?' },
    ],
    res: ({ missLey }) => ({ out: missLey ? 'Lorena lee tu versión por teléfono. «Falta una», dice. «La de las otras decisiones. Esa frase la puso alguien que ya tenía algo en mente.»' : 'Llamas a Víctor y se lo lees. Silencio. «Lo de las otras decisiones no lo puse yo», dice por fin. «Me lo agregaron.» «¿Quién?» «Pregúntale a Elvira.» Es la segunda vez en dos días que una pregunta termina en ella.',
      cartera: { prueba: 'Instrucciones revisadas', puestos: 'Hay algo por decidir' }, pro: { ok: 'Buscaste en el texto el origen del miedo.', risk: 'Acabas de tropezar con algo más grande que una prueba. Avísale hoy a Lorena.', info: 'Guarda la versión original con su fecha.' },
      kusi: missLey ? ['pensando', 'Hay una frase con doble fondo.'] : ['preocupado', '«Me lo agregaron.» Uy.'] }),
    rules: [[LEY, 'Principio de finalidad: un dato personal no se usa para un fin distinto del que se informó (Ley 29733, art. 6).'], [BP, 'Toda prueba dice para qué es y qué pasa con quien no aprueba.']],
    mirada: { ve: 'Un correo escrito en dos minutos llegó a noventa cocinas y se leyó en voz alta esa noche. «Tomaremos en cuenta» es una frase vacía para quien la escribe y una sentencia para quien la recibe. Cuando tienes poder sobre alguien, tus ambigüedades también son instrucciones.' },
  },
  {
    id: 'c4', t: '15:00', ch: 'presencial', who: 'edelmira', titulo: 'Quien mandó el mensaje', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Cocina de la agencia', show: ['etica', 'personas', 'confianza'],
    body: (n, F) => `<p>${F.has('edelmira_expuesta') ? 'Edelmira no te hablaba desde ayer. Entra, cierra la puerta y se queda de pie.' : 'Edelmira lava un vaso que ya está limpio.'} «Fui yo.»</p><p>«El hijo de un socio trabaja en sistemas. Me consiguió las respuestas y las mandé a las nueve. Dos estaban mal, qué vergüenza.» Se seca las manos. «Son mis chicos. <mark class="clave">Los iban a botar por una palabra en difícil.</mark> ¿Me va a botar a mí?»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que entiendes por qué lo hizo y que hizo daño: le enseñó a noventa personas a no confiar en lo que saben. Y pedirle que se lo diga ella a su gente, contigo al lado.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, confianza: 1 }, flags: ['edelmira_responsable', 'prueba_anulada'], cartera: { prueba: 'Anulada. Nadie será sancionado por esta vez' },
          out: 'A las cuatro, Edelmira se para frente a cuarenta asesores y treinta en pantalla. «Yo les mandé las respuestas. Estuvo mal. Y Wilder tenía bien la 14.» Alguien se ríe, nervioso. Segundo se va antes de que termine. Para él, ella era la única que no fallaba.',
          pro: { ok: 'Le diste la responsabilidad entera, sin quitarle la dignidad.', risk: 'Perdió autoridad con algunos, y no la va a recuperar esta semana.', info: 'Informa a Lorena y a Víctor lo ocurrido, con el motivo. No lo descubran por otro lado.' }, kusi: ['triste', 'Lo dijo delante de todos. Le temblaba la trenza.'] } },
      { id: 'b', label: 'Reportarla con nombre a Gerencia y a Legal: consiguió respuestas de forma irregular y las repartió.',
        res: { q: 'aceptable', fx: { cumplimiento: 3, personas: -4, confianza: -4 }, flags: ['prueba_castigo'], cartera: { prueba: 'Anulada. Edelmira, en investigación' },
          out: 'Legal abre un expediente. Es lo que toca con un acceso irregular. Pero en Cajamarca nadie habla del acceso. Dicen: «Vino a tomar caldo y la denunció». Mañana, ningún asesor quiere salir con Chimú.',
          pro: { ok: 'Un acceso irregular no se puede ignorar, y hay que informarlo.', risk: 'Reportar era necesario. Hacerlo sin haberla escuchado y sin contar el correo que lo provocó deja la historia a medias.' }, kusi: ['pensando', 'Era cierto. Y faltaba la otra mitad.'] } },
      { id: 'c', label: 'Guardar el secreto y dejar la prueba como está: todos aprobaron y nadie sale herido.',
        res: { q: 'riesgosa', fx: { etica: -5, calidad: -4 }, flags: ['prueba_vale'], cartera: { prueba: 'Válida en el papel' },
          out: 'Edelmira te besa las manos. Te incomoda. Esa noche, en la carta al Directorio, el 19 ya tiene negritas.',
          pro: { ok: 'Quisiste proteger a noventa personas.', risk: 'Los protegiste con una mentira que otros van a usar. Cuando se caiga, caerá sobre ellos.' }, kusi: ['preocupado', 'Ese 19 va a caminar solo.'] } },
    ],
    rules: [[BP, 'Una falta por miedo sigue siendo falta. Se corrigen las dos cosas: la falta y el miedo.']],
    mirada: { ve: 'La mujer que se aguanta y no corrige para que cada quien aprenda solo resolvió la prueba por todos. Cuando sintió que los podía perder, dejó de confiar en ellos. Pasa con madres, con maestras y con jefas. Protegerlos de fallar les dijo algo que ella nunca les habría dicho: «no van a poder».', visual: { tipo: 'cambio', titulo: 'Edelmira contra Edelmira', pares: [['«Me aguanto y pregunto»', 'Mandó las respuestas'], ['«Que se den cuenta solos»', 'No les dio oportunidad'], ['«Wilder, veintidós visitas»', '«Lo van a botar»']] } },
  },
  {
    id: 'c5', t: '16:00', ch: 'documento', who: null, titulo: 'Una prueba que huela a cocina', banner: 'assets/esc/planilla.webp', lugar: 'Sala de la agencia', show: ['calidad', 'etica', 'personas'],
    body: () => `<p>Sin prueba no hay forma de saber quién necesita ayuda. Ruth insiste en eso, y con razón: «Algunos sí están flojos. Yo quiero saber quiénes, para ayudarlos».</p><p><mark class="clave">Arma otra evaluación</mark>, una en la que copiar no sirva de nada.</p>`,
    type: 'builder', prompt: 'Diseña la evaluación.', boton: 'Probarla el viernes',
    bloques: [
      { id: 'como', t: 'Cómo se evalúa', n: 2, ops: [
        { id: 'c1', t: 'Una visita real, observada, con una lista de seis conductas.', ok: true, por: 'Se ve lo que hace, no lo que recuerda.' },
        { id: 'c2', t: 'Un caso contado en palabras simples, respondido en voz alta. En quechua, si prefiere.', ok: true, por: 'Mide el criterio y no el vocabulario.' },
        { id: 'c3', t: 'Las mismas 20 preguntas, con cámara encendida.', ok: false, por: 'Vigilas mejor una prueba que mide mal.' }] },
      { id: 'quien', t: 'Quién observa', n: 1, ops: [
        { id: 'q1', t: 'Una persona de Cumbe y una de Chimú, por separado.', ok: true, por: 'Cada una ve lo que a la otra se le escapa.' },
        { id: 'q2', t: 'Edelmira, que los conoce a todos.', ok: false, por: 'Los quiere demasiado. Hoy quedó claro.' }] },
      { id: 'para', t: 'Para qué se usa', n: 2, ops: [
        { id: 'p1', t: 'Para decidir qué apoyo recibe cada quien. Se dice por escrito, antes de empezar.', ok: true, por: 'Es lo que faltó en el correo de Víctor.' },
        { id: 'p2', t: 'Cada persona ve su propio resultado y lo comenta con quien la observó.', ok: true, por: 'Si no aprende nada de su resultado, solo la vigilaste.' },
        { id: 'p3', t: 'Para lo que Gerencia considere conveniente.', ok: false, por: 'Es la misma frase, con otro traje.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, etica: q === 'buena' ? 2 : 0 }, flags: q === 'riesgosa' ? [] : ['observacion_lista'], cartera: { prueba: q === 'riesgosa' ? 'Rediseño con dudas' : 'Reemplazada por observación en campo' },
        out: q === 'riesgosa' ? 'Ruth lee: «¿Y otra vez no dice para qué es?».' : 'Ruth hace la cuenta: noventa personas, dos observadores, cuarenta minutos cada una. «Son tres semanas», dice. La de Víctor tomó una noche. Vas a tener que defender cada uno de esos días.',
        pro: { ok: 'Evalúas el oficio, con dos miradas y un propósito escrito.', risk: 'Es cara y lenta. Empieza por quienes atienden más clientes o piden ayuda.', info: 'Pilotea la lista con cinco personas antes de usarla con noventa.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'celebra', q === 'riesgosa' ? 'El «para qué», otra vez.' : '¡En quechua también! Eso sí mide.'] }; },
    rules: [[BP, 'Una habilidad se evalúa viéndola. El propósito se escribe antes.']],
    mirada: { ve: 'Ruth te salvó de otro extremo: después de una prueba injusta, dan ganas de no evaluar nunca más. Pero sin evaluación, quien está flojo se queda solo con su problema. Evaluar bien también es una forma de cuidar. La diferencia está en qué haces al día siguiente con el resultado.', visual: { tipo: 'flujo', pasos: ['Decir para qué', 'Observar el trabajo', 'Conversarlo con la persona', 'Dar apoyo', 'Volver a mirar'] } },
  },
  {
    id: 'c6', t: '17:10', ch: 'llamada', who: 'elvira', titulo: 'El titular', banner: 'assets/foto/supervisa.webp', show: ['etica', 'confianza', 'calidad'],
    body: () => `<p>Elvira contesta al primer timbre. «¿Me confirmas el 95 %? Lo necesito para abrir la carta. Compré doce agencias que nadie quería, y mañana <mark class="clave">once señores me van a preguntar si me equivoqué</mark>.»</p><p>Es la primera vez que la oyes nerviosa.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Decirle que ese número no es válido y por qué, sin nombres, y darle una frase cierta: «Su mora en microcréditos es menos de la mitad que la nuestra, y estamos aprendiendo cómo lo hacen».',
        res: { q: 'buena', fx: { etica: 5, calidad: 2, confianza: -1 }, flags: ['titular_frenado'], cartera: { directorio: 'Sin el 95 %. Con el 2,9 %' },
          out: '«¿Copiaron noventa personas?», repite. «Porque creyeron que las iban a botar», contestas. El silencio dura demasiado. «Quita el número», dice al fin. «Usaré el otro.» Y antes de colgar: «No comentes con nadie eso de que las van a botar». No lo negó.',
          pro: { ok: 'Le quitaste un titular falso y le diste uno verdadero, que además es mejor.', risk: 'Oíste algo en ese silencio. No lo conviertas en certeza, y tampoco lo olvides.', info: 'Manda la frase por escrito. Así queda registrado qué confirmaste y qué no.' }, kusi: ['preocupado', 'No lo negó. ¿Lo notaste?'] } },
      { id: 'b', label: 'Confirmárselo con un matiz: «es un resultado preliminar».',
        res: { q: 'riesgosa', fx: { etica: -4, calidad: -3, confianza: 2 }, flags: ['titular_enviado'], cartera: { directorio: 'Lleva el 95 %, «preliminar»' },
          out: '«Preliminar, perfecto.» En la versión final de la carta, la palabra ya no está. A la gente ocupada, los matices se le caen por el camino.',
          pro: { ok: 'Pusiste un matiz.', risk: 'No era preliminar: era falso, y lo sabías.' }, kusi: ['triste', 'La palabrita desapareció.'] } },
      { id: 'c', label: 'Pedirle que espere al viernes, sin explicar el motivo, para no meter en problemas a la gente de Cajamarca.',
        res: { q: 'aceptable', fx: { etica: 1, confianza: -2 }, flags: ['titular_frenado'], cartera: { directorio: 'Sin número. Elvira, intrigada' },
          out: '«¿Qué no me estás diciendo?» Lleva cuarenta años prestando plata: sabe cuándo alguien se guarda algo. Quita la línea. Y llama a Víctor.',
          pro: { ok: 'No dejaste que saliera un dato falso.', risk: 'Quien va a dar la cara ante el Directorio tiene derecho a saber por qué.' }, kusi: ['pensando', 'Se dio cuenta igual.'] } },
    ],
    rules: [[BP, 'A Gerencia no se le da solo un «no». Se le da el motivo y una frase verdadera que pueda usar.']],
    mirada: { ve: 'Elvira y los noventa hicieron lo mismo hoy: buscar una nota alta para no quedar fuera. Ella teme a once directores. Ellos le temen a ella. El miedo baja por la escalera y en cada piso alguien arregla un número. Alguien tiene que cortar la cadena, y casi nunca es cómodo.', visual: { tipo: 'embudo', titulo: 'Lo que había detrás del 19', niveles: [['Personas evaluadas', 90], ['Fallaron igual la 14', 81], ['Resolvieron todo sin ayuda', 7]] } },
  },
  {
    id: 'c7', t: '18:10', ch: 'whatsapp', who: null, titulo: 'Para los noventa', banner: 'assets/esc/reloj.webp', show: ['confianza', 'personas', 'etica'],
    body: () => `<p>El rumor ya tiene tres versiones. En una, los botan a todos el viernes. Escribes el mensaje que debió salir el martes.</p><p>Sandra se despide desde la puerta, con la mochila al hombro y los ojos hundidos. «Estoy bien», dice, aunque no le preguntaste. <mark class="clave">Vuelves a la pantalla</mark>.</p>`,
    type: 'compose', para: 'Para: los 90 asesores de Cajamarca', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué pasa con la prueba', ops: [
        { id: 'q1', t: 'La prueba de ayer queda anulada. Estaba mal hecha y no explicaba para qué era. Eso fue responsabilidad nuestra.', ok: true, por: 'Asume la parte de Chimú, que es la que te toca.' },
        { id: 'q2', t: 'Debido a irregularidades detectadas, la prueba queda sin efecto.', ok: false, por: 'Solo se acusa a un lado. Y todos saben cuál.' }] },
      { id: 'ellos', t: 'Lo que les toca a ellos', ops: [
        { id: 'e1', t: 'También sabemos que se compartieron respuestas. No habrá sanción esta vez. La próxima, prefiero un «no sé» suyo a una respuesta de otro.', ok: true, por: 'No finges que no pasó, y dices qué esperas.' },
        { id: 'e2', t: 'Felicitamos a todos por su participación.', ok: false, por: 'Saben que sabes. Eso los confunde.' }] },
      { id: 'puestos', t: 'La pregunta de siempre', ops: [
        { id: 'p1', t: 'Sobre los puestos, no tengo una respuesta y la sigo pidiendo. Lo que evaluemos el viernes será para decidir apoyo, y así está escrito.', ok: true, por: 'Honesto. Y te compromete: tendrás que sostenerlo.' },
        { id: 'p2', t: 'Les garantizo que nadie perderá su puesto por una prueba.', ok: false, por: 'No lo sabes. Y después de hablar con Elvira, menos.' }] },
    ],
    res: sel => { const b = ['q1', 'e1', 'p1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'buena' ? 2 : 0 }, cartera: { puestos: 'Pedida otra vez, por escrito' },
        out: q === 'buena' ? 'Durante una hora nadie contesta. Después, Wilder: «no sé qué es mitigar, pero ya entendí». Le siguen once caritas. Segundo escribe solo: «Anotado lo del viernes. Lo del papel escrito, también».' : 'Llegan ochenta «ok» seguidos. Ochenta «ok» son una puerta cerrada con educación.',
        pro: { ok: 'Repartiste la responsabilidad donde iba.', risk: 'Acabas de escribir para qué servirá la evaluación. Alguien podría querer usarla para otra cosa.', info: 'Guarda este mensaje. Puede que lo necesites antes de lo que crees.' }, kusi: ['pensando', '¿Y Sandra? «Estoy bien», dijo. No le preguntaste.'] }; },
    rules: [[BP, 'Asume lo tuyo primero. Después nombra lo de ellos.']],
    mirada: { ve: 'Hoy cuidaste a noventa personas que casi no conoces y no miraste bien a la que llevas tres semanas pidiéndole favores. Sandra dictó cuatro sesiones en dos días y mañana le toca otra. Te lo dijo en cada mensaje, con un brazo fuerte al final. Relee esos mensajes esta noche.' },
  },
];

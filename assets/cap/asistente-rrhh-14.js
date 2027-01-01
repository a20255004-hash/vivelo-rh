// Asistente de RR.HH. · Capítulo 14 · «El audio» · Semana 3, jueves.
// Hilo: circula un audio en el que alguien imita a don Santos leyendo. Todos se ríen. La voz es la de Karina.
// Criterios: trato digno, proporcionalidad e igualdad de medida. Una persona que fue maltratada también puede maltratar.
// Norma citada: Ley 29733, de Protección de Datos Personales (finalidad y confidencialidad), ya citada en el capítulo 4.

export const CAP = {
  n: 14, titulo: 'El audio', dia: 'Semana 3, jueves', foto: 'assets/foto2/reunion-circulos.webp',
  lugar: 'Supermercados Norte · Tienda 13, Castilla',
  inicio: '06:40', fin: '18:30', cierreHora: '18:10',
  apertura: 'Jueves. Dura once segundos. Una voz de mujer lee una etiqueta, letra por letra, con acento de sierra: «A… rroz… su… pe… rior». Atrás, risas. Lo han reenviado a la mitad de la tienda. Conoces esa voz.', boton: 'Volver a oírlo',
  kusi: 'Once segundos. No me reí.',
  lead: 'Escuchaste a un hombre que no quería ser defendido, le pusiste un límite a una chica que habías protegido y ayudaste a que el daño se reparara sin convertirlo en espectáculo.',
  fotoFin: 'assets/foto/mentora.webp',
  reflexion: '¿Te costó alguna vez ver que alguien a quien querías había lastimado a otro?',
  siguiente: { n: 15, titulo: 'El legajo 46', dia: 'Semana 3, viernes' },
};

export const CARTERA = [
  { id: 'audio', p: 'Audio sobre don Santos', j: 'Tú · Betty', d: 0, e: 'Reenviado a media tienda' },
  { id: 'karina', p: 'Seguimiento de Karina', j: 'Betty', d: 17, e: 'Se complicó hoy' },
  { id: 'elena', p: 'Elena', j: 'Tú', d: 1, e: 'Responde mañana' },
  { id: 'legajos', p: 'Índice de legajos', j: 'César', d: 1, e: 'Pide revisarlo contigo' },
  { id: 't14', p: 'Tienda 14 · Sullana', j: 'Gerencia', d: 27, e: 'Presentación mañana' },
];

export const FUTURO = {
  santos_escuchado: ['Le preguntaste a don Santos qué quería antes de actuar.', 'Pidió algo que no estaba en ningún manual.'],
  santos_expuesto: ['Defendiste a don Santos delante de todos, sin consultarle.', 'Ahora toda la tienda sabe por qué se reían.'],
  karina_limite: ['Le dijiste a Karina lo que había hecho, sin quitarle lo que ella vivió.', 'Lloró, y después preguntó cómo arreglarlo.'],
  karina_excusada: ['Le restaste importancia a lo que hizo Karina porque antes fue víctima.', 'El equipo cree que es intocable.'],
  karina_destruida: ['Le dijiste a Karina que era igual que Wilmer.', 'Dejó de contestarte.'],
  reparacion: ['Karina le pidió perdón a don Santos en privado.', 'Él le pidió otra cosa a cambio.'],
  etiquetas: ['Las etiquetas de la tienda 13 ahora llevan un dibujo.', 'Fue idea de don Santos.'],
  wilmer_defiende: ['Wilmer fue el primero en no reírse.', 'Nadie lo vio, salvo tú.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Supermercados Norte', sub: 'Betty, César y tú', c: '#2F6B3F' },
  betty: { n: 'Betty Seminario', sub: 'Jefa de RR.HH.', who: 'betty' },
  cesar: { n: 'César Chunga', sub: 'Analista de Planillas', who: 'cesar' },
  wilmer: { n: 'Wilmer Sosa', sub: 'Jefe de la tienda 13', who: 'wilmer' },
  karina: { n: 'Karina Zapata', sub: 'Cajera', who: 'karina' },
  valentina: { n: 'Valentina', sub: 'Reponedora', c: '#8A3B6B', who: 'valentina' },
  santos: { n: 'Don Santos Chero', sub: 'Reponedor · noche', c: '#5B4636', who: 'santos' },
};

export const WSP = [
  { chat: 'valentina', t: '06:45', de: 'Valentina', txt: 'Le reenvío esto. No me reí. Sé cómo se siente. No diga que fui yo, por favor.' },
  { chat: 'wilmer', t: '07:30', de: 'Wilmer', txt: 'Estoy escribiendo un comunicado para pegarlo en el comedor. Con nombre y apellido. Para que aprendan.' },
  { chat: 'betty', t: '09:20', de: 'Betty', txt: 'Lo escuché. Tuve que salir a caminar. Mi papá firmaba con la huella. Habla con él primero. Con don Santos, digo.' },
  { chat: 'cesar', t: '15:45', de: 'César', txt: 'Cuando puedas, ven a ver el índice de legajos. No es urgente. Bueno. Sí es. Mañana a primera hora.' },
  { chat: 'karina', t: '17:50', de: 'Karina', txt: 'Ya hablé con él, señorita. Me dio un pan. No sé por qué me dio un pan. No paro de llorar.', si: 'karina_limite' },
];

export const CORREOS = [
  { t: '08:10', de: 'Wilmer Sosa · Tienda 13', para: 'RR.HH.', asunto: 'Comunicado (para revisar)', html: '<p>Te paso lo que voy a pegar. Lo escribí sin mayúsculas, para no gritar.</p>' },
];

export const QUIZ = [
  { q: 'Un compañero fue objeto de burla. ¿Qué haces antes de actuar?', ops: ['Reunir a todos y defenderlo', 'Preguntarle, en privado, si lo sabe, cómo está y qué necesita', 'Castigar a quien se rio', 'Nada, son bromas'], ok: 1, por: 'Es su historia. Defenderlo sin preguntarle puede exponerlo otra vez.' },
  { q: 'La persona que hizo la burla fue víctima de maltrato hace dos semanas. ¿Qué cambia?', ops: ['Nada: se la trata como a cualquiera, con justicia y cuidado', 'Se la perdona', 'Se la castiga el doble', 'Se le quita el seguimiento'], ok: 0, por: 'Lo que vivió explica muchas cosas y no le da permiso. Tampoco le quita su derecho a que su propio caso siga.' },
  { q: '¿Qué tiene de malo pegar un comunicado con el nombre de quien hizo la burla?', ops: ['Gasta tinta', 'Cambia una humillación por otra y vuelve a exponer a la víctima', 'Nada, es un ejemplo', 'Que no tiene logo'], ok: 1, por: 'Todos preguntarían qué audio, y volverían a oírlo.' },
  { q: 'Don Santos lee poco y trabaja bien. ¿Qué puede hacer la tienda?', ops: ['Cambiarlo de puesto', 'Pedirle que estudie', 'Hacer que las etiquetas y los avisos se entiendan también con imágenes', 'Darle a otro sus etiquetas'], ok: 2, por: 'Se adapta el trabajo a las personas. Y suele ayudarles a todos.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'd1', t: '07:00', ch: 'whatsapp', who: 'valentina', titulo: 'La voz', banner: 'assets/esc/alarma.webp', lugar: 'Combi, rumbo a Castilla', show: ['etica', 'personas', 'tiempo'],
    body: () => `<p>Lo escuchas tres veces con el celular pegado a la oreja. Es Karina. La misma que hace diez días apretaba su credencial detrás del almacén y te pedía que parara. Don Santos sale de su turno en diez minutos.</p><p><mark class="clave">¿Qué haces primero?</mark></p>`,
    type: 'pick', n: 2, prompt: 'Elige tus dos primeros pasos.', boton: 'Hacerlo', resumen: 'Empezaste por',
    cols: ['Paso', 'Para qué'],
    rows: [
      { id: 'santos', cells: ['Llegar antes de que don Santos se vaya y hablar con él', 'Saber si lo oyó y cómo está'] },
      { id: 'betty', cells: ['Avisar a Betty con los hechos: qué, cuándo, quién', 'No manejarlo sola'] },
      { id: 'grupo', cells: ['Escribir en el grupo: «Borren ese audio, por respeto a don Santos»', 'Que pare'] },
      { id: 'karina', cells: ['Llamar a Karina de inmediato', 'Que explique'] },
      { id: 'guardar', cells: ['Guardar el audio y la hora, sin reenviarlo', 'Tener el hecho, sin sumarle alcance'] },
      { id: 'lista', cells: ['Hacer una lista de quiénes lo reenviaron', 'Saber a quién sancionar'] },
    ],
    score: { santos: 4, guardar: 3, betty: 3, karina: 0, lista: -2, grupo: -3 },
    res: (p, sc) => { const q = sc >= 6 ? 'buena' : sc >= 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -4, etica: q === 'riesgosa' ? -2 : 2 }, flags: p.includes('grupo') ? ['santos_expuesto'] : [], cartera: { audio: p.includes('grupo') ? 'Ahora todos saben de quién es' : 'Registrado. Nadie más lo recibió de ti' },
        out: p.includes('grupo') ? 'El mensaje sale con la mejor intención. Los que no sabían de quién se reían ahora lo saben: lo escribiste tú. Hay quien busca el audio para entender.' : q === 'riesgosa' ? 'Empiezas por buscar culpables. Mientras tanto, don Santos marca su salida y se sienta en la vereda a esperar la combi de las 7:15. Alguien, a su lado, se ríe mirando el celular.' : 'Le pagas al chofer de la combi con el doble, no esperas el vuelto y corres la última cuadra. Don Santos está en la vereda, solo, con su gorra en las rodillas.',
        pro: { ok: 'Primero la persona. Después el hecho. Después los responsables.', risk: 'No contestarle a Valentina también cuenta. Un «gracias, no diré que fuiste tú» basta.', info: 'No reenvíes el audio ni siquiera a Betty: descríbelo y muéstraselo en persona.' }, kusi: [p.includes('grupo') || q === 'riesgosa' ? 'triste' : 'preocupado', p.includes('grupo') ? 'Ahora ya saben de quién…' : 'Su gorra en las rodillas.'] }; },
    rules: [[BP, 'Defender a alguien en público, sin preguntarle, puede exponerlo por segunda vez.']],
    mirada: { ve: 'El impulso de escribir en el grupo viene de un lugar noble. También es el camino más rápido para sentirte bien tú. Antes de publicar una defensa, pregúntate quién queda en el centro de la foto. Si es la persona a la que quieres cuidar, y ella no lo sabe, espera.' },
  },
  {
    id: 'd2', t: '07:12', ch: 'presencial', who: 'santos', titulo: 'Lo que ya sabía don Santos', banner: 'assets/foto/mentora.webp', lugar: 'Vereda de la tienda 13', show: ['personas', 'confianza', 'etica'],
    body: (n, F) => `<p>Te sientas en la vereda. Don Santos te hace sitio. ${F.has('santos_oral') ? 'Hace dos semanas respondió nueve de diez en la evaluación, señalando cada extintor con el dedo.' : 'Hace dos semanas te dijo, bajito, que leía poquito.'} «Ya lo oí», dice. «Me lo mandó mi sobrino. Dice: “Tío, ¿este no eres tú?”.»</p><p>Mira la pista vacía. <mark class="clave">«Lo hace bien, la chica. Igualito me sale.»</mark> Dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'como', label: '¿Cómo está usted?', info: 'Lo piensa. «Cansado. Pero eso es de la noche.» Le da vueltas a la gorra. «Uno cree que a los 57 ya no le duele. Y le duele en el mismo sitio que a los ocho.»' },
      { id: 'quiere', label: '¿Qué le gustaría que pase?', info: '«Que no la boten. Tiene su mamá.» Espera un poco. «Y que alguien cambie esas etiquetas, pues. Los arroces son todos verdes. ¿Quién diseñó eso? Uno que lee.»' },
      { id: 'no', label: '¿Hay algo que no quiera que hagamos?', info: '«Que no me hagan reunión. Que no me paren delante de la gente a decir que soy muy trabajador.» Hace una mueca. «Eso es peor que el audio.»' },
      { id: 'estudiar', label: '¿Ha pensado en aprender a leer mejor?', info: '«Sí. Cuarenta años lo he pensado.» Se pone la gorra. No se ofendió. Pero ya está mirando si viene la combi.' },
    ],
    res: picks => ({ q: picks.includes('estudiar') ? 'aceptable' : 'buena', fx: { personas: picks.includes('estudiar') ? 1 : 5, confianza: 3 }, flags: ['santos_escuchado'], cartera: { audio: 'Don Santos dijo qué quiere y qué no' },
      out: 'Llega la combi. Antes de subir, don Santos se voltea. «A la Zapata no le diga que ya lo oí», pide. «Que crea que no. Así no le pesa tanto.» Le explicas que no le vas a mentir a ella tampoco. Lo piensa con un pie en el estribo. «Entonces dígale que lo hace bien.»',
      pro: { ok: 'Le preguntaste a él, antes que a la norma.', risk: 'Que él perdone no cierra el tema: el trato en la tienda no depende solo de su generosidad.', info: 'Anota sus dos pedidos tal como los dijo. Uno de ellos es una muy buena idea.' }, kusi: ['triste', '«En el mismo sitio que a los ocho.»'] }),
    rules: [[BP, 'Quien recibió el daño dice qué necesita. La empresa decide qué corresponde. No es lo mismo, y las dos cosas cuentan.']],
    mirada: { ve: 'Don Santos hizo una observación de diseño en medio de su dolor: los arroces son todos verdes. No pidió un trato especial. Señaló que la tienda está hecha para «uno que lee». Cuando alguien se queda fuera, pregúntate primero si el problema es la persona o la etiqueta.', visual: { tipo: 'cambio', titulo: 'Dos formas de mirarlo', pares: [['Don Santos no lee bien', 'Cinco arroces con la misma etiqueta'], ['Que aprenda', 'Que se entienda'], ['Un problema suyo', 'Un problema de la tienda']] } },
  },
  {
    id: 'd3', t: '09:45', ch: 'documento', who: 'wilmer', titulo: 'Sin mayúsculas, para no gritar', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de Wilmer', show: ['etica', 'personas', 'calidad'],
    body: () => `<p>Wilmer escribió el comunicado a las cinco de la mañana. Está furioso, y por primera vez su furia es a favor de alguien. «A mi mamá le hacían eso en el mercado», dice. «Le cambiaban los billetes.»</p><p>Te da la hoja y se cruza de brazos. <mark class="clave">Quiere pegarla ya</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que hay que sacar.',
    doc: { t: 'comunicado', sub: 'tienda 13 · escrito por wilmer, en minúsculas' },
    lines: [
      { id: 'respeto', t: 'en esta tienda nos respetamos todos, tengamos el estudio que tengamos.', duda: 'La idea es buena. «El estudio que tengamos» apunta directo a alguien. Con «nos respetamos todos» alcanza.' },
      { id: 'nombre', t: 'la cajera karina zapata hizo un audio burlándose de un compañero.', bad: 'bp', why: 'Es otra humillación pública. Y no le toca a un papel del comedor decidir qué hizo.' },
      { id: 'santos', t: 'el señor santos no sabe leer bien y no es su culpa.', bad: 'ley', why: 'Lo contaste tú, no él. Es información personal que dio en confianza. Lo que pidió fue justamente que no lo pararan delante de la gente.' },
      { id: 'audio', t: 'el que tenga el audio que lo borre y no lo pase.' },
      { id: 'sancion', t: 'la próxima vez el que lo haga se va.', bad: 'bp', why: 'No puedes anunciar un despido en un cartel. Y hace dos semanas, a ti te dieron la oportunidad de corregirte.' },
      { id: 'puerta', t: 'si algo les molesta, vengan. estoy aprendiendo a escuchar.' },
    ],
    res: ({ missLey }) => ({ flags: ['wilmer_defiende'], cartera: { audio: 'Aviso corto, sin nombres' },
      out: missLey ? 'Wilmer va camino al comedor con la cinta en la mano cuando te das cuenta de la línea de don Santos. Lo alcanzas en el pasillo 3. Casi.' : 'Lo que queda son tres líneas. Wilmer las mira con desconfianza. «Ya no se nota que estoy molesto.» Le dices que la última se nota mucho. La relee: «estoy aprendiendo a escuchar». Se pone colorado. «Esa la iba a borrar.» La dejan.',
      pro: { ok: 'Cuidaste a tres personas: a don Santos, a Karina y a Wilmer.', risk: 'Algunos dirán que el aviso es blando. La parte firme va en privado, con quien corresponde.', info: 'Guárdate esa última línea para la próxima conversación sobre su seguimiento.' },
      kusi: missLey ? ['preocupado', '¡Lo alcanzaste en el pasillo 3!'] : ['animo', '«estoy aprendiendo a escuchar.» Ay, Wilmer.'] }),
    rules: [[LEY, 'Lo que una persona te confía se usa para ayudarla, no para explicarla ante los demás (Ley 29733: finalidad y confidencialidad).']],
    mirada: { ve: 'El hombre que hace dos semanas le gritaba a Karina hoy quería echarla por humillar a otro. No es hipocresía: es alguien que acaba de descubrir una regla y la quiere aplicar con toda la fuerza que le sobra. Las personas que recién cambian suelen ser las más duras. Recuérdale con cariño cómo lo trataron a él.', visual: { tipo: 'linea', titulo: 'Wilmer, en tres semanas', hitos: [['Apertura', 'Grita'], ['Ayer', 'No habla'], ['Hoy', 'Escribe en minúsculas']] } },
  },
  {
    id: 'd4', t: '11:30', ch: 'presencial', who: 'karina', titulo: 'Detrás del almacén, otra vez', banner: 'assets/foto2/tension.webp', lugar: 'Patio de descarga', show: ['etica', 'personas', 'confianza'],
    body: (n, F) => `<p>Es el mismo lugar, junto a las jabas de gaseosa. Karina llega sonriendo: cree que es por su seguimiento. ${F.has('karina_escuchada') ? 'Aquí te dijo que confiaba en ti.' : 'Aquí te contó lo de Wilmer.'} Le dices que es por un audio.</p><p>La sonrisa se va de a pocos. «Era una broma. Todos se reían. <mark class="clave">Por fin se reían conmigo, y no de mí.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que lastimó a don Santos, que él ya lo oyó, y que eso se va a tratar en serio. Y que lo que ella vivió con Wilmer sigue siendo cierto y su caso sigue abierto. Preguntarle qué quiere hacer.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, confianza: -1 }, flags: ['karina_limite'], cartera: { karina: 'Habrá una medida. Su seguimiento sigue', audio: 'Karina lo reconoció' },
          out: 'Karina se sienta en una jaba. «¿Lo oyó?» Lo oyó. Se tapa la boca. «Me guardó un pan en la apertura. Uno de camote.» Llora distinto a la otra vez: hacia adentro. Después se limpia la cara con la manga del polo. «¿Me van a botar?» Le dices que no por esto, y que tampoco va a ser gratis. «Ya», dice. «Está bien.» Y luego: «¿Cómo se pide perdón por algo así?».',
          pro: { ok: 'Sostuviste dos verdades a la vez: fue lastimada y lastimó.', risk: 'Puede sentir que le fallaste. Dale unos días, sin perseguirla con mensajes.', info: 'La medida la define Betty, con el mismo criterio que usaría para cualquiera.' }, kusi: ['triste', 'Un pan de camote. Se acordó.'] } },
      { id: 'b', label: 'Decirle que no fue tan grave y que no lo repita: ya sufrió bastante con Wilmer y no quieres que pierda la confianza.',
        res: { q: 'riesgosa', fx: { etica: -5, personas: -2, confianza: 1 }, flags: ['karina_excusada'], cartera: { karina: 'Sin consecuencias', audio: 'Cerrado en falso' },
          out: 'Karina te abraza, aliviada. Desde la puerta del almacén, Valentina las mira. Anoche le dolió abrir ese audio, y esta mañana te lo mandó. Se da la vuelta sin hacer ruido.',
          pro: { ok: 'Quisiste cuidarla.', risk: 'Cuidar a alguien incluye decirle cuándo hizo daño. Y otras personas miraban para saber si vale la pena avisarte.' }, kusi: ['triste', 'Valentina lo vio.'] } },
      { id: 'c', label: 'Decirle que es igual que Wilmer, para que entienda lo que se siente.',
        res: { q: 'riesgosa', fx: { personas: -6, confianza: -5, etica: -2 }, flags: ['karina_destruida'], cartera: { karina: 'No quiere hablar', audio: 'Karina lo reconoció' },
          out: 'La frase funciona demasiado bien. Karina se queda blanca. «¿Igual?» Se va a su caja y cobra toda la tarde sin levantar la cabeza, exactamente como la primera semana. Querías que entendiera. La devolviste al principio.',
          pro: { ok: 'La comparación tiene una parte cierta.', risk: 'Usaste su herida como herramienta. Ella te la había mostrado en confianza.' }, kusi: ['triste', 'Como la primera semana.'] } },
    ],
    rules: [[BP, 'Nadie es solo víctima ni solo agresor. Cada hecho se trata por lo que es.']],
    mirada: { ve: 'Te duele porque la protegiste. Sin darte cuenta, la habías guardado en un cajón: «Karina, la que sufre». Hoy salió del cajón, y es una persona entera, capaz de hacer daño por ganas de pertenecer. Si solo quieres ayudar a quien se porta bien, te vas a quedar sin gente a la que ayudar.', visual: { tipo: 'balanza', a: { t: 'Lo que vivió', items: ['Gritos delante de todos', 'Miedo a perder el trabajo'] }, b: { t: 'Lo que hizo', items: ['Un audio de once segundos', 'Media tienda riéndose'] } } },
  },
  {
    id: 'd5', t: '14:00', ch: 'presencial', who: 'betty', titulo: '¿Cuánto es justo?', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Oficina provisional', show: ['etica', 'calidad', 'cumplimiento'],
    body: () => `<p>Betty vino a la tienda. Trae los ojos hinchados y una libreta. «A Wilmer le pusimos una amonestación escrita, un compromiso y seguimiento», dice. «Por gritar, varias veces, siendo jefe.»</p><p>«Karina hizo un audio. Una vez. No es jefa. Y catorce personas lo reenviaron. <mark class="clave">Ayúdame a que esto se parezca a la justicia.</mark>»</p>`,
    type: 'builder', prompt: 'Arma la propuesta.', boton: 'Proponérselo a Betty',
    bloques: [
      { id: 'kar', t: 'Con Karina', n: 2, ops: [
        { id: 'k1', t: 'Escuchar su versión y, si corresponde, una medida escrita, proporcional y privada.', ok: true, por: 'Mismo camino que Wilmer, con la medida de este caso.' },
        { id: 'k2', t: 'Mantener intacto el seguimiento de su propia queja.', ok: true, por: 'Un asunto no cancela el otro.' },
        { id: 'k3', t: 'Que pida disculpas delante de todo el turno.', ok: false, por: 'Don Santos pidió que no lo paren delante de la gente.' }] },
      { id: 'quince', t: 'Con quienes lo reenviaron', n: 1, ops: [
        { id: 'q1', t: 'Una conversación corta por turno, sin nombres: qué es una broma y qué no.', ok: true, por: 'Reírse también cuenta. Se trabaja con todos.' },
        { id: 'q2', t: 'Una amonestación para los catorce.', ok: false, por: 'Catorce papeles iguales no enseñan nada. Y la tienda entera hablaría solo de eso.' }] },
      { id: 'tienda', t: 'Con la tienda', n: 1, ops: [
        { id: 't1', t: 'Rehacer las etiquetas del almacén con dibujo y color, con don Santos en la prueba, si él quiere.', ok: true, por: 'Es lo que él pidió. Y ayuda a cualquiera que trabaje a las tres de la mañana.' },
        { id: 't2', t: 'Cambiar a don Santos a un puesto donde no tenga que leer.', ok: false, por: 'El audio lo hizo otra persona y el que se muda es él.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { etica: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -4, calidad: q === 'buena' ? 3 : 0 }, flags: q === 'riesgosa' ? [] : ['etiquetas'], cartera: { audio: q === 'riesgosa' ? 'Propuesta por rehacer' : 'Medida privada, charla por turno y etiquetas nuevas' },
        out: q === 'riesgosa' ? 'Betty lee y niega con la cabeza. «Esto lo arreglaría en un día y lo empeoraría en un mes.» Rehacen la hoja juntas.' : 'Betty lee en silencio y subraya lo de las etiquetas. «Mi papá conocía los sacos por la costura», dice. «En veinte años nunca se equivocó de fertilizante.» Arranca la hoja y la guarda en la cartera, no en la carpeta.',
        pro: { ok: 'Trataste el hecho, el grupo y la tienda, cada uno en su medida.', risk: 'Alguien comparará esta medida con la de Wilmer. Ten escritas las razones de la diferencia.', info: 'Revisa qué dice el reglamento interno sobre el trato entre compañeros antes de aplicar cualquier medida.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? 'De nuevo, con calma.' : 'Por la costura. Qué lindo.'] }; },
    rules: [[BP, 'Proporcional no quiere decir igual: se mide el hecho, la frecuencia, el cargo y el daño.']],
    mirada: { ve: 'Betty te pidió ayuda para que «se parezca» a la justicia. Me gusta esa palabra, porque es humilde. Nunca vas a tener la medida exacta. Puedes tener razones que se entiendan, el mismo camino para todos y una pregunta hecha a tiempo a quien recibió el daño.', visual: { tipo: 'matriz', x: 'Repara el daño', y: 'Evita que se repita', cuadrantes: ['Solo educa', 'Hazlo', 'Ruido', 'Solo consuela'], items: [['Etiquetas nuevas', .8, .8], ['Catorce cartas', .1, .25], ['Charla por turno', .45, .8], ['Disculpa pública', .15, .55]] } },
  },
  {
    id: 'd6', t: '16:30', ch: 'presencial', who: 'santos', titulo: 'El arroz con dibujo', banner: 'assets/foto/plano-equipo.webp', lugar: 'Almacén, entrada del turno', show: ['personas', 'confianza'],
    body: () => `<p>Don Santos llegó temprano «por si acaso». Sobre una mesa hay cinco bolsas de arroz, plumones y un rollo de etiquetas en blanco. Martín, de Logística, trajo los plumones y dice que él no dibuja.</p><p>Wilmer tampoco dibuja. Tú, regular. <mark class="clave">Todos miran las bolsas verdes</mark>.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Darle el plumón a don Santos y preguntarle cómo las distingue él.',
        res: { q: null, fx: { personas: 3, confianza: 3 }, flags: ['etiquetas'], out: '«Por el grano», dice. Mete la mano en cada bolsa con los ojos cerrados. «Este es para arroz con pollo. Este se pasa. Este es para el perro.» Dibuja una gallina, una olla y un perro. El perro parece un caballo. Martín se ríe, don Santos se ríe, y Wilmer, muy serio, pega la etiqueta del perro-caballo bien derecha. «Se entiende», dictamina.', kusi: ['celebra', '¡El perro-caballo! Se entiende perfecto.'] } },
      { id: 'b', label: 'Mostrarle los diseños que bajaste de internet, con iconos profesionales.',
        res: { q: null, fx: { personas: 0, calidad: 1 }, flags: ['etiquetas'], out: 'Son bonitos. Don Santos señala uno: «¿Esto qué es?». Un grano estilizado. «Parece una hormiga.» Tiene razón. Los cinco parecen hormigas. Wilmer tose para no reírse. Terminan con los plumones.', kusi: ['feliz', 'Cinco hormigas. Jajaja.'] } },
    ],
    mirada: { ve: 'Esa tarde, cinco bolsas de arroz dejaron de ser un examen. Las soluciones que incluyen a quien tiene el problema suelen ser más feas y funcionan mejor. También repararon algo que ninguna carta habría podido: don Santos terminó el día explicándoles a tres jefes algo que solo él sabía.' },
  },
  {
    id: 'd7', t: '17:30', ch: 'whatsapp', who: null, titulo: 'Gracias por avisar', banner: 'assets/esc/reloj.webp', show: ['confianza', 'etica'],
    body: (n, F) => `<p>Te falta una persona. Valentina te mandó el audio a las 6:45 y te pidió que no dijeras que fue ella. ${F.has('valentina_expuesta') ? 'El martes, delante de ella, se leyó en voz alta un nombre que no usa. Y aun así te escribió.' : 'Hace dos semanas oyó bromas sobre ella en ese mismo almacén.'}</p><p><mark class="clave">¿Qué le contestas?</mark></p>`,
    type: 'compose', enviaA: 'valentina', para: 'Para: Valentina', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'gra', t: 'Lo que hizo', ops: [
        { id: 'g1', t: 'Valentina, gracias por avisarme. Nadie sabe ni sabrá por mí que fuiste tú.', ok: true, por: 'Lo primero que necesita saber es eso.' },
        { id: 'g2', t: 'Valentina, fuiste muy valiente. ¡Ojalá todos fueran como tú!', ok: false, por: 'La pones en un pedestal. Ella pidió pasar desapercibida.' }] },
      { id: 'res', t: 'Qué pasó después', ops: [
        { id: 'r1', t: 'Se habló con las personas que correspondía y se está reparando. No puedo darte detalles.', ok: true, por: 'Sabe que sirvió, sin que le cuentes lo ajeno.' },
        { id: 'r2', t: 'Fue Karina. Ya hablé con ella y está muy arrepentida.', ok: false, por: 'Ella ya lo sabe. Lo que aprende es que tú cuentas.' }] },
      { id: 'ella', t: 'Ella', ops: [
        { id: 'e1', t: 'Si algún día el tema eres tú, también quiero enterarme. Por el medio que te sea más fácil.', ok: true, por: 'Le abres la puerta sin empujarla.' },
        { id: 'e2', t: 'Si ves algo más, avísame siempre, por favor.', ok: false, por: 'Le ofreciste un trabajo de informante.' }] },
    ],
    res: sel => { const b = ['g1', 'r1', 'e1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'buena' ? 2 : 0 }, cartera: { legajos: 'César insiste: mañana, primera hora' },
        out: q === 'riesgosa' ? 'Valentina responde «de nada». Mañana, si oye algo, quizá no lo cuente.' : 'Tarda en contestar. «Gracias», escribe. Y luego: «La gallina de don Santos está buenaza». En la salida, el vigilante nuevo te pide la credencial. Buscas en la cartera. Te das cuenta de que llevas tres semanas entrando con el <b>pase de visita</b> que te dieron el primer día.',
        pro: { ok: 'Protegiste a quien avisó y le diste un cierre.', risk: 'En una tienda de 45, todo se adivina. Está atenta a cómo la tratan esta semana.', info: 'Y pide tu credencial. Hiciste cuarenta y cinco; falta la tuya.' }, kusi: ['curioso', '¿Pase de visita? ¿Tú?'] }; },
    rules: [[BP, 'A quien avisa se le debe reserva, un cierre y ninguna tarea nueva.']],
    mirada: { ve: 'Cuarenta y cinco credenciales con su foto, su nombre y su cordón verde, y tú con un papel plastificado que dice «Visita». Te hizo gracia en la puerta. En la combi ya no te hace tanta. César quiere verte mañana a primera hora, por un índice. César no usa la palabra «urgente» por gusto.' },
  },
];

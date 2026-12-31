// Analista de Administración de Personal · Capítulo 11 · «Trescientos contratos» · Semana 3, lunes.
// Hilo: el fundo 4 se detiene. Gerencia propone que todos «renuncien». Antes de discutir, hay que saber cuántas personas son de verdad.
// Cifras de la historia: 274 personas en el fundo 4; 52 terminan el viernes por fecha; hay 90 puestos en otros frentes; quedan 132.
// Normas citadas:
// - D.S. 003-97-TR (TUO del D. Leg. 728): art. 16 (formas de extinción), arts. 46 y 48 (cese colectivo: al menos 10 % del personal y procedimiento ante la Autoridad de Trabajo), art. 76.
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=35
// - Ley 31110, art. 3, inciso h): indemnización por despido arbitrario en el régimen agrario (45 remuneraciones diarias por año).
//   https://leyes.congreso.gob.pe/Documentos/2016_2021/ADLP/Texto_Consolidado/31110-TXM.pdf

export const CAP = {
  n: 11, titulo: 'Trescientos contratos', dia: 'Semana 3, lunes', foto: 'assets/foto/reunion-jefa.webp',
  lugar: 'Agrícola Valle Verde · Oficina de Ica y fundo 4',
  inicio: '06:45', fin: '18:45', cierreHora: '18:30',
  apertura: 'Lunes, siete de la mañana, en la oficina de Ricardo. El fundo 4 se detiene el viernes y él ya tiene una solución. Cabe en media página, y ese es el problema.', boton: 'Entrar a la reunión',
  kusi: 'Trescientos es un número redondo. Las personas nunca vienen en números redondos.',
  lead: 'Leíste el plan de Gerencia, convertiste «unos trescientos» en una lista de personas, respondiste a Teresa sin mentir, comparaste caminos legales y conociste el primer día de Yusbely desde los ojos de Wendy.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: '¿Cuándo fue la última vez que alguien te dio una mala noticia con cuidado? ¿Qué hizo distinto?',
  siguiente: { n: 12, titulo: 'Hojas firmadas', dia: 'Semana 3, martes' },
};

export const CARTERA = [
  { id: 'fundo4', p: 'Cierre del fundo 4', j: 'Ricardo · Operaciones', d: 1, e: '«Unos 300»' },
  { id: 'lista', p: 'Lista de personas', j: 'Planillas', d: 0, e: 'Sin depurar' },
  { id: 'aviso', p: 'Aviso a las cuadrillas', j: 'Mónica · Teresa', d: 0, e: 'Pendiente' },
  { id: 'carpeta', p: 'Requerimiento de SUNAFIL', j: 'Mónica · Legal', d: 4, e: 'Llega esta semana' },
  { id: 'yusbely', p: 'Apoyo de Yusbely', j: 'Planillas', d: 0, e: 'Primer día' },
];

export const FUTURO = {
  plan_frenado: ['Frenaste el plan de las renuncias antes de que saliera de la oficina.', 'Alguien ya había impreso las hojas.'],
  plan_vivo: ['El plan de las renuncias quedó sin corregir del todo.', 'Mañana verás cómo se usa.'],
  lista_real: ['Convertiste «unos 300» en 274 personas, con nombre y fecha.', 'Con esa lista se decidirá quién sigue el jueves.'],
  lista_floja: ['Tu lista llegó con datos que no servían para decidir.', 'El jueves tendrás que rehacerla.'],
  teresa_verdad: ['Le dijiste a Teresa lo que sabías y lo que no.', 'Teresa pidió esperar hasta el miércoles, y la escucharon.'],
  teresa_mentira: ['Le dijiste a Teresa que no pasaba nada.', 'Teresa ya sabía que no era cierto.'],
  propuesta_sana: ['Gerencia recibió una propuesta con reubicación, fechas y costos.', 'Ricardo la aprobó por partes.'],
  wendy_celos: ['Wendy siente que Yusbely viene a ocupar su lugar.', 'Se notará cuando trabajen juntas.'],
  wendy_equipo: ['Le diste a Wendy un lugar claro junto a Yusbely.', 'Van a necesitarse.'],
};

export const CHATS = {
  grupo: { n: 'Planillas Valle Verde', sub: 'Mónica, Joel, Wendy, Yusbely y tú', c: '#2F6B3F' },
  monica: { n: 'Mónica Uribe', sub: 'Jefa de Planillas', who: 'monica' },
  ricardo: { n: 'Ricardo Benavides', sub: 'Gerente de Operaciones', c: '#334155', who: 'ricardo' },
  teresa: { n: 'Teresa Huamaní', sub: 'Caporala · cuadrilla 7', c: '#B5651D', who: 'teresa' },
  wendy: { n: 'Wendy Paredes', sub: 'Practicante de Planillas', c: '#5B6FB5', who: 'wendy' },
  raul: { n: 'Ing. Raúl Cárdenas', sub: 'Jefe de fundo', who: 'raul' },
  yolanda: { n: 'Yolanda Quispe', sub: 'Cosechadora', who: 'yolanda' },
};

export const WSP = [
  { chat: 'monica', t: '06:40', de: 'Mónica', txt: 'Ya estoy en el estacionamiento. No digas ningún número hasta que lo tengamos. Ricardo los convierte en meta.' },
  { chat: 'teresa', t: '07:20', de: 'Teresa', txt: 'Señorita, en mi cuadrilla ya nadie durmió. Dicen que son 300, otros que 500. ¿Usted sabe?', si: 'noticia_filtrada' },
  { chat: 'teresa', t: '07:20', de: 'Teresa', txt: 'Señorita, no llegaron las jabas nuevas al fundo 4. Nunca pasa eso en noviembre. ¿Hay algo que deba saber?', no: 'noticia_filtrada' },
  { chat: 'yolanda', t: '09:15', de: 'Yolanda', txt: 'Yusbely se vino con la blusa planchada desde anoche. Trátemela bien 🙏' },
  { chat: 'raul', t: '10:30', de: 'Raúl', txt: 'Necesito 60 más en el fundo 2, como le vengo diciendo hace dos semanas. ¿Me manda o no me manda?' },
  { chat: 'wendy', t: '16:20', de: 'Wendy', txt: '¿Yusbely se va a quedar con mi compu? Es solo para saber.' },
];

export const CORREOS = [
  { t: '07:05', de: 'Ricardo Benavides · Gerente de Operaciones', para: 'Mónica Uribe; Planillas', asunto: 'Plan de salida · Fundo 4', html: '<p>Adjunto el plan. Es simple y rápido. Con esto cerramos el viernes y no arrastramos costo a la próxima semana.</p><p>Necesito su visto bueno antes del almuerzo.<br>R. Benavides</p>' },
  { t: '12:10', de: 'Legal · Lima', para: 'Mónica Uribe; Planillas', asunto: 'RE: Consulta urgente', html: '<p>Tres ideas mientras preparamos el informe:</p><p>1. Una renuncia que no nace del trabajador <b>no es una renuncia</b>.<br>2. El cese colectivo por motivos económicos existe, pero exige un mínimo de 10 % del personal y un procedimiento ante la Autoridad de Trabajo. No se hace en cinco días.<br>3. Si se corta un contrato antes de su fecha y sin causa, hay indemnización. Cuál se aplica en el régimen agrario lo confirmamos nosotros: por favor, <b>no adelanten montos</b>.</p>' },
];

export const QUIZ = [
  { q: 'Gerencia pide que 300 personas firmen una «renuncia voluntaria» porque se detuvo un fundo. ¿Qué es eso?', ops: ['Una renuncia válida, si reciben un bono', 'Un despido con otro nombre', 'Un cese colectivo', 'Una suspensión'], ok: 1, por: 'La renuncia nace de quien trabaja. Si la decide la empresa y la gente solo firma, no hay voluntad.' },
  { q: '¿Qué exige el cese colectivo por motivos económicos?', ops: ['Solo avisar por WhatsApp', 'Al menos 10 % del personal y un procedimiento ante la Autoridad de Trabajo', 'La firma del jefe de fundo', 'Que termine la campaña'], ok: 1, por: 'D.S. 003-97-TR, art. 48: información, negociación y expediente ante la Autoridad Administrativa de Trabajo.' },
  { q: 'Te dicen «son unos 300». ¿Cuál es tu primer paso?', ops: ['Calcular 300 indemnizaciones', 'Hacer la lista: nombre, fecha de fin de contrato y a dónde podría pasar cada quien', 'Avisar en el bus', 'Esperar a que baje el número'], ok: 1, por: 'De los «300», 52 terminaban por fecha y había 90 puestos en otros frentes. El problema real era otro.' },
  { q: 'Alguien te pregunta por una mala noticia que todavía no puedes confirmar. ¿Qué dices?', ops: ['Que no pasa nada', 'Todo, incluidos los rumores', 'Lo que sabes, lo que no sabes y cuándo habrá respuesta', 'Que pregunte a otra área'], ok: 2, por: 'No mentir y no especular se pueden hacer a la vez. La clave es dar una fecha, y cumplirla.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'a1', t: '07:00', ch: 'documento', who: null, titulo: 'Media página', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de Ricardo · Ica', show: ['cumplimiento', 'etica', 'personas'],
    body: () => `<p>La oficina de Ricardo tiene alfombra, aire acondicionado y una foto enorme de un contenedor. Él no se sienta. Se le nota la noche sin dormir: Rotterdam era la mitad de su año.</p><p>«No soy un desalmado. Les doy ciento cincuenta soles a cada uno, que nadie me obliga. Firman, cobran y todos tranquilos.» Desliza la hoja hacia ustedes. <mark class="clave">Marca lo que no puede salir de esta oficina</mark>.</p>`,
    type: 'flag', prompt: 'Marca las líneas que hay que cambiar.',
    doc: { t: 'Plan de salida · Fundo 4', sub: 'Operaciones · Uso interno' },
    lines: [
      { id: 'para', t: 'El fundo 4 detiene la cosecha el viernes, al cierre del turno.' },
      { id: 'renuncia', t: 'Todo el personal firma una carta de renuncia voluntaria y recibe S/ 150.', bad: 'ley', why: 'La renuncia la decide quien trabaja. Si la empresa la escribe y la reparte, es un despido con otro nombre.' },
      { id: 'fecha', t: 'Las cartas llevan fecha de hoy, para adelantar el trámite, aunque trabajen hasta el viernes.', bad: 'ley', why: 'Serían cinco días trabajados después de haber «renunciado». Es la fecha limpia, otra vez.' },
      { id: 'veto', t: 'Quien no firme no será convocado en la próxima campaña.', bad: 'ley', why: 'Eso es una amenaza. Además, el derecho preferente de recontratación no depende de firmar.' },
      { id: 'pago', t: 'Los beneficios de quien termine se pagan dentro de las 48 horas de su salida.' },
      { id: 'bus', t: 'Las caporalas lo comunican hoy en el bus de regreso.', bad: 'bp', why: 'Una noticia así la da la empresa, con respuestas. No se le carga a Teresa y a las demás.' },
      { id: 'raul', t: 'Raúl elige a quién conviene pasar a otros fundos.', duda: 'Reubicar es buena idea. Pero elige con criterios escritos, y no de memoria.' },
    ],
    res: ({ missLey }) => ({
      out: missLey ? 'Ricardo guarda la hoja en su maletín. «Entonces está casi listo.» Mónica te mira en el ascensor: «Casi».' : 'Ricardo tacha una línea, después otra. Se queda con el lapicero en el aire. «Me está dejando sin plan.» Mónica responde por ti: «Le está dejando sin juicios». Él no se ríe. Les da hasta las cinco de la tarde.',
      flags: [missLey ? 'plan_vivo' : 'plan_frenado'], cartera: { fundo4: missLey ? 'Plan con observaciones sin resolver' : 'Plan devuelto. Hay hasta las 17:00' }, rel: { ricardo: missLey ? 0 : -1, monica: missLey ? 0 : 1 },
      pro: { ok: 'Leíste la intención y también el efecto de cada línea.', risk: 'Decirle a un gerente que su plan no sirve te deja con una deuda: ahora te toca traer otro.', info: 'Ricardo ofrecía dinero de buena fe. La buena fe no convierte un despido en renuncia.' },
      kusi: missLey ? ['preocupado', 'Hay una línea ahí que me da frío.'] : ['pensando', 'Bien. Ahora falta lo difícil: el otro plan.'],
    }),
    rules: [[LEY, 'La renuncia es una decisión de quien trabaja. La que se impone no vale como renuncia (D.S. 003-97-TR, arts. 16 y 18).'], [BP, 'Las malas noticias las da quien puede responder preguntas.']],
    mirada: { ve: 'Ricardo no se siente el malo de esta historia: puso S/ 150 por persona que nadie le pidió. Muchas malas prácticas nacen así, de alguien cansado que busca algo rápido y le agrega un gesto amable. Discutir su intención no lleva a nada. Lo útil es mostrarle qué dice el papel cuando lo lea alguien que no lo conoce.', visual: { tipo: 'cambio', titulo: 'Lo que dice y lo que se leerá', pares: [['«Renuncia voluntaria»', 'Trescientas cartas iguales, con la misma fecha'], ['«Bono de agradecimiento»', 'El precio de firmar'], ['«No será convocado»', 'Represalia por escrito']] } },
  },
  {
    id: 'a2', t: '08:30', ch: 'sistema', who: null, titulo: 'Unos trescientos', banner: 'assets/esc/lupa.webp', lugar: 'Oficina de Planillas · Fundo 1', show: ['calidad', 'cumplimiento'],
    body: (n, F) => `<p>De vuelta en el contenedor. ${F.has('noticia_guardada') ? 'La lista que bajaste el viernes te ahorra una hora.' : 'El viernes no bajaste la lista, así que empiezas de cero.'} El filtro «fundo 4» arroja 274 personas. No son trescientas.</p><p>Mónica divide la pantalla. «Un número asusta. Una lista se trabaja. <mark class="clave">¿Qué tres columnas necesitas para saber qué puede pasar con cada persona?</mark>»</p>`,
    type: 'pick', n: 3, prompt: 'Elige tres columnas.', boton: 'Armar la lista', resumen: 'Tu lista lleva',
    cols: ['Columna', 'Para qué serviría'],
    rows: [
      { id: 'fin', cells: ['Fecha en que termina su contrato', 'Saber quién acaba esta semana y a quién se le debe cumplir'] },
      { id: 'labor', cells: ['Labores que ya hizo: cosecha, raleo, embalaje', 'Ver a qué fundo o nave podría pasar'] },
      { id: 'camp', cells: ['Campañas anteriores', 'Reconocer su derecho a que la vuelvan a llamar'] },
      { id: 'reclamo', cells: ['Si presentó algún reclamo', 'Evitar problemas'] },
      { id: 'raul', cells: ['Opinión de Raúl', 'Quedarse con los mejores'] },
      { id: 'dist', cells: ['Distrito donde vive', 'Ordenar los buses'] },
    ],
    score: { fin: 3, labor: 3, camp: 3, dist: 1, raul: -1, reclamo: -5 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 5 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, cumplimiento: q === 'riesgosa' ? -3 : 2 }, flags: [q === 'riesgosa' ? 'lista_floja' : 'lista_real'], cartera: { lista: q === 'riesgosa' ? 'Con columnas que sobran' : '274: 52 terminan, 222 siguen' },
        out: q !== 'riesgosa' ? 'La lista empieza a hablar. A 52 personas el contrato les termina justo el viernes. Las otras 222 tienen fecha hasta enero. Y Raúl lleva dos semanas pidiendo gente para el fundo 2. Mónica se quita los lentes: «El problema no era de trescientos».' : 'Mónica lee el encabezado y se detiene. «Si esta columna sale de aquí, en una semana es otra pestaña de “NO LLAMAR”.» La borra ella misma. Has perdido una hora.',
        pro: { ok: 'Una lista con las columnas correctas convierte un susto en casos que se pueden resolver.', risk: 'Una columna de más también decide. La gente la usa aunque nadie lo haya pedido.', info: 'Guarda la fecha y la hora en que sacaste los datos: mañana habrán cambiado.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'curioso', q === 'riesgosa' ? 'Esa columna ya la conocemos. No terminó bien.' : '¡274! Ya tienen nombre.'] }; },
    rules: [[BP, 'Antes de discutir una salida, separa: quién termina por fecha, quién puede pasar a otro sitio y quién queda.']],
    mirada: { ve: 'En planillas tienes un poder que casi nadie nota: decides qué columnas existen. Gerencia trabajará con las preguntas que tu Excel permita hacer. Si pones «labores que ya hizo», alguien pensará en reubicar. Si pones «reclamó», alguien pensará en castigar.', visual: { tipo: 'embudo', titulo: 'De un susto a una lista', niveles: [['Lo que dijo Gerencia', 300], ['Personas en el fundo 4', 274], ['Con contrato después del viernes', 222], ['Sin puesto en otro frente', 132]] } },
  },
  {
    id: 'a3', t: '10:10', ch: 'presencial', who: 'teresa', titulo: '«No me trate de tonta»', banner: 'assets/foto2/caminan.webp', lugar: 'Fundo 4 · Entre los parrones', show: ['confianza', 'personas', 'etica'],
    body: (n, F) => `<p>Teresa te espera al final de la hilera con las tijeras en la mano. ${F.has('noticia_filtrada') ? 'Desde el viernes la gente repite números distintos.' : 'Nadie ha dicho nada, pero ella lleva once campañas: sabe leer un fundo.'} Detrás, diecisiete mujeres hacen como que cosechan.</p><p>«Mi sobrina quiere sacar una cocina a crédito mañana. <mark class="clave">Dígame si la dejo.</mark>» Y más bajo: «No me trate de tonta, señorita».</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que el fundo 4 va a cambiar, que todavía no hay decisión por persona, que el miércoles la habrá, y que mejor espere con la cocina.',
        res: { q: 'buena', fx: { etica: 4, confianza: 3, personas: 2 }, rel: { teresa: 1, monica: 0 }, flags: ['teresa_verdad'], cartera: { aviso: 'Teresa sabe que habrá respuesta el miércoles' },
          out: 'Teresa asiente despacio. «El miércoles», repite, como quien firma. A los diez minutos, Mónica te llama: ya lo sabe medio fundo y Ricardo está furioso. «Yo le habría dicho lo mismo», te dice, «pero me avisabas antes». Tiene razón.',
          pro: { ok: 'Le diste algo útil sin inventar un final.', risk: 'Dar una fecha te obliga. Si el miércoles no hay respuesta, habrás gastado tu palabra.', info: 'Avisa a tu jefa apenas termines de hablar, y no después de que se entere por otro lado.' }, kusi: ['pensando', 'No mentiste. Pero el miércoles ahora pesa.'] } },
      { id: 'b', label: 'Decirle que esté tranquila, que son rumores: una noticia a medias solo asusta y todavía nada es seguro.',
        res: { q: 'riesgosa', fx: { etica: -4, confianza: -4 }, rel: { teresa: -1 }, flags: ['teresa_mentira'], cartera: { aviso: 'Teresa no te cree' },
          out: 'Teresa mira las jabas vacías apiladas. «Ya», dice. Se da la vuelta y habla con su cuadrilla en quechua. No entiendes las palabras. El tono, sí.',
          pro: { ok: 'Querías evitarles una mala noche.', risk: 'Su sobrina podría firmar un crédito confiando en ti.' }, kusi: ['triste', 'Te pidió una sola cosa.'] } },
      { id: 'c', label: 'Decirle que no estás autorizada a hablar del tema.',
        res: { q: 'aceptable', fx: { etica: 1, confianza: -2 }, flags: [], cartera: { aviso: 'Sin respuesta a las cuadrillas' },
          out: '«O sea que sí hay tema», dice Teresa. En media hora, tu frase recorre el fundo con otro final: «La señorita dijo que no puede hablar».',
          pro: { ok: 'No mentiste.', risk: 'Un silencio oficial confirma el rumor y no ayuda a nadie a decidir.' }, kusi: ['pensando', 'Eso también fue una respuesta.'] } },
    ],
    rules: [[BP, 'Tres partes: qué sé, qué no sé y cuándo lo sabré.']],
    mirada: { ve: 'Aquí chocan dos cosas buenas: la reserva que te pidió tu jefa y el derecho de una persona a no endeudarse a ciegas. No hay salida gratis. La mejor respuesta protege la decisión de Teresa sin inventar información, y asume el regaño que viene después.', visual: { tipo: 'mensaje', titulo: 'Una noticia incompleta, bien dicha', txt: 'El fundo 4 va a cambiar. Todavía no hay una decisión para cada persona. El miércoles tendrás respuesta. Mejor espera con la cocina.' } },
  },
  {
    id: 'a4', t: '11:40', ch: 'llamada', who: null, titulo: 'Tres caminos', banner: 'assets/esc/decide.webp', lugar: 'Oficina de Planillas', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: () => `<p>Wendy trae raspadilla para todos. Faltan cinco horas para volver donde Ricardo y tienes una hoja con tres flechas y ningún nombre. <mark class="clave">Llamas a quienes pueden ponerle realidad</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Ing. Raúl Cárdenas', 'Grita por encima de un tractor', '¿Sesenta para el fundo 2? ¡Hace dos semanas que los pido! Mándeme gente que ya sepa raleo. Y me los manda completos, no con una pierna aquí y otra allá.'],
      ['Ing. Lucía Ñaupari', 'Desde la nave de packing', 'Me sirven treinta para el turno de día. De noche no: ya aprendí. Pero que alguien les enseñe a embalar, porque el primer día rompen la mitad.'],
      ['Legal · Lima', 'Voz tranquila', 'El cese colectivo existe y ustedes pasan del 10 %, pero toma semanas y hay que negociar de verdad. Para el viernes no llega. Cumplir los contratos o acordar salidas, una por una y con libertad: eso sí pueden empezarlo hoy.'],
    ],
    prompt: 'Tienes 90 puestos y 222 personas con contrato vigente. ¿Qué recomiendas?',
    choices: [
      { id: 'a', label: 'Reubicar a 90, ofrecer a las otras 132 un acuerdo de salida que puedan rechazar, y cumplirle el contrato a quien no acepte.',
        res: { q: 'buena', fx: { cumplimiento: 5, calidad: 2, tiempo: -2 }, flags: [], cartera: { fundo4: '90 pasan · 132 con oferta o contrato cumplido' },
          out: 'Suma lo que suma: es más caro que el plan de Ricardo y lo sabes. Mónica revisa tus números dos veces. «No le va a gustar», dice. «Pero es lo que cuesta de verdad. Lo otro solo costaba menos en el papel.»',
          pro: { ok: 'Un acuerdo solo es acuerdo si se puede decir que no sin perder nada.', risk: 'Tendrás gente cobrando sin fundo donde cosechar. Hay que darles labores reales.', info: 'Separa siempre costo seguro y costo probable. Gerencia decide mejor con los dos.' }, kusi: ['pensando', 'Caro y claro. Vamos.'] } },
      { id: 'b', label: 'Proponer el cese colectivo: pasan del 10 % y así todos salen con el mismo procedimiento.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, tiempo: -3 }, flags: [], cartera: { fundo4: 'Cese colectivo en evaluación' },
          out: 'Legal responde: «Es un camino, pero no para el viernes. Y nos van a preguntar por qué no reubicamos si Raúl pide gente». Tachas la flecha y vuelves a los 90 puestos.',
          pro: { ok: 'Conoces la figura correcta.', risk: 'Es para cuando no queda otra salida, y aquí quedaban noventa.' }, kusi: ['pensando', 'Existe, pero no es la primera puerta.'] } },
      { id: 'c', label: 'Terminar los 222 contratos el viernes y pagar la indemnización: es legal, rápido y nadie queda en el aire.',
        res: { q: 'riesgosa', fx: { cumplimiento: -2, personas: -5, tiempo: 2 }, rel: { monica: -1 }, flags: [], cartera: { fundo4: '222 salidas propuestas' },
          out: 'Mónica lee en silencio. «Raúl está gritando que le falta gente», dice. «¿Y vamos a pagar para botar a la que tenemos?» Dobla tu hoja por la mitad y te da otra en blanco.',
          pro: { ok: 'No escondiste el costo.', risk: 'Indemnizar repara un daño, no te autoriza a causarlo. Y aquí se podía evitar.' }, kusi: ['triste', 'Noventa podían quedarse…'] } },
    ],
    rules: [[LEY, 'Cese colectivo por motivos económicos: al menos 10 % del personal y procedimiento ante la Autoridad de Trabajo (D.S. 003-97-TR, arts. 46 y 48).'], [LEY, 'Cortar un contrato temporal antes de su fecha y sin causa obliga a indemnizar. El cálculo del régimen agrario lo confirma Legal (Ley 31110, art. 3).'], [BP, 'Primero reubicar, después acordar. Cortar es lo último.']],
    mirada: { ve: 'La empresa buscaba gente por un lado y la botaba por el otro. Nadie lo había notado porque Raúl y Ricardo no se hablan. Planillas ve a los dos en la misma pantalla. Ese cruce fue lo más valioso que hiciste hoy, y no necesitó ninguna ley.', visual: { tipo: 'flujo', pasos: ['¿Termina por fecha?', '¿Puede pasar a otro frente?', '¿Quiere un acuerdo?', 'Si no: se cumple su contrato'] } },
  },
  {
    id: 'a5', t: '14:20', ch: 'presencial', who: 'wendy', titulo: 'La blusa planchada', banner: 'assets/foto/oficina-abierta.webp', lugar: 'Oficina de Planillas', show: ['personas', 'confianza'],
    body: () => `<p>Es el primer día de Yusbely en Planillas. Vino con blusa blanca y un cuaderno nuevo. En dos horas encontró once DNI mal digitados. Los había digitado Wendy.</p><p>Wendy sale «a tomar aire». La encuentras junto al tanque de agua. «Es mejor que yo», dice. «Yo me quedé hasta las diez casi todas las noches. <mark class="clave">¿Para qué, si llega alguien con doce años de experiencia y listo?</mark>»</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Darle la razón en lo que duele y proponerle algo: que Wendy le enseñe el sistema y las normas de aquí, y Yusbely le enseñe a revisar.',
        res: { q: null, fx: { personas: 3, confianza: 2 }, flags: ['wendy_equipo'], cartera: { yusbely: 'En dupla con Wendy' }, out: 'Wendy se ríe por la nariz. «¿Yo, enseñarle a ella?» Vuelve. A las cuatro escuchas a Yusbely preguntar qué es la BETA, y a Wendy explicárselo mejor de lo que te la explicaron a ti.', kusi: ['feliz', 'Las dos saben cosas que la otra necesita.'] } },
      { id: 'b', label: 'Decirle que no se compare y que su puesto está seguro.',
        res: { q: null, fx: { personas: -1, confianza: -1 }, flags: ['wendy_celos'], cartera: { yusbely: 'Tensión con Wendy' }, out: '«¿Seguro?», pregunta Wendy. Te das cuenta de que no lo sabes. Las prácticas de Wendy terminan con la campaña, igual que el contrato de Yusbely.', kusi: ['pensando', 'Prometiste algo que no está en tus manos.'] } },
    ],
    mirada: { ve: 'Yusbely merece la oportunidad y Wendy tiene razones para tener miedo. Las dos cosas son ciertas. Cuando llega alguien más preparado, la gente no pregunta «¿es buena?», sino «¿qué va a pasar conmigo?». Si nadie contesta eso, se lo contesta sola, y casi siempre peor.' },
  },
  {
    id: 'a6', t: '16:50', ch: 'documento', who: null, titulo: 'El otro plan', banner: 'assets/foto2/presentacion.webp', lugar: 'Oficina de Ricardo · Ica', show: ['cumplimiento', 'calidad', 'confianza'],
    body: () => `<p>Faltan diez minutos. Ricardo solo leerá una página y va a buscar tres cosas: cuánto cuesta, cuándo acaba y qué puede salir mal. <mark class="clave">Arma la página con lo que le sirve para decidir</mark>.</p>`,
    type: 'builder', prompt: 'Elige lo que va en cada parte.', boton: 'Entregar la propuesta',
    bloques: [
      { id: 'cambia', t: 'Qué proponemos', n: 2, ops: [
        { id: 'c1', t: '52 contratos terminan el viernes, en su fecha. 90 personas pasan al fundo 2 y a packing desde el lunes.', ok: true, por: 'La mitad del problema se resuelve sin cortar un solo contrato.' },
        { id: 'c2', t: '132 reciben una oferta de salida que pueden rechazar. A quien no acepte se le cumple el contrato, con otras labores.', ok: true, por: 'Dice también qué pasa si dicen que no.' },
        { id: 'c3', t: 'Buscaremos la mejor solución para todos.', ok: false, por: 'Suena bien y no permite aprobar nada.' }] },
      { id: 'cuesta', t: 'Cuánto cuesta', n: 2, ops: [
        { id: 'd1', t: 'Un rango: si aceptan todos y si no acepta nadie.', ok: true, por: 'Así decide sabiendo el peor caso.' },
        { id: 'd2', t: 'Lo que cuesta el plan de las renuncias si 274 personas lo reclaman.', ok: true, por: 'El atajo también tiene precio. Hay que ponerlo al lado.' },
        { id: 'd3', t: 'El monto exacto de cada indemnización.', ok: false, por: 'Legal pidió no adelantar montos: falta confirmar qué regla se aplica.' }] },
      { id: 'necesito', t: 'Qué necesitamos de él', n: 1, ops: [
        { id: 'n1', t: 'Que apruebe hoy los 90 traslados y que esté presente cuando se anuncie, el miércoles.', ok: true, por: 'Una firma y una hora de su tiempo. Puede decir que sí ahora.' },
        { id: 'n2', t: 'Que confíe en Planillas.', ok: false, por: 'La confianza no se pide en una propuesta.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, confianza: q === 'buena' ? 3 : 0, cumplimiento: q === 'riesgosa' ? 0 : 2 }, flags: q === 'riesgosa' ? [] : ['propuesta_sana'], rel: { ricardo: q === 'buena' ? 1 : 0 }, cartera: { fundo4: q === 'riesgosa' ? 'Gerencia pide otra versión' : '90 traslados aprobados' },
        out: q !== 'riesgosa' ? 'Ricardo lee el costo primero. Resopla. Lee la segunda cifra, la de los reclamos, y se sienta por primera vez en el día. Firma los traslados. De los otros 132 dice: «Déjeme pensarlo». No promete nada. Lo anotas igual.' : 'Ricardo da vuelta a la hoja buscando el resto. «¿Y esto qué me cuesta?» No lo dice en ninguna parte. «Mañana, entonces.» Mañana es martes.',
        pro: { ok: 'Le hablaste en su idioma: costo, fecha y riesgo.', risk: '«Déjeme pensarlo» no es un sí. Alguien puede moverse mientras él piensa.', info: 'Manda un correo corto con lo que aprobó y lo que quedó pendiente.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'animo', q === 'riesgosa' ? 'Buscó el costo y no lo encontró.' : 'Noventa personas ya tienen lunes.'] }; },
    rules: [[BP, 'A Gerencia: qué, cuánto en el mejor y en el peor caso, y qué decisión necesitas hoy.']],
    mirada: { ve: 'La ley te dio la razón en la mañana, y no alcanzó. Lo que movió a Ricardo fue ver el costo del atajo al lado del costo de hacerlo bien. No es cinismo: él responde por ese número. Aprender a traducir es parte del oficio, igual que calcular.', visual: { tipo: 'balanza', a: { t: 'El plan de las renuncias', items: ['Barato el viernes', 'Caro cuando reclamen', 'Nadie vuelve'] }, b: { t: 'El otro plan', items: ['Más caro el viernes', 'Se puede explicar', '90 siguen trabajando'] } } },
  },
  {
    id: 'a7', t: '18:00', ch: 'correo', who: null, titulo: 'Lo que queda por escrito', banner: 'assets/esc/escritorio.webp', show: ['calidad', 'confianza'],
    body: () => `<p>Mónica maneja de regreso y tú escribes en el asiento de al lado. Afuera, los buses llevan a la gente a Pisco. Algunos se quedan dormidos contra la ventana.</p><p>«Cierra el día por escrito», te dice. <mark class="clave">«Lo que hoy es un sí, mañana es un “yo no dije eso”.»</mark></p>`,
    type: 'compose', para: 'Para: Ricardo Benavides · Copia: Mónica Uribe, Legal', boton: 'Enviar el correo', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'si', t: 'Lo aprobado', ops: [
        { id: 's1', t: 'Hoy se aprobó el traslado de 90 personas al fundo 2 y a packing desde el lunes.', ok: true, por: 'Número, destino y fecha.' },
        { id: 's2', t: 'Gracias por la reunión de hoy, fue muy productiva.', ok: false, por: 'Es amable y no deja constancia de nada.' }] },
      { id: 'no', t: 'Lo pendiente', ops: [
        { id: 'n1', t: 'Queda pendiente su decisión sobre las otras 132. Mientras tanto, nadie debe firmar ninguna carta.', ok: true, por: 'Dice lo que falta y qué no puede pasar mientras tanto.' },
        { id: 'n2', t: 'Entendemos que lo demás también está aprobado.', ok: false, por: 'Él dijo «déjeme pensarlo». Eso no es un sí.' }] },
      { id: 'cuando', t: 'El siguiente paso', ops: [
        { id: 'c1', t: 'Necesitamos su respuesta mañana, para poder cumplir con informar el miércoles.', ok: true, por: 'Explica por qué la fecha importa.' },
        { id: 'c2', t: 'Quedamos atentas a sus comentarios.', ok: false, por: 'Atentas, ¿hasta cuándo?' }] },
    ],
    res: sel => { const b = ['s1', 'n1', 'c1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 3 : 1, cumplimiento: q === 'buena' ? 2 : 0 }, cartera: { aviso: 'Miércoles, con Ricardo presente' },
        out: 'El correo sale a las 18:12. Ricardo lo abre a las 18:14 y no responde. Lo que ninguna de las dos sabe es que, en el fundo 4, una impresora lleva una hora trabajando.',
        pro: { ok: 'Dejaste claro qué es un sí y qué no lo es todavía.', risk: 'Un correo no detiene a quien ya recibió otra orden por radio.', info: 'Cuando algo no debe pasar, llama también a quien podría hacerlo.' }, kusi: ['preocupado', '¿Una impresora? ¿En el fundo?'] }; },
    rules: [[BP, 'Después de una reunión: qué se decidió, qué no y quién responde hasta cuándo.']],
    mirada: { ve: 'Las instrucciones viajan por varios caminos a la vez. Tu correo llegó a Gerencia. La orden de la mañana ya había bajado por radio. En una empresa grande, frenar algo exige preguntar «¿a quién más se lo dijeron?».' },
  },
];

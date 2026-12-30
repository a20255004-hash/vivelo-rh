// Capítulo 11 · «Quince para la campaña» · Semana 3, lunes. Abre la segunda parte: lo que pasa después de contratar.
// La persona que elegiste en el capítulo 6 ya manda, y se equivoca. Nadie aquí tiene toda la razón.
//
// Normas citadas y fuentes consultadas:
// - TUO de la Ley de Productividad y Competitividad Laboral, D.S. 003-97-TR: arts. 58 (necesidades del mercado; excluye lo cíclico o de
//   temporada), 67 a 71 (contrato de temporada; derecho a ser recontratado tras dos temporadas seguidas o tres alternadas; 15 días para
//   presentarse; campañas asimiladas) y 72 (por escrito, con causa objetiva).
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=35
// - D.Leg. 689 y D.S. 014-92-TR: contratación de personas extranjeras (contrato escrito registrado antes de empezar; 20% y 30%).
//   https://elperuano.pe/noticia/293415-vas-a-contratar-extranjeros-revisa-los-limites-legales-y-requisitos-vigentes-en-el-peru
// - Ley 26772, modificada por la Ley 27270: ofertas de empleo sin discriminación, entre otras razones por edad.

export const CAP = {
  n: 11, titulo: 'Quince para la campaña', dia: 'Semana 3, lunes', foto: 'assets/foto2/callcenter.webp',
  lugar: 'Sala de Gerencia y oficina de RR.HH. · Distribuidora Pacífico Sur',
  inicio: '07:30', fin: '21:30', cierreHora: '21:10',
  apertura: 'Diciembre. En la puerta de RR.HH. ya hay gente esperando y todavía no publicas nada: la voz corrió sola.', boton: 'Abrir la puerta',
  kusi: 'Buscar a una persona es puntería. Buscar a quince es otra cosa. ¡Vamos!',
  lead: 'Descubriste que quince vacantes no se buscan como una, que una campaña tiene reglas propias y que la persona que elegiste también puede pedirte algo injusto.',
  reflexion: '¿Qué harías si alguien a quien tú defendiste te pide algo que no está bien?',
  siguiente: { n: 12, titulo: 'Ya no regreso', dia: 'Semana 5, miércoles' },
  rel: { nieves: 0, daniela: 0, milagros: 0 },
};

const E = F => F?.has('elegido_lucia')
  ? { n: 'Lucía', ella: true, sesgo: 'En el supermercado, las señoras de más de cincuenta no llegaban a Navidad. Se me iban en la segunda semana' }
  : F?.has('elegido_patricia')
    ? { n: 'Patricia', ella: true, sesgo: 'En el fundo lo medíamos en cajas por hora. Pasados los cincuenta, el número baja. No es maldad, es el dato' }
    : { n: 'Marco', ella: false, sesgo: 'En la mina no me aceptaban a nadie mayor de cuarenta y cinco para carga. Por algo será' };

export const CARTERA = F => [
  { id: 'campana', p: 'Operarios de campaña (15)', j: 'Walter · Operaciones', d: 1, e: 'Recién pedido' },
  { id: 'practicante', p: 'Practicante de marketing', j: 'Comercial', d: 17, e: 'Falta la decisión de Fernando' },
  { id: 'despacho', p: 'Auxiliar de despacho', j: 'Walter · Operaciones', d: 74, e: 'Oferta hoy' },
  ...(F?.has('hugo_puerta') ? [{ id: 'turno', p: 'Jefe de turno', j: 'Walter · Operaciones', d: 3, e: 'Hugo ya postuló' }] : []),
];

export const FUTURO = {
  embudo_real: ['Saliste a buscar a más de cien personas para quedarte con quince.', 'En dos semanas sabrás si alcanzó.'],
  embudo_corto: ['Contactaste a pocas personas para quince puestos.', 'La cuenta llega en el capítulo 12.'],
  contrato_temporada: ['Los contratos de campaña dicen la verdad: temporada, con fecha de fin.', 'Alguien te lo va a agradecer en enero.'],
  contrato_mercado: ['Los contratos dicen «necesidades del mercado», aunque la campaña se repite cada año.', 'Es una causa difícil de sostener.'],
  contrato_recibos: ['Quince personas trabajan sin planilla.', 'Kelly dejó de preguntarte. Eso no es buena señal.'],
  nieves_adentro: ['Nieves entró por su undécima campaña.', 'Conoce mejor el almacén que varios jefes. Y lo dice.'],
  nieves_afuera: ['Nieves se quedó fuera después de diez campañas.', 'La ley le daba un derecho que nadie le contó.'],
  daniela_registro: ['Daniela empieza con su contrato registrado.', 'No te dijo todo sobre ella. Se le escapó una palabra.'],
  daniela_descartada: ['Dejaste fuera a Daniela por su documento.', 'Tenía los papeles en regla.'],
  milagros_verdad: ['Milagros te contó por qué se fue.', 'Hay algo que Rocío no te ha dicho.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Pacífico Sur', sub: 'Rocío, Kelly y tú', c: '#2F6B3F' },
  rocio: { n: 'Rocío Mamani', sub: 'Jefa de RR.HH.', who: 'rocio' },
  walter: { n: 'Walter Quispe', sub: 'Jefe de Operaciones', who: 'walter' },
  nuevo: { n: 'Supervisión de almacén', sub: 'Tercera semana', c: '#C2703D' },
  lista: { n: 'Lista de difusión: campaña', sub: 'Postulantes', c: '#8A6D3B' },
  nieves: { n: 'Nieves Choquehuanca', sub: 'Postulante a campaña', who: 'nieves' },
  milagros: { n: 'Milagros Barrios', sub: 'Exanalista de Selección', who: 'milagros' },
};

export const CORREOS = [
  { t: '07:50', de: 'Ing. Ricardo Zegarra · Gerente General', para: 'Rocío Mamani', cc: 'Analista de Selección', asunto: 'RE: Campaña de diciembre', html: '<p>A las 8:00 en mi oficina. Media hora. Traigan números, no dudas.</p><p>R. Zegarra</p>' },
  { t: '12:40', de: 'Kelly Ramos', para: 'Analista de Selección', asunto: 'Datos para quince altas', html: '<p>Te dejo la lista de siempre. Si me la mandas el viernes a las cinco de la tarde, no respondo por mis actos. 😅</p><p>Kelly</p>' },
  { t: '16:10', de: 'Silvia Coaquira', para: 'Analista de Selección', asunto: 'Gracias', html: '<p>Tuve la reunión con Rocío. Todavía no hay cifra, pero por primera vez alguien me mostró la banda. No sé si alegrarme o molestarme más.</p>', si: 'silvia_criterio' },
];

export const WSP = [
  { chat: 'grupo', t: '07:35', de: 'Kelly', txt: 'Hay como veinte personas en la puerta preguntando por la campaña 👀 ¿ya publicamos?' },
  { chat: 'grupo', t: '07:36', de: 'Rocío', txt: 'No. Pero en Tacna las noticias caminan solas.' },
  { chat: 'walter', t: '09:35', de: 'Walter', txt: 'Quince es mucha gente para enseñarles. Yo le decía a Zegarra que con diez y horas extra.' },
  { chat: 'walter', t: '14:20', de: 'Walter', txt: 'Pensándolo bien que sean dieciocho.' },
  { chat: 'nieves', t: '13:10', de: 'Nieves', txt: 'Buenas tardes señorita soy Nieves la de los emolientes. Le dejé mis papeles con el vigilante porque usted estaba ocupada' },
  { chat: 'nuevo', t: '18:20', de: 'Supervisión', txt: 'Disculpa si soné mal hoy. Es que si esto sale mal, sale mal con mi nombre.' },
  { chat: 'grupo', t: '19:05', de: 'Kelly', txt: 'Me voy. Alguien dejó un termo de emoliente en mi escritorio con un papelito: «para la señorita que no almuerza» 🥹' },
];

export const QUIZ = [
  { q: 'Necesitas quince personas para una campaña. ¿A cuántas contactas al inicio?', ops: ['A quince, si las eliges bien', 'A veinte, por si alguna falla', 'A muchas más: en cada etapa se pierde gente', 'A todas las que tengan CV'], ok: 2, por: 'Unas no responden, otras no cumplen, otras no llegan. Se calcula de atrás hacia adelante, con los porcentajes de tus propios procesos.' },
  { q: 'La empresa vende más cada diciembre y contrata refuerzos. ¿Qué contrato le corresponde?', ops: ['Por necesidades del mercado', 'De temporada', 'Recibo por honorarios', 'Ninguno: son pocas semanas'], ok: 1, por: 'Un aumento que se repite cada año es de temporada (arts. 67 y 71). «Necesidades del mercado» es para lo imprevisible y excluye lo cíclico (art. 58).' },
  { q: 'Una operaria trabajó tres campañas alternadas para la empresa. ¿Qué derecho tiene?', ops: ['Ninguno, cada campaña empieza de cero', 'A un bono por antigüedad', 'A ser contratada en las temporadas siguientes, si se presenta a tiempo', 'A quedar estable de inmediato'], ok: 2, por: 'Arts. 69 y 70 del D.S. 003-97-TR: dos temporadas consecutivas o tres alternadas, presentándose dentro de los quince días previos al inicio.' },
  { q: 'Una postulante venezolana tiene carné de extranjería vigente. Para contratarla…', ops: ['No se puede en una empresa peruana', 'Basta con darle la bienvenida', 'El contrato va por escrito y se registra ante el Ministerio de Trabajo antes de que empiece', 'Se le paga por recibos'], ok: 2, por: 'El contrato se registra en el sistema del MTPE. La empresa cuida además los límites: 20% del personal y 30% de la planilla.' },
  { q: 'La supervisora que tú elegiste te pide no enviarle a nadie mayor de cincuenta. ¿Qué haces?', ops: ['Le haces caso: ella conoce la operación', 'La denuncias', 'Le preguntas qué exige la tarea y evalúas eso en todas las personas', 'Finges que no la escuchaste'], ok: 2, por: 'La edad no mide la fuerza ni el ritmo. Una prueba de trabajo igual para todos, sí.' },
];

const LEY = 'ley', POL = 'politica', BP = 'bp';

export const ESCENAS = [
  {
    id: 'l1', t: '08:00', ch: 'presencial', who: null, titulo: 'Media hora con Zegarra', banner: 'assets/foto2/reunion-circulos.webp', lugar: 'Sala de Gerencia', show: ['confianza', 'calidad', 'tiempo'],
    body: (n, F) => { const e = E(F); return `<p>Zegarra es más bajo de lo que imaginabas por sus correos. Tiene un frasco de caramelos de menta sobre la mesa y no ofrece.</p><p>«Quince operarios. En dos semanas quiero la mercadería saliendo sola.» Walter dice que con diez alcanza. ${e.n}, que apenas lleva cuatro días hábiles, dice que mejor dieciocho. <mark class="clave">Los dos te miran como si tú tuvieras el número.</mark></p>`; },
    type: 'ask', max: 2, prompt: 'Tienes tiempo para dos preguntas antes de que Zegarra se pare.',
    opts: [
      { id: 'porque', label: '¿De dónde sale el quince?', info: 'Zegarra se demora. «Del año pasado.» ¿Y el año pasado alcanzó? Silencio. Walter mira el techo: «Entraron quince. La última semana quedaban ocho».' },
      { id: 'hasta', label: '¿Hasta cuándo los necesitan?', info: '«Hasta que baje la venta.» ¿Cuándo baja? «Siempre baja en la segunda semana de enero», dice Walter. Lo dice como quien cuenta el clima. Lo anotas: siempre.' },
      { id: 'despues', label: '¿Alguno podría quedarse después?', info: 'Zegarra sonríe por primera vez. «A todos les dicen que sí para que rindan.» Rocío deja de escribir. «A todos les dicen», repite ella, bajito. No sabes si lo está corrigiendo o recordando.' },
      { id: 'quien', label: '¿Quién les va a enseñar?', info: F => F?.has('induccion_saltada') ? `Walter y ${E(F).n} contestan a la vez: «Él». «Yo no.» El pasillo 4 todavía tiene diferencias del inventario.` : 'Walter señala con la cabeza hacia el almacén: «Julio». Nadie le ha preguntado a don Julio.' },
    ],
    res: picks => ({
      q: null, fx: { confianza: 2, calidad: picks.includes('porque') ? 4 : 1 },
      flags: picks.includes('despues') ? ['sabe_promesa'] : [],
      out: 'Zegarra se para a las 8:29. «Quince. Y que no se vayan.» En el pasillo, Rocío te dice sin mirarte: «Eso último no depende solo de ti. Pero te lo van a cobrar a ti».',
      kusi: ['pensando', 'Entraron quince y terminaron ocho. Ese era el dato.'],
    }),
    mirada: {
      ve: 'Un pedido de quince casi nunca es un pedido de quince. Es el número del año pasado repetido por costumbre. Una profesional pregunta cuántos entraron, cuántos quedaron y por qué se fueron. Ahí está el verdadero requerimiento.',
      visual: { tipo: 'embudo', titulo: 'La campaña del año pasado', niveles: [['Entraron en diciembre', 15], ['Seguían en Navidad', 11], ['Llegaron a enero', 8]] },
    },
  },
  {
    id: 'l2', t: '09:00', ch: 'documento', who: null, titulo: 'Quince no es quince', banner: 'assets/esc/meta.webp', lugar: 'Oficina de RR.HH.', show: ['calidad', 'tiempo'],
    body: () => `<p>Afuera hay veintitantas personas. Kelly les consiguió sillas y se quedaron sin sillas en Contabilidad.</p><p>Revisas el Excel de Milagros: el año pasado, de cada cien personas contactadas respondieron cuarenta y cinco; de esas, siete de cada diez cumplían; y de las citadas, <mark class="clave">cuatro de cada diez no se presentaron</mark>. Tienes que decidir a cuánta gente sales a buscar.</p>`,
    type: 'choice',
    choices: [
      { id: 'b', label: 'A las veintitantas de la puerta. Ya vinieron, ya mostraron interés, y son más de quince.',
        res: { q: 'riesgosa', fx: { tiempo: 6, calidad: -5 }, flags: ['embudo_corto'],
          out: 'Es una mañana agradable. A mediodía tienes nueve que cumplen el horario y sensación de haber avanzado. Haces la cuenta de cuántas llegarían a la segunda semana y la vuelves a hacer, por si te equivocaste.',
          pro: { ok: 'Valoras a quien se tomó el trabajo de venir.', risk: 'Veinte al inicio son seis o siete al final. Volverás a buscar en plena campaña, que es cuando nadie contesta.', info: 'Atiéndelas primero y sigue buscando el mismo día.' },
          kusi: ['pensando', 'Alcanza para hoy. ¿Y para Navidad?'] } },
      { id: 'a', label: 'A poco más de cien: las de la puerta, la base que aceptó ser contactada, el instituto y los referidos del equipo.',
        res: { q: 'buena', fx: { calidad: 6, tiempo: -5 }, flags: ['embudo_real'],
          out: 'Suena exagerado hasta que lo dibujas para Rocío: 109, 49, 34, 20, 17, 15. «¿Y quién va a llamar a ciento nueve personas?», pregunta. Las dos ya saben la respuesta.',
          pro: { ok: 'Calculas de atrás hacia adelante, con lo que de verdad pasó el año pasado.', risk: 'Es mucho trabajo de golpe. Y son más personas a las que luego hay que decirles que no.', info: 'Descarga el «Kit de selección»: la hoja «Embudo» hace esta cuenta.' },
          kusi: ['celebra', 'Ciento nueve para quince. Así son los números de verdad.'] } },
      { id: 'c', label: 'A sesenta, y pedirle a Walter que acepte empezar con los que haya.',
        res: { q: 'aceptable', fx: { calidad: 1, tiempo: 1, confianza: -2 }, flags: ['embudo_corto'],
          out: 'Walter acepta con una facilidad sospechosa: él quería diez. Le estás resolviendo la discusión que perdió con Zegarra.',
          pro: { ok: 'Es un número que puedes atender bien, sola.', risk: 'Zegarra pidió quince y creerá que tiene quince. Alguien se lo tendrá que contar.', info: 'Si vas a empezar con menos, díselo hoy a quien decide, no a quien le conviene.' },
          kusi: ['curioso', 'Walter dijo que sí muy rápido, ¿no?'] } },
    ],
    rules: [[BP, 'En procesos masivos, calcula el embudo de atrás hacia adelante con tus propios porcentajes.'], [BP, 'Mide también cuántas personas siguen a las dos semanas, no solo cuántas ingresaron.']],
    mirada: {
      ve: 'Con una vacante, el error se paga eligiendo mal. Con quince, se paga calculando mal. La diferencia entre una campaña tranquila y una que te come los domingos se decide el primer lunes, con una multiplicación.',
      visual: { tipo: 'embudo', titulo: 'De atrás hacia adelante', niveles: [['Contactar', 109], ['Responden y cumplen', 49], ['Entrevista', 34], ['Oferta', 20], ['Primer día', 17], ['Siguen a las dos semanas', 15]] },
    },
  },
  {
    id: 'l3', t: '10:20', ch: 'presencial', who: 'kelly', titulo: 'El contrato de siempre', banner: 'assets/foto/mesa-papeles.webp', show: ['cumplimiento', 'personas', 'etica'],
    body: () => `<p>Kelly te trae el modelo de contrato que usaron los últimos años. En la causa dice: <mark class="clave">«necesidades del mercado, por incremento imprevisible de la demanda»</mark>.</p><p>«Nunca pasó nada», dice. Luego baja la voz: «Aunque yo siempre pensé… imprevisible, imprevisible no es. Es Navidad».</p>`,
    type: 'choice',
    choices: [
      { id: 'c', label: 'Pagarles por recibo por honorarios: son seis semanas y así Kelly se ahorra quince altas y quince bajas.',
        res: { q: 'riesgosa', fx: { cumplimiento: -10, etica: -5, tiempo: 5 }, flags: ['contrato_recibos'],
          out: 'Kelly se queda con el modelo en la mano. «¿Y si uno se cae de la estoca?» No le contestas enseguida. «Yo hago lo que me digan», dice, y es la primera vez que la escuchas hablar así.',
          pro: { ok: 'Es más rápido.', risk: 'Tendrán horario, jefe y lugar de trabajo: eso es un contrato laboral, se llame como se llame. Y estarían sin EsSalud ni seguro.', info: 'Si alguien se accidenta, el ahorro se convierte en el gasto más caro del año.' },
          kusi: ['triste', 'La pregunta de Kelly no era burocrática.'] } },
      { id: 'a', label: 'Cambiarlo a contrato de temporada, con la fecha de fin, y decirle a cada persona cuándo termina antes de que firme.',
        res: { q: 'buena', fx: { cumplimiento: 7, etica: 4, tiempo: -2 }, rel: { kelly: 1 }, flags: ['contrato_temporada'],
          out: 'Kelly lo lee dos veces. «O sea que estos años…» No termina la frase. Se sirve agua. «Bueno. Este año, bien.» Walter protesta: si saben cuándo acaba, no van a rendir. Es un argumento que ya escuchaste hoy.',
          pro: { ok: 'La causa dice lo que pasa: una campaña que se repite cada diciembre.', risk: 'Decir la fecha de fin puede hacer que alguna persona prefiera otro trabajo. Mejor que lo decida hoy y no el 20.', info: 'Revisa con Rocío los contratos anteriores: a quien ya hizo varias campañas, la ley le reconoce algo.' },
          kusi: ['animo', 'Kelly lo sabía desde hace años. Le faltaba con quién decirlo.'] } },
      { id: 'b', label: 'Usar el mismo modelo este año y dejar anotado que hay que revisarlo en enero.',
        res: { q: 'aceptable', fx: { cumplimiento: -3, tiempo: 4 }, flags: ['contrato_mercado'],
          out: 'Kelly asiente y va por la impresora. Pegas un post-it en el archivador: «revisar contrato campaña (enero)». Debajo hay otro, ya descolorido, con la letra de Milagros: «revisar contrato campaña (enero)».',
          pro: { ok: 'No frenas el proceso el primer día.', risk: 'El artículo que citan excluye justo lo que se repite cada temporada. Si alguien reclama, la causa no se sostiene.', info: 'Cambiar una causa en un modelo toma una hora. En enero va a haber otra cosa urgente.' },
          kusi: ['sorpresa', 'Esa letra… no eres la primera que lo anota.'] } },
    ],
    rules: [[LEY, 'Un aumento de demanda que se repite cada año se contrata como temporada, por escrito y con su duración (D.S. 003-97-TR, arts. 67, 68, 71 y 72).'], [LEY, 'El contrato por necesidades del mercado excluye las variaciones cíclicas o de temporada (art. 58).']],
    mirada: {
      ve: 'Casi todos los errores legales de una empresa empiezan con «siempre se hizo así». No los comete gente mala: los hereda gente ocupada. Lo que distingue a una profesional no es saberse los artículos de memoria. Es sospechar cuando un papel dice «imprevisible» y afuera están armando el nacimiento.',
      visual: { tipo: 'cambio', titulo: 'Lo que decía el papel y lo que pasa', pares: [['Imprevisible', 'Cada diciembre'], ['Hasta nuevo aviso', 'Termina la segunda semana de enero'], ['«Luego vemos si te quedas»', 'Hoy no hay vacante fija; si se abre, te avisamos']] },
      normas: [{ ley: 'D.S. 003-97-TR, arts. 67 y 71', dice: 'Es de temporada lo que se cumple en determinadas épocas del año y se repite. También los aumentos regulares y periódicos de demanda en empresas que trabajan todo el año.', practica: 'La campaña navideña de una distribuidora entra aquí.' }],
    },
  },
  {
    id: 'l4', t: '11:30', ch: 'llamada', who: 'nieves', titulo: 'La señora de los emolientes', banner: 'assets/foto/llamada.webp', show: ['personas', 'etica', 'cumplimiento'],
    body: () => `<p>Empiezas a llamar. Te va quedando la voz de aeropuerto. A la duodécima llamada ya no suenas a ti.</p><p>Hasta que contesta Nieves Choquehuanca, 54 años. Detrás se oye un carrito y alguien que pide uno con linaza. <mark class="clave">«¿Este año sí me van a dejar, señorita? Porque el joven del almacén me dijo que ya no están tomando mayores.»</mark></p>`,
    type: 'calls',
    calls: [['Abel Nina', 'Contesta. Tiene 19 años, es su primer trabajo: «¿Piden experiencia? Porque nadie da la primera»', 'Aló, sí. ¿Piden experiencia? Porque todos piden y nadie da la primera.'], ['Jhon Quispe', 'El número está ocupado'], ['Óscar Laura', 'Contesta y corta: consiguió algo en el terminal'], ['Nieves Choquehuanca', 'Contesta: «¿Este año sí me van a dejar?». Diez campañas en la empresa', '¿Este año sí me van a dejar, señorita? Diez campañas les he hecho. Yo le enseñé a contar a la mitad de ese almacén.']],
    prompt: 'Nieves no pregunta para que la consueles. Pregunta para saber si apaga el carrito. ¿Qué le dices?',
    choices: [
      { id: 'b', label: 'Que este año piden gente con más ritmo, pero que deje sus datos por cualquier cosa.',
        res: { q: 'riesgosa', fx: { etica: -7, cumplimiento: -5, personas: -4 }, rel: { nieves: -2 }, flags: ['nieves_afuera'],
          out: '«Ya, señorita. Por cualquier cosa.» No lo dice con rabia. Lo dice como quien guarda un recibo. El carrito vuelve a sonar. Más tarde, sin que le preguntes, Kelly te cuenta que Nieves le enseñó a su mamá a hacer el inventario.',
          pro: { ok: 'Fuiste clara en que no entra.', risk: '«Más ritmo» es la forma amable de decir su edad. Y después de tres campañas tenía derecho a que la vuelvan a contratar.', info: 'Nadie te pidió decirlo. ¿De dónde salió ese «no están tomando mayores»?' },
          kusi: ['triste', 'Diez campañas. Y «por cualquier cosa».'] } },
      { id: 'c', label: 'Que vas a averiguar y la llamas. No quieres prometerle algo que no depende de ti.',
        res: { q: 'aceptable', fx: { personas: 1, tiempo: 1 }, flags: ['nieves_duda'],
          out: '«Eso me dijo la otra señorita el año pasado, la bajita, y me llamó.» Una pausa. «Usted también me va a llamar, ¿no?» Anotas su nombre arriba de todo y lo subrayas dos veces.',
          pro: { ok: 'No prometes de más.', risk: 'Ella necesita una fecha, no una intención: si espera tu llamada, deja de buscar.', info: 'Bastaba revisar cuántas campañas hizo para saber que su caso no era una duda, sino un derecho.' },
          kusi: ['pensando', 'La «bajita» era Milagros. Y sí la llamó.'] } },
      { id: 'a', label: 'Que venga hoy con su DNI: por las campañas que hizo tiene derecho a que la vuelvan a contratar, y pasará la misma prueba de trabajo que todos.',
        res: { q: 'buena', fx: { etica: 6, cumplimiento: 5, personas: 4 }, rel: { nieves: 1 }, flags: ['nieves_adentro'],
          out: 'Silencio, y el carrito. «¿Derecho? ¿Y desde cuándo?» Desde la tercera. Se ríe, pero no de alegría. «Diez años rogando por algo que ya era mío, entonces.» Llega a las cuatro. No te da las gracias. Te da un vaso de emoliente y te lo cobra.',
          pro: { ok: 'Le das información que otros se guardaron, y la evalúas igual que a los demás.', risk: 'Alguien en el almacén ya está diciendo que no se toman mayores. Tendrás que preguntar quién.', info: 'Se presentó antes de que empiece la temporada, como pide el artículo 70.' },
          kusi: ['feliz', 'Te lo cobró. Me cae bien Nieves.'] } },
    ],
    rules: [[LEY, 'Quien trabajó dos temporadas seguidas o tres alternadas tiene derecho a ser contratado en las siguientes, si se presenta dentro de los quince días anteriores al inicio (D.S. 003-97-TR, arts. 69 y 70).'], [LEY, 'No se puede excluir a alguien por su edad en una oferta de empleo (Ley 26772).']],
    mirada: {
      ve: 'Los derechos que nadie menciona son los que más se pierden. Nieves no sabía que podía exigir, y la empresa nunca se lo dijo. No hizo falta mentirle. Una profesional decide de qué lado de ese silencio se para, aunque nadie se lo haya preguntado.',
      visual: { tipo: 'linea', titulo: 'Diez campañas de Nieves', hitos: [['Campañas 1 y 2', 'Entra porque una vecina le avisa'], ['Campaña 3', 'Desde aquí tenía derecho a volver. Nadie se lo dice'], ['Campañas 4 a 10', 'Pide el favor cada noviembre'], ['Hoy', '«¿Este año sí me van a dejar?»']] },
      normas: [{ ley: 'D.S. 003-97-TR, art. 69', dice: 'El trabajador contratado por un mismo empleador por dos temporadas consecutivas o tres alternadas tiene derecho a ser contratado en las temporadas siguientes.', practica: 'No es antigüedad para quedar fija: es derecho a volver cada temporada.' }],
    },
  },
  {
    id: 'l5', t: '14:00', ch: 'presencial', who: 'daniela', titulo: 'Lo que Daniela no puso', banner: 'assets/foto/entrevista-cv.webp', show: ['personas', 'cumplimiento', 'calidad'],
    body: () => `<p>Entrevistas de siete minutos. Daniela Pernía, 33 años, de Maracaibo. En su CV hay tres trabajos: limpieza, cocina y un puesto de celulares en el mercadillo Bolognesi. Presenta su carné de extranjería vigente antes de que se lo pidas, con la práctica de quien lo ha presentado muchas veces.</p><p>Le explicas cómo se cuentan los pallets y ella dice, sin pensar: «Ah, por <i>cross-docking</i>». Se calla. <mark class="clave">Te mira para ver si te diste cuenta.</mark></p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Seguir la entrevista igual que con todos. Al final, decirle que notaste que sabe de almacenes y que puede contarte más, si quiere.',
        res: { q: 'buena', fx: { personas: 5, calidad: 3, cumplimiento: 3, tiempo: -2 }, rel: { daniela: 1 }, flags: ['daniela_registro'],
          out: 'Daniela dobla su CV en cuatro. «Soy ingeniera industrial. Cuando lo pongo, no me llaman.» No te pide nada. Le explicas que su contrato se registra ante el Ministerio de Trabajo antes de empezar. «Lo sé», dice. «En los tres anteriores me dijeron que mejor sin papeles.»',
          pro: { ok: 'Le dejas a ella decidir qué contar, y resuelves lo legal sin convertirlo en un obstáculo.', risk: 'Ahora sabes que tienes a una ingeniera contando cajas. ¿Se lo dirás a alguien? ¿Se lo preguntarás a ella primero?', info: 'La empresa tiene menos de 200 personas y casi ninguna extranjera: está lejos del límite de 20%.' },
          kusi: ['curioso', 'Le quitó años de estudio a su CV para que la llamen.'] } },
      { id: 'b', label: 'Pasar a la siguiente persona: con extranjeros el trámite es más largo y la campaña empieza ya.',
        res: { q: 'riesgosa', fx: { etica: -6, personas: -5, tiempo: 3 }, rel: { daniela: -1 }, flags: ['daniela_descartada'],
          out: 'Ella entiende antes de que termines la frase. «Tranquila», te dice. Que te consuele ella es lo que más te molesta. El registro que no quisiste hacer es un formulario virtual con aprobación automática. Lo averiguas a las once de la noche.',
          pro: { ok: 'Cuidas el plazo.', risk: 'Descartaste a alguien que cumplía todo por su nacionalidad, y por un trámite que no conocías.', info: 'Antes de decir «es complicado», averigua cuánto demora.' },
          kusi: ['triste', 'Te dijo «tranquila». A ti.'] } },
      { id: 'c', label: 'Preguntarle directamente por qué ocultó sus estudios. Si no dice la verdad en el CV, ¿en qué más no la dice?',
        res: { q: 'aceptable', fx: { personas: -3, calidad: 2 }, flags: ['daniela_registro', 'daniela_tensa'],
          out: '«No oculté. Resumí.» Tiene razón a medias, y tú también. Le das el puesto; cumple todo. Pero a partir de ahí contesta solo lo que le preguntas.',
          pro: { ok: 'La duda es legítima: un CV incompleto deja preguntas.', risk: 'No es lo mismo inventar un título que callarlo. Una es mentir para entrar. La otra, para que no te dejen fuera.', info: 'Podías decir lo mismo empezando por lo que viste, no por lo que sospechas.' },
          kusi: ['pensando', '«No oculté. Resumí.» Para pensarlo un rato.'] } },
    ],
    rules: [[LEY, 'El contrato de una persona extranjera va por escrito y se registra ante el Ministerio de Trabajo antes de que empiece (D.Leg. 689 y D.S. 014-92-TR).'], [LEY, 'Límite general: 20% del personal y 30% de la planilla, con excepciones (D.Leg. 689, arts. 3 y 4).'], [BP, 'Pide los mismos sustentos a todas las personas del mismo puesto.']],
    mirada: {
      ve: 'Nos enseñan a detectar CV inflados. Casi nadie nos habla de los CV recortados: la ingeniera que pone «cocina», el señor que borra sus años de experiencia, la madre que no explica un vacío. Son personas que aprendieron qué parte de sí mismas les cierra puertas.',
      visual: { tipo: 'balanza', a: { t: 'Lo que dice su CV', items: ['Limpieza', 'Cocina', 'Venta de celulares'] }, b: { t: 'Lo que sabe hacer', items: ['Diseñar rutas de almacén', 'Calcular mermas', 'Dirigir turnos', 'Aguantar siete minutos sin decirlo'] } },
    },
  },
  {
    id: 'l6', t: '15:30', ch: 'whatsapp', who: null, titulo: 'El mensaje a todos', banner: 'assets/foto2/callcenter.webp', show: ['calidad', 'personas', 'etica'],
    body: (n, F) => `<p>Tienes que confirmar a las personas citadas para mañana. El mensaje del año pasado, que Milagros guardó en una nota, decía: «¡Felicitaciones! Pasaste a la siguiente etapa. Gran oportunidad de línea de carrera 🚀».</p><p>${F.has('sabe_promesa') ? 'Te acuerdas de Zegarra: «A todos les dicen que sí para que rindan». ' : ''}Van a leerlo en la combi, con poco saldo y <mark class="clave">decidiendo si piden permiso en otro lado</mark>.</p>`,
    type: 'compose', enviaA: 'lista', para: 'Para: lista de difusión', boton: 'Enviar a todos',
    prompt: 'Arma el mensaje con una frase de cada parte.',
    slots: [
      { id: 'que', t: 'Qué es', ops: [
        { id: 'q2', t: '¡Felicitaciones! Tenemos una gran oportunidad de línea de carrera para ti.', ok: false, por: 'Son seis semanas. «Línea de carrera» es una promesa que nadie autorizó.' },
        { id: 'q1', t: 'Pacífico Sur te cita para la campaña: operario/a de almacén, seis semanas, hasta la segunda semana de enero.', ok: true, por: 'Quien lee sabe qué es y cuándo termina.' },
        { id: 'q3', t: 'Te escribimos por tu postulación al puesto de operario/a de almacén.', ok: null, por: 'Correcto, pero no dice que es temporal.' },
      ] },
      { id: 'pago', t: 'Lo que se paga', ops: [
        { id: 'p1', t: 'Sueldo mensual de S/ 1,400, en planilla, más la parte proporcional de tus beneficios.', ok: true, por: 'Un número y una condición. Es lo primero que buscan.' },
        { id: 'p2', t: 'Sueldo atractivo, más todos los beneficios de ley.', ok: false, por: '«Atractivo» quiere decir que no te lo quieren decir.' },
      ] },
      { id: 'cuando', t: 'Mañana', ops: [
        { id: 'c1', t: 'Mañana, 8:30, portón 3. Trae DNI o carné de extranjería. Dura una hora: conversamos y haces una prueba corta de conteo.', ok: true, por: 'Hora, lugar, documento, duración. Pueden pedir permiso.' },
        { id: 'c2', t: 'Te esperamos mañana a primera hora en nuestras instalaciones.', ok: false, por: '¿A qué hora es «primera hora»? Por aquí se pierde la mitad.' },
      ] },
      { id: 'salida', t: 'Si no puede', ops: [
        { id: 's1', t: 'Si no puedes venir, responde NO y no pasa nada: así le damos tu hora a otra persona.', ok: true, por: 'Un «no» a tiempo vale más que una silla vacía.' },
        { id: 's2', t: 'La inasistencia se registrará en nuestra base de datos.', ok: false, por: 'Amenazar a alguien que todavía no trabaja contigo.' },
        { id: 's3', t: 'Por favor, confirma tu asistencia.', ok: null, por: 'Bien, aunque a mucha gente le cuesta escribir que no.' },
      ] },
    ],
    res: sel => {
      const v = Object.values(sel), buenas = ['q1', 'p1', 'c1', 's1'].filter(x => v.includes(x)).length, malas = ['q2', 'p2', 'c2', 's2'].filter(x => v.includes(x)).length;
      const q = malas >= 2 ? 'riesgosa' : buenas >= 3 && !malas ? 'buena' : 'aceptable';
      return {
        q, fx: { calidad: buenas * 2 - malas * 2, personas: buenas - malas * 2, etica: v.includes('q2') ? -4 : 2 },
        flags: [v.includes('q2') ? 'promesa_campana' : 'campana_honesta'],
        out: q === 'buena' ? 'En una hora tienes veintiséis «sí», nueve «NO» y uno que escribe: «gracias por poner el sueldo». Los nueve «no» son la mejor noticia del día.' : q === 'aceptable' ? 'Van llegando respuestas, mezcladas con preguntas. Contestas las mismas tres cosas hasta las cinco.' : 'Llegan cuarenta emojis de cohete. A ninguno le preguntaste si puede quedarse seis semanas. A ninguno se lo dijiste.',
        pro: { ok: 'Un mensaje claro hace el primer filtro por ti: se cae hoy quien se iba a caer mañana.', risk: 'Las promesas para entusiasmar se cobran en la segunda semana, con renuncias.', info: 'Guarda el texto como plantilla. La próxima campaña ya está escrita.' },
        kusi: [q === 'buena' ? 'celebra' : 'pensando', q === 'buena' ? 'Nueve «no» a tiempo. ¡Qué maravilla!' : 'Léelo como si estuvieras en la combi.'],
      };
    },
    rules: [[BP, 'En una convocatoria masiva: qué es, cuánto dura, cuánto paga, hora, lugar y cómo decir que no.']],
    mirada: {
      ve: 'Cuatro de cada diez no se presentan, y en la oficina se dice que «la gente no quiere trabajar». Mira el mensaje que recibieron. Casi siempre falta la hora, el sueldo o la verdad.',
      visual: { tipo: 'mensaje', txt: 'Hola, [nombre]. Pacífico Sur te cita para la campaña: operario/a de almacén, seis semanas, hasta la segunda semana de enero. Sueldo mensual de S/ [monto], en planilla. Mañana, 8:30, portón 3. Trae DNI o carné de extranjería. Dura una hora. Si no puedes venir, responde NO y no pasa nada.' },
    },
  },
  {
    id: 'l7', t: '17:20', ch: 'presencial', who: null, titulo: 'La persona que tú elegiste', banner: 'assets/foto2/pasillo.webp', lugar: 'Pasillo del almacén', show: ['etica', 'confianza', 'personas'],
    body: (n, F) => { const e = E(F); return `<p>${e.n} te alcanza en el pasillo. Trae ojeras y una tabla con nombres.</p><p>«Una cosa, entre nosotras. <mark class="clave">Para la campaña no me mandes señoras mayores.</mark> ${e.sesgo}.» Así que de ahí salió.</p><p>${e.ella ? 'La elegiste tú. La defendiste cuando Walter dudaba' : 'Lo elegiste tú. Lo defendiste con argumentos por escrito'}. ${F.has('nieves_adentro') ? 'Nieves está a cuatro metros, llenando su ficha. No levanta la cabeza. Por eso sabes que oyó.' : 'Y no parece mala persona. Parece alguien con miedo.'}</p>`; },
    type: 'choice', dilema: true,
    choices: [
      { id: 'c', label: 'Contárselo a Rocío ahora mismo: es grave y tú no eres su jefa.',
        res: { q: 'aceptable', fx: { cumplimiento: 3, confianza: -3 }, flags: ['sesgo_escalado'],
          out: 'Rocío suspira y va a hablar. Vuelve en diez minutos. «Ya entendió.» Lo que entendió, piensas después, es que a ti no te puede contar las cosas.',
          pro: { ok: 'No te lo callas, y quien decide se entera.', risk: 'Te habló a solas porque confía en ti. Una conversación primero habría logrado más que una llamada de atención.', info: 'Escalar es correcto cuando ya hablaste y no cambió, o cuando el daño está hecho.' },
          kusi: ['pensando', 'Lo correcto, quizá, en el orden equivocado.'] } },
      { id: 'b', label: 'Decirle que no te preocupes, que verás cómo lo manejas. Está en su primera semana difícil y no quieres quitarle piso.',
        res: { q: 'riesgosa', fx: { etica: -6, confianza: 3 }, flags: ['sesgo_tolerado'],
          out: 'Te aprieta el brazo: «Sabía que me ibas a entender». Es casi la frase de Fernando el primer día. Te das cuenta en la escalera.',
          pro: { ok: 'Lees bien que está bajo presión.', risk: 'Un «ya veo cómo lo manejo» es un sí. Mañana lo repetirá en voz alta, y dirá que RR.HH. está de acuerdo.', info: 'Cuidar a alguien no es darle la razón.' },
          kusi: ['preocupado', 'Esa frase ya la habíamos oído.'] } },
      { id: 'a', label: 'Preguntarle qué le da miedo que pase. Y proponerle una prueba de conteo y carga igual para todos: quien la pase, entra.',
        res: { q: 'buena', fx: { etica: 6, confianza: 3, personas: 3 }, flags: ['prueba_trabajo'],
          out: '«Me da miedo que se accidenten y que sea mi culpa. Me da miedo que Walter tenga razón conmigo.» Se queda mirando la tabla. «Lo dije feo, ¿no?» Sí. «Ya. Hacemos la prueba.» No queda contenta la conversación. Queda hecha.',
          pro: { ok: 'Separas a la persona de lo que pidió, y cambias un prejuicio por una medición.', risk: 'Que la prueba no sea una trampa: el mismo peso, el mismo tiempo, y límites de carga seguros para todos.', info: 'Lo que cuenta como carga segura no lo decide la edad: hay topes para hombres y mujeres en la norma de ergonomía.' },
          kusi: ['animo', 'Elegiste a una persona, no a una santa.'] } },
    ],
    rules: [[LEY, 'La Ley 26772 prohíbe excluir por edad si la tarea no lo exige.'], [BP, 'Reemplaza la suposición por una prueba de trabajo igual para todas las personas.']],
    mirada: {
      ve: 'Es fácil ver el sesgo en Walter, que grita. Cuesta verlo en alguien que te cae bien, a quien elegiste y que además está cansado. Quien elige personas para un cargo no garantiza que acierten. Se compromete a decirles cuando se equivocan.',
      visual: { tipo: 'cambio', titulo: 'De la suposición a la prueba', pares: [['«Las mayores se cansan»', 'Contar 200 cajas en 20 minutos'], ['«No aguantan peso»', 'Levantar 12 kg con técnica, diez veces'], ['«Por algo será»', 'Quien pasa, entra']] },
    },
  },
  {
    id: 'l8', t: '20:40', ch: 'whatsapp', who: 'milagros', titulo: 'Milagros escribe tarde', banner: 'assets/esc/reloj.webp', lugar: 'Tu casa', show: ['personas', 'tiempo', 'confianza'],
    body: (n, F) => `<p>Estás cenando con el celular boca abajo. Vibra. Lo volteas.</p><p>Es Milagros${F.has('clave_milagros') ? ', la misma que el primer día te pasó su clave con un «suerte!!»' : ', la analista que se fue y dejó un Excel con siete procesos'}. «Oye, ya empezó la campaña, ¿no? <mark class="clave">Quería pedirte perdón. Te dejé un desastre y me hice la simpática.</mark> El año pasado hice cuarenta ingresos en un mes, sola. En enero no podía contestar un teléfono sin que me temblara la mano.»</p><p>Y otro: «Pregúntale a Rocío por qué se fue Pacheco. Lo de la plata es la mitad».</p>`,
    type: 'choice', cotidiano: true, prompt: '¿Qué haces con esto a las 20:40?',
    choices: [
      { id: 'a', label: 'Contestarle: agradecerle, preguntarle cómo está y qué habría necesitado para quedarse.',
        res: { q: null, fx: { personas: 3, tiempo: -1 }, rel: { milagros: 1 }, flags: ['milagros_verdad'],
          out: '«Que alguien me dijera que quince era demasiado para una sola persona. Yo lo decía riéndome y por eso nadie me creyó.» Ahora trabaja en una clínica, en admisión. Duerme bien. Extraña el trabajo. Las dos cosas.', kusi: ['curioso', 'Lo decía riéndose. Ojo con eso.'] } },
      { id: 'b', label: 'Leerlo, dejarlo para mañana y terminar de cenar. También eso es cuidarse.',
        res: { q: null, fx: { tiempo: 3 }, flags: ['milagros_verdad'],
          out: 'Cenas. Está rico y no le sientes el sabor. A las once piensas en la mano de Milagros. Mañana le contestas; la respuesta te sale mejor de día.', kusi: ['animo', 'Bien ahí. Aunque el celular boca abajo también se escucha.'] } },
      { id: 'c', label: 'No contestar. Dejó un desastre y ahora quiere sentirse mejor a tu costa.',
        res: { q: null, fx: { personas: -1 }, rel: { milagros: -1 },
          out: 'También es una forma de verlo. Ella ve los dos vistos azules y no insiste. Lo de Pacheco se te queda dando vueltas igual.', kusi: ['pensando', 'Tienes derecho a estar molesta. Y a que te pique la curiosidad.'] } },
    ],
    mirada: {
      ve: 'Heredaste el desorden de Milagros y te hiciste una idea de ella: distraída, poco seria. Era una persona sola con cuarenta contrataciones. Las dos versiones son ciertas. En RR.HH. vas a escuchar siempre la historia de alguien contada por quien se quedó.',
      visual: { tipo: 'balanza', a: { t: 'La Milagros del Excel', items: ['Pestañas sin nombre', 'La clave en un WhatsApp', '«¿sigue?»'] }, b: { t: 'La Milagros de verdad', items: ['Cuarenta ingresos en un mes', 'Llamaba a Nieves cada noviembre', 'Pedía ayuda en tono de broma'] } },
    },
  },
];

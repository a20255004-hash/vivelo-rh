// Analista de Administración de Personal · Capítulo 12 · «Hojas firmadas» · Semana 3, martes.
// Hilo: 63 cartas de renuncia firmadas a las 5:40 a. m., a la luz de un celular. Una de ellas sí es verdadera.
// Normas citadas:
// - D.S. 003-97-TR (TUO del D. Leg. 728): arts. 16, 18 y 19 (renuncia y mutuo disenso por escrito).
//   https://lpderecho.pe/tuo-728-ley-de-productividad-y-competitividad-laboral-actualizado-ds-3-97-tr
// - Casación Laboral 19047-2021 Lima: nulidad del mutuo disenso por intimidación.
//   https://www.elperuano.pe/noticia/261297-convenio-de-mutuo-disenso-delimitan-causal-de-nulidad

export const CAP = {
  n: 12, titulo: 'Hojas firmadas', dia: 'Semana 3, martes', foto: 'assets/foto/mesa-papeles.webp',
  lugar: 'Agrícola Valle Verde · Fundo 4',
  inicio: '05:50', fin: '18:30', cierreHora: '18:15',
  apertura: 'Martes, todavía oscuro. Doña Celestina te espera en la puerta del contenedor con el índice morado de tinta. Quiere saber qué firmó.', boton: 'Abrir la puerta',
  kusi: 'Trae el dedo morado. Antes de preguntar nada más, ofrécele una silla.',
  lead: 'Escuchaste a doña Celestina, leíste la hoja que firmaron 63 personas, encaraste a Raúl, encontraste a quien sí quería irse y deshiciste, una por una, lo que se hizo en veinte minutos.',
  fotoFin: 'assets/foto/mentora.webp',
  reflexion: '¿Alguna vez firmaste algo sin entenderlo? ¿Qué te habría ayudado a decir «espere»?',
  siguiente: { n: 13, titulo: 'Setenta y dos', dia: 'Semana 3, miércoles' },
};

export const CARTERA = [
  { id: 'hojas', p: 'Cartas firmadas en el fundo 4', j: 'Raúl · Operaciones', d: 0, e: 'Nadie sabe cuántas' },
  { id: 'fundo4', p: 'Cierre del fundo 4', j: 'Ricardo · Operaciones', d: 2, e: '90 traslados aprobados' },
  { id: 'aviso', p: 'Aviso a las cuadrillas', j: 'Mónica · Ricardo', d: 0, e: 'Mañana, en el comedor' },
  { id: 'josue', p: 'Caso de Josué Mendoza', j: 'Planillas', d: 0, e: 'Por conversar' },
  { id: 'carpeta', p: 'Requerimiento de SUNAFIL', j: 'Mónica · Legal', d: 5, e: 'Llega esta semana' },
];

export const FUTURO = {
  celestina_oida: ['Escuchaste a doña Celestina antes de pedirle papeles.', 'Contará a otras que aquí se puede preguntar.'],
  hojas_devueltas: ['Las 62 cartas se anularon y se devolvieron a cada persona.', 'El miércoles la gente llegó a la reunión con menos miedo.'],
  hojas_guardadas: ['Las cartas quedaron guardadas «por si acaso».', 'Una copia ya está en el celular de Fidel.'],
  raul_conto: ['Raúl te contó por qué lo hizo.', 'No lo justifica, pero te ayudará a trabajar con él.'],
  raul_acusado: ['Denunciaste a Raúl sin haber hablado con él.', 'Volverá a comunicarse solo por radio.'],
  josue_se_va_bien: ['Josué se fue porque él quería, con sus papeles completos.', 'Mandará noticias desde Lima.'],
  josue_atrapado: ['La salida de Josué se trabó junto con las demás.', 'Perdió el trabajo que tenía en Lima.'],
  ricardo_firme: ['Ricardo aceptó por escrito que ninguna carta vale.', 'Mañana dará la cara en el comedor.'],
};

export const CHATS = {
  grupo: { n: 'Planillas Valle Verde', sub: 'Mónica, Joel, Wendy, Yusbely y tú', c: '#2F6B3F' },
  monica: { n: 'Mónica Uribe', sub: 'Jefa de Planillas', who: 'monica' },
  raul: { n: 'Ing. Raúl Cárdenas', sub: 'Jefe de fundo', who: 'raul' },
  teresa: { n: 'Teresa Huamaní', sub: 'Caporala · cuadrilla 7', c: '#B5651D', who: 'teresa' },
  fidel: { n: 'Fidel Choque', sub: 'Supervisor · cuadrilla 12', c: '#7A3E9D' },
  josue: { n: 'Josué Mendoza', sub: 'Cosechador · fundo 4', c: '#0F766E' },
  wendy: { n: 'Wendy Paredes', sub: 'Practicante de Planillas', c: '#5B6FB5', who: 'wendy' },
};

export const WSP = [
  { chat: 'teresa', t: '05:55', de: 'Teresa', txt: 'Yo no firmé. Pero cuatro de las mías sí. Dijeron que era para el bono. ¿Qué bono, señorita?' },
  { chat: 'fidel', t: '06:30', de: 'Fidel', txt: 'Le mando foto de la hoja. Antes de que me pregunte: sí, ya la tiene mi primo, que trabaja con el sindicato de Chincha.' },
  { chat: 'monica', t: '07:10', de: 'Mónica', txt: 'Estoy en SUNAFIL hasta las 10. No dejes que nadie registre ni una baja. NI UNA.' },
  { chat: 'josue', t: '10:40', de: 'Josué', txt: 'Buenos días. Disculpe, ¿mi carta sí sirve? Es que yo sí me quiero ir.' },
  { chat: 'wendy', t: '13:05', de: 'Wendy', txt: 'Yusbely y yo ya cruzamos las 63 con el T-Registro. Nadie de baja todavía 🙌', si: 'wendy_equipo' },
  { chat: 'wendy', t: '13:05', de: 'Wendy', txt: 'Yusbely cruzó las 63 con el T-Registro. Nadie de baja. Yo ordené las carpetas.', si: 'wendy_celos' },
];

export const CORREOS = [
  { t: '08:20', de: 'Ricardo Benavides · Gerente de Operaciones', para: 'Planillas', asunto: 'Bajas del fundo 4', html: '<p>Me informa Raúl que ya hay 63 cartas. Procedan con las bajas de hoy y con el pago de los S/ 150.</p><p>Sobre las demás, seguimos con lo que conversamos ayer.<br>R. Benavides</p>' },
  { t: '15:10', de: 'Legal · Lima', para: 'Mónica Uribe; Planillas', asunto: 'RE: Cartas del fundo 4', html: '<p>Que las cartas estén firmadas no las hace válidas. Si hubo presión o la gente no sabía qué firmaba, <b>la voluntad está viciada</b> y el documento juega en contra de la empresa.</p><p>Recomendamos anularlas hoy, devolverlas con constancia y no usarlas en ninguna negociación.</p>' },
];

export const QUIZ = [
  { q: 'Una persona firma su renuncia sin saber qué era, porque le dijeron «es para el bono». ¿Vale?', ops: ['Sí, porque está firmada', 'No: faltó una voluntad libre e informada', 'Sí, si cobró el bono', 'Solo si tiene huella'], ok: 1, por: 'La firma prueba que alguien firmó, no que entendió ni que quiso.' },
  { q: 'Entre 63 cartas mal obtenidas, una persona sí quería irse. ¿Qué haces con ella?', ops: ['Usar la misma hoja', 'Anular esa hoja y recibir su propia carta, con su fecha y sus razones', 'Obligarla a quedarse', 'Esperar al final de la campaña'], ok: 1, por: 'Su decisión es válida; el documento no. Se hace de nuevo y bien.' },
  { q: 'Te piden guardar las cartas anuladas «por si acaso». ¿Cuál es el riesgo?', ops: ['Ninguno', 'Que ocupen espacio', 'Que alguien las use después y que prueben lo que la empresa hizo mal', 'Que se pierdan'], ok: 2, por: 'Un papel que «no vale» y se guarda firmado sigue siendo una amenaza.' },
  { q: '¿Qué diferencia a un mutuo disenso de una renuncia impuesta?', ops: ['El color del papel', 'Que las dos partes acuerdan libremente y por escrito, y se puede decir que no', 'El monto del bono', 'Que lo firma el jefe'], ok: 1, por: 'La Corte Suprema ha considerado nulo el convenio firmado con intimidación.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'b1', t: '05:55', ch: 'presencial', who: 'celestina', titulo: 'El dedo morado', banner: 'assets/esc/dedos.webp', lugar: 'Puerta de Planillas', show: ['personas', 'confianza'],
    body: () => `<p>Doña Celestina tiene 61 años y firma con huella. Se limpia el índice en la falda, pero la tinta no sale. «Mamita, a las cinco y media nos pusieron en fila, en lo oscuro. El joven alumbraba con su celular. Puse mi dedo. <mark class="clave">¿Qué puse?</mark>»</p><p>En quince minutos sale su cuadrilla. Alcanza para dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'dijeron', label: '¿Qué le dijeron que era?', info: '«Que era para el bono de ciento cincuenta. Que firmáramos rápido porque el bus esperaba. Yo pregunté y el joven me dijo: “Es un trámite, abuela”.»' },
      { id: 'leyeron', label: '¿Alguien se la leyó?', info: '«Nadie. Yo le dije que no sé leer. Me agarró el dedo, con cuidado, eso sí. No fue malo.» Lo repite: «No fue malo».' },
      { id: 'quiere', label: '¿Usted quiere dejar de trabajar?', info: 'Te mira como si hubieras hablado en otro idioma. «¿Dejar? Si mi nieta entra al instituto en marzo.»' },
      { id: 'copia', label: '¿Le dieron una copia?', info: '«No, mamita. El joven las guardó en una caja de uvas.» Piensa. «Una caja de las de exportación, de las bonitas.»' },
    ],
    res: picks => ({ q: null, fx: { personas: 3, confianza: 2 }, flags: ['celestina_oida'], cartera: { hojas: 'Firmadas a las 5:30, en fila y sin copia' },
      out: `${picks.includes('quiere') ? 'No quería irse. Ya con eso la hoja no puede ser una renuncia.' : 'Sales con dos piezas y te falta una: si ella quería irse. Se lo preguntas ya en la puerta. «¡No, pues!»'} Le das alcohol y papel para la tinta. Se va caminando rápido, para que no le descuenten.`,
      pro: { ok: 'Preguntaste qué pasó antes de decirle qué significaba.', risk: 'Si hubieras empezado por «usted renunció», se habría asustado y no te habría contado lo del celular.', info: 'Anota la hora, el lugar y las palabras que usaron. Es lo primero que se olvida.' }, kusi: ['triste', '«No fue malo», dijo. Dos veces.'] }),
    rules: [[BP, 'Primero los hechos, con las palabras de la persona. Después, los nombres legales.']],
    mirada: { ve: 'Doña Celestina defiende al muchacho que le agarró el dedo. Es frecuente: quien sufre un abuso suele cuidar al que lo ejecuta, sobre todo si fue amable. Esa amabilidad es real y no cambia lo que ocurrió. Registra las dos cosas.' },
  },
  {
    id: 'b2', t: '07:15', ch: 'documento', who: null, titulo: 'La hoja', banner: 'assets/esc/lupa.webp', lugar: 'Oficina de Planillas', show: ['cumplimiento', 'etica', 'calidad'],
    body: () => `<p>La foto de Fidel se ve torcida, pero se lee. Es una hoja con espacios en blanco para el nombre y el DNI. Lo demás ya venía escrito, igual para todos. <mark class="clave">Marca lo que demuestra que esto no es una renuncia</mark>.</p>`,
    type: 'flag', prompt: 'Marca las líneas con problemas.',
    doc: { t: 'Carta de renuncia voluntaria', sub: 'Fundo 4 · Formato único' },
    lines: [
      { id: 'yo', t: 'Yo, ______________, con DNI ____________, trabajador del fundo 4.' },
      { id: 'motivo', t: 'Presento mi renuncia irrevocable «por motivos estrictamente personales».', bad: 'ley', why: 'Sesenta y tres personas con el mismo motivo personal, a la misma hora. El motivo real es que se detuvo el fundo.' },
      { id: 'fecha', t: 'Fecha: viernes de la semana pasada.', bad: 'ley', why: 'Se firmó hoy. Poner otra fecha es dejar constancia de algo falso.' },
      { id: 'nada', t: 'Declaro que la empresa no me adeuda nada por ningún concepto.', bad: 'ley', why: 'Todavía ni se calculan sus pagos. Nadie puede declarar que ya los recibió.' },
      { id: 'bono', t: 'Recibo S/ 150.00 por única vez.', duda: 'Dar un monto extra no es ilegal. El problema es para qué se usó: para que nadie preguntara.' },
      { id: 'copia', t: 'Se firma en un solo ejemplar, que conserva la empresa.', bad: 'bp', why: 'Sin copia, la persona ni siquiera puede consultar qué firmó.' },
      { id: 'firma', t: 'Firma o huella del trabajador: ______________' },
    ],
    res: ({ missLey }) => ({ out: missLey ? 'Fidel te escribe: «¿Vio también la fecha?». No la habías visto. Él sí.' : 'Pones la foto junto a la hoja que tachó Ricardo ayer. Es la misma, palabra por palabra. El archivo salió antes de que ustedes entraran a la reunión.',
      cartera: { hojas: missLey ? '63 · Revisión incompleta' : '63 · Cuatro problemas identificados' }, pro: { ok: 'El documento se delata solo: mismo motivo, fecha falsa y ninguna copia.', risk: 'Fidel tiene la foto. Lo que hagas hoy se va a comparar con esa imagen.', info: 'Compara siempre cuándo se envió un documento con cuándo se aprobó.' },
      kusi: missLey ? ['preocupado', 'Se nos pasó una línea.'] : ['preocupado', 'Lo mandaron antes de preguntar.'] }),
    rules: [[LEY, 'Una carta con fecha falsa y motivo impuesto no prueba una renuncia: prueba cómo se obtuvo.'], [BP, 'Todo lo que alguien firma se entrega con copia.']],
    mirada: { ve: 'Los formatos masivos dejan huella. Una renuncia de verdad casi nunca se parece a otra: trae un apodo, una falta de ortografía o una razón. Cuando 63 cartas suenan igual, la inspectora no necesita que nadie le cuente nada.' },
  },
  {
    id: 'b3', t: '08:40', ch: 'presencial', who: 'raul', titulo: 'La caja de uvas', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Camioneta de Raúl · Fundo 4', show: ['etica', 'confianza', 'cumplimiento'],
    body: () => `<p>La caja está en el asiento de atrás, bajo una casaca. Raúl no la esconde. «Ricardo me mandó el archivo el domingo. Usted dirá lo que quiera, pero yo les conseguí el bono. Iban a salir sin nada.»</p><p>Baja el volumen de la radio, y eso no lo hace nunca. «<mark class="clave">Yo firmé una igual en el 2009, en una esparraguera. A mí no me dieron ni para el pasaje.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que lamentas lo del 2009, que por eso mismo él sabe lo que firmaron, y pedirle la caja y que vaya contigo a devolverlas.',
        res: { q: 'buena', fx: { etica: 5, confianza: 2, cumplimiento: 2 }, rel: { raul: 0 }, flags: ['raul_conto'], cartera: { hojas: '63 cartas en Planillas' },
          out: 'Raúl te da la caja. A devolverlas, no va. «Eso no me lo pida.» Tiene la mandíbula apretada. «¿Sabe qué es lo peor? Que a mí también me agarraron rápido, para que no preguntara.» Sube el volumen de la radio. La conversación terminó.',
          pro: { ok: 'Le mostraste la contradicción sin humillarlo.', risk: 'No salió arrepentido ni convertido. La gente casi nunca cambia en una conversación.', info: 'Anota que entregó las 63 cartas y a qué hora. Eso también cuenta a su favor.' }, kusi: ['pensando', 'Le hizo a otros lo que le hicieron a él. Y creía que mejoraba.'] } },
      { id: 'b', label: 'Tomar foto de la caja, volver a la oficina y pedirle a Mónica que lo reporte: no se negocia con quien hace esto.',
        res: { q: 'riesgosa', fx: { etica: 1, confianza: -4 }, rel: { raul: -1 }, flags: ['raul_acusado'], cartera: { hojas: 'La caja sigue en la camioneta' },
          out: 'Cuando Mónica llama, a las diez, la camioneta ya está en el fundo 2 con la caja adentro. Pasas dos horas buscándola. Raúl te habla con monosílabos el resto del día.',
          pro: { ok: 'Viste que era grave.', risk: 'Lo urgente era recuperar las cartas. El reporte podía esperar una hora.' }, kusi: ['preocupado', 'La caja se fue con él.'] } },
      { id: 'c', label: 'Pedirle la caja diciendo que Ricardo la necesita, sin entrar en discusiones.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, etica: -2 }, flags: [], cartera: { hojas: '63 cartas en Planillas' },
          out: 'Te la da sin preguntar. En la tarde se entera de que no era para Ricardo. «Para eso me hubiera dicho la verdad», te dice por radio, en el canal abierto. Lo escuchan todos los fundos.',
          pro: { ok: 'Recuperaste las cartas rápido.', risk: 'Usaste con Raúl lo mismo que él usó con la gente: no decir para qué era.' }, kusi: ['pensando', 'Funcionó. No me gustó cómo.'] } },
    ],
    rules: [[BP, 'Primero recupera los documentos. Después se conversan las responsabilidades.']],
    mirada: { ve: 'Raúl no es un hipócrita que olvidó su historia. La recuerda muy bien, y aprendió la lección equivocada: que el problema fue que no le pagaron, y no que no le preguntaron. Por eso está orgulloso del bono. Entender a alguien no es darle la razón. Sirve para saber qué decirle.', visual: { tipo: 'cambio', titulo: 'Lo que aprendió y lo que faltó', pares: [['«Me botaron sin un sol»', 'Entonces les consigo un bono'], ['«Me apuraron para firmar»', 'Entonces… los apuró también'], ['«Nadie me explicó»', 'Aquí estaba la lección']] } },
  },
  {
    id: 'b4', t: '11:00', ch: 'llamada', who: null, titulo: 'Sesenta y dos y uno', banner: 'assets/foto/llamada.webp', lugar: 'Oficina de Planillas', show: ['personas', 'cumplimiento', 'calidad'],
    body: () => `<p>Wendy lee los nombres, Yusbely los marca y tú llamas. La pregunta es la misma para todos: «¿Usted quiere dejar de trabajar aquí?». Van sesenta veces «no». <mark class="clave">Las últimas llamadas son distintas</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Eusebio Cahuana', 'Once campañas', '¿Renunciar yo? Si estoy techando mi casa, señorita. No me haga esas bromas.'],
      ['Josué Mendoza', 'Cosechador · carné de extranjería', 'Yo sí me quiero ir. Mi hermano me consiguió en un almacén de Lima, con contrato. Empiezo el lunes. Iba a renunciar igual, pero no así, en lo oscuro.'],
      ['Mujer que contesta por Rosa Ccahuana', 'Voz de su suegra', 'Ella no está. ¿Qué bono? Aquí no trajo ningún bono. ¿Cuánto era?'],
    ],
    prompt: 'Josué sí quiere irse. ¿Qué haces con su carta?',
    choices: [
      { id: 'a', label: 'Anularla como las demás y pedirle que escriba la suya hoy, con su fecha y su pedido de salir el viernes.',
        res: { q: 'buena', fx: { cumplimiento: 4, personas: 3 }, flags: ['josue_se_va_bien'], cartera: { josue: 'Renuncia propia, sale el viernes' },
          out: 'Josué viene en su refrigerio y escribe tres líneas a mano. Tarda, porque quiere que quede sin borrones. «¿Puedo poner gracias?» Puede. A la suegra de Rosa no le dices nada del bono: le pides que Rosa te llame.',
          pro: { ok: 'Separaste su decisión, que era buena, de un documento que no lo era.', risk: 'Es una hora más de trabajo para llegar al mismo resultado. Vale la pena.', info: 'Revisa que pida la exoneración de los 30 días. Si no, no llega al lunes.' }, kusi: ['feliz', '¡Se va porque quiere! Eso también pasa.'] } },
      { id: 'b', label: 'Usar la que ya firmó: es lo que él quiere y le ahorras el trámite.',
        res: { q: 'riesgosa', fx: { cumplimiento: -3, calidad: -2 }, flags: ['josue_se_va_bien'], cartera: { josue: 'Sale con la carta de la caja' },
          out: 'A Josué le da igual. Pero en la carpeta quedan 62 cartas anuladas por ilegales y una idéntica que la empresa sí usó. Legal te llama: «¿Cómo explico esto?».',
          pro: { ok: 'Quisiste ahorrarle una vuelta.', risk: 'Si la hoja es nula para 62, no puede ser buena para uno. Además, tiene fecha falsa.' }, kusi: ['pensando', 'La hoja mala no se vuelve buena.'] } },
      { id: 'c', label: 'Pedirle que espere: hasta que se aclare lo de las cartas, no se mueve nadie.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, personas: -4 }, flags: ['josue_atrapado'], cartera: { josue: 'Detenido hasta nuevo aviso' },
          out: '«¿Hasta cuándo?», pregunta Josué. No lo sabes. En Lima no lo van a esperar. Por protegerlos a todos, lo dejaste atrapado a él.',
          pro: { ok: 'Fuiste prudente con el conjunto.', risk: 'Una regla general aplicada sin mirar puede quitarle a alguien justo lo que quería.' }, kusi: ['triste', 'Él era el único que sí quería.'] } },
    ],
    rules: [[LEY, 'La renuncia se presenta por escrito y puede pedir la exoneración del aviso de 30 días (D.S. 003-97-TR, art. 18).'], [BP, 'No comentes montos ni pagos con familiares. Solo con la persona.']],
    mirada: { ve: 'Cuando hay un abuso en grupo, es fácil tratar a todos como víctimas iguales. Josué lo era por la forma, y no por el fondo. Preguntar uno por uno es lento y es lo único que permite descubrirlo. La suegra de Rosa te mostró algo más: un dato suelto por teléfono puede crear un problema en una casa.' },
  },
  {
    id: 'b5', t: '13:40', ch: 'sistema', who: null, titulo: 'Deshacer', banner: 'assets/esc/planilla.webp', lugar: 'Oficina de Planillas', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: () => `<p>Firmarlas tomó veinte minutos. Deshacerlas bien tomará toda la tarde. Yusbely propone romperlas y ya. <mark class="clave">Wendy, bajito, pregunta en qué orden se hace para que mañana nadie dude</mark>. Es una gran pregunta.</p>`,
    type: 'secuencia', prompt: 'Ordena los pasos. Usa las flechas.', boton: 'Empezar',
    items: [
      { id: 'bloq', t: 'Confirmar que no se registró ninguna baja y bloquear las que estén en cola', por: 'Lo primero es que el daño no avance.' },
      { id: 'cont', t: 'Contar y numerar las 63 cartas', por: 'Así se sabe si falta alguna antes de devolverlas.' },
      { id: 'anul', t: 'Obtener la anulación por escrito, firmada por Gerencia', por: 'Tu palabra tranquiliza. La firma de Gerencia protege.' },
      { id: 'dev', t: 'Devolver a cada persona su original, explicarle qué era y darle la nota de anulación', por: 'Uno por uno y en voz alta para quien no lee.' },
      { id: 'reg', t: 'Dejar un informe con lo que pasó y qué cambiará', por: 'Se escribe al final, cuando ya se sabe todo.' },
    ],
    res: (bien, total) => { const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -2, calidad: q === 'buena' ? 3 : 0, tiempo: -1 }, cartera: { hojas: 'Numeradas. Falta la firma de Gerencia' },
        out: q === 'buena' ? 'Al numerarlas aparece un hueco: hay 62. La que falta es la de Eusebio. Estaba pegada al fondo de la caja, con jugo de uva. Si las rompían, nadie lo habría sabido.' : 'A mitad de camino, Wendy pregunta: «¿Y si falta una?». Nadie las había contado. Empiezan otra vez.',
        pro: { ok: 'Frenar, contar, anular, devolver y registrar.', risk: 'Romper papeles se siente como justicia y borra la prueba de que se corrigió.', info: 'Saca copia de cada carta anulada para el informe y guárdala con Legal, no en el fundo.' }, kusi: [q === 'buena' ? 'animo' : 'pensando', q === 'buena' ? '¡Contar sirvió! Y la pregunta fue de Wendy.' : 'Primero se cuenta. Anotado.'] }; },
    rules: [[BP, 'Un error no se borra: se detiene, se corrige y se deja escrito.']],
    mirada: { ve: 'Deshacer algo mal hecho exige más cuidado que hacerlo bien a la primera. Fíjate en quién encontró el orden: la practicante que ayer se sentía de más. Muchas veces, la persona que se equivocó antes es la que mejor pregunta.', visual: { tipo: 'flujo', pasos: ['Frenar', 'Contar', 'Anular', 'Devolver', 'Registrar'] } },
  },
  {
    id: 'b6', t: '15:30', ch: 'llamada', who: 'ricardo', titulo: '«Por si acaso»', banner: 'assets/foto/supervisa.webp', show: ['etica', 'cumplimiento', 'confianza'],
    body: () => `<p>Ricardo ya leyó a Legal. Por el teléfono se oye que camina. «De acuerdo, no las usamos. Se me adelantaron en el fundo.» No dice quién mandó el archivo el domingo.</p><p>«Pero no las devuelvan todavía. <mark class="clave">Guárdenlas, por si acaso.</mark> Mañana hay una negociación con esa gente y quiero tener algo en la mano.»</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Decirle que se devuelven hoy, que Legal pide no usarlas en ninguna negociación, y mandarle la nota de anulación para que la firme él.',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 3, confianza: -1 }, rel: { ricardo: -1, monica: 1 }, flags: ['hojas_devueltas', 'ricardo_firme'], cartera: { hojas: 'Anuladas con firma de Gerencia' },
          out: 'Silencio largo. «Usted sabe que su contrato también es de campaña», dice. No suena a amenaza. Suena a que él también lo está pensando. A las 16:05 llega la nota firmada. No trae saludo.',
          pro: { ok: 'Diste la razón, el respaldo y el papel listo para firmar.', risk: 'Tuvo un costo para ti y no vamos a fingir que no. Cuéntale a Mónica esa frase hoy mismo.', info: 'Cuando alguien menciona tu contrato en medio de un pedido, escríbelo con fecha y hora.' }, kusi: ['pensando', 'Lo de tu contrato… eso también lo oí yo.'] } },
      { id: 'b', label: 'Guardarlas bajo llave en Planillas, sin usarlas: así cumples con él y proteges a la gente.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -3 }, rel: { ricardo: 1 }, flags: ['hojas_guardadas'], cartera: { hojas: 'Guardadas «por si acaso»' },
          out: 'La caja queda en tu armario. A las cinco, doña Celestina pregunta en la ventanilla si ya le van a dar su papel. Le dices que mañana. Mañana hay una reunión y ella irá con miedo.',
          pro: { ok: 'Buscaste un punto medio.', risk: 'No hay punto medio: mientras exista la hoja firmada, la gente negocia con una mano atada.' }, kusi: ['triste', 'Está en tu armario. La tinta, en su dedo.'] } },
      { id: 'c', label: 'Pedirle que lo converse con Mónica: es una decisión que te supera.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, confianza: -1 }, rel: { monica: 0 }, flags: ['hojas_devueltas'], cartera: { hojas: 'Se devuelven, sin firma de Gerencia' },
          out: 'Mónica lo llama y las cartas se devuelven a las seis, con la luz ya cayendo. Doce personas se fueron en el primer bus sin la suya. Mañana preguntarán.',
          pro: { ok: 'Escalar es correcto cuando algo te sobrepasa.', risk: 'Ya tenías el correo de Legal. Podías responder tú y avisarle a Mónica.' }, kusi: ['pensando', 'Se logró. Doce esperan hasta mañana.'] } },
    ],
    rules: [[LEY, 'Un acuerdo de salida obtenido con intimidación puede ser declarado nulo (Cas. Lab. 19047-2021 Lima).'], [BP, 'Un documento anulado no se guarda como carta de negociación.']],
    mirada: { ve: 'Ricardo aceptó la ley y pidió conservar la ventaja. Es un movimiento muy común: ceder en lo escrito y mantener la presión. Aquí tu posición es frágil de verdad, porque tu contrato también tiene fecha. Por eso conviene no estar sola: Legal por escrito, tu jefa al tanto y el papel ya redactado.', visual: { tipo: 'matriz', x: 'Protege a la gente', y: 'Te protege a ti', cuadrantes: ['Obedeces y callas', 'Con respaldo', 'Improvisas', 'Sola y con razón'], items: [['Guardarlas', .15, .4], ['Negarte de palabra', .8, .2], ['Con Legal y Mónica en copia', .85, .85]] } },
  },
  {
    id: 'b7', t: '17:15', ch: 'whatsapp', who: null, titulo: 'Un audio de cuarenta segundos', banner: 'assets/foto2/caminan.webp', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Muchas de las que firmaron no leen, o leen poco. Teresa te da una idea: «Mándeme un audio, señorita. Yo lo pongo en el parlante del bus».</p><p>Grabas junto a la ventana, con el viento de la tarde. <mark class="clave">Tienes cuarenta segundos</mark>.</p>`,
    type: 'compose', enviaA: 'teresa', para: 'Para: Teresa y las demás caporalas', boton: 'Enviar el audio', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué pasó', ops: [
        { id: 'q1', t: 'La hoja que firmaron hoy en la mañana decía «renuncia». No debió entregarse así. Ya no vale.', ok: true, por: 'Dice la palabra, asume la falta y aclara el efecto.' },
        { id: 'q2', t: 'Hubo una confusión con unos documentos que ya fue solucionada.', ok: false, por: '¿Qué documentos? Quien no sabía qué firmó sigue sin saberlo.' }] },
      { id: 'trabajo', t: 'Qué pasa con su trabajo', ops: [
        { id: 't1', t: 'Mañana trabajan igual que hoy. Nadie está de baja.', ok: true, por: 'Es lo que más les preocupa esta noche.' },
        { id: 't2', t: 'Sus puestos están garantizados.', ok: false, por: 'No es cierto y mañana se sabrá.' }] },
      { id: 'sigue', t: 'Qué viene', ops: [
        { id: 's1', t: 'Mañana, a las once y media, en el comedor, la empresa explicará qué pasará con el fundo 4. Lleven sus preguntas.', ok: true, por: 'Hora, lugar y permiso para preguntar.' },
        { id: 's2', t: 'Pronto tendrán novedades del fundo 4.', ok: false, por: 'Esta noche nadie dormiría pensando en qué novedades.' }] },
    ],
    res: sel => { const b = ['q1', 't1', 's1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'buena' ? 2 : 0 }, cartera: { aviso: 'Mañana, 11:30, con Ricardo' },
        out: q === 'buena' ? 'A las 17:50 Teresa te manda un audio de vuelta. Se oye el motor, tu propia voz en el parlante y después un silencio. Alguien dice algo en quechua y el bus se ríe. «Dicen que habla usted muy serio, señorita.»' : 'Teresa responde: «Lo puse dos veces. Me preguntan si entonces renunciaron o no».',
        pro: { ok: 'Frases cortas, sin siglas, que se entienden con ruido de motor.', risk: 'Lo que grabas viaja. Di solo lo que sostendrías delante de una inspectora.', info: 'Pide que te cuenten qué entendieron. Es la única prueba de que funcionó.' }, kusi: [q === 'buena' ? 'feliz' : 'pensando', q === 'buena' ? 'Se rieron en el bus. Hoy eso vale mucho.' : '¿Renunciaron o no? Dilo así de claro.'] }; },
    rules: [[BP, 'Nombra las cosas: si decía «renuncia», di «renuncia».']],
    mirada: { ve: 'Comunicar no siempre es escribir. En este fundo, el medio más eficaz es el parlante de un bus, y quien le da credibilidad es Teresa. Elegir el canal que usa la gente es parte del respeto. Y sonar un poco serio no le hace daño a nadie.' },
  },
];

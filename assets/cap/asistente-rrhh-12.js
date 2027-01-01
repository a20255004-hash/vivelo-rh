// Asistente de RR.HH. · Capítulo 12 · «La primera boleta» · Semana 3, martes, día de pago.
// Hilo: 45 personas abren su boleta. Hay un descuento que nadie autorizó, hijos que nadie preguntó y un nombre leído en voz alta.
// Normas citadas:
// - RMV: S/ 1,230 desde el 1 de octubre de 2026 (D.S. 015-2026-TR), según la guía del proyecto. Asignación familiar: 10 % de la RMV = S/ 123 (Ley 25129, Ley 31600), si se acredita.
//   https://elperuano.pe/noticia/287527-tienes-hijos-revisa-si-te-corresponde-asignacion-familiar-y-exigela-hoy-en-planilla
// - Boleta: se entrega a más tardar el tercer día hábil siguiente a la fecha de pago (D.S. 001-98-TR, art. 19).
//   https://lpderecho.pe/normas-reglamentarias-empleador-planillas-pago-decreto-supremo-001-98-tr/

export const CAP = {
  n: 12, titulo: 'La primera boleta', dia: 'Semana 3, martes', foto: 'assets/foto2/callcenter.webp',
  lugar: 'Supermercados Norte · Tienda 13, Castilla',
  inicio: '07:30', fin: '18:40', cierreHora: '18:20',
  apertura: 'Martes, fin de mes. Hoy cuarenta y cinco personas reciben su primer sueldo de la tienda 13. Para once de ellas es el primero de su vida. A las 7:31 suena tu celular.', boton: 'Contestar',
  kusi: 'Siete y treinta y uno. ¡Un minuto les duró!',
  lead: 'Encontraste un descuento que nadie había autorizado, le explicaste a una madre un derecho que tu propia ficha no preguntaba y detuviste una lectura de nombres que estaba haciendo daño.',
  reflexion: '¿Qué hiciste con tu primer sueldo? ¿Alguien te explicó lo que decía la boleta?',
  siguiente: { n: 13, titulo: 'Elena no vino', dia: 'Semana 3, miércoles' },
};

export const CARTERA = [
  { id: 'planilla', p: 'Primera planilla de la tienda 13', j: 'César', d: 0, e: 'Depositada hoy a las 7:30' },
  { id: 'descuento', p: '«Otros descuentos»', j: 'Finanzas', d: 0, e: 'Nadie lo explicó' },
  { id: 'familia', p: 'Asignación familiar', j: 'César · tú', d: 3, e: 'Sin información' },
  { id: 'sunafil', p: 'Inspección', j: 'Betty', d: 5, e: 'Observación por cuatro cargos' },
  { id: 'rotacion', p: 'Faltas de la tienda 13', j: 'Wilmer', d: 0, e: 'Elena, tercer día' },
];

export const FUTURO = {
  descuento_devuelto: ['Encontraste el descuento de S/ 15 y se devolvió.', 'Finanzas pidió una reunión.'],
  descuento_tapado: ['Dijiste que los S/ 15 eran un error del sistema.', 'El próximo mes volverán a aparecer.'],
  asignacion_abierta: ['Abriste la asignación familiar para todos, no solo para quien preguntó.', 'Diecinueve personas entregaron documentos.'],
  asignacion_callada: ['Resolviste la asignación familiar solo para quien reclamó.', 'Los demás no saben que existe.'],
  boletas_reservadas: ['Las boletas se entregan en privado y en sobre.', 'Wilmer compró los sobres.'],
  valentina_expuesta: ['El nombre del DNI de Valentina se leyó delante de todos.', 'Al día siguiente pidió cambiar de turno.'],
  valentina_cuidada: ['Cortaste la lectura de boletas antes de que llegara a Valentina.', 'Ella vio lo que hiciste.'],
  tu_pago: ['César te preguntó si te había llegado el sueldo.', 'No lo habías mirado.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Supermercados Norte', sub: 'Betty, César y tú', c: '#2F6B3F' },
  betty: { n: 'Betty Seminario', sub: 'Jefa de RR.HH.', who: 'betty' },
  cesar: { n: 'César Chunga', sub: 'Analista de Planillas', who: 'cesar' },
  wilmer: { n: 'Wilmer Sosa', sub: 'Jefe de la tienda 13', who: 'wilmer' },
  yorgelis: { n: 'Yorgelis Pérez', sub: 'Cajera', c: '#B0563A', who: 'yorgelis' },
  valentina: { n: 'Valentina', sub: 'Reponedora', c: '#8A3B6B', who: 'valentina' },
  equipo: { n: 'Tienda 13 · Equipo', sub: '45 participantes', c: '#7A5C1E' },
};

export const WSP = [
  { chat: 'equipo', t: '07:31', de: 'Jhonatan', txt: 'GENTEEEE YA CAYÓ 🎉 Mi primer sueldo. Oigan, ¿qué es «Otros dsctos 15.00»?' },
  { chat: 'grupo', t: '07:45', de: 'César', txt: 'Yo no puse ningún «otros descuentos». Lo juro por mi café.' },
  { chat: 'wilmer', t: '10:20', de: 'Wilmer', txt: 'Ya llegaron las boletas impresas. Las reparto yo en el comedor, rapidito. Así ahorramos tiempo.' },
  { chat: 'equipo', t: '13:10', de: 'Karina', txt: 'Le compré una licuadora a mi mamá 💚 Lloró. Yo también. El señor de la tienda también.' },
  { chat: 'betty', t: '16:00', de: 'Betty', txt: 'Maribel me devolvió la llamada. Estoy bien. Mañana te cuento.', si: 'betty_12' },
];

export const CORREOS = [
  { t: '08:05', de: 'Finanzas', para: 'Planillas; RR.HH.', asunto: 'RE: Otros descuentos', html: '<p>Estimados: se aplicó el cargo de S/ 15 por <b>garantía de credencial</b>, conforme a lo conversado en la apertura. Se cargó directamente en el archivo del banco para no demorar a Planillas.</p><p>Quedamos atentos.</p>' },
];

export const QUIZ = [
  { q: 'Finanzas descontó S/ 15 por «garantía de credencial» sin avisar. ¿Qué corresponde?', ops: ['Explicar que es poco', 'Devolverlo: no había autorización ni base para descontarlo', 'Descontar la mitad', 'Esperar a que alguien reclame'], ok: 1, por: 'El sueldo no se toca sin base legal o autorización de la persona. El monto no cambia eso.' },
  { q: '¿Quién puede recibir la asignación familiar?', ops: ['Solo quien la pide el primer día', 'Quien acredita uno o más hijos menores a su cargo, según los requisitos de ley', 'Solo las madres', 'Solo quien tiene más de dos hijos'], ok: 1, por: 'Equivale al 10 % de la remuneración mínima. Hay que acreditarlo, y para eso primero hay que saber que existe.' },
  { q: '¿Cuándo se entrega la boleta de pago?', ops: ['Cuando el trabajador la pida', 'A más tardar el tercer día hábil después del pago', 'Una vez al año', 'El día 15'], ok: 1, por: 'D.S. 001-98-TR, art. 19. Y se entrega solo a su dueño.' },
  { q: 'El jefe de tienda reparte boletas abiertas y lee los nombres en voz alta. ¿Cuál es el problema?', ops: ['Que demora', 'Que expone sueldos y datos personales delante de todos', 'Que gasta papel', 'Ninguno'], ok: 1, por: 'La boleta dice cuánto gana, si tiene hijos, si tiene descuentos y qué nombre figura en su DNI.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'b1', t: '07:50', ch: 'documento', who: 'cesar', titulo: 'Quince soles', banner: 'assets/esc/lupa.webp', lugar: 'Oficina de Planillas', show: ['calidad', 'cumplimiento', 'personas'],
    body: () => `<p>César imprimió la boleta de don Santos y la pegó en la pared, como un cartel de «se busca». «Mírala tú», dice. «Yo ya no la veo de tanto verla.»</p><p>Don Santos trabaja de noche, tiene un sueldo mensual de S/ 1,660.50 y se quedó dos horas extra el día de la apertura. <mark class="clave">Busca lo que está mal</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que hay que corregir.',
    doc: { t: 'Boleta de pago', sub: 'Santos Chero · reponedor · turno noche' },
    lines: [
      { id: 'basico', t: 'Remuneración de los días trabajados: la mínima más 35 % por turno noche.' },
      { id: 'extra', t: 'Horas extra de la apertura: 2, con sobretasa.' },
      { id: 'otros', t: 'Otros descuentos: S/ 15.00.', bad: 'ley', why: 'Sin nombre, sin base y sin autorización. Es la idea de las credenciales que se frenó hace dos semanas. Entró por otra puerta.' },
      { id: 'pension', t: 'Aporte al sistema de pensiones.' },
      { id: 'hijos', t: 'Hijos: «no declaró». Asignación familiar: 0.', bad: 'bp', why: 'No declaró porque nadie le preguntó ni le explicó. Hay que averiguarlo con él, no suponerlo.' },
      { id: 'ingreso', t: 'Fecha de ingreso: un día antes de la apertura.', duda: 'Coincide con su contrato y con el reloj. Está bien.' },
      { id: 'neto', t: 'Neto a pagar, depositado hoy.' },
    ],
    res: ({ missLey }) => ({ cartera: { descuento: 'S/ 15 a 45 personas, sin autorización' },
      out: missLey ? 'César señala la línea con la cuchara del café. «Cuarenta y cinco por quince», dice. «Seiscientos setenta y cinco soles que nadie firmó.»' : 'César hace la cuenta en el borde del vaso: 45 por 15, <b>S/ 675</b>. «Lo cargaron directo en el archivo del banco», dice, muy bajito. En once años, nunca había levantado la voz. Tampoco ahora. Solo deja el café a medias, y eso da más miedo.',
      pro: { ok: 'Viste que una idea rechazada puede volver con otro nombre.', risk: 'El archivo del banco lo puede modificar alguien sin que Planillas se entere. Eso es más serio que los S/ 15.', info: 'Pide que nadie cambie ese archivo después del visto bueno de César.' },
      kusi: missLey ? ['pensando', 'Quince, cuarenta y cinco veces.'] : ['preocupado', 'Dejó el café a medias. Uy.'] }),
    rules: [[LEY, 'No se descuenta nada del sueldo sin una base legal, un mandato judicial o la autorización de la persona.'], [BP, 'Un «otros» en una boleta siempre se abre.']],
    mirada: { ve: 'Finanzas no cree haber hecho nada malo: «conforme a lo conversado». Conversado con quién, no dice. En las empresas, las ideas descartadas no mueren. Esperan a que nadie mire y reaparecen con un nombre más amable. «Garantía» suena mejor que «multa», y cuesta lo mismo.' },
  },
  {
    id: 'b2', t: '08:40', ch: 'llamada', who: null, titulo: '¿Qué les decimos?', banner: 'assets/foto/llamada.webp', show: ['cumplimiento', 'etica', 'confianza'],
    body: () => `<p>El grupo de la tienda arde con amabilidad. Nadie está furioso. Todos están contando. Para Jhonatan, quince soles son el pasaje de tres días.</p><p><mark class="clave">Haces tres llamadas antes de escribir una sola palabra</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Jefa de Finanzas', 'Oficina central', 'Ay, pero si es una garantía. Se les devuelve cuando se vayan, si devuelven la credencial. Diles que fue un ajuste del sistema y el próximo mes lo vemos.'],
      ['César Chunga', 'Planillas', 'Devolverlo hoy son cuarenta y cinco transferencias a mano. Me quedo hasta tarde. Las hago. Pero no me pidas que le ponga «error de sistema», que el sistema soy yo.'],
      ['Betty Seminario', 'Jefa de RR.HH.', 'Ayer le tuve que explicar a un inspector por qué faltaban cuatro firmas. No quiero explicarle hoy un descuento. Decide tú y me avisas. Confío.'],
    ],
    prompt: '¿Qué haces con los S/ 15?',
    choices: [
      { id: 'a', label: 'Pedir la devolución hoy, llamarlo por su nombre (un descuento que no debió hacerse) y ayudar a César con las 45 transferencias.',
        res: { q: 'buena', fx: { cumplimiento: 5, etica: 4, confianza: 2, tiempo: -3 }, flags: ['descuento_devuelto'], cartera: { descuento: 'Se devuelve hoy' },
          out: 'Finanzas cuelga con un «como gusten» que se va a acordar de ti. César y tú dictan números de cuenta hasta las once. En la transferencia 30 te equivocas de dígito y él te ataja la mano sin mirar. «Por eso se hace de a dos», dice.',
          pro: { ok: 'Devolviste la plata y también la verdad.', risk: 'Perdiste media mañana y ganaste una enemiga en Finanzas. Necesitas hablar con ella antes de fin de mes.', info: 'Pide por escrito que ese cargo no vuelva a aplicarse.' }, kusi: ['celebra', '¡Cuarenta y cinco, a mano! Qué equipo.'] } },
      { id: 'b', label: 'Decir que fue un error del sistema y que se corregirá el próximo mes, para no dejar mal a Finanzas.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: -3, cumplimiento: -3 }, flags: ['descuento_tapado'], cartera: { descuento: 'Pendiente para el próximo mes' },
          out: 'El grupo lo acepta con pulgares. César no pone pulgar. Te manda un mensaje aparte: «El sistema no se equivocó». Solo eso. Te pesa más que un reclamo.',
          pro: { ok: 'Evitaste un pleito entre áreas.', risk: 'Le echaste la culpa a la única persona que lo había hecho bien.' }, kusi: ['triste', '«El sistema soy yo», dijo César.'] } },
      { id: 'c', label: 'Devolverlo solo a quienes reclamen: la mayoría no lo ha notado.',
        res: { q: 'riesgosa', fx: { etica: -5, cumplimiento: -4, tiempo: 2 }, flags: ['descuento_tapado'], cartera: { descuento: 'Devuelto a once personas' },
          out: 'Reclaman once, los que leen su boleta. Don Santos no reclama: no leyó la línea. Te acuerdas de cuando se acercó con la evaluación en blanco, a decirte bajito que leía poquito.',
          pro: { ok: 'Resolviste rápido lo visible.', risk: 'Le cobraste más a quien menos podía darse cuenta.' }, kusi: ['triste', 'Don Santos no reclamó. Claro.'] } },
    ],
    rules: [[BP, 'Un error que afectó a todos se corrige para todos, hayan reclamado o no.']],
    mirada: { ve: 'Corregir solo a quien reclama parece práctico. Es un impuesto para los que confían, los que no leen y los que tienen miedo de preguntar. Si quieres saber qué tan justa es un área de RR.HH., no mires cómo trata al que reclama. Mira qué hace por el que no se dio cuenta.', visual: { tipo: 'embudo', titulo: 'Quién habría recuperado su plata', niveles: [['Con descuento', 45], ['Lo notaron', 19], ['Reclamaron', 11]] } },
  },
  {
    id: 'b3', t: '10:50', ch: 'presencial', who: 'wilmer', titulo: 'Las boletas en voz alta', banner: 'assets/foto2/presentacion.webp', lugar: 'Comedor de la tienda 13', show: ['personas', 'etica', 'confianza'],
    body: (n, F) => `<p>Llegas al comedor con las boletas a medio repartir. Wilmer está subido en una banca y las lee una por una, feliz, como si entregara premios. «¡Kevin Chunga! ¡Quinientos y pico, y eso que recién empieza! ¡Invita, pues!» La gente se ríe.</p><p>Te fijas en la pila. Faltan seis. ${F.has('credencial_nombre') ? 'En la pared, la credencial dice «Valentina». En la boleta que sigue, no.' : 'La que sigue tiene el nombre que figura en el DNI de Valentina.'} <mark class="clave">Ella está junto al microondas y ya lo sabe</mark>.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Acercarte sonriendo, pedirle la pila «para firmar los cargos» y seguir tú, persona por persona y con la hoja doblada. Con Wilmer hablas después.',
        res: { q: 'buena', fx: { personas: 5, etica: 3, confianza: 2 }, flags: ['valentina_cuidada', 'boletas_reservadas'], cartera: { planilla: 'Boletas entregadas en privado' },
          out: 'Wilmer te da la pila encantado: le habías quitado un trabajo. Le entregas la suya a Valentina doblada en cuatro. No dice nada. Se la guarda en el zapato, no sabes por qué. Después, en el almacén, le explicas a Wilmer. Se pone serio. «Yo pensé que los alegraba.» Se queda pensando. «A mí nunca me leyeron un sueldo bueno en voz alta.»',
          pro: { ok: 'Paraste el daño sin crear otro espectáculo.', risk: 'Ya se habían leído 39 sueldos. Hay que decirle al equipo que no volverá a pasar.', info: 'La entrega digital con acuerdo de cada persona evita esto. Consúltalo con César.' }, kusi: ['feliz', 'Doblada en cuatro. Nadie lo notó.'] } },
      { id: 'b', label: 'Decirle desde la puerta: «Wilmer, eso no se puede, es información confidencial».',
        res: { q: 'aceptable', fx: { etica: 2, personas: -2, confianza: -1 }, flags: ['valentina_expuesta', 'boletas_reservadas'], cartera: { planilla: 'Entrega interrumpida' },
          out: 'Tienes toda la razón. El comedor se queda mudo y todos miran la hoja que Wilmer tiene en la mano, a ver qué tiene de confidencial. El que está a su lado la lee. Se oye una risita. Valentina sale por la puerta del almacén.',
          pro: { ok: 'Detuviste la lectura.', risk: 'Señalaste justo el papel que había que esconder.' }, kusi: ['triste', 'Todos miraron la hoja.'] } },
      { id: 'c', label: 'Dejar que termine: faltan seis, todos están contentos y cortarlo sería aguar la fiesta.',
        res: { q: 'riesgosa', fx: { personas: -6, etica: -4 }, flags: ['valentina_expuesta'], cartera: { planilla: 'Boletas leídas en público' },
          out: 'Wilmer lee el nombre. Nadie responde. Lo repite, más fuerte: «¿No vino?». «Sí vino», dice Valentina, y cruza el comedor a recogerla. Son ocho pasos. Los cuentas. En la tarde pide que la cambien al turno noche, «porque hay menos gente».',
          pro: { ok: 'No quisiste arruinar un buen momento.', risk: 'Era un buen momento para casi todos.' }, kusi: ['triste', 'Ocho pasos.'] } },
    ],
    rules: [[BP, 'La boleta se entrega a su dueño, cerrada y sin comentarios.'], [LEY, 'El sueldo y los datos de identidad son datos personales: se usan solo para su finalidad (Ley 29733).']],
    mirada: { ve: 'Wilmer no fue cruel. Fue alegre, y eso hacía más difícil pararlo. Hace dos semanas gritaba; hoy quiso hacer una fiesta y volvió a lastimar. Aprender a tratar bien a la gente no es pasar del grito a la broma. Es preguntarse, antes de abrir la boca, a quién le toca esto.', visual: { tipo: 'linea', titulo: 'Lo que dice una boleta', hitos: [['Un sueldo', 'Cuánto gana y cuánto debe'], ['Un «0» en hijos', 'Algo que quizá no quiere contar'], ['Un nombre', 'Otro, distinto del que usa']] } },
  },
  {
    id: 'b4', t: '12:30', ch: 'presencial', who: 'yorgelis', titulo: 'Una casilla que no estaba', banner: 'assets/foto/entrevista.webp', lugar: 'Oficina provisional', show: ['cumplimiento', 'personas', 'calidad'],
    body: () => `<p>Yorgelis trae la boleta subrayada. «Aquí dice “asignación familiar: 0”. Yo tengo dos. Los dejo en el colegio todos los días, usted sabe.» Lo sabes. Lo sabe toda la tienda desde que se desmayó.</p><p>Revisas tu ficha de ingreso. <mark class="clave">La que hiciste tú, el primer día, no tiene esa casilla</mark>. La quitaste para no pedir datos de más. Nadie puso una nota que dijera: «Si tiene hijos, avísenos».</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Reconocerle que la ficha fue tuya y que debió explicarlo, pedirle los documentos de sus hijos hoy y avisar del beneficio a los 45, no solo a ella.',
        res: { q: 'buena', fx: { cumplimiento: 4, personas: 4, confianza: 2, tiempo: -2 }, flags: ['asignacion_abierta'], cartera: { familia: 'Aviso a los 45. Documentos hasta el viernes' },
          out: '«¿Y lo de este mes?», pregunta Yorgelis, que nunca pregunta a medias. Le dices la verdad: lo consultas hoy con César y Betty, y te juegas a pedir que se lo reconozcan desde el ingreso, porque nadie le avisó. «Anótelo», dice. Lo anotas delante de ella. Serían ciento veintitrés soles por mes completo. «Eso es la movilidad de los dos», calcula.',
          pro: { ok: 'Asumiste tu parte y pensaste en los que no vinieron.', risk: 'Todavía no sabes si se pagará desde el ingreso. No lo prometiste, y ella lo notó.', info: 'La asignación familiar es del 10 % de la remuneración mínima. No se multiplica por el número de hijos.' }, kusi: ['pensando', 'Quitaste la casilla por cuidarlos. Y mira.'] } },
      { id: 'b', label: 'Arreglarlo solo con ella, rápido y en silencio: si avisas a todos, serán veinte trámites y otra pelea con Finanzas.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -2, tiempo: 2 }, flags: ['asignacion_callada'], cartera: { familia: 'Yorgelis, en trámite' },
          out: 'Yorgelis te agradece y se va a la caja. A las tres se lo cuenta a Milagros, que tiene un hijo. A las cuatro, Milagros está en tu puerta. «¿A mí por qué no me dijo nada?» Buena pregunta.',
          pro: { ok: 'Le resolviste el problema a quien vino.', risk: 'Un derecho que se consigue solo preguntando se convierte en un favor.' }, kusi: ['preocupado', 'Milagros ya está en la puerta.'] } },
      { id: 'c', label: 'Explicarle que el beneficio corre desde que lo acredita y que este mes ya se cerró.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, personas: -3, confianza: -2 }, flags: ['asignacion_callada'], cartera: { familia: 'Yorgelis, desde el próximo mes' },
          out: '«¿Y cómo iba a acreditar algo que nadie me dijo?» Lo pregunta sin enojo, con el dedo todavía en la línea. No tienes cómo contestarle. Tu explicación era correcta. Solo le faltaba el comienzo de la historia.',
          pro: { ok: 'Es cierto que hay que acreditarlo.', risk: 'Usaste un requisito para no mirar tu omisión.' }, kusi: ['triste', 'El dedo seguía en la línea.'] } },
    ],
    rules: [[LEY, 'La asignación familiar equivale al 10 % de la remuneración mínima y corresponde a quien acredita hijos menores a su cargo, según los requisitos de ley (Ley 25129 y Ley 31600).']],
    mirada: { ve: 'Quitaste la casilla con buena intención y una regla correcta: no pedir datos de más. Solo que proteger a alguien de una pregunta también puede dejarlo sin un derecho. La solución no era preguntar «¿cuántos hijos tiene?», sino informar: «Si tiene hijos menores, existe este beneficio». El dato lo da la persona, si quiere.', normas: [{ ley: 'Ley 25129, modificada por la Ley 31600', dice: 'El trabajador de la actividad privada que acredite uno o más hijos menores de edad percibe por asignación familiar el 10 % del ingreso mínimo legal.', practica: 'Con una remuneración mínima de S/ 1,230, son S/ 123 al mes.' }] },
  },
  {
    id: 'b5', t: '15:20', ch: 'presencial', who: 'cesar', titulo: '¿Y a ti?', banner: 'assets/foto/cafe.webp', lugar: 'Microondas de la oficina central', show: ['confianza', 'personas'],
    body: () => `<p>César calienta su café por tercera vez. Tiene los ojos rojos de mirar números. «Oye», dice, sin darle importancia. «¿A ti te llegó tu sueldo?»</p><p>Te ríes. Con todo lo de hoy, <mark class="clave">ni lo has mirado</mark>.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle que seguro que sí, que después lo revisas, y preguntarle cuántas transferencias le faltan.',
        res: { q: null, fx: { confianza: 1, personas: 1 }, flags: ['tu_pago'], out: '«Ya», dice César. Mueve el café mucho rato, aunque no le ha puesto azúcar. «Revisa», insiste. Suena el microondas de otra persona y la conversación se corta. En el paradero te acuerdas. El banco está en mantenimiento.', kusi: ['curioso', 'César nunca insiste.'] } },
      { id: 'b', label: 'Abrir la aplicación del banco ahí mismo.',
        res: { q: null, fx: { confianza: 0, calidad: 1 }, flags: ['tu_pago'], out: 'No hay nada. «Ah, es que tú eres de la oficina central», dice César, muy despacio, como quien prueba un piso de madera. «Será otra planilla.» Hay una sola planilla. La hace él. «Lo miro», dice. No termina el café.', kusi: ['preocupado', 'Hay una sola planilla.'] } },
    ],
    mirada: { ve: 'Hoy revisaste cuarenta y cinco boletas, línea por línea. Cuando te preguntaron por la tuya, te reíste. Mucha gente que trabaja cuidando a otros hace lo mismo. Lo cuentan como una virtud. A veces es, simplemente, que nadie les enseñó a ponerse en la lista.' },
  },
  {
    id: 'b6', t: '16:40', ch: 'documento', who: null, titulo: 'Que el próximo mes no se parezca', banner: 'assets/esc/planilla.webp', lugar: 'Tu escritorio', show: ['calidad', 'tiempo', 'cumplimiento'],
    body: () => `<p>Betty te pide «una hojita» para que el próximo mes salga limpio. César quiere que empiece antes. Mucho antes.</p><p><mark class="clave">Ordena los pasos del cierre de planilla</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena los pasos. Usa las flechas.', boton: 'Pegarla en la pared',
    items: [
      { id: 'aviso', t: 'Recordar al equipo qué puede acreditar: hijos, cuenta, sistema de pensiones', por: 'El derecho se informa antes de cerrar, no después.' },
      { id: 'horas', t: 'Cerrar horas y faltas con el reloj, y que cada persona pueda revisarlas', por: 'Quien trabajó de noche sabe mejor que nadie a qué hora salió.' },
      { id: 'prueba', t: 'Sacar una boleta de prueba de cada tipo: día, noche, con hijos y sin hijos', por: 'Cuatro boletas muestran los errores de cuarenta y cinco.' },
      { id: 'visto', t: 'Visto bueno de César y cierre del archivo: desde ahí, nadie lo toca', por: 'Por aquí entraron los S/ 15.' },
      { id: 'pago', t: 'Depositar', por: 'Recién ahora.' },
      { id: 'boleta', t: 'Entregar las boletas en privado y dejar una hora para preguntas', por: 'La primera pregunta llega al minuto. Mejor esperarla sentada.' },
    ],
    res: (bien, total) => { const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 2 : -2, tiempo: q === 'buena' ? 1 : 0 }, cartera: { planilla: 'Cierre del próximo mes, definido' },
        out: q === 'riesgosa' ? 'César mira la hoja. «Aquí depositas antes del visto bueno», dice. «Así fue como llegamos a hoy.»' : 'César la lee entera y hace algo que no le habías visto: sonríe con los dientes. «¿“Desde ahí, nadie lo toca”? ¿Lo puedo imprimir en grande?» A las seis está pegado en la puerta de Finanzas. No fuiste tú.',
        pro: { ok: 'Pusiste los controles antes del pago.', risk: 'Una hoja en la pared no cambia un permiso del sistema. Pide que se lo quiten a quien no debe tenerlo.', info: 'Revisa la hoja después del segundo mes: le van a sobrar y a faltar pasos.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? 'El visto bueno va antes.' : '¿En la puerta de Finanzas? ¡César!'] }; },
    rules: [[LEY, 'La boleta se entrega a más tardar el tercer día hábil siguiente al pago (D.S. 001-98-TR, art. 19).'], [BP, 'Después del visto bueno, el archivo no se modifica.']],
    mirada: { ve: 'Karina compró una licuadora. Jhonatan gritó en mayúsculas. Yorgelis subrayó. Para ti fue un día de errores; para ellos, uno que van a recordar. Las dos cosas ocurrieron en la misma tienda. Antes de dormir, acuérdate también de la licuadora.', visual: { tipo: 'flujo', pasos: ['Avisar', 'Cerrar horas', 'Probar', 'Visto bueno', 'Pagar', 'Explicar'] } },
  },
];

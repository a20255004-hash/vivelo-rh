// Analista de Administración de Personal · Capítulo 14 · «Noventa puestos» · Semana 3, jueves.
// Hilo: hay 90 puestos y 222 personas. Decidir con criterio también deja gente afuera, y a veces es gente que quieres.
// Normas citadas:
// - Ley 31110 y D.S. 005-2021-MIDAGRI: derecho preferente de recontratación en temporada.
//   https://lpderecho.pe/reglamento-ley-regimen-laboral-agrario-ley-31110-decreto-supremo-005-2021-midagri
// - D.S. 003-97-TR (TUO del D. Leg. 728), art. 29: es nulo el despido por embarazo, por representar a los trabajadores o por reclamar.
//   https://lpderecho.pe/tuo-728-ley-de-productividad-y-competitividad-laboral-actualizado-ds-3-97-tr
// - Ley 28048: protección de la gestante frente a labores que pongan en riesgo su salud o la del bebé.

export const CAP = {
  n: 14, titulo: 'Noventa puestos', dia: 'Semana 3, jueves', foto: 'assets/foto/plano-equipo.webp',
  lugar: 'Agrícola Valle Verde · Fundos 2 y 4',
  inicio: '06:20', fin: '18:40', cierreHora: '18:20',
  apertura: 'Jueves. Noventa puestos, 222 personas y un día para decidir. Raúl trae su lista. Teresa trae la suya. A ti te toca la única que habrá que explicar.', boton: 'Abrir la lista',
  kusi: 'Hoy no hay respuesta sin alguien triste al otro lado. Vamos despacio.',
  lead: 'Definiste cómo se eligen noventa personas, le dijiste que no a tu mejor aliada, guardaste el secreto de Gladys, corregiste la lista de Raúl y avisaste a quienes no pasaron.',
  fotoFin: 'assets/esc/pendulo.webp',
  reflexion: '¿Has tenido que decirle que no a alguien que te ayudó? ¿Qué le debías, y qué no?',
  siguiente: { n: 15, titulo: 'El último bus', dia: 'Semana 3, viernes' },
};

export const CARTERA = [
  { id: 'noventa', p: 'Traslado de 90 personas', j: 'Raúl · Lucía', d: 1, e: 'Lista por definir' },
  { id: 'fundo4', p: 'Oferta a las otras 132', j: 'Planillas', d: 1, e: 'Responden hasta el lunes' },
  { id: 'gladys', p: 'Caso reservado', j: 'Planillas', d: 0, e: 'Sin abrir' },
  { id: 'pagos', p: 'Pagos de quienes terminan', j: 'Wendy · tú', d: 0, e: 'Mañana, 52 personas' },
  { id: 'carpeta', p: 'Requerimiento de SUNAFIL', j: 'Mónica · Legal', d: 7, e: 'Llega esta semana' },
];

export const FUTURO = {
  criterio_claro: ['Los 90 puestos se decidieron con criterios escritos antes de ver los nombres.', 'Se pudo explicar cada decisión.'],
  criterio_flojo: ['Los criterios se acomodaron a los nombres.', 'Fidel pedirá por escrito cómo se eligió.'],
  teresa_entiende: ['Le dijiste que no a Teresa y le mostraste por qué.', 'Está dolida. Mañana irá igual en el bus.'],
  teresa_favor: ['Le guardaste a Teresa los puestos de su cuadrilla.', 'Otras seis cuadrillas ya lo saben.'],
  gladys_cuidada: ['El embarazo de Gladys se manejó en reserva, y ella eligió.', 'Pasa a packing, en una labor segura.'],
  gladys_expuesta: ['El embarazo de Gladys se supo en el fundo antes de que ella lo contara.', 'Su madre se enteró por una vecina.'],
  raul_corrige: ['Raúl justificó con hechos o retiró cada nombre que vetó.', 'Quedaron cuatro, con faltas documentadas.'],
  yolanda_pasa: ['Yolanda pasó al fundo 2 por sus campañas y su experiencia.', 'Quiso regalar su puesto y no se podía.'],
};

export const CHATS = {
  grupo: { n: 'Planillas Valle Verde', sub: 'Mónica, Joel, Wendy, Yusbely y tú', c: '#2F6B3F' },
  monica: { n: 'Mónica Uribe', sub: 'Jefa de Planillas', who: 'monica' },
  raul: { n: 'Ing. Raúl Cárdenas', sub: 'Jefe de fundo', who: 'raul' },
  lucia: { n: 'Ing. Lucía Ñaupari', sub: 'Jefa de Packing', who: 'lucia' },
  teresa: { n: 'Teresa Huamaní', sub: 'Caporala · cuadrilla 7', c: '#B5651D', who: 'teresa' },
  yolanda: { n: 'Yolanda Quispe', sub: 'Cosechadora', who: 'yolanda' },
  gladys: { n: 'Gladys Hernández', sub: 'Cosechadora · fundo 4', c: '#9D5C7A', who: 'gladys' },
};

export const WSP = [
  { chat: 'raul', t: '06:25', de: 'Raúl', txt: 'Ya tengo mis sesenta. Se los mando en foto. Son los que rinden, así que no me los cambie.' },
  { chat: 'lucia', t: '07:40', de: 'Lucía', txt: 'De mis 30, me da igual quiénes sean. Solo que no sean todas hermanas: la vez pasada se casó una y faltaron nueve.' },
  { chat: 'gladys', t: '09:30', de: 'Gladys', txt: 'Señorita, ¿puedo hablar con usted? Pero no en la ventanilla.' },
  { chat: 'yolanda', t: '15:05', de: 'Yolanda', txt: 'Señorita, ¿usted cree que yo le puedo dar mi sitio a doña Celestina?' },
  { chat: 'teresa', t: '18:25', de: 'Teresa', txt: 'Sigo molesta. Pero mañana voy en el bus con las que salen. Alguien tiene que ir.', si: 'teresa_entiende' },
  { chat: 'monica', t: '18:30', de: 'Mónica', txt: 'Hoy decidiste sobre noventa personas y nadie te va a dar las gracias. Cena algo.' },
];

export const CORREOS = [
  { t: '08:05', de: 'Fidel Choque · Delegado', para: 'Planillas', asunto: 'Pregunta', html: '<p>Buenos días. Por favor, quiero saber cómo se va a escoger a los noventa. Lo pido por escrito, porque de palabra ya nos han dicho varias cosas.</p><p>Con respeto,<br>Fidel Choque</p>' },
  { t: '14:10', de: 'Legal · Lima', para: 'Mónica Uribe; Planillas', asunto: 'Lista de traslados', html: '<p>Antes de publicarla, revisen que nadie quede fuera por estar embarazada, por ser delegado o por haber reclamado. Esos motivos hacen <b>nula</b> la decisión.</p><p>Y guarden los criterios con fecha: lo primero que se pide es saber si existían antes que los nombres.</p>' },
];

export const QUIZ = [
  { q: '¿Cuándo se definen los criterios para elegir a quién reubicar?', ops: ['Después de ver los nombres', 'Antes de ver los nombres, por escrito y con fecha', 'Cuando alguien reclame', 'No hace falta'], ok: 1, por: 'Si los criterios aparecen después, parecen una justificación. Y a menudo lo son.' },
  { q: 'Una trabajadora te cuenta que está embarazada y te pide reserva. ¿Qué puedes hacer?', ops: ['Avisar a su jefe por seguridad', 'Orientarla, pedirle permiso para compartir solo lo necesario y evitar labores de riesgo', 'No hacer nada', 'Anotarlo en la lista'], ok: 1, por: 'Se protege su salud y su reserva a la vez. El jefe necesita saber qué labores no puede hacer, y no por qué.' },
  { q: 'Raúl deja fuera a Fidel porque «reclama mucho». Fidel es delegado. ¿Qué ocurre?', ops: ['Es su derecho como jefe', 'Es un motivo prohibido: puede volver nula la decisión', 'Se resuelve con un bono', 'Vale si lo escribe'], ok: 1, por: 'D.S. 003-97-TR, art. 29: es nulo el despido por representar a los trabajadores o por reclamar ante la autoridad.' },
  { q: 'Tu mejor aliada te pide un favor en una selección. ¿Qué respuesta la respeta más?', ops: ['Dárselo en secreto', 'Evitarla', 'Decirle que no en persona, con los criterios en la mano', 'Decirle que lo decidió otro'], ok: 2, por: 'Escudarte en otra persona te evita el mal rato y la deja sin una explicación honesta.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'd1', t: '06:40', ch: 'documento', who: null, titulo: 'Antes de los nombres', banner: 'assets/esc/meta.webp', lugar: 'Oficina de Planillas', show: ['etica', 'cumplimiento', 'calidad'],
    body: (n, F) => `<p>${F.has('lista_floja') ? 'Rehaces la lista del lunes: faltaba la columna de labores. Pierdes una hora.' : 'La lista del lunes sirve. Tiene fechas, labores y campañas.'} Mónica tapa los nombres con una hoja de cartulina.</p><p>«Primero los criterios. Después levantamos la cartulina. <mark class="clave">Si lo hacemos al revés, vamos a escoger a los que nos caen bien</mark>.» Se queda pensando. «Yo también, ¿ah?»</p>`,
    type: 'pick', n: 3, prompt: 'Elige tres criterios.', boton: 'Fijar los criterios', resumen: 'Se elegirá por',
    cols: ['Criterio', 'Qué mide'],
    rows: [
      { id: 'exp', cells: ['Experiencia en la labor nueva: raleo o embalaje', 'Que pueda empezar el lunes'] },
      { id: 'camp', cells: ['Número de campañas en la empresa', 'Su derecho a que la prefieran'] },
      { id: 'fecha', cells: ['Fecha de fin: primero, a quien le queda más contrato', 'Cumplir los compromisos más largos'] },
      { id: 'edad', cells: ['Edad: el raleo cansa', 'Evitar descansos médicos'] },
      { id: 'hijos', cells: ['Carga familiar', 'Ayudar a quien más lo necesita'] },
      { id: 'rinde', cells: ['Rendimiento según el jefe de fundo', 'Quedarse con quien produce más'] },
    ],
    score: { exp: 3, camp: 3, fecha: 3, hijos: 0, rinde: -1, edad: -4 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 5 ? 'aceptable' : 'riesgosa';
      return { q, fx: { etica: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -4, cumplimiento: q === 'riesgosa' ? -2 : 3 }, flags: [q === 'riesgosa' ? 'criterio_flojo' : 'criterio_claro'], cartera: { noventa: 'Criterios fijados a las 07:10' },
        out: q === 'riesgosa' ? 'Mónica lee en voz alta: «Con esto, doña Celestina queda fuera por vieja, y así mismo me lo van a decir». Borra una línea. Los criterios quedan listos, pero ya dudas de ellos.' : 'Firman la hoja con la hora, 07:10, y levantan la cartulina. Mónica recorre los nombres con el dedo y se detiene en uno. No dice cuál. «Bueno», dice. «Ya está firmado.»',
        pro: { ok: 'Criterios ligados al trabajo, escritos antes que los nombres.', risk: 'Un criterio justo no garantiza un resultado que te guste.', info: 'La carga familiar conmueve, pero obliga a comparar vidas privadas. ¿Quién mide quién necesita más?' }, kusi: ['pensando', '¿En qué nombre se detuvo Mónica?'] }; },
    rules: [[LEY, 'El derecho preferente protege a quien ya trabajó en temporadas anteriores (Ley 31110 y su reglamento).'], [BP, 'Criterios antes que nombres, por escrito, con fecha y hora.']],
    mirada: { ve: 'Tapar los nombres es un truco de cartulina y es también un método serio. Todos tenemos preferencias, y las tuyas ya tienen cara: Yolanda, Teresa, doña Celestina. No se trata de no sentirlas. Se trata de que no escriban la regla.', visual: { tipo: 'flujo', pasos: ['Escribir los criterios', 'Firmar con hora', 'Destapar los nombres', 'Aplicarlos a todos igual'] } },
  },
  {
    id: 'd2', t: '08:30', ch: 'presencial', who: 'raul', titulo: 'Los sesenta de Raúl', banner: 'assets/foto/supervisa.webp', lugar: 'Fundo 2', show: ['cumplimiento', 'etica', 'confianza'],
    body: (n, F) => `<p>Raúl llegó con su propia lista, escrita a mano. De los sesenta, 41 coinciden con la tuya. ${F.has('raul_conto') ? 'Ha estado callado desde el martes, y hoy por lo menos te mira.' : 'Te la entrega sin saludar.'} Al costado puso quiénes <b>no</b> quiere y por qué. <mark class="clave">Marca las razones que no se pueden usar</mark>.</p>`,
    type: 'flag', prompt: 'Marca los vetos que no se sostienen.',
    doc: { t: 'No me manden a estos', sub: 'Letra de Raúl, lapicero azul' },
    lines: [
      { id: 'faltas', t: 'Óscar Peña: 14 faltas injustificadas este mes. Hay registro.' },
      { id: 'fidel', t: 'Primo de Fidel Choque: viene del sindicato de Chincha.', bad: 'ley', why: 'Tener relación con un sindicato no es una falta. Vetarlo por eso es un motivo prohibido.' },
      { id: 'golpe', t: 'Luis Ramos: golpeó a un compañero en septiembre. Hay acta.' },
      { id: 'yol', t: 'Yolanda Quispe: conflictiva, por lo de las tijeras.', bad: 'ley', why: 'Reclamó un descuento indebido y tenía razón. Es una represalia.' },
      { id: 'vieja', t: 'Celestina Ñañez: ya está mayor.', bad: 'ley', why: 'La edad no dice cómo trabaja. Es discriminación.' },
      { id: 'lenta', t: 'Rosmery Aparcana: es lenta en raleo.', duda: 'Podría ser válido si hay datos. Pídeselos: ¿cuántas plantas por jornada?' },
      { id: 'bano', t: 'Gladys Hernández: va al baño a cada rato.', bad: 'ley', why: 'Ir al baño no es una falta. Y puede haber un motivo de salud que no le toca adivinar a él.' },
    ],
    res: ({ missLey }) => ({ flags: missLey ? [] : ['raul_corrige'], rel: { raul: missLey ? 0 : 0 }, cartera: { noventa: missLey ? 'Vetos sin resolver' : 'Cuatro vetos con sustento' },
      out: missLey ? 'Raúl se lleva la lista casi igual. A las diez, Fidel pregunta por qué su primo no aparece. No tienes una respuesta que puedas escribir.' : 'Raúl discute por Yolanda. Le preguntas cuántas jabas hizo ella en octubre. Busca en su cuaderno y tarda. «Es de las primeras cinco», admite, como si le doliera una muela. La tacha del papel. «Pero no me la ponga cerca.»',
      pro: { ok: 'Le pediste datos en lugar de discutir opiniones.', risk: 'Raúl tacha y no cambia de idea. Vas a tener que mirar cómo trata a Yolanda en el fundo 2.', info: 'Con Óscar y Luis sí tiene razón. Reconocérselo ayuda a que te escuche en lo demás.' },
      kusi: missLey ? ['preocupado', 'Hay un veto que sigue ahí.'] : ['pensando', '¡De las primeras cinco! Lo tenía anotado él mismo.'] }),
    rules: [[LEY, 'Son motivos nulos: participar en un sindicato, representar a trabajadores, reclamar o estar embarazada (D.S. 003-97-TR, art. 29).'], [BP, 'Un veto se sostiene con un hecho, una fecha y un documento.']],
    mirada: { ve: 'La lista de Raúl mezcla dos cosas: catorce faltas reales y tres prejuicios. Si la rechazas entera, siente que no lo escuchas y tiene algo de razón. Si la aceptas entera, firmas una represalia. Separar línea por línea es más lento, y es lo único que respeta a todos.' },
  },
  {
    id: 'd3', t: '10:00', ch: 'presencial', who: 'gladys', titulo: 'Detrás del tanque', banner: 'assets/foto/entrevista.webp', lugar: 'Junto al tanque de agua', show: ['personas', 'etica', 'cumplimiento'],
    body: () => `<p>Gladys tiene 22 años y una casaca enorme, con este calor. «Estoy de cinco meses.» Lo dice mirando el agua. «No lo sabe nadie. Mi mamá es de la iglesia. El papá se fue a Ica y no contesta.»</p><p>«En el fundo 2 fumigan, ¿no? <mark class="clave">Yo quiero trabajar. Pero no le diga al ingeniero.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Agradecerle la confianza, contarle qué protección tiene y acordar juntas qué se dirá: «labores sin contacto con químicos», sin explicar por qué.',
        res: { q: 'buena', fx: { personas: 5, etica: 4, cumplimiento: 3 }, flags: ['gladys_cuidada'], cartera: { gladys: 'Packing, labor segura. En reserva' },
          out: 'Gladys pregunta si la pueden botar «por esto». Le dices que no, y que si alguien lo intenta sería nulo. Acepta que lo sepan Mónica y la enfermera, nadie más. Cuando Raúl te pide una explicación por el cambio, le contestas: «Indicación de salud ocupacional». Insiste. Lo repites.',
          pro: { ok: 'Compartiste la restricción y no el motivo.', risk: 'Raúl va a sospechar y a molestarse. Guardar un secreto ajeno te deja a ti dando la cara.', info: 'Oriéntala también sobre sus controles, el descanso prenatal y EsSalud. Muchas no saben que lo tienen.' }, kusi: ['animo', 'Eligió ella quién lo sabe. Eso importaba.'] } },
      { id: 'b', label: 'Avisar a Raúl en confianza para que la proteja de la fumigación: su salud está primero.',
        res: { q: 'riesgosa', fx: { personas: -5, etica: -4 }, flags: ['gladys_expuesta'], cartera: { gladys: 'Se supo en el fundo' },
          out: 'Raúl se lo toma en serio. Tan en serio que grita por radio: «¡A la chica embarazada no me la manden a los químicos!». Canal abierto. Gladys está en la hilera nueve y lo oye en la radio de su caporala.',
          pro: { ok: 'Pensaste en el riesgo, que era real.', risk: 'No necesitaba saber la razón. Una buena intención también puede exponer a alguien.' }, kusi: ['triste', 'Te pidió una sola cosa…'] } },
      { id: 'c', label: 'Decirle que mejor acepte el acuerdo de salida y descanse: es lo más seguro para ella y el bebé.',
        res: { q: 'riesgosa', fx: { personas: -3, cumplimiento: -4 }, flags: [], cartera: { gladys: 'Evalúa salir' },
          out: '«¿Me está botando?», pregunta Gladys. Dices que no, que es por su bien. Ella se cierra la casaca. «Eso dijo él también.»',
          pro: { ok: 'Te preocupa su salud.', risk: 'Decidiste por ella. Y empujarla a salir por su embarazo es justo lo que la ley prohíbe.' }, kusi: ['triste', 'Quería trabajar. Lo dijo clarito.'] } },
    ],
    rules: [[LEY, 'Es nulo el despido motivado por el embarazo (D.S. 003-97-TR, art. 29).'], [LEY, 'La gestante no debe realizar labores que pongan en riesgo su salud o la del bebé (Ley 28048).'], [BP, 'Al jefe se le informa la restricción, no el diagnóstico.']],
    mirada: { ve: 'Gladys no pidió permiso para no trabajar: pidió trabajar segura. Con las mejores intenciones, mucha gente «protege» a una embarazada quitándole el sueldo cuando más lo necesita. Pregunta qué quiere, evita el riesgo y cuida quién lo sabe. En ese orden.', visual: { tipo: 'cambio', titulo: 'Qué se comparte', pares: [['«Está embarazada»', '«Sin contacto con químicos»'], ['Con el jefe de fundo', 'Con quien ella autorice'], ['«Que descanse»', '«¿Qué quieres hacer tú?»']] } },
  },
  {
    id: 'd4', t: '11:45', ch: 'presencial', who: 'teresa', titulo: 'Diecisiete o ninguna', banner: 'assets/foto2/tension.webp', lugar: 'Sombra del parrón · Fundo 4', show: ['etica', 'confianza', 'personas'],
    body: (n, F) => `<p>De la cuadrilla 7, con los criterios firmados, pasan nueve de diecisiete. Teresa ya hizo la cuenta. Te trajo un táper con carapulcra.</p><p>«${F.has('teresa_aliada') ? 'Yo le he llevado a la gente cuando nadie le creía a esta oficina.' : 'Yo nunca le he pedido nada.'} Si me las parte, se me rompe. Son mis hermanas, mis sobrinas, mis comadres. <mark class="clave">Todas o ninguna.</mark> Usted puede, señorita. Nadie se va a enterar.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no, mostrarle los criterios y la hora en que se firmaron, y contarle que para meter a ocho tendrías que sacar a ocho de otra cuadrilla.',
        res: { q: 'buena', fx: { etica: 5, confianza: -2, personas: 1 }, rel: { teresa: -1 }, flags: ['teresa_entiende'], cartera: { noventa: 'Cuadrilla 7: pasan nueve' },
          out: 'Teresa lee la hoja entera, moviendo los labios. «¿Quiénes serían las otras ocho?» Le dices los nombres. Conoce a cinco. Se queda callada un rato. «Quédese con el táper», dice por fin, y se va sin mirarte. No está agradecida. Está dolida, y tiene derecho.',
          pro: { ok: 'Le mostraste a quién le costaría su favor.', risk: 'Perdiste algo con ella hoy. Quizá se recupere, y quizá no.', info: 'Dilo en persona. Un «no» por WhatsApp a quien te trajo almuerzo es otra herida.' }, kusi: ['triste', 'Hiciste lo justo y duele igual.'] } },
      { id: 'b', label: 'Encontrarles lugar a las diecisiete: sin Teresa no habrías llegado hasta aquí, y una cuadrilla unida rinde más.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: 1 }, rel: { teresa: 1 }, flags: ['teresa_favor'], cartera: { noventa: 'Cuadrilla 7 completa' },
          out: 'Teresa te aprieta las manos. A las dos, la caporala de la cuadrilla 3 está en la ventanilla: «¿Y a mí qué me falta? ¿Cocinar?». Detrás de ella hay otras cuatro.',
          pro: { ok: 'Eres leal a quien te ayudó.', risk: 'Pagaste una deuda tuya con el puesto de ocho personas que no conoces.' }, kusi: ['preocupado', '«¿Me falta cocinar?» Auch.'] } },
      { id: 'c', label: 'Decirle que la decisión fue de Mónica y que no puedes hacer nada.',
        res: { q: 'aceptable', fx: { etica: -1, confianza: -2 }, rel: { teresa: 0 }, flags: ['teresa_entiende'], cartera: { noventa: 'Cuadrilla 7: pasan nueve' },
          out: 'Teresa va donde Mónica. Diez minutos después vuelve. «Dice que lo hicieron las dos.» No está enojada por las ocho. Está enojada por eso.',
          pro: { ok: 'Mantuviste el criterio.', risk: 'Te escondiste detrás de tu jefa y ella lo descubrió en diez minutos.' }, kusi: ['pensando', 'El «no» era correcto. El «yo no fui», no.'] } },
    ],
    rules: [[BP, 'Un favor en una lista cerrada siempre lo paga alguien que no está presente.']],
    mirada: { ve: 'Teresa exige trato justo para su gente desde el primer día. Hoy pide una excepción para esa misma gente. No es incoherencia de mala persona: su idea de lo justo termina donde termina su cuadrilla. La tuya tiene que ser más ancha, porque también trabajas para quienes no saben tu nombre.', visual: { tipo: 'balanza', a: { t: 'A quién ves', items: ['Teresa', 'Sus ocho', 'El táper'] }, b: { t: 'A quién no ves', items: ['Otras ocho personas', 'Cinco cuadrillas', 'Lo que dirá la hoja firmada'] } } },
  },
  {
    id: 'd5', t: '15:10', ch: 'presencial', who: 'yolanda', titulo: 'Un puesto no se regala', banner: 'assets/foto/entrevista-cv.webp', lugar: 'Ventanilla de Planillas', show: ['personas', 'cumplimiento'],
    body: () => `<p>Yolanda entró entre los noventa. No viene a agradecer.</p><p>«Doña Celestina no entró porque nunca ha hecho raleo. Yo consigo trabajo en cualquier fundo, señorita. A ella no la va a tomar nadie. <mark class="clave">Póngala en mi sitio.</mark>» Trae la decisión tomada, se le nota en los hombros.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Explicarle que el puesto no se puede traspasar, y ver con Lucía si doña Celestina puede entrar a packing en selección de racimos, que ya hizo en 2022.',
        res: { q: 'buena', fx: { personas: 4, cumplimiento: 3, tiempo: -1 }, flags: ['yolanda_pasa'], cartera: { noventa: '90 definidas. Una vacante de packing por confirmar' },
          out: 'En la ficha aparece: «2022, selección de racimos, dos meses». Nadie la había cargado como experiencia. Con ese dato, doña Celestina entra por criterio y no por favor. Eso saca a otra persona, la número noventa. Se llama Iris. Tendrás que decírselo tú.',
          pro: { ok: 'Corregiste un dato mal registrado en vez de torcer la regla.', risk: 'Cada corrección mueve a alguien. No celebres sin mirar el otro nombre.', info: 'Si encontraste un dato perdido, revisa si le pasó a más gente.' }, kusi: ['pensando', 'Entra Celestina. Sale Iris. Las dos cuentan.'] } },
      { id: 'b', label: 'Hacer el cambio: las dos están de acuerdo y es un gesto hermoso.',
        res: { q: 'riesgosa', fx: { cumplimiento: -4, etica: -1, personas: 1 }, flags: [], cartera: { noventa: 'Un cambio fuera de criterio' },
          out: 'Doña Celestina llora. El lunes la mandan al raleo, que nunca hizo, con una tijera distinta y el sol encima. Y a las cuatro ya hay dos primos que quieren hacer «lo mismo que Yolanda».',
          pro: { ok: 'Te conmovió, y con razón.', risk: 'La pusiste en una labor que no conoce, y abriste un mercado de puestos.' }, kusi: ['preocupado', 'Hermoso, sí. ¿Y el lunes, con esa tijera?'] } },
      { id: 'c', label: 'Decirle que es muy generosa, pero que las listas ya están cerradas.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, personas: -2 }, flags: ['yolanda_pasa'], cartera: { noventa: '90 definidas' },
          out: '«Ya», dice Yolanda. Después: «En su ficha dice que hizo packing. ¿La leyó?». No la habías leído.',
          pro: { ok: 'Sostuviste la regla.', risk: 'Una regla justa con un dato incompleto da un resultado injusto. Yolanda te lo señaló.' }, kusi: ['pensando', 'La ficha lo decía. Había que leerla.'] } },
    ],
    rules: [[BP, 'Un puesto no se traspasa. Un dato mal registrado sí se corrige.']],
    mirada: { ve: 'La «conflictiva» de la lista de Raúl acaba de ofrecer su sueldo por una compañera. Guárdalo para cuando alguien vuelva a usar esa palabra. Y guarda también lo incómodo: lo que ayudó a doña Celestina fue un dato bien leído, y ese mismo dato dejó fuera a Iris.' },
  },
  {
    id: 'd6', t: '16:40', ch: 'documento', who: null, titulo: 'La respuesta para Fidel', banner: 'assets/esc/escritorio.webp', lugar: 'Oficina de Planillas', show: ['confianza', 'cumplimiento', 'calidad'],
    body: () => `<p>Fidel pidió por escrito cómo se eligió. Raúl opina que no hay que contestarle: «Le das una hoja y mañana te pide cien». <mark class="clave">Arma una respuesta que puedas pegar también en el comedor</mark>.</p>`,
    type: 'builder', prompt: 'Elige lo que va en cada parte.', boton: 'Entregar con cargo',
    bloques: [
      { id: 'como', t: 'Cómo se eligió', n: 2, ops: [
        { id: 'c1', t: 'Los tres criterios y su orden, fijados hoy a las 07:10, antes de revisar nombres.', ok: true, por: 'La hora es la mejor prueba.' },
        { id: 'c2', t: 'Que cuatro personas no fueron consideradas por faltas documentadas, sin dar sus nombres.', ok: true, por: 'Dices que existe la excepción y proteges a las personas.' },
        { id: 'c3', t: 'La lista completa con el puntaje de cada una.', ok: false, por: 'Cada quien puede pedir el suyo. El de los demás no se publica.' }] },
      { id: 'rev', t: 'Si alguien no está de acuerdo', n: 1, ops: [
        { id: 'r1', t: 'Puede pedir hasta el lunes que se revise su ficha: si falta un dato, se corrige.', ok: true, por: 'Hoy se encontró uno. Puede haber más.' },
        { id: 'r2', t: 'La decisión es definitiva.', ok: false, por: 'Hace una hora corregiste la ficha de doña Celestina.' }] },
      { id: 'demas', t: 'Quienes no pasaron', n: 1, ops: [
        { id: 'd1', t: 'Mantienen su contrato y pueden aceptar o no el acuerdo. En los dos casos se les convocará para la próxima temporada.', ok: true, por: 'Responde a lo que todos preguntan en el bus.' },
        { id: 'd2', t: 'Quedan en una lista de espera.', ok: false, por: '¿Espera de qué? No hay más puestos.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, cumplimiento: q === 'riesgosa' ? -1 : 2 }, cartera: { noventa: 'Respuesta entregada y publicada' },
        out: q === 'buena' ? 'Fidel lee la hoja de pie. La lee otra vez. «Está bien», dice, y casi suena decepcionado. «Mi primo no entró por el criterio dos.» Sí. «Pero está escrito.» Está escrito. Se la guarda en el bolsillo de la camisa.' : 'Fidel devuelve la hoja con una línea marcada: «Esto no me contesta». Mañana traerá la misma pregunta con sello de recibido.',
        pro: { ok: 'Quien puede leer la regla puede aceptar un resultado que no le gusta.', risk: 'Publicar también te expone: si te equivocaste, se verá.', info: 'Contestar por escrito no abre la puerta a cien pedidos. Suele cerrarla.' }, kusi: [q === 'buena' ? 'feliz' : 'pensando', q === 'buena' ? 'Casi se decepciona de no poder reclamar.' : 'Va a volver. Con sello.'] }; },
    rules: [[BP, 'Se publica la regla. El puntaje de cada quien se entrega solo a esa persona.']],
    mirada: { ve: 'Fidel no te cree por simpatía. Te cree cuando puede comprobar. Esa desconfianza ha mejorado casi todo lo que hiciste en esta campaña: te obliga a escribir. Un delegado exigente es incómodo, y sale más barato que un juicio.' },
  },
  {
    id: 'd7', t: '17:40', ch: 'llamada', who: null, titulo: 'Iris', banner: 'assets/foto2/pasillo.webp', show: ['personas', 'confianza'],
    body: (n, F) => `<p>${F.has('yolanda_pasa') ? 'Iris Lévano estuvo dentro durante seis horas.' : 'Iris Lévano quedó en el puesto noventa y uno.'} Alguien ya le había dicho que pasaba. Tiene 24 años y es su primera campaña.</p><p>Podrías mandarle un mensaje. <mark class="clave">Marcas su número</mark>. Contesta contenta.</p>`,
    type: 'compose', para: 'Llamada con Iris Lévano', boton: 'Hablar con Iris', prompt: 'Elige cómo decirle cada parte.',
    slots: [
      { id: 'inicio', t: 'Cómo empiezas', ops: [
        { id: 'i1', t: 'Iris, te llamo con una mala noticia: no estás entre los noventa.', ok: true, por: 'En la primera frase. Cada segundo de rodeo es peor.' },
        { id: 'i2', t: 'Iris, ¿cómo estás? ¿Qué tal tu día? Qué calor, ¿no?', ok: false, por: 'Ella está contenta y tú sabes por qué no debería estarlo.' }] },
      { id: 'por', t: 'La razón', ops: [
        { id: 'p1', t: 'Es tu primera campaña, y pasaron antes quienes tenían más. No tiene que ver con cómo trabajas.', ok: true, por: 'Verdadera, corta y sin herir.' },
        { id: 'p2', t: 'Hubo muchas candidatas muy buenas.', ok: false, por: 'No explica nada y suena a que ella no lo fue.' }] },
      { id: 'que', t: 'Qué sigue', ops: [
        { id: 'q1', t: 'Tu contrato sigue hasta el 15 de enero. Puedes quedarte o ver el acuerdo. No me respondas hoy.', ok: true, por: 'Le recuerda lo que tiene y no la apura.' },
        { id: 'q2', t: 'No te preocupes, seguro sale algo.', ok: false, por: 'No sabes si sale algo.' }] },
    ],
    res: sel => { const b = ['i1', 'p1', 'q1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, confianza: q === 'riesgosa' ? -2 : 1 }, cartera: { fundo4: '132 avisadas, una por una' },
        out: q === 'riesgosa' ? 'Iris tarda en entender qué le estás diciendo. «¿Entonces sí o no?» No. «Ah. Es que usted hablaba como si fuera que sí.»' : 'Iris no dice nada. Se oye un televisor. «Ya le había contado a mi papá», dice al final. Y luego, tan bajito que casi no se oye: «Gracias por llamar. A mi prima le mandaron un visto». Cuelga ella primero.',
        pro: { ok: 'La noticia al principio, la razón verdadera y lo que todavía tiene.', risk: 'No le quitaste la pena. No era tu tarea quitársela.', info: 'Averigua quién le dijo que pasaba. Una lista no se cuenta antes de cerrarla.' }, kusi: ['triste', 'Ya le había contado a su papá.'] }; },
    rules: [[BP, 'La mala noticia va en la primera frase.']],
    mirada: { ve: 'Hoy hiciste lo correcto noventa veces y aun así te vas con el nombre de Iris. No te endurezcas para que deje de doler: ese malestar es el que mañana te hará revisar la lista otra vez. Pero cena, duerme, y no confundas sentir pena con haber hecho daño.' },
  },
];

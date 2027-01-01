// Asistente de RR.HH. · Capítulo 15 · «El legajo 46» · Semana 3, viernes.
// Hilo: la tienda 14 necesita un método y la asistente ya lo tiene. César abre el índice de legajos: hay uno vacío. Es el suyo.
// Normas citadas:
// - TUO del D. Leg. 728 (D.S. 003-97-TR), art. 4: en toda prestación personal de servicios remunerados y subordinados se presume un contrato de trabajo a plazo indeterminado.
//   https://lpderecho.pe/tipos-contratos-trabajo-contratacion-directa/
// - El alta en el T-Registro se hace dentro del día de ingreso (SUNAT), ya citado en el capítulo 1.

export const CAP = {
  n: 15, titulo: 'El legajo 46', dia: 'Semana 3, viernes', foto: 'assets/esc/escritorio.webp',
  lugar: 'Supermercados Norte · Oficina central de Piura',
  inicio: '07:30', fin: '18:40', cierreHora: '18:25',
  apertura: 'Viernes. Hoy presentas ante Gerencia cómo abrir la tienda 14 sin repetir la 12 ni la 13. Llegas temprano. En la puerta del archivo, César te espera de pie, sin café. Nunca lo has visto sin café.', boton: 'Saludar a César',
  kusi: 'Sin café. Esto es serio.',
  lead: 'Convertiste tres semanas de tropiezos en un método, lo defendiste ante Gerencia y, cuando descubriste que nadie había hecho tus propios papeles, tuviste que hacer por ti lo que habías hecho por otros cuarenta y cinco.',
  fotoFin: 'assets/esc/alarma.webp',
  reflexion: '¿Qué papel tuyo, qué descanso o qué cita médica llevas tiempo dejando para después porque hay otros primero?',
  siguiente: { n: 16, titulo: 'Yo también estoy en la lista', dia: 'Semana 4, lunes' },
};

export const CARTERA = [
  { id: 'legajos', p: 'Índice de legajos', j: 'César', d: 0, e: 'Uno está vacío' },
  { id: 't14', p: 'Presentación de la tienda 14', j: 'Gerencia · Betty', d: 0, e: 'Hoy, 11:00' },
  { id: 'elena', p: 'Elena', j: 'Tú', d: 0, e: 'Responde hoy' },
  { id: 'audio', p: 'Medida de Karina', j: 'Betty', d: 0, e: 'Se comunica hoy' },
  { id: 'familia', p: 'Asignación familiar', j: 'César', d: 0, e: 'Cierra hoy' },
];

export const FUTURO = {
  metodo_t14: ['Gerencia aprobó tu método para la tienda 14.', 'Abre con 45 personas y un plan de treinta días.'],
  metodo_recortado: ['Gerencia aprobó el método sin las conversaciones de seguimiento.', 'Habrá que volver a pedirlas.'],
  legajo_propio: ['Descubriste que no tienes contrato ni alta.', 'Llevas tres semanas trabajando sin estar registrada.'],
  te_defendiste: ['Pediste que te registraran con tu fecha real de ingreso.', 'Betty lo firmó. Gerencia todavía no.'],
  te_callaste: ['Le dijiste a Betty que no se preocupara por tu contrato.', 'César no pudo dormir.'],
  te_fecharon_hoy: ['Aceptaste que tu contrato empezara hoy.', 'Tres semanas de trabajo quedaron fuera del papel.'],
  pedido_escrito: ['Hiciste tu pedido por escrito, con fechas y pruebas.', 'Es el legajo mejor armado de la empresa.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Supermercados Norte', sub: 'Betty, César y tú', c: '#2F6B3F' },
  betty: { n: 'Betty Seminario', sub: 'Jefa de RR.HH.', who: 'betty' },
  cesar: { n: 'César Chunga', sub: 'Analista de Planillas', who: 'cesar' },
  wilmer: { n: 'Wilmer Sosa', sub: 'Jefe de la tienda 13', who: 'wilmer' },
  elena: { n: 'Elena Ruidías', sub: 'Reponedora', c: '#3D6E8F', who: 'elena' },
  yorgelis: { n: 'Yorgelis Pérez', sub: 'Cajera', c: '#B0563A', who: 'yorgelis' },
  equipo: { n: 'Tienda 13 · Equipo', sub: '45 participantes', c: '#7A5C1E' },
};

export const WSP = [
  { chat: 'betty', t: '07:25', de: 'Betty', txt: 'Hoy presentas tú. Yo me siento al costado. Te lo ganaste.' },
  { chat: 'elena', t: '09:30', de: 'Elena', txt: 'Señorita ya lo pensé. Sí vuelvo. El lunes a las 7. Mi hijo quiere saber si puede conocer el casillero.', si: 'elena_vuelve' },
  { chat: 'elena', t: '09:30', de: 'Elena', txt: 'Señorita ya lo pensé. Me quedo con mis jugos. Hoy le llevo la carta firmada. Y limones. Gracias por no molestarse.', si: 'elena_se_va' },
  { chat: 'yorgelis', t: '13:20', de: 'Yorgelis', txt: 'Ya entregué las partidas de mis dos hijos. César me dio cargo con sello. Le tomé foto al sello 📸' },
  { chat: 'wilmer', t: '14:30', de: 'Wilmer', txt: 'Hoy dije 6 nombres. Dos me salieron bien.', si: 'wilmer_habla' },
  { chat: 'equipo', t: '18:30', de: 'Don Teodoro', txt: 'Buenas tardes. Le guardamos un pan a la señorita de RR.HH. Que no se lo coma Jhonatan.' },
];

export const CORREOS = [
  { t: '08:00', de: 'Gerencia General', para: 'Betty Seminario; Asistente de RR.HH.', asunto: 'Reunión 11:00 · Tienda 14', html: '<p>Tienen <b>quince minutos</b>. Traigan números. Seguimos pensando en 60 ingresos.</p>' },
  { t: '17:50', de: 'Gerencia General', para: 'Betty Seminario', asunto: 'RE: Regularización asistente', html: '<p>Betty: por las tres semanas, que emita un <b>recibo por honorarios</b> y le hacemos contrato desde el lunes. Es más simple para todos.</p><p>Por favor, que no se comente.</p>' },
];

export const QUIZ = [
  { q: 'Una persona trabaja tres semanas con horario y jefa, sin contrato escrito. ¿Qué relación tiene con la empresa?', ops: ['Ninguna, hasta que firme', 'Un contrato de trabajo, que se presume a plazo indeterminado', 'Una práctica', 'Un servicio independiente'], ok: 1, por: 'TUO del D. Leg. 728, art. 4. Lo que cuenta es cómo se trabaja, no si alguien se acordó del papel.' },
  { q: '¿Con qué fecha se regulariza a alguien que no fue registrado a tiempo?', ops: ['La de hoy', 'La de su ingreso real', 'La del próximo mes', 'La que prefiera Gerencia'], ok: 1, por: 'La fecha real protege sus beneficios y su seguro. Poner otra es inventar.' },
  { q: 'Quieres que Gerencia apruebe un plan. ¿Con qué empiezas?', ops: ['Con la teoría', 'Con lo que costó no tenerlo', 'Con una frase motivadora', 'Con el organigrama'], ok: 1, por: 'Seis salidas, un error en planilla y cuatro firmas: eso lo entienden todos.' },
  { q: 'Trabajas en RR.HH. y el error te afecta a ti. ¿Qué haces?', ops: ['Callar, para no parecer interesada', 'Pedirlo por escrito, con fechas, como lo harías por otra persona', 'Arreglarlo tú sola en el sistema', 'Esperar a que se acuerden'], ok: 1, por: 'No te registres tú misma ni te quedes callada. Pídelo por el mismo camino que usarías para cualquiera.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'e1', t: '07:45', ch: 'documento', who: 'cesar', titulo: 'Un legajo sin nada adentro', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Archivo de RR.HH.', show: ['cumplimiento', 'calidad', 'personas'],
    body: () => `<p>«Lo encontré el lunes y pensé que era un error de dedo», dice César. Abre el cajón. Después del 45 hay un fólder más, con la etiqueta escrita a mano. «El martes te pregunté. Ayer ya no aguanté.»</p><p>Te da la hoja de control. <mark class="clave">Revísala como has revisado las otras cuarenta y cinco</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que falta o está mal.',
    doc: { t: 'Legajo 46 · hoja de control', sub: 'Asistente de RR.HH. · ingreso: hace tres semanas' },
    lines: [
      { id: 'contrato', t: 'Contrato de trabajo: «Betty lo ve después de la apertura».', bad: 'ley', why: 'Hace tres semanas que es «después». La relación de trabajo existe igual, pero sin el papel nadie sabe en qué condiciones.' },
      { id: 'alta', t: 'Alta en el T-Registro: en blanco.', bad: 'ley', why: 'Debió hacerse el día de ingreso. Sin alta, quizá tampoco hay seguro. Fue lo primero que aprendiste aquí.' },
      { id: 'dni', t: 'Copia de DNI: conforme.' },
      { id: 'examen', t: 'Examen médico ocupacional: «sin cupo esa semana».', bad: 'bp', why: 'Repartiste cincuenta cupos en la clínica. Ninguno fue para ti.' },
      { id: 'pago', t: 'Planilla del mes: no incluida.', bad: 'ley', why: 'El martes pagaron a todos. A ti, no. Lo supo César antes que tú.' },
      { id: 'induccion', t: 'Inducción: asistió. Cargo del reglamento: firmado.', duda: 'Está firmado porque la inducción la organizaste tú. Es lo único completo.' },
      { id: 'foto', t: 'Foto: sí. Es la del pase de visita.' },
    ],
    res: ({ missLey }) => ({ flags: ['legajo_propio'], cartera: { legajos: 'El 46 es el tuyo' },
      out: `${missLey ? 'César te señala la línea que saltaste. Te la saltaste porque era la tuya.' : 'Marcas las cuatro sin pensar, rápido, con oficio. Recién entonces lees el nombre.'} Es el tuyo. El primer día, Betty tenía diez minutos entre dos reuniones. El segundo fue la clínica. Después, la tienda. «Yo debí verlo», dice César. «Tú también», agrega, con mucho cuidado. «Borraste la fila.» Es verdad. La borraste tú.`,
      pro: { ok: 'Supiste leerlo. Eso ya lo sabes hacer.', risk: 'En tres horas presentas ante Gerencia. Vas a tener que decidir qué haces con esto y cuándo.', info: 'Guarda lo que demuestra tu ingreso: correos, mensajes, el pase de visita y las actas que firmaste.' }, kusi: ['triste', 'Borraste tu propia fila.'] }),
    rules: [[LEY, 'El alta en el T-Registro se hace dentro del día de ingreso. Si hay trabajo personal, pagado y bajo órdenes, se presume un contrato a plazo indeterminado (TUO del D. Leg. 728, art. 4).']],
    mirada: { ve: 'El inspector te preguntó desde cuándo trabajabas y lo anotó aparte. César te preguntó por tu sueldo. El vigilante, por tu credencial. Betty dejó de reírse. Cuatro personas vieron el hueco antes que tú, y tú eres la mejor de la empresa encontrando huecos. Cuidar a los demás puede ser una forma muy respetable de no mirarse.', visual: { tipo: 'linea', titulo: 'Las señales', hitos: [['Lunes', '«¿Y usted desde cuándo trabaja ahí?»'], ['Martes', '«¿A ti te llegó?»'], ['Miércoles', 'Betty deja de reírse'], ['Jueves', 'Un pase de visita']] } },
  },
  {
    id: 'e2', t: '09:00', ch: 'sistema', who: null, titulo: 'Quince minutos', banner: 'assets/esc/meta.webp', lugar: 'Tu escritorio', show: ['calidad', 'tiempo'],
    body: () => `<p>Te lavas la cara y vuelves al escritorio. La presentación sigue siendo a las once. Tienes veintidós láminas y quince minutos.</p><p>César te deja un café, el suyo. <mark class="clave">Quédate con tres ideas</mark>, las que de verdad cambiarían la tienda 14.</p>`,
    type: 'pick', n: 3, prompt: 'Elige tres ideas.', boton: 'Borrar las demás', resumen: 'Te quedaste con',
    cols: ['Idea', 'Qué la respalda'],
    rows: [
      { id: 'dias', cells: ['Conversaciones en los días 3, 10 y 30', 'Seis salidas entre el día 8 y el 12'] },
      { id: 'noche', cells: ['Turno noche con transporte resuelto antes de ofrecerlo', 'Tres de seis no podían volver a casa'] },
      { id: 'lista', cells: ['Una sola lista de control para todos, incluida la oficina', 'Cuatro cargos sin firma, y el legajo 46'] },
      { id: 'video', cells: ['Un video de bienvenida con dron', 'Se vería muy bien'] },
      { id: 'sesenta', cells: ['Contratar a 60 por si acaso', 'Lo pide Gerencia'] },
      { id: 'valores', cells: ['Un afiche con los valores de la empresa', 'La tienda 9 tiene uno'] },
    ],
    score: { dias: 4, noche: 4, lista: 4, video: -1, sesenta: -3, valores: 0 },
    res: (p, sc) => { const q = sc >= 12 ? 'buena' : sc >= 7 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, tiempo: 1 }, cartera: { t14: q === 'riesgosa' ? 'Presentación débil' : 'Tres ideas, tres pruebas' },
        out: q === 'riesgosa' ? 'Betty mira las láminas por encima de tu hombro. «Está bonito», dice. Cuando Betty dice «bonito» es que falta algo.' : 'Borras diecinueve láminas. En la tercera que queda escribes: «Una lista para todos. <b>También para nosotras</b>». Betty la lee al pasar. Se detiene. Mira el fólder que tienes sobre el escritorio, con un 46 escrito a mano. Se pone la mano en la frente y no dice nada, porque entra una llamada de Gerencia.',
        pro: { ok: 'Cada idea viene con lo que costó no tenerla.', risk: 'La tercera idea abre una puerta personal. Decide si quieres cruzarla delante de Gerencia.', info: 'Prepara un número por idea. Uno solo.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'preocupado', q === 'riesgosa' ? '«Bonito», dijo Betty. Mmm.' : 'Betty vio el fólder.'] }; },
    rules: [[BP, 'Una idea por cada cinco minutos. Una prueba por cada idea.']],
    mirada: { ve: 'Diecinueve láminas menos. Lo que queda no lo sacaste de un curso: lo sacaste de una vereda a las siete de la mañana, de una casa en Tambogrande y de cuatro firmas que faltaban. Un método es eso, tropiezos ordenados para que otro no se caiga en el mismo sitio.' },
  },
  {
    id: 'e3', t: '11:00', ch: 'presencial', who: null, titulo: 'Sesenta o cuarenta y cinco', banner: 'assets/foto2/presentacion.webp', lugar: 'Sala de Gerencia', show: ['calidad', 'confianza', 'personas'],
    body: () => `<p>El gerente mira el celular mientras hablas. Lo levanta cuando dices «veintidós horas y media». «Interesante», dice. «Pero en retail la gente se va. Es así. <mark class="clave">Contratamos sesenta, se quedan cuarenta y cinco, y nos ahorramos las conversaciones.</mark>»</p><p>Betty abre la boca. La cierra. Te toca a ti.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Ponerle los dos costos lado a lado: quince ingresos de más, con examen, uniforme e inducción, contra veintidós horas de conversación. Y proponer una prueba: la tienda 14, treinta días, y se compara.',
        res: { q: 'buena', fx: { calidad: 5, confianza: 3 }, flags: ['metodo_t14'], cartera: { t14: 'Aprobado: 45 personas y plan de 30 días, a prueba' },
          out: 'El gerente hace la cuenta en el celular, con cara de no creerla. «¿Quince exámenes médicos? ¿Quince uniformes?» Guarda el aparato. «A prueba», dice. «Si se van más de cuatro, volvemos a lo de siempre.» Son pocas. Es un trato duro. Betty te aprieta la rodilla debajo de la mesa.',
          pro: { ok: 'Hablaste en su idioma sin dejar el tuyo.', risk: 'Aceptaste una vara exigente: cuatro salidas. Escribe qué cuenta como salida antes de empezar.', info: 'Deja por escrito quién hará las 22 horas. Si no, serán tuyas y de noche.' }, kusi: ['celebra', '¡A prueba! ¡Dijo que sí!'] } },
      { id: 'b', label: 'Decirle que no se puede tratar a la gente como si fuera mercadería que se echa a perder.',
        res: { q: 'aceptable', fx: { etica: 2, confianza: -3, calidad: -1 }, flags: ['metodo_recortado'], cartera: { t14: 'Aprobado: 45 personas, sin seguimiento' },
          out: 'Hay un silencio incómodo. «Nadie dijo eso», responde el gerente, aunque más o menos lo había dicho. Aprueba las 45 y quita las conversaciones, «por ahora». Ganaste la frase y perdiste las 22 horas.',
          pro: { ok: 'Tenías razón en el fondo.', risk: 'Lo obligaste a defenderse cuando estaba por dudar.' }, kusi: ['pensando', 'Buena frase. Cara.'] } },
      { id: 'c', label: 'Aceptar las sesenta y pedir que al menos se hagan las conversaciones con quienes se queden.',
        res: { q: 'riesgosa', fx: { calidad: -3, personas: -4, confianza: 2 }, flags: ['metodo_recortado'], cartera: { t14: 'Aprobado: 60 personas' },
          out: '«¿Ves? Así se trabaja», dice el gerente, contento. Quince personas van a renunciar a otro empleo para venir a Sullana a ser el margen de error. No lo sabrán. Tú sí.',
          pro: { ok: 'Salvaste una parte del plan.', risk: 'Firmaste por adelantado la salida de quince personas que todavía no conoces.' }, kusi: ['triste', 'Quince personas, «por si acaso».'] } },
    ],
    rules: [[BP, 'Ante una costumbre, propone una prueba con fecha y con una medida acordada.']],
    mirada: { ve: 'El gerente no es insensible: aprendió el retail cuando la gente se iba y nadie preguntaba por qué. «Es así» suele ser el resumen de muchos años sin mirar. Discutirle los valores lo encierra. Una prueba de treinta días le permite cambiar de idea sin tener que admitir que estaba equivocado.', visual: { tipo: 'balanza', a: { t: 'Sesenta, por si acaso', items: ['15 exámenes de más', '15 uniformes de más', '15 personas que se irán'] }, b: { t: 'Cuarenta y cinco, con plan', items: ['22 horas y media', 'Transporte de noche', 'Una prueba de 30 días'] } } },
  },
  {
    id: 'e4', t: '12:40', ch: 'presencial', who: 'betty', titulo: 'En la escalera', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Escalera de la oficina central', show: ['personas', 'confianza', 'cumplimiento'],
    body: (n, F) => `<p>Betty se sienta en un escalón antes de que bajes. «Tu contrato», dice. «El primer día te dije: “Lo vemos mañana”. Tú me dijiste: “No se preocupe”.» Se ríe sin aire. «Las dos lo dijimos tan bien.»</p><p>${F.has('betty_12') ? '«El lunes te conté lo de la 12. Y el lunes ya te lo estaba haciendo a ti.»' : '«Yo prometí que en la 13 no iba a faltar un papel. Faltó el tuyo.»'} <mark class="clave">Te mira como tú miraste a Yorgelis</mark>. Espera que digas algo.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que entiendes cómo pasó y que no quieres callarlo: que te registren con la fecha real, te paguen el mes y te hagan el examen. Hoy, y por escrito.',
        res: { q: 'buena', fx: { etica: 4, cumplimiento: 5, confianza: 2, personas: 2 }, flags: ['te_defendiste'], cartera: { legajos: 'Regularización con fecha real, pedida' },
          out: 'Te sale con la voz más delgada de lo que esperabas. Betty asiente a cada cosa, como si la anotara. «¿Sabes que es la primera vez en tres semanas que me pides algo para ti?» No lo sabías. «Lo llevo ahora mismo a Gerencia.» En el descanso se voltea. «Gracias por no decirme “no se preocupe”.»',
          pro: { ok: 'Pediste lo tuyo con la misma claridad con que pides lo de otros.', risk: 'Betty puede salir mal parada con esto. No es tu culpa, y vas a sentir que sí.', info: 'Aunque Betty lo lleve, mándalo también por correo. Hoy.' }, kusi: ['animo', 'Te tembló la voz. Y lo dijiste igual.'] } },
      { id: 'b', label: 'Decirle que no se preocupe, que ya tiene bastante con la tienda 12 y que lo ven la próxima semana.',
        res: { q: 'riesgosa', fx: { personas: -4, cumplimiento: -4, confianza: 1 }, flags: ['te_callaste'], cartera: { legajos: 'El 46 sigue vacío' },
          out: 'Te sale perfecto, redondo, cálido. Lo dijiste igual que el primer día. Betty te agradece con los ojos húmedos. En el descanso de la escalera está César, que subía con dos cafés. Lo oyó todo. Deja uno en el pasamanos y baja sin decir nada.',
          pro: { ok: 'Cuidaste a una jefa que la está pasando mal.', risk: 'Si hoy te caes por esta escalera, nadie sabe si tienes seguro. Es la historia de la tienda 12.' }, kusi: ['triste', 'César dejó tu café y se fue.'] } },
      { id: 'c', label: 'Aceptar que te hagan el contrato con fecha de hoy: lo importante es que quede arreglado y no buscarle problemas a nadie.',
        res: { q: 'aceptable', fx: { cumplimiento: -2, personas: -1, confianza: 1 }, flags: ['te_fecharon_hoy'], cartera: { legajos: 'Contrato con fecha de hoy, propuesto' },
          out: 'Betty duda. «¿Con fecha de hoy?» Las dos se acuerdan al mismo tiempo de Rosa y de «la fecha que usted me diga». Quedan calladas. «No», dice Betty al final. «Eso no.» Esta vez fue ella la que te frenó a ti.',
          pro: { ok: 'Aceptaste que había que regularizar.', risk: 'Ibas a firmar sobre ti la misma mentira que el lunes no quisiste para Rosa.' }, kusi: ['pensando', 'El lunes dijiste que no. ¿Te acuerdas?'] } },
    ],
    rules: [[LEY, 'La fecha de ingreso es la real. De ella dependen el seguro, los beneficios y el tiempo de servicios.'], [BP, 'Pide para ti lo que exigirías para cualquiera.']],
    mirada: { ve: '«No se preocupe» fue la frase más cara de estas tres semanas. La dijiste por amable. Betty la aceptó por cansada. Nadie quiso hacer daño, y el resultado es una persona sin seguro trabajando en el área que asegura a los demás. La amabilidad necesita una fecha. Sin fecha, es una forma educada de desaparecer.', visual: { tipo: 'balanza', a: { t: 'Por los demás', items: ['Contratos en regla', 'Una hora para preguntas', '45 credenciales'] }, b: { t: 'Por ti', items: ['«No se preocupe»', '«Después lo reviso»', 'Un pase de visita'] } } },
  },
  {
    id: 'e5', t: '15:30', ch: 'correo', who: null, titulo: 'Un pedido como cualquier otro', banner: 'assets/esc/escritorio.webp', show: ['cumplimiento', 'calidad', 'confianza'],
    body: (n, F) => `<p>${F.has('te_callaste') ? 'César no se fue lejos. A las tres puso una hoja en blanco sobre tu teclado. «Escríbelo», dijo. «Como si fuera para Yorgelis.»' : 'Betty te pidió un correo para tener con qué insistir.'} Has escrito decenas de mensajes en estas tres semanas. Este te cuesta más que todos.</p><p><mark class="clave">Hazlo por alguien a quien aprecies. Resulta que eres tú</mark>.</p>`,
    type: 'compose', para: 'Para: Betty Seminario · Copia: César Chunga', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'hecho', t: 'El hecho', ops: [
        { id: 'h1', t: 'Trabajo en la empresa desde hace tres semanas, con horario y a cargo de Betty. No tengo contrato firmado, alta, examen médico ni pago de este mes.', ok: true, por: 'Cuatro datos. Ningún adjetivo.' },
        { id: 'h2', t: 'Disculpen la molestia, sé que están con mucha carga y no es nada urgente.', ok: false, por: 'Te disculpaste antes de decir qué pasa. Y sí es urgente.' }] },
      { id: 'pide', t: 'Lo que pides', ops: [
        { id: 'p1', t: 'Pido mi registro con la fecha real de ingreso, el pago del mes y la fecha de mi examen médico, a más tardar el lunes.', ok: true, por: 'Concreto y con plazo.' },
        { id: 'p2', t: 'Agradeceré que vean la forma de ayudarme cuando puedan.', ok: false, por: 'No es una ayuda. Y «cuando puedan» fue hace tres semanas.' }] },
      { id: 'prueba', t: 'Lo que adjuntas', ops: [
        { id: 'a1', t: 'Adjunto los correos desde mi primer día, las actas que firmé y la foto de mi pase de visita.', ok: true, por: 'Tu fecha real, demostrada por tu propio trabajo.' },
        { id: 'a2', t: 'Cualquiera de la tienda puede dar fe de que trabajo aquí.', ok: false, por: 'Es verdad. Pero no los pongas a ellos en medio.' }] },
    ],
    res: sel => { const b = ['h1', 'p1', 'a1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -2, personas: q === 'buena' ? 3 : 0 }, flags: q === 'riesgosa' ? [] : ['pedido_escrito'], cartera: { legajos: 'Pedido por escrito, 15:30' },
        out: q === 'riesgosa' ? 'César lo lee y te lo devuelve. «Yorgelis no habría mandado esto», dice. Lo reescribes.' : 'César imprime tu correo, le pone sello de recepción y te da el cargo. Con hora. «Tómale foto», te dice. «Yorgelis le toma foto.» Guarda la primera hoja en el fólder 46. Ya no está vacío.',
        pro: { ok: 'Lo escribiste con la claridad que le das a los demás.', risk: 'Tener razón por escrito no garantiza una respuesta justa. Está atenta a lo que propongan.', info: 'Conserva una copia fuera del correo de la empresa.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? 'Otra vez, sin disculparte.' : '¡Sello y todo! Foto, foto.'] }; },
    rules: [[BP, 'Hechos, pedido, plazo y pruebas. Sin pedir perdón por pedir.']],
    mirada: { ve: 'Te costó porque llevas tres semanas siendo la voz de otros. Para defender a don Santos no dudaste. Para escribir «no me han pagado», borraste tres comienzos. Esa diferencia es información sobre ti. Vale la pena mirarla antes de que otra empresa la descubra.' },
  },
  {
    id: 'e6', t: '18:00', ch: 'presencial', who: 'betty', titulo: '«Más simple para todos»', banner: 'assets/esc/alarma.webp', lugar: 'Oficina central, luces a medias', show: ['cumplimiento', 'etica', 'confianza'],
    body: () => `<p>Betty te enseña la respuesta de Gerencia en su pantalla. No la comenta. Un recibo por honorarios por las tres semanas y contrato desde el lunes. «Más simple para todos.» «Que no se comente.»</p><p>En el ensayo general, Wilmer propuso exactamente eso para sus dos patas del barrio. <mark class="clave">Aquel día explicaste por qué no</mark>.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle a Betty que no vas a emitir ese recibo, porque no fue un servicio independiente, y preguntarle si te acompaña el lunes a decírselo a Gerencia.',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 5, confianza: 0 }, flags: ['te_defendiste'], cartera: { legajos: 'Lunes, 8:00, con Gerencia' },
          out: 'Betty apaga la pantalla. «Podrían decir que no te quedas», dice. Lo sabes. «Podrían decirme lo mismo a mí.» También lo sabes. Se pone la casaca, busca las llaves y encuentra otra cosa: tu credencial, recién impresa. La mandó a hacer a mediodía, sin permiso. Dice tu nombre. El código es el 46. «El lunes», dice. «A las ocho. Las dos.»',
          pro: { ok: 'Aplicaste a tu caso la misma regla que a los patas de Wilmer.', risk: 'Te expones, y no hay garantía. Infórmate este fin de semana: el Ministerio de Trabajo orienta gratis.', info: 'Trabajaste con horario, jefa y herramientas de la empresa. Eso no es un servicio independiente.' }, kusi: ['triste', 'Tu credencial. Con tu nombre.'] } },
      { id: 'b', label: 'Emitir el recibo: son tres semanas, necesitas el dinero y el lunes ya tendrás contrato.',
        res: { q: 'riesgosa', fx: { cumplimiento: -4, etica: -3, tiempo: 2 }, flags: ['te_fecharon_hoy'], cartera: { legajos: 'Recibo por honorarios' },
          out: 'Abres la página para emitirlo. En «descripción del servicio» no sabes qué poner. ¿Cuarenta y cinco contratos? ¿Una queja escuchada? ¿Un viaje a Tambogrande? Escribes «servicios varios» y te quedas mirando esas dos palabras. Todavía no le das a enviar.',
          pro: { ok: 'Necesitar el sueldo es un motivo de verdad. Nadie debería juzgarte por eso.', risk: 'Estarías declarando que esas tres semanas no fueron lo que fueron.' }, kusi: ['triste', '«Servicios varios.»'] } },
      { id: 'c', label: 'Pedir el fin de semana para pensarlo, sin aceptar ni rechazar, y dejarlo por escrito.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, personas: 1, confianza: 0 }, flags: ['pedido_escrito'], cartera: { legajos: 'Respuesta pendiente, lunes' },
          out: 'Betty asiente: «Bien. Nadie firma nada cansada». Lo escribes en una línea: «Recibido. Respondo el lunes». En la combi haces la lista de lo que le preguntarías a cualquiera en tu lugar. Es una lista larga. La primera pregunta es: «¿Y por qué no?».',
          pro: { ok: 'No decidiste agotada ni presionada.', risk: 'El silencio puede leerse como un sí. Por eso fue bueno dejarlo escrito.' }, kusi: ['pensando', 'Nadie firma nada cansada. Anotado.'] } },
    ],
    rules: [[LEY, 'Un recibo por honorarios no convierte en independiente un trabajo con horario, órdenes y jefe: cuenta lo que ocurre en los hechos.']],
    mirada: { ve: 'Empezaste hace tres semanas preparando la llegada de cuarenta y cinco personas. Hoy sabes abrir una tienda, leer una boleta, buscar a alguien que no contesta y decirle que no a una jefa a la que quieres. Te faltaba un caso, y es el más difícil de todos, porque no puedes cerrar la carpeta al salir. El lunes, a las ocho, la persona que entra a pedir lo que le corresponde eres tú.', visual: { tipo: 'embudo', titulo: 'Tres semanas', niveles: [['Legajos completos', 45], ['Legajos pendientes', 1]] } },
  },
];

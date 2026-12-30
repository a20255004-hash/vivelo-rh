// Capítulo 13 · «Noventa días» · Semana 15, jueves. Termina el periodo de prueba y se ve quién se quedó, quién no y por qué.
// Recoge decisiones de los doce capítulos anteriores. Final abierto hacia el capítulo 14.
//
// Normas citadas y fuentes consultadas:
// - TUO de la LPCL, D.S. 003-97-TR: art. 10 (periodo de prueba), art. 18 (renuncia).
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=35
// - Ley 30709 y D.S. 002-2018-TR: diferencias salariales con criterios objetivos.
//   https://cdn.www.gob.pe/uploads/document/file/154890/2018-03-08_002-2018-TR__6353.pdf
// - Ley 29973, General de la Persona con Discapacidad: ajustes razonables en la selección y en el puesto.

export const CAP = {
  n: 13, titulo: 'Noventa días', dia: 'Semana 15, jueves', foto: 'assets/foto2/caminan.webp',
  lugar: 'Distribuidora Pacífico Sur · Tacna',
  inicio: '07:30', fin: '20:30', cierreHora: '20:10',
  apertura: 'Fines de febrero. Hace calor desde las siete. Hoy se cumplen tres meses de aquel miércoles en que ingresaron ocho personas.', boton: 'Ver quién sigue',
  kusi: 'El día que contratas a alguien no sabes si acertaste. Hoy se sabe un poquito más.',
  lead: 'Viste quién se quedó y quién no, decidiste sin una respuesta perfecta y te pidieron algo «mientras tanto».',
  reflexion: 'Si pudieras volver al primer lunes, ¿qué le dirías a la persona que eras?',
  siguiente: { n: 14, titulo: 'Mientras tanto', dia: 'Semana 16, lunes' },
  rel: { nieves: 0, daniela: 0, silvia: 0, milagros: 0, hugo: 0 },
};

const E = F => F?.has('elegido_lucia')
  ? { n: 'Lucía', ella: true, o: 'a', logro: 'El turno noche dejó de faltar: de once ausencias en noviembre a tres en febrero' }
  : F?.has('elegido_patricia')
    ? { n: 'Patricia', ella: true, o: 'a', logro: 'La exactitud del inventario subió de 96.8% a 99.1%' }
    : { n: 'Marco', ella: false, o: 'o', logro: 'El tiempo de carga por camión bajó de 74 a 58 minutos' };
const sigue = F => 8 - 1 - (F?.has('kevin_final') ? 1 : 0) - (F?.has('wilber_vetado') ? 1 : 0);

export const CARTERA = F => [
  { id: 'fijo', p: 'Operario/a de control de inventario', j: 'Walter · Operaciones', d: 6, e: 'Primer puesto fijo del año' },
  { id: 'turno', p: 'Jefe de turno', j: 'Walter · Operaciones', d: 12, e: F?.has('hugo_puerta') ? 'Hugo llegó a la final' : 'Entrevistas' },
  { id: 'cajera', p: 'Cajera de reparto', j: 'Gina · Contabilidad', d: 4, e: 'Perfil listo' },
  ...(F?.has('contra_puja') ? [{ id: 'supervisor', p: 'Supervisor de almacén', j: 'Walter · Operaciones', d: 0, e: 'Otra vez' }] : []),
];

export const FUTURO = {
  confirmada: ['La supervisión pasó el periodo de prueba, con acuerdos por escrito de ambos lados.', 'Uno de los acuerdos lo tiene que cumplir Walter.'],
  no_confirmada: ['Dejaron ir a la supervisión con los objetivos cumplidos.', 'El almacén no entendió por qué.'],
  salida_digna: ['La supervisión se fue contando la verdad.', 'Tienes una causa. Esta vez no la archives.'],
  silvia_quedo: ['Silvia se queda, con fecha y con cifra.', 'Raúl también va a preguntar.'],
  silvia_fue: ['Silvia se fue después de siete años.', 'Era la única que sabía las rutas de memoria.'],
  encargo_condiciones: ['Aceptaste cubrir a Rocío con fecha, límites y por escrito.', 'Capítulo 14.'],
  encargo_abierto: ['Aceptaste cubrir a Rocío «mientras tanto».', 'Milagros te escribió solo un emoji. Capítulo 14.'],
  encargo_no: ['Dijiste que no podías con los dos puestos.', 'Zegarra no está acostumbrado. Capítulo 14.'],
  carta_escrita: ['Dejaste una carta para quien venga después.', 'Alguien la va a encontrar.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Pacífico Sur', sub: 'Rocío, Kelly y tú', c: '#2F6B3F' },
  walter: { n: 'Walter Quispe', sub: 'Jefe de Operaciones', who: 'walter' },
  fernando: { n: 'Fernando Salas', sub: 'Gerente Comercial', who: 'fernando' },
  nuevo: { n: 'Supervisión de almacén', sub: 'Tres meses', c: '#C2703D' },
  yesenia: { n: 'Yesenia Apaza', sub: 'Exoperaria', who: 'yesenia' },
  milagros: { n: 'Milagros Barrios', sub: 'Exanalista de Selección', who: 'milagros' },
  abel: { n: 'Abel Nina', sub: 'Trabajó en la campaña', who: 'abel' },
  rosa: { n: 'Rosa Ccama', sub: 'Vendedora', c: '#7A9E3A' },
};

export const CORREOS = [
  { t: '08:10', de: 'Hugo Cárdenas', para: 'Analista de Selección', asunto: 'Entrevista final', html: '<p>Gracias por conseguir a la intérprete. Aviso con tiempo: si Walter habla mirando su tablet, no le leo los labios. A usted tampoco, cuando se tapa la boca con el lapicero.</p><p>Hugo</p>', si: 'hugo_puerta' },
  { t: '10:15', de: 'Kelly Ramos', para: 'Analista de Selección', asunto: 'Mis vacaciones', html: '<p>Pedí mis vacaciones. Las primeras en dos años. Rocío me las aprobó sin leer y después me dijo: «¿Y quién…?». Ya las había firmado. 😌</p><p>Kelly</p>' },
  { t: '15:40', de: 'Ing. Ricardo Zegarra · Gerente General', para: 'Analista de Selección', asunto: 'Horario 7 a 4', html: '<p>Leí su página de diciembre. La leí en diciembre. Haga la prueba con seis puestos. Quiero ver cuántos se quedan.</p><p>R. Zegarra</p>', si: 'causas_reales' },
];

export const WSP = [
  { chat: 'grupo', t: '07:35', de: 'Kelly', txt: 'Tres meses hoy de las ocho altas del infierno 🎂 traje queque' },
  { chat: 'rosa', t: '09:15', de: 'Rosa', txt: 'Señorita buenos días. Primer lugar en ventas de febrero!! Kevin quedó segundo por S/ 40 y no me habla jajaja', si: 'kevin_igual' },
  { chat: 'rosa', t: '09:15', de: 'Rosa', txt: 'Señorita le agradezco todo pero ya presenté mi carta. A Kevin le dieron mis bodegas. Usted sabe por qué', si: 'kevin_final' },
  { chat: 'fernando', t: '11:20', de: 'Fernando', txt: 'Colega, lo de Rosa… me equivoqué yo. No lo digas por ahí 😬', si: 'kevin_final' },
  { chat: 'abel', t: '12:10', de: 'Abel', txt: 'miss!! cierran la tienda del mall 😭 si sale algo me avisa? ya sé hacer liquidaciones de tanto leer la mía jaja', si: 'abel_bien' },
  { chat: 'yesenia', t: '13:25', de: 'Yesenia', txt: 'Señorita buenas tardes 🙏 mi prima me contó que van a poner un turno que sale a las 4. ¿Es verdad?', si: 'yesenia_puerta' },
  { chat: 'walter', t: '18:58', de: 'Walter', txt: 'Le escribo antes de las 9 para que vea.', si: 'walter_mensajes' },
  { chat: 'milagros', t: '19:20', de: 'Milagros', txt: '«Mientras tanto» 🙃', si: 'encargo_abierto' },
];

export const QUIZ = [
  { q: 'De ocho personas que ingresaron, siguen seis a los noventa días. ¿Qué puedes concluir?', ops: ['Que el proceso de selección fue malo', 'Que el 25% de la gente no se compromete', 'Todavía nada: falta saber por qué se fueron los dos', 'Que hay que contratar a diez la próxima vez'], ok: 2, por: 'El porcentaje te dice dónde mirar, no qué pasó. Sin las causas, cualquier conclusión es una opinión con decimales.' },
  { q: 'El último día del periodo de prueba, el jefe todavía duda. ¿Qué haces?', ops: ['Ampliarlo tres meses más con un correo', 'Revisar juntos el plan escrito: qué se cumplió y qué no', 'Que decida una moneda', 'Dejar pasar el día sin decir nada'], ok: 1, por: 'La ampliación no se improvisa al final: se pacta por escrito. Y dejar pasar el día también es decidir, sin decírselo a nadie.' },
  { q: 'Una supervisora con siete años recibe una oferta mejor. Su revisión salarial lleva tres meses «en proceso». ¿Qué falló?', ops: ['Ella, por buscar afuera', 'La empresa: prometió una revisión sin fecha', 'El mercado', 'Nada, es normal'], ok: 1, por: 'Una promesa sin fecha es una espera. Y quien espera, mira otros avisos.' },
  { q: 'Para un puesto fijo compiten una operaria con once campañas y una ingeniera. ¿Cómo decides?', ops: ['Por antigüedad: se lo ganó', 'Por título: es la más preparada', 'Definiendo qué exige el puesto y evaluando a ambas con eso', 'Por sorteo'], ok: 2, por: 'Los años y los títulos son indicios. Lo que compara es la misma prueba sobre lo que hará cada día.' },
  { q: 'Te piden cubrir a tu jefa «mientras tanto». ¿Qué es lo primero que conviene preguntar?', ops: ['Si te darán oficina', 'Hasta cuándo, con qué autoridad y qué dejas de hacer', 'Quién más podría', 'Nada: es una oportunidad'], ok: 1, por: 'Un encargo sin fecha ni límites deja de ser encargo y se vuelve tu puesto, sin tu sueldo.' },
];

const LEY = 'ley', POL = 'politica', BP = 'bp';

export const ESCENAS = [
  {
    id: 'n1', t: '08:00', ch: 'documento', who: null, titulo: 'Los ocho del miércoles', banner: 'assets/foto/plano-equipo.webp', lugar: 'Oficina de RR.HH.', show: ['calidad', 'etica', 'confianza'],
    body: (n, F) => { const e = E(F); return `<p>Queque de naranja sobre el archivador. Kelly corta rebanadas con una regla.</p><p>Abres tu lista. De los ocho que ingresaron aquel miércoles, <mark class="clave">siguen ${sigue(F)}</mark>. Yesenia no está. ${F.has('contra_puja') ? `Y ${e.n}, desde hace una semana, contesta «luego hablamos».` : `${e.n} sigue: hoy termina su periodo de prueba.`} ${F.has('kevin_final') ? 'Rosa Ccama presentó su carta ayer.' : ''}</p><p>Para el comité, alguien de Gerencia ya redactó unas conclusiones con tus números. Te pide que las revises.</p>`; },
    type: 'flag', prompt: 'Marca las conclusiones que los datos no sostienen. Si dudas, márcala también.',
    doc: { t: 'Retención a 90 días · Conclusiones', sub: 'Borrador del asistente de Gerencia · Fuente: Excel de Selección' },
    lines: [
      { id: 'a', t: 'De ocho ingresos de noviembre, la mayoría sigue trabajando a los noventa días.' },
      { id: 'b', t: 'Las madres con hijos pequeños no son un perfil estable para almacén.', bad: LEY, why: 'Sale de un solo caso, y convierte una causa (no hay quien cuide) en una regla discriminatoria.' },
      { id: 'c', t: 'La persona que salió de operaciones señaló el horario como motivo.' },
      { id: 'd', t: 'El proceso de selección mejoró en 100% respecto del año pasado.', bad: BP, why: 'El año pasado nadie midió la retención. No se puede mejorar 100% sobre un dato que no existe.' },
      { id: 'e', t: 'Los operarios que tuvieron a don Julio de acompañante cometieron menos errores en su primer mes.', duda: 'Puede ser cierto. Son tan pocos que conviene decir «parece» y seguir midiendo.' },
      { id: 'f', t: 'Quienes tienen otra oferta en la mano son desleales: hay que descartarlos.', bad: BP, why: 'Tener opciones no es un defecto, y «desleal» no es un dato.' },
      { id: 'g', t: 'En la campaña, tres de ocho salidas se debieron a un sueldo mayor en otro lugar.' },
    ],
    res: v => ({
      flags: [v.missLey ? 'conclusion_sesgada' : 'conclusion_justa'],
      out: v.missLey ? 'El comité recibe el documento a las nueve. En la línea dos, Yesenia se ha convertido en «las madres con hijos pequeños». Nadie en la sala sabe su nombre.' : 'Devuelves el borrador con tres líneas menos. El asistente se disculpa: «Es que así sonaba más contundente». Te quedas con ganas de contarle quién es Yesenia. Le devuelves el papel.',
      pro: { ok: 'Un dato dice lo que dice. Cuidar hasta dónde llega es parte de tu trabajo.', risk: 'Las conclusiones exageradas a tu favor también son falsas. Esa del 100% te convenía.', info: 'Junto al porcentaje, pon siempre cuántas personas son. «25%» asusta. «Dos de ocho» se puede conversar.' },
      kusi: v.missLey ? ['preocupado', 'Una persona se volvió una regla. Así empiezan.'] : ['celebra', 'Tachaste hasta la que te hacía quedar bien.'],
    }),
    rules: [[BP, 'Con pocos casos, reporta cantidades y causas, no solo porcentajes.'], [LEY, 'Una característica personal, como tener hijos, no puede volverse criterio de selección (Ley 26772).']],
    mirada: {
      ve: 'Los números de personas tienen una trampa: parecen objetivos y se leen con prejuicios. «No son un perfil estable» suena a análisis. Es la misma pregunta que Walter le hizo a Patricia aquel viernes, vestida de informe.',
      visual: { tipo: 'cambio', titulo: 'De la conclusión fácil a la que se sostiene', pares: [['«No son un perfil estable»', '«Una persona se fue por falta de horario»'], ['«Mejoramos 100%»', '«Es la primera vez que lo medimos»'], ['«Son desleales»', '«Recibió otra oferta»']] },
    },
  },
  {
    id: 'n2a', no: 'contra_puja', t: '09:15', ch: 'presencial', who: 'walter', titulo: 'El último día de prueba', banner: 'assets/foto/revisa.webp', lugar: 'Oficina de Operaciones', show: ['calidad', 'confianza', 'etica'],
    body: (n, F) => { const e = E(F); return `<p>Walter tiene el plan de noventa días encima del escritorio, con una mancha de café en la esquina. ${F.has('prueba_cortada') ? 'En diciembre le dijiste que podía decidir él solo. Se nota que lo ha estado pensando desde entonces.' : 'En diciembre quedaron en decidir con ese papel.'}</p><p>Lo que dice el papel: ${e.logro}. Un despacho equivocado en diciembre; ninguno más desde el doble control. Falta terminar la capacitación en el sistema.</p><p>«Los números están bien», dice. No suena contento. «<mark class="clave">Pero no me consulta. Toma decisiones y me avisa después.</mark>»</p>`; },
    type: 'choice', dilema: true,
    choices: [
      { id: 'c', label: 'Ampliar el periodo de prueba tres meses más, para que Walter se convenza. Con un correo basta.',
        res: { q: 'riesgosa', fx: { cumplimiento: -7, confianza: 1, personas: -3 }, flags: ['ampliacion_mala'],
          out: 'Kelly lee el correo y se saca los lentes. «Esto no vale. Si no lo pactaron por escrito cuando firmó, hoy a medianoche ya pasó la prueba, les guste o no.» Lo corriges a tiempo. A quien nadie le corrige nada es a la persona, que alcanzó a leerlo en copia.',
          pro: { ok: 'Querías darles tiempo a los dos.', risk: 'La ampliación se acuerda por escrito y se justifica por el tipo de puesto. No sirve para postergar una conversación.', info: 'Lo que Walter necesita no son tres meses: es decir en voz alta que se siente a un lado.' },
          kusi: ['preocupado', 'Kelly te salvó. Otra vez.'] } },
      { id: 'a', label: 'Separar las dos cosas: el plan está cumplido y se confirma hoy. Lo de «no me consulta» se conversa entre los dos, con ejemplos, contigo en la mesa.',
        res: { q: 'buena', fx: { calidad: 6, confianza: 3, etica: 4 }, rel: { walter: 1 }, flags: ['confirmada'],
          out: 'La conversación dura cuarenta minutos y tiene dos silencios feos. Walter pone un ejemplo. Recibe otro de vuelta: «Usted tampoco me consultó cuando cambió el turno de Elmer». Acuerdan qué se consulta y qué se avisa. Walter lee en voz alta su parte: «Nada después de las nueve, salvo accidente». Lo firma como si le sacaran una muela.',
          pro: { ok: 'No dejas que una molestia personal tape un trabajo cumplido, ni que un trabajo cumplido tape una molestia real.', risk: 'Un acuerdo firmado no cambia un carácter. Agenda una revisión en treinta días.', info: 'Cuando un jefe dice «los números están bien, pero…», lo importante viene después del «pero».' },
          kusi: ['celebra', 'Los dos tenían algo de razón. Qué fastidio, ¿no?'] } },
      { id: 'b', label: 'No confirmar: si el jefe directo no está cómodo, la relación no va a funcionar. Mejor hoy que dentro de un año.',
        res: { q: 'riesgosa', fx: { etica: -6, calidad: -6, confianza: -2 }, rel: { walter: -1 }, flags: ['no_confirmada'],
          out: 'Es legal hasta la medianoche. «¿Qué hice mal?», te pregunta. Tienes el papel en la mano y en el papel no hay nada mal. Walter no sale de su oficina en toda la mañana. A la una, don Julio empieza a cubrir el turno sin que nadie se lo pida.',
          pro: { ok: 'Es cierto que una mala relación con el jefe desgasta.', risk: 'Cumplió lo acordado y se va por una incomodidad que nunca se conversó. El almacén entero aprendió hoy cuánto valen los planes escritos.', info: 'Volverás a buscar supervisor. ¿Qué les dirás a los candidatos cuando pregunten qué pasó?' },
          kusi: ['triste', '«¿Qué hice mal?» Y no había qué contestarle.'] } },
    ],
    rules: [[LEY, 'Al terminar los tres meses, la persona alcanza protección contra el despido arbitrario. La ampliación se pacta por escrito (D.S. 003-97-TR, art. 10).'], [BP, 'Confirma o no confirma con el plan en la mano, y díselo a la persona el mismo día.']],
    mirada: {
      ve: 'Walter pidió, el primer día, alguien «que le hagan caso». Lo consiguió: ahora le hacen caso a otra persona. Muchas veces, el jefe que exige autonomía es el primero en extrañar que le pidan permiso. No es hipocresía. Es que nadie le avisó que delegar también se siente como perder.',
      visual: { tipo: 'balanza', a: { t: 'Lo que Walter pidió', items: ['Que decida', 'Que le hagan caso', 'No cubrir más el almacén'] }, b: { t: 'Lo que extraña', items: ['Que le pregunten', 'Ser quien sabe', 'El almacén'] } },
    },
  },
  {
    id: 'n2b', si: 'contra_puja', t: '09:15', ch: 'presencial', who: null, titulo: '«Luego hablamos»', banner: 'assets/foto2/pasillo.webp', lugar: 'Portón 3', show: ['calidad', 'personas', 'etica'],
    body: (n, F) => { const e = E(F); return `<p>${e.n} te espera afuera, con el casco en la mano y un sobre. No hace falta que lo abra.</p><p>«Me ofrecieron S/ 5,000.» En noviembre, a tres días del inventario, igualaste una contraoferta sin preguntar a nadie. <mark class="clave">Entró por una subasta. Se va por la siguiente.</mark></p><p>«No es solo la plata», agrega. «Pero si digo que es la plata, nadie se ofende.»</p>`; },
    type: 'choice',
    choices: [
      { id: 'a', label: 'Preguntarle por la parte que ofende. Decirle que la vas a llevar a donde haga falta, sin su nombre si lo prefiere.',
        res: { q: 'buena', fx: { etica: 6, calidad: 4, personas: 3 }, flags: ['salida_digna'],
          out: 'Se demora. «Los mensajes de noche. Y que nadie me contó por qué se fue el anterior.» Te da permiso de usar su nombre. «Que el siguiente sí lo sepa.» Quince minutos después estás delante de Zegarra diciendo en voz alta lo que Rocío escribió en un margen.',
          pro: { ok: 'Esta vez la causa no termina en una carpeta.', risk: 'Decirlo a Gerencia afecta a Walter y a Rocío. Ambos deberían enterarse por ti, antes.', info: 'Dos personas en cuatro meses por la misma razón: ya no es una anécdota.' },
          kusi: ['animo', 'Que el siguiente sí lo sepa.'] } },
      { id: 'b', label: 'Proponerle igualar otra vez. Volver a buscar cuesta más que la diferencia.',
        res: { q: 'riesgosa', fx: { etica: -4, calidad: -4, confianza: -5 }, flags: ['segunda_puja'],
          out: '«¿Y en mayo me vas a igualar otra vez?» Lo dice con cariño, que es peor. Rocío se entera por Kelly de lo que ofreciste. Silvia, también.',
          pro: { ok: 'La cuenta que haces es verdadera: reemplazar es caro.', risk: 'Te acaba de decir que no es solo la plata, y le ofreciste plata.', info: 'Escucha la segunda frase. Casi siempre es la importante.' },
          kusi: ['preocupado', 'Te lo dijo. «No es solo la plata.»'] } },
      { id: 'c', label: 'Agradecerle, exonerarle el preaviso y desearle lo mejor. Hoy hay demasiado que hacer.',
        res: { q: 'aceptable', fx: { personas: 1, tiempo: 3 },
          out: 'Es una despedida limpia. En el casillero «motivo» del Excel pones: sueldo. Es verdad a medias, igual que la carpeta de octubre.',
          pro: { ok: 'No rogaste ni castigaste.', risk: 'Te dejó una puerta abierta y no entraste: «si digo que es la plata, nadie se ofende».', info: 'La próxima persona que contrates para ese puesto heredará lo que no preguntaste.' },
          kusi: ['pensando', '«Sueldo.» ¿Segura?'] } },
    ],
    rules: [[BP, 'Una contraoferta igualada sin criterio compra tiempo, no compromiso.'], [BP, 'En una salida, pregunta por el segundo motivo.']],
    mirada: {
      ve: 'Duele porque lo viste venir. Rocío te lo dijo al cerrar la quincena: quien entra por una subasta suele irse por la siguiente. Pero el sueldo fue la puerta de salida, no el motivo para buscarla. Las dos cosas son ciertas, y solo una aparece en la carta.',
      visual: { tipo: 'linea', titulo: 'Un puesto, dos salidas', hitos: [['Octubre', 'Se va Pacheco: «sueldo»'], ['Noviembre', 'Se iguala una contraoferta'], ['Diciembre', 'Mensajes a las 23:31'], ['Febrero', 'Segunda salida: «sueldo»']] },
    },
  },
  {
    id: 'n3', t: '10:50', ch: 'presencial', who: 'nieves', titulo: 'Un solo puesto fijo', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Almacén central', show: ['etica', 'calidad', 'personas'],
    body: (n, F) => `<p>Se abrió un puesto permanente: control de inventario. Uno.</p><p>${F.has('nieves_afuera') ? 'Nieves volvió. Se enteró por Yesenia, dejó el carrito con su sobrino y llegó con sus papeles en una bolsa de arroz. No te saluda por tu nombre.' : 'Nieves hizo su undécima campaña y se quedó en febrero cubriendo descansos.'} «Yo cuento sin máquina, señorita. Pregúntele a cualquiera.»</p><p>${F.has('daniela_descartada') ? 'También postula Ramiro, del turno noche, siete años en la casa: sabe usar el sistema y enseña mal, porque se desespera.' : 'También postula Daniela. En enero dibujó un flujo que ahorró cuarenta minutos por turno, y firmó el dibujo con sus iniciales, chiquito, por si alguien se molestaba.'}</p><p><mark class="clave">Las dos candidaturas son buenas. Una de las dos se va a quedar afuera por ti.</mark></p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'b', label: 'Dárselo a Nieves: once campañas, 54 años. Si no es ahora, ¿cuándo? La otra persona tiene más oportunidades por delante.',
        res: { q: 'aceptable', fx: { personas: 3, etica: -2 }, rel: { nieves: 1 }, flags: ['fijo_nieves'],
          out: 'Nieves se sienta en una caja. No llora: se queda mirando sus manos. A la otra persona le explicas que «esta vez pesó la trayectoria». Asiente. «¿Qué me faltó?» No le faltó nada. No se lo dijiste porque no supiste cómo.',
          pro: { ok: 'Reconoces algo que la empresa le debía desde hace años.', risk: 'Decidiste por justicia con una y no la evaluaste, ni a ella ni a la otra. Nieves habría podido ganarlo.', info: 'Reparar una deuda y elegir para un puesto son dos decisiones distintas. Mezclarlas les resta a las dos.' },
          kusi: ['pensando', 'Se lo merecía. ¿Y la otra persona?'] } },
      { id: 'c', label: 'Dárselo a quien maneja mejor el sistema. El puesto va a ser cada vez más digital, y hay que pensar a futuro.',
        res: { q: 'aceptable', fx: { calidad: 2, personas: -3 }, rel: { nieves: -1 }, flags: ['fijo_sistema'],
          out: 'Es un argumento sólido y lo explicas bien. Nieves te escucha hasta el final. «O sea que cuento bien, pero cuento viejo.» Se lleva su bolsa. Le ofreces capacitación. «¿Para el próximo que se abra?», pregunta. Las dos sacan la cuenta de cuándo sería eso.',
          pro: { ok: 'Miras lo que el puesto será, no solo lo que fue.', risk: '«A futuro» se usa mucho para no decir «edad». Si el sistema se aprende en dos semanas, no debería decidir.', info: '¿Lo mediste o lo supusiste?' },
          kusi: ['triste', '«Cuento viejo.» Uf.'] } },
      { id: 'a', label: 'Hacer lo mismo que hiciste con don Julio: convocatoria interna, prueba igual para todos y dos evaluadores. Aunque tome cuatro días más.',
        res: { q: 'buena', fx: { etica: 5, calidad: 5, tiempo: -3 }, flags: ['fijo_prueba'],
          out: 'Nieves cuenta un pasillo entero sin lector y se equivoca en una caja. Con el lector, tarda el doble y se le escapa una palabrota. La otra persona es rápida, y nadie le entiende cuando explica. Quedan a dos décimas. El puesto es de Nieves. Esa tarde, quien perdió por dos décimas recoge su mochila. No se siente como una victoria.',
          pro: { ok: 'Puedes mirar a los ojos a las dos y contarles lo mismo.', risk: 'Un proceso justo no evita que alguien se quede fuera. Solo evita que se quede fuera sin saber por qué.', info: 'Dos décimas son casi un empate. ¿Hay otro lugar para la segunda? Esa conversación, hoy.' },
          kusi: ['animo', 'Fue justo. Y dolió igual. Las dos cosas caben.'] } },
    ],
    rules: [[BP, 'Define qué exige el puesto antes de mirar quién postula.'], [BP, 'A quien queda segundo se le cuenta qué tuvo, qué faltó y qué sigue.']],
    mirada: {
      ve: 'En los cursos, el candidato correcto está escondido y hay que descubrirlo. En la vida, a veces hay dos. Elegir bien no te va a quitar el nudo en la garganta. Si algún día deja de aparecer, cambia de trabajo.',
      visual: { tipo: 'balanza', a: { t: 'Lo que se puede medir', items: ['Exactitud al contar', 'Uso del sistema', 'Cómo enseña a otros'] }, b: { t: 'Lo que pesa y no se mide', items: ['Once diciembres', 'Un título escondido', 'Quién tiene otra puerta'] } },
    },
  },
  {
    id: 'n4', t: '13:10', ch: 'presencial', who: 'silvia', titulo: 'Siete años y tres meses', banner: 'assets/esc/decide.webp', show: ['personas', 'etica', 'confianza'],
    body: (n, F) => `<p>Silvia Coaquira nunca viene a RR.HH. Hoy viene, cierra la puerta y te enseña su celular: una carta oferta. Otra distribuidora. S/ 4,300.</p><p>${F.has('silvia_criterio') || F.has('oferta_excepcion') ? '«En noviembre me explicaste los criterios. Me gustó. En enero pregunté cuándo. En febrero pregunté cuándo.»' : F.has('silvia_cifra') ? '«En noviembre me dijiste cuánto ganaba la nueva supervisión. Desde ese día hago mi trabajo y resto.»' : '«En noviembre me dijiste que no había diferencias. Me mentiste, o no sabías. No sé cuál prefiero.»'}</p><p>«No quiero irme. <mark class="clave">Me da vergüenza tener que irme para que me hagan caso.</mark> Tengo hasta mañana.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que tiene razón en la espera. Pedir hoy una reunión con Zegarra y llegar con lo que falta: criterio, cifra y fecha. Y contarle cómo salió, sea lo que sea.',
        res: { q: 'buena', fx: { etica: 6, confianza: 2, personas: 4, tiempo: -4 }, rel: { silvia: 1 }, flags: ['silvia_quedo'],
          out: 'Zegarra mira la tabla: siete años, dos rutas nuevas, S/ 3,700. «¿Y por qué no me lo trajeron en diciembre?» Porque nadie le puso fecha. S/ 4,000 desde marzo. Es menos que la otra oferta. Silvia lo piensa toda la tarde. «Me quedo. Pero no por ustedes. Por mis choferes.» Te sirve cualquier motivo.',
          pro: { ok: 'No es una contraoferta de pánico: era una revisión comprometida que llegó tarde.', risk: 'Raúl gana S/ 3,400 y lleva dos años. Prepara la respuesta antes de que pregunte.', info: 'S/ 4,000 pasa el tope de la banda. Queda por escrito el criterio, o el próximo caso empieza de cero.' },
          kusi: ['animo', 'Se queda por sus choferes. Se acepta.'] } },
      { id: 'c', label: 'Ser honesta: que tome la oferta. Aquí la revisión lleva tres meses parada y no puedes prometerle nada.',
        res: { q: 'aceptable', fx: { etica: 3, confianza: -4, personas: 2 }, flags: ['silvia_fue'],
          out: 'Silvia se ríe por primera vez desde que la conoces. «Eres la única que no me ha dicho “ten paciencia”.» Se va el quince. Transporte tarda dos meses en aprender lo que ella sabía sin mirar. Todavía no sabes si le hiciste un favor o si te rendiste rápido.',
          pro: { ok: 'No la retuviste con una promesa que no puedes cumplir.', risk: 'Diste por perdida una pelea que no se había dado: nadie le había llevado el caso completo a quien decide.', info: 'Había un día. Se podía hacer una llamada.' },
          kusi: ['pensando', 'Fuiste honesta. ¿Y si preguntabas primero?'] } },
      { id: 'b', label: 'Pedirle un poco más de paciencia: Rocío lo tiene en agenda y seguro sale en abril.',
        res: { q: 'riesgosa', fx: { etica: -4, confianza: -4, personas: -4 }, rel: { silvia: -2 }, flags: ['silvia_fue'],
          out: '«Abril.» Guarda el celular. «¿Sabes cuántos abriles llevo?» La carta de renuncia llega a las cuatro, impresa, impecable, con copia a Zegarra. Agradece por las oportunidades. No menciona ninguna.',
          pro: { ok: 'Crees de verdad que saldrá.', risk: 'Es la misma respuesta que la trajo hasta aquí. «Paciencia» es lo que se le pide a quien no se piensa atender.', info: 'Si no hay fecha, no digas una. Mucho menos «seguro».' },
          kusi: ['triste', 'Le pediste lo único que ya no le quedaba.'] } },
    ],
    rules: [[LEY, 'Las diferencias salariales se explican con criterios objetivos (Ley 30709).'], [BP, 'Una revisión salarial se compromete con fecha y responsable, o no se compromete.']],
    mirada: {
      ve: 'Pasaste dos semanas peleando el sueldo de alguien que recién llegaba. Silvia llevaba siete años y mandó un correo de tres líneas. Quien ya está adentro reclama bajito, y por eso se le atiende al último. La selección no termina en la puerta: lo que ofreces afuera se compara adentro.',
      visual: { tipo: 'rango', titulo: 'Lo que ve Silvia (S/ mensuales)', min: 3000, max: 4600, banda: [3200, 3900], marcas: [['Raúl, 2 años', 3400], ['Silvia, 7 años', 3700], ['Tope', 3900], ['La otra oferta', 4300]] },
    },
  },
  {
    id: 'n5', t: '15:30', ch: 'presencial', who: 'julio', titulo: 'Don Julio ya no quiere', banner: 'assets/foto/mentora.webp', lugar: 'Zona de despacho', show: ['personas', 'calidad', 'etica'],
    body: (n, F) => `<p>Don Julio ordena guías, igual que el primer martes. Tiene lentes nuevos y un cuaderno escolar con forro de Alianza Lima.</p><p>${F.has('julio_plan') ? 'Va por su segundo módulo en el CEBA nocturno. Sacó 16 en matemática y lo ha contado en tres áreas.' : F.has('julio_reserva') ? 'Esperó dos meses la «reserva» que le mencionaste. Un día se cansó y se matriculó solo en el CEBA.' : 'Se matriculó en el CEBA nocturno. No te lo dijo a ti: se lo dijo a Kelly.'}</p><p>«Hija, me ofrecieron ser encargado de turno. Oficial.» Era lo que quería. <mark class="clave">«Y me he dado cuenta de que ya no quiero.»</mark></p>`,
    type: 'ask', max: 2, prompt: 'Pregúntale dos cosas.',
    opts: [
      { id: 'porque', label: '¿Qué cambió?', info: '«Que lo vi de cerca. En diciembre cubrí unas tardes y me gustó mandar. En enero vi a la nueva supervisión dormida sentada, y dije: a los sesenta y uno, ¿para qué?» Se ríe. «Tanto que lo pedí, ¿no? Uno también se equivoca queriendo.»' },
      { id: 'pena', label: '¿Le da pena?', info: '«Un poco. Mi señora ya le había dicho a todo el mundo.» Limpia los lentes con el polo. «Pero me da más pena decirle que sí a algo por no quedar mal.»' },
      { id: 'entonces', label: '¿Y qué sí le gustaría?', info: '«Enseñar. Que el que entra no pase vergüenza su primer día.» Lo dice mirando a otro lado. «Eso no es un puesto, ¿no?» Piensas que debería serlo. Piensas en cuántos se habrían quedado.' },
      { id: 'estudio', label: '¿Va a seguir estudiando, entonces?', info: '«Claro. ¿Quién ha dicho que uno estudia para que lo asciendan?» Te muestra el cuaderno: hay un problema de fracciones con cajas de leche. «Esto yo lo hacía de memoria. Ahora sé por qué sale.»' },
    ],
    res: picks => ({
      q: null, fx: { personas: 4, calidad: picks.includes('entonces') ? 4 : 1 }, rel: { julio: 1 },
      flags: picks.includes('entonces') ? ['julio_instructor'] : ['julio_tranquilo'],
      out: picks.includes('entonces') ? 'Escribes en tu cuaderno: «Instructor de ingreso. Medio turno. ¿Cuánto nos ahorra?». Don Julio lee al revés, desde su lado de la mesa. «Póngale signo de pregunta a lo de medio turno», te dice. «Capaz me gusta.»' : 'Vuelve a sus guías. Lo ves sacar punta a un lápiz con la navaja, sin apuro. Hace tres meses te dijo que un perfil no sabe nada. Sigue teniendo razón.',
      kusi: ['feliz', 'Cambió de opinión. ¡Qué lujo poder hacerlo!'],
    }),
    mirada: {
      ve: 'Ibas a hacer feliz a don Julio dándole lo que pidió en noviembre. Él cambió. La gente cambia de deseo sin avisar, y los planes de carrera casi nunca preguntan dos veces. Vuelve a preguntar, sobre todo cuando creas que ya sabes la respuesta.',
      visual: { tipo: 'cambio', titulo: 'Lo que quería y lo que quiere', pares: [['Ser supervisor', 'Que nadie pase vergüenza su primer día'], ['Terminar la secundaria para ascender', 'Terminarla para entenderla'], ['Que lo llamen', 'Que le pregunten']] },
    },
  },
  {
    id: 'n6', t: '17:15', ch: 'presencial', who: 'rocio', titulo: 'Rocío tiene que parar', banner: 'assets/foto/reunion-jefa.webp', show: ['confianza', 'tiempo', 'personas'],
    body: (n, F) => `<p>Rocío se sienta en el borde de tu escritorio. Nunca se sienta ahí.</p><p>«Me operan el martes. Nada feo. Tres semanas.» ${F.has('pacheco_dicho') ? 'Desde diciembre habla contigo distinto: más lento, con menos frases de jefa.' : F.has('pacheco_filtrado') ? 'Desde diciembre se cuida al hablar contigo. Hoy no se cuida, y eso te dice cuánto le cuesta.' : 'Lo dice rápido, como quien pasa por un charco.'} «Hace un año que el médico me lo dice. Yo te decía a ti que apagaras el celular.»</p><p>Zegarra ya decidió: tú la cubres. Sin cambio de sueldo ni de cargo. <mark class="clave">«Mientras tanto», escribió.</mark> En esta empresa ya oíste esa frase. Es la que le dijeron a Walter cuando se fue Pacheco.</p>`,
    type: 'choice', prompt: '¿Qué le respondes a Zegarra?', dilema: true,
    choices: [
      { id: 'b', label: 'Que sí, claro. Es por Rocío, son tres semanas, y es una oportunidad enorme.',
        res: { q: 'aceptable', fx: { confianza: 5, tiempo: -8 }, flags: ['encargo_abierto'],
          out: 'Zegarra contesta: «Bien». Te da orgullo y te da vértigo, y no sabes cuál es más grande. Al cerrar la laptop te acuerdas de Milagros, que decía que eran muchos y lo decía riéndose.',
          pro: { ok: 'Te atreves, y cuidas a Rocío cuando le toca.', risk: 'Vas a hacer dos trabajos con el tiempo de uno, y nadie sabrá cuál estás dejando de hacer. Ni tú.', info: 'Todavía estás a tiempo de contestar un segundo correo.' },
          kusi: ['animo', 'Vas a poder. ¿Pero tienes que poder con todo?'] } },
      { id: 'a', label: 'Que sí, por escrito: hasta qué fecha, qué puedes decidir, qué procesos se pausan y cuánto se paga por el encargo.',
        res: { q: 'buena', fx: { confianza: 3, calidad: 4, tiempo: 1 }, rel: { rocio: 1 }, flags: ['encargo_condiciones'],
          out: 'Lo lees seis veces antes de mandarlo. Te suena exigente. Rocío, a tu lado, dice bajito: «A mí nunca se me ocurrió pedir eso. Siete años». Zegarra tarda dos horas. Acepta tres de cuatro. Lo del pago «lo vemos». Le contestas: «¿Qué día lo vemos?».',
          pro: { ok: 'Aceptas el reto y proteges el trabajo, el tuyo y el del área.', risk: 'Alguien dirá que «recién llegaste y ya pides». Lo dirá cualquiera que nunca haya pedido.', info: 'Las condiciones no son desconfianza. Son lo mismo que tú le exiges a una carta oferta.' },
          kusi: ['celebra', '«¿Qué día lo vemos?» ¡Esa eres tú!'] } },
      { id: 'c', label: 'Que no. Tres meses no te alcanzan para reemplazarla, y hacerlo mal también les cuesta a las personas.',
        res: { q: 'aceptable', fx: { etica: 3, confianza: -3, personas: 2 }, flags: ['encargo_no'],
          out: 'Zegarra no contesta. Rocío sí: «Gracias. Yo tampoco habría sabido decir que no». No sabes si es un elogio. A las seis, la asistente de Gerencia pregunta si al menos puedes «ver lo urgente». Lo urgente es todo.',
          pro: { ok: 'Conoces tu límite, y lo dices antes y no a la mitad.', risk: 'Un «no» solo deja el hueco abierto, y suele llenarse igual contigo. Un «no, pero esto sí» lo delimita.', info: 'Kelly se va de vacaciones el lunes. ¿Alguien lo sumó?' },
          kusi: ['pensando', 'Decir que no también es saber trabajar. ¿Y ahora quién?'] } },
    ],
    rules: [[BP, 'Un encargo temporal se acepta con fecha de fin, facultades, prioridades y compensación, por escrito.']],
    mirada: {
      ve: 'Casi todas las personas agotadas que vas a conocer empezaron con un «mientras tanto». Nadie las obligó. Les tuvieron confianza. Por eso es tan difícil decir algo: la carga vino envuelta en un reconocimiento.',
      visual: { tipo: 'linea', titulo: 'Los «mientras tanto» de Pacífico Sur', hitos: [['Octubre', 'Walter cubre el almacén'], ['El año pasado', 'Milagros cubre cuarenta ingresos'], ['Hace siete años', 'Rocío cubre RR.HH. «hasta que llegue alguien»'], ['Marzo', 'Tú']] },
    },
  },
  {
    id: 'n7', t: '19:10', ch: 'documento', who: null, titulo: 'LEEME', banner: 'assets/esc/escritorio.webp', lugar: 'Oficina de RR.HH., ya vacía', show: ['calidad', 'personas', 'etica'],
    body: (n, F) => `<p>Queda media rebanada de queque. En el Excel hay una pestaña que creaste en noviembre, «LEEME», para quien venga después. Está casi vacía.</p><p>Nadie te la pidió. Piensas en Milagros, que quiso escribir algo así y no tuvo tiempo. <mark class="clave">Hoy sí sabes qué poner.</mark></p>`,
    type: 'compose', boton: 'Guardar la carta', para: 'Para: quien venga después', prompt: 'Elige una frase de cada parte. Aquí nadie te corrige: es tu carta.',
    slots: [
      { id: 'puesto', t: 'Sobre el puesto', ops: [
        { id: 'a1', t: 'No eliges personas. Ayudas a que dos partes se digan la verdad antes de comprometerse.', ok: true, por: 'Lo aprendiste con un aviso, una carta oferta y una carpeta.' },
        { id: 'a2', t: 'La mitad es calcular, la otra mitad es llamar. Las dos se hacen con sueño.', ok: true, por: 'Quien la lea se va a reír. Después no.' },
        { id: 'a3', t: 'Es el mejor trabajo de RR.HH.', ok: null, por: 'Quizá para ti. Deja que lo descubra.' },
      ] },
      { id: 'gente', t: 'Sobre la gente', ops: [
        { id: 'b1', t: 'Walter ladra cuando tiene miedo. Pregúntale de qué.', ok: true, por: 'A ti te tomó tres meses.' },
        { id: 'b2', t: 'Desconfía de todos hasta que demuestren lo contrario.', ok: false, por: 'Es lo que se escribe después de un mal día. No es lo que hiciste.' },
        { id: 'b3', t: 'Pregúntale a don Julio qué quiere. Y vuelve a preguntarle el otro año.', ok: true, por: 'La gente cambia de deseo sin avisar.' },
      ] },
      { id: 'error', t: 'Un error tuyo', ops: [
        { id: 'c1', t: 'Alguna vez dije que sí por no incomodar. Me costó más que haber incomodado.', ok: true, por: 'Contar un error propio es lo más útil de toda la carta.' },
        { id: 'c2', t: 'No cometí errores importantes.', ok: false, por: 'Quien la lea va a pensar que es la única que se equivoca.' },
        { id: 'c3', t: 'Le creí a un porcentaje antes de preguntar por la persona.', ok: true, por: 'Pasa más de lo que se cuenta.' },
      ] },
      { id: 'cuida', t: 'Para cerrar', ops: [
        { id: 'd1', t: 'Si te piden algo «mientras tanto», pregunta hasta cuándo.', ok: true, por: 'Una pregunta que vale por la carta entera.' },
        { id: 'd2', t: 'La clave del portal está en el gestor del área. Mi teléfono, abajo. Contesto de día.', ok: true, por: 'Práctico, amable y con un límite.' },
        { id: 'd3', t: 'Suerte.', ok: null, por: 'Milagros también escribió «suerte!!».' },
      ] },
    ],
    res: sel => {
      const v = Object.values(sel), malas = ['b2', 'c2'].filter(x => v.includes(x)).length;
      return {
        q: malas ? 'aceptable' : 'buena', fx: { calidad: 3, personas: malas ? 0 : 4, etica: v.includes('c2') ? -2 : 3 }, flags: ['carta_escrita'],
        out: malas ? 'La guardas. Antes de apagar la luz la vuelves a leer y una de las frases te suena a otra persona, alguien más dura. La dejas. Mañana quizá la cambias.' : 'La guardas. Apagas la luz. En la vereda está el carrito de Nieves, humeando. Te sirve un vaso sin preguntar. Esta vez no te lo cobra. «Es que ya es de la casa», dice, y no sabes si habla del emoliente o de ti.',
        pro: { ok: 'Conviertes tres meses de experiencia en algo que otra persona puede usar.', risk: 'Una carta no reemplaza una entrega de cargo. Pero es lo que se recuerda.', info: 'Ponle fecha. Vas a querer releerla.' },
        kusi: ['feliz', 'Esa carta la habrías querido leer tú, el primer lunes.'],
      };
    },
    mirada: {
      ve: 'En tres meses pasaron por tus manos unas doscientas personas. Ocho se sentaron en un escritorio o se pusieron un casco por algo que tú escribiste. Algunas ya se fueron. A ninguna la elegiste del todo bien ni del todo mal. Eso es Selección: decidir con cuidado sobre algo que nadie puede saber por completo, y volver al día siguiente.',
      visual: { tipo: 'linea', titulo: 'Tus tres meses', hitos: [['Noviembre', 'Aprendiste el proceso'], ['Diciembre', 'Aprendiste que la gente se va'], ['Enero', 'Aprendiste a sumar las causas'], ['Febrero', 'Aprendiste a preguntar «hasta cuándo»']] },
    },
  },
];

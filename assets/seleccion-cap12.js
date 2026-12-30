// Capítulo 12 · «Ya no regreso» · Semana 5, miércoles. Plena campaña: rotación, un error caro y una verdad que Rocío guardó.
// Yesenia se va aunque hayas hecho todo bien. No todo lo que sale mal es una falla del proceso.
//
// Normas citadas y fuentes consultadas:
// - TUO de la LPCL, D.S. 003-97-TR: art. 10 (periodo de prueba de tres meses; la ampliación se pacta por escrito), art. 18 (renuncia con
//   30 días de anticipación; el empleador puede exonerar el plazo; si no responde en tres días, se da por aceptado).
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=35
// - D.Leg. 713 y D.S. 012-92-TR, art. 23: vacaciones truncas desde un mes de servicios.
// - Ley 29783, de Seguridad y Salud en el Trabajo: deber de prevención.

export const CAP = {
  n: 12, titulo: 'Ya no regreso', dia: 'Semana 5, miércoles', foto: 'assets/foto2/tension.webp',
  lugar: 'Almacén central · Distribuidora Pacífico Sur',
  inicio: '06:30', fin: '21:00', cierreHora: '20:30',
  apertura: 'Han pasado dos semanas. Hoy es 17 de diciembre, hay villancicos en el almacén y cuatro casilleros con la llave puesta.', boton: 'Pasar lista',
  kusi: 'Hoy va a doler un poquito. No te suelto.',
  lead: 'Viste irse a gente que elegiste bien, separaste un error de una excusa para despedir y descubriste lo que Rocío no te había contado.',
  reflexion: 'Hiciste las cosas bien y alguien igual se fue. ¿Qué haces con eso?',
  siguiente: { n: 13, titulo: 'Noventa días', dia: 'Semana 15, jueves' },
  rel: { nieves: 0, daniela: 0, abel: 0, milagros: 0, ramiro: 0 },
};

const E = F => F?.has('elegido_lucia')
  ? { n: 'Lucía', ella: true, lo: 'la', o: 'a' }
  : F?.has('elegido_patricia') ? { n: 'Patricia', ella: true, lo: 'la', o: 'a' } : { n: 'Marco', ella: false, lo: 'lo', o: 'o' };
// Entraron 15 y salieron 8 en total. Con reserva se cubrieron cuatro; sin reserva, ninguno.
const quedan = F => (F?.has('embudo_corto') ? 7 : 11);

export const CARTERA = F => [
  { id: 'campana', p: 'Operarios de campaña (15)', j: 'Walter · Operaciones', d: 17, e: `Hoy quedan ${quedan(F)}` },
  { id: 'practicante', p: 'Practicante de marketing', j: 'Comercial', d: 33, e: 'Ingresó el lunes' },
  { id: 'despacho', p: 'Auxiliar de despacho', j: 'Walter · Operaciones', d: 90, e: 'Cerrado' },
  { id: 'turno', p: 'Jefe de turno', j: 'Walter · Operaciones', d: 19, e: 'En pausa hasta enero' },
];

export const FUTURO = {
  causas_reales: ['Le mostraste a Gerencia por qué se va la gente, con números.', 'Zegarra no contestó. Pero pidió el archivo.'],
  causas_gente: ['En tu informe, la culpa es de quienes se fueron.', 'Es la versión más cómoda. Volverá en enero.'],
  prueba_con_datos: ['La decisión sobre la supervisión se tomará con el plan de noventa días.', 'Capítulo 13.'],
  prueba_cortada: ['Walter tiene tu visto bueno para no pasar a la supervisión del periodo de prueba.', 'Capítulo 13.'],
  informe_error_limpio: ['El informe del despacho equivocado cuenta hechos, no culpables.', 'Alguien lo leerá en febrero.'],
  informe_error_sucio: ['El informe del despacho equivocado quedó con opiniones de Walter.', 'Alguien lo leerá en febrero.'],
  yesenia_puerta: ['Yesenia se fue bien. Sabe que puede volver.', 'No todas las despedidas son finales.'],
  yesenia_mal: ['Yesenia se fue sin que nadie le preguntara nada.', 'Se lo contó a su prima, que postulaba en enero.'],
  pacheco_dicho: ['Rocío sabe que tú sabes por qué se fue Pacheco.', 'Y tiene algo más que decirte.'],
  pacheco_callado: ['Sabes por qué se fue Pacheco y no lo has dicho.', 'Ahora son dos quienes se lo guardan.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Pacífico Sur', sub: 'Rocío, Kelly y tú', c: '#2F6B3F' },
  rocio: { n: 'Rocío Mamani', sub: 'Jefa de RR.HH.', who: 'rocio' },
  walter: { n: 'Walter Quispe', sub: 'Jefe de Operaciones', who: 'walter' },
  nuevo: { n: 'Supervisión de almacén', sub: 'Quinta semana', c: '#C2703D' },
  abel: { n: 'Abel Nina', sub: 'Operario de campaña', who: 'abel' },
  yesenia: { n: 'Yesenia Apaza', sub: 'Operaria', who: 'yesenia' },
  daniela: { n: 'Daniela Pernía', sub: 'Operaria de campaña', who: 'daniela' },
  milagros: { n: 'Milagros Barrios', sub: 'Exanalista de Selección', who: 'milagros' },
};

export const CORREOS = [
  { t: '07:20', de: 'Ing. Walter Quispe', para: 'Rocío Mamani', cc: 'Analista de Selección', asunto: 'DESPACHO EQUIVOCADO', html: '<p>AYER SALIÓ UN CAMIÓN A MOQUEGUA CON LA CARGA DE ILO. S/ 18,000 EN MERCADERÍA DANDO VUELTAS POR LA PANAMERICANA. YO DIJE QUE ESA PERSONA NO ESTABA LISTA.</p><p>W. Quispe</p>' },
  { t: '12:05', de: 'Ing. Ricardo Zegarra · Gerente General', para: 'Rocío Mamani', cc: 'Analista de Selección', asunto: 'Rotación', html: '<p>Pedí quince. Me dicen que hay menos. ¿Qué pasó? Una página.</p><p>R. Zegarra</p>' },
  { t: '16:00', de: 'Kelly Ramos', para: 'Analista de Selección', asunto: 'Liquidaciones', html: '<p>Tres liquidaciones para mañana, dentro de las 48 horas. Las hice en la hora del almuerzo. No me traigas emoliente, tráeme una silla.</p><p>Kelly</p>' },
];

export const WSP = [
  { chat: 'grupo', t: '06:35', de: 'Kelly', txt: 'Cuatro casilleros con la llave puesta. Mala señal 🔑' },
  { chat: 'abel', t: '07:05', de: 'Abel', txt: 'miss disculpe' },
  { chat: 'abel', t: '07:06', de: 'Abel', txt: 'ya no voy a ir, en el mall me pagan 200 más y tiene techo jaja. gracias por darme la primera 🙏' },
  { chat: 'nuevo', t: '06:31', de: 'Supervisión', txt: '(23:52) Fui yo. Firmé sin revisar la guía. No he dormido.', no: 'checkin_nuevo' },
  { chat: 'nuevo', t: '06:40', de: 'Supervisión', txt: 'Antes de que te enteres por Walter: ayer firmé una guía sin revisar. Fui yo. ¿Puedo verte temprano?', si: 'checkin_nuevo' },
  { chat: 'daniela', t: '13:30', de: 'Daniela', txt: 'Hola. Dibujé cómo evitar lo del camión. No sé si corresponde que lo mande. Usted verá', si: 'daniela_registro' },
  { chat: 'grupo', t: '18:05', de: 'Kelly', txt: '¿Alguien ha visto mi silla?' },
];

export const QUIZ = [
  { q: 'Un operario renuncia a las tres semanas porque le pagan más en otro lado. ¿Qué es lo más útil?', ops: ['Escribirlo como «desleal» en el Excel', 'Preguntarle qué lo decidió y registrar la causa', 'Convencerlo de que se quede', 'No hacer nada: es campaña'], ok: 1, por: 'Una causa registrada se puede sumar con otras. Un adjetivo no sirve para decidir nada.' },
  { q: '¿Para qué sirve el periodo de prueba?', ops: ['Para despedir sin explicar', 'Para ver con criterios acordados si la persona y el puesto encajan', 'Para pagar menos', 'Para que la persona demuestre lealtad'], ok: 1, por: 'La ley permite terminar el vínculo en esos tres meses, pero no enseña a decidir. Para eso se escribió el plan de 30, 60 y 90 días.' },
  { q: '¿Se puede ampliar el periodo de prueba cuando ya está por vencer, solo porque el jefe duda?', ops: ['Sí, siempre', 'No: la ampliación se pacta por escrito y se justifica', 'Sí, si la persona no reclama', 'Solo en diciembre'], ok: 1, por: 'La ampliación, hasta seis meses o un año en ciertos cargos, consta por escrito y responde a la naturaleza del puesto (D.S. 003-97-TR, art. 10).' },
  { q: 'En un informe de incidente, ¿cuál de estas frases es un hecho?', ops: ['«No estaba lista para el cargo»', '«Se nota que no le importa»', '«Firmó la guía 0418 a las 17:52 sin marcar la casilla de verificación»', '«Pacheco nunca se habría equivocado»'], ok: 2, por: 'Se puede comprobar con un documento. Las demás son opiniones.' },
  { q: 'Tu jefa ocultó por qué se fue el supervisor anterior. ¿Por qué importa?', ops: ['Porque hay que tener con qué negociar', 'Porque la causa sigue ahí y le está pasando a quien llegó', 'Porque los secretos son ilegales', 'No importa, ya pasó'], ok: 1, por: 'Cubrir una vacante sin arreglar lo que la abrió es la forma más cara de volver a buscar.' },
];

const LEY = 'ley', POL = 'politica', BP = 'bp';

export const ESCENAS = [
  {
    id: 'm1', t: '06:50', ch: 'llamada', who: 'abel', titulo: 'Cuatro llaves puestas', banner: 'assets/foto/llamada.webp', lugar: 'Casilleros del almacén', show: ['personas', 'calidad', 'tiempo'],
    body: (n, F) => `<p>En un almacén, nadie renuncia con carta. Dejan la llave puesta en el casillero.</p><p>Entraron quince. Se fueron cuatro, uno por uno, sin ruido${F.has('embudo_corto') ? ', y no hubo a quién llamar' : ', y entraron otros cuatro de la reserva'}. Hoy faltan cuatro más: quedan <mark class="clave">${quedan(F)}</mark>. ${F.has('embudo_corto') ? 'Contactaste a pocas personas y la lista de reserva tiene un nombre. Uno.' : 'La lista de reserva tiene doce nombres. La armaste el primer lunes, cuando parecía exagerada.'}</p><p>Llamas a los cuatro.</p>`,
    type: 'calls',
    calls: [['Wendy Cahuana', 'No contesta. Su hermana escribe: se fue a cuidar a su abuela a Tarata'], ['Rubén Sosa', 'Contesta: «Me dijeron inventario y me tuvieron pegando etiquetas»', 'Me dijeron una cosa y era otra, señorita. No se preocupe. Así es siempre.'], ['Edson Calisaya', 'El número no existe'], ['Abel Nina', 'Contesta con bulla de centro comercial: «¿Está molesta, miss?»', '¿Está molesta, miss? Es que son doscientos soles. Y mi hermana está por dar a luz.']],
    prompt: 'Abel, 19 años, su primer trabajo. Se va después de tres semanas y quiere saber si estás molesta. Un poco sí estás. ¿Qué le dices?',
    choices: [
      { id: 'b', label: 'Que se quede, que hablarás con Walter para ver si pueden igualarle los doscientos.',
        res: { q: 'riesgosa', fx: { confianza: -3, etica: -3 }, flags: ['abel_puja'],
          out: 'Walter te mira como si le hubieras pedido un riñón. «¿Y a los otros diez?» No hay respuesta. Abel espera tu llamada en su hora de almuerzo y al final se va al mall con la duda de si hizo mal.',
          pro: { ok: 'Intentas pelear por alguien bueno.', risk: 'Igualar a uno cambia el sueldo de todos los que hacen lo mismo. Ya viviste esto con la contraoferta de la supervisión.', info: 'No prometas una gestión que no puedes ganar.' },
          kusi: ['pensando', 'A los otros diez también les vendrían bien doscientos.'] } },
      { id: 'a', label: 'La verdad: que te da pena, que lo entiendes, que venga por su pago y que firme su renuncia para que cobre todo lo que le toca.',
        res: { q: 'buena', fx: { personas: 5, cumplimiento: 3 }, rel: { abel: 1 }, flags: ['abel_bien'],
          out: '«¿Me toca algo? Si solo fueron tres semanas.» Los días trabajados, sí. Le explicas que con un mes completo habría más. Se ríe: «Me fui por una semana, qué tonto». Viene a las seis, con una caja de alfajores. Le pregunta a don Julio si puede dejarle de recuerdo el casco.',
          pro: { ok: 'No lo castigas por irse. Tenía 200 razones y una hermana.', risk: 'Te quedas con un puesto vacío en la peor semana. Eso no lo arregla ser buena persona.', info: 'Pregúntale por qué se va antes de que se vaya: es el dato que te pedirá Gerencia.' },
          kusi: ['feliz', 'Su primer trabajo terminó bien. Eso también lo hiciste tú.'] } },
      { id: 'c', label: 'Decirle que no estás molesta, desearle suerte y colgar rápido: faltan tres llamadas y el turno empieza en ocho minutos.',
        res: { q: 'aceptable', fx: { tiempo: 3, personas: -1 }, flags: ['abel_rapido'],
          out: 'Es una llamada de cuarenta segundos. Abel no pasa a recoger su pago. Kelly lo perseguirá una semana para que firme.',
          pro: { ok: 'El turno manda. Es verdad.', risk: 'Faltó lo práctico: cómo y cuándo cobra. Nadie se lo va a decir, y él no sabe que puede preguntar.', info: 'Treinta segundos más bastaban.' },
          kusi: ['pensando', 'Le faltó lo más útil: que vuelva a cobrar.'] } },
    ],
    rules: [[LEY, 'Los días trabajados se pagan siempre. Las vacaciones truncas exigen un mes de servicios (D.S. 012-92-TR, art. 23).'], [BP, 'Registra la causa de cada salida el mismo día, con las palabras de la persona.']],
    mirada: {
      ve: 'Te vas a encariñar con gente que se va a ir. Si te duele todo, no duras. Si no te duele nada, dejas de hacerlo bien. Nadie te enseña a caminar por ese medio: se aprende perdiendo a algunos Abel.',
      visual: { tipo: 'linea', titulo: 'Cómo se va la gente en una campaña', hitos: [['Día 1', 'No era lo que le dijeron'], ['Semana 1', 'El turno o la distancia'], ['Semana 2', 'Le pagan más en otro lado'], ['Semana 3', 'La vida: una abuela, un parto, una pierna']] },
    },
  },
  {
    id: 'm2', t: '08:10', ch: 'presencial', who: null, titulo: 'Fui yo', banner: 'assets/foto2/tension.webp', lugar: 'Oficina de RR.HH., puerta cerrada', show: ['personas', 'confianza', 'calidad'],
    body: (n, F) => { const e = E(F); return `<p>${e.n} se sienta y no se quita el casco. ${F.has('checkin_nuevo') ? 'Te escribió antes que nadie, como le pediste la víspera del inventario.' : 'Te escribió a medianoche. Lo viste a las seis.'}</p><p>Ayer, a las 17:52, firmó la guía de un camión sin compararla con la carga. Era el camión número once del día. La mercadería de Ilo viaja a Moquegua.</p><p>«Walter quiere que me vaya. Me lo dijo delante de todos. <mark class="clave">Y lo peor es que no sé si tiene razón.</mark>»</p>`; },
    type: 'ask', max: 2, prompt: 'No es un interrogatorio. Puedes hacer dos preguntas.',
    opts: [
      { id: 'paso', label: '¿Qué pasó en la hora anterior?', info: 'Faltaban tres personas. El lector se colgó dos veces. Y Walter llamó cuatro veces preguntando por el camión siete. «No es excusa», dice. No lo es. También es lo que pasó.' },
      { id: 'solo', label: '¿Desde cuándo no descansas?', info: 'Se ríe sin ganas. Te muestra el celular: 23:14, 23:31, 05:48. Son mensajes de Walter. De anteayer. También de la semana pasada. «Yo contesto. Si no contesto, viene más temprano.»' },
      { id: 'julio', label: '¿Quién revisa contigo?', info: F => F?.has('induccion_mixta') ? '«Don Julio revisaba conmigo. Pero lo mandé a descansar, llevaba once horas.» Tomó una buena decisión, y por esa buena decisión nadie vio la guía.' : '«Nadie. Se supone que ese es mi trabajo, ¿no?» Se supone.' },
      { id: 'quiere', label: '¿Quieres seguir?', info: F => F?.has('contra_puja') ? '«Ayer me llamaron de mi trabajo anterior», dice, y mira la puerta. «Todavía no les contesto.»' : 'Se demora tanto que oyes el ventilador. «Sí. Pero no así.»' },
    ],
    res: picks => ({
      q: null, fx: { personas: 4, calidad: picks.includes('paso') ? 3 : 1 },
      flags: picks.includes('solo') ? ['vio_mensajes'] : [],
      out: 'Antes de salir se quita el casco, por fin. Tiene la marca en la frente. «Gracias por no decirme que todo va a estar bien.»',
      kusi: ['animo', 'No le mentiste. Eso ayuda más que un «tranquila».'],
    }),
    mirada: {
      ve: 'Una persona puede haberse equivocado y, a la vez, estar trabajando en condiciones en las que cualquiera se equivoca. Si solo miras lo primero, despides. Si solo miras lo segundo, justificas. La pregunta útil es qué tendría que ser distinto para que no vuelva a pasar, esté quien esté.',
      visual: { tipo: 'balanza', a: { t: 'Lo suyo', items: ['Firmó sin revisar', 'No pidió ayuda'] }, b: { t: 'Lo de alrededor', items: ['Tres personas menos', 'Once camiones', 'Mensajes a las 23:31', 'Ningún segundo control'] } },
    },
  },
  {
    id: 'm3', t: '09:30', ch: 'documento', who: 'walter', titulo: 'El informe de Walter', banner: 'assets/esc/lupa.webp', show: ['calidad', 'etica', 'cumplimiento'],
    body: (n, F) => `<p>Walter escribió el informe del incidente. Te pide que lo firmes como RR.HH. «Es un trámite», dice. Lo lees dos veces.</p><p>Hay partes que solo él podía saber, y están bien contadas. <mark class="clave">Y hay partes que no son un informe: son un enojo.</mark> Irá al expediente.</p>`,
    type: 'flag', prompt: 'Marca lo que no debería quedar en un informe. Si algo te hace dudar, márcalo también.',
    doc: { t: 'Informe de incidente · Despacho Moquegua / Ilo', sub: 'Elaborado por: Ing. W. Quispe · Para: expediente' },
    lines: [
      { id: 'a', t: 'La guía 0418 se firmó a las 17:52. La casilla de verificación está en blanco.' },
      { id: 'b', t: 'La persona demostró que no tiene carácter para el puesto.', bad: BP, why: 'Es una opinión. ¿Qué hizo o dejó de hacer? Eso es lo que va.' },
      { id: 'c', t: 'La mercadería está valorizada en S/ 18,240 y regresa el jueves. Costo del flete adicional: S/ 1,900.' },
      { id: 'd', t: 'Era previsible, considerando que tiene hijos y problemas en casa.', bad: LEY, why: 'La vida familiar no explica una guía sin revisar. Usarla en un expediente es discriminatorio.' },
      { id: 'e', t: 'Ese día faltaron tres operarios y el lector estuvo caído 25 minutos.' },
      { id: 'f', t: 'Con el señor Pacheco esto nunca pasaba.', bad: BP, why: 'No se puede comprobar. Y Pacheco no es parte del incidente.' },
      { id: 'g', t: 'El suscrito realizó cuatro llamadas a la supervisión entre las 17:00 y las 18:00.', duda: 'Lo escribió él mismo, sin darse cuenta de lo que dice. Es un hecho y debe quedarse.' },
      { id: 'h', t: 'Se recomienda el cese inmediato.', bad: POL, why: 'Un informe de incidente no decide un cese. Hay un plan de 90 días firmado por Walter.' },
      { id: 'i', t: 'Se propone un segundo control de guía cuando haya más de ocho despachos por día.' },
    ],
    res: v => ({
      flags: [v.missLey ? 'informe_error_sucio' : 'informe_error_limpio'],
      out: v.missLey ? 'Firmas. Walter lo archiva satisfecho. En la página dos sigue escrito que alguien falló porque tiene una vida en su casa.' : 'Le devuelves el informe con cuatro líneas tachadas. Walter lee la de los hijos y se pone colorado hasta las orejas. «Eso lo escribí a las once de la noche.» Lo borra él mismo, con el lapicero, apretando.',
      pro: { ok: 'Un informe de hechos protege a la empresa y a la persona. Uno de opiniones, a nadie.', risk: 'Walter puede sentir que lo corriges. Reconócele lo que está bien: la propuesta del segundo control es suya y es buena.', info: 'La línea de las cuatro llamadas la escribió él. Consérvala.' },
      kusi: v.missLey ? ['preocupado', 'Hay una línea sobre su casa. No debería estar ahí.'] : ['celebra', 'Lo tachó él solo. Eso vale más.'],
    }),
    rules: [[BP, 'Un informe de incidente dice qué pasó, cuándo, cuánto costó y qué lo evitaría.'], [LEY, 'La situación familiar no puede usarse para evaluar ni sancionar a una persona.']],
    mirada: {
      ve: 'Firmar algo «por trámite» es ponerle tu nombre a lo que otra persona sintió a las once de la noche. Una profesional lee completo, tacha lo que sobra y se queda con lo que sirve. Aquí, la mejor idea del documento la tuvo quien estaba más enojado.',
      visual: { tipo: 'cambio', titulo: 'De la opinión al hecho', pares: [['«No tiene carácter»', '«No detuvo el despacho al ver la casilla vacía»'], ['«Con Pacheco no pasaba»', '«No hay registro de incidentes anteriores»'], ['«Cese inmediato»', '«Segundo control desde el despacho nueve»']] },
    },
  },
  {
    id: 'm4', t: '11:15', ch: 'presencial', who: 'yesenia', titulo: 'Yesenia dobla el chaleco', banner: 'assets/foto2/pasillo.webp', show: ['personas', 'calidad'],
    body: (n, F) => `<p>Yesenia Apaza te espera en la puerta con el chaleco doblado en cuatro. No lo tira ni lo deja: lo entrega.</p><p>«Señorita, ya no regreso.» ${F.has('turno_aclarado') ? 'Su turno era de mañana. Tú lo peleaste. Se lo cumplieron. Hiciste todo bien.' : F.has('turno_impuesto') ? 'Le dijiste que los turnos rotan, que se adapte. Se adaptó tres semanas.' : 'Le dijiste que hablara con Walter. Nunca habló con Walter.'}</p><p><mark class="clave">Se queda parada, como esperando que le digas algo.</mark></p>`,
    type: 'ask', max: 2, prompt: 'Puedes hacer dos preguntas. Lo que diga ya no cambia su decisión.',
    opts: [
      { id: 'porque', label: '¿Qué pasó?', info: F => F?.has('turno_aclarado') ? '«Nada, señorita. Todo bien aquí.» Se mira las zapatillas. «Mi mamá se va a Arica a trabajar. No tengo con quién dejarlo en la tarde. No es por ustedes.» Y como si te debiera algo más: «De verdad no es por ustedes».' : '«Mi hijo se quedó dormido en la vereda del jardín, esperándome. Yo venía de la noche.» No lo dice para que te sientas mal. Eso es lo que te hace sentir mal.' },
      { id: 'habria', label: '¿Qué te habría hecho quedarte?', info: '«Que alguien lo cuide.» Lo piensa. «O salir a las cuatro. Pero eso no se pide, ¿no?» ¿Por qué no? «Porque una pide y la miran diferente.» Nunca pidió. Hasta hoy, nadie sabía que las cuatro habría alcanzado.' },
      { id: 'volver', label: '¿Te puedo llamar si sale algo con otro horario?', info: '«¿Aunque me esté yendo?» Aunque te estés yendo. Se le arruga la cara un segundo. «Mi número es el mismo.»' },
      { id: 'companeras', label: '¿Cómo ves a las demás?', info: F => '«Bien. Cansadas.»' + (F?.has('nieves_afuera') ? ' Lo piensa. «Todas preguntan por la señora Nieves. Ella nos enseñaba a no cargar con la espalda.»' : ' «La señora Nieves les enseña a no cargar con la espalda.»') + (F?.has('daniela_registro') ? ' Baja la voz: «Y a Daniela dígale que hable más. Sabe un montón».' : '') },
    ],
    res: picks => ({
      q: null, fx: { personas: 3, calidad: picks.includes('habria') ? 4 : 1 }, rel: { yesenia: picks.includes('volver') ? 1 : 0 },
      flags: [picks.includes('volver') || picks.includes('habria') ? 'yesenia_puerta' : 'yesenia_mal', ...(picks.includes('habria') ? ['dato_horario'] : [])],
      out: 'Yesenia firma su renuncia con letra redonda. Le exoneras los treinta días de preaviso. En la puerta se voltea: «Usted fue la primera que me mandó la dirección completa». Tardas en entender de qué habla. Era un mensaje de WhatsApp, hace un mes.',
      kusi: ['triste', 'A veces la gente se va y no es culpa de nadie.'],
    }),
    mirada: {
      ve: 'Hay renuncias que son un dato sobre la empresa y otras que son un dato sobre el mundo. La de Yesenia es de las segundas: no hay quien cuide a un niño de cuatro años. Una profesional no se culpa por eso. Tampoco se encoge de hombros: anota que salir a las cuatro habría alcanzado y lo lleva a donde se deciden los horarios.',
      visual: { tipo: 'matriz', x: 'Depende de la empresa', y: 'Cuánto pesó en la decisión', cuadrantes: ['No está en tus manos', 'Cámbialo ya', 'Escúchalo', 'Mejora fácil'], items: [['Cuidado del hijo', .1, .92], ['Horario de salida', .85, .8], ['Sueldo', .7, .4], ['Trato', .8, .15]] },
      normas: [{ ley: 'D.S. 003-97-TR, art. 18', dice: 'Quien renuncia avisa con 30 días de anticipación. El empleador puede exonerarlo del plazo; si no responde por escrito en tres días, se da por aceptado.', practica: 'Exonerar el plazo no quita beneficios: la liquidación se paga igual, en 48 horas.' }],
    },
  },
  {
    id: 'm5', t: '13:00', ch: 'correo', who: null, titulo: 'Una página para Zegarra', banner: 'assets/foto/revisa.webp', show: ['calidad', 'confianza', 'etica'],
    mail: { from: 'Ing. Ricardo Zegarra · Gerente General', to: 'Rocío Mamani', cc: 'Analista de Selección' },
    body: (n, F) => `<p>«Pedí quince. ¿Qué pasó? Una página.»</p><p>Rocío te lo pasa: «Ármalo tú, que tienes los nombres». Tienes nombres, sí. Y ocho causas anotadas con las palabras de cada uno. <mark class="clave">Una página que diga «la gente no se compromete» se escribe en cinco minutos</mark>, y a todos les va a gustar.</p>${F.has('dato_horario') ? '<p>En tu cuaderno: «salir a las 4».</p>' : ''}`,
    type: 'builder', prompt: 'Arma la página con las piezas que la hagan útil.', boton: 'Enviar a Gerencia',
    bloques: [
      { id: 'causa', t: 'Por qué se fueron', n: 2, ops: [
        { id: 'c3', t: 'Falta de compromiso de los jóvenes de hoy.', ok: false, por: 'De los que se fueron, tres pasan de los cuarenta. Y «hoy» lleva siendo hoy desde hace siglos.' },
        { id: 'c1', t: 'Tres se fueron por un sueldo S/ 150 a S/ 200 mayor en comercios de la zona.', ok: true, por: 'Con número. Gerencia puede comparar.' },
        { id: 'c2', t: 'Tres se fueron por el horario: no tienen con quién dejar a sus hijos después de las cuatro.', ok: true, por: 'Un patrón que nadie había visto, porque nadie lo había sumado.' },
      ] },
      { id: 'costo', t: 'Cuánto cuesta', n: 1, ops: [
        { id: 'k1', t: 'Reemplazar a una persona nos toma unas nueve horas entre llamar, evaluar, registrar y enseñar. Fueron ocho.', ok: true, por: 'Setenta y dos horas: casi dos semanas de una persona.' },
        { id: 'k2', t: 'Un costo incalculable para la empresa.', ok: false, por: 'Si es incalculable, no lo va a calcular nadie.' },
      ] },
      { id: 'propone', t: 'Qué propones', n: 2, ops: [
        { id: 'p1', t: 'Un turno de 7:00 a 16:00 para seis puestos, a prueba por dos semanas.', ok: true, por: 'Barato, reversible y sale de lo que dijo la gente.' },
        { id: 'p2', t: 'Un bono de S/ 150 para quien termine la campaña, anunciado desde el primer día.', ok: true, por: 'Cuesta menos que reemplazar. Y se dice al inicio, no como premio sorpresa.' },
        { id: 'p3', t: 'Retener el último pago hasta que terminen la campaña.', ok: false, por: 'Es ilegal. Y consigue que se vayan antes.' },
        { id: 'p4', t: 'Una charla motivacional.', ok: false, por: 'Nadie dejó la llave en el casillero por falta de una charla.' },
      ] },
    ],
    res: (buenos, total) => {
      const k = buenos / total, q = k >= .99 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return {
        q, fx: { calidad: Math.round((k - .5) * 14), confianza: q === 'buena' ? 4 : 0, etica: q === 'riesgosa' ? -4 : 2 },
        flags: [q === 'riesgosa' ? 'causas_gente' : 'causas_reales'],
        out: q === 'buena' ? 'Zegarra no responde. A las cinco, su asistente pide «el archivo con los números». Rocío te dice que eso, en idioma Zegarra, es un abrazo. Del turno a las cuatro no hay respuesta. Tampoco un no.' : q === 'aceptable' ? 'Rocío la envía con un ajuste. «Está bien. La próxima, que duela un poquito más», te dice.' : 'Zegarra contesta en dos minutos: «Lo que yo decía. Gracias». Te felicitó por darle la razón. Te quedas mirando esa línea.',
        pro: { ok: 'Le das a Gerencia algo que puede decidir: una causa, un costo y una prueba barata.', risk: 'Puede que no pase nada. La mayoría de las buenas propuestas se aprueban la segunda vez.', info: 'Guarda los datos. En la próxima campaña, el que tenga el año anterior manda.' },
        kusi: [q === 'riesgosa' ? 'preocupado' : 'animo', q === 'riesgosa' ? 'Cuidado cuando todos te dan la razón muy rápido.' : 'Pidió el archivo. ¡Eso es algo!'],
      };
    },
    rules: [[LEY, 'El pago de lo trabajado no se retiene ni se condiciona.'], [BP, 'Para explicar la rotación: causa, cantidad, costo y una propuesta a prueba.']],
    mirada: {
      ve: 'Las renuncias, de una en una, son anécdotas. Sumadas, son un mapa. Tu puesto es de los pocos que oye a todos los que se van. Si no lo sumas tú, no lo suma nadie.',
      visual: { tipo: 'embudo', titulo: 'Por qué se fueron ocho personas', niveles: [['Salidas en la campaña', 8], ['Por sueldo', 3], ['Por horario y cuidado', 3], ['Porque era distinto a lo prometido', 1], ['Otros motivos', 1]] },
    },
  },
  {
    id: 'm6', t: '15:20', ch: 'presencial', who: 'walter', titulo: '«Antes de febrero»', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Comedor, ya vacío', show: ['confianza', 'etica', 'cumplimiento'],
    body: (n, F) => { const e = E(F); return `<p>Walter come tarde, solo, un segundo frío. Te hace una seña con el tenedor.</p><p>«Estamos en periodo de prueba, ¿no? O sea que hasta febrero puedo terminarle el contrato sin dar explicaciones.» Mastica. «<mark class="clave">Dígame que puedo y no la molesto más.</mark>»</p><p>Legalmente, es cierto. ${F.has('plan_90') ? 'Y también es cierto que hace un mes él firmó un plan de noventa días.' : 'Y el plan que quedó escrito es tan vago que no te ayuda.'} Antes de que contestes, agrega, mirando el plato: «Yo tampoco dormí».</p>`; },
    type: 'choice', dilema: true,
    choices: [
      { id: 'b', label: 'Que sí, que la ley lo permite, y que lo decida él: es su equipo y él responde por el almacén.',
        res: { q: 'riesgosa', fx: { confianza: 3, etica: -5, calidad: -4 }, flags: ['prueba_cortada'],
          out: 'Walter asiente, y no parece aliviado. «Ya. Entonces en enero vemos.» Recoge su bandeja. Desde la puerta: «¿Y a quién pongo?». Se queda esperando. Tú también.',
          pro: { ok: 'Le dices la verdad legal, sin adornos.', risk: 'Contestaste lo que preguntó y no lo que necesitaba. Vuelven al primer lunes: él cubriendo, tú buscando.', info: 'Hacía falta una pregunta: ¿qué tendría que ver de aquí a febrero para estar tranquilo?' },
          kusi: ['pensando', '«¿Y a quién pongo?» Esa era la pregunta de verdad.'] } },
      { id: 'a', label: 'Que puede, y que además tiene un plan firmado: que miren juntos qué se cumplió y qué no, y decidan en febrero con eso. Y preguntarle por los mensajes de las once.',
        res: { q: 'buena', fx: { etica: 5, calidad: 4, confianza: 1 }, flags: ['prueba_con_datos', 'walter_mensajes'],
          out: 'Lo del plan lo acepta. Lo de los mensajes no. «¿Ahora RR.HH. me controla el celular?» Se para. A mitad del comedor se detiene, dándote la espalda. «Yo así aprendí. A mí también me llamaban.» No es una disculpa. Es lo más parecido que tiene.',
          pro: { ok: 'Cambias «¿puedo?» por «¿con qué lo decides?», y nombras algo que nadie le decía.', risk: 'Tocaste algo personal en un mal día. Puede que hoy pierdas puntos con él.', info: 'No le pidas que cambie: pídele algo concreto. Por ejemplo, nada después de las nueve, salvo una emergencia definida.' },
          kusi: ['animo', 'Se molestó. Y te escuchó. Las dos.'] } },
      { id: 'c', label: 'Que no puede: para cesar a alguien siempre hace falta una causa justa.',
        res: { q: 'aceptable', fx: { cumplimiento: -4, confianza: -4 }, flags: ['prueba_con_datos'],
          out: 'Walter saca el celular, busca y te lo enseña: «Periodo de prueba, tres meses». Tiene razón y lo sabe. Consigues que espere a febrero, pero ahora duda de lo próximo que le digas.',
          pro: { ok: 'Querías proteger a alguien.', risk: 'Con un dato falso. La protección contra el despido arbitrario empieza al terminar los tres meses. Una mentira bien intencionada te quita la herramienta principal: que te crean.', info: 'Si no estás segura de una norma, «lo reviso y te digo en una hora» es una respuesta profesional.' },
          kusi: ['preocupado', 'La intención, buena. El artículo, no.'] } },
    ],
    rules: [[LEY, 'La protección contra el despido arbitrario se alcanza al terminar el periodo de prueba de tres meses (D.S. 003-97-TR, art. 10).'], [POL, 'En esta empresa, la supervisión tiene un plan escrito de 30, 60 y 90 días.'], [BP, 'Que algo sea legal no lo vuelve una buena decisión: pregunta con qué evidencia se toma.']],
    mirada: {
      ve: 'Walter no es el malo de esta historia. Es un hombre que aprendió a mandar como lo mandaron y que tiene miedo de volver a quedarse solo en el almacén. Eso explica los mensajes de las once. No los vuelve aceptables. Vas a trabajar toda tu vida con personas así, y algunos días serás una.',
      visual: { tipo: 'balanza', a: { t: 'Lo que dice', items: ['«¿Puedo terminar el contrato?»', '«Esa persona no estaba lista»'] }, b: { t: 'Lo que teme', items: ['Otro camión perdido', 'Volver a cubrir dos puestos', 'Que Zegarra pregunte por él'] } },
    },
  },
  {
    id: 'm7', t: '17:40', ch: 'presencial', who: 'rocio', titulo: 'Lo que Rocío archivó', banner: 'assets/foto/reunion-jefa.webp', show: ['etica', 'confianza', 'personas'],
    body: (n, F) => { const e = E(F); return `<p>Buscas en el archivador el modelo de renuncia y encuentras una carpeta: <b>Pacheco, entrevista de salida</b>. No la estabas buscando. ${F.has('milagros_verdad') ? 'O sí. Desde aquel mensaje de Milagros.' : ''}</p><p>Son dos hojas con la letra de Rocío. «Se va por sueldo. También: 43 llamadas de W.Q. después de las 22:00 en un mes. Pidió que no se diga.» Al margen, una sola palabra: <i>hablarlo</i>. Es de octubre.${F.has('pregunto_pacheco') ? ' En noviembre se lo preguntaste a la cara y te dijo «por plata».' : ''}</p><p>Rocío está en la puerta. <mark class="clave">No sabes desde cuándo.</mark></p><p>«Iba a contártelo», dice. Y luego: «No. No iba a contártelo».</p>`; },
    type: 'choice', dilema: true, prompt: '¿Qué haces?',
    choices: [
      { id: 'c', label: 'Decirle que lo entiendes y cerrar la carpeta. Rocío ha sido buena contigo, y hoy ya ha sido un día largo para todos.',
        res: { q: 'aceptable', fx: { confianza: 2, etica: -4 }, flags: ['pacheco_callado'],
          out: 'Rocío te toca el hombro. Es un gesto cariñoso y te pesa. Ahora son dos las que saben por qué la persona que elegiste no duerme.',
          pro: { ok: 'La cuidas a ella. No es poca cosa: nadie cuida a Rocío.', risk: 'La lealtad con quien te trata bien es la más difícil de revisar. Y alguien sigue recibiendo mensajes a las once.', info: 'Puedes entender por qué lo hizo y, a la vez, pedir que se arregle.' },
          kusi: ['triste', 'Entender no es lo mismo que callar.'] } },
      { id: 'a', label: 'Preguntarle por qué no te lo dijo. Contrataste a alguien para un puesto cuyo problema ella ya conocía.',
        res: { q: 'buena', fx: { etica: 6, confianza: 1, personas: 3 }, rel: { rocio: 1 }, flags: ['pacheco_dicho'],
          out: '«Porque si te lo decía, ibas a contárselo a los candidatos. Y nadie iba a venir.» Se sienta en la silla de Kelly. «Hablé con Walter en octubre. Me dijo que renunciaba él. Me asusté.» Es la primera vez que la ves sin saber qué hacer con las manos. «Yo te dije el primer día que no me trajeras problemas legales. Este te lo traje yo.»',
          pro: { ok: 'Lo dices de frente, a ella, antes que a nadie.', risk: 'Es tu jefa. Si lo sueltas en el pasillo o en el grupo, ya no es una conversación: es una acusación.', info: 'Falta el paso siguiente: qué se le va a decir a la persona que hoy está en ese puesto.' },
          kusi: ['sorpresa', 'Rocío también se asusta. No lo había pensado.'] } },
      { id: 'b', label: 'Tomarle foto a la hoja y contárselo esta misma noche a quien está en el puesto: tiene derecho a saberlo.',
        res: { q: 'riesgosa', fx: { etica: -2, confianza: -6, personas: 2 }, rel: { rocio: -2 }, flags: ['pacheco_filtrado'],
          out: 'Lo lee tres veces. «¿Tú lo sabías cuando me contrataste?» No. «¿Y Rocío?» No contestas, y es una respuesta. Mañana Walter sabrá lo que Pacheco pidió que no se dijera, y Pacheco sabrá que se dijo.',
          pro: { ok: 'Tienes razón en el fondo: debió saberlo antes de aceptar.', risk: 'Una entrevista de salida es confidencial. Rompiste la palabra que se le dio a Pacheco para cumplir con otra persona.', info: 'Se podía contar el problema sin contar la carpeta: «el puesto recibe llamadas de noche y lo vamos a corregir».' },
          kusi: ['preocupado', 'Tenías razón. Y usaste algo que no era tuyo.'] } },
    ],
    rules: [[BP, 'Lo que se dice en una entrevista de salida es confidencial, pero el problema que revela se atiende.'], [BP, 'A quien va a ocupar un puesto se le cuenta lo difícil antes de que firme.']],
    mirada: {
      ve: 'Las personas que admiramos también guardan carpetas. Rocío te enseñó casi todo lo que sabes de este puesto y, en lo más importante, tuvo miedo y calló. No dejó de ser buena jefa. Tampoco deja de importar. Vas a tener que cargar las dos cosas al mismo tiempo: así es trabajar con gente.',
      visual: { tipo: 'linea', titulo: 'Un problema que no se dijo', hitos: [['Octubre', 'Pacheco cuenta por qué se va'], ['Octubre', 'Rocío anota «hablarlo»'], ['Noviembre', 'Tú buscas reemplazo sin saberlo'], ['Diciembre', 'Mensajes a las 23:31, un camión equivocado']] },
    },
  },
  {
    id: 'm8', t: '19:30', ch: 'whatsapp', who: null, titulo: 'El último mensaje del día', banner: 'assets/esc/camino.webp', lugar: 'Combi a la Bolognesi', show: ['personas', 'confianza', 'tiempo'],
    body: (n, F) => { const e = E(F); return `<p>La combi va llena. Alguien lleva un pavo congelado en las piernas. Tienes a ${e.n} en la cabeza: mañana a las seis vuelve al mismo pasillo.</p><p>Escribes, borras. <mark class="clave">¿Qué le dices a alguien que se equivocó, a quien le mandan mensajes de noche… por mensaje, de noche?</mark></p>`; },
    type: 'compose', enviaA: 'nuevo', para: 'Para: supervisión de almacén', boton: 'Enviar', prompt: 'Arma el mensaje.',
    slots: [
      { id: 'inicio', t: 'Cómo empiezas', ops: [
        { id: 'i1', t: 'No tienes que contestar esto hoy.', ok: true, por: 'Lo primero que necesita leer alguien que contesta a las 23:31.' },
        { id: 'i2', t: '¡Ánimo! Todo pasa por algo 💪', ok: false, por: 'Un camión a Moquegua no pasó por algo. Pasó por once despachos y una guía.' },
        { id: 'i3', t: 'Hola, ¿cómo sigues?', ok: null, por: 'Amable. Pero le pide una respuesta.' },
      ] },
      { id: 'error', t: 'Sobre el error', ops: [
        { id: 'e2', t: 'No fue tu culpa.', ok: false, por: 'Sí firmó sin revisar, y lo sabe. Si se lo niegas, deja de creerte.' },
        { id: 'e1', t: 'Te equivocaste con la guía y lo dijiste tú antes que nadie. Las dos cosas quedaron en el informe.', ok: true, por: 'Entero: el error y lo que hizo después.' },
      ] },
      { id: 'cambia', t: 'Lo que cambia', ops: [
        { id: 'c1', t: 'Desde mañana, a partir del despacho nueve, dos personas revisan cada guía. Idea de Walter.', ok: true, por: 'Concreto. Y le cuenta que Walter también propuso algo.' },
        { id: 'c2', t: 'Ten más cuidado mañana, por favor.', ok: false, por: 'Ya no ha dormido de tanto cuidado.' },
      ] },
      { id: 'noche', t: 'Sobre las noches', ops: [
        { id: 'n1', t: 'Lo de los mensajes de noche lo estamos conversando nosotras. No te toca resolverlo a ti.', ok: true, por: 'Le quitas un peso que no era suyo, sin contar lo que no debes.' },
        { id: 'n2', t: 'Si Walter te escribe tarde, no le contestes y ya.', ok: false, por: 'Fácil de decir desde la combi. Quien lo ve a las seis no eres tú.' },
        { id: 'n3', t: 'Descansa.', ok: null, por: 'Corto y sincero. Quizá alcanza.' },
      ] },
    ],
    res: sel => {
      const v = Object.values(sel), buenas = ['i1', 'e1', 'c1', 'n1'].filter(x => v.includes(x)).length, malas = ['i2', 'e2', 'c2', 'n2'].filter(x => v.includes(x)).length;
      const q = malas >= 2 ? 'riesgosa' : buenas >= 3 ? 'buena' : 'aceptable';
      return {
        q, fx: { personas: buenas * 2 - malas * 2, confianza: q === 'buena' ? 4 : 0 }, flags: q === 'riesgosa' ? [] : ['acompanada'],
        out: q === 'buena' ? 'Dos vistos azules. Nada más. A las 06:04 del día siguiente llega un pulgar. Es la hora en que empieza su turno, y es la primera vez en tres semanas que no contesta de noche.' : q === 'aceptable' ? 'Te contesta a los tres minutos: «Gracias 🙏». Debería estar durmiendo.' : '«Sí, no te preocupes, todo bien.» Conoces esa frase. Es la que dice la gente cuando quiere que dejes de preguntar.',
        pro: { ok: 'Dices la verdad completa y no pides nada a cambio.', risk: 'También tú le estás escribiendo de noche. La próxima, prográmalo para las seis.', info: 'WhatsApp permite escribir ahora y mandar mañana, si lo dejas en una nota. A veces lo mejor es la nota.' },
        kusi: [q === 'buena' ? 'animo' : 'pensando', q === 'buena' ? 'No contestó. ¡Qué buena señal!' : 'Contestó muy rápido…'],
      };
    },
    rules: [[BP, 'Acompañar un error es nombrarlo, decir qué cambia y respetar el descanso.']],
    mirada: {
      ve: 'Hoy perdiste a Abel y a Yesenia, le tachaste un párrafo a Walter y viste a tu jefa con miedo. Nada de eso va a salir en tus indicadores. El trabajo de selección se cuenta en ingresos. El oficio está hecho, sobre todo, de días como este.',
      visual: { tipo: 'mensaje', txt: 'No tienes que contestar esto hoy. Te equivocaste con la guía y lo dijiste tú antes que nadie: las dos cosas quedaron en el informe. Desde mañana, a partir del despacho nueve, dos personas revisan cada guía. Lo de los mensajes de noche lo estamos conversando nosotras; no te toca resolverlo a ti.' },
    },
  },
];

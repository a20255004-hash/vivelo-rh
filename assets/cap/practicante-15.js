// Practicante de RR.HH. · Capítulo 15 · «La columna F» · Semana 3, viernes.
// Esta vez el daño lo haces tú: una columna oculta en un Excel que enviaste a seis supervisores.
// Normas citadas:
// - Ley 29733, de Protección de Datos Personales, y su reglamento (D.S. 016-2024-JUS): seguridad, confidencialidad y atención de incidentes.
//   El registro de incidentes y si corresponde avisar a la Autoridad lo evalúa el área legal.
// - D.S. 014-2019-MIMP: reserva del procedimiento. Ley 27942: protección a testigos y a quien denuncia.

export const CAP = {
  n: 15, titulo: 'La columna F', dia: 'Semana 3, viernes', foto: 'assets/esc/planilla.webp',
  lugar: 'Hilandería Andina · Oficina de RR.HH.',
  inicio: '07:20', fin: '19:40', cierreHora: '19:20',
  apertura: 'Ayer a las 19:04 enviaste el rol de turnos a seis supervisores. Hoy, uno te escribe: «¿Qué es la columna F?».', boton: 'Abrir el archivo',
  kusi: 'Respira. Lo miramos juntos.',
  lead: 'Expusiste a la persona que querías cuidar. Se lo dijiste a la cara, contuviste lo que se podía contener, cambiaste cómo se comparte la información y descubriste que algunos errores no se arreglan del todo.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: 'En la semana 1, tu error costó dinero y se corrigió. Este no se puede borrar. ¿Qué haces con eso?',
  siguiente: { n: 16, titulo: 'Rosa en la portería', dia: 'Semana 4, lunes' },
};

export const CARTERA = [
  { id: 'archivo', p: 'Rol de turnos enviado ayer', j: 'Seis supervisores', d: 0, e: 'Con una columna que no debía ir' },
  { id: 'kiara', p: 'Kiara Apaza', j: 'RR.HH. · Comité', d: 0, e: 'Todavía no lo sabe' },
  { id: 'testigos', p: 'Testimonios para el Comité', j: 'Comité', d: 0, e: 'Alguien quiere hablar' },
  { id: 'gerencia', p: 'Reunión con Gerencia', j: 'Ing. Patricia Núñez', d: 0, e: 'Hoy, 15:00' },
  { id: 'plaza', p: 'Plaza de asistente', j: 'RR.HH.', d: 0, e: 'Enero' },
];

export const FUTURO = {
  incidente_avisado: ['Avisaste del incidente en cuanto lo viste.', 'Cada minuto contó.'],
  incidente_callado: ['Intentaste arreglarlo sin que se supiera.', 'Se supo.'],
  kiara_sabe: ['Kiara se enteró por ti, con la verdad completa.', 'No te perdonó. Te creyó.'],
  kiara_rumor: ['Kiara se enteró por otra persona.', 'Era lo único que le habías prometido que no pasaría.'],
  incidente_contenido: ['Contuviste el archivo en el orden correcto.', 'Uno de los seis ya lo había abierto.'],
  faustina_testigo: ['Faustina hablará ante el Comité, a su manera.', 'Ya no es solo la palabra de Kiara.'],
  lista_segura: ['La información reservada ya no viaja en archivos de turnos.', 'La próxima practicante no podrá cometer tu error.'],
  responsabilidad: ['Ante la gerente, dijiste cuál fue tu parte.', 'Perdiste puntos. Ganaste otra cosa.'],
  carla_cubrio: ['Dejaste que Carla cargara con tu error.', 'Ella lo sabe. Tú también.'],
};

export const CHATS = {
  carla: { n: 'Carla Zegarra', sub: 'Jefa de RR.HH.', who: 'carla' },
  diego: { n: 'Diego Paredes', sub: 'Practicante de Contabilidad', who: 'diego' },
  justina: { n: 'Sra. Justina Mamani', sub: 'Supervisora de urdido', who: 'justina' },
  kiara: { n: 'Kiara Apaza', sub: 'Operaria · acabados', who: 'kiara' },
  rosa: { n: 'Rosa Huamaní', sub: 'Ex operaria · tejido', who: 'rosa' },
};

export const WSP = [
  { chat: 'justina', t: '07:24', de: 'Justina', txt: 'Hijita, buenos días. En el rol que mandaste, ¿qué es la columna F? Apreté algo y apareció.' },
  { chat: 'justina', t: '07:26', de: 'Justina', txt: 'Ya la leí. Borra eso. Bórralo ya.' },
  { chat: 'diego', t: '12:10', de: 'Diego', txt: 'No voy a preguntar nada. Hay chicharrón en el comedor. Te guardé.' },
  { chat: 'justina', t: '16:45', de: 'Justina', txt: 'Hablé con Nancy. Lloramos las dos. Dice que si es por la chica, ella viene.', si: 'justina_sabia' },
  { chat: 'carla', t: '18:20', de: 'Carla', txt: 'Vete a tu casa. No porque hayas terminado. Porque ya es hora.' },
];

export const CORREOS = [
  { t: '07:40', de: 'Practicante de RR.HH.', para: 'Supervisores de planta (6)', asunto: 'Rol de turnos · enviado ayer, 19:04', html: '<p>Buenas tardes. Adjunto el rol del turno de noche actualizado. Cualquier duda, me avisan.</p><p><em>Adjunto: ROL_NOCHE_v4.xlsx</em></p>' },
  { t: '13:40', de: 'Don Teófilo Ccama', para: 'RR.HH.', asunto: 'Producción de anoche', html: '<p>Edith sacó el 81 % de la meta. Oswaldo sacaba el 104. Lo informo como corresponde. También informo que anoche nadie pidió salir temprano, cosa que con Oswaldo sí pasaba.</p><p>T. Ccama</p>' },
];

export const QUIZ = [
  { q: 'Enviaste por error un archivo con datos reservados. ¿Qué haces primero?', ops: ['Mandas otro correo que diga «ignorar el anterior»', 'Avisas de inmediato a tu jefa y pides a TI que retire el acceso', 'Esperas a ver si alguien lo nota', 'Llamas a cada persona a pedirle que no lo abra'], ok: 1, por: 'Quien puede contenerlo necesita saberlo ya. «Ignorar el anterior» hace que todos lo abran.' },
  { q: '¿Quién debe enterarse además de tu jefa?', ops: ['Nadie más, para no preocupar', 'La persona cuyos datos quedaron expuestos', 'Todo el personal', 'Solo TI'], ok: 1, por: 'Es su información. Debe enterarse por la empresa y no por un rumor.' },
  { q: 'Ocultar una columna en Excel antes de enviarlo…', ops: ['Protege los datos', 'No protege nada: cualquiera puede mostrarla', 'Sirve si le pones color blanco', 'Sirve si el archivo es interno'], ok: 1, por: 'Ocultar no es quitar. Se envía una copia que solo tenga lo necesario.' },
  { q: 'Otra trabajadora quiere contar algo parecido, pero tiene miedo. ¿Qué le ofreces?', ops: ['Que lo escriba en el grupo', 'Explicarle cómo puede declarar ante el Comité, con reserva, y que ella decida', 'Declarar tú en su lugar', 'Anonimato total garantizado'], ok: 1, por: 'La reserva y la protección a testigos existen. El anonimato total no siempre se puede garantizar: dilo con honestidad.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'o1', t: '07:28', ch: 'documento', who: null, titulo: '«Apreté algo y apareció»', banner: 'assets/esc/alarma.webp', lugar: 'Combi, a diez minutos de la planta', show: ['etica', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>Abres el archivo en el celular, de pie, entre mochilas. ROL_NOCHE_v4. Columna F, oculta. Título: «Motivo». Fila 17: <mark class="clave">«K. Apaza. Medida de protección. No programar con O. P.»</mark></p><p>Lo escribiste tú. ${F.has('horario_doble') ? 'Después de tres días casi sin dormir,' : 'Ayer, con el emoliente en la mano y el rumor en la cabeza,'} ocultaste la columna y le diste a enviar. Eran las 19:04. Querías que nadie los volviera a juntar.</p><p>Se te enfrían las manos.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Llamar a Carla ahora, desde la combi, y decirle: «Expuse a Kiara. Fui yo. Hay que cortar el acceso».',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 4, confianza: -2 }, rel: { carla: 0 }, flags: ['incidente_avisado'], cartera: { archivo: 'Carla avisada a las 7:29' },
          out: 'Carla no dice «no te preocupes». Hay un silencio y una respiración. «¿A cuántos?» «Seis.» «Llama a TI. Voy para allá.» Cuelga. Es la llamada más corta y más larga de tus prácticas. Una señora te ofrece su asiento.',
          pro: { ok: 'En un incidente, lo valioso es el tiempo, y se lo diste a quien podía actuar.', risk: 'Avisar rápido no te libra de las consecuencias.', info: 'Di tres cosas: qué se expuso, a quiénes y desde cuándo.' }, kusi: ['animo', 'Ya está dicho. Ahora, a contener.'] } },
      { id: 'b', label: 'Mandar enseguida un correo a los seis: «Por favor, ignorar el archivo anterior. Tiene un error. Adjunto versión corregida».',
        res: { q: 'riesgosa', fx: { etica: -3, cumplimiento: -3 }, flags: ['incidente_callado'], cartera: { archivo: 'Con más gente mirándolo' },
          out: 'Cuatro de los seis no lo habían abierto. Lo abren ahora, para ver cuál era el error.',
          pro: { ok: 'Quisiste corregir rápido.', risk: 'Nada da más curiosidad que un «ignorar el anterior».' }, kusi: ['preocupado', 'Ahora sí lo van a abrir…'] } },
      { id: 'c', label: 'Llegar, revisar bien quién lo abrió, y contárselo a Carla con el problema ya resuelto.',
        res: { q: 'aceptable', fx: { etica: -1, cumplimiento: -1 }, rel: { carla: -1 }, flags: ['incidente_callado'], cartera: { archivo: 'Carla avisada a las 8:15' },
          out: 'TI te dice que no puede retirar nada sin autorización de tu jefa. Son las 8:15 cuando se lo cuentas. «¿Desde cuándo sabes?», pregunta Carla. Es lo único que pregunta.',
          pro: { ok: 'Querías traer una solución y no solo un problema.', risk: 'Cuarenta y siete minutos en los que el archivo siguió abierto.' }, kusi: ['pensando', 'La semana 1 ya nos había enseñado esto.'] } },
    ],
    rules: [[LEY, 'Quien trata datos personales debe protegerlos y guardar confidencialidad (Ley 29733).'], [BP, 'Avisa con lo que sabes. No esperes a tener la solución.']],
    mirada: { ve: 'La semana 1 te equivocaste en unas horas extra y aprendiste a revisar dos veces. Esta semana sabías mucho más, y el error fue peor. No es contradictorio: a medida que creces te confían cosas más delicadas. La experiencia no te hace infalible. Te hace llamar más rápido.' },
  },
  {
    id: 'o2', t: '08:10', ch: 'documento', who: null, titulo: 'Contener', banner: 'assets/esc/escritorio.webp', lugar: 'Oficina de TI', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: () => `<p>El chico de TI se llama Ramiro y no te juzga: ha visto cosas peores. «Lo de la nube lo bloqueo en un minuto. Lo que ya se bajaron, no.»</p><p>El turno empieza a las dos. Kiara entra a las dos. <mark class="clave">El orden importa</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena lo que hay que hacer. Usa las flechas.', boton: 'Empezar',
    items: [
      { id: 'cortar', t: 'Bloquear el acceso al archivo compartido', por: 'Primero se detiene la fuga.' },
      { id: 'quien', t: 'Ver quién lo abrió o lo descargó', por: 'Con eso sabes el tamaño real del problema.' },
      { id: 'comite', t: 'Avisar al Comité y al área legal', por: 'Hay un procedimiento reservado en curso y un incidente que registrar.' },
      { id: 'kiara', t: 'Decírselo a Kiara, en persona, antes de su turno', por: 'Con datos ciertos y antes que el rumor.' },
      { id: 'seis', t: 'Hablar con cada supervisor que lo abrió y pedirle por escrito que lo borre y guarde reserva', por: 'Uno por uno, no en un correo grupal.' },
    ],
    res: (b, t) => { const q = b === t ? 'buena' : b >= t - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, tiempo: -1 }, flags: q === 'riesgosa' ? [] : ['incidente_contenido'], cartera: { archivo: 'Bloqueado. Lo abrieron dos' },
        out: q === 'riesgosa' ? 'Mientras hablas con el primer supervisor, el archivo sigue disponible para los otros cinco. Ramiro te mira por encima de la pantalla: «¿Lo bloqueo o no?».' : 'Lo abrieron dos: Justina, y el supervisor de acabados que en la semana 1 se burló del descanso de Yesenia Condori. Lo abrió a las 21:40. Nadie sabe si lo reenvió.',
        pro: { ok: 'Cortar, medir, avisar, dar la cara y cerrar, en ese orden.', risk: 'Siempre va a quedar algo que no puedas saber. Dilo también.', info: 'Anota las horas exactas. El área legal decidirá si hay que comunicarlo a la Autoridad de datos.' }, kusi: ['pensando', 'De seis, dos. Y uno era él.'] }; },
    rules: [[LEY, 'Un incidente con datos personales se registra y se evalúa con el área legal (Ley 29733 y su reglamento).'], [BP, 'Primero se detiene la fuga y luego se explica.']],
    mirada: { ve: 'Hay una tentación muy humana: correr a pedir disculpas. Pero mientras te disculpas, el archivo sigue abierto. Contener primero no es frialdad, es la forma más útil de arrepentirse.', visual: { tipo: 'flujo', titulo: 'Un incidente, paso a paso', pasos: ['Cortar', 'Medir', 'Avisar', 'Dar la cara', 'Cerrar con cada uno'] } },
  },
  {
    id: 'o3', t: '09:40', ch: 'presencial', who: 'kiara', titulo: 'Darle la cara', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Cafetería frente a la planta', show: ['personas', 'etica', 'confianza'],
    body: (n, F) => `<p>Kiara vino antes, porque se lo pediste. Trae el pelo mojado y una bolsa de pan para su mamá.</p><p>${F.has('kiara_respetada') ? 'Hace diez minutos te contó un chiste, el primero en una semana.' : 'Se sienta en el borde de la silla.'} Le habías dicho: «Vas a saber cada paso antes de que ocurra». <mark class="clave">Este no lo supo ni tú</mark>.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle todo: qué escribiste, quién lo vio, que fue tu error y qué no puedes asegurarle.',
        res: { q: 'buena', fx: { etica: 6, personas: 2, confianza: -1 }, rel: { kiara: -1 }, flags: ['kiara_sabe'], cartera: { kiara: 'Lo sabe. Está furiosa' },
          out: 'No llora. Cierra la bolsa de pan con mucho cuidado. «Yo le dije que no le contara a nadie.» «Sí.» «Y usted lo escribió en un Excel.» «Sí.» Se levanta. «No me acompañe.» En la puerta se detiene, de espaldas: «Pero gracias por no decirme que no era nada».',
          pro: { ok: 'No la obligaste a consolarte ni a perdonarte.', risk: 'Puede no volver a confiar en ti, y está en su derecho.', info: 'Dale otro contacto: alguien del Comité que no seas tú.' }, kusi: ['triste', 'No hay frase que arregle esto. Y se lo dijiste igual.'] } },
      { id: 'b', label: 'Decirle que hubo un problema técnico con un archivo, que ya está controlado y que no se preocupe.',
        res: { q: 'riesgosa', fx: { etica: -6, personas: -2 }, flags: ['kiara_rumor'], cartera: { kiara: 'Cree que fue un problema técnico' },
          out: 'Kiara asiente y te cree. A las dos y diez, un supervisor le dice en voz baja: «¿Así que protegida, no?». Ella voltea a buscarte. Tú estás en la puerta.',
          pro: { ok: 'Querías ahorrarle angustia.', risk: 'Le quitaste la oportunidad de prepararse. Y la mentira ahora también es tuya.' }, kusi: ['triste', 'Se enteró sola. En medio de la línea.'] } },
      { id: 'c', label: 'Contarle lo que pasó y decirle cuánto lo sientes, que no dormiste, que nunca te vas a perdonar.',
        res: { q: 'aceptable', fx: { etica: 3, personas: -1 }, flags: ['kiara_sabe'], cartera: { kiara: 'Lo sabe' },
          out: 'Se te quiebra la voz. Kiara te pasa una servilleta. «Ya, señorita, no llore.» Terminas sintiéndote mejor. Recién en la calle te das cuenta de que ella te cuidó a ti.',
          pro: { ok: 'Fuiste sincera.', risk: 'Tu culpa ocupó el lugar de su miedo.' }, kusi: ['pensando', '¿Quién consoló a quién?'] } },
    ],
    rules: [[BP, 'Una disculpa útil dice qué pasó, qué hiciste, qué falta y qué no puedes asegurar. No pide perdón a cambio.']],
    mirada: { ve: 'Kiara confió en ti con una condición, y la rompiste sin querer. Las dos cosas pesan: la intención importa para saber quién eres, y no cambia lo que ella tiene que vivir hoy a las dos de la tarde. Hacerse cargo es no pedirle que pese más tu intención.', visual: { tipo: 'cambio', titulo: 'De una disculpa que pide a una que da', pares: [['«No fue mi intención»', '«Fue mi error»'], ['«Ya está solucionado»', '«Esto está resuelto y esto no»'], ['«Perdóname, por favor»', '«Entiendo si estás furiosa»']] } },
  },
  {
    id: 'o4', t: '11:15', ch: 'presencial', who: 'faustina', titulo: 'La hora que faltaba', banner: 'assets/foto/mentora.webp', lugar: 'Escalera del segundo piso', show: ['personas', 'etica', 'cumplimiento'],
    body: (n, F) => `<p>Faustina Ccori te espera en la escalera, con las manos dentro del mandil. Es la de las tres horas que el reloj no marcó. ${F.has('faustina_pagada') ? '«Usted me consiguió mis tres horas», dice. «Por eso le pregunto a usted.»' : '«Usted no me consiguió mis horas», dice. «Pero me escuchó.»'}</p><p>«Aquella noche me quedé hasta tarde porque el señor Oswaldo me lo pidió. <mark class="clave">A solas.</mark>» Mira hacia abajo. «No pasó nada. Pero no fue por las chompas. Si yo digo eso… ¿me van a renovar?»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Explicarle que puede declarar ante el Comité con reserva, que represaliarla está prohibido, y que no puedes prometerle que nadie se entere.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, cumplimiento: 2 }, flags: ['faustina_testigo'], cartera: { testigos: 'Faustina hablará el lunes' },
          out: '«¿Y por qué me dice eso último?» «Porque hoy fallé en eso.» Faustina te mira. No sabías que ya lo sabía. «Me lo contó la señora Justina», dice. «Por eso vine con usted. Usted por lo menos lo dice.» Quedan para el lunes, con la presidenta del Comité.',
          pro: { ok: 'Le diste lo que necesita para decidir, incluido lo que no te conviene.', risk: 'Puede arrepentirse el domingo. Que sea su decisión hasta el final.', info: 'Avisa al Comité que hay una posible testigo, sin dar su nombre hasta que ella acepte.' }, kusi: ['animo', 'Vino justamente a ti. Mira tú.'] } },
      { id: 'b', label: 'Decirle que sí, que hable, que con dos testimonios Oswaldo no tiene cómo defenderse.',
        res: { q: 'riesgosa', fx: { personas: -3, etica: -2 }, cartera: { testigos: 'Faustina se echó atrás' },
          out: 'Faustina retrocede un escalón. «Yo no quiero hacerle nada a nadie.» Se va antes de que termines la frase. Te oíste: hablabas de ganar.',
          pro: { ok: 'Su palabra es importante.', risk: 'La trataste como una prueba. Ella vino como una persona con miedo.' }, kusi: ['pensando', 'Sonó a «necesito tu ayuda», no a «¿cómo estás?»'] } },
      { id: 'c', label: 'Agradecerle y decirle que mejor no se meta: hoy no puedes asegurarle nada a nadie.',
        res: { q: 'aceptable', fx: { etica: -2, personas: 1 }, cartera: { testigos: 'Sin testigos' },
          out: 'Faustina asiente despacio. «Eso me dijeron también la otra vez.» No llegas a preguntarle qué otra vez.',
          pro: { ok: 'Quieres evitarle lo que le pasó a Kiara.', risk: 'Tu miedo de hoy decidió por ella.' }, kusi: ['triste', '«Eso me dijeron también la otra vez.»'] } },
    ],
    rules: [[LEY, 'La norma protege a quien denuncia y a quien declara como testigo: no se les puede despedir ni dejar de renovar por eso.'], [BP, 'No prometas un anonimato que no puedes garantizar.']],
    mirada: { ve: 'En la semana 1 el reloj no marcó unas horas y tú buscaste pruebas para pagarlas. Hiciste bien y no viste nada más, porque nadie te había enseñado a preguntar por qué alguien se queda a solas hasta tan tarde. Los datos que manejas en RR.HH. casi siempre cuentan dos historias. La segunda aparece cuando alguien confía en ti.' },
  },
  {
    id: 'o5', t: '13:00', ch: 'documento', who: null, titulo: 'Que no dependa de tu cuidado', banner: 'assets/esc/idea.webp', lugar: 'Oficina de RR.HH.', show: ['calidad', 'cumplimiento'],
    body: (n, F) => `<p>Diego te guardó chicharrón. Lo comes frío, frente a la pantalla.</p><p>${F.has('control_doble') ? 'En la semana 1 propusiste una doble revisión para lo que afecta sueldos. A nadie se le ocurrió que un rol de turnos también podía hacer daño.' : 'En la semana 1 Carla te dijo: «El cuidado se cansa. Piensa en un control que funcione aunque estés cansada».'} <mark class="clave">Rediseñas cómo sale la información de RR.HH.</mark></p>`,
    type: 'builder', prompt: 'Arma la nueva regla para compartir archivos.', boton: 'Proponérsela a Carla',
    bloques: [
      { id: 'sale', t: 'Qué sale de RR.HH.', n: 2, ops: [
        { id: 's1', t: 'El rol solo lleva nombre, línea y horario. Los motivos nunca se escriben ahí.', ok: true, por: 'Lo que no está en el archivo no se puede filtrar.' },
        { id: 's2', t: 'Se envía como PDF generado desde una copia limpia.', ok: true, por: 'Sin columnas ocultas, comentarios ni versiones.' },
        { id: 's3', t: 'Las columnas delicadas van ocultas y con contraseña.', ok: false, por: 'Es lo mismo que hiciste, con un paso más.' }] },
      { id: 'caso', t: 'Los casos reservados', n: 1, ops: [
        { id: 'c1', t: 'Viven en la carpeta del Comité, con código y sin nombres. RR.HH. recibe solo la instrucción: «no programar juntos a X e Y».', ok: true, por: 'Quien arma turnos sabe qué hacer sin saber por qué.' },
        { id: 'c2', t: 'Los maneja solo la practicante, que ya aprendió.', ok: false, por: 'Tú también te irás. Y una regla no puede depender de quien se equivocó.' }] },
      { id: 'antes', t: 'Antes de enviar', n: 1, ops: [
        { id: 'a1', t: 'Otra persona abre el archivo final y dice en voz alta qué ve.', ok: true, por: 'Unos ojos que no lo hicieron ven lo que tú ya no ves.' },
        { id: 'a2', t: 'Revisarlo tres veces en lugar de dos.', ok: false, por: 'La tercera vez lo miras igual de cansada.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 6 : q === 'aceptable' ? 2 : -2, cumplimiento: q === 'buena' ? 3 : 0 }, flags: q === 'buena' ? ['lista_segura'] : [], cartera: { archivo: q === 'buena' ? 'Nueva regla, desde hoy' : 'Regla por mejorar' },
        out: q === 'buena' ? 'Carla la lee de pie. «La primera línea me gusta», dice. «Lo que no está no se filtra.» La imprime y la pega sobre la impresora. No hay felicitaciones hoy. Se siente bien igual.' : 'Carla te devuelve la hoja: «Esto sigue dependiendo de que tú no te canses. Y te vas a cansar».',
        pro: { ok: 'La mejor protección es no escribir lo que no hace falta.', risk: 'Una regla nacida del susto suele ser demasiado larga y nadie la cumple.', info: 'Cuenta en la inducción de practicantes de dónde salió, sin nombres.' }, kusi: [q === 'buena' ? 'celebra' : 'pensando', q === 'buena' ? 'Lo que no está no se filtra. ¡Al marco!' : 'Que funcione aunque tengas sueño.'] }; },
    rules: [[LEY, 'Solo se usan los datos necesarios para cada finalidad (Ley 29733).'], [BP, 'Ocultar no es quitar.']],
    mirada: { ve: 'La pregunta útil después de un error no es «¿cómo tengo más cuidado?», sino «¿por qué era posible?». Era posible porque el motivo estaba escrito donde no hacía falta. Los supervisores necesitaban saber qué hacer, no por qué.', visual: { tipo: 'embudo', titulo: 'Columnas de tu rol de turnos', niveles: [['Las que enviaste', 9], ['Las que necesitaban', 3]] } },
  },
  {
    id: 'o6', t: '15:00', ch: 'presencial', who: 'patricia', titulo: '«¿De quién fue?»', banner: 'assets/foto2/reunion-circulos.webp', lugar: 'Gerencia de Planta', show: ['etica', 'confianza'],
    body: () => `<p>La ingeniera Núñez no pone el reloj sobre la mesa. Mala señal. Están Carla, el abogado y tú.</p><p>«Tengo un supervisor apartado, la producción en 81 y ahora esto. ¿De quién fue el error?»</p><p>Carla contesta antes de que abras la boca: <mark class="clave">«Fue de mi área, ingeniera. Es mi responsabilidad»</mark>. Y te pisa el pie debajo de la mesa. Quiere decir: cállate.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decir que el archivo lo hiciste y lo enviaste tú, y contar en dos frases qué se contuvo y qué cambió hoy.',
        res: { q: 'buena', fx: { etica: 5, confianza: 2 }, rel: { carla: 0, patricia: 0 }, flags: ['responsabilidad'], cartera: { gerencia: 'Sabe quién fue y qué cambió', plaza: 'Menos segura que ayer' },
          out: 'La ingeniera te mira por primera vez en la reunión. «¿Y por qué una practicante tenía acceso a un caso reservado?» Se lo pregunta a Carla, no a ti. Carla baja la vista. Tu honestidad acaba de meterla en un problema que intentaba evitarte. Las dos tenían razón, y las dos salen mal paradas.',
          pro: { ok: 'Dijiste tu parte, completa y sin adornos.', risk: 'La verdad también señaló una falla de tu jefa. Hablen al salir.', info: 'La pregunta de la gerente es buena: esa información nunca debió llegar a ti para armar turnos.' }, kusi: ['pensando', 'Dijiste la verdad y salpicó a Carla. Uf.'] } },
      { id: 'b', label: 'Quedarte callada: Carla te lo está pidiendo, y ella responde por el área.',
        res: { q: 'aceptable', fx: { etica: -2, confianza: 0 }, rel: { carla: 0 }, flags: ['carla_cubrio'], cartera: { gerencia: 'Cree que fue Carla', plaza: 'Sin cambios' },
          out: 'La ingeniera anota algo junto al nombre de Carla. La reunión dura once minutos. En el pasillo, Carla te aprieta el hombro: «Algún día te va a tocar a ti cubrir a alguien». No sabes si acabas de recibir una lección de liderazgo o de aprender a esconderte.',
          pro: { ok: 'Es cierto que la jefatura responde por su equipo.', risk: 'Cargarás con lo que no dijiste. Y Gerencia no sabrá qué falló de verdad.' }, kusi: ['pensando', 'Te cuidó. ¿Y eso cómo te deja?'] } },
      { id: 'c', label: 'Explicar que fue un error humano, por la carga de trabajo de esta semana y por falta de herramientas adecuadas.',
        res: { q: 'riesgosa', fx: { etica: -2, confianza: -3 }, rel: { carla: -1 }, cartera: { gerencia: 'Molesta', plaza: 'Lejos' },
          out: '«¿Error humano de qué humano?», pregunta la ingeniera. Todo lo que dijiste es verdad: la semana fue brutal. Pero lo dijiste antes de decir «fui yo», y sonó a excusa.',
          pro: { ok: 'Las causas existen y conviene nombrarlas.', risk: 'El orden cambia el sentido: primero tu parte y después el contexto.' }, kusi: ['pensando', 'Era cierto. Faltó empezar por «fui yo».'] } },
    ],
    rules: [[BP, 'Primero tu parte, después el contexto y al final lo que cambió.']],
    mirada: { ve: 'No hay una salida limpia en esta escena. Carla quiere protegerte y, de paso, protegerse. Tú quieres ser honesta y eso la expone. La jefa responde por el equipo: es verdad. La practicante no debía tener esos datos: también. Lo profesional no siempre deja a todos contentos. A veces solo te deja poder mirarte al espejo.' },
  },
  {
    id: 'o7', t: '17:10', ch: 'presencial', who: 'diego', titulo: 'El formulario', banner: 'assets/esc/carrera.webp', lugar: 'Contabilidad', show: ['confianza', 'personas'],
    body: (n, F) => `<p>Diego tiene en la pantalla el formulario de la plaza de asistente. Está casi lleno. Lo cierra cuando entras, y después lo vuelve a abrir.</p><p>«Iba a mandarlo hoy.» ${F.has('rumor_diego') ? 'No te mira: «Y me enteré de lo del archivo. No por ti».' : 'Se rasca la nuca: «Me enteré de lo del archivo. Toda Contabilidad se enteró».'} «Me sentí mal porque <mark class="clave">lo primero que pensé fue que ahora tengo más posibilidades</mark>.»</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle que lo mande. Que tú, en su lugar, también lo habrías pensado.',
        res: { q: null, fx: { personas: 3, confianza: 1 }, rel: { diego: 1 }, flags: ['diego_postula'], out: 'Se ríe, y se le quita un peso de la cara. «¿Tú vas a postular?» Abres la boca para decir que sí, como el lunes. No te sale. «No sé», dices. Es la primera vez en tres semanas que no lo sabes.', kusi: ['pensando', '¿Todavía la quieres? No hay que contestar hoy.'] } },
      { id: 'b', label: 'Decirle que te dolió escucharlo, aunque agradeces que te lo diga.',
        res: { q: null, fx: { personas: 2 }, flags: ['diego_postula'], out: '«Ya sé», dice. «Por eso te lo dije.» Se quedan callados con el ruido de la impresora. Manda el formulario delante de ti. No es un final feliz, pero es limpio.', kusi: ['animo', 'Dolió y fue honesto. Se puede las dos.'] } },
    ],
    mirada: { ve: 'Diego se alegró un segundo de tu desgracia y le dio vergüenza. Eso no lo hace un mal amigo. Lo raro sería no sentirlo. La diferencia está en qué hace la gente con ese segundo: esconderlo, usarlo o decírtelo a la cara con el formulario abierto.' },
  },
  {
    id: 'o8', t: '18:50', ch: 'llamada', who: 'rosa', titulo: 'Número conocido', banner: 'assets/foto/llamada.webp', lugar: 'Paradero del Parque Industrial', show: ['personas', 'etica'],
    body: (n, F) => `<p>El Misti está tapado. Estás tan cansada que casi no contestas.</p><p>«¿Señorita? Soy Rosa.» Se oye a un niño y una radio. «${F.has('rosa_se_fue_dolida') ? 'Me da vergüenza llamarla.' : 'Usted me dio su número.'} La señora del taller no me ha pagado. Dice que la próxima semana. Eso dijo la semana pasada a las otras.» Respira. «No tengo contrato, como usted ${F.has('rosa_se_fue_dolida') ? 'debió decirme' : 'me dijo'}. <mark class="clave">¿Puedo volver?</mark>»</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle que no lo decides tú, que el lunes a las ocho lo preguntas, y contarle que lo que ya trabajó en el taller se puede reclamar.',
        res: { q: null, fx: { personas: 3, etica: 2 }, flags: ['rosa_lunes'], out: '«¿Sin contrato también?» «Sin contrato también. Guarda los mensajes de la señora.» Rosa se queda callada. «Ya, señorita. El lunes voy.» Cuelga. Subes a la combi. No arreglaste nada hoy. Pero alguien volvió a llamarte.', kusi: ['animo', 'Hoy fallaste y hoy te llamaron. Las dos cosas son tuyas.'] } },
      { id: 'b', label: 'Decirle que sí, que venga, que tú lo arreglas.',
        res: { q: null, fx: { personas: 1, etica: -1 }, flags: ['promesa_rosa', 'rosa_lunes'], out: '«Ay, señorita, gracias, gracias.» Llora un poquito. Cuelgas sintiéndote útil por primera vez en el día. Tardas tres paraderos en recordar que esa decisión no es tuya.', kusi: ['pensando', 'Hoy necesitabas decirle que sí a alguien.'] } },
    ],
    mirada: { ve: 'Rosa se fue por tres cuadras y ahora quiere volver. No fue tonta el lunes ni es débil hoy: decidió con lo que tenía, y lo que tenía cambió. Todas cambiamos así. La pregunta de la próxima semana no es si Rosa se equivocó. Es qué clase de empresa le abre, o no, la puerta. Y cuando alguien trabaja, aunque no haya firmado nada, lo trabajado se paga.' },
  },
];

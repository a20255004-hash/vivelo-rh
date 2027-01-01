// Analista de Relaciones Laborales · Capítulo 13 · «La mesa partida» · Semana 3, miércoles.
// Hilo: el gerente ofrece S/ 700 al sindicato nuevo, a espaldas de todos. Llega la respuesta de SUNAFIL. Los no afiliados preguntan quién habla por ellos.
// Normas y criterios citados:
// - TUO de la LRCT (D.S. 010-2003-TR), arts. 4, 9 y 42. Reglamento (D.S. 011-92-TR, modificado por D.S. 014-2022-TR), art. 28: el empleador no puede extender
//   unilateralmente el convenio a quienes no están en su ámbito. La Corte Suprema confirmó su validez en 2026 (Apelación 24827-2025).
//   https://www.rubio.pe/alerta/la-corte-suprema-ratifica-parcialmente-la-validez-del-decreto-supremo-n-014-2022-tr-que-modifico-el-reglamento-de-la-ley-de-relaciones-colectivas-de-trabajo-decreto-supremo-n-011-92-tr
//   https://www.elperuano.pe/noticia/305246-un-convenio-colectivo-beneficia-a-todos-corte-suprema-fija-criterios-para-sindicatos-minoritarios

export const CAP = {
  n: 13, titulo: 'La mesa partida', dia: 'Semana 3, miércoles', foto: 'assets/foto/frente-a-frente.webp',
  lugar: 'Conservas del Pacífico · Chimbote',
  inicio: '07:10', fin: '19:10', cierreHora: '18:50',
  apertura: 'Miércoles, siete y diez. Alguien dejó un sobre bajo tu puerta. Adentro hay una foto: el ingeniero Olaechea y Jhon, anoche, en una cevichería. Sobre la mesa, una servilleta con un número.', boton: 'Mirar la foto de cerca',
  kusi: '¿Qué dice esa servilleta?',
  lead: 'Averiguaste antes de acusar, cortaste una oferta que iba a romper dos sindicatos a la vez, leíste la respuesta de la inspección y te quedaste con la pregunta de doscientas personas que nadie representa.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: '¿Qué harías si tu jefe máximo te pidiera callar algo que va a dañar a las dos partes que intentas juntar?',
  siguiente: { n: 14, titulo: 'Veinticuatro horas', dia: 'Semana 3, jueves' },
};

export const CARTERA = [
  { id: 'oferta', p: 'Oferta al sindicato nuevo', j: 'Gerencia', d: 0, e: 'Nadie la autorizó' },
  { id: 'inspeccion', p: 'Inspección de SUNAFIL', j: 'Valeria', d: 0, e: 'Respuesta hoy, 11:00' },
  { id: 'noafil', p: 'Trabajadores sin sindicato', j: 'Relaciones Laborales', d: 0, e: '202 personas, sin información' },
  { id: 'contratos', p: 'Contratos de temporada', j: 'Arturo', d: 2, e: 'En revisión' },
  { id: 'lucho', p: 'Sindicato de Lucho', j: 'Lucho', d: 0, e: 'Asamblea hoy, 18:00' },
];

export const FUTURO = {
  oferta_cortada: ['El gerente retiró su oferta al sindicato nuevo.', 'Dijo que era una conversación entre amigos.'],
  oferta_tapada: ['Supiste de la oferta al sindicato nuevo y la callaste.', 'Lucho tiene la misma foto que tú.'],
  oferta_contada: ['Le contaste a Lucho lo de la oferta.', 'Convocó a un paro esa misma noche.'],
  jhon_rechaza: ['Jhon rechazó los S/ 700 antes de que se lo pidieras.', 'No se lo ha contado a los suyos.'],
  no_afiliados_informados: ['Explicaste a los no afiliados qué les toca y qué no, sin empujarlos a ningún lado.', 'Algunos ya están preguntando por su cuenta.'],
  no_afiliados_usados: ['El comunicado a los no afiliados sonó a campaña.', 'Alguien lo subrayó y lo pegó en los dos murales.'],
  inspeccion_cerrada: ['Leíste completa la respuesta de la inspección y separaste lo cerrado de lo pendiente.', 'Quedan compromisos con fecha.'],
};

export const CHATS = {
  grupo: { n: 'Relaciones Laborales', sub: 'Arturo, Valeria y tú', c: '#0F2A3D' },
  arturo: { n: 'Dr. Arturo Benavides', sub: 'Jefe de Relaciones Laborales', who: 'arturo' },
  lucho: { n: 'Lucho Paredes', sub: 'Secretario general del sindicato', who: 'lucho' },
  jhon: { n: 'Jhon Rivas', sub: 'Sindicato de Trabajadores Jóvenes', c: '#2B6CB0', who: 'jhon' },
  valeria: { n: 'Valeria Castro', sub: 'Abogada laboralista', who: 'valeria' },
  patricia: { n: 'Patricia Salcedo', sub: 'Jefa de Finanzas', c: '#6B4C8A', who: 'patricia' },
  rosa: { n: 'Rosa Ipanaqué', sub: 'Operaria de envasado', c: '#B0563A' },
  gerente: { n: 'Ing. Fernando Olaechea', sub: 'Gerente general', c: '#3B3B3B', who: 'olaechea' },
};

export const WSP = [
  { chat: 'arturo', t: '07:25', de: 'Dr. Benavides', txt: 'A mí también me dejaron un sobre. No comentes nada hasta que hablemos.' },
  { chat: 'rosa', t: '09:50', de: 'Rosa', txt: 'Señorita, yo no estoy en ninguno de los dos. Unos me dicen que pierdo el bono y otros que lo gano. ¿Quién habla por mí?' },
  { chat: 'patricia', t: '13:30', de: 'Patricia', txt: 'Una pregunta que no es urgente: ¿tú pediste alguna consultoría de «clima laboral»? Me falta quién la sustente. Igual la saco, pero no la encuentro en ningún lado.' },
  { chat: 'gerente', t: '17:15', de: 'Ing. Olaechea', txt: 'Ya. Me equivoqué con la cena. No con la intención.', si: 'oferta_cortada' },
  { chat: 'lucho', t: '18:45', de: 'Lucho', txt: 'La asamblea votó. Mañana se entera.' },
];

export const CORREOS = [
  { t: '11:05', de: 'Valeria Castro · Asesoría laboral', para: 'Relaciones Laborales', asunto: 'SUNAFIL · resultado de las actuaciones', si: 'comparecencia_honesta', html: '<p>Buenas noticias, con letra chica. La inspectora da por <b>acreditado el pago</b> del sobretiempo y deja constancia de que la empresa colaboró.</p><p>Recomienda verificar en seis meses el control de jornada en el turno noche. Léelo entero antes de celebrar.</p>' },
  { t: '11:05', de: 'Valeria Castro · Asesoría laboral', para: 'Relaciones Laborales', asunto: 'SUNAFIL · resultado de las actuaciones', si: 'comparecencia_culpas', html: '<p>Llegó. El pago se da por acreditado en parte. Por lo que dijimos en la comparecencia, la inspectora <b>pide ampliar información</b> sobre la contratista y sobre quién ordenó los turnos.</p><p>No es el final. Léelo entero.</p>' },
  { t: '08:40', de: 'Jhon Rivas · Sindicato de Trabajadores Jóvenes', para: 'Relaciones Laborales', asunto: 'Reunión', html: '<p>Señorita, necesito hablar con usted hoy. <b>Sin el doctor Arana</b>, por favor. Este correo lo escribí yo.</p><p>Jhon</p>' },
];

export const QUIZ = [
  { q: 'El gerente ofrece un bono mayor al sindicato nuevo para debilitar al antiguo. ¿Qué es?', ops: ['Libertad de negociación', 'Una intervención que afecta la libertad sindical de los dos', 'Un estímulo al diálogo', 'Un asunto privado'], ok: 1, por: 'TUO de la LRCT, art. 4. También rompe la buena fe con quien ya estaba negociando.' },
  { q: 'Un sindicato sin mayoría firma un convenio. ¿La empresa puede extenderlo por su cuenta a los no afiliados?', ops: ['Sí, siempre', 'No de forma unilateral: el alcance lo define el propio convenio', 'Solo a los antiguos', 'Solo si pagan la cuota'], ok: 1, por: 'Reglamento de la LRCT, art. 28, cuya validez confirmó la Corte Suprema en 2026.' },
  { q: 'Un trabajador te pregunta a qué sindicato le conviene afiliarse. ¿Qué respondes?', ops: ['Al más grande', 'Al que dialoga', 'A ninguno', 'Le explicas qué dice la norma y dónde informarse, sin recomendar'], ok: 3, por: 'Tu opinión pesa por el lugar que ocupas. Informa, no empujes.' },
  { q: 'Te llega una foto anónima comprometedora. ¿Qué haces primero?', ops: ['Publicarla', 'Romperla', 'Comprobar qué pasó antes de concluir o acusar', 'Mostrársela a la otra parte'], ok: 2, por: 'Una foto muestra una cena. No muestra qué se dijo ni quién la envió, ni para qué.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'u1', t: '07:40', ch: 'presencial', who: 'arturo', titulo: 'La servilleta', banner: 'assets/esc/lupa.webp', lugar: 'Oficina del doctor, con la puerta cerrada', show: ['calidad', 'etica'],
    body: (n, F) => `<p>Las dos fotos son iguales. En la servilleta se lee «700». ${F.has('oferta_alta') ? 'Setecientos: la misma cifra que tú ofreciste en la mesa sin permiso. El doctor te mira un segundo de más.' : 'Setecientos. En la mesa, el gerente había jurado que no había un sol más que seiscientos.'}</p><p>«No sabemos qué es», dice el doctor. «Y no sabemos quién la tomó.» <mark class="clave">Tienes la mañana para averiguar. ¿Por dónde empiezas?</mark></p>`,
    type: 'pick', n: 2, prompt: 'Elige dos pasos.', boton: 'Empezar', resumen: 'Empezaste por',
    cols: ['Paso', 'Para qué'],
    rows: [
      { id: 'gerente', cells: ['Preguntarle al gerente qué conversó con Jhon', 'Oír primero a quien lo hizo'] },
      { id: 'jhon', cells: ['Recibir a Jhon, que pidió hablar contigo', 'Conocer la otra versión'] },
      { id: 'foto', cells: ['Averiguar quién tomó la foto', 'Saber a quién le conviene'] },
      { id: 'lucho', cells: ['Mostrarle la foto a Lucho para ver su reacción', 'Saber si fue él'] },
      { id: 'camaras', cells: ['Revisar las cámaras del pasillo', 'Ver quién dejó el sobre'] },
      { id: 'mandato', cells: ['Confirmar con Finanzas si alguien autorizó S/ 700', 'Saber si la oferta es real'] },
    ],
    score: { gerente: 3, jhon: 3, mandato: 3, foto: 0, camaras: -1, lucho: -4 },
    res: (p, sc) => { const q = sc >= 6 ? 'buena' : sc >= 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'riesgosa' ? -3 : 2 }, cartera: { oferta: 'Por comprobar' },
        out: q === 'riesgosa' ? 'El doctor te quita la foto de la mano. «Si Lucho ve esto antes que nosotros sepamos qué es, el paro lo convocas tú.»' : q === 'aceptable' ? 'Pierdes una hora con las cámaras. Se ve un brazo y una gorra. En esta planta todos usan gorra.' : 'El doctor guarda las dos fotos en el mismo sobre. «Bien. Primero qué pasó. Después, si hace falta, quién nos lo quiso contar.»',
        pro: { ok: 'Fuiste a los hechos y dejaste el chisme para después.', risk: 'Quien mandó dos sobres pudo mandar tres. El tiempo corre.', info: 'Conserva la foto y el sobre tal como llegaron.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'curioso', q === 'riesgosa' ? '¿A Lucho? ¡Todavía no!' : 'Dos sobres… ¿o tres?'] }; },
    rules: [[BP, 'Ante un anónimo: comprobar, guardar y no difundir.']],
    mirada: { ve: 'Un anónimo casi siempre trae dos mensajes: lo que muestra y lo que quiere que hagas. El segundo es el que conviene mirar con desconfianza. La foto puede ser cierta y, a la vez, estar puesta ahí para que corras hacia donde alguien espera.' },
  },
  {
    id: 'u2', t: '09:10', ch: 'presencial', who: 'jhon', titulo: 'Jhon, sin asesor', banner: 'assets/foto/entrevista.webp', lugar: 'Muelle de carga', show: ['confianza', 'personas', 'etica'],
    body: () => `<p>Jhon eligió el muelle porque ahí el ruido tapa todo. No trajo la carpeta. «Me invitó un ceviche», dice. «El doctor Arana me dijo que vaya, que así se hace política.»</p><p>«Me ofreció setecientos para los nuestros. Veintitrés bonos. Para él es vuelto. <mark class="clave">¿Sabe qué fue lo peor? Que por un rato me sentí importante.</mark>» Dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'dijo', label: '¿Qué le contestaste?', info: '«Que no. Bueno… que lo iba a pensar. Y hoy, a las seis de la mañana, le escribí que no.» Te enseña el mensaje. Dice: «Gracias por la cena. No». Nada más.' },
      { id: 'cambio', label: '¿Te pidió algo a cambio?', info: '«Que pidamos negociar aparte. Y que no volvamos a hablar con Lucho.» Patea una piedrita. «Eso último no hacía falta pedírmelo.»' },
      { id: 'sabe', label: '¿Tus compañeros lo saben?', info: 'Niega con la cabeza. «Yo me fui de allá porque todo se decidía en una mesa chica. Y a los cuatro días ya tenía mi mesa chica.» Se ríe, y no le da risa.' },
      { id: 'arana', label: '¿Cómo llegó a ustedes el doctor Arana?', info: '«Me escribió en octubre. Dijo que había oído que los jóvenes no teníamos voz. ¿De dónde lo habrá oído?» Es la segunda vez que frunce así el ceño.' },
    ],
    res: picks => ({ q: 'buena', fx: { confianza: 4, personas: 2 }, flags: ['jhon_rechaza', ...(picks.includes('arana') ? ['asesor_raro'] : [])], cartera: { oferta: 'S/ 700, rechazada por Jhon' },
      out: 'Le dices que lo que decida contar a los suyos es cosa de él. «Ya sé», dice. «Por eso no he dormido.» Antes de irse pregunta si Lucho lo sabe. No por miedo. Parece que le importa lo que piense.',
      pro: { ok: 'Le diste un lugar para decir algo que le avergonzaba.', risk: 'Ahora sabes algo que Lucho no sabe. Ayer escribiste que no compartirías lo de uno con el otro.', info: 'Toma nota de la fecha y de lo que te mostró. No le pidas copia del mensaje si no la ofrece.' }, kusi: ['triste', '«Gracias por la cena. No.» Qué mensaje.'] }),
    rules: [[BP, 'Lo que un sindicato te confía no se usa con el otro.']],
    mirada: { ve: 'Jhon tuvo su primera tentación a los cuatro días, y la pasó raspando. Lucho tal vez tuvo la suya hace once años. Nadie entra a dirigir un sindicato pensando en la servilleta. Por eso importan las reglas que obligan a contarlo todo: protegen también al dirigente de sí mismo.', visual: { tipo: 'cambio', titulo: 'Cuatro días', pares: [['«Todo se decide en una mesa chica»', 'Una cena para dos'], ['«Yo escribía las actas»', 'Nadie escribió esta'], ['«No me escuchaban»', 'Todavía no se lo cuenta a los suyos']] } },
  },
  {
    id: 'u3', t: '10:10', ch: 'presencial', who: 'olaechea', titulo: '«Era un ceviche»', banner: 'assets/foto/supervisa.webp', lugar: 'Oficina de Gerencia', show: ['etica', 'cumplimiento', 'confianza'],
    body: () => `<p>El doctor tiene una reunión con Logística y te pide ir sola. «A mí me va a decir que no exagere. A ti, no sé.»</p><p>El ingeniero no lo niega. «Era un ceviche. Los muchachos tienen derecho a comer.» Se acerca y baja la voz. «Tú eres joven, entiendes. <mark class="clave">Déjalo correr dos semanas.</mark> Lucho se queda sin gente y negociamos con personas razonables. Nadie pierde.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que la oferta debe retirarse hoy y por escrito, que afecta a los dos sindicatos y a la negociación, y que tendrás que informarlo al doctor y a Valeria.',
        res: { q: 'buena', fx: { etica: 6, cumplimiento: 4, confianza: -4 }, flags: ['oferta_cortada'], cartera: { oferta: 'Retirada por escrito' },
          out: '«¿Tendrás que?», repite. El silencio es largo. Nunca le habías dicho que no mirándolo de frente. «Mi padre tenía una planta en Supe. La cerró un sindicato dividido, peleándose entre ellos.» Abre la laptop y escribe tres líneas. «No lo hice por malo.» Le crees. Igual esperas a que lo envíe.',
          pro: { ok: 'Fuiste clara, le avisaste a quién ibas a informar y no lo humillaste.', risk: 'Enfrentaste al gerente general a las tres semanas de entrar. El doctor debió estar ahí, y puedes decírselo.', info: 'Guarda el correo de retiro. Es la mejor prueba de que la empresa corrigió a tiempo.' }, kusi: ['animo', 'Te temblaban las manos. Y te quedaste.'] } },
      { id: 'b', label: 'Decirle que no es lo correcto, pero que tú no vas a comentarlo con nadie, para no empeorar las cosas.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -3, confianza: 3 }, flags: ['oferta_tapada'], cartera: { oferta: 'Sigue en pie, en silencio' },
          out: '«Sabía que eras inteligente.» Te ofrece un café, de la cafetera buena. Lo tomas. Abajo, en el buzón del sindicato de Lucho, hay un sobre igual al tuyo.',
          pro: { ok: 'Le dijiste que no estaba bien.', risk: 'Te convertiste en parte del secreto, y el secreto ya lo tenían tres personas.' }, kusi: ['preocupado', 'El tercer sobre…'] } },
      { id: 'c', label: 'No discutir con él: agradecerle la franqueza, salir y contárselo de inmediato al doctor y a Valeria para que ellos lo manejen.',
        res: { q: 'aceptable', fx: { etica: 2, cumplimiento: 2, confianza: -2 }, flags: ['oferta_cortada'], cartera: { oferta: 'Retirada tras la llamada de Valeria' },
          out: 'Valeria lo llama a las once y la oferta se cae. A mediodía te cruzas con el ingeniero en la escalera. «Me lo podías haber dicho en la cara», dice. Le hubiera dolido igual. Pero tiene un punto.',
          pro: { ok: 'Escalaste a quien correspondía, rápido.', risk: 'Lo dejaste creer que estabas de acuerdo. Ahora desconfía de tus silencios.' }, kusi: ['pensando', '«En la cara.» Mmm. Duele porque es cierto.'] } },
    ],
    rules: [[LEY, 'Ofrecer ventajas a un sindicato para debilitar a otro es una intervención prohibida (TUO de la LRCT, art. 4).'], [BP, 'Antes de informar a alguien, dile que lo harás.']],
    mirada: { ve: 'El gerente no cree estar comprando a nadie: cree que salva su planta del destino de la de su padre. Por eso repite el error. Conocer la herida de alguien te ayuda a hablarle, no a darle permiso. Le dijiste que no y, al mismo tiempo, entendiste de dónde venía. Se pueden hacer las dos cosas.', normas: [{ ley: 'TUO de la LRCT (D.S. 010-2003-TR), art. 4', dice: 'Los empleadores deben abstenerse de actos que tiendan a coactar, restringir o menoscabar el derecho de sindicalización.', practica: 'Una oferta más alta al sindicato «amigo» perjudica al otro y deja marcado al que la recibe.' }] },
  },
  {
    id: 'u4', t: '11:30', ch: 'documento', who: 'valeria', titulo: 'La letra chica', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Sala de reuniones', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: (n, F) => `<p>${F.has('comparecencia_honesta') ? 'Valeria sonríe por primera vez en tres semanas. El pago está acreditado.' : F.has('comparecencia_culpas') ? 'Valeria no sonríe. Falta información, y los plazos son cortos.' : 'Valeria reparte las copias sin decir si son buenas o malas noticias. «Léanlo ustedes.»'} El ingeniero ya mandó un borrador para el mural: «SUNAFIL nos da la razón».</p><p><mark class="clave">Marca lo que ese aviso no puede decir</mark>.</p>`,
    type: 'flag', prompt: 'Marca las líneas que hay que cambiar.',
    doc: { t: 'Aviso para el mural', sub: 'Borrador de Gerencia · «SUNAFIL nos da la razón»' },
    lines: [
      { id: 'razon', t: '«SUNAFIL nos da la razón.»', bad: 'bp', why: 'Nos hizo pagar lo que debíamos. Decir que nos dio la razón es insultar a las 38 personas que cobraron tarde.' },
      { id: 'pago', t: 'Se acreditó el pago del sobretiempo de la campaña de caballa.' },
      { id: 'denuncia', t: 'Queda demostrado que la denuncia del sindicato era innecesaria.', bad: 'ley', why: 'Denunciar es un derecho. Desacreditar a quien lo usó puede leerse como represalia. Además, sin la denuncia quizá nadie habría mirado el reloj.' },
      { id: 'noche', t: 'Seguiremos controlando la jornada del turno noche, como se nos recomendó.' },
      { id: 'cerrado', t: 'Con esto, el tema de las horas queda cerrado para siempre.', bad: 'bp', why: 'Hay un seguimiento pendiente. Y «para siempre» es una promesa que nadie puede firmar.' },
      { id: 'gracias', t: 'Agradecemos a quienes declararon ante la inspectora.', duda: 'Está bien agradecer la colaboración. Cuida que nadie pueda saber quiénes fueron.' },
    ],
    res: ({ missLey }) => ({ flags: missLey ? [] : ['inspeccion_cerrada'], cartera: { inspeccion: 'Aviso corregido. Seguimiento pendiente' },
      out: missLey ? 'Valeria subraya lo de la denuncia. «Esta línea cuesta más que todo el sobretiempo junto.»' : 'El aviso queda en cuatro líneas. Sin triunfo. El doctor propone firmarlo «la empresa» y Valeria agrega: «…y pedimos disculpas por la demora en pagar». El doctor la mira. «¿Disculpas? ¿En el mural?» Lo piensa durante todo el almuerzo. Lo deja.',
      pro: { ok: 'Informaste un resultado sin convertirlo en trofeo.', risk: 'Una disculpa pública puede incomodar a Gerencia. Consigue su visto bueno antes de pegarla.', info: 'Agenda el control del turno noche hoy. En seis meses nadie se va a acordar solo.' },
      kusi: missLey ? ['pensando', 'Denunciar era su derecho.'] : ['celebra', '¡Una disculpa en el mural! Eso sí es nuevo.'] }),
    rules: [[BP, 'Cerrar una inspección es cumplir lo que queda pendiente, no ganar la discusión.']],
    mirada: { ve: 'Después de un susto, las empresas quieren un titular. Pero la gente del comedor vivió la historia: sabe quién no pagó y quién denunció. Un aviso que la contradice no convence a nadie y gasta la poca confianza que se había ganado. Cuatro líneas honestas rinden más.' },
  },
  {
    id: 'u5', t: '14:30', ch: 'correo', who: null, titulo: '¿Quién habla por Rosa?', banner: 'assets/foto2/callcenter.webp', lugar: 'Tu escritorio', show: ['calidad', 'etica', 'personas'],
    body: (n, F) => `<p>Son 202 personas que no están en ningún sindicato. Hasta el viernes, Lucho hablaba también por ellas. ${F.has('acta_firmada') || F.has('firma_postergada') ? 'El acuerdo de la semana pasada se negoció cuando él tenía la mayoría, y Valeria confirmó que se cumple tal como se firmó.' : 'La negociación quedó abierta, y eso lo complica más.'} Lo que viene después es otra cosa.</p><p><mark class="clave">Arma la respuesta para Rosa y para todos los que preguntan lo mismo</mark>. Ojo: el gerente quiere que diga que «sin sindicato se está mejor».</p>`,
    type: 'builder', prompt: 'Elige qué dirá el comunicado.', boton: 'Enviar a revisión',
    bloques: [
      { id: 'hoy', t: 'Qué pasa con lo ya acordado', n: 1, ops: [
        { id: 'h1', t: 'Lo que ya se firmó se cumple en los términos en que se firmó, punto por punto.', ok: true, por: 'Es lo que todos quieren saber primero.' },
        { id: 'h2', t: 'Lo acordado está en revisión por la nueva situación sindical.', ok: false, por: 'Alarma sin necesidad, y no es cierto.' }] },
      { id: 'viene', t: 'Qué cambia en adelante', n: 2, ops: [
        { id: 'v1', t: 'Hoy ningún sindicato reúne solo a la mayoría. Si no se ponen de acuerdo, cada uno negociará por sus afiliados.', ok: true, por: 'Es la regla, en dos frases.' },
        { id: 'v2', t: 'La empresa no puede extender por su cuenta un convenio a quienes no están comprendidos en él.', ok: true, por: 'Incomoda, y es mejor que lo sepan hoy.' },
        { id: 'v3', t: 'Los no afiliados recibirán lo mismo que los afiliados, sin excepción.', ok: false, por: 'No lo puedes prometer: depende de lo que se pacte.' }] },
      { id: 'dec', t: 'Sobre afiliarse', n: 1, ops: [
        { id: 'd1', t: 'Afiliarse, no afiliarse o dejar un sindicato es decisión de cada persona. Ningún jefe puede preguntarlo ni opinar.', ok: true, por: 'Informa el derecho, sin empujar hacia ningún lado.' },
        { id: 'd2', t: 'Recomendamos esperar antes de tomar una decisión sobre afiliarse.', ok: false, por: 'Parece prudente. Es la empresa pidiendo que no se afilien.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'riesgosa' ? -4 : 3 }, flags: [q === 'riesgosa' ? 'no_afiliados_usados' : 'no_afiliados_informados'], cartera: { noafil: q === 'riesgosa' ? 'Comunicado cuestionado' : 'Informados' },
        out: q === 'riesgosa' ? 'A las cinco, el comunicado está en los dos murales con la misma frase subrayada. Por primera vez en la semana, Lucho y Jhon están de acuerdo en algo: en contra tuya.' : 'Rosa responde: «Entendí todo, pero no me gustó». Es justo. Le hubieras querido dar una respuesta mejor. Le diste una cierta.',
        pro: { ok: 'Explicaste un derecho complicado en frases que se leen en la faja.', risk: 'Los dos sindicatos pueden ganar afiliados con esto. No es asunto tuyo, y el gerente te lo va a reclamar.', info: 'Revisa el alcance de cada cláusula con Valeria. El detalle del convenio manda.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'pensando', q === 'riesgosa' ? 'Los unió. Contra ti.' : '«Entendí, pero no me gustó.» Rosa es genial.'] }; },
    rules: [[LEY, 'Un sindicato sin mayoría representa a sus afiliados (TUO de la LRCT, art. 9). El empleador no puede extender el convenio de forma unilateral (Reglamento, art. 28, validado por la Corte Suprema en 2026).']],
    mirada: { ve: 'Las 202 personas que no gritan son casi la mitad de la planta, y nadie las había mencionado en tres semanas de negociación. En todo conflicto hay un grupo así. Se los reconoce porque preguntan «¿y yo?» cuando los demás ya están discutiendo. Búscalos pronto.', visual: { tipo: 'embudo', titulo: 'Quién está dónde', niveles: [['En el ámbito', 430], ['Con Lucho', 205], ['Sin sindicato', 202], ['Con Jhon', 23]] } },
  },
  {
    id: 'u6', t: '17:20', ch: 'llamada', who: 'lucho', titulo: 'Lucho pregunta de frente', banner: 'assets/foto/llamada.webp', show: ['etica', 'confianza'],
    body: (n, F) => `<p>Faltan cuarenta minutos para su asamblea. Se oyen sillas arrastrándose. «Una sola pregunta», dice Lucho. «<mark class="clave">¿El gerente le ofreció plata a Jhon?</mark>»</p><p>${F.has('oferta_tapada') ? 'Por la mañana prometiste callarte.' : 'La oferta ya fue retirada.'} Lo que sabes, lo sabes por Jhon y por el gerente. Y ayer entregaste una regla que dice que lo de un sindicato no se comparte con el otro.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no le vas a mentir ni a contar conversaciones de otros, que la empresa no tiene hoy ninguna oferta distinta para nadie y que mañana a primera hora el doctor se lo dirá por escrito a los dos.',
        res: { q: 'buena', fx: { etica: 4, confianza: 0, cumplimiento: 2 }, flags: [], cartera: { lucho: 'Sabe que hubo algo' },
          out: '«O sea que sí.» No contestas. «Gracias por no decirme que no», dice al final. Suena más triste que furioso. Después oyes, a lo lejos, el micrófono encendiéndose.',
          pro: { ok: 'Cuidaste la reserva sin mentir, y diste un hecho verificable.', risk: 'Tu silencio le confirmó lo que sospechaba. Era inevitable, y tendrá consecuencias esta noche.', info: 'Habla ahora con el doctor: lo que prometiste para mañana tiene que salir.' }, kusi: ['triste', '«Gracias por no decirme que no.»'] } },
      { id: 'b', label: 'Contarle todo: la cena, los S/ 700 y que Jhon dijo que no. Merece saberlo antes de su asamblea.',
        res: { q: 'riesgosa', fx: { etica: -2, confianza: -4, personas: -2 }, rel: { lucho: 1 }, flags: ['oferta_contada'], cartera: { lucho: 'Con todos los detalles, en asamblea' },
          out: 'En la asamblea, Lucho cuenta la cena y los S/ 700. Lo de que Jhon dijo que no se pierde en los gritos. A las ocho, alguien le escribe a la mamá de Jhon que su hijo se vendió.',
          pro: { ok: 'Fuiste transparente con alguien a quien respetas.', risk: 'Usaste una confidencia de Jhon y perdiste el control de la parte que lo defendía.' }, kusi: ['triste', 'A su mamá. Le escribieron a su mamá.'] } },
      { id: 'c', label: 'Decirle que no, que son rumores: la oferta ya se retiró y contarlo ahora solo va a incendiar la asamblea.',
        res: { q: 'riesgosa', fx: { etica: -6, confianza: -4 }, flags: ['oferta_tapada'], cartera: { lucho: 'Sabe que le mentiste' },
          out: 'Hay una pausa. «Tengo la foto en la mano, señorita», dice Lucho. «Quería saber si usted también.» Cuelga. Tres semanas de trabajo caben en esa pausa.',
          pro: { ok: 'Querías evitar un incendio.', risk: 'Él ya sabía la respuesta. La pregunta era sobre ti.' }, kusi: ['triste', 'Era una prueba. Y era sobre ti.'] } },
    ],
    rules: [[BP, 'Si no puedes contarlo, di que no puedes. Nunca digas que no existe.']],
    mirada: { ve: 'Esta vez no había una salida limpia. Callar del todo, mentir o contar: las tres costaban algo. Elegiste qué perder. Quien trabaja entre dos partes tiene una sola cosa propia, que los dos crean lo que dice. Todo lo demás se recupera.', visual: { tipo: 'balanza', a: { t: 'Lo que Lucho merece saber', items: ['Que no hay oferta vigente', 'Que se lo dirán por escrito'] }, b: { t: 'Lo que no te toca contar', items: ['Lo que Jhon te confió', 'Lo que aún no dice a los suyos'] } } },
  },
];

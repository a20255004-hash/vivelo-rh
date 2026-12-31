// Practicante de RR.HH. · Capítulo 14 · «Fue broma» · Semana 3, jueves.
// Kiara se desdice, Carla duda y Producción dice que sin Oswaldo no hay turno.
// Normas citadas:
// - D.S. 014-2019-MIMP (modificado por el D.S. 021-2021-MIMP), arts. 18 y 29: medidas en 3 días hábiles; la víctima solo cambia de lugar si ella lo pide;
//   traslado al Comité en 1 día hábil; aviso al MTPE en 6 días hábiles; informe del Comité en 15 días calendario; decisión en 10 días calendario.
//   La empresa puede iniciar el procedimiento de oficio.
// - Ley 27942. Ley 29733: reserva de la información.

export const CAP = {
  n: 14, titulo: '«Fue broma»', dia: 'Semana 3, jueves', foto: 'assets/foto/frente-a-frente.webp',
  lugar: 'Hilandería Andina · Oficina de RR.HH.',
  inicio: '08:40', fin: '19:30', cierreHora: '19:10',
  apertura: 'Son las nueve y Kiara llegó antes que tú. Viene a decir que lo de anoche fue un malentendido. Este capítulo continúa el caso de hostigamiento.', boton: 'Abrir la puerta',
  kusi: 'Dormí poquito. ¿Tú también?',
  lead: 'Escribiste lo que oíste y no lo que pensabas, sostuviste un procedimiento cuando casi todos preferían olvidarlo y elegiste cómo proteger a alguien que ya no quería protección.',
  fotoFin: 'assets/foto/mentora.webp',
  reflexion: '¿Por qué crees que Kiara dijo que fue broma?',
  siguiente: { n: 15, titulo: 'La columna F', dia: 'Semana 3, viernes' },
};

export const CARTERA = [
  { id: 'caso', p: 'Caso reservado 01', j: 'Carla · Comité', d: 0, e: 'Informado anoche' },
  { id: 'medidas', p: 'Medidas de protección', j: 'Carla · RR.HH.', d: 0, e: 'Plazo: 3 días hábiles' },
  { id: 'turno', p: 'Turno de noche', j: 'Don Teófilo · Producción', d: 0, e: 'Sin reemplazo para Oswaldo' },
  { id: 'grupo1', p: 'Ingreso del grupo 1', j: 'Carla · RR.HH.', d: 0, e: '20 personas, hoy' },
];

export const FUTURO = {
  escrito_limpio: ['Tu declaración dice lo que oíste, con sus palabras.', 'Al Comité le va a servir.'],
  escrito_opinado: ['Tu declaración mezcla hechos y opiniones.', 'La defensa de Oswaldo la va a usar.'],
  carla_sostiene: ['Carla inició el procedimiento hoy.', 'Le costó, y lo hizo.'],
  carla_posterga: ['El procedimiento se quiso dejar para el lunes.', 'Un día perdido, y el plazo no espera.'],
  kiara_respetada: ['Kiara sabe que le crees, incluso cuando se desdice.', 'Puede volver a hablar cuando quiera.'],
  kiara_presionada: ['Kiara sintió que la empujaban.', 'Hoy confía un poco menos.'],
  medidas_justas: ['Se movió a Oswaldo y no a Kiara.', 'Ella conserva su turno, su línea y su sueldo.'],
  medidas_flojas: ['Las medidas dejaron cabos sueltos.', 'La próxima coincidencia es cuestión de horas.'],
  rumor_frenado: ['No le confirmaste el rumor a Diego.', 'Se quedó con la duda, y así debía ser.'],
  rumor_diego: ['Le diste a Diego una pista de más.', 'Es discreto. Casi siempre.'],
};

export const CHATS = {
  carla: { n: 'Carla Zegarra', sub: 'Jefa de RR.HH.', who: 'carla' },
  diego: { n: 'Diego Paredes', sub: 'Practicante de Contabilidad', who: 'diego' },
  teofilo: { n: 'Don Teófilo', sub: 'Jefe de producción', who: 'teofilo' },
  justina: { n: 'Sra. Justina Mamani', sub: 'Supervisora de urdido', who: 'justina' },
  kiara: { n: 'Kiara Apaza', sub: 'Operaria · acabados', who: 'kiara' },
};

export const WSP = [
  { chat: 'carla', t: '08:45', de: 'Carla', txt: 'Sube directo a mi oficina. No pases por la ventanilla.' },
  { chat: 'teofilo', t: '10:50', de: 'Don Teófilo', txt: '¿Por qué RR.HH. me pide otro supervisor para HOY?' },
  { chat: 'justina', t: '12:35', de: 'Justina', txt: 'No dormí, hijita. Encontré el número de Nancy. ¿Hago mal si la llamo?', si: 'justina_sabia' },
  { chat: 'kiara', t: '16:20', de: 'Kiara', txt: 'señorita. el señor oswaldo ya no me escribe. gracias. pero yo no dije nada ok', si: 'kiara_respetada' },
];

export const CORREOS = [
  { t: '09:50', de: 'Clínica ocupacional', para: 'RR.HH.', asunto: 'Atención psicológica disponible', html: '<p>Confirmamos dos horarios para hoy, sin costo para la trabajadora y con reserva. No necesitamos que nos indiquen el motivo.</p>' },
  { t: '14:30', de: 'Oswaldo Portugal', para: 'Carla Zegarra', asunto: 'Mi versión', html: '<p>Señora Carla: me dicen que hay una queja. Llevo catorce años aquí y mi legajo está limpio. Le pido que se investigue rápido, porque tengo una hija de la edad de esa chica.</p><p>O. Portugal</p>' },
];

export const QUIZ = [
  { q: 'La trabajadora que relató un hostigamiento dice al día siguiente que «fue broma». ¿Se archiva el caso?', ops: ['Sí, porque ella retiró lo dicho', 'No: la empresa ya tomó conocimiento y puede continuar de oficio', 'Sí, si firma una carta', 'Solo si él también lo pide'], ok: 1, por: 'La empresa puede iniciar e impulsar el procedimiento de oficio. Es frecuente que alguien se retracte por miedo.' },
  { q: '¿Se puede cambiar de turno a la persona afectada como medida de protección?', ops: ['Sí, es lo primero que se hace', 'Solo si ella lo pide', 'Sí, si gana lo mismo', 'Nunca'], ok: 1, por: 'La rotación de la víctima procede solo a solicitud de ella. Lo primero es mover a la persona denunciada.' },
  { q: '¿Cuánto tiempo tiene el Comité para emitir su informe?', ops: ['3 días hábiles', '15 días calendario', '60 días', 'No hay plazo'], ok: 1, por: 'Quince días calendario desde que se recibe la queja o denuncia (D.S. 014-2019-MIMP, art. 29).' },
  { q: 'En tu declaración, ¿qué frase es útil para la investigación?', ops: ['«Se nota que él es así con todas»', '«Ella me dijo: “entró sin tocar”. Eran las 20:15»', '«Yo creo que ella dice la verdad»', '«Me dio muy mala espina»'], ok: 1, por: 'Qué oíste, de quién, dónde y a qué hora. Las conclusiones le tocan al Comité.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'n1', t: '08:55', ch: 'documento', who: null, titulo: 'Lo que oíste', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de Carla', show: ['calidad', 'etica', 'cumplimiento'],
    body: () => `<p>Carla cerró la persiana. Tiene los ojos hinchados y te sirve café sin preguntar.</p><p>«Escribe lo de anoche. Yo no te voy a ayudar, para no meterte palabras.» Llenas una hoja. Cuando la relees, notas que <mark class="clave">hay frases que son de Kiara y frases que son tuyas</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que debe salir de tu declaración.',
    doc: { t: 'Declaración · Reservado', sub: 'Escrita por ti, sin releer' },
    lines: [
      { id: 'hora', t: 'El miércoles, a las 20:15, en el vestuario de mujeres, Kiara Apaza me contó lo siguiente.' },
      { id: 'cita', t: 'Me dijo: «Entró sin tocar» y «él decide quién se queda».' },
      { id: 'opina', t: 'Se nota que Oswaldo es así con todas las nuevas.', bad: 'bp', why: 'Es una conclusión tuya. Si alguien más te lo contó, se escribe quién y cuándo.' },
      { id: 'mensajes', t: 'Me dijo que tiene mensajes en su celular. No los vi.' },
      { id: 'vida', t: 'Kiara es muy confiada y quizá no supo poner un límite.', bad: 'ley', why: 'Describe a la víctima para explicar lo que hizo otro. Eso la culpa y no tiene lugar en el procedimiento.' },
      { id: 'chapa', t: 'La chapa interior del vestuario no cierra. Está reportada desde agosto.' },
      { id: 'pidio', t: 'Me pidió que no lo contara. Le dije que debía informarlo.', duda: 'Se queda, dicho como ocurrió. Si le prometiste silencio, escríbelo también: tu declaración incluye tus errores.' },
      { id: 'sancion', t: 'Pido que lo despidan hoy.', bad: 'bp', why: 'Puedes desearlo. Pero decidir la sanción sin investigar le quita fuerza al caso.' },
    ],
    res: ({ missLey, hitsBp }) => { const mal = missLey || hitsBp < 1;
      return { out: mal ? 'Carla la lee y se queda quieta en una línea. «Esto lo va a leer el abogado de Oswaldo», dice. «Y esa frase se la estás regalando.»' : 'La hoja queda más corta y más dura. Sin adjetivos se entiende mejor lo que pasó. Carla firma como recibido: 9:06.',
        flags: [mal ? 'escrito_opinado' : 'escrito_limpio'], cartera: { caso: 'Declaración recibida, 9:06' },
        pro: { ok: 'Los hechos solos pesan más que los hechos con opinión.', risk: 'Una frase de más puede tumbar lo demás.', info: 'Escríbela el mismo día: la memoria acomoda las cosas para que tengan sentido.' }, kusi: mal ? ['pensando', '¿Eso lo dijo ella o lo piensas tú?'] : ['animo', 'Corta y clara.'] }; },
    rules: [[LEY, 'La información del caso es reservada y no se cuestiona la conducta de la víctima (Ley 27942 y su reglamento).'], [BP, 'Escribe quién lo dijo, qué dijo, dónde y a qué hora.']],
    mirada: { ve: 'Cuesta escribir así. Sientes que sin adjetivos no se nota tu indignación. Pero una declaración no es un desahogo: es algo que otras personas van a leer buscando huecos. La mejor manera de estar del lado de Kiara es que nadie pueda decir que exageraste.' },
  },
  {
    id: 'n2', t: '09:20', ch: 'presencial', who: 'kiara', titulo: '«Me confundí»', banner: 'assets/esc/dudas.webp', lugar: 'Sala de entrevistas', show: ['personas', 'etica'],
    body: (n, F) => `<p>Kiara no se quita la mochila. Habla mirando la mesa, como quien recita.</p><p>«Vine a decir que <mark class="clave">me confundí. Fue broma de él</mark>. Yo estaba cansada.» ${F.has('kiara_confrontada') ? '«Él me explicó anoche.»' : '«Mi mamá dice que no haga problemas.»'} Se jala la manga. «¿Puedo firmar algo y ya?»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que está bien si hoy no quiere hablar, que la empresa igual va a revisar lo que pasó, y contarle qué puede decidir ella y qué no.',
        res: { q: 'buena', fx: { personas: 5, etica: 3 }, rel: { kiara: 1 }, flags: ['kiara_respetada'], cartera: { caso: 'Sigue de oficio' },
          out: '«¿O sea que aunque yo diga que no?» «Aunque digas que no. Pero no tienes que verlo, ni repetirlo, ni firmar nada hoy.» Kiara se queda mirando la mesa. Se le cae una lágrima y la limpia con rabia. «Yo no dije nada», repite. Y luego: «¿Hoy él va a estar?».',
          pro: { ok: 'Le quitaste de encima el peso de decidir si existe el caso.', risk: 'Puede sentir que igual la arrastran. Díselo antes de que pase cada cosa.', info: 'Ofrécele la atención psicológica como una opción, no como condición.' }, kusi: ['animo', '«¿Hoy él va a estar?» Ahí estaba la respuesta.'] } },
      { id: 'b', label: 'Pedirle que diga la verdad: que piense en las que vienen después, porque solo ella puede frenarlo.',
        res: { q: 'riesgosa', fx: { personas: -5, etica: -2 }, rel: { kiara: -1 }, flags: ['kiara_presionada'], cartera: { caso: 'Kiara no quiere hablar' },
          out: '«¿Y a mí quién me cuida mientras tanto?» Se levanta. Tiene diecinueve años y acabas de ponerle encima a todas las mujeres de la planta.',
          pro: { ok: 'Quieres que esto no se repita.', risk: 'Frenarlo le toca a la empresa. No es una tarea para la víctima.' }, kusi: ['triste', 'Eso le tocaba a la empresa, no a ella.'] } },
      { id: 'c', label: 'Aceptar su retiro y hacerle firmar una constancia, para que la empresa quede cubierta.',
        res: { q: 'riesgosa', fx: { cumplimiento: -5, personas: -2 }, flags: ['kiara_presionada'], cartera: { caso: 'Con una constancia que no debió firmarse' },
          out: 'Firma sin leer. «¿Ya puedo irme?» Es la misma chica que no se quedaba callada. Guardas el papel y por un segundo te das cuenta de para quién sirve.',
          pro: { ok: 'Parece que respetas lo que pide.', risk: 'La empresa ya lo sabe y sigue obligada a actuar. El papel no la protege: prueba que lo supo y no hizo nada.' }, kusi: ['preocupado', 'Ese papel, ¿a quién cuida?'] } },
    ],
    rules: [[LEY, 'La empresa puede iniciar y continuar el procedimiento de oficio, aunque la persona afectada no quiera denunciar.'], [BP, 'Una retractación no es una prueba de que mintió.']],
    mirada: { ve: 'Anoche te contó. Hoy dice que fue broma. No significa que una de las dos veces mintió. Significa que durmió poco, que su mamá tiene miedo, que es su primer sueldo y que él decide turnos. La gente cambia de versión cuando cambia lo que puede perder. Trabajar con personas es sostener eso sin exigirles que sean coherentes.', visual: { tipo: 'balanza', a: { t: 'Lo que gana si habla', items: ['Que se detenga', 'Quizá, justicia'] }, b: { t: 'Lo que teme perder', items: ['Su primer trabajo', 'La tranquilidad de su mamá', 'Que le crean', 'Que no hablen de ella'] } } },
  },
  {
    id: 'n3', t: '10:10', ch: 'presencial', who: 'carla', titulo: 'Carla se sienta', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Oficina de Carla', show: ['etica', 'cumplimiento', 'confianza'],
    body: () => `<p>Esperabas que Carla supiera exactamente qué hacer. En cambio, se sienta.</p><p>«Oswaldo llevó a mi mamá al hospital en mayo. A las tres de la mañana. Ni preguntó.» Se mira las manos. «Ella dice que fue broma. Hoy entran veinte. <mark class="clave">¿Y si lo vemos el lunes, con calma?</mark>»</p><p>No te está dando una orden. Te está preguntando.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que las dos cosas pueden ser ciertas, lo de mayo y lo de anoche, y que quizá otra persona debería llevar el caso.',
        res: { q: 'buena', fx: { etica: 5, confianza: 2, cumplimiento: 3 }, rel: { carla: 0 }, flags: ['carla_sostiene'], cartera: { caso: 'En manos del Comité, sin Carla' },
          out: 'Carla se ríe sin ganas. «Me estás recusando, practicante.» Se queda callada un minuto entero. Después llama a la presidenta del Comité y le dice que ella no puede verlo, y por qué. Cuelga y se queda mirando el teléfono. «Voy a perder un amigo», dice. No lo dice como reproche.',
          pro: { ok: 'Le diste una salida digna: apartarse sin abandonar.', risk: 'Le dijiste a tu jefa algo que nadie más le iba a decir. Eso cambia una relación.', info: 'Que conste por escrito que se apartó y a qué hora.' }, kusi: ['pensando', 'Las dos cosas eran verdad. Qué difícil.'] } },
      { id: 'b', label: 'Recordarle que el plazo ya corre y que, si espera al lunes, la empresa puede ser sancionada.',
        res: { q: 'aceptable', fx: { cumplimiento: 4, confianza: -2 }, rel: { carla: -1 }, flags: ['carla_sostiene'], cartera: { caso: 'Trasladado al Comité' },
          out: '«Me sé el reglamento mejor que tú.» Pero lo traslada, hoy, a las 10:32. Sigue siendo ella quien lo lleva, y sigue debiéndole un favor a Oswaldo. De eso no hablaron.',
          pro: { ok: 'El caso avanza a tiempo.', risk: 'Lo que ella te confió no era una duda sobre plazos. Queda un conflicto sin nombrar.' }, kusi: ['pensando', 'Avanzó. ¿Y lo de mayo?'] } },
      { id: 'c', label: 'Apoyarla: hoy entra el grupo 1, Kiara ya se retractó y un fin de semana puede calmar las cosas.',
        res: { q: 'riesgosa', fx: { cumplimiento: -5, etica: -4, confianza: 1 }, rel: { carla: 1 }, flags: ['carla_posterga'], cartera: { caso: 'Se quiso dejar para el lunes' },
          out: 'Carla asiente, aliviada, y tú también. Dura hasta las 11:20, cuando la presidenta del Comité llama porque una operaria «vio algo anoche en la portería». El caso empieza igual. Solo que ahora empieza tarde y sin ustedes.',
          pro: { ok: 'Entiendes lo que está cargando.', risk: 'La lealtad entre ustedes la paga Kiara, que hoy entra a las dos.' }, kusi: ['triste', 'Nos convenía creer que podía esperar.'] } },
    ],
    rules: [[LEY, 'La queja se traslada al Comité en un día hábil y las medidas se dictan en tres (D.S. 014-2019-MIMP, art. 29).'], [BP, 'Quien tiene un vínculo cercano con una de las partes se aparta y lo dice.']],
    mirada: { ve: 'Hasta hoy, Carla era la que sabía. Verla dudar asusta y enseña más que verla acertar. Le debe algo real a un hombre que hizo algo grave. No tiene que decidir si es bueno o malo. Tiene que decidir si puede ser imparcial, y la respuesta honesta es no. Reconocerlo es lo más profesional que hará en toda la semana.' },
  },
  {
    id: 'n4', t: '11:30', ch: 'documento', who: null, titulo: 'Proteger sin castigar', banner: 'assets/esc/decide.webp', lugar: 'Oficina de RR.HH.', show: ['personas', 'cumplimiento', 'etica'],
    body: () => `<p>El Comité pide a RR.HH. una propuesta de medidas para hoy. El turno empieza a las dos.</p><p>En la mesa hay seis ideas. Alguna la escribió Producción. Otra la escribió alguien con mucho cariño y poca información. <mark class="clave">Elige las tres que la protegen a ella sin quitarle nada</mark>.</p>`,
    type: 'pick', n: 3, prompt: 'Elige tres medidas.', boton: 'Proponer estas tres', resumen: 'Propusiste',
    cols: ['Medida', 'Quién la sugiere'],
    rows: [
      { id: 'mover', cells: ['Pasar a Oswaldo a otra nave y otro horario mientras se investiga', 'Comité'] },
      { id: 'ellaDia', cells: ['Pasar a Kiara al turno de día desde hoy', 'Producción'] },
      { id: 'contacto', cells: ['Indicarle por escrito a Oswaldo que no le escriba ni la busque', 'Comité'] },
      { id: 'vacaciones', cells: ['Darle a Kiara una semana de descanso para que se tranquilice', 'Una compañera de RR.HH.'] },
      { id: 'apoyo', cells: ['Ofrecerle atención psicológica y una persona de contacto', 'Clínica ocupacional'] },
      { id: 'careo', cells: ['Sentarlos a los dos a conversar para aclarar el malentendido', 'Producción'] },
    ],
    score: { mover: 3, contacto: 3, apoyo: 3, ellaDia: -1, vacaciones: -2, careo: -5 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 4 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 5 : q === 'aceptable' ? 1 : -4, cumplimiento: q === 'buena' ? 4 : 0 }, flags: [q === 'buena' ? 'medidas_justas' : 'medidas_flojas'], cartera: { medidas: q === 'buena' ? 'Oswaldo cambia de nave hoy' : 'Con cabos sueltos' },
        out: q === 'buena' ? 'Oswaldo recibe la carta a las 12:50. La firma sin discutir y pregunta si puede despedirse de su línea. Le dicen que no. Kiara se entera por ti, antes que nadie, como le dijiste.' : p.includes('careo') ? 'La presidenta del Comité tacha una de tus tres: «A una persona que tiene miedo no se la sienta frente a quien se lo causa». Pierdes media hora buscando otra.' : 'Kiara pregunta: «¿Entonces yo hice algo malo? ¿Por qué me mueven a mí?». Hace unos días pidió volver al día. Hoy, impuesto, suena distinto.',
        pro: { ok: 'Mueve a quien tiene el poder, no a quien tiene el miedo.', risk: 'Una medida bien intencionada puede sentirse como castigo.', info: 'Si ella vuelve a pedir el turno de día, entonces sí: a su pedido y por escrito.' }, kusi: [q === 'buena' ? 'animo' : 'pensando', q === 'buena' ? 'Se mueve él.' : '¿Y por qué tiene que irse ella?'] }; },
    rules: [[LEY, 'La persona afectada solo cambia de lugar o de turno si ella lo solicita (D.S. 014-2019-MIMP, art. 18).'], [BP, 'Antes de decidir una medida, pregúntate a quién le cambia la vida.']],
    mirada: { ve: 'Casi todas las empresas mueven primero a la víctima. No por maldad: es más fácil reemplazar a una operaria nueva que a un supervisor. Pero el mensaje que oyen las demás es clarísimo: si hablas, la que se mueve eres tú.' },
  },
  {
    id: 'n5', t: '13:15', ch: 'presencial', who: 'teofilo', titulo: '«Usted no sabe lo que está rompiendo»', banner: 'assets/foto2/grito.webp', lugar: 'Línea de acabados', show: ['confianza', 'etica', 'personas'],
    body: (n, F) => `<p>Don Teófilo no grita. Es peor.</p><p>«Catorce años formé a ese hombre. Sin él no hay turno, y sin turno no hay pedido. Son sesenta sueldos, señorita.» ${F.has('teofilo_aliado') ? 'Es el mismo que hace diez días te aceptó la regla de turnos.' : 'Se quita el casco y lo deja sobre la mesa.'} «¿Qué hizo? <mark class="clave">Dígame qué hizo y yo mismo lo boto.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no puedes contarle el caso, que él tampoco debería preguntar, y ayudarlo a cubrir la noche: ¿quién más conoce esa línea?',
        res: { q: 'buena', fx: { etica: 4, confianza: 1, tiempo: -1 }, rel: { teofilo: 0 }, flags: ['teofilo_cubre'], cartera: { turno: 'Edith cubre, con Don Teófilo de apoyo' },
          out: 'Te mira largo. «La Coaquira», dice al fin. «Pero nunca ha mandado a nadie.» Se quedan media hora armando la noche. Él se va a quedar hasta las diez, con sesenta y un años. Antes de irse murmura: «Si es lo que creo… tengo hijas». No le contestas.',
          pro: { ok: 'Cuidaste la reserva y no lo dejaste solo con su problema.', risk: 'La producción de hoy va a bajar. Dilo tú antes de que lo diga el reporte.', info: 'Edith debe recibir la diferencia de sueldo mientras cubra. Anótalo hoy.' }, kusi: ['pensando', '«Tengo hijas.» Ya lo sabía, creo.'] } },
      { id: 'b', label: 'Contarle lo mínimo, sin el nombre de ella, para que entienda que es grave y te ayude.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: 1 }, rel: { teofilo: 1 }, flags: ['reserva_rota'], cartera: { turno: 'Don Teófilo pregunta en la línea' },
          out: '«Una de las nuevas de noche.» Eso fue todo lo que dijiste. Son seis. Don Teófilo recorre la línea con la mirada. A las tres, las seis saben que se habla de una de ellas.',
          pro: { ok: 'Buscabas un aliado.', risk: 'En un grupo de seis, «una de las nuevas» es casi un nombre.' }, kusi: ['preocupado', 'Eran solo seis…'] } },
      { id: 'c', label: 'Decirle que es confidencial y que hable con Gerencia.',
        res: { q: 'aceptable', fx: { etica: 2, confianza: -2 }, rel: { teofilo: -1 }, cartera: { turno: 'Sin supervisor confirmado' },
          out: '«Confidencial», repite. Se va. A las dos el turno arranca sin supervisor, y veintidós personas se miran entre ellas. A las tres aparece él mismo, con cara de no haber almorzado.',
          pro: { ok: 'No dijiste nada que no debías.', risk: 'La reserva protege el caso, pero el turno también es un problema real.' }, kusi: ['pensando', 'Bien callado. ¿Y quién cuida el turno?'] } },
    ],
    rules: [[LEY, 'El procedimiento es reservado. Solo lo conocen quienes intervienen en él.'], [BP, 'Se puede decir «no te lo puedo contar» y «te ayudo con lo tuyo» en la misma frase.']],
    mirada: { ve: '«Dígame qué hizo y yo mismo lo boto» suena a apoyo, pero pide que tú decidas la sentencia en un pasillo. Don Teófilo no es un villano: tiene un pedido, un cariño de catorce años y dos hijas, todo a la vez. La reserva protege a Kiara, y también a Oswaldo de una condena sin investigación.' },
  },
  {
    id: 'n6', t: '15:30', ch: 'documento', who: null, titulo: 'Un calendario que no espera', banner: 'assets/esc/reloj.webp', lugar: 'Oficina de RR.HH.', show: ['cumplimiento', 'calidad'],
    body: () => `<p>El Comité te pide armar el calendario del caso. Sin nombres: «Caso reservado 01».</p><p>El relato llegó ayer, miércoles. <mark class="clave">Cada paso tiene un plazo y ninguno depende de que sea cómodo</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena los pasos del que vence primero al que vence último.', boton: 'Entregar el calendario',
    items: [
      { id: 'uno', t: 'Ofrecer atención psicológica y pasar el caso al Comité', por: '1 día hábil.' },
      { id: 'tres', t: 'Dictar y cumplir las medidas de protección', por: '3 días hábiles.' },
      { id: 'seis', t: 'Comunicar el caso y las medidas al Ministerio de Trabajo', por: '6 días hábiles.' },
      { id: 'quince', t: 'Informe del Comité, después de escuchar a las dos partes', por: '15 días calendario desde la queja.' },
      { id: 'diez', t: 'Decisión de RR.HH., con el informe en la mano', por: '10 días calendario desde que recibe el informe.' },
    ],
    res: (b, t) => { const q = b === t ? 'buena' : b >= t - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3 }, flags: q === 'buena' ? ['calendario_caso'] : [], cartera: { caso: 'Calendario entregado' },
        out: q === 'buena' ? 'La presidenta del Comité lo pega dentro de su cuaderno, no en la pared. «Oswaldo tiene que recibir los cargos y poder responder», dice. «Si no, esto se cae.» Te sorprende. Luego entiendes que también lo dice por Kiara.' : 'La presidenta del Comité corrige dos fechas. «No es por burocracia», te dice. «Si se nos pasa una, pierde ella.»',
        pro: { ok: 'Los plazos obligan a la empresa a no cansarse.', risk: 'Un procedimiento mal llevado puede terminar protegiendo a quien hizo daño.', info: 'Que él pueda defenderse no es un favor: hace que la decisión resista.' }, kusi: ['animo', 'Paso a paso. Nadie se salta a nadie.'] }; },
    rules: [[LEY, '1 día hábil, 3 días hábiles, 6 días hábiles, 15 días calendario y 10 días calendario (D.S. 014-2019-MIMP, art. 29).']],
    mirada: { ve: 'En la primera semana ordenaste legajos y parecía un trabajo pequeño. Es la misma habilidad. Un calendario bien armado impide que un caso difícil se vuelva un caso olvidado.', visual: { tipo: 'linea', titulo: 'Caso reservado 01', hitos: [['Jueves', 'Atención y Comité'], ['Lunes', 'Vencen las medidas'], ['Jueves próximo', 'Aviso al Ministerio'], ['Día 15', 'Informe del Comité'], ['10 días después', 'Decisión']] } },
  },
  {
    id: 'n7', t: '18:15', ch: 'presencial', who: 'diego', titulo: '«Tú sabes algo»', banner: 'assets/esc/pendulo.webp', lugar: 'Paradero del Parque Industrial', show: ['etica', 'confianza'],
    body: (n, F) => `<p>Diego compró dos emolientes. Te da uno.</p><p>«Sacaron a Oswaldo de su línea. Dicen que robó lana. Dicen que se peleó con Don Teófilo. Dicen que fue por una chica.» Sopla su vaso. «Tú sabes algo. <mark class="clave">Tienes cara de saber algo</mark>.» ${F.has('diego_claro') ? 'Desde el lunes se dicen las cosas de frente.' : 'Desde el lunes hay algo raro entre ustedes.'}</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle que hay cosas que no puedes contar, ni a él, y pedirle que no repita lo de «por una chica».',
        res: { q: null, fx: { etica: 3 }, flags: ['rumor_frenado'], out: '«Ya.» Se queda pensando. «Entonces es verdad.» «No dije eso.» «Ya sé que no lo dijiste.» Toman el emoliente en silencio. Llegando a la avenida agrega: «Yo no lo repito. Pero ya lo están repitiendo».', kusi: ['pensando', 'Callar también se nota. Pero era lo correcto.'] } },
      { id: 'b', label: 'Decirle que lo de la lana es mentira, para que al menos no digan que robó.',
        res: { q: null, fx: { etica: -2, confianza: 1 }, flags: ['rumor_diego'], out: '«O sea que es lo otro.» No contestaste, y ya contestaste. Diego se pone serio: «¿Es la chica nueva, la que reclamó su pago?». El emoliente te sabe a nada.', kusi: ['preocupado', 'Descartaste una y señalaste la otra.'] } },
    ],
    mirada: { ve: 'Un rumor es una pregunta que nadie respondió. No puedes responderla, y desmentir solo una parte confirma el resto. La frase más útil es corta: «No puedo hablar de eso». Te va a costar algo de cercanía con gente que quieres. Es parte del oficio y casi nadie te lo cuenta en la universidad.' },
  },
];

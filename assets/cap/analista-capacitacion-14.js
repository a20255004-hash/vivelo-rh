// Analista de Capacitación y Desarrollo · Capítulo 14 · «Sandra no contesta» · Semana 3, jueves.
// Hilo: tu mejor facilitadora se quebró, y la agenda la armaste tú. Aparecen un proveedor que resulta útil y un convenio que quiere amarrarla.
// Normas y criterios citados:
// - Casación Laboral 11726-2020 Junín: el pacto de permanencia es excepcional; se justifica si la empresa paga una especialización o da licencia con goce. No se puede exigir la devolución de remuneraciones.
//   https://lpderecho.pe/criterios-judiciales-acuerdos-permanencia-laboral
// - Sobretiempo voluntario y pagado (D.S. 007-2002-TR) y descanso semanal (D. Leg. 713).

export const CAP = {
  n: 14, titulo: 'Sandra no contesta', dia: 'Semana 3, jueves', foto: 'assets/esc/reloj.webp',
  lugar: 'Agencia El Porvenir · Trujillo',
  inicio: '07:40', fin: '18:40', cierreHora: '18:20',
  apertura: 'Jueves, 7:52. Dieciocho asesores esperan a Sandra en El Porvenir. Ella nunca llega tarde. Su celular timbra y nadie contesta.', boton: 'Entrar a la sala',
  kusi: 'Timbra… y timbra. No me gusta.',
  lead: 'Sostuviste una sala sin tu mejor facilitadora, leíste la agenda que tú misma le armaste, la escuchaste sin apurarla, le diste una oportunidad a quien no esperabas y cambiaste un convenio que castigaba por un programa que cuida.',
  fotoFin: 'assets/foto/mentora.webp',
  reflexion: '¿A quién le pides siempre, porque siempre dice que sí? ¿Cuándo fue la última vez que le preguntaste si podía?',
  siguiente: { n: 15, titulo: 'Dos maneras de cobrar', dia: 'Semana 3, viernes' },
};

export const CARTERA = [
  { id: 'sandra', p: 'Sandra', j: 'Tú', d: 0, e: 'No contesta' },
  { id: 'porvenir', p: 'Taller en El Porvenir', j: 'Sandra', d: 0, e: '18 personas esperando' },
  { id: 'encuentro', p: 'Encuentro del viernes', j: 'Edelmira · Kevin · Wilder', d: 1, e: 'Sin facilitadora' },
  { id: 'convenio', p: 'Convenio de facilitadores', j: 'Gonzalo · Legal', d: 0, e: 'Llega hoy' },
  { id: 'puestos', p: 'Respuesta sobre los puestos', j: 'Elvira', d: 3, e: 'Sin respuesta' },
];

export const FUTURO = {
  sala_salvada: ['Sostuviste el taller sin Sandra, con honestidad y con Milagros.', 'Milagros quiere volver a hacerlo.'],
  sandra_cuidada: ['Fuiste a ver a Sandra y le quitaste peso de encima.', 'Volverá, con otras condiciones.'],
  sandra_presionada: ['Le pediste a Sandra un esfuerzo más.', 'Lo hizo. Y después renunció a facilitar.'],
  ronald_dentro: ['Ronald facilitará el viernes, sin costo y con tu diseño.', 'Es mejor en la sala que en sus diapositivas.'],
  ronald_fuera: ['Rechazaste la ayuda de Ronald.', 'El viernes facilitas tú, sola.'],
  convenio_frenado: ['Frenaste un convenio que castigaba a los facilitadores por irse.', 'Se reemplazó por un acuerdo voluntario.'],
  convenio_firmado: ['Los facilitadores firmaron que devolverán dinero si se van.', 'Don Aurelio se negó y ya no enseña.'],
  red_facilitadores: ['Armaste una red de facilitadores que no depende de una sola persona.', 'Empieza con seis.'],
};

export const CHATS = {
  grupo: { n: 'Desarrollo · Chimú', sub: 'Lorena y tú', c: '#2F6B3F' },
  lorena: { n: 'Lorena Villanueva', sub: 'Jefa de Desarrollo', who: 'lorena' },
  victor: { n: 'Víctor Alvarado', sub: 'Gerente regional', who: 'victor' },
  sandra: { n: 'Sandra Rojas', sub: 'Asesora de negocios', who: 'sandra' },
  milagros: { n: 'Milagros Chávez', sub: 'Asesora · El Porvenir', c: '#A0522D', who: 'milagros' },
  ronald: { n: 'Ronald Mejía', sub: 'Proveedor', who: 'ronald' },
  edelmira: { n: 'Edelmira Tafur', sub: 'Formadora · Cajamarca', c: '#7A5C1E', who: 'edelmira' },
};

export const WSP = [
  { chat: 'grupo', t: '07:45', de: 'Lorena', txt: '¿Sandra está contigo? Víctor me escribió que ayer no marcó ninguna visita. Lógico: ayer estaba en Cajamarca.' },
  { chat: 'victor', t: '09:40', de: 'Víctor', txt: 'La mora de Sandra subió. LA DE SANDRA. ¿Qué le hiciste a mi mejor asesora?' },
  { chat: 'ronald', t: '11:15', de: 'Ronald', txt: 'Me enteré de que están sin facilitadora para mañana. Yo voy. No te cobro. Y no llevo diapositivas, lo prometo 🙂' },
  { chat: 'edelmira', t: '13:00', de: 'Edelmira', txt: 'señorita dígale a la chica sandra que aquí le guardamos el sombrero que se olvidó y que duerma' },
  { chat: 'milagros', t: '17:45', de: 'Milagros', txt: '¿Sabe qué? Me gustó. Me temblaban las piernas y me gustó. ¿Puedo otra vez?', si: 'sala_salvada' },
];

export const CORREOS = [
  { t: '14:20', de: 'Gonzalo Pinillos · Legal', para: 'Lorena Villanueva; Analista de Capacitación', asunto: 'Convenio de facilitadores · para firma', html: '<p>Gerencia pidió «asegurar» a los facilitadores internos. Adjunto el modelo: quien enseñe se compromete a quedarse dos años. Si se va antes, devuelve S/ 8,000.</p><p>Yo solo lo redacté. Me gustaría saber qué piensan antes de que se firme mañana.</p><p>Gonzalo</p>' },
];

export const QUIZ = [
  { q: '¿Cuándo se justifica un pacto de permanencia, según la Corte Suprema?', ops: ['Siempre que la empresa quiera', 'Cuando la empresa paga una especialización o da licencia con goce para estudiar', 'Cuando alguien da un taller', 'Nunca'], ok: 1, por: 'Cas. Lab. 11726-2020 Junín: es una figura excepcional, ligada a una inversión real en esa persona.' },
  { q: 'Tu facilitadora dicta cinco sesiones en tres días y dice «yo puedo». ¿Qué haces?', ops: ['Creerle', 'Mirar su agenda, no solo su respuesta', 'Pedirle una más', 'Darle un diploma'], ok: 1, por: 'Quien siempre dice que sí es quien más necesita que otra persona cuente las horas.' },
  { q: 'Un viaje de trabajo en domingo, a pedido tuyo, ¿qué es?', ops: ['Un favor', 'Tiempo de trabajo que afecta su descanso semanal', 'Parte de su vocación', 'Turismo'], ok: 1, por: 'El descanso semanal se respeta o se compensa. No se resuelve con un «gracias».' },
  { q: 'Un proveedor al que rechazaste ofrece algo distinto y útil. ¿Cómo decides?', ops: ['Lo rechazas por coherencia', 'Aceptas todo lo que traiga', 'Lo evalúas por lo que ofrece ahora, con condiciones claras y por escrito', 'Le pides un descuento'], ok: 2, por: 'Rechazaste un programa que no servía, y no a una persona para siempre.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'd1', t: '07:52', ch: 'presencial', who: 'milagros', titulo: 'Dieciocho sillas', banner: 'assets/foto/capacitacion.webp', lugar: 'Agencia El Porvenir', show: ['personas', 'tiempo', 'calidad'],
    body: () => `<p>Dieciocho asesores, un papelógrafo en blanco y tu garganta seca. La sesión empieza en ocho minutos. Tú diseñaste el taller, pero nunca has cobrado una deuda en la calle.</p><p>Milagros está en la primera fila, con su cuaderno lleno. <mark class="clave">Todos miran la puerta</mark>.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Decirles que Sandra no ha llegado y no sabes por qué, y pedirle a Milagros que cuente cómo aprendió a pedir el cuaderno sin ofender. Tú llevas el tiempo y las preguntas.',
        res: { q: 'buena', fx: { calidad: 3, personas: 3, tiempo: -1 }, rel: { milagros: 1 }, flags: ['sala_salvada'], cartera: { porvenir: 'Dictado por Milagros' },
          out: 'Milagros se para con las rodillas temblando. Pierde el hilo dos veces. A la tercera deja el cuaderno y cuenta lo de la clienta que se le fue por pedirlo mal. Nadie mira el celular. No es Sandra. Es otra cosa, y funciona a su manera. Tú sigues marcando el número de Sandra por debajo de la mesa.',
          pro: { ok: 'Dijiste la verdad y usaste lo que había en la sala.', risk: 'La expusiste sin aviso. Salió bien. Pregúntale después si lo volvería a hacer.', info: 'Manda a alguien de confianza a la casa de Sandra ahora mismo, no a las diez.' }, kusi: ['preocupado', 'Milagros pudo. ¿Y Sandra?'] } },
      { id: 'b', label: 'Dictarlo tú, con las diapositivas de respaldo: conoces el contenido de memoria.',
        res: { q: 'aceptable', fx: { calidad: 0, tiempo: 1 }, flags: [], cartera: { porvenir: 'Dictado por ti' },
          out: 'A los veinte minutos, un asesor levanta la mano: «¿Usted ha cobrado alguna vez?». No. La sala se enfría con educación. Terminas a tiempo y sin preguntas.',
          pro: { ok: 'No dejaste a dieciocho personas esperando.', risk: 'Un taller de oficio lo sostiene quien tiene el oficio. Había una así en la primera fila.' }, kusi: ['pensando', '«¿Usted ha cobrado?» Auch.'] } },
      { id: 'c', label: 'Suspenderlo y salir a buscar a Sandra: su seguridad es lo primero.',
        res: { q: 'aceptable', fx: { personas: 2, tiempo: -3 }, flags: [], cartera: { porvenir: 'Suspendido' },
          out: 'Llegas a su casa a las 8:40. No abre nadie. La vecina dice que salió temprano, «caminando, con cara de no haber dormido». Pasas una hora dando vueltas. En El Porvenir, dieciocho personas volvieron a la calle.',
          pro: { ok: 'Pusiste a la persona antes que al taller.', risk: 'Podías hacer las dos cosas: Lorena vive a cuatro cuadras de Sandra. No la llamaste.' }, kusi: ['pensando', 'Corriste sola. Había quien ayudara.'] } },
    ],
    rules: [[BP, 'Si no sabes, dilo. Y busca en la sala a quien sí sabe.']],
    mirada: { ve: 'Dependías tanto de Sandra que su ausencia te dejó sin taller. El martes, Edelmira te dijo de su propio método: «eso no es una escuela, es una señora». Lo subrayaste en tu libreta. En Chimú estabas construyendo exactamente lo mismo.' },
  },
  {
    id: 'd2', t: '10:00', ch: 'documento', who: null, titulo: 'La agenda que armaste', banner: 'assets/esc/planilla.webp', lugar: 'Escritorio del asesor de vacaciones', show: ['etica', 'cumplimiento', 'personas'],
    body: () => `<p>A las 9:55 llega un mensaje de dos palabras: «Estoy viva». Nada más.</p><p>Mientras esperas, abres el calendario compartido. Cada bloque tiene el mismo creador: tú. <mark class="clave">Marca lo que debió frenarte</mark>. Esta vez no hay a quién corregir.</p>`,
    type: 'flag', prompt: 'Marca lo que no debiste aceptar.',
    doc: { t: 'Agenda de Sandra Rojas', sub: 'Últimos siete días · creada por Capacitación' },
    lines: [
      { id: 'vie', t: 'Viernes: llamada de balance contigo, 15 minutos.' },
      { id: 'dom', t: 'Domingo: «repasar los casos» para Cajamarca. Tres horas, en su casa.', bad: 'ley', why: 'Es trabajo en su día de descanso. No se pagó, no se compensó y ni siquiera quedó registrado.' },
      { id: 'mar', t: 'Martes: taller en El Porvenir a las 8, taller en Chepén a las 3 y bus nocturno a Cajamarca.', bad: 'ley', why: 'Dos talleres y seis horas de viaje de noche. La jornada no terminó en ningún momento.' },
      { id: 'mie', t: 'Miércoles: dos sesiones en Cajamarca y bus de regreso a las 9 p. m.', bad: 'bp', why: 'Segunda noche en un bus. Te avisó por WhatsApp y le mandaste un sticker.' },
      { id: 'meta', t: 'Meta de colocación de la semana: sin cambios.', bad: 'bp', why: 'Pactaste con Víctor que los créditos acompañados contaban. Los viajes no estaban en ese trato, y no lo revisaste.' },
      { id: 'almu', t: 'Almuerzo del lunes con el equipo.' },
      { id: 'dijo', t: 'Nota al margen: «Sandra dice que sí puede».', duda: 'Es cierto que lo dijo. ¿Qué otra respuesta le dejaste espacio para dar?' },
    ],
    res: ({ missLey }) => ({ out: missLey ? 'Cierras el calendario. Lorena lo abre desde su lado y te escribe: «¿Y el domingo?». El domingo.' : 'Sumas: treinta y un horas de talleres y viajes, encima de su trabajo. En dos semanas peleaste para que nadie estudiara de noche, y a ella la mandaste a dormir en un bus dos veces seguidas. Lorena no te regaña. Dice: «Yo también vi esa agenda. Y no dije nada».',
      cartera: { sandra: 'Viva. 31 horas extra en una semana' }, pro: { ok: 'Miraste tu parte con el mismo lápiz rojo que usas con los demás.', risk: 'No conviertas la culpa en discurso. A Sandra le sirve que cambie la agenda.', info: 'Lo del domingo y los viajes se registra y se compensa. Habla hoy con Planillas.' },
      kusi: ['triste', 'Un sticker. Le mandamos un sticker.'] }),
    rules: [[LEY, 'El sobretiempo es voluntario, se registra y se paga (D.S. 007-2002-TR). El descanso semanal se respeta o se compensa (D. Leg. 713).'], [BP, 'Quien arma la agenda cuenta las horas. No se le pregunta solo a la persona.']],
    mirada: { ve: 'Le frenaste a Víctor el curso nocturno y le corregiste a Elvira la inducción de 7 a 10. Contigo misma no aplicaste la regla, porque lo tuyo era «por una buena causa». Es el punto ciego más común en Recursos Humanos: vemos el abuso cuando lo pide la meta, y no cuando lo pide nuestro proyecto.', visual: { tipo: 'cambio', titulo: 'La misma regla', pares: [['Víctor pide un curso de noche', '«No, es fuera de la jornada»'], ['Elvira pide 12 horas virtuales', '«No, es fuera de la jornada»'], ['Tú pides dos buses nocturnos', '«Gracias, eres una crack»']] } },
  },
  {
    id: 'd3', t: '12:10', ch: 'presencial', who: 'sandra', titulo: 'El mercado, sin moto', banner: 'assets/foto/cafe.webp', lugar: 'Puesto de jugos, La Hermelinda', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Sandra está sentada en un puesto de jugos con un surtido sin tocar. Vino caminando. «Me subí a la moto y me quedé mirando la llave», dice. «No sabía para dónde iba. Me asusté.»</p><p>«La señora del mercado, la del hijo enfermo, me esperó el martes. Yo estaba en Chepén, <mark class="clave">enseñando cómo se la trata a ella</mark>.» Tienes tiempo. Dos preguntas, sin apuro.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'necesitas', label: '¿Qué necesitas hoy?', info: '«Dormir. Y que nadie me diga que soy importante.» Le da una vuelta al sorbete. «Me lo dicen, y después me piden algo.»' },
      { id: 'no', label: '¿Cuándo quisiste decirme que no?', info: 'Lo piensa. «El domingo. Estaba en el cumpleaños de mi sobrina, con el laptop en las piernas.» Pausa. «Pero hace un mes nadie en la sede sabía mi nombre. ¿Cómo te iba a decir que no?»' },
      { id: 'gusta', label: '¿Todavía te gusta enseñar?', info: '«Me encanta.» Se le quiebra la voz. «Por eso me da cólera. Era lo mío, y en tres semanas ya no lo quiero ni ver.»' },
      { id: 'manana', label: '¿Crees que podrías venir mañana al encuentro?', info: 'Te mira. Tarda. «Claro», dice. Y ves cómo se pone derecha, como quien se carga una mochila.' },
    ],
    res: picks => { const mal = picks.includes('manana'); return { q: mal ? 'riesgosa' : 'buena', fx: { personas: mal ? -5 : 5, confianza: mal ? -3 : 3 }, rel: { sandra: mal ? -1 : 1 }, flags: [mal ? 'sandra_presionada' : 'sandra_cuidada'], cartera: { sandra: mal ? 'Irá mañana, aunque no puede' : 'Descansa hasta el martes', encuentro: mal ? 'Sandra dijo que sí' : 'Sin facilitadora' },
      out: mal ? 'Dijo que sí. Lo sabías antes de preguntar. La señora de los jugos, que lo oyó todo, te cobra sin mirarte.' : 'No le explicas lo mucho que vale. Le dices que descanse hasta el martes, que hablaste con Víctor sobre su meta y que lo de mañana lo resuelves tú. Sandra llora un poco, enojada. «¿Y si sale mal?» Entonces saldrá mal. Se toma medio jugo.',
      pro: { ok: 'Escuchar sin pedir nada, por una vez.', risk: 'El descanso no arregla la causa. Si el martes vuelve a la misma agenda, no sirvió.', info: 'Pregúntale si quiere hablar con alguien: la fatiga así también es un tema de salud. Y que no maneje hoy.' }, kusi: ['triste', mal ? 'Se puso la mochila otra vez.' : 'Se tomó medio jugo. Es algo.'] }; },
    rules: [[BP, 'A quien está agotado no se le pregunta si puede. Se le quita peso.']],
    mirada: { ve: 'Sandra enseña paciencia y no se tiene ninguna. Sabe leer cuándo un cliente está al límite y no vio el suyo. Y tú le diste lo que más quería, que supieran su nombre, y lo volviste una deuda. El reconocimiento sin límites también explota. Solo que da las gracias.' },
  },
  {
    id: 'd4', t: '13:30', ch: 'llamada', who: 'ronald', titulo: 'Ronald, sin diapositivas', banner: 'assets/foto/llamada.webp', show: ['calidad', 'etica', 'confianza'],
    body: (n, F) => `<p>${F.has('regalo_aceptado') ? 'Todavía tienes su cupo gratis en un cajón. Te incomoda oír su voz.' : 'No esperabas necesitarlo.'} «Antes de vender cursos fui profesor de teatro en un colegio de Huamachuco», dice Ronald. «Hice ese programa caro porque es lo que las empresas compran. Lo que me gusta es la sala.»</p><p>«Mañana tienes a dos grupos que se miran feo. Eso sí sé manejarlo. <mark class="clave">Déjame ir. Gratis.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Aceptar con condiciones por escrito: usa tu diseño, no vende nada, firma confidencialidad, y que venga gratis no le da ventaja en ninguna compra. Y pagarle el pasaje.',
        res: { q: 'buena', fx: { calidad: 3, etica: 4 }, rel: { ronald: 1 }, flags: ['ronald_dentro'], cartera: { encuentro: 'Facilita Ronald, con tu diseño' },
          out: 'Ronald firma sin leer. Le pides que lea. Se ríe y lee. «¿Ni una tarjetita?» Ni una. En dos horas te devuelve tu diseño con una pregunta al margen: «¿Y si el que cobra mal soy yo?». Es la mejor idea del día.',
          pro: { ok: 'Lo juzgaste por lo que ofrece hoy y cuidaste el conflicto de interés.', risk: 'Alguien dirá que entró por la ventana. Por eso va por escrito y con copia a Lorena.', info: '«Gratis» también compromete. Déjalo aclarado antes.' }, kusi: ['curioso', '¡Teatro en Huamachuco! Eso no estaba en su web.'] } },
      { id: 'b', label: 'Agradecerle y decir que no: lo rechazaste con argumentos y sería incoherente traerlo ahora.',
        res: { q: 'aceptable', fx: { etica: 2, calidad: -2 }, flags: ['ronald_fuera'], cartera: { encuentro: 'Facilitas tú' },
          out: '«Te entiendo, te entiendo», dice, y esta vez suena decepcionado de verdad. Mañana facilitas tú, con dos horas de sueño y dos grupos que no se saludan.',
          pro: { ok: 'Cuidaste la imparcialidad.', risk: 'Confundiste el programa que rechazaste con la persona. No eran lo mismo.' }, kusi: ['pensando', 'Rechazaste un curso. ¿También a él?'] } },
      { id: 'c', label: 'Aceptar de palabra y agradecérselo: no hay tiempo para papeles.',
        res: { q: 'riesgosa', fx: { etica: -3, calidad: 2 }, flags: ['ronald_dentro'], cartera: { encuentro: 'Facilita Ronald' },
          out: 'Llega a la reunión de preparación con dos banderines enrollados de Capacita Pro. «Es solo para la foto», dice. Le pides que los guarde. Los deja en el pasillo, desenrollados.',
          pro: { ok: 'Resolviste la urgencia.', risk: 'Lo que no se aclara antes se negocia en el pasillo, con un banderín al lado.' }, kusi: ['preocupado', 'Los banderines…'] } },
    ],
    rules: [[BP, 'La ayuda gratuita de un proveedor se acepta por escrito, sin ventajas y con copia a tu jefa.']],
    mirada: { ve: 'Ronald vende humo y es un gran facilitador. Las dos cosas son ciertas, y ninguna borra la otra. Hace tres semanas le pusiste una etiqueta útil: «propuesta que no resuelve». El riesgo de las etiquetas es que se pegan a la persona, y después no la dejas mostrar otra cosa.', visual: { tipo: 'balanza', a: { t: 'Lo que rechazaste', items: ['S/ 43,200', 'Para gerentes', 'Sin indicadores'] }, b: { t: 'Lo que ofrece hoy', items: ['Una sala difícil', 'Tu diseño', 'Oficio de teatro'] } } },
  },
  {
    id: 'd5', t: '14:50', ch: 'presencial', who: 'gonzalo', titulo: 'Amarrar a los buenos', banner: 'assets/foto/supervisa.webp', lugar: 'Oficina de Legal', show: ['cumplimiento', 'etica', 'personas'],
    body: () => `<p>Gonzalo tiene el convenio impreso y el termo vacío. «Elvira teme que la competencia se los lleve. Quiere que firmen mañana: dos años, o devuelven S/ 8,000.»</p><p>Baja la voz. «La formación de facilitadores costó S/ 3,000. <b>En total.</b> ¿De dónde salen ocho mil por persona?» <mark class="clave">Espera que lo digas tú</mark>.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Proponer que no se firme: no hubo una especialización que lo justifique y el monto no tiene relación con el gasto. Ofrecer a cambio un acuerdo voluntario, con horas, reemplazo y un pago por sesión.',
        res: { q: 'buena', fx: { cumplimiento: 5, etica: 3, personas: 3 }, flags: ['convenio_frenado'], cartera: { convenio: 'Reemplazado por un acuerdo voluntario' },
          out: 'Gonzalo saca otra hoja de su cajón. Ya la tenía escrita. «Necesitaba que alguien de tu área lo pidiera», confiesa. Le agregas una línea: «Puede dejar de facilitar cuando quiera». Elvira la recibe a las cuatro y contesta: «¿Y si se van?». Esa pregunta se queda abierta.',
          pro: { ok: 'Cambiaste un candado por razones para quedarse.', risk: 'Elvira tiene un miedo real: algunos se irán. Un buen trato reduce eso, no lo elimina.', info: 'Si algún día la empresa paga una maestría, un pacto proporcional sí puede tener sentido.' }, kusi: ['celebra', '¡Ya la tenía escrita! Ay, Gonzalo.'] } },
      { id: 'b', label: 'Bajar el monto a S/ 500 y el plazo a seis meses: así protege a la empresa y es razonable.',
        res: { q: 'aceptable', fx: { cumplimiento: 0, etica: -1, personas: -2 }, flags: ['convenio_firmado'], cartera: { convenio: 'Versión suave, para firma' },
          out: 'Suena mejor. Don Aurelio lo lee con el papel lejos de la cara. «O sea que por enseñar, debo», dice. Lo devuelve sin firmar. Tiene once años en Chimú y nunca pensó en irse hasta hoy.',
          pro: { ok: 'Buscaste proporción.', risk: 'El problema no era el monto. No recibieron una especialización: están dando una.' }, kusi: ['pensando', '«Por enseñar, debo.» Vaya frase.'] } },
      { id: 'c', label: 'Aceptarlo: si están comprometidos, no les costará firmar, y así no pierdes otra vez a tu gente.',
        res: { q: 'riesgosa', fx: { cumplimiento: -4, etica: -4, personas: -4 }, flags: ['convenio_firmado'], cartera: { convenio: 'A la firma mañana' },
          out: 'Gonzalo guarda la hoja sin decir nada. En la tarde, el convenio llega al celular de Sandra. Hoy. A ella. Lee «S/ 8,000» sentada en el borde de su cama.',
          pro: { ok: 'Tenías miedo de quedarte sin equipo.', risk: 'Una firma no retiene a nadie. Solo asegura que quien se quede lo haga con miedo.' }, kusi: ['triste', 'Le llegó a Sandra. Justo hoy.'] } },
    ],
    rules: [[LEY, 'El pacto de permanencia es excepcional: se justifica cuando la empresa paga una especialización o da licencia con goce. No puede obligar a devolver sueldos (Cas. Lab. 11726-2020 Junín).'], [BP, 'La gente se queda por el trato, no por la multa.']],
    mirada: { ve: 'Gonzalo no quería ese convenio, lo redactó igual y esperó a que otra persona lo objetara. No es cobardía pura: en muchas empresas, Legal puede advertir y no decidir. Aprende a reconocer esa mirada de «dilo tú». Quien la tiene suele guardar la solución en un cajón.' },
  },
  {
    id: 'd6', t: '16:00', ch: 'documento', who: null, titulo: 'Que no sea una señora', banner: 'assets/foto/plano-equipo.webp', lugar: 'Sala pequeña, la del aire que gotea', show: ['calidad', 'personas', 'cumplimiento'],
    body: () => `<p>Lorena se quita los zapatos y se sienta en el piso con una cartulina. «Edelmira se queda sola, Sandra se quiebra. Mismo problema», dice.</p><p><mark class="clave">Arma una red de facilitadores</mark> que siga en pie aunque falte cualquiera. También tú.</p>`,
    type: 'builder', prompt: 'Diseña el programa.', boton: 'Presentárselo a Víctor',
    bloques: [
      { id: 'quien', t: 'Quiénes', n: 2, ops: [
        { id: 'q1', t: 'Seis personas al menos, de Chimú y de Cumbe, que se ofrecen y pueden dejarlo.', ok: true, por: 'Voluntario de verdad: con puerta de salida.' },
        { id: 'q2', t: 'Siempre dos por sesión: una con experiencia y otra aprendiendo.', ok: true, por: 'Es el método de Edelmira aplicado a quienes enseñan. Y nadie se queda sin reemplazo.' },
        { id: 'q3', t: 'Sandra, y los demás cuando ella no pueda.', ok: false, por: 'Eso es lo que tienes hoy.' }] },
      { id: 'limite', t: 'Límites', n: 2, ops: [
        { id: 'l1', t: 'Máximo dos sesiones por semana y ningún viaje nocturno.', ok: true, por: 'El límite lo pone el programa, y no quien no sabe decir que no.' },
        { id: 'l2', t: 'La meta se ajusta por escrito antes de cada sesión, y se paga o compensa cada hora.', ok: true, por: 'Con Víctor de testigo.' },
        { id: 'l3', t: 'Cada quien decide cuánto puede dar.', ok: false, por: 'Sandra decidió. Y ya viste.' }] },
      { id: 'cuida', t: 'Seguimiento', n: 1, ops: [
        { id: 'c1', t: 'Una conversación mensual que no sea para pedir nada.', ok: true, por: '«Me dicen que soy importante, y después me piden algo.»' },
        { id: 'c2', t: 'Un reconocimiento público al facilitador del mes.', ok: false, por: 'Bonito. Y es otra razón para no poder decir que no.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -2, personas: q === 'riesgosa' ? -2 : 3 }, flags: q === 'riesgosa' ? [] : ['red_facilitadores'], cartera: { sandra: 'Programa con límites', encuentro: 'Mañana, 9:00' },
        out: q === 'riesgosa' ? 'Lorena mira la cartulina. «Aquí el lunes Sandra vuelve a decir que sí», dice. Le da la vuelta y empiezan otra vez.' : 'Víctor lo lee de pie. Cuenta con los dedos. «Me cuesta cuarenta visitas al mes.» Sí. «Y la mora de Sandra subió por no hacerlas.» Firma. No sonríe. «Que duerma», dice. Es lo más tierno que le has oído.',
        pro: { ok: 'Pusiste los límites en el sistema y no en la fuerza de voluntad.', risk: 'Es más lento. Las cinco agencias de enero quizá sean tres.', info: 'Revisa el calendario que le prometiste a Víctor. Mejor corregirlo hoy que incumplirlo en enero.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? 'Sandra volvería a decir que sí.' : '«Que duerma.» ¡Víctor!'] }; },
    rules: [[BP, 'Un programa sano sobrevive a la ausencia de cualquiera, incluida quien lo creó.']],
    mirada: { ve: 'Un equipo frágil suele verse como un equipo comprometido: siempre hay alguien que resuelve. Hasta el día en que no contesta. Si quieres saber qué tan sólido es tu programa, no preguntes quién es el mejor. Pregunta qué pasa el jueves si esa persona no viene.', visual: { tipo: 'flujo', pasos: ['Se ofrece', 'Mira a otro enseñar', 'Enseña en pareja', 'Descansa', 'Decide si sigue'] } },
  },
  {
    id: 'd7', t: '17:50', ch: 'whatsapp', who: null, titulo: 'Un mensaje que no pide nada', banner: 'assets/esc/camino.webp', show: ['personas', 'confianza'],
    body: () => `<p>Quieres escribirle a Sandra. Ya borraste tres versiones. En una le explicabas el programa nuevo. En otra le pedías perdón durante once líneas.</p><p><mark class="clave">Que lo pueda leer y dejar el celular boca abajo</mark>.</p>`,
    type: 'compose', enviaA: 'sandra', para: 'Para: Sandra Rojas', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'tuya', t: 'Lo tuyo', ops: [
        { id: 't1', t: 'Sandra, esa agenda la armé yo y no conté las horas. Fue mi responsabilidad.', ok: true, por: 'Una línea, sin adornos.' },
        { id: 't2', t: 'Sandra, me siento terrible, no he podido dormir pensando en esto.', ok: false, por: 'Ahora tendría que consolarte ella.' }] },
      { id: 'hecho', t: 'Lo que ya está hecho', ops: [
        { id: 'h1', t: 'Víctor ajustó tu meta. El domingo y los viajes se registran y se compensan. Mañana está cubierto.', ok: true, por: 'Tres cosas resueltas. Nada por preguntar.' },
        { id: 'h2', t: 'Ya tengo un montón de ideas para el nuevo programa. ¡Te va a encantar!', ok: false, por: 'Hoy no quiere ni verlo. Te lo dijo.' }] },
      { id: 'cierre', t: 'El cierre', ops: [
        { id: 'c1', t: 'No me contestes. Hablamos el martes, o cuando quieras.', ok: true, por: 'La libera incluso de responderte.' },
        { id: 'c2', t: 'Avísame cómo sigues, por favor, para quedarme tranquila.', ok: false, por: 'Le pides algo. Y es para ti.' }] },
    ],
    res: sel => { const b = ['t1', 'h1', 'c1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 5 : q === 'aceptable' ? 1 : -3, confianza: q === 'buena' ? 2 : 0 }, cartera: { sandra: 'Descansando' },
        out: q === 'buena' ? 'Dos rayitas azules. No contesta. Te quedas mirando la pantalla un rato y entiendes que eso era lo que le pediste. Es la primera vez en tres semanas que Sandra no te dice que sí.' : 'Sandra contesta a los dos minutos: «Tranquila, no pasa nada 😊». Sí pasa. Y volvió a cuidarte a ti.',
        pro: { ok: 'Un perdón que no pide nada a cambio.', risk: 'Puede que no quiera volver a facilitar. Tendrás que respetarlo.', info: 'Pon en tu calendario revisar su agenda cada semana. A ella no se lo pidas.' }, kusi: [q === 'buena' ? 'animo' : 'triste', q === 'buena' ? 'No contestó. Bien.' : 'Te consoló ella. Otra vez.'] }; },
    rules: [[BP, 'Una disculpa buena es corta, dice qué cambió y no exige respuesta.']],
    mirada: { ve: 'Pedir perdón largo suele aliviar más a quien lo pide. Hoy aprendiste algo que no está en ningún manual de capacitación: desarrollar a una persona incluye protegerla de tu entusiasmo por desarrollarla.' },
  },
];

// Analista de Relaciones Laborales · Capítulo 14 · «Veinticuatro horas» · Semana 3, jueves.
// Hilo: Lucho anuncia un paro para mañana, sin los requisitos de una huelga. Hay 38 toneladas de caballa en cámara y una caldera que no se apaga sola.
// Normas citadas:
// - TUO de la LRCT (D.S. 010-2003-TR), arts. 72, 73 (requisitos; comunicar con 5 días útiles de antelación, o 10 en servicios públicos esenciales), 78 y 82 (personal indispensable).
//   https://mentecorporativa.com/legislacion/tuo-ley-relaciones-colectivas-ds-010-2003-tr/articulo-73
// - Reglamento (D.S. 011-92-TR), art. 70, texto del D.S. 014-2022-TR: no se puede usar personal de reemplazo, directa ni indirectamente, durante la huelga.
//   https://lpderecho.pe/reglamento-ley-relaciones-colectivas-trabajo-decreto-supremo-011-92-tr-actualizado

export const CAP = {
  n: 14, titulo: 'Veinticuatro horas', dia: 'Semana 3, jueves', foto: 'assets/foto2/pasillo.webp',
  lugar: 'Conservas del Pacífico · Chimbote',
  inicio: '06:30', fin: '22:30', cierreHora: '22:10',
  apertura: 'Jueves, seis y media. Hay un papel en la puerta 1: «Mañana, viernes, paro de 24 horas». Lo firma Lucho. Lo escribió a mano, y la letra se le fue haciendo más grande hacia el final.', boton: 'Arrancar el día, no el papel',
  kusi: 'La letra crece. Como cuando uno grita.',
  lead: 'Leíste un anuncio de paro sin burlarte de sus errores, cuidaste una caldera y 38 toneladas de pescado, frenaste un bus de reemplazos y te quedaste hasta tarde para oír lo que nadie decía en voz alta.',
  fotoFin: 'assets/esc/reloj.webp',
  reflexion: '¿Qué hay detrás de la última vez que alguien te levantó la voz? ¿Lo averiguaste?',
  siguiente: { n: 15, titulo: 'Doscientos veintiocho', dia: 'Semana 3, viernes' },
};

export const CARTERA = [
  { id: 'paro', p: 'Paro de 24 horas', j: 'Lucho', d: 1, e: 'Anunciado para mañana, 6:00' },
  { id: 'caballa', p: '38 toneladas en cámara', j: 'Gladys', d: 1, e: 'Aguanta hasta el sábado' },
  { id: 'caldera', p: 'Caldera y cámaras de frío', j: 'Mantenimiento · Jhon', d: 1, e: 'Necesitan gente' },
  { id: 'reemplazos', p: 'Personal de Nor Pacífico', j: 'Gerencia', d: 0, e: 'Un bus, pedido anoche' },
  { id: 'contratos', p: 'Contratos de temporada', j: 'Arturo', d: 1, e: 'Vencen mañana' },
];

export const FUTURO = {
  paro_respetado: ['Respondiste al anuncio del paro con hechos y sin amenazas.', 'Nadie puede decir que la empresa encendió la mecha.'],
  paro_amenaza: ['El comunicado de la empresa amenazó con despidos.', 'En la madrugada se sumaron cuarenta personas más.'],
  reemplazos_frenados: ['Frenaste el bus con personal de reemplazo.', 'El gerente pagó la cancelación de su bolsillo.'],
  reemplazos_traidos: ['Llegó un bus de reemplazos a la planta.', 'Yenny venía adentro.'],
  seguridad_pactada: ['Los dos sindicatos acordaron quién cuida la caldera y el frío.', 'Es lo primero que firman juntos.'],
  teodora_secreto: ['Doña Teodora te contó por qué ayudó a los jóvenes a irse.', 'Lucho todavía no lo sabe.'],
  lucho_miedo: ['Lucho admitió que convocó el paro para no quedarse solo.', 'Aceptó volver a hablar mañana temprano.'],
};

export const CHATS = {
  grupo: { n: 'Relaciones Laborales', sub: 'Arturo, Valeria y tú', c: '#0F2A3D' },
  arturo: { n: 'Dr. Arturo Benavides', sub: 'Jefe de Relaciones Laborales', who: 'arturo' },
  lucho: { n: 'Lucho Paredes', sub: 'Secretario general del sindicato', who: 'lucho' },
  jhon: { n: 'Jhon Rivas', sub: 'Sindicato de Trabajadores Jóvenes', c: '#2B6CB0', who: 'jhon' },
  gladys: { n: 'Gladys Ruiz', sub: 'Jefa de planta', who: 'gladys' },
  yenny: { n: 'Yenny Ríos', sub: 'Operaria · personal de la contratista', c: '#B0563A', who: 'yenny' },
  marcos: { n: 'Marcos Huamán', sub: 'Línea 2', c: '#5B4636', who: 'marcos' },
  patricia: { n: 'Patricia Salcedo', sub: 'Jefa de Finanzas', c: '#6B4C8A', who: 'patricia' },
};

export const WSP = [
  { chat: 'gladys', t: '06:35', de: 'Gladys', txt: 'Tengo 38 toneladas de caballa en la cámara. Si mañana no se procesan, el sábado son abono.' },
  { chat: 'yenny', t: '09:40', de: 'Yenny', txt: 'Señorita, nos dijeron que mañana venimos en bus a las 5 y que entremos por la puerta 3, sin hablar con nadie. ¿Qué está pasando?' },
  { chat: 'marcos', t: '13:20', de: 'Marcos', txt: 'Yo no sé qué hacer mañana. Lucho me defendió cuando nadie me defendía. Pero mi bebé nace en enero y un día es un día.', no: 'despido_marcos' },
  { chat: 'patricia', t: '16:30', de: 'Patricia', txt: 'Sigo con mi factura sin dueño. «Arana Consultores, clima laboral». Mañana cierro el mes. ¿Te suena?' },
  { chat: 'jhon', t: '20:15', de: 'Jhon', txt: 'Hablé con los nuestros. Les conté lo de la cena. Dos se salieron del chat. Los demás me aplaudieron, y fue peor.', si: 'jhon_rechaza' },
];

export const CORREOS = [
  { t: '07:00', de: 'Ing. Fernando Olaechea · Gerencia General', para: 'Arturo Benavides; Relaciones Laborales; Planta', asunto: 'Mañana la planta trabaja', html: '<p>Señores: pedí a Nor Pacífico <b>40 personas</b> para mañana. Entran por la puerta 3 a las 5:15.</p><p>Preparen un comunicado. Que quede claro que <b>el que no venga, no vuelve</b>.</p>' },
  { t: '08:10', de: 'Valeria Castro · Asesoría laboral', para: 'Relaciones Laborales', asunto: 'RE: Mañana la planta trabaja', html: '<p>Dos cosas, y las dos son ciertas:</p><p>1. Un paro avisado de un día para otro no cumple los requisitos de una huelga.</p><p>2. Eso <b>no autoriza</b> a nadie a amenazar ni a traer reemplazos. Quien califica la huelga es la Autoridad de Trabajo, no nosotros.</p>' },
];

export const QUIZ = [
  { q: '¿Con cuánta anticipación se comunica una huelga en una empresa como esta?', ops: ['Un día', 'Tres días naturales', 'Al menos cinco días útiles', 'No hace falta avisar'], ok: 2, por: 'TUO de la LRCT, art. 73. Son diez días útiles si se trata de servicios públicos esenciales.' },
  { q: 'Durante una huelga, ¿la empresa puede traer personal de una contratista para cubrir los puestos?', ops: ['Sí, si es por un día', 'No: está prohibido el reemplazo directo o indirecto', 'Sí, si entran por otra puerta', 'Solo de noche'], ok: 1, por: 'Reglamento de la LRCT, art. 70 (texto del D.S. 014-2022-TR).' },
  { q: '¿Qué actividades debe cuidar el personal aunque haya una huelga?', ops: ['Todas', 'Ninguna', 'Las indispensables, cuya parada pone en riesgo a las personas o los equipos', 'Solo las de oficina'], ok: 2, por: 'Una caldera o una cámara de amoníaco no se abandonan. Se acuerda quién se queda (arts. 78 y 82).' },
  { q: 'Un paro no cumple los requisitos. ¿Qué debe decir el comunicado de la empresa?', ops: ['«El que no venga, no vuelve»', 'Qué dice la norma, qué pasa con el día no trabajado y que el diálogo sigue abierto', 'Los nombres de quienes convocan', 'Nada'], ok: 1, por: 'Informar consecuencias reales es legítimo. Amenazar suma gente al paro y problemas a la empresa.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'v1', t: '06:45', ch: 'documento', who: 'arturo', titulo: 'El papel de la puerta 1', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina del doctor', show: ['cumplimiento', 'calidad', 'confianza'],
    body: () => `<p>El doctor lee el anuncio con una calma que asusta. «En mis tiempos habría celebrado esto», dice. «Está mal hecho. Se cae solo.» No celebra.</p><p><mark class="clave">Marca qué requisitos le faltan</mark>. No para burlarte de Lucho: para saber qué decir, y qué no.</p>`,
    type: 'flag', prompt: 'Marca lo que no cumple.',
    doc: { t: 'Comunicación de paro', sub: 'Sindicato de trabajadores · pegada en la puerta 1' },
    lines: [
      { id: 'motivo', t: 'Motivo: «por el respeto a nuestra organización y a lo negociado».', duda: 'Puede discutirse, pero defender derechos colectivos es un motivo posible. No es lo más débil del papel.' },
      { id: 'plazo', t: 'Inicio: mañana, viernes, a las 6:00.', bad: 'ley', why: 'Se avisa con al menos cinco días útiles de antelación. Hay menos de uno.' },
      { id: 'acta', t: 'Acordado «por aclamación» en la asamblea de ayer.', bad: 'ley', why: 'Hace falta el acta de la asamblea refrendada por notario o, a falta de este, por un juez de paz. Y que la decisión sea mayoritaria.' },
      { id: 'autoridad', t: 'Se entrega copia a la empresa.', bad: 'ley', why: 'También debe comunicarse a la Autoridad de Trabajo. No figura en ninguna parte.' },
      { id: 'pacifico', t: '«El paro será pacífico. Nadie obligará a nadie.»' },
      { id: 'caldera', t: 'No menciona quién se queda en la caldera y en el frío.', bad: 'bp', why: 'Hay equipos que no se pueden dejar solos. Esto no puede esperar a que se resuelva lo demás.' },
      { id: 'firma', t: 'Firma: Luis Paredes, secretario general.' },
    ],
    res: ({ missLey }) => ({ cartera: { paro: 'No cumple los requisitos' },
      out: missLey ? 'El doctor completa tu lista de memoria. «No importa», dice. «Que se te pase uno hoy es normal. Que se le pasen tres a Lucho, no.»' : '«Lucho ha organizado dos huelgas impecables», dice el doctor. «Conoce el artículo 73 mejor que tú.» Golpea el papel con el dedo. «Si lo hizo así, es que no estaba pensando en ganar. <b>Estaba pensando en que lo vieran.</b>»',
      pro: { ok: 'Leíste los requisitos y también lo que el error cuenta de quien lo cometió.', risk: 'Que el paro sea irregular no apaga el motivo. El lunes seguiría ahí.', info: 'La Autoridad de Trabajo es quien declara la improcedencia. La empresa presenta los hechos.' },
      kusi: missLey ? ['pensando', 'El doctor se lo sabe de memoria.'] : ['curioso', 'Lucho sabe hacerlo bien. ¿Entonces?'] }),
    rules: [[LEY, 'TUO de la LRCT, art. 73: la huelga exige decisión mayoritaria, acta refrendada y comunicación al empleador y a la Autoridad con cinco días útiles de antelación.']],
    mirada: { ve: 'Cuando alguien experto comete un error de principiante, no mires el error: mira la prisa. Lucho sabía que este paro no iba a proceder. Lo convocó igual, a mano y de noche. Un especialista legal ve un papel nulo. Un buen analista ve a un hombre que se está quedando sin tiempo.', normas: [{ ley: 'TUO de la LRCT (D.S. 010-2003-TR), art. 73 c)', dice: 'La huelga debe comunicarse al empleador y a la Autoridad de Trabajo por lo menos con cinco días útiles de antelación, o diez en servicios públicos esenciales, con copia del acta de votación.', practica: 'De un miércoles por la noche a un viernes, no hay cinco días útiles.' }] },
  },
  {
    id: 'v2', t: '08:30', ch: 'presencial', who: 'olaechea', titulo: 'El bus de la puerta 3', banner: 'assets/foto2/tension.webp', lugar: 'Patio de maniobras', show: ['cumplimiento', 'etica', 'confianza'],
    body: (n, F) => `<p>El gerente camina entre los camiones con el casco mal puesto. «Treinta y ocho toneladas», repite. «Cuarenta personas de Nor Pacífico, un día, y salvamos el mes.» ${F.has('oferta_cortada') ? 'Ayer retiró una oferta porque se lo pediste. Hoy tiene la cara de quien ya no piensa ceder más.' : ''}</p><p>«El paro es ilegal. Valeria lo dijo. <mark class="clave">Entonces, ¿por qué no puedo?</mark>» Es una pregunta sincera. Y la respuesta no cabe en un no.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Explicarle que quien califica el paro es la Autoridad, que meter reemplazos expone a la empresa y enciende la puerta, y llevarle otra salida: procesar hoy, con sobretiempo voluntario, todo lo que se pueda.',
        res: { q: 'buena', fx: { cumplimiento: 5, calidad: 2, confianza: -2 }, flags: ['reemplazos_frenados'], cartera: { reemplazos: 'Bus cancelado', caballa: 'Se procesa hoy lo posible' },
          out: 'Gladys hace la cuenta en la palma de su mano: con dos horas más, solo quien quiera, salen 22 toneladas hoy. Las otras 16 aguantan en frío hasta el sábado. «Si mañana alguien cuida el frío», aclara. El gerente llama a Nor Pacífico. Cobran la cancelación. La paga él, con su tarjeta. «No quiero que Patricia me pregunte», dice.',
          pro: { ok: 'No le diste solo un límite: le diste toneladas.', risk: 'El sobretiempo de hoy debe ser voluntario, registrado y corto. Ya sabes qué pasó la última vez.', info: 'Pon por escrito la cancelación del pedido, con la hora.' }, kusi: ['pensando', '¿Por qué no quiere que Patricia pregunte?'] } },
      { id: 'b', label: 'Apoyarlo: si el paro no cumple los requisitos, no es una huelga, y la prohibición de reemplazar no aplica.',
        res: { q: 'riesgosa', fx: { cumplimiento: -6, etica: -3, confianza: 3 }, flags: ['reemplazos_traidos'], cartera: { reemplazos: 'Bus confirmado, 5:15' },
          out: 'El argumento suena impecable y el gerente lo repite por teléfono. Valeria te llama en dos minutos. «¿Quién declaró ilegal el paro? ¿Tú? ¿Él?» Por la tarde, Yenny te escribe: la pusieron en la lista del bus. «Yo no quiero pasar por encima de nadie, señorita. Pero si digo que no, no me llaman más.»',
          pro: { ok: 'Encontraste una duda jurídica de verdad.', risk: 'Apostaste la empresa, y a Yenny, a tu propia interpretación.' }, kusi: ['triste', 'Yenny, en ese bus.'] } },
      { id: 'c', label: 'Decirle que no se puede, que está prohibido y que lo consulte con Valeria.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, confianza: -3, tiempo: -1 }, flags: ['reemplazos_frenados'], cartera: { reemplazos: 'Cancelado a las 15:00', caballa: 'Sin plan' },
          out: 'Valeria lo convence a las tres de la tarde. Para entonces ya no queda turno que alcance para procesar nada más. «Me dijiste que no», te reprocha Gladys. «¿Y el pescado?»',
          pro: { ok: 'El límite era correcto.', risk: 'Dejaste el problema real, las 38 toneladas, sobre la mesa de otra persona.' }, kusi: ['preocupado', '¿Y el pescado?'] } },
    ],
    rules: [[LEY, 'Reglamento de la LRCT, art. 70: durante una huelga, el empleador no puede usar personal de reemplazo, directa ni indirectamente.'], [BP, 'Cada «no se puede» va acompañado de un «esto sí».']],
    mirada: { ve: 'El argumento del gerente tenía lógica: si es ilegal, todo vale. Así empiezan muchos conflictos que luego nadie sabe cerrar. Un paro irregular se acaba en un día. Un bus entrando por la puerta 3, con los compañeros mirando, se recuerda veinte años.', visual: { tipo: 'cambio', titulo: 'Dos maneras de salvar el pescado', pares: [['Cuarenta reemplazos mañana', 'Veintidós toneladas hoy'], ['Puerta 3, a oscuras', 'Sobretiempo voluntario, registrado'], ['Yenny en medio', 'Nadie en medio']] } },
  },
  {
    id: 'v3', t: '10:40', ch: 'documento', who: null, titulo: 'Cuatro líneas para 450 personas', banner: 'assets/esc/escritorio.webp', lugar: 'Tu escritorio', show: ['cumplimiento', 'confianza', 'etica'],
    body: () => `<p>El gerente pidió: «El que no venga, no vuelve». El doctor te pasa la hoja en blanco. «Escríbelo tú. A mí me sale la voz de 1998.»</p><p><mark class="clave">Lo leerán Lucho, Marcos, Rosa, los jóvenes y, quizá, un juez</mark>. Todos el mismo texto.</p>`,
    type: 'compose', para: 'Para: todo el personal · murales y WhatsApp de planta', boton: 'Publicar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'hecho', t: 'Lo que pasa', ops: [
        { id: 'h1', t: 'Un sindicato ha anunciado un paro para mañana. La comunicación no cumple el plazo ni los requisitos que fija la ley para una huelga, y así lo hemos informado a la Autoridad de Trabajo.', ok: true, por: 'Hechos, y a quién le toca calificarlos.' },
        { id: 'h2', t: 'Un grupo de malos trabajadores pretende paralizar la planta que a todos nos da de comer.', ok: false, por: 'Insulta a doscientas personas. Mañana habría trescientas.' }] },
      { id: 'dia', t: 'Qué pasa con quien para', ops: [
        { id: 'd1', t: 'La planta abrirá con normalidad. El día no trabajado no se paga.', ok: true, por: 'Una consecuencia real, dicha sin levantar la voz.' },
        { id: 'd2', t: 'Quien no asista mañana deberá atenerse a las consecuencias.', ok: false, por: '¿Cuáles? Lo que no se nombra, se imagina peor.' }] },
      { id: 'puerta', t: 'La puerta', ops: [
        { id: 'p1', t: 'Nadie será presionado para venir ni para faltar. Lo negociado sigue en pie y hoy mismo estamos disponibles para conversar con los dos sindicatos.', ok: true, por: 'Deja una salida digna para mañana.' },
        { id: 'p2', t: 'Mientras dure la medida, la empresa suspende todo diálogo.', ok: false, por: 'Cierras la única puerta por la que esto termina.' }] },
    ],
    res: sel => { const b = ['h1', 'd1', 'p1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 3 : q === 'aceptable' ? 0 : -4, confianza: q === 'buena' ? 4 : q === 'aceptable' ? 0 : -4 }, flags: [q === 'riesgosa' ? 'paro_amenaza' : 'paro_respetado'], cartera: { paro: q === 'riesgosa' ? 'La gente, más molesta' : 'Informado, con la puerta abierta' },
        out: q === 'riesgosa' ? 'A las doce, el comunicado tiene más reacciones de enojo que el anuncio de Lucho. Uno que no pensaba parar escribe: «Ahora sí».' : 'El gerente lo lee y dice: «No tiene fuerza». El doctor contesta por ti: «Por eso sirve». A mediodía, en el comedor, alguien lo lee en voz alta y nadie lo silba. En esta planta, eso es un aplauso.',
        pro: { ok: 'Informaste sin amenazar.', risk: 'Algunos leerán calma y creerán que no pasa nada. Repite de palabra lo del día no pagado, para que nadie se sorprenda.', info: 'Guarda la comunicación presentada a la Autoridad de Trabajo, con su cargo.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'feliz', q === 'riesgosa' ? '«Ahora sí.» Uy.' : 'Nadie lo silbó. ¡Nadie!'] }; },
    rules: [[BP, 'Di la consecuencia exacta. La amenaza vaga junta más gente que el sindicato.']],
    mirada: { ve: 'El doctor reconoció que le salía «la voz de 1998». Hay que tener años encima para saberlo y pasarle la hoja a otra persona. En un conflicto, el tono que traes de tus guerras anteriores casi siempre pertenece a otra pelea.' },
  },
  {
    id: 'v4', t: '14:00', ch: 'presencial', who: 'gladys', titulo: 'La caldera no opina', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Sala de máquinas', show: ['calidad', 'personas', 'cumplimiento'],
    body: () => `<p>La caldera vibra en el piso y en los dientes. Jhon es quien mejor la conoce. Doña Teodora vino por el sindicato de Lucho. Es la primera vez que los dos están en el mismo cuarto desde el viernes, y se saludan con un cariño que intentan disimular.</p><p>«Si mañana nadie mira esto», dice Gladys, «no perdemos pescado. Perdemos gente.» <mark class="clave">¿En qué orden lo resuelves?</mark></p>`,
    type: 'secuencia', prompt: 'Ordena los pasos. Usa las flechas.', boton: 'Proponerlo',
    items: [
      { id: 'lista', t: 'Con Mantenimiento, listar qué equipos no pueden quedar solos: caldera, amoníaco, tableros', por: 'Primero lo técnico. La caldera no distingue sindicatos.' },
      { id: 'minimo', t: 'Calcular el mínimo de personas por turno, sin inflarlo', por: 'Si pides de más, parecerá un truco para romper el paro.' },
      { id: 'mostrar', t: 'Mostrar la lista y el cálculo a los dos sindicatos a la vez', por: 'Así nadie la recibe de boca del otro.' },
      { id: 'nombres', t: 'Que cada sindicato proponga a las personas', por: 'Ellos saben quién puede, y quién aceptará.' },
      { id: 'acta', t: 'Firmar los tres una hoja con nombres, horas y teléfonos', por: 'Mañana a las seis nadie va a recordar lo que se dijo.' },
      { id: 'pase', t: 'Avisar en las puertas que esas personas entran sin que nadie las moleste', por: 'Sin esto, el acuerdo se cae en la vereda.' },
    ],
    res: (bien, total) => { const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 2 : -2, personas: q === 'riesgosa' ? -1 : 3 }, flags: q === 'riesgosa' ? [] : ['seguridad_pactada'], cartera: { caldera: q === 'riesgosa' ? 'Acuerdo de palabra' : 'Seis personas, acta firmada' },
        out: q === 'riesgosa' ? 'Pides los nombres antes de mostrar el cálculo. Doña Teodora cruza los brazos: «¿Cuántos quieren, pues? ¿Veinte?». Empiezan de nuevo.' : 'Son seis personas: tres de cada lado. Jhon firma primero. Doña Teodora firma debajo y se queda un momento con el lapicero en el aire. «Es la primera cosa que firman juntos», dice Gladys. Nadie contesta. La caldera tampoco.',
        pro: { ok: 'Empezaste por el riesgo y no por la discusión.', risk: 'Seis personas en una planta casi vacía necesitan un jefe de guardia y un teléfono que conteste.', info: 'Deja copia del acta en vigilancia, en las tres puertas.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'animo', q === 'riesgosa' ? 'Primero el cálculo…' : 'Jhon y Teodora. Ahí hay algo.'] }; },
    rules: [[LEY, 'El personal indispensable, cuya ausencia pone en peligro a las personas, los equipos o la reanudación del trabajo, debe mantenerse también durante una huelga (TUO de la LRCT, arts. 78 y 82).']],
    mirada: { ve: 'Cuando dos partes no pueden ponerse de acuerdo en lo importante, busca algo más chico que las preocupe por igual. Nadie quiere que explote una caldera. Firmar seis nombres no resuelve el conflicto, pero demuestra que pueden estar en el mismo cuarto. Mañana vas a necesitar ese recuerdo.', visual: { tipo: 'flujo', pasos: ['Qué es peligroso', 'Cuántos hacen falta', 'Mostrarlo a los dos', 'Ellos ponen nombres', 'Firmar y avisar'] } },
  },
  {
    id: 'v5', t: '17:30', ch: 'presencial', who: 'teodora', titulo: 'Los caramelos de doña Teodora', banner: 'assets/foto/mentora.webp', lugar: 'Paradero de la puerta 2', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Doña Teodora, 58 años, treinta en envasado, te ofrece un caramelo de limón y se sienta a tu lado. Mira el mar, no a ti.</p><p>«Jhon es mi ahijado», dice. «Yo le dije que se fuera. <mark class="clave">Yo le dije: “Con Lucho nunca te va a tocar hablar”.</mark> Once años al lado de Lucho, y no tuve el valor de decírselo a él.» El papel del caramelo le suena entre los dedos. Dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'porque', label: '¿Por qué no se lo dijo a Lucho?', info: '«Porque él me escucha. Eso es lo malo. Me dice “tiene razón, doña Teo” y al día siguiente hace lo mismo. Duele menos que te griten.»' },
      { id: 'quiere', label: '¿Qué querría que pasara mañana?', info: '«Que se sienten esos dos. No por el sindicato. Lucho no tiene hijos. Jhon no tiene papá.» Dobla el papelito en cuatro. «Y son igualitos de tercos.»' },
      { id: 'lucho', label: '¿Cómo está él?', info: '«Anoche se quedó en el local después de la asamblea, solo, apilando sillas. Le dije: “Lucho, ¿cuántos van a parar?”. Me dijo: “No sé”. Él siempre sabe.»' },
      { id: 'cual', label: '¿Usted a qué sindicato pertenece ahora?', info: 'Te mira por primera vez. «Eso no me lo pregunta la empresa, hijita.» Tiene razón. Te regala otro caramelo para que no te sientas mal.' },
    ],
    res: picks => { const mal = picks.includes('cual'); return { q: mal ? 'aceptable' : 'buena', fx: { personas: 3, confianza: mal ? 0 : 3, etica: mal ? -2 : 1 }, flags: ['teodora_secreto'], cartera: { paro: 'Lucho no sabe cuántos lo siguen' },
      out: '«No le diga que se lo conté», pide. Le prometes que no, y que ojalá se lo cuente ella. «Mañana», dice. «O pasado.» Llega su combi. Sube despacio, con la bolsa de caramelos contra el pecho, y te quedas con una verdad más que no es tuya.',
      pro: { ok: 'La dejaste hablar sin convertirla en una fuente.', risk: 'Ahora sabes qué le falta a Lucho y no puedes decírselo. Te toca encontrar otra forma de que se sienten.', info: 'Preguntar por la afiliación, aunque sea con cariño, no le corresponde a la empresa.' }, kusi: ['triste', 'Once años a su lado. Y no se lo dijo.'] }; },
    rules: [[BP, 'Una confidencia no es información para negociar. Es algo que se cuida.']],
    mirada: { ve: 'Todos decían que Jhon se fue por ambición o por el abogado. Se fue porque una mujer que nunca levantó la voz le abrió la puerta. En cada organización hay una doña Teodora. Reparte caramelos, sabe todo y nadie le pregunta. Cuando por fin habla, ya es tarde o ya hay dos sindicatos.' },
  },
  {
    id: 'v6', t: '20:40', ch: 'presencial', who: 'lucho', titulo: 'El local, casi vacío', banner: 'assets/foto2/reunion-circulos.webp', lugar: 'Local sindical, jirón Olaya', show: ['confianza', 'personas', 'etica'],
    body: (n, F) => `<p>El doctor te acompañó hasta la esquina. «Entra tú. Si entro yo, se pone de pie.» Adentro hay ochenta sillas y una sola persona, pintando una banderola. ${F.has('oferta_tapada') ? 'Lucho no te ofrece asiento. «Usted me dijo que no había nada.» No tienes cómo arreglar eso hoy.' : 'Lucho te acerca una silla con el pie.'}</p><p>La banderola dice «UNIDAD». Le faltó calcular el espacio, y la D final quedó chiquita. <mark class="clave">Se queda mirándola. Tú también</mark>.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'No hablar del paro. Preguntarle cuántos cree que van a venir mañana, y esperar lo que haga falta.',
        res: { q: 'buena', fx: { personas: 4, confianza: 4, tiempo: -2 }, rel: { lucho: 1 }, flags: ['lucho_miedo'], cartera: { paro: 'Lucho acepta conversar a las 6:30' },
          out: 'Pasa un minuto entero. «Sesenta», dice. «Con suerte.» De 205. Deja el pincel. «Si no hacía algo, el lunes ya nadie se acordaba de mí.» No lo dijo el dirigente. Lo dijo el hombre que apila las sillas. Le cuentas que el doctor y tú estarán en la puerta desde las seis, sin comunicados. «¿Y Jhon?», pregunta, mirando la D. Le dices que trabaja mañana, en la caldera. «Ya sé. Es el único que le entiende el ruido.»',
          pro: { ok: 'Hiciste una pregunta y aguantaste el silencio.', risk: 'El paro sigue en pie. No lo desactivaste: le diste a Lucho una hora para decidir otra cosa.', info: 'Cuenta al doctor solo lo que necesita: que habrá pocos y que a las 6:30 hay una conversación posible.' }, kusi: ['triste', 'Le faltó espacio para la D.'] } },
      { id: 'b', label: 'Explicarle que el paro no procede y que le conviene levantarlo esta noche, antes de perder el día de sueldo de su gente.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, confianza: -2 }, flags: [], cartera: { paro: 'Sigue en pie' },
          out: '«Artículo 73», dice sin mirarte. «Me lo sé.» Sigue pintando. Todo lo que le dijiste era cierto, y él ya lo sabía cuando escribió el papel. Sales con la sensación de haber leído en voz alta un letrero.',
          pro: { ok: 'Le diste información correcta, a tiempo.', risk: 'No le faltaba información.' }, kusi: ['pensando', 'Se lo sabía de memoria.'] } },
      { id: 'c', label: 'Decirle lo que oíste: que hasta los suyos creen que nunca suelta el micrófono, y que doña Teodora piensa igual.',
        res: { q: 'riesgosa', fx: { personas: -5, confianza: -5, etica: -4 }, flags: [], cartera: { paro: 'Lucho, decidido' },
          out: '«¿Doña Teo?» El pincel gotea sobre el piso. No pregunta nada más. Apaga la mitad de las luces para que entiendas que te tienes que ir. Le quitaste a la única persona que le quedaba, y ni siquiera era tuya la historia.',
          pro: { ok: 'Era verdad.', risk: 'Una verdad ajena, usada de noche contra alguien solo.' }, kusi: ['triste', 'No era tuya para contarla.'] } },
    ],
    rules: [[BP, 'A veces la mejor intervención es una pregunta y un minuto de silencio.']],
    mirada: { ve: 'Un paro puede ser un grito de doscientos o el miedo de uno. Por fuera se ven iguales. Si respondes al grito con fuerza, se hace más grande. Si encuentras el miedo, a veces basta con una silla. No lo confundas con debilidad: Lucho lleva once años sosteniendo a otros. Nadie le preguntó quién lo sostiene a él.', visual: { tipo: 'cambio', titulo: 'Lo que se oye y lo que hay', pares: [['«¡Paro de 24 horas!»', '«Si no hacía algo, me olvidaban»'], ['«La base lo exige»', '«Sesenta, con suerte»'], ['«UNIDAD»', 'Una D que no entra']] } },
  },
];

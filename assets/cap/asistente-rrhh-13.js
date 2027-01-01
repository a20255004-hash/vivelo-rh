// Asistente de RR.HH. · Capítulo 13 · «Elena no vino» · Semana 3, miércoles.
// Hilo: en dos semanas se fueron seis de 45. Elena lleva cuatro días sin aparecer. Wilmer ya no grita: ahora no habla.
// Normas citadas:
// - TUO del D. Leg. 728 (D.S. 003-97-TR), art. 25 h) (abandono por más de tres días consecutivos sin justificar) y art. 31 (carta y al menos seis días naturales para el descargo).
//   https://lpderecho.pe/jurisprudencia-abandono-trabajo/
//   https://elperuano.pe/noticia/71900-mayor-rigor-ante-despido-por-abandono-de-trabajo

export const CAP = {
  n: 13, titulo: 'Elena no vino', dia: 'Semana 3, miércoles', foto: 'assets/foto2/pasillo.webp',
  lugar: 'Supermercados Norte · Tienda 13 y Tambogrande',
  inicio: '07:20', fin: '19:10', cierreHora: '18:50',
  apertura: 'Miércoles. En el casillero 31 hay un polo verde doblado, una botella de agua por la mitad y un dibujo de un pez firmado «para mi mami». Elena lleva cuatro días sin venir.', boton: 'Cerrar el casillero',
  kusi: 'El pez tiene pestañas. Es un buen pez.',
  lead: 'Miraste a los que se fueron antes de buscar reemplazos, encontraste a Elena antes de mandarle una carta, le explicaste a un jefe que callarse no es lo mismo que tratar bien y diseñaste los primeros treinta días de alguien.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: '¿Te fuiste alguna vez de un lugar sin decir por qué? ¿Qué te habría hecho contarlo?',
  siguiente: { n: 14, titulo: 'El audio', dia: 'Semana 3, jueves' },
};

export const CARTERA = [
  { id: 'elena', p: 'Elena · turno noche', j: 'Tú', d: 0, e: 'Cuatro días sin venir' },
  { id: 'rotacion', p: 'Salidas de la tienda 13', j: 'Betty', d: 0, e: 'Seis de 45' },
  { id: 'wilmer', p: 'Trato del jefe de tienda', j: 'Betty · Wilmer', d: 18, e: 'Ya no grita' },
  { id: 'familia', p: 'Asignación familiar', j: 'César', d: 2, e: 'Documentos hasta el viernes' },
  { id: 't14', p: 'Tienda 14 · Sullana', j: 'Gerencia', d: 28, e: 'Piden 60 personas' },
];

export const FUTURO = {
  elena_buscada: ['Fuiste a buscar a Elena antes de mandarle una carta.', 'Te contó lo que no iba a escribir por WhatsApp.'],
  elena_carta: ['La carta por abandono llegó a casa de Elena antes que tú.', 'La recibió su hijo mayor.'],
  elena_baja_falsa: ['Registraste la salida de Elena como una renuncia que nunca firmó.', 'Ella todavía no lo sabe.'],
  elena_vuelve: ['Elena volverá el lunes, con un horario que puede cumplir.', 'El dibujo del pez sigue en el casillero.'],
  elena_se_va: ['Elena se fue en buenos términos, con sus papeles completos.', 'Dijo que volvería si cambia el horario.'],
  wilmer_habla: ['Wilmer empezó a dar una indicación completa por turno.', 'Lleva la cuenta en la mano, con lapicero.'],
  plan_30: ['Diseñaste un acompañamiento para los primeros treinta días.', 'La tienda 14 será la primera en usarlo.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Supermercados Norte', sub: 'Betty, César y tú', c: '#2F6B3F' },
  betty: { n: 'Betty Seminario', sub: 'Jefa de RR.HH.', who: 'betty' },
  cesar: { n: 'César Chunga', sub: 'Analista de Planillas', who: 'cesar' },
  wilmer: { n: 'Wilmer Sosa', sub: 'Jefe de la tienda 13', who: 'wilmer' },
  elena: { n: 'Elena Ruidías', sub: 'Reponedora · noche', c: '#3D6E8F', who: 'elena' },
  santos: { n: 'Don Santos Chero', sub: 'Reponedor · noche', c: '#5B4636', who: 'santos' },
  equipo: { n: 'Tienda 13 · Equipo', sub: '45 participantes', c: '#7A5C1E' },
};

export const WSP = [
  { chat: 'wilmer', t: '07:10', de: 'Wilmer', txt: 'Elena abandonó. Dale de baja y mándame otra. Hoy.' },
  { chat: 'santos', t: '07:40', de: 'Don Santos', txt: '🎤 Audio (0:38): «Señorita, buenos días. La Elena no es de faltar. Algo tiene. Ella me guardaba sitio en el micro.»' },
  { chat: 'cesar', t: '09:10', de: 'César', txt: 'Necesito saber el motivo de la baja de Elena. El sistema me da a elegir y «no sé» no aparece.' },
  { chat: 'betty', t: '12:15', de: 'Betty', txt: 'Gerencia quiere 60 personas para Sullana, no 45. Dice que «total, siempre se van algunos». Me dio una cosa aquí en el pecho.' },
  { chat: 'elena', t: '18:35', de: 'Elena', txt: 'Gracias por venir hasta acá señorita. Nadie viene hasta acá.', si: 'elena_buscada' },
];

export const CORREOS = [
  { t: '08:00', de: 'Gerencia General', para: 'RR.HH.', asunto: 'Rotación tienda 13', html: '<p>Seis salidas en dos semanas. Por favor, <b>cubrir de inmediato</b>. Sugerimos tener una lista de espera más larga en la próxima apertura.</p>' },
];

export const QUIZ = [
  { q: 'Seis personas se fueron en dos semanas. ¿Qué haces primero?', ops: ['Contratar a seis', 'Averiguar quiénes, de qué turno y por qué', 'Subir la lista de espera', 'Culpar a la generación'], ok: 1, por: 'Si llenas el balde sin mirar el hueco, el próximo mes estarás llenándolo otra vez.' },
  { q: 'Una trabajadora no viene hace cuatro días y no contesta. ¿Puedes registrar su renuncia?', ops: ['Sí, es lo mismo que renunciar', 'No: la renuncia la presenta ella; si se imputa abandono, hay un procedimiento', 'Sí, si el jefe lo pide', 'Sí, después de tres días'], ok: 1, por: 'El abandono es una falta que se imputa por escrito, con al menos seis días naturales para responder.' },
  { q: 'Un jefe dejó de gritar y ahora no le habla a nadie. ¿Se resolvió el problema?', ops: ['Sí, ya no hay gritos', 'No: la gente sigue sin saber si lo hace bien', 'Sí, el silencio es respeto', 'No se puede saber'], ok: 1, por: 'Quitar una mala conducta deja un espacio. Alguien tiene que enseñarle con qué llenarlo.' },
  { q: '¿Cuándo sirve más preguntar «¿cómo te va?» a alguien nuevo?', ops: ['Al año', 'Cuando renuncia', 'En la primera semana, a las dos semanas y al mes', 'En la fiesta de Navidad'], ok: 2, por: 'La mayoría de las salidas tempranas avisa antes, en voz baja y a alguien que no siempre es RR.HH.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'c1', t: '08:15', ch: 'sistema', who: null, titulo: 'Seis de cuarenta y cinco', banner: 'assets/esc/lupa.webp', lugar: 'Oficina provisional', show: ['calidad', 'personas'],
    body: () => `<p>Gerencia quiere seis reemplazos. Tú abres el Excel y escribes los seis nombres en una columna. Es la primera vez que alguien los pone juntos.</p><p>Tienes una hora antes de que Wilmer vuelva a llamar. <mark class="clave">¿Qué dos cosas miras de cada uno?</mark></p>`,
    type: 'pick', n: 2, prompt: 'Elige dos columnas.', boton: 'Completar la tabla', resumen: 'Miraste',
    cols: ['Columna', 'Qué podrías descubrir'],
    rows: [
      { id: 'turno', cells: ['Turno y quién era su jefe directo', 'Si se van de un lugar o de un trato'] },
      { id: 'dia', cells: ['En qué día se fue, contado desde su ingreso', 'En qué momento se rompe'] },
      { id: 'edad', cells: ['Edad', 'Si los jóvenes se comprometen menos'] },
      { id: 'dist', cells: ['Distrito donde vive y a qué hora sale', 'Si puede volver a su casa'] },
      { id: 'nota', cells: ['Nota de la evaluación de inducción', 'Si aprendieron'] },
      { id: 'signo', cells: ['Quién los recomendó', 'A quién reclamarle'] },
    ],
    score: { turno: 4, dia: 3, dist: 4, nota: 1, edad: -3, signo: -2 },
    res: (p, sc) => { const q = sc >= 7 ? 'buena' : sc >= 3 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, personas: q === 'riesgosa' ? -2 : 1 }, cartera: { rotacion: q === 'riesgosa' ? 'Sin explicación' : 'Cuatro de seis, del turno noche' },
        out: q === 'riesgosa' ? 'Tres tienen menos de 23 años. «Ya ves, los chicos», dice Wilmer por teléfono. Los otros tres tienen más de 40. Eso no lo dice.' : 'La tabla habla sola: cuatro de los seis eran del turno noche, y tres viven donde no pasa combi a las seis de la mañana. Se fueron entre el día 8 y el 12. Ninguno dijo por qué. En la columna «motivo» dice seis veces lo mismo: <b>«motivos personales»</b>.',
        pro: { ok: 'Buscaste un patrón antes que un culpable.', risk: 'Seis casos son pocos. Es una pista, no una conclusión.', info: 'El turno noche se armó con gente que aceptó en un día. Nadie les preguntó cómo iban a volver a casa.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'curioso', q === 'riesgosa' ? '¿Y los de más de 40?' : 'Seis veces «motivos personales». Mmm.'] }; },
    rules: [[BP, '«Motivos personales» casi siempre quiere decir «nadie me preguntó bien».']],
    mirada: { ve: 'En el ensayo general celebraste haber llenado el turno noche con voluntarios y bien pagados. Lo hiciste bien. Y aun así faltó una pregunta que no era legal ni de sueldo: «¿Cómo vuelves a tu casa a las seis de la mañana?». Un buen ingreso no termina cuando la persona dice que sí.', visual: { tipo: 'embudo', titulo: 'Los que se fueron', niveles: [['Salidas', 6], ['Del turno noche', 4], ['Sin transporte de regreso', 3]] } },
  },
  {
    id: 'c2', t: '09:40', ch: 'llamada', who: null, titulo: 'Timbra y nadie contesta', banner: 'assets/foto/llamada.webp', show: ['cumplimiento', 'personas', 'tiempo'],
    body: () => `<p>El celular de Elena timbra seis veces y se corta. Son más de tres días seguidos sin justificar: en el papel, eso tiene un nombre. Llamas a su contacto de emergencia, a Wilmer y a la posta de Tambogrande.</p><p><mark class="clave">Cada uno tiene un pedazo</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Wilmer Sosa', 'Jefe de la tienda 13', 'Abandono, pues. Más de tres días. Ponle que renunció y ya, que hoy necesito a alguien. ¿Para qué tanto papel si no va a volver?'],
      ['Hermana de Elena', 'Contacto de emergencia', 'Está en la casa. No está enferma. Está… avergonzada, señorita. No me deje decirle más, que me mata.'],
      ['Posta de Tambogrande', 'Recepción', 'No le puedo dar información de pacientes. Y qué bueno que llame preguntando si está bien, oiga. Casi siempre llaman a preguntar si está mintiendo.'],
    ],
    prompt: '¿Qué haces hoy?',
    choices: [
      { id: 'a', label: 'Ir a Tambogrande a buscarla, con permiso de Betty. Si después corresponde una carta, que sea después de saber que está bien.',
        res: { q: 'buena', fx: { personas: 5, calidad: 1, tiempo: -4 }, flags: ['elena_buscada'], cartera: { elena: 'Vas en camino' },
          out: 'Betty te da permiso y veinte soles de caja chica. «Una hora de ida», avisa. Wilmer no lo puede creer: «¿Vas a ir hasta allá por una reponedora?». Le contestas que por Elena. Son dos frases distintas.',
          pro: { ok: 'Averiguas antes de imputar.', risk: 'No puedes ir a la casa de cada persona que falta. Hoy vale la pena, y mañana necesitarás otro sistema.', info: 'Llama antes a la hermana para preguntar si Elena acepta la visita. Ir sin avisar puede asustar.' }, kusi: ['animo', '¡A Tambogrande! Hay mangos allá.'] } },
      { id: 'b', label: 'Enviarle hoy la carta por abandono, con sus seis días para responder: es el procedimiento y así queda todo en regla.',
        res: { q: 'aceptable', fx: { cumplimiento: 3, personas: -4 }, flags: ['elena_carta'], cartera: { elena: 'Carta enviada. Vas igual, en la tarde' },
          out: 'La carta es impecable. La lleva una moto y la recibe un niño de once años, que lee despacio la palabra «despido» y se la pregunta a su tía. Cuando Betty se entera, te mira un rato. «Anda a verla», dice.',
          pro: { ok: 'Respetaste la forma y el plazo de descargo.', risk: 'El procedimiento no te prohibía preguntar primero. La hermana ya te había dado la pista.' }, kusi: ['triste', 'La leyó el niño del pez.'] } },
      { id: 'c', label: 'Registrarla como renuncia, como pide Wilmer: no va a volver y César necesita un motivo.',
        res: { q: 'riesgosa', fx: { cumplimiento: -6, etica: -5, tiempo: 3 }, flags: ['elena_baja_falsa'], cartera: { elena: 'Baja por «renuncia»' },
          out: 'César ve el motivo. «¿Tienes la carta de renuncia?» No la tienes. «Entonces no renunció.» Lo cambia a «pendiente» y te escribe: «Esto no es propio de ti. ¿Estás bien?». Betty te manda a Tambogrande sin preguntarte.',
          pro: { ok: 'Querías cerrar rápido un pendiente.', risk: 'Escribiste una decisión que ella no tomó.' }, kusi: ['preocupado', '«¿Estás bien?» César se preocupa.'] } },
    ],
    rules: [[LEY, 'El abandono por más de tres días consecutivos es una falta que se imputa por escrito, con un plazo no menor de seis días naturales para el descargo (TUO del D. Leg. 728, arts. 25 h y 31).']],
    mirada: { ve: 'La señora de la posta te regaló la frase del día: «Casi siempre llaman a preguntar si está mintiendo». El procedimiento para el abandono existe y es útil. El orden es lo que cambia todo. Primero se pregunta si la persona está bien. La carta puede esperar a mañana; esa pregunta, no.', normas: [{ ley: 'TUO del D. Leg. 728 (D.S. 003-97-TR), arts. 25 h) y 31', dice: 'Es falta grave el abandono de trabajo por más de tres días consecutivos. El empleador no puede despedir sin otorgar antes por escrito un plazo no menor de seis días naturales para la defensa.', practica: 'Faltar no es renunciar. Y el sistema no debe decir algo que no pasó.' }] },
  },
  {
    id: 'c3', t: '13:00', ch: 'presencial', who: 'elena', titulo: 'La casa del pez', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Tambogrande, calle sin asfaltar', show: ['personas', 'confianza', 'etica'],
    body: (n, F) => `<p>Elena abre con un cuchillo de cocina en la mano y un limón partido. Se pone roja. ${F.has('elena_carta') ? 'La carta está sobre la mesa, doblada debajo de la sal.' : ''} Tiene 32 años y tres hijos. El mediano te enseña otro pez.</p><p>«Yo pedí la noche para estar con ellos de día», dice. «Y me dormía de pie. El sábado <mark class="clave">se me quemó el arroz con el chiquito al lado</mark>. Me dio tanta vergüenza que apagué el celular.» Dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'vuelta', label: '¿Cómo volvía a su casa al salir del turno?', info: '«A las seis no hay combi hasta las siete y cuarto. Me sentaba en la vereda de la tienda, con don Santos. Llegaba a las ocho y media. A esa hora ya se habían ido al colegio.» O sea que tampoco los veía de día.' },
      { id: 'dijo', label: '¿Se lo contó a alguien?', info: '«Le iba a decir al señor Wilmer. Me acerqué. Él me miró, asintió con la cabeza y se fue. Ya no grita, ¿ve? Pero tampoco se para.»' },
      { id: 'quiere', label: '¿Le gustaría volver?', info: 'Mira a los chicos. «Me gusta. Me gusta tener mi polo.» Corta otro limón. «Pero vendiendo jugo saco casi lo mismo, y los veo.» No es la respuesta que esperabas. Es una buena respuesta.' },
      { id: 'pq', label: '¿Por qué no avisó?', info: '«Porque ustedes fueron buenos conmigo y yo les iba a quedar mal.» Lo dice mirando el limón. Faltó cuatro días para no tener que decir que no podía uno.' },
    ],
    res: picks => { const v = !picks.includes('quiere'); return { q: 'buena', fx: { personas: 4, confianza: 3 }, flags: [v ? 'elena_vuelve' : 'elena_se_va'], cartera: { elena: v ? 'Vuelve el lunes, turno mañana a prueba' : 'Lo está pensando. Sin apuro' },
      out: v ? 'Le cuentas que hay un puesto de mañana en reposición, de siete a tres, y que nadie la obliga. Le explicas también que sus cuatro faltas tendrán que verse, sin adornos. «¿Y la vergüenza?», pregunta. Le dices que esa la puede dejar en Tambogrande. Te regala seis limones. Pesan todo el camino.' : 'No la convences de nada. Le explicas las dos opciones: volver a otro turno o renunciar por escrito, con sus pagos completos. «¿Y si digo que no, no se molesta?» No te molestas. Parece que eso era lo que necesitaba oír. Te regala seis limones.',
      pro: { ok: 'Fuiste a entender, y no a traerla de regreso.', risk: 'Las faltas existieron. Tratarla bien no es borrarlas: es explicarle qué pasará con ellas.', info: 'Registra lo conversado con una frase acordada con ella. La vergüenza no tiene por qué ir en el legajo.' }, kusi: ['triste', 'Cuatro días, para no decir uno.'] }; },
    rules: [[BP, 'La meta de una visita es que la persona pueda decidir, no que vuelva.']],
    mirada: { ve: 'Elena pidió ese turno, te lo agradeció y fue un error. Nadie la obligó. Hay decisiones libres que salen mal porque alguien las tomó sin toda la información y luego no supo cómo desdecirse. Un lugar donde se puede decir «me equivoqué, no puedo» retiene más gente que un bono.', visual: { tipo: 'cambio', titulo: 'La noche de Elena', pares: [['«Estaré con ellos de día»', 'Llegaba cuando ya se habían ido'], ['«Me pagan más»', 'Casi lo mismo que con los jugos'], ['«Les voy a quedar mal»', 'Cuatro días con el celular apagado']] } },
  },
  {
    id: 'c4', t: '16:10', ch: 'presencial', who: 'wilmer', titulo: 'El hombre que dejó de hablar', banner: 'assets/foto/supervisa.webp', lugar: 'Pasillo 6, aceites', show: ['personas', 'confianza', 'calidad'],
    body: (n, F) => `<p>Wilmer acomoda botellas que ya estaban acomodadas. «¿Ves? No he gritado en una semana», dice. ${F.has('wilmer_mensaje') ? 'Las cajeras todavía recuerdan su discurso mirando al piso.' : ''} Es cierto. También es cierto que nadie sabe ya qué espera de ellos.</p><p>Le cuentas lo de Elena: que se acercó y él asintió y se fue. Suelta la botella. <mark class="clave">«Es que si abro la boca, me sale fuerte. Así que la cierro.»</mark></p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Proponerle algo chico y concreto: pararse, decir el nombre de la persona y dar una indicación completa por turno. Practicar la primera ahora, contigo.',
        res: { q: 'buena', fx: { personas: 4, calidad: 3, confianza: 2 }, rel: { wilmer: 1 }, flags: ['wilmer_habla'], cartera: { wilmer: 'Practica una indicación por turno' },
          out: '«¿Con quién practico?» Contigo. Se para derecho. «A ver. Señorita.» Con el nombre. Dice tu nombre por primera vez en tres semanas. Le sale rarísimo. «El aceite vegetal va a la altura de los ojos, porque es lo que más piden.» ¿Y? «Y… está bien como lo pusiste.» Se rasca la nuca. «Oye, esto es más cansado que gritar.»',
          pro: { ok: 'No le pediste que fuera otra persona. Le diste una frase para hoy.', risk: 'Una práctica en el pasillo no es un cambio. Necesita a alguien que lo mire dentro de una semana.', info: 'La capacitación en liderazgo que se acordó no tiene fecha. Pídela.' }, kusi: ['feliz', '¡Dijo tu nombre! Le salió rarísimo.'] } },
      { id: 'b', label: 'Felicitarlo por no gritar y pedirle que sea un poco más comunicativo.',
        res: { q: 'aceptable', fx: { confianza: 1, calidad: -1 }, flags: [], cartera: { wilmer: 'Ya no grita. Tampoco habla' },
          out: '«Más comunicativo», repite. «Ya.» Se queda con esas dos palabras en la mano, como con una herramienta que no sabe de qué es. Al rato saluda a todos con un «buenas» muy alto. Dos personas se asustan.',
          pro: { ok: 'Reconociste un esfuerzo real.', risk: 'Un consejo abstracto deja a la persona igual de sola.' }, kusi: ['pensando', '«¡BUENAS!» Pobre Wilmer.'] } },
      { id: 'c', label: 'Decirle que por su silencio se fue Elena, y quizá los otros cinco.',
        res: { q: 'riesgosa', fx: { personas: -3, confianza: -4, etica: -1 }, rel: { wilmer: -1 }, flags: [], cartera: { wilmer: 'A la defensiva' },
          out: '«Si grito, mal. Si me callo, mal.» Se saca la credencial y la mira. «Dime tú cómo se hace, entonces, que yo nunca tuve un jefe que me hablara bonito.» Era la pregunta correcta. Llegó envuelta en rabia, y ya no supiste contestarla.',
          pro: { ok: 'Hay algo de cierto en lo que dijiste.', risk: 'Cargaste en él lo del transporte, lo del turno y lo tuyo.' }, kusi: ['triste', 'Preguntó cómo se hace. Era en serio.'] } },
    ],
    rules: [[BP, 'Cuando pides que alguien deje de hacer algo, enséñale qué hacer en su lugar.']],
    mirada: { ve: 'A Wilmer le dijeron qué no hacer, y cumplió. Nadie le dijo qué sí. Así que hizo lo único que sabía: apagar todo. Es un error muy común de RR.HH.: corregimos una conducta, cerramos el caso y nos vamos. Lo difícil empieza cuando la persona se queda con las manos vacías y cuarenta personas a cargo.', visual: { tipo: 'balanza', a: { t: 'Hace dos semanas', items: ['Gritaba', 'Se sabía qué quería', 'Daba miedo'] }, b: { t: 'Hoy', items: ['No grita', 'Nadie sabe qué quiere', 'También da miedo'] } } },
  },
  {
    id: 'c5', t: '17:10', ch: 'documento', who: 'betty', titulo: 'Los primeros treinta días', banner: 'assets/esc/meta.webp', lugar: 'Oficina central', show: ['calidad', 'personas', 'tiempo'],
    body: () => `<p>Huele a limón en toda la oficina. Betty tiene el correo de Gerencia en la pantalla: 60 personas para Sullana, «porque siempre se van algunos». «Prefiero 45 que se queden», dice. «Pero eso hay que demostrarlo.»</p><p><mark class="clave">Arma un plan corto</mark>, uno que puedas cumplir con 45 personas y un solo par de zapatos.</p>`,
    type: 'builder', prompt: 'Elige qué lleva el plan.', boton: 'Mandárselo a Gerencia',
    bloques: [
      { id: 'antes', t: 'Antes de que digan que sí', n: 2, ops: [
        { id: 'a1', t: 'Preguntar cómo irá y cómo volverá, sobre todo en la noche.', ok: true, por: 'Tres de seis se fueron por ahí.' },
        { id: 'a2', t: 'Dejar que pruebe el turno una semana y pueda decir que se equivocó.', ok: true, por: 'A Elena le habría bastado esto.' },
        { id: 'a3', t: 'Preguntar si planea tener más hijos, para prever ausencias.', ok: false, por: 'No. Ni para prever ni para nada.' }] },
      { id: 'dur', t: 'Días 3, 10 y 30', n: 2, ops: [
        { id: 'd1', t: 'Diez minutos con cada persona y tres preguntas iguales para todos.', ok: true, por: 'Se fueron entre el día 8 y el 12. Hay que llegar antes.' },
        { id: 'd2', t: 'Un compañero de su mismo turno que lo acompañe la primera semana.', ok: true, por: 'Don Santos ya lo hacía, sin que nadie se lo pidiera.' },
        { id: 'd3', t: 'Una encuesta de 40 preguntas al final del mes.', ok: false, por: 'Al final del mes ya se fueron.' }] },
      { id: 'sale', t: 'Si alguien se va', n: 1, ops: [
        { id: 's1', t: 'Una conversación corta, sin reproches, y anotar la razón de verdad.', ok: true, por: 'Seis «motivos personales» no enseñan nada.' },
        { id: 's2', t: 'Una lista negra para no volver a contratarlos.', ok: false, por: 'Elena podría volver el lunes.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -2, personas: q === 'riesgosa' ? -2 : 3 }, flags: q === 'riesgosa' ? [] : ['plan_30'], cartera: { rotacion: q === 'riesgosa' ? 'Plan por corregir' : 'Plan de 30 días, propuesto', t14: '45 personas y un plan, en vez de 60' },
        out: q === 'riesgosa' ? 'Betty tacha la lista negra con tanta fuerza que rompe el papel. «Esto no. Yo también me fui de un trabajo sin avisar.»' : 'Betty suma: cuarenta y cinco personas, tres conversaciones, diez minutos. «Son veintidós horas y media», calcula. «Contratar y capacitar a seis nos costó más.» Lo pone en la primera línea del correo. Después te mira. «A ti nadie te hizo la conversación del día 3, ¿no?» Se ríen las dos. Ella deja de reírse primero.',
        pro: { ok: 'Un plan pequeño, atado a lo que pasó de verdad.', risk: 'Veintidós horas tuyas al mes tienen que salir de alguna parte. Di de dónde.', info: 'Empieza con el turno noche, que es donde más se fueron.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'curioso', q === 'riesgosa' ? 'Sin lista negra, mejor.' : 'Betty dejó de reírse. ¿Por qué?'] }; },
    rules: [[BP, 'Acompañar los primeros treinta días cuesta menos que volver a empezar.']],
    mirada: { ve: 'Gerencia leyó seis salidas como un problema de cantidad: pongan más. Tú las leíste como seis historias, y encontraste una combi que no pasa. Las dos lecturas usan los mismos datos. La diferencia es que tú fuiste hasta Tambogrande, y volviste con limones.', visual: { tipo: 'linea', titulo: 'Tres conversaciones', hitos: [['Día 3', '¿Qué no entendiste?'], ['Día 10', '¿Qué te está costando?'], ['Día 30', '¿Te quedarías?']] } },
  },
  {
    id: 'c6', t: '18:20', ch: 'whatsapp', who: null, titulo: 'Lo que le escribes a Elena', banner: 'assets/esc/reloj.webp', show: ['personas', 'confianza', 'cumplimiento'],
    body: (n, F) => `<p>Prometiste escribirle hoy. ${F.has('elena_vuelve') ? 'Betty aprobó el turno de mañana, a prueba.' : 'Betty confirmó las dos opciones.'} ${F.has('elena_carta') ? 'También hay que aclararle qué pasa con la carta.' : 'También hay que hablar de las faltas.'}</p><p>Elena comparte el celular con su hijo mayor. <mark class="clave">Escríbele pensando en que quizá lo lea él primero</mark>.</p>`,
    type: 'compose', enviaA: 'elena', para: 'Para: Elena Ruidías', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'sal', t: 'El comienzo', ops: [
        { id: 's1', t: 'Hola, Elena. Gracias por recibirme hoy, y por los limones. Dile al del pez que su dibujo sigue en el casillero.', ok: true, por: 'Quien lo lea primero va a sonreír.' },
        { id: 's2', t: 'Elena: respecto de sus inasistencias injustificadas, le comunicamos lo siguiente.', ok: false, por: 'El niño ya sabe leer esas palabras.' }] },
      { id: 'op', t: 'Lo que puede hacer', ops: [
        { id: 'o1', t: 'Tienes hasta el viernes para pensarlo. Si vuelves, es de mañana y probamos una semana. Si prefieres no volver, lo hacemos por escrito y con tus pagos completos.', ok: true, por: 'Dos caminos con la misma dignidad.' },
        { id: 'o2', t: '¡Te esperamos el lunes sí o sí! No nos falles.', ok: false, por: 'Le devuelves justo la frase que le hizo apagar el celular.' }] },
      { id: 'fal', t: 'Las faltas', ops: [
        { id: 'f1', t: 'Los días que faltaste no se pagan y tenemos que conversarlos. Eso lo vemos en persona, con calma.', ok: true, por: 'Claro, sin sorpresas y sin detalles por escrito.' },
        { id: 'f2', t: 'De las faltas no te preocupes, yo lo arreglo.', ok: false, por: 'No puedes arreglarlo sola. Y mañana don Santos falta un día y te lo recuerda.' }] },
    ],
    res: sel => { const b = ['s1', 'o1', 'f1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, cumplimiento: q === 'buena' ? 2 : 0 }, cartera: { elena: 'Responde el viernes' },
        out: q === 'riesgosa' ? 'Aparecen las dos rayitas. Luego, «en línea». Luego, nada. Elena volvió a apagar el celular.' : 'Llega primero una foto: otro pez, esta vez con sombrero. Después, un audio de la hermana, aguantándose la risa: «Dice que el viernes le contesta. Y dice mi sobrino que el del casillero era el borrador».',
        pro: { ok: 'Calidez y claridad, en el mismo mensaje.', risk: 'Puede decir que no. Si dice que no, el plan también funcionó: se fue hablando.', info: 'Avísale a Wilmer solo lo necesario: que responde el viernes.' }, kusi: [q === 'riesgosa' ? 'triste' : 'celebra', q === 'riesgosa' ? 'Lo apagó otra vez.' : '¡Un pez con sombrero!'] }; },
    rules: [[BP, 'Escribe como si pudiera leerlo su hijo. A veces lo lee.']],
    mirada: { ve: 'Ser cálida no te obligó a prometer, y ser clara no te obligó a sonar como una carta notarial. Ese equilibrio es casi todo el oficio de asistente de RR.HH. Nadie lo pone en la descripción del puesto. Guárdate un limón: mañana circula un audio.' },
  },
];

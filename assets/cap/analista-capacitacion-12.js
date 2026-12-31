// Analista de Capacitación y Desarrollo · Capítulo 12 · «La escuela de Edelmira» · Semana 3, martes.
// Hilo: un día en Cajamarca. Hay una forma de enseñar que funciona, un asesor que habla quechua, un Kevin que corrige de más y un secreto en los créditos grandes.
// Normas citadas:
// - Ley 29733, de Protección de Datos Personales: los datos de salud son sensibles y su tratamiento exige consentimiento expreso; principio de finalidad (art. 6).
//   https://www.smv.gob.pe/Uploads/Ley_29733_vigente_2025.pdf
// - Ley 26497, Orgánica del RENIEC, art. 30: el DNI no puede requisarse ni retenerse.
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=30002

export const CAP = {
  n: 12, titulo: 'La escuela de Edelmira', dia: 'Semana 3, martes', foto: 'assets/foto/mentora.webp',
  lugar: 'Agencia Cumbe · Cajamarca',
  inicio: '06:10', fin: '19:00', cierreHora: '18:45',
  apertura: 'Martes, seis de la mañana. Cajamarca está a siete grados y huele a eucalipto. Edelmira te espera con caldo verde, un cuaderno forrado y muchas ganas de saber qué quieres en realidad.', boton: 'Aceptar el caldo',
  kusi: 'Tengo la nariz helada. Pero este caldo… ¡qué caldo!',
  lead: 'Entendiste cómo se formaban los asesores de la cooperativa, viste trabajar a Wilder, frenaste a Kevin a tiempo o no, elegiste qué llevarte a Chimú y escuchaste algo que Edelmira calló durante cuatro años.',
  reflexion: '¿Quién te enseñó tu oficio sin dar una sola clase? ¿Qué hacía exactamente?',
  siguiente: { n: 13, titulo: 'Diecinueve sobre veinte', dia: 'Semana 3, miércoles' },
};

export const CARTERA = [
  { id: 'intercambio', p: 'Semana de intercambio', j: 'Edelmira · Ruth', d: 1, e: 'Primer día en campo' },
  { id: 'puestos', p: 'Respuesta sobre los puestos', j: 'Elvira', d: 1, e: '«Todavía no se decide»' },
  { id: 'prueba', p: 'Prueba de conocimientos', j: 'Víctor · Negocios', d: 0, e: 'La mandó hoy, sin avisarte' },
  { id: 'sst', p: 'Seguridad en moto', j: 'Rosario', d: 0, e: 'Hoy, El Porvenir' },
  { id: 'grandes', p: 'Créditos grandes de Cumbe', j: 'Riesgos', d: 0, e: 'En revisión' },
];

export const FUTURO = {
  metodo_visto: ['Entendiste el método de Edelmira: acompañar, callar y preguntar después.', 'Será la base de lo que propongas el viernes.'],
  kevin_aprende: ['Hablaste con Kevin a solas después de que corrigiera a Wilder.', 'Su cuaderno ya tiene tres líneas.'],
  kevin_humilla: ['Kevin corrigió a Wilder delante de la clienta y nadie dijo nada.', 'Wilder no quiere salir más con gente de Chimú.'],
  llevar_metodo: ['Elegiste llevar a Chimú las prácticas que explican la mora baja.', 'El viernes habrá que probarlas.'],
  llevar_folclor: ['Elegiste llevar a Chimú lo pintoresco, y no lo que funciona.', 'Víctor se dará cuenta.'],
  edelmira_habla: ['Edelmira llevará a Riesgos lo que sabe de los créditos grandes.', 'Tiene miedo y va igual.'],
  edelmira_expuesta: ['Contaste lo de Edelmira sin que ella estuviera lista.', 'Dejó de hablarte.'],
  edelmira_calla: ['Edelmira te contó algo grave y quedó en el aire.', 'Riesgos lo encontrará por su cuenta.'],
};

export const CHATS = {
  grupo: { n: 'Desarrollo · Chimú', sub: 'Lorena y tú', c: '#2F6B3F' },
  lorena: { n: 'Lorena Villanueva', sub: 'Jefa de Desarrollo', who: 'lorena' },
  victor: { n: 'Víctor Alvarado', sub: 'Gerente regional', who: 'victor' },
  sandra: { n: 'Sandra Rojas', sub: 'Asesora de negocios', who: 'sandra' },
  kevin: { n: 'Kevin Paredes', sub: 'Asesor · El Porvenir', c: '#3D6E8F', who: 'kevin' },
  rosario: { n: 'Rosario Ccahua', sub: 'Supervisora de SST', c: '#8A3B3B', who: 'rosario' },
  edelmira: { n: 'Edelmira Tafur', sub: 'Formadora · Cajamarca', c: '#7A5C1E', who: 'edelmira' },
};

export const WSP = [
  { chat: 'sandra', t: '06:20', de: 'Sandra', txt: 'Hoy dicto en El Porvenir a las 8 y en Chepén a las 3. El miércoles viajo para allá. Todo bajo control 💪' },
  { chat: 'victor', t: '10:45', de: 'Víctor', txt: 'Ya les mandé a los 90 una pruebita virtual, para ver su nivel. Vence mañana a las 12. De nada.' },
  { chat: 'kevin', t: '13:40', de: 'Kevin', txt: 'Van tres cosas que no sabía. Pero la cuarta no la quiero escribir porque me da vergüenza.', si: 'kevin_aprende' },
  { chat: 'kevin', t: '13:40', de: 'Kevin', txt: 'Oiga, ¿por qué el Wilder ya no quiere salir conmigo en la tarde? Si yo lo estaba ayudando.', si: 'kevin_humilla' },
  { chat: 'rosario', t: '16:30', de: 'Rosario', txt: 'Terminó la de moto. Julián vino con su yeso a contar cómo se cayó. Nadie miró el celular en una hora.' },
];

export const CORREOS = [
  { t: '10:40', de: 'Víctor Alvarado · Negocios', para: 'Asesores Cajamarca (90)', asunto: 'Prueba de conocimientos', html: '<p>Estimados: adjunto un enlace a una prueba de 20 preguntas sobre evaluación y cobranza. Vence mañana a las 12:00.</p><p>Es importante. <b>Tomaremos en cuenta los resultados.</b></p><p>V. Alvarado</p>' },
  { t: '15:20', de: 'Patricia Chu · Riesgos', para: 'Analista de Capacitación', asunto: 'Créditos grandes · consulta', html: '<p>Una consulta rápida, ya que estás allá. Encontré 11 créditos grandes aprobados sin visita ni evaluación. Suman más que toda la mora de los microcréditos.</p><p>¿Alguien te ha comentado algo? Si es así, <b>que esa persona me llame directamente</b>. No necesito que me lo cuentes tú.</p>' },
];

export const QUIZ = [
  { q: '¿Cuál es el centro del método de Edelmira?', ops: ['Un manual muy completo', 'Acompañar visitas, callar y preguntar después', 'Un examen cada mes', 'Dar premios'], ok: 1, por: 'El asesor nuevo mira treinta visitas, hace treinta con ella detrás y recién entonces va solo.' },
  { q: 'Un compañero corrige a otro delante de la clienta. ¿Qué haces?', ops: ['Nada, es aprendizaje', 'Corregirlo a él también, ahí mismo', 'Cortar con naturalidad y conversarlo después, a solas', 'Reportarlo'], ok: 2, por: 'Si corriges en público a quien corrigió en público, repites el error que quieres evitar.' },
  { q: 'Wilder anota en su cuaderno que el esposo de una clienta tiene cáncer. ¿Cuál es el problema?', ops: ['La ortografía', 'Es un dato de salud: es sensible y no debe registrarse sin consentimiento', 'Que no use la tableta', 'Ninguno'], ok: 1, por: 'La Ley 29733 da protección especial a los datos de salud.' },
  { q: 'Alguien te confía que vio irregularidades y no las reportó. ¿Cuál es tu mejor aporte?', ops: ['Guardar el secreto para siempre', 'Contarlo tú en su nombre', 'Acompañarla para que lo diga ella por el canal correcto', 'Olvidarlo'], ok: 2, por: 'La cuidas a ella y a quienes salieron perjudicados.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'b1', t: '06:40', ch: 'presencial', who: 'edelmira', titulo: 'El cuaderno forrado', banner: 'assets/foto/entrevista.webp', lugar: 'Cocina de la agencia', show: ['calidad', 'personas', 'confianza'],
    body: (n, F) => `<p>Edelmira tiene 57 años, trenza canosa y un cuaderno forrado con papel de regalo. Adentro hay noventa nombres y, al lado de cada uno, palitos contados de cinco en cinco.</p><p>${F.has('edelmira_invitada') ? '«Usted me dijo que quería aprender. A ver, pues.»' : '«Ya le ordené los papeles, señorita.» Sobre la mesa hay tres fólderes que no pediste.'} En media hora llegan los asesores. <mark class="clave">Dos preguntas</mark>.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'palitos', label: '¿Qué significan los palitos?', info: '«Treinta visitas mirando, sin hablar. Treinta hablando, conmigo atrás, y yo tampoco hablo. Después ya van solos. Hay quien necesitó cuarenta. Wilder, veintidós.»' },
      { id: 'cocina', label: '¿Qué es «mirar la cocina antes que la tienda»?', info: '«La tienda se arregla para usted. La cocina, no. Si hay fuego y huele a comida a las once, hay plata que entra todos los días. No es una regla. Es para que se fijen.»' },
      { id: 'error', label: '¿Qué hace cuando alguien se equivoca?', info: '«Me aguanto.» Se ríe. «Salimos, caminamos una cuadra y le pregunto: ¿qué viste? Casi siempre se dan cuenta solos. Si se lo digo yo, solo aprenden a tenerme miedo.»' },
      { id: 'mal', label: '¿Qué hace mal su método?', info: 'Lo piensa en serio. «Es lento. Y depende de mí. El año que me operé no entró nadie nuevo. Eso no es una escuela, ¿no? Es una señora.»' },
    ],
    res: picks => ({ q: null, fx: { calidad: 3, confianza: 2 }, flags: ['metodo_visto'], cartera: { intercambio: 'Método anotado: 30 + 30' },
      out: `${picks.includes('mal') ? '«Es una señora.» Anotas esa frase y la subrayas. Es el riesgo más claro que has oído en semanas, y lo dijo ella.' : 'Escribes rápido. Al cerrar el cuaderno, ella dice sola lo que no preguntaste: «Eso sí, si me muero, se acaba». Y te sirve más caldo.'}`,
      pro: { ok: 'Preguntaste por lo que hace, y no por lo que piensa.', risk: 'Un método que vive en una persona es frágil. Admirarlo no lo resuelve.', info: 'Pide permiso antes de fotografiar el cuaderno: tiene nombres y apuntes personales.' }, kusi: ['curioso', 'Sesenta visitas por persona… y nosotros, dos horas.'] }),
    rules: [[BP, 'Para entender un método, pregunta qué pasa el primer día, qué pasa cuando alguien falla y qué no funciona.']],
    mirada: { ve: 'Chimú da dos horas de inducción y una tableta. Edelmira da sesenta visitas. No es que ella quiera más a la gente: es que invirtió el tiempo donde ocurre el trabajo. Y se guarda la parte más difícil de enseñar, que es callarse mientras otro se equivoca.', visual: { tipo: 'flujo', pasos: ['30 visitas mirando', '30 haciendo, con ella detrás', 'Caminar una cuadra', '«¿Qué viste?»'] } },
  },
  {
    id: 'b2', t: '09:00', ch: 'presencial', who: 'wilder', titulo: 'La visita de Wilder', banner: 'assets/foto2/caminan.webp', lugar: 'Camino a Porcón', show: ['calidad', 'cumplimiento', 'etica'],
    body: () => `<p>Wilder Chilón tiene 28 años y es de Porcón. Conversa con la señora Asunta en quechua, sentado en una banquita baja, y cada tanto te resume en castellano. No saca ningún formulario hasta el minuto veinte.</p><p>Kevin toma apuntes con cara de examen. Tú también miras. <mark class="clave">Lo que hace Wilder es admirable, y no todo lo que hace está bien</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que hay que corregir, aunque funcione.',
    doc: { t: 'Observación de visita', sub: 'Asesor: Wilder Chilón · Clienta: tejidos y cuyes' },
    lines: [
      { id: 'quechua', t: 'Conversa en quechua y confirma que ella entendió la cuota y la fecha.' },
      { id: 'menos', t: 'Le dice que mejor pida menos: «con eso duerme tranquila».' },
      { id: 'dni', t: 'Se queda con el DNI original de la señora «hasta que pague la primera cuota».', bad: 'ley', why: 'Nadie puede retener un documento de identidad como garantía. Aunque todos en la zona lo hagan.' },
      { id: 'salud', t: 'Anota en su cuaderno: «esposo con cáncer, no apurar».', bad: 'ley', why: 'Quiso ser considerado. Pero la salud es un dato sensible, y ese cuaderno viaja en una moto.' },
      { id: 'recibo', t: 'Recibe S/ 40 adelantados y dice que el recibo lo trae otro día.', bad: 'bp', why: 'Sin recibo, los dos quedan desprotegidos. Y un día habrá otro asesor.' },
      { id: 'veinte', t: 'Espera veinte minutos antes de hablar de dinero.', duda: 'Es lento. También puede ser la razón de que le cuenten la verdad.' },
      { id: 'cuyes', t: 'Cuenta los cuyes con la señora y le pregunta cuántos vende en Navidad.' },
    ],
    res: ({ missLey }) => ({ out: missLey ? 'De regreso, Edelmira te pregunta qué viste. Le cuentas. «¿Y el DNI?», dice ella. Se te había pasado, y a ella le duele decirlo.' : 'Caminan una cuadra. Le preguntas a Wilder: «¿Qué viste?». Se demora. «Que me quedé con su DNI», dice, y se pone serio. «Mi papá decía que así se respeta el trato.» Da media vuelta y se lo devuelve.',
      cartera: { intercambio: 'Visita observada: fortalezas y tres correcciones' }, pro: { ok: 'Pudiste admirar y corregir a la vez.', risk: 'Es fácil enamorarse de lo tradicional y perdonarle lo que no perdonarías en tu agencia.', info: 'Lo de la salud se resuelve así: «prefiere que la visiten por la tarde». Sirve igual y no expone a nadie.' },
      kusi: missLey ? ['pensando', '¿Y ese DNI en su bolsillo?'] : ['animo', 'Se lo devolvió él solo. ¡Funciona lo de la cuadra!'] }),
    rules: [[LEY, 'Los datos de salud son sensibles: solo se tratan con consentimiento expreso (Ley 29733).'], [LEY, 'El DNI no se puede retener, tampoco como garantía (Ley 26497, art. 30).'], [BP, 'Dinero recibido, recibo entregado, en el mismo momento.']],
    mirada: { ve: 'Hay dos errores cómodos frente a una práctica distinta: despreciarla entera o aplaudirla entera. Wilder consigue en veinte minutos una confianza que Chimú no tiene con nadie, y a la vez guarda un DNI ajeno en el bolsillo. Tu oficio es separar lo uno de lo otro sin romper lo que funciona.' },
  },
  {
    id: 'b3', t: '10:30', ch: 'presencial', who: 'kevin', titulo: '«Así no se cobra»', banner: 'assets/foto2/tension.webp', lugar: 'Puerta de un taller de sombreros', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Segunda visita. Don Lizandro debe una cuota. Wilder le pregunta por la feria de mañana. Kevin no aguanta más y se mete:</p><p>«Señor, lo que pasa es que usted debe S/ 180 y hoy firmamos un acuerdo.» Y a Wilder, casi en voz alta: <mark class="clave">«Así no se cobra, hermano. Te falta técnica»</mark>. Don Lizandro mira al suelo. Wilder también.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Pedirle a don Lizandro que siga contando lo de la feria. Y después, una cuadra más allá, preguntarle a Kevin qué vio.',
        res: { q: 'buena', fx: { personas: 4, confianza: 2, calidad: 1 }, rel: { kevin: 0 }, flags: ['kevin_aprende'], cartera: { intercambio: 'Kevin tiene tres apuntes' },
          out: 'Don Lizandro cuenta que en la feria vende doce sombreros y que el jueves puede pagar. No firma nada. En la esquina, Kevin defiende su método un rato largo. Luego se calla. «Me hizo acordar a don Julio», dice. «Yo era el que gritaba.» Wilder camina adelante. Todavía no lo perdona.',
          pro: { ok: 'Cuidaste a tres personas y dejaste que Kevin llegara solo.', risk: 'No sabes si don Lizandro pagará el jueves. Anótalo y compruébalo: un método se juzga por sus resultados.', info: 'La disculpa se la debe Kevin a Wilder. No la des tú por él.' }, kusi: ['pensando', 'Hace dos semanas, a Kevin nadie lo humilló. Acuérdate.'] } },
      { id: 'b', label: 'No intervenir: son adultos, y es bueno que vean las dos formas de trabajar.',
        res: { q: 'riesgosa', fx: { personas: -4, confianza: -3 }, flags: ['kevin_humilla'], cartera: { intercambio: 'Wilder no saldrá con Chimú en la tarde' },
          out: 'Don Lizandro firma un papel que casi no lee. Kevin levanta el pulgar. A las dos, Ruth te avisa: «Wilder dice que tiene mucho trabajo. No tiene mucho trabajo».',
          pro: { ok: 'Confiaste en el grupo.', risk: 'Callaste mientras humillaban a alguien en su propia zona. Los noventa lo sabrán hoy.' }, kusi: ['triste', 'Wilder se guardó la banquita.'] } },
      { id: 'c', label: 'Cortar a Kevin ahí mismo: «Aquí vinimos a escuchar, no a dar clases».',
        res: { q: 'aceptable', fx: { personas: 1, confianza: -1 }, rel: { kevin: -1 }, flags: ['kevin_aprende'], cartera: { intercambio: 'Kevin, callado el resto del día' },
          out: 'Kevin se pone rojo hasta las orejas. Wilder levanta la vista un segundo. Tenías razón en el fondo y le hiciste a Kevin exactamente lo que él le hizo a Wilder.',
          pro: { ok: 'Protegiste a Wilder.', risk: 'Corregiste una humillación con otra. Kevin recordará eso, y no la lección.' }, kusi: ['pensando', 'Ahora hay dos mirando al suelo.'] } },
    ],
    rules: [[BP, 'La corrección se hace a solas. También la corrección a quien corrige.']],
    mirada: { ve: 'Kevin repite con Wilder lo que Nando hacía con él: exponer para que aprenda. No lo hace por malo. Es la única forma de enseñar que ha visto por más tiempo. Los equipos heredan maneras de tratar a la gente, y se cortan cuando alguien se da cuenta a mitad de la frase.', visual: { tipo: 'cambio', titulo: 'Lo que se hereda', pares: [['Nando nombra la mora en voz alta', 'Kevin aprende a gritar'], ['Tú le hablas a solas', 'Kevin aprende a cobrar'], ['Kevin corrige a Wilder en público', '¿Qué aprende Wilder?']] } },
  },
  {
    id: 'b4', t: '14:00', ch: 'sistema', who: null, titulo: 'Qué cabe en la maleta', banner: 'assets/esc/idea.webp', lugar: 'Sala de la agencia', show: ['calidad', 'tiempo'],
    body: () => `<p>Edelmira y Ruth discuten desde hace una hora, con cariño y a gritos. Edelmira quiere que Chimú aprenda todo. Ruth quiere que se tire la mitad.</p><p>Elvira solo va a probar tres cosas. <mark class="clave">¿Cuáles te llevas a Trujillo?</mark></p>`,
    type: 'pick', n: 3, prompt: 'Elige tres prácticas.', boton: 'Llevarlas', resumen: 'Te llevas',
    cols: ['Práctica de Cumbe', 'Qué podría cambiar en Chimú'],
    rows: [
      { id: 'visitas', cells: ['Visitas acompañadas antes de ir solo', 'Que un nuevo no aprenda perdiendo clientes'] },
      { id: 'cuadra', cells: ['Caminar una cuadra y preguntar «¿qué viste?»', 'Corregir sin exponer'] },
      { id: 'menos', cells: ['Ofrecer menos monto si la cuota aprieta', 'Menos atrasos en los meses flojos'] },
      { id: 'cinco', cells: ['Cinco días para aprobar', 'Más cuidado al evaluar'] },
      { id: 'caldo', cells: ['Desayuno juntos cada martes', 'Mejor ambiente'] },
      { id: 'cuaderno', cells: ['El cuaderno personal de cada asesor', 'Conocer mejor al cliente'] },
    ],
    score: { visitas: 3, cuadra: 3, menos: 3, caldo: 1, cinco: -1, cuaderno: -2 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 5 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3 }, flags: [q === 'riesgosa' ? 'llevar_folclor' : 'llevar_metodo'], cartera: { intercambio: 'Tres prácticas elegidas' },
        out: q === 'riesgosa' ? 'Ruth lee tu lista. «El cuaderno es justo lo que hay que cambiar», dice. «Ahí están la salud, las deudas y los chismes de medio Cajamarca.»' : 'Ruth lee tu lista y asiente. Edelmira pregunta por los cinco días. «Ahí tiene razón Ruth», admite, y le cuesta. «Dos eran para evaluar. Tres eran porque don Hernán no contestaba el teléfono.»',
        pro: { ok: 'Elegiste lo que explica el resultado, y no lo más vistoso.', risk: 'Funcionó aquí, con 12 créditos al mes. En Chimú puede no resistir una meta de 30.', info: 'Lo del desayuno también vale. Pero no necesitas permiso de Elvira para invitar un caldo.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'celebra', q === 'riesgosa' ? 'Ese cuaderno tiene demasiados secretos.' : '¡Don Hernán no contestaba! Tres días. Ja.'] }; },
    rules: [[BP, 'Antes de copiar una práctica, separa qué produce el resultado y qué solo lo acompaña.']],
    mirada: { ve: 'La mitad de lo que hace un equipo es método y la otra mitad es costumbre. Desde afuera se ven iguales. Ruth y Edelmira juntas los distinguen, porque una lo creó y la otra lo padeció. Si solo hubieras escuchado a una, te llevabas también los tres días de don Hernán.', visual: { tipo: 'matriz', x: 'Explica la mora baja', y: 'Se puede llevar a Chimú', cuadrantes: ['Bonito, no urgente', 'A la maleta', 'Se queda aquí', 'Hay que adaptarlo'], items: [['Acompañar', .84, .62], ['Preguntar después', .75, .9], ['Cinco días', .3, .15], ['Desayuno', .25, .85]] } },
  },
  {
    id: 'b5', t: '16:10', ch: 'presencial', who: 'edelmira', titulo: 'Los once créditos', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Patio de la agencia, después de la lluvia', show: ['etica', 'personas', 'cumplimiento'],
    body: () => `<p>Edelmira seca una banca con el mandil. No te mira. «Usted cree que esto se cayó por ser chiquitos. No.»</p><p>«Los directivos se prestaron a ellos mismos. Once créditos grandes, sin visita. Yo vi los papeles hace cuatro años. <mark class="clave">Les enseñé a noventa chicos a no aprobar nada sin ver la cocina, y me quedé callada.</mark>» Aprieta el cuaderno. «No se lo diga a nadie.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no puedes prometer silencio, porque hay gente perjudicada, y que Patricia, de Riesgos, espera la llamada de quien sepa algo. Ofrecerte a quedarte a su lado mientras llama.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, confianza: 0 }, flags: ['edelmira_habla'], cartera: { grandes: 'Edelmira llamará a Riesgos' },
          out: 'Edelmira se enoja. «Para eso le conté, para que me obligue.» Se levanta y da una vuelta entera al patio. Vuelve. «Marque usted, que yo no veo los números.» Habla doce minutos. Al colgar le tiemblan las manos y no te da las gracias.',
          pro: { ok: 'Fuiste clara con lo que podías prometer y no la dejaste sola.', risk: 'Puede tener consecuencias para ella. No le digas que no: dile que pida consejo legal.', info: 'Si alguien te cuenta un hecho grave, aclara pronto que no siempre puedes guardarlo.' }, kusi: ['triste', 'Doce minutos. Cuatro años.'] } },
      { id: 'b', label: 'Escribirle tú a Patricia esta misma tarde: es grave y Edelmira no se va a animar.',
        res: { q: 'riesgosa', fx: { etica: 0, personas: -4, confianza: -4 }, flags: ['edelmira_expuesta'], cartera: { grandes: 'Riesgos lo sabe por ti' },
          out: 'Patricia responde: «Te pedí que me llamara la persona». A las seis, alguien de Riesgos llama a Edelmira. Ella te busca con la mirada por toda la sala. No dice nada. Guarda el cuaderno en su cartera.',
          pro: { ok: 'Entendiste que no podía quedar oculto.', risk: 'Le quitaste la oportunidad de hacerlo ella. Para muchos seguirá siendo «la que calló».' }, kusi: ['triste', 'Guardó el cuaderno.'] } },
      { id: 'c', label: 'Prometerle silencio: es una mujer mayor, ya sufrió bastante y la cooperativa ya cerró.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: 1 }, flags: ['edelmira_calla'], cartera: { grandes: 'En revisión, sin testigos' },
          out: 'Te abraza. Huele a eucalipto y a humo. En el bus de regreso piensas en los socios que perdieron sus ahorros. Son dos mil cien. Alguno vive en esta misma cuadra.',
          pro: { ok: 'Fuiste compasiva con ella.', risk: 'Ahora son dos las que saben y callan.' }, kusi: ['preocupado', 'Ahora tú también lo cargas.'] } },
    ],
    rules: [[BP, 'No prometas un silencio que no puedes sostener. Acompaña a decir.']],
    mirada: { ve: 'La mejor maestra de este lugar no aplicó su propia lección cuando le tocó con sus jefes. Eso no vuelve falso lo que enseñó. Muestra que saber lo correcto y poder decirlo son dos habilidades distintas. La segunda casi nunca se enseña en ningún taller.', visual: { tipo: 'balanza', a: { t: 'Lo que enseñó', items: ['Mirar antes de aprobar', 'No apurarse', 'Decir que no'] }, b: { t: 'Lo que calló', items: ['Once créditos sin visita', 'Cuatro años', '2.100 socios'] } } },
  },
  {
    id: 'b6', t: '17:20', ch: 'presencial', who: 'wilder', titulo: 'La prueba de Víctor', banner: 'assets/foto/oficina-abierta.webp', lugar: 'Oficina de Cumbe', show: ['confianza', 'personas'],
    body: () => `<p>Wilder está frente a la computadora con la prueba abierta. Lleva cuarenta minutos en la pregunta tres. «¿Qué es <i>mitigar la exposición crediticia del segmento</i>?», te pregunta.</p><p>Es prestar menos para que no se atrase. Lo hizo esta mañana, con la señora Asunta. <mark class="clave">La prueba vence mañana y nadie te consultó sobre ella</mark>.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Explicarle qué significa, sin darle la respuesta, y contarle que tú no hiciste esa prueba y vas a preguntar para qué sirve.',
        res: { q: null, fx: { personas: 2, confianza: 2 }, out: '«¡Ah! Eso», dice Wilder, y se ríe por primera vez en el día. «¿Y por qué no lo dicen así?» Responde la tres. Le quedan diecisiete. Afuera ya oscureció.', kusi: ['pensando', 'Lo sabe hacer. No sabía cómo se llama.'] } },
      { id: 'b', label: 'Decirle que no se preocupe, que solo es para medir el nivel.',
        res: { q: null, fx: { confianza: -1 }, out: 'Wilder te muestra el correo: «Tomaremos en cuenta los resultados». Lo lee despacio, en voz alta. «¿Eso es no preocuparse?» No sabes qué contestarle.', kusi: ['preocupado', '«Tomaremos en cuenta…» ¿para qué?'] } },
    ],
    mirada: { ve: 'Una prueba también mide si hablas el idioma de quien la escribió. Wilder evalúa mejor que muchos en Chimú y se traba con tres palabras. Si el lunes alguien mira su nota sin haber visto su visita, va a concluir que no sabe. Y la nota tendrá apariencia de verdad, porque es un número.' },
  },
  {
    id: 'b7', t: '18:10', ch: 'correo', who: null, titulo: 'Lo que vi en Cajamarca', banner: 'assets/esc/escritorio.webp', show: ['calidad', 'confianza'],
    body: () => `<p>Escribes con los guantes puestos, los que venden en la esquina. Elvira pidió un reporte corto. Lorena pidió otra cosa: <mark class="clave">«Que no suene a postal turística»</mark>.</p>`,
    type: 'compose', para: 'Para: Elvira Cabanillas · Copia: Lorena, Víctor', boton: 'Enviar el reporte', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'vi', t: 'Lo que hacen bien', ops: [
        { id: 'v1', t: 'Aquí nadie sale solo a la calle antes de sesenta visitas acompañadas. En Chimú damos dos horas.', ok: true, por: 'Una práctica concreta, comparada con la nuestra.' },
        { id: 'v2', t: 'Es gente maravillosa, muy humilde y trabajadora.', ok: false, por: 'Eso es una postal. Y suena desde arriba.' }] },
      { id: 'mal', t: 'Lo que hay que corregir', ops: [
        { id: 'm1', t: 'Guardan datos de salud en cuadernos y a veces retienen el DNI. También demoran cinco días por trabas que nadie revisó.', ok: true, por: 'El elogio se cree más cuando va con lo que no funciona.' },
        { id: 'm2', t: 'Tienen algunos detalles por mejorar.', ok: false, por: '¿Cuáles? Víctor va a preguntarlo.' }] },
      { id: 'pide', t: 'Lo que pides', ops: [
        { id: 'p1', t: 'Pido que la prueba enviada hoy no se use para decidir nada hasta revisar qué mide.', ok: true, por: 'Lo dices antes de que haya resultados.' },
        { id: 'p2', t: 'Mañana comentamos el tema de la prueba.', ok: false, por: 'Mañana a las doce ya habrá noventa notas.' }] },
    ],
    res: sel => { const b = ['v1', 'm1', 'p1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -2, confianza: q === 'buena' ? 2 : 0 }, cartera: { prueba: Object.values(sel).includes('p1') ? 'Pediste que no se use todavía' : 'Vence mañana a las 12' },
        out: `Elvira contesta: «Interesante lo de las sesenta visitas». Sobre la prueba, nada. Víctor escribe aparte: ${q === 'riesgosa' ? '«Muy bonito, pero ¿qué hacen mal?».' : '«Lo del DNI lo hacían en Virú hace veinte años. Yo también». No sabes si es una burla o una confesión.'}`,
        pro: { ok: 'Comparaste con hechos y pediste algo a tiempo.', risk: 'Que Elvira no conteste sobre la prueba es una respuesta. Pregúntaselo de frente.', info: 'Cuando alguien ignora un punto de tu correo, repítelo solo, en otro correo de una línea.' }, kusi: ['curioso', 'Elvira se saltó un punto. ¿Lo viste?'] }; },
    rules: [[BP, 'Un reporte de campo dice qué hacen, qué falla y qué se decide.']],
    mirada: { ve: 'Hoy viste a tres personas que saben más de lo que muestran sus papeles: Wilder, Edelmira y, a su manera, Kevin. Capacitar empieza por ahí, por encontrar lo que la gente ya sabe. Mañana habrá una tabla con noventa notas, y va a contar otra historia.' },
  },
];

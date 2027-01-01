// Analista de Relaciones Laborales · Capítulo 11 · «El otro sindicato» · Semana 3, lunes.
// Hilo: 23 trabajadores formaron otro sindicato. Al de Lucho le quita la mayoría. El gerente, que el viernes pedía una lista, hoy quiere regalarles una oficina.
// Cifras de la historia: 430 trabajadores en el ámbito (sin dirección ni confianza); mayoría absoluta, 216. Lucho tenía 228 afiliados y queda con 205.
// Normas citadas: TUO de la Ley de Relaciones Colectivas de Trabajo (D.S. 010-2003-TR), arts. 4, 9, 12, 14, 28 y 31.
//   https://lpderecho.pe/texto-unico-ordenado-ley-relaciones-colectivas-trabajo-decreto-supremo-010-2003-tr-actualizado
//   https://mentecorporativa.com/legislacion/tuo-ley-relaciones-colectivas-ds-010-2003-tr/articulo-4

export const CAP = {
  n: 11, titulo: 'El otro sindicato', dia: 'Semana 3, lunes', foto: 'assets/foto2/tension.webp',
  lugar: 'Conservas del Pacífico · Chimbote',
  inicio: '07:20', fin: '18:40', cierreHora: '18:20',
  apertura: 'Lunes, siete y veinte. Hay dos periódicos murales en el comedor. Uno es el de siempre. El otro lo pegaron anoche con cinta de embalaje, y ya tiene un plumonazo encima.', boton: 'Entrar al comedor',
  kusi: 'Dos murales. Un solo comedor. Ay.',
  lead: 'Escuchaste a un dirigente herido sin darle la razón, frenaste un regalo que parecía amable, hiciste las cuentas que nadie había hecho y pusiste a los dos sindicatos las mismas reglas.',
  reflexion: '¿Alguna vez defendiste un derecho con fuerza y te incomodó cuando lo usó alguien que no te gustaba?',
  siguiente: { n: 12, titulo: 'Seis contratos', dia: 'Semana 3, martes' },
};

export const CARTERA = [
  { id: 'nuevo', p: 'Sindicato de Jhon', j: 'Autoridad de Trabajo', d: 0, e: 'Registro en trámite · 23 personas' },
  { id: 'lucho', p: 'Sindicato de Lucho', j: 'Lucho · doña Teodora', d: 0, e: 'Pide reunión urgente' },
  { id: 'inspeccion', p: 'Inspección de SUNAFIL', j: 'Valeria', d: 0, e: 'Respuesta esta semana' },
  { id: 'movilidad', p: 'Movilidad de madrugada', j: 'Logística', d: 4, e: 'Por poner en marcha' },
  { id: 'contratos', p: 'Contratos que vencen', j: 'Gladys · Milagros', d: 4, e: 'Seis, este viernes' },
];

export const FUTURO = {
  trato_igual: ['Diste a los dos sindicatos el mismo mural, la misma sala y las mismas reglas.', 'Ninguno quedó contento, y ninguno puede reclamar.'],
  trato_desigual: ['Aceptaste darle ventajas al sindicato nuevo.', 'Lucho ya le tomó foto a la oficina.'],
  oficina_frenada: ['Frenaste la oficina que el gerente quería regalarle a Jhon.', 'El gerente buscará otro camino.'],
  lucho_escuchado: ['Escuchaste a Lucho sin prometerle que ibas a frenar a Jhon.', 'Salió molesto, pero volverá a hablarte.'],
  lucho_complicidad: ['Le diste a entender a Lucho que la empresa no quería al otro sindicato.', 'Lo va a repetir cuando le convenga.'],
  cuentas_claras: ['Descubriste que ningún sindicato tiene la mayoría por su cuenta.', 'Cambia quién habla por los que no están afiliados.'],
  asesor_raro: ['Notaste que la carta de Jhon la redactó un abogado que no cobra.', 'Nadie ha preguntado quién le paga.'],
};

export const CHATS = {
  grupo: { n: 'Relaciones Laborales', sub: 'Arturo, Valeria y tú', c: '#0F2A3D' },
  arturo: { n: 'Dr. Arturo Benavides', sub: 'Jefe de Relaciones Laborales', who: 'arturo' },
  lucho: { n: 'Lucho Paredes', sub: 'Secretario general del sindicato', who: 'lucho' },
  jhon: { n: 'Jhon Rivas', sub: 'Sindicato de Trabajadores Jóvenes', c: '#2B6CB0', who: 'jhon' },
  gladys: { n: 'Gladys Ruiz', sub: 'Jefa de planta', who: 'gladys' },
  valeria: { n: 'Valeria Castro', sub: 'Abogada laboralista', who: 'valeria' },
  milagros: { n: 'Milagros Chero', sub: 'Asistencia y planillas', c: '#2E7D6B', who: 'milagros' },
  yenny: { n: 'Yenny Ríos', sub: 'Operaria · personal de la contratista', c: '#B0563A', who: 'yenny' },
  gerente: { n: 'Ing. Fernando Olaechea', sub: 'Gerente general', c: '#3B3B3B', who: 'olaechea' },
};

export const WSP = [
  { chat: 'lucho', t: '06:50', de: 'Lucho', txt: 'Voy a su oficina a las 7:30. Solo. Y no es para hablar del convenio.' },
  { chat: 'gerente', t: '07:10', de: 'Ing. Olaechea', txt: 'Lo estuve pensando el fin de semana. Esto del otro sindicato puede ser una oportunidad. Te veo a las 9.' },
  { chat: 'arturo', t: '08:30', de: 'Dr. Benavides', txt: 'El viernes el gerente recibió de ti una lista de nombres. Hoy vamos a tener que explicar que esa lista no se usa para nada. Hablamos.', si: 'lista_firmantes' },
  { chat: 'yenny', t: '12:20', de: 'Yenny', txt: 'Señorita, ¿yo puedo entrar al sindicato nuevo? Dicen que es para jóvenes y yo tengo 23.' },
  { chat: 'gladys', t: '16:10', de: 'Gladys', txt: 'El viernes se vencen seis contratos. Mañana te paso cuáles no van. Ya lo tengo decidido.' },
];

export const CORREOS = [
  { t: '07:15', de: 'Jhon Rivas · Sindicato de Trabajadores Jóvenes', para: 'Relaciones Laborales', asunto: 'Solicitud de facilidades', html: '<p>De nuestra consideración:</p><p>Solicitamos un espacio en el comedor para un periódico mural y una sala para reunirnos <b>en las mismas condiciones que el otro sindicato</b>, sin perjuicio de las demás facilidades que la representación empleadora tenga a bien conceder.</p><p>Asesor: Dr. Félix Arana · Chimbote</p>' },
  { t: '10:10', de: 'Milagros Chero · Planillas', para: 'Relaciones Laborales', asunto: 'Descuentos de cuota sindical', html: '<p>Para el cierre: el sindicato de Lucho tiene <b>228</b> descuentos autorizados. De los 23 del viernes, 19 ya presentaron su renuncia a la cuota. Cuatro <b>todavía no</b>.</p><p>¿Les sigo descontando? No quiero meter la pata.</p>' },
];

export const QUIZ = [
  { q: '¿Cuándo representa un sindicato a todos los trabajadores, afiliados o no?', ops: ['Siempre', 'Cuando es el más antiguo', 'Cuando afilia a la mayoría absoluta de su ámbito', 'Cuando la empresa lo reconoce'], ok: 2, por: 'TUO de la LRCT, art. 9. Sin mayoría, cada sindicato representa solo a sus afiliados, salvo que se unan y la alcancen juntos.' },
  { q: 'La empresa quiere regalarle una oficina solo al sindicato que le cae mejor. ¿Qué es?', ops: ['Un gesto amable', 'Una intervención en la vida de los sindicatos', 'Un beneficio cualquiera', 'Una obligación'], ok: 1, por: 'El art. 4 prohíbe intervenir en la creación, administración o sostenimiento de los sindicatos. Favorecer a uno también es intervenir.' },
  { q: '¿Una persona puede estar en dos sindicatos del mismo ámbito a la vez?', ops: ['Sí, en todos los que quiera', 'No: es un requisito no estar afiliada a otro del mismo ámbito', 'Solo si paga las dos cuotas', 'Solo si es dirigente'], ok: 1, por: 'TUO de la LRCT, art. 12, inciso c.' },
  { q: 'Notas que cuatro personas aparecen en los dos sindicatos. ¿Qué haces?', ops: ['Avisar al gerente para que anule el registro', 'Contarle a Lucho quiénes son', 'Consultar a cada persona, en privado, qué descuento autoriza', 'Descontarles a los dos'], ok: 2, por: 'La cuota se descuenta con autorización escrita de la persona. Decidir a qué sindicato pertenece le toca a ella.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 's1', t: '07:30', ch: 'presencial', who: 'lucho', titulo: 'Lucho, sin megáfono', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Tu oficina', show: ['confianza', 'etica', 'personas'],
    body: (n, F) => `<p>Lucho entra solo y cierra la puerta. Nunca la cierra. ${F.has('acta_firmada') ? 'El jueves firmó un acuerdo que nadie creía posible.' : 'La semana pasada se fue de la mesa con la cara larga.'} «A ese chico le enseñé a hacer un acta», dice. «Le presté mi casaca para su primera marcha.»</p><p>Se sienta. «Usted sabe cómo se hace para que un sindicato no salga. <mark class="clave">Ustedes me lo hicieron a mí en 2015.</mark> Háganselo a él.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no lo harás, por la misma razón por la que no se lo harías a él, y preguntarle qué le reclaman los que se fueron.',
        res: { q: 'buena', fx: { etica: 5, confianza: -1, personas: 2 }, rel: { lucho: -1 }, flags: ['lucho_escuchado'], cartera: { lucho: 'Molesto, pero hablando' },
          out: '«Qué fácil es ser justa desde esa silla», contesta. Se queda callado un rato largo. «Dicen que yo decido todo. Que nunca solté el micrófono.» Mira sus manos. «Once años con ese micrófono.» Se va sin despedirse. En el pasillo endereza la espalda antes de cruzarse con alguien.',
          pro: { ok: 'Le negaste lo que pedía y le abriste la pregunta que necesitaba.', risk: 'Hoy te siente del otro lado. Con dos sindicatos, alguien siempre lo va a sentir.', info: 'No comentes esta conversación con Jhon, ni como gesto de buena voluntad.' }, kusi: ['triste', 'Le prestó su casaca…'] } },
      { id: 'b', label: 'Decirle en confianza que a la empresa tampoco le conviene el otro sindicato y que tenga paciencia.',
        res: { q: 'riesgosa', fx: { etica: -5, cumplimiento: -3, confianza: 2 }, flags: ['lucho_complicidad'], cartera: { lucho: 'Cree que la empresa está con él' },
          out: 'Lucho asiente despacio. «O sea que estamos de acuerdo.» No estaban de acuerdo en nada. A las once, en la línea 2 ya se dice que Recursos Humanos no quiere a los jóvenes.',
          pro: { ok: 'Buscaste calmarlo.', risk: 'Le dijiste a un sindicato que la empresa está contra otro. Eso puede terminar en una denuncia, con tu nombre.' }, kusi: ['preocupado', 'Y ya lo sabe la línea 2.'] } },
      { id: 'c', label: 'Responder que es un asunto interno de ellos y que Relaciones Laborales no opina.',
        res: { q: 'aceptable', fx: { etica: 1, personas: -2, confianza: -2 }, flags: [], cartera: { lucho: 'Se fue sin que lo escucharan' },
          out: '«Claro. Interno.» Lucho se levanta. Es la respuesta correcta y la dijiste como se lee un cartel. Se queda con la mano en la manija, esperando que agregues algo. No agregas nada.',
          pro: { ok: 'No te metiste donde no debías.', risk: 'Neutral no quiere decir indiferente. Podías escuchar sin tomar partido.' }, kusi: ['pensando', 'Esperó un ratito en la puerta.'] } },
    ],
    rules: [[LEY, 'La libertad sindical protege también al sindicato nuevo: la empresa no puede frenar ni apoyar su formación (TUO de la LRCT, art. 4).']],
    mirada: { ve: 'Lucho pide que le hagan a otro lo que a él le dolió. Pasa mucho con quien luchó solo durante años: confunde la causa con su propio lugar en ella. No es un hipócrita. Está perdiendo algo que construyó, y lo está perdiendo a manos de alguien que él mismo formó.', visual: { tipo: 'cambio', titulo: 'El mismo hombre', pares: [['2015: «Déjennos organizarnos»', 'Hoy: «Que no los dejen»'], ['«La base decide»', '«Yo les enseñé»'], ['«Nadie nos escucha»', '¿A quién no escuchó él?']] } },
  },
  {
    id: 's2', t: '09:00', ch: 'presencial', who: 'olaechea', titulo: 'Una oficina con aire', banner: 'assets/foto/oficina-abierta.webp', lugar: 'Segundo piso, pasillo de Gerencia', show: ['etica', 'cumplimiento', 'confianza'],
    body: () => `<p>El ingeniero Olaechea está de buen humor, y eso te preocupa más que sus enojos. Te lleva a una oficina recién pintada. Tiene escritorio, computadora y aire acondicionado.</p><p>«Para los muchachos», dice bajito. «Son modernos, dialogan. El viernes me asusté, pero lo pensé bien. <mark class="clave">Si les va bien a ellos, a Lucho se le vacía la asamblea solo.</mark>» El sindicato de Lucho se reúne, hace nueve años, en un depósito de cajas.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Explicarle que favorecer a uno es intervenir en los dos, y proponer la misma regla para ambos: un mural cada uno y una sala compartida, con turnos por escrito.',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 4, confianza: -2 }, flags: ['oficina_frenada', 'trato_igual'], cartera: { nuevo: 'Mural y sala, igual que Lucho' },
          out: '«¿Ahora no puedo ser generoso?» Puede, con los dos. El ingeniero apaga el aire acondicionado con el control, despacio. «Esa oficina me costó», dice. Lo dice de una forma rara, como si hablara de otra cosa. Te quedas con esa frase todo el día.',
          pro: { ok: 'Le diste una alternativa que puede aplicar hoy.', risk: 'El gerente no renunció a la idea. Solo a la oficina.', info: 'Pon la regla por escrito y entrégala a los dos el mismo día, a la misma hora.' }, kusi: ['pensando', '«Me costó.» ¿La pintura?'] } },
      { id: 'b', label: 'Aceptar: no hay ley que prohíba prestar una oficina, y por fin alguien en Gerencia quiere dialogar con un sindicato.',
        res: { q: 'riesgosa', fx: { etica: -5, cumplimiento: -5, confianza: 3 }, flags: ['trato_desigual'], cartera: { nuevo: 'Oficina propia, con aire' },
          out: 'Jhon recibe la llave con una mezcla de orgullo y vergüenza. «¿Y los de Lucho?», pregunta. No tienes una buena respuesta. Antes del almuerzo, la foto de la oficina está en el mural viejo, con una sola palabra: «Comprados».',
          pro: { ok: 'Atendiste un pedido real de espacio.', risk: 'Le hiciste daño a quien querías ayudar: ahora Jhon parece el sindicato de la empresa.' }, kusi: ['triste', '«Comprados.» Y él preguntó por Lucho.'] } },
      { id: 'c', label: 'Pedirle que espere a que el registro salga para decidir qué facilidades dar.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, etica: 0, tiempo: -1 }, flags: ['oficina_frenada'], cartera: { nuevo: 'Pedido de facilidades, en espera' },
          out: 'El ingeniero acepta. La oficina se queda cerrada, con el aire prendido. Jhon pasa dos veces a preguntar por su correo de las 7:15. Nadie le dice por qué tiene que esperar.',
          pro: { ok: 'Ganaste tiempo.', risk: 'Una demora sin explicación también es un trato distinto. Lucho tiene su mural desde 2015.' }, kusi: ['pensando', 'Jhon ya pasó dos veces.'] } },
    ],
    rules: [[LEY, 'TUO de la LRCT, art. 4: el empleador no puede coactar la sindicalización ni intervenir en la creación, administración o sostenimiento de un sindicato.'], [BP, 'La misma facilidad para todos, por escrito y el mismo día.']],
    mirada: { ve: 'El viernes, el gerente quería la lista para frenarlos. El lunes quiere darles aire acondicionado. Parece lo contrario y es lo mismo: usar a un sindicato contra el otro. Las órdenes malas se reconocen fácil. Lo difícil es ver el problema cuando viene recién pintado.', normas: [{ ley: 'TUO de la LRCT (D.S. 010-2003-TR), art. 4', dice: 'Los empleadores deben abstenerse de intervenir en modo alguno en la creación, administración o sostenimiento de las organizaciones sindicales.', practica: 'No se puede castigar a un sindicato, y tampoco financiarlo ni premiarlo para debilitar a otro.' }] },
  },
  {
    id: 's3', t: '10:20', ch: 'documento', who: 'arturo', titulo: 'Las cuentas', banner: 'assets/esc/planilla.webp', lugar: 'Oficina del doctor', show: ['calidad', 'cumplimiento'],
    body: () => `<p>El doctor escribe en un sobre usado: «430 en el ámbito. La mitad más uno: <b>216</b>. Lucho tenía 228». Resta 23 y se queda mirando el resultado. <b>205.</b></p><p>«Once años discutiendo con él porque representaba a todos», dice. <mark class="clave">«Desde el viernes, ya no.»</mark> Te pide revisar la nota que el asistente de Gerencia preparó para los jefes.</p>`,
    type: 'flag', prompt: 'Marca lo que no es cierto o no se puede hacer.',
    doc: { t: 'Nota para jefaturas', sub: '«Nuevo escenario sindical» · borrador' },
    lines: [
      { id: 'mayoria', t: 'Hoy, ninguno de los dos sindicatos tiene por sí solo la mayoría absoluta del ámbito.' },
      { id: 'deshace', t: 'Como Lucho perdió la mayoría, lo ya pactado con él queda sin efecto.', bad: 'ley', why: 'Un acuerdo no se deshace porque cambie la lista de afiliados. Lo que cambia es a quién representa de aquí en adelante.' },
      { id: 'juntos', t: 'Si los dos sindicatos se ponen de acuerdo, juntos sí representarían a todos.' },
      { id: 'no', t: 'Los jefes pueden sugerir a su personal a cuál de los dos afiliarse.', bad: 'ley', why: 'Ni a cuál, ni a ninguno. Una sugerencia de quien firma tu renovación pesa como una orden.' },
      { id: 'cuatro', t: 'Hay cuatro trabajadores en ambas listas: informar a la Autoridad para que se anule el registro.', bad: 'bp', why: 'Ese dato lo tienes por la planilla, y sirve para descontar bien una cuota. No para atacar al sindicato. Primero se pregunta a las cuatro personas.' },
      { id: 'fuero', t: 'Los integrantes del sindicato en formación tienen fuero desde que pidieron el registro.' },
      { id: 'cuota', t: 'La cuota sindical se descuenta solo con autorización escrita del trabajador.' },
    ],
    res: ({ missLey }) => ({ flags: ['cuentas_claras'], cartera: { lucho: '205 afiliados: sin mayoría', nuevo: '23 personas, cuatro por aclarar' },
      out: missLey ? 'El doctor te devuelve la nota con una línea encerrada. «Esto lo lee un capataz y mañana tengo una denuncia.» La corriges antes del mediodía.' : 'El doctor tacha media página. Luego suma, casi sin querer: 205 más 23. <b>228.</b> «Juntos sí llegan», murmura. «Y no se pueden ni ver.» Dobla el sobre y lo guarda en el bolsillo de la camisa.',
      pro: { ok: 'Separaste un cambio real de lo que Gerencia quería que significara.', risk: 'Los no afiliados, unas 200 personas, no saben todavía que su situación cambió.', info: 'Consulta con Valeria a quién alcanza cada cláusula antes de comunicarlo.' },
      kusi: missLey ? ['pensando', 'Una línea se escapó.'] : ['curioso', 'Separados, ninguno. Juntos, todos.'] }),
    rules: [[LEY, 'TUO de la LRCT, art. 9: el sindicato con mayoría absoluta representa a todos. Varios sindicatos que juntos la alcancen también pueden hacerlo. Si no hay acuerdo, cada uno representa a sus afiliados.'], [LEY, 'Art. 12: no se puede estar afiliado a dos sindicatos del mismo ámbito.']],
    mirada: { ve: 'Una resta de dos cifras cambió la planta más que la huelga que todos temían. Mucha gente cree que la fuerza de un sindicato está en los gritos. Está en una suma. Por eso a Lucho le dolieron tanto 23 personas: con ellas se fueron las otras doscientas que no gritan.', visual: { tipo: 'balanza', a: { t: 'Separados', items: ['Lucho: 205', 'Jhon: 23', 'Cada uno, a los suyos'] }, b: { t: 'Juntos', items: ['228 de 430', 'Más de 216', 'Representan a todos'] } } },
  },
  {
    id: 's4', t: '12:10', ch: 'presencial', who: 'jhon', titulo: 'Jhon y su carpeta', banner: 'assets/foto/entrevista.webp', lugar: 'Taller de mantenimiento', show: ['confianza', 'personas'],
    body: (n, F) => `<p>Jhon se limpia la grasa de las manos antes de darte la suya. Tiene 26 años, una carpeta de plástico nueva y ojeras. ${F.has('lista_firmantes') ? '«¿Usted le dio nuestros nombres al gerente?», pregunta. Le dices que sí, y que fue un error. Agradece que no le mientas. Nada más.' : '«Usted nos recibió bien el viernes», dice. «Otros no.»'}</p><p>Cuenta que los asesora un abogado, el doctor Arana, y que no les cobra. No parece un enemigo de nadie. Parece alguien que durmió poco. <mark class="clave">Dos preguntas</mark>.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'porque', label: '¿Qué los hizo irse del otro sindicato?', info: '«Pedí tres veces que se hable de los contratos temporales. Lucho decía: “después del bono”. Yo escribía las actas. Mi punto nunca entró en ninguna.» Hace una pausa. «Y yo era el que las escribía.»' },
      { id: 'quiere', label: '¿Qué es lo primero que van a pedir?', info: '«Que dejen de renovarnos cada tres meses. Hay gente con cuatro años de “temporada”. ¿Qué temporada dura cuatro años?» Lo tiene subrayado.' },
      { id: 'asesor', label: '¿Quién los ayudó con la carta? Está muy bien escrita.', info: '«El doctor Arana. Él nos buscó, en octubre. Es un capo.» Lo dice con orgullo. Después frunce el ceño, como si fuera la primera vez que lo piensa.' },
      { id: 'lucho', label: '¿Hablaste con Lucho antes de salir?', info: 'Baja la voz. «No. Le mandé un mensaje el viernes, desde la puerta 2. Un mensaje.» Mira la carpeta. «Tiene mi casaca. O sea, yo tengo la suya.»' },
    ],
    res: picks => ({ q: 'buena', fx: { confianza: 3, personas: 2 }, flags: picks.includes('asesor') ? ['asesor_raro'] : [], cartera: { nuevo: 'Su punto: los contratos temporales' },
      out: 'Te entrega una copia de su pedido: cuatro hojas impecables, con frases que él no usa al hablar. Al despedirse te dice: «No estamos contra la empresa. Tampoco a favor». Es la mejor definición de sindicato que has oído en semanas.',
      pro: { ok: 'Lo escuchaste como a cualquier contraparte: ni como aliado ni como problema.', risk: 'Su reclamo por los contratos toca un tema que vence este viernes.', info: 'Dale las mismas vías de contacto que tiene Lucho: correo, cargo y respuesta con plazo.' }, kusi: ['curioso', '«Tenga a bien conceder.» Jhon no habla así.'] }),
    rules: [[BP, 'A una organización nueva se la conoce por lo que pide, no por lo que el otro dice de ella.']],
    mirada: { ve: 'Jhon se fue porque no lo escucharon, y se fue sin avisar, que es otra forma de no escuchar. Repitió en chico lo que criticaba. Lo interesante es su reclamo. Los temporales no tenían voz en la mesa de Lucho, y tampoco en la tuya: en tres semanas, nadie de la empresa lo había mencionado.' },
  },
  {
    id: 's5', t: '12:45', ch: 'whatsapp', who: 'yenny', titulo: '«¿Yo puedo entrar?»', banner: 'assets/foto/cafe.webp', show: ['personas', 'etica'],
    body: () => `<p>Almuerzas con el celular junto al plato. Yenny espera tu respuesta: tiene 23 años, trabaja en la línea 2 y quiere afiliarse al sindicato de los jóvenes. Su empleador, en los papeles, es Nor Pacífico.</p><p><mark class="clave">Nadie le ha preguntado nunca a qué sindicato quiere pertenecer</mark>. Y tú trabajas para la empresa.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Decirle que es su derecho organizarse, que en un sindicato de empresa suelen estar quienes trabajan para ese empleador y que lo consulte con el sindicato o con el Ministerio de Trabajo, sin contarte qué decide.',
        res: { q: null, fx: { etica: 3, personas: 1 }, out: '«¿Por qué no quiere que le cuente?», escribe. Le explicas que así nadie puede preguntarte por ella. Tarda en contestar. «O sea que me está cuidando.» Le mandas el número de orientación. Te quedas pensando en lo raro que es cuidar a alguien pidiéndole que no confíe en ti.', kusi: ['animo', '«No me cuentes.» Qué forma de cuidar.'] } },
      { id: 'b', label: 'Decirle que no puede porque es de la contratista, y que mejor no se meta en problemas.',
        res: { q: null, fx: { etica: -3, personas: -3 }, out: '«Ya, señorita. Gracias.» Dos palabras y un punto. Quizá el dato era correcto a medias. Lo de los problemas no lo era: le enseñaste a tener miedo de preguntar.', kusi: ['triste', 'Un punto final. Ese no lo usa Yenny.'] } },
    ],
    mirada: { ve: 'Cuando alguien de la empresa opina sobre afiliarse o no, su consejo pesa el doble. Aunque seas amable, sobre todo si eres amable. La mejor ayuda es decirle dónde preguntar y quedarte fuera de la respuesta.' },
  },
  {
    id: 's6', t: '15:10', ch: 'documento', who: 'valeria', titulo: 'Las mismas reglas', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Sala de reuniones', show: ['cumplimiento', 'etica', 'calidad'],
    body: () => `<p>Valeria llegó de Trujillo con la ropa arrugada del bus. «Dos sindicatos, un solo documento», dice. «Si escribes dos, uno va a ser mejor.»</p><p><mark class="clave">Arma las reglas de convivencia</mark>. Se entregan mañana a las ocho, a los dos, en el mismo minuto.</p>`,
    type: 'builder', prompt: 'Elige qué dicen las reglas.', boton: 'Cerrar el documento',
    bloques: [
      { id: 'esp', t: 'Espacios', n: 2, ops: [
        { id: 'e1', t: 'Un mural del mismo tamaño para cada sindicato, en el comedor.', ok: true, por: 'Se mide con una wincha y se acabó la discusión.' },
        { id: 'e2', t: 'Una sala con turnos fijos, publicados y con llave en vigilancia.', ok: true, por: 'Ninguno depende del humor de un jefe.' },
        { id: 'e3', t: 'Salas según la cantidad de afiliados.', ok: false, por: 'Parece justo, y deja al nuevo en el pasillo antes de empezar.' }] },
      { id: 'com', t: 'Comunicación con la empresa', n: 2, ops: [
        { id: 'c1', t: 'Todo pedido se recibe con cargo y se responde en un plazo igual para ambos.', ok: true, por: 'El trato igual se demuestra con fechas.' },
        { id: 'c2', t: 'Lo que uno le cuenta a la empresa no se comparte con el otro.', ok: true, por: 'Sin esto, todos te usarían de mensajera.' },
        { id: 'c3', t: 'Cada sindicato informará a la empresa quiénes asisten a sus reuniones.', ok: false, por: 'Eso es vigilancia, con formato de registro.' }] },
      { id: 'jef', t: 'Jefes y supervisores', n: 1, ops: [
        { id: 'j1', t: 'No opinan sobre afiliación, no preguntan y no comparan.', ok: true, por: 'Tres verbos que un capataz puede recordar.' },
        { id: 'j2', t: 'Reportan cualquier conversación sindical en horario de trabajo.', ok: false, por: 'Los convertiste en informantes.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'riesgosa' ? -3 : 3 }, flags: q === 'riesgosa' ? [] : ['trato_igual'], cartera: { nuevo: 'Reglas listas para mañana', lucho: 'Reglas listas para mañana' },
        out: q === 'riesgosa' ? 'Valeria lo lee y suspira. «¿Un registro de asistentes? ¿Para qué lo quieres?» No tienes para qué. Lo borran.' : 'Valeria lo lee en voz alta, primero como si fuera Lucho y después como si fuera Jhon. «A los dos les va a molestar lo mismo», concluye. «Eso es buena señal.»',
        pro: { ok: 'Hiciste una regla que no depende de quién te cae mejor.', risk: 'Tratar igual a los dos no los hace iguales: uno tiene 205 personas y once años de trabajo. Lucho lo va a decir.', info: 'Si alguna facilidad debe variar por tamaño, explica el criterio por escrito y aplícalo a ambos.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? '¿Registro de asistentes? Mmm.' : '¡Con wincha! Así no hay pelea.'] }; },
    rules: [[BP, 'Un solo documento, entregado a los dos en el mismo minuto.']],
    mirada: { ve: 'El ejercicio de Valeria es de lo más útil que vas a aprender aquí: leer tu propio texto con la voz de quien va a enojarse. Si solo lo lees con la tuya, siempre suena razonable.', visual: { tipo: 'flujo', pasos: ['Escribes la regla', 'La lees como Lucho', 'La lees como Jhon', 'Corriges', 'La entregas a los dos'] } },
  },
  {
    id: 's7', t: '17:40', ch: 'whatsapp', who: null, titulo: 'El mismo mensaje, dos veces', banner: 'assets/esc/reloj.webp', show: ['confianza', 'etica'],
    body: () => `<p>El doctor pide avisar hoy a los dos dirigentes de la entrega de mañana. Abres dos chats, uno al lado del otro. Con Lucho tienes tres semanas de historia. Con Jhon, un apretón de manos con grasa.</p><p><mark class="clave">Escribe un solo texto que puedas mandar a los dos sin cambiar una coma</mark>.</p>`,
    type: 'compose', para: 'Para: Lucho Paredes · y luego, igual, para Jhon Rivas', boton: 'Enviar a los dos', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué pasa mañana', ops: [
        { id: 'q1', t: 'Buenas tardes. Mañana a las 8:00 entregaremos a los dos sindicatos las mismas reglas sobre murales, sala y pedidos a la empresa.', ok: true, por: 'Los dos saben que el otro recibe lo mismo.' },
        { id: 'q2', t: 'Buenas tardes. Mañana a las 8:00 tengo algo para usted que le va a interesar.', ok: false, por: 'Suena a trato especial. Y los dos lo van a comparar.' }] },
      { id: 'como', t: 'Cómo se recibe', ops: [
        { id: 'c1', t: 'Puede leerlas con calma y mandar sus observaciones por escrito hasta el jueves. Las responderemos todas, con copia a ambos.', ok: true, por: 'Permite discrepar, a la vista de los dos.' },
        { id: 'c2', t: 'Por favor, firmarlas en el momento en señal de conformidad.', ok: false, por: 'Nadie firma bien lo que no ha leído.' }] },
      { id: 'fin', t: 'El cierre', ops: [
        { id: 'f1', t: 'Este mismo mensaje se lo estoy enviando al otro sindicato.', ok: true, por: 'Lo dices antes de que lo averigüen.' },
        { id: 'f2', t: 'Le pido discreción con el otro sindicato.', ok: false, por: 'Creas un secreto donde no había ninguno.' }] },
    ],
    res: sel => { const b = ['q1', 'c1', 'f1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 3 : q === 'aceptable' ? 0 : -3, etica: q === 'buena' ? 3 : 0 }, cartera: { lucho: 'Citado, 8:00', nuevo: 'Citado, 8:00' },
        out: q === 'buena' ? 'Jhon responde con un «gracias» y un apretón de manos. Lucho responde: «¿Lo mismo? ¿Once años y lo mismo?». No tiene razón del todo. Tampoco le falta toda.' : 'A los diez minutos los dos mensajes están juntos en una captura. Alguien los comparó. Ahora tienes que explicar una frase que no quería decir nada.',
        pro: { ok: 'Nada que ocultar, nada que comparar.', risk: 'A Lucho la igualdad le suena a borrón. Reconocer su historia no cuesta, siempre que no cambie la regla.', info: 'Guarda los dos envíos con su hora.' }, kusi: ['pensando', '«¿Once años y lo mismo?» Uf.'] }; },
    rules: [[BP, 'Escribe cada mensaje como si el otro fuera a leerlo. Lo va a leer.']],
    mirada: { ve: 'Hoy tres personas te pidieron que tomaras partido: Lucho con dolor, el gerente con una oficina y Jhon sin darse cuenta. Ser neutral no fue quedarte quieta. Te costó tres conversaciones incómodas y un documento. Mañana Gladys trae seis nombres.' },
  },
];

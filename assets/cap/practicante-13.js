// Practicante de RR.HH. · Capítulo 13 · «El turno de noche» · Semana 3, miércoles.
// Empieza a las dos de la tarde. Contiene un relato de hostigamiento sexual, contado sin detalles explícitos.
// Normas citadas:
// - Ley 27942 y su reglamento (D.S. 014-2019-MIMP, modificado por el D.S. 021-2021-MIMP), art. 29: comunicar a RR.HH. en 1 día hábil;
//   atención médica o psicológica en 1 día hábil; medidas de protección en 3 días hábiles. No hace falta que la conducta se repita ni que la víctima la rechace.
// - Ley 29783, de Seguridad y Salud en el Trabajo: prevención, salidas y emergencias también en el turno de noche.

export const CAP = {
  n: 13, titulo: 'El turno de noche', dia: 'Semana 3, miércoles', foto: 'assets/foto2/tension.webp',
  lugar: 'Hilandería Andina · Turno de 14:00 a 22:30',
  inicio: '14:00', fin: '22:50', cierreHora: '22:40',
  apertura: 'A las dos de la tarde la oficina se vacía y la planta sigue. Hoy tú te quedas. Vas a conocer a Oswaldo, que le cae bien a todo el mundo. Este capítulo trata un caso de hostigamiento sexual.', boton: 'Entrar al turno',
  kusi: 'De noche las máquinas suenan distinto. Me quedo cerquita.',
  lead: 'Revisaste un turno que nadie de la oficina había visto, conociste a un hombre encantador, escuchaste lo que Kiara no quería que contaras y te aseguraste de que volviera a casa.',
  fotoFin: 'assets/esc/camino.webp',
  reflexion: '¿Qué pensaste de Oswaldo a las cinco de la tarde? ¿Y a las nueve?',
  siguiente: { n: 14, titulo: '«Fue broma»', dia: 'Semana 3, jueves' },
};

export const CARTERA = [
  { id: 'arranque', p: 'Arranque del turno de noche', j: 'Oswaldo · Acabados', d: 0, e: '22 personas, primera noche' },
  { id: 'seguridad', p: 'Condiciones del turno', j: 'SST · Mantenimiento', d: 0, e: 'Por verificar' },
  { id: 'kiara', p: 'Kiara Apaza', j: 'RR.HH.', d: 0, e: 'Callada desde que llegó' },
  { id: 'bus', p: 'Bus de las 22:30', j: 'Producción', d: 0, e: 'Sale cuando se llena' },
];

export const FUTURO = {
  noche_revisada: ['Encontraste lo que faltaba en el turno antes de que alguien lo necesitara.', 'La salida quedó libre y el botiquín, abierto.'],
  noche_riesgo: ['El turno arrancó con riesgos sin anotar.', 'Alguien los va a encontrar.'],
  kiara_escuchada: ['Escuchaste a Kiara sin interrogarla ni prometerle silencio.', 'Sabe a quién le vas a contar y para qué.'],
  kiara_secreto: ['Le prometiste a Kiara no contarlo.', 'La ley te pide lo contrario, y ahora vas a tener que romper una promesa.'],
  kiara_confrontada: ['Oswaldo se enteró por ti.', 'Kiara lo supo antes de que terminara el turno.'],
  aviso_cuidadoso: ['Le avisaste a Carla esa misma noche, sin escribir de más.', 'El plazo empezó a correr a favor de Kiara.'],
  aviso_expuesto: ['Tu aviso circuló con más datos de los necesarios.', 'Un mensaje se reenvía en un segundo.'],
  justina_sabia: ['Justina te contó que esto viene de antes.', 'No es la primera ni la segunda.'],
  kiara_en_casa: ['Kiara llegó a su casa en el bus.', 'Oswaldo se quedó en la planta.'],
};

export const CHATS = {
  carla: { n: 'Carla Zegarra', sub: 'Jefa de RR.HH.', who: 'carla' },
  diego: { n: 'Diego Paredes', sub: 'Practicante de Contabilidad', who: 'diego' },
  hugo: { n: 'Hugo Llerena', sub: 'Mantenimiento', who: 'hugo' },
  rosa: { n: 'Rosa Huamaní', sub: 'Ex operaria · tejido', who: 'rosa' },
  justina: { n: 'Sra. Justina Mamani', sub: 'Supervisora de urdido', who: 'justina' },
};

export const WSP = [
  { chat: 'carla', t: '14:05', de: 'Carla', txt: 'Hoy eres mis ojos. Cualquier cosa rara, me llamas. A la hora que sea.' },
  { chat: 'rosa', t: '15:40', de: 'Rosa', txt: 'Señorita, ya recogí mi pago. Estaba completo, hasta una noche que yo no me acordaba 😊', si: 'salida_ordenada' },
  { chat: 'diego', t: '19:20', de: 'Diego', txt: 'Yo en mi casa con mazamorra. Tú con 22 personas y una caldera. ¿Quién ganó? 😅' },
  { chat: 'hugo', t: '20:05', de: 'Hugo', txt: 'señorita estoy en la caldera. si va al vestuario de mujeres vaya ahorita. no diga que yo le dije' },
  { chat: 'carla', t: '21:05', de: 'Carla', txt: 'Leído. Gracias por no esperar a mañana. Quédate cerca de ella y no de él. Hablamos a las 9:00.', si: 'aviso_cuidadoso' },
];

export const CORREOS = [
  { t: '14:10', de: 'Seguridad y Salud', para: 'Practicante de RR.HH.', asunto: 'Lista de verificación del turno', html: '<p>Como no hay prevencionista de noche hasta el lunes, te agradeceré llenar la lista adjunta. Es rápida: casi siempre está todo bien.</p>' },
  { t: '17:30', de: 'Don Teófilo Ccama', para: 'Oswaldo Portugal; RR.HH.', asunto: 'Primera noche', html: '<p>Oswaldo: confío en ti. Eres el único que puede levantar este turno.</p><p>T. Ccama</p>' },
];

export const QUIZ = [
  { q: 'Una trabajadora te cuenta que su jefe la hostiga y te pide que no lo digas. ¿Qué respondes?', ops: ['Le prometes guardar el secreto', 'Le dices con honestidad que debes informarlo a RR.HH., a quién y para qué', 'Le pides pruebas primero', 'Le recomiendas hablar con él'], ok: 1, por: 'Quien toma conocimiento debe comunicarlo a RR.HH. en un día hábil como máximo. Prometer silencio es prometer algo que no puedes cumplir.' },
  { q: '¿Tiene que repetirse la conducta para que sea hostigamiento sexual?', ops: ['Sí, tres veces', 'Sí, y con testigos', 'No, ni hace falta que la persona la haya rechazado', 'Solo si hay mensajes escritos'], ok: 2, por: 'La Ley 27942 no exige que se repita ni que haya un rechazo expreso.' },
  { q: '¿En cuánto tiempo debe la empresa dictar medidas de protección?', ops: ['3 días hábiles', '15 días', 'Al terminar la investigación', 'Cuando la víctima presente pruebas'], ok: 0, por: 'Tres días hábiles como máximo desde la queja o denuncia (D.S. 014-2019-MIMP, art. 29).' },
  { q: 'Al escuchar el relato de una posible víctima, ¿qué conviene evitar?', ops: ['Escuchar sin apuro', 'Preguntarle cómo estaba vestida o por qué no gritó', 'Explicarle qué sigue', 'Preguntarle si se siente segura para volver a casa'], ok: 1, por: 'Esas preguntas la culpan y no aportan nada. Investigar le toca al Comité, no a ti.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'm1', t: '14:15', ch: 'documento', who: null, titulo: '«Casi siempre está todo bien»', banner: 'assets/foto/revisa.webp', lugar: 'Nave de acabados', show: ['cumplimiento', 'calidad', 'personas'],
    body: (n, F) => `<p>${F.has('horario_doble') ? 'Estás aquí desde las 7:30 y te quedan ocho horas. Ya leíste dos veces la misma línea.' : 'Es raro llegar cuando otros se van. Dormiste hasta las ocho y te sientes culpable.'}</p><p>Recorres la nave con la lista. El supervisor anterior la llenó sin levantarse de la silla: todo dice «OK», con la misma letra. <mark class="clave">Tú sí caminas</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que debe resolverse antes de que empiece el turno.',
    doc: { t: 'Lista de verificación · Turno de noche', sub: 'Lo que ves al recorrer la nave' },
    lines: [
      { id: 'luz', t: 'Luces de emergencia: encienden las seis.' },
      { id: 'salida', t: 'Salida 2: con llave. «Se cierra de noche por los robos».', bad: 'ley', why: 'Una salida de emergencia con llave no es una salida. Se cuida con una alarma o con vigilancia, nunca con candado.' },
      { id: 'botiquin', t: 'Botiquín: completo. La llave la tiene Hugo, que a ratos está en la caldera.', bad: 'bp', why: 'Un botiquín cerrado no sirve si hay que buscar a quien tiene la llave.' },
      { id: 'agua', t: 'Agua: dos bidones llenos.' },
      { id: 'brigada', t: 'Brigadistas del turno: ninguno. Las dos personas capacitadas trabajan de día.', bad: 'ley', why: 'Cada turno necesita a alguien que sepa responder en una emergencia.' },
      { id: 'vestuario', t: 'Vestuario de mujeres: la chapa interior no cierra. «Se reportó en agosto».', bad: 'bp', why: 'Parece un arreglo menor. Es el único lugar de la planta donde una persona debería poder cerrar la puerta.' },
      { id: 'cena', t: 'Refrigerio: 45 minutos, de 18:00 a 18:45.' },
    ],
    res: ({ missLey, hitsBp }) => ({
      out: missLey ? 'Entregas la lista a las 14:50. A las cuatro, Hugo cruza la nave corriendo para probar algo y se topa con la salida 2 cerrada. Te mira. No dice nada.' : `Hugo quita el candado y cuelga la llave del botiquín en un gancho.${hitsBp > 1 ? ' «La chapa del vestuario la pedí en agosto», dice, y se le endurece la cara. «Tres veces.»' : ''} El turno empieza doce minutos tarde.`,
      flags: [missLey ? 'noche_riesgo' : 'noche_revisada'], cartera: { seguridad: missLey ? 'Con riesgos sin anotar' : 'Corregido lo urgente' },
      pro: { ok: 'Caminaste la lista en vez de llenarla.', risk: 'Un «OK» falso es peor que un espacio en blanco: nadie vuelve a mirar.', info: 'Anota desde cuándo está reportado cada problema. La fecha también es un dato.' },
      kusi: missLey ? ['preocupado', '¿Esa puerta abre?'] : ['curioso', 'Tres veces pidió esa chapa. ¿Por qué?'],
    }),
    rules: [[LEY, 'Las obligaciones de seguridad valen igual en todos los turnos (Ley 29783).'], [BP, 'Una lista de verificación se llena caminando.']],
    mirada: { ve: 'De noche, los problemas pequeños crecen porque no hay a quién llamar. Mira la lista completa y no cada línea: una puerta con llave, una chapa rota reportada tres veces, nadie que sepa qué hacer. Por separado son desperfectos. Juntos describen un lugar donde alguien puede quedarse sola.' },
  },
  {
    id: 'm2', t: '16:40', ch: 'presencial', who: 'oswaldo', titulo: 'Oswaldo', banner: 'assets/foto2/chocan-manos.webp', lugar: 'Línea de acabados', show: ['confianza', 'personas'],
    body: () => `<p>Oswaldo Portugal conoce el nombre de las veintidós. Le arregló la silla a Edith, trajo pan para todas y te consiguió un banquito sin que se lo pidieras.</p><p>«Usted es la que descubrió lo de las horas de Faustina, ¿no? Eso hay que tenerlo claro: <mark class="clave">aquí nos cuidamos entre nosotros</mark>.» La línea avanza sin que levante la voz. Es, por lejos, el mejor supervisor que has visto.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Preguntarle cómo aprendió a llevar así una línea.',
        res: { q: null, fx: { personas: 2 }, flags: ['oswaldo_simpatia'], out: '«Mi mamá fue operaria aquí. Entraba de noche y yo la esperaba en la garita.» Te lo cuenta sin adornos. Le crees, y es verdad. Mientras habla, una de las nuevas cambia de camino para no pasar por su lado. No le das importancia.', kusi: ['feliz', 'Qué buena gente… ¿no?'] } },
      { id: 'b', label: 'Agradecerle el banquito y quedarte observando la línea.',
        res: { q: null, fx: { calidad: 2 }, flags: ['oswaldo_observado'], out: 'Desde el banquito se ve todo. Las antiguas bromean con él. Las nuevas se ríen medio segundo después que las demás. Kiara no se ríe.', kusi: ['curioso', 'Medio segundo después…'] } },
    ],
    mirada: { ve: 'Quisiéramos que quien hace daño se notara: que fuera torpe, grosero o mal trabajador. Casi nunca es así. Una misma persona puede arreglar una silla, querer a su madre y hacer daño. Que te caiga bien no prueba nada, ni a favor ni en contra.' },
  },
  {
    id: 'm3', t: '18:15', ch: 'presencial', who: 'kiara', titulo: 'La mitad del pan', banner: 'assets/foto/cafe.webp', lugar: 'Comedor, turno de noche', show: ['personas', 'confianza'],
    body: () => `<p>Kiara come sola, de espaldas a la pared. Tiene la mitad del pan de Oswaldo envuelta en una servilleta, sin tocar.</p><p>La chica que hace una semana reclamó su pago con la voz temblando, pero sin callarse, <mark class="clave">hoy contesta con una palabra</mark>.</p>`,
    type: 'ask', max: 2, prompt: 'Elige cómo acercarte. Tienes tiempo para dos preguntas.',
    opts: [
      { id: 'turno', label: '¿Cómo te está yendo en este turno?', info: '«Bien.» Dobla la servilleta. «¿Se puede pedir volver al día?» Te mira por primera vez. «Sin decir por qué.»' },
      { id: 'pasa', label: 'Te noto distinta. Si quieres hablar, hoy estoy hasta las diez y media.', info: 'No contesta. Pero mira el reloj de la pared, como calculando algo.' },
      { id: 'pan', label: '¿No te gustó el pan?', info: '«No tengo hambre.» Empuja la servilleta hacia ti. «Lléveselo usted, señorita. Yo no quiero nada de él.» Y se calla de golpe.' },
      { id: 'oswaldo', label: '¿Pasó algo con Oswaldo?', info: 'Se pone de pie. «No. ¿Por qué? ¿Quién le dijo?» Guarda sus cosas. Era la pregunta correcta en el lugar equivocado: hay seis personas escuchando.' },
    ],
    res: p => ({ q: null, fx: { personas: p.includes('oswaldo') ? -1 : 3 }, flags: p.includes('pasa') ? ['puerta_abierta'] : [], cartera: { kiara: 'Quiere volver al día, sin decir por qué' },
      out: 'La sirena corta la conversación. Kiara vuelve a la línea por el camino más largo.', kusi: ['preocupado', 'Pidió volver al día «sin decir por qué».'] }),
    mirada: { ve: 'Las personas rara vez cuentan algo así cuando se les pregunta. Primero prueban: piden un cambio sin motivo, devuelven un pan. Tu tarea aquí es dejar dicho dónde y hasta qué hora vas a estar, y no acorralarla delante de otros.' },
  },
  {
    id: 'm4', t: '20:15', ch: 'presencial', who: 'kiara', titulo: 'La chapa que no cierra', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Vestuario de mujeres', show: ['personas', 'etica', 'cumplimiento'],
    body: () => `<p>Kiara está sentada en la banca con la casaca puesta y la mochila cerrada. Sostiene la puerta con el pie, porque la chapa no funciona.</p><p>Te lo cuenta en pedazos. Los mensajes a su celular desde la semana pasada. Lo que le dijo sobre su contrato, que «él decide quién se queda». Lo de hace un rato, cuando entró aquí sin tocar.</p><p>«No le diga a nadie, señorita. Es mi primer trabajo. <mark class="clave">Prométame.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que le crees, y que no puedes prometerle silencio: esta noche se lo contarás solo a Carla, para protegerla.',
        res: { q: 'buena', fx: { etica: 6, cumplimiento: 4, personas: -1 }, rel: { kiara: -1 }, flags: ['kiara_escuchada'], cartera: { kiara: 'Relato recibido. Se informa hoy' },
          out: '«Entonces no le hubiera contado.» Lo dice con rabia y tiene derecho. Te quedas sentada a su lado, sin tocarla. Pasa un rato largo. «¿Solo a la señora Carla?» «Solo a ella. Y vas a saber cada paso antes de que ocurra.» No te perdona. Pero tampoco se va.',
          pro: { ok: 'Fuiste honesta en el momento en que era más fácil mentir.', risk: 'Puede sentirse traicionada. Es el precio de no engañarla.', info: 'No le pidas que lo repita: ya lo contó una vez. Guarda sus palabras, no tus conclusiones.' }, kusi: ['triste', 'Le dolió. Y era lo honesto.'] } },
      { id: 'b', label: 'Prometérselo: si rompes su confianza ahora, no volverá a contarle nada a nadie.',
        res: { q: 'riesgosa', fx: { personas: 2, cumplimiento: -5, etica: -2 }, rel: { kiara: 1 }, flags: ['kiara_secreto'], cartera: { kiara: 'Te pidió silencio' },
          out: 'Kiara respira. Te abraza. Y tú entiendes, con su cabeza en tu hombro, que ahora eres la única persona de la empresa que lo sabe, y que mañana él vuelve a entrar a las dos.',
          pro: { ok: 'En ese momento, ella se sintió menos sola.', risk: 'Tu silencio lo protege a él. Y la norma te da un día hábil para informar.' }, kusi: ['preocupado', 'Esa promesa pesa más de lo que parece.'] } },
      { id: 'c', label: 'Ir ahora mismo a enfrentar a Oswaldo, para que sepa que alguien lo está mirando.',
        res: { q: 'riesgosa', fx: { personas: -5, etica: -2, cumplimiento: -3 }, rel: { kiara: -1 }, flags: ['kiara_confrontada'], cartera: { kiara: 'Oswaldo ya sabe que habló' },
          out: 'Oswaldo te escucha con calma, casi con pena. «Pobre chica, se confundió. Yo hablo con ella.» Cuando vuelves al vestuario, Kiara ya se enteró de que él se enteró.',
          pro: { ok: 'Tu rabia es justa.', risk: 'Le diste a él la noticia, el tiempo y la ventaja. Kiara se queda con las consecuencias.' }, kusi: ['triste', 'Ahora él sabe, y ella lo sabe…'] } },
    ],
    rules: [[LEY, 'Quien conoce un caso de hostigamiento debe comunicarlo a RR.HH. en un día hábil como máximo (D.S. 014-2019-MIMP, art. 29).'], [LEY, 'No se exige que la conducta se repita ni que la víctima la haya rechazado (Ley 27942).'], [BP, 'No prometas silencio. Promete que no habrá sorpresas.']],
    mirada: { ve: 'No eres psicóloga, investigadora ni jueza. Eres la primera persona a quien se lo contó, y eso ya es mucho. Tres cosas ayudan: creerle, no interrogarla y decirle la verdad sobre lo que viene. Es muy probable que se enoje. La confianza que se construye con una mentira se rompe justo cuando más falta hace.', visual: { tipo: 'cambio', titulo: 'Lo que se dice sin querer', pares: [['«¿Y por qué no gritaste?»', '«Gracias por contármelo»'], ['«¿Estás segura?»', '«Te creo»'], ['«Te prometo que nadie sabrá»', '«Vas a saber cada paso antes»'], ['«Tienes que denunciarlo»', '«Te explico qué puedes decidir tú»']] } },
  },
  {
    id: 'm5', t: '20:50', ch: 'whatsapp', who: null, titulo: 'Un mensaje que no se pueda reenviar', banner: 'assets/esc/alarma.webp', show: ['etica', 'cumplimiento'],
    body: (n, F) => `<p>${F.has('kiara_secreto') ? 'Aguantaste veinte minutos con la promesa. Vuelves a sentarte con Kiara y le dices que te equivocaste, que no puedes callarlo. Se tapa la cara. Después asiente.' : 'Kiara volvió a la línea, cerca de Edith. Dijo que prefería trabajar a quedarse pensando.'}</p><p>Tienes que avisarle a Carla ahora. Está cuidando a su mamá y no contesta la llamada. <mark class="clave">Le escribes sabiendo que un chat se puede reenviar</mark>.</p>`,
    type: 'compose', enviaA: 'carla', para: 'Para: Carla Zegarra', boton: 'Enviar a Carla', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué pasó', ops: [
        { id: 'q1', t: 'Carla, una trabajadora del turno me contó un caso de hostigamiento sexual. Es reciente y necesito verte o llamarte hoy.', ok: true, por: 'Dice la gravedad sin nombres ni detalles.' },
        { id: 'q2', t: 'Carla, Oswaldo se metió al vestuario con Kiara Apaza. Te mando las capturas de lo que le escribe.', ok: false, por: 'Nombres, detalles y capturas en un chat personal. Si se reenvía, no hay vuelta atrás.' },
        { id: 'q3', t: 'Carla, pasó algo un poco delicado, nada grave. Te cuento mañana.', ok: false, por: 'Lo suavizas y ella no sabrá que corre un plazo.' }] },
      { id: 'ahora', t: 'Qué pasa ahora mismo', ops: [
        { id: 'a1', t: 'Ella está acompañada y no hablará a solas con él esta noche.', ok: true, por: 'Lo primero que Carla necesita saber es si está segura.' },
        { id: 'a2', t: 'Ella no quiere hacer nada, así que supongo que no hay apuro.', ok: false, por: 'La obligación de la empresa no depende de que ella tenga fuerzas hoy.' }] },
      { id: 'pido', t: 'Qué necesitas', ops: [
        { id: 'p1', t: 'Mañana no deberían coincidir. ¿Quién puede cubrir la línea?', ok: true, por: 'Pides una protección concreta, y no que la mueva a ella.' },
        { id: 'p2', t: '¿La paso a ella al turno de día?', ok: false, por: 'Solo si ella lo pide. Moverla primero se siente como un castigo.' }] },
    ],
    res: sel => { const v = Object.values(sel), b = ['q1', 'a1', 'p1'].filter(x => v.includes(x)).length, q = v.includes('q2') ? 'riesgosa' : b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { etica: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -4, cumplimiento: q === 'riesgosa' ? -1 : 4 }, flags: [v.includes('q2') ? 'aviso_expuesto' : 'aviso_cuidadoso'], cartera: { kiara: 'Carla ya lo sabe' },
        out: q === 'buena' ? 'Dos minutos después suena el anexo. Carla habla bajito, desde el pasillo de su casa. No pregunta quién es ella. Pregunta: «¿Está bien? ¿Tú estás bien?».' : v.includes('q2') ? 'Carla llama enseguida. «Borra eso. Y dime que no se lo mandaste a nadie más.» El celular de Carla lo usa también su sobrino, para jugar.' : 'Carla te llama con preguntas. Tienes que explicarle por teléfono lo que el mensaje dejó borroso, a tres metros de la línea.',
        pro: { ok: 'Un aviso útil dice que es grave, que ella está segura y qué necesitas.', risk: 'Un chat no es un expediente. Los detalles van por escrito, mañana y al canal correcto.', info: 'Las capturas son de Kiara. Dile que no las borre y que decida ella cuándo entregarlas.' }, kusi: ['animo', 'Ya no lo cargas sola.'] }; },
    rules: [[BP, 'En un chat van la urgencia y el pedido. Los nombres y detalles, al canal reservado.']],
    mirada: { ve: 'Cuando algo te asusta, lo primero que sale es contarlo todo a quien confías. Es humano. Pero esa información no es tuya. La regla simple: escribe como si el mensaje fuera a aparecer mañana en el grupo de supervisores. Porque ya pasó una vez.' },
  },
  {
    id: 'm6', t: '21:20', ch: 'llamada', who: 'justina', titulo: '«Así es él, hijita»', banner: 'assets/foto/llamada.webp', show: ['etica', 'personas', 'confianza'],
    body: (n, F) => `<p>Llamas a la señora Justina para preguntarle, sin decir nombres, si alguna vez hubo problemas en ese vestuario. ${F.has('tema_guardado') ? 'Contesta seca: todavía está dolida por lo de Maribel.' : 'Contesta al primer timbre.'}</p><p>Hay un silencio. «Fue Oswaldo, ¿no?» Suspira. «Así es él, hijita. Con todas prueba. <mark class="clave">Una lo pone en su sitio y ya.</mark> A mí también, cuando era joven. Le tiré un cono. Nunca más.»</p><p>Lo dice casi riéndose. Es la mujer que llama a las nuevas «mis chicas».</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Preguntarle qué pasó con las que no pudieron tirarle un cono.',
        res: { q: 'buena', fx: { etica: 4, personas: 3 }, rel: { justina: 0 }, flags: ['justina_sabia'], cartera: { kiara: 'Hay antecedentes' },
          out: 'La risa se apaga. «Se fueron», dice. Oyes que apaga la televisión. «Hubo una, Nancy. Me contó. Yo le dije lo mismo que a ti. A la semana no volvió.» Se le quiebra la voz. «¿Yo hice mal, hijita?» No tienes una respuesta corta para eso.',
          pro: { ok: 'No la acusaste. Le hiciste la pregunta que ella no se había hecho.', risk: 'Acabas de abrirle a Justina una herida de años, por teléfono y de noche.', info: 'Pregúntale si estaría dispuesta a contarlo al Comité. Que lo piense: no hoy.' }, kusi: ['triste', 'Nancy. Se llamaba Nancy.'] } },
      { id: 'b', label: 'Decirle que eso es hostigamiento y que ella, como supervisora, también tenía que haberlo informado.',
        res: { q: 'aceptable', fx: { etica: 2, confianza: -3 }, rel: { justina: -1 }, cartera: { kiara: 'Justina no quiere hablar' },
          out: '«¿Ahora la culpa es mía?» Cuelga. Todo lo que dijiste era cierto. Mañana, cuando el Comité busque a alguien que recuerde, Justina no va a contestar.',
          pro: { ok: 'Nombras las cosas como son.', risk: 'Acusar a quien también lo sufrió cierra la única puerta al pasado.' }, kusi: ['pensando', 'Cierto. ¿Y era el momento?'] } },
      { id: 'c', label: 'Agradecerle y cortar: con lo que te dijo ya tienes suficiente para mañana.',
        res: { q: 'aceptable', fx: { etica: 0, personas: -1 }, cartera: { kiara: 'Hay un comentario suelto' },
          out: '«Ya, hijita. No te metas mucho, ¿ah? Él sabe defenderse.» Te quedas con el teléfono en la mano. No sabes si te cuidaba a ti o a él.',
          pro: { ok: 'No presionaste a nadie de noche.', risk: 'Se quedó sin decirte lo que casi te dice.' }, kusi: ['pensando', 'Casi te dice algo más.'] } },
    ],
    rules: [[BP, 'Quien normalizó algo puede haberlo sufrido también. Pregunta antes de acusar.']],
    mirada: { ve: 'Justina no es cómplice ni heroína. Aprendió a sobrevivir en una planta donde nadie iba a defenderla, y convirtió esa defensa en un consejo. El consejo le sirvió a ella y dejó solas a las demás. Los cambios de cultura suelen empezar así: cuando alguien que quiere a la gente descubre que su manera de cuidarla no alcanzaba.' },
  },
  {
    id: 'm7', t: '22:20', ch: 'presencial', who: 'oswaldo', titulo: 'El último asiento', banner: 'assets/esc/camino.webp', lugar: 'Portería', show: ['personas', 'cumplimiento'],
    body: () => `<p>El bus tiene nueve personas y el chofer espera a que se llene. Hace frío. Kiara está junto a la garita, abrazada a su mochila.</p><p>Oswaldo sale con las llaves del carro. «Yo voy para Cerro Colorado. La llevo, señorita, no se preocupe usted. <mark class="clave">Me queda de camino.</mark>» Lo dice delante de todos, con la misma voz con que ofreció el pan. Nadie ve nada raro. Kiara te mira.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decir en voz normal que hoy todo el turno sale en bus, subir con ellas y pedirle al chofer que arranque.',
        res: { q: 'buena', fx: { personas: 5, cumplimiento: 2, tiempo: -1 }, rel: { kiara: 1 }, flags: ['kiara_en_casa'], cartera: { bus: 'Salió con nueve, a las 22:31', kiara: 'En su casa' },
          out: 'El chofer protesta por la gasolina. Tú ya estás sentada. Oswaldo levanta la mano, amable: «Como diga RR.HH.». Kiara se sienta delante de ti y no habla en todo el camino. Al bajar, sin voltear, dice: «Chau, señorita».',
          pro: { ok: 'Una regla para todas la protegió sin señalarla.', risk: 'Mañana alguien preguntará quién autorizó un bus medio vacío. Respóndele tú.', info: 'Escribe la hora y cuántas iban: servirá para que el bus tenga horario fijo.' }, kusi: ['animo', 'Llegó a su casa. Hoy, con eso basta.'] } },
      { id: 'b', label: 'Preguntarle a Kiara, delante de él, si prefiere ir en carro o en bus: es su decisión.',
        res: { q: 'riesgosa', fx: { personas: -5 }, rel: { kiara: -1 }, cartera: { bus: 'Esperando', kiara: 'Volvió caminando' },
          out: '«En… en bus», dice Kiara, casi sin voz. Oswaldo se ríe: «¿Me tiene miedo o qué?». Se ríen dos más. El bus todavía no arranca. A los cinco minutos, Kiara se baja y se va a pie.',
          pro: { ok: 'Querías respetar su decisión.', risk: 'Decidir delante de quien te amenaza no es decidir.' }, kusi: ['triste', 'Le tocó contestar delante de él…'] } },
      { id: 'c', label: 'Pedirle un taxi con tu celular y tu plata, y ver que suba.',
        res: { q: 'aceptable', fx: { personas: 3, cumplimiento: -1 }, flags: ['kiara_en_casa'], cartera: { bus: 'Sigue sin horario', kiara: 'En su casa' },
          out: 'Veintidós soles. Kiara sube y te manda un mensaje al llegar: «ya». Te vas a tu casa tranquila y con la billetera vacía. Mañana, a la misma hora, el problema seguirá en el mismo lugar.',
          pro: { ok: 'Está segura y sin exponerse.', risk: 'Es una solución tuya y no de la empresa. No alcanza para las otras veintiuna.' }, kusi: ['pensando', 'Bien por ella. ¿Y mañana?'] } },
    ],
    rules: [[BP, 'Protege con una regla para todas, no con una pregunta que la señale.']],
    mirada: { ve: 'Todo el procedimiento que empieza mañana, con plazos y comité, no servía de nada a las 22:20 en una portería fría. Ahí solo importaba quién se subía a qué carro. Las políticas se escriben de día. A las personas se las cuida en momentos así, con una frase dicha en voz normal.', visual: { tipo: 'linea', titulo: 'Las próximas horas', hitos: [['Esta noche', 'Llega segura a su casa'], ['Mañana', 'RR.HH. ofrece atención y avisa al Comité'], ['En 3 días hábiles', 'Medidas de protección'], ['Siempre', 'Ella sabe qué sigue']] } },
  },
];

// Asistente de Selección · Capítulo 11 · «El primer día» · Semana 3, lunes · Clínica del Misti, Arequipa.
// Entran las primeras 25. Un mensaje enviado de noche citó a la persona equivocada, y no fue la asistente quien lo envió.
//
// Normas citadas:
// - Ley 29783, art. 49 d), y su Reglamento (D.S. 005-2012-TR), art. 101: exámenes médicos ocupacionales a cargo del empleador (capítulo 9).
// - Reglamento de la Ley 29783, art. 27 (capacitación centrada en el puesto) y art. 33 g) (registro de inducción y capacitación).
//   https://cdn.www.gob.pe/uploads/document/file/11144026/8948269-reglamento-ley-29783-sst.pdf
// - TUO de la Ley de Jornada, D.S. 007-2002-TR, art. 8: los turnos con horario nocturno deben ser, en lo posible, rotativos;
//   sobretasa del 35 % sobre la remuneración mínima. https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=120048
// - Ley 29733 (datos personales): el detalle médico es dato sensible (capítulo 1).

export const CAP = {
  n: 11, titulo: 'El primer día', dia: 'Semana 3, lunes', foto: 'assets/foto2/pasillo.webp', lugar: 'Clínica del Misti · Arequipa',
  inicio: '06:40', fin: '18:50', cierreHora: '18:35',
  apertura: 'Lunes, seis y cuarenta. Hay 25 nombres en tu lista y 26 personas en la puerta de Emergencia. Todas traen el uniforme planchado.', boton: 'Pasar lista',
  kusi: 'El primer día se recuerda siempre. El tuyo también, ¿no? ¡Dale!',
  lead: 'Le dijiste a alguien que no estaba en la lista, cuidaste a quien no podía entrar todavía, escuchaste a una jefa que no quería ayuda y buscaste a quien se había escondido en la escalera.',
  reflexion: 'Hoy alguien pagó por un error que no cometió. ¿A quién le correspondía decírselo?',
  siguiente: { n: 12, titulo: 'La aguja', dia: 'Semana 6, viernes' },
  rel: { doris: 0, edwin: 0, maritza: -1, rosario: 0 },
};

export const CARTERA = [
  { id: 'grupo1', p: 'Ingreso del primer grupo', j: 'Milena · RR.HH.', d: 0, e: '25 citadas para las 7' },
  { id: 'examenes', p: 'Exámenes por confirmar', j: 'Mabel · Salud Ocupacional', d: 0, e: '2 pendientes' },
  { id: 'uci', p: '12 técnicas y 4 enfermeras para la UCI', j: 'Lic. Begazo', d: 0, e: 'Reunión hoy a las 8' },
  { id: 'turnos', p: 'Rol de turnos del piso 4', j: 'Lic. Rosario', d: 0, e: 'Se publica hoy' },
];

export const FUTURO = {
  doris_verdad: ['Le dijiste a Doris que el mensaje fue un error de la clínica, sin adornarlo.', 'No te lo agradeció. Tampoco lo olvidará.'],
  doris_excusa: ['Doris se fue creyendo que ella había entendido mal.', 'Guardó el mensaje en su celular.'],
  doris_promesa: ['Le prometiste a Doris el siguiente cupo.', 'No era tuyo para prometerlo.'],
  edwin_protegido: ['Edwin tiene por escrito que su puesto lo espera.', 'Durmió, dice, por primera vez en tres días.'],
  edwin_dentro: ['Edwin entró al piso sin su examen concluido.', 'Mabel dejó constancia de que nadie le preguntó.'],
  uci_escuchada: ['Sabes por qué la jefa de UCI no confía en Selección.', 'Tiene que ver con una noche de hace dos años.'],
  angel_quedo: ['Ángel volvió al piso después de la escalera.', 'Subió solo.'],
  angel_empujado: ['Convenciste a Ángel de que no pasaba nada.', 'Sí pasaba.'],
  rol_justo: ['El rol de noches se repartió con una regla que todas pueden leer.', 'A Rosario no le hizo gracia.'],
  rol_callado: ['Viste el rol de noches y lo dejaste pasar.', 'Ofelia tampoco dijo nada.'],
  milena_dicho: ['Le dijiste a Milena que el error del mensaje no podía quedar a tu nombre.', 'Fue ella quien llamó a Doris.'],
  milena_cubierta: ['Cargaste con el error de Milena.', 'Ella lo sabe. Linares, no.'],
};

export const CHATS = {
  milena: { n: 'Milena Cáceres', sub: 'Analista de Selección', who: 'milena' },
  sor: { n: 'Sor Elena Paz', sub: 'Jefa de Enfermería', who: 'sor' },
  rosario: { n: 'Lic. Rosario Tejada', sub: 'Supervisora del piso 4', who: 'rosario' },
  so: { n: 'Mabel Zúñiga', sub: 'Salud Ocupacional', who: 'mabel' },
  doris: { n: 'Doris Quispe', sub: 'Postulante', who: 'doris' },
  yesenia: { n: 'Yesenia Apaza', sub: 'Técnica · primer grupo', who: 'yesenia' },
};

export const WSP = [
  { chat: 'milena', t: '06:42', de: 'Milena', txt: 'Llego 7:15, no me sentí bien 😣 Tú abre. La lista está en la carpeta azul.' },
  { chat: 'so', t: '06:58', de: 'Mabel', txt: 'De las dos pendientes: una ya puede. El señor Larico todavía no. Jueves, quizá. No me preguntes más, mi reina.' },
  { chat: 'yesenia', t: '10:05', de: 'Yesenia', txt: 'La doctora de la inducción habla de frente. Alguien le avisó 🙂' },
  { chat: 'rosario', t: '14:40', de: 'Lic. Rosario', txt: 'Ya colgué el rol en la estación. Si alguien se queja, que venga conmigo.' },
  { chat: 'doris', t: '18:20', de: 'Doris', txt: 'Me llamó la señorita Milena. Me dijo que fue ella. Sigo molesta, pero ya no contigo.', si: 'milena_dicho' },
];

export const CORREOS = [
  { t: '07:20', de: 'Dr. Fernando Linares', para: 'Selección', asunto: 'Primer grupo', html: '<p>Me dicen que en la puerta había una persona de más. ¿Quién mandó esas citaciones?</p><p>F. Linares</p>' },
  { t: '12:30', de: 'Lic. Maritza Begazo', para: 'Selección', cc: 'Dr. Fernando Linares', asunto: 'UCI', html: '<p>Les mando el perfil. Son nueve requisitos y no pienso quitar ninguno.</p><p>Lic. Maritza Begazo · Unidad de Cuidados Intensivos</p>' },
];

export const QUIZ = [
  { q: 'Una persona fue citada por error a su primer día. ¿Qué le dices?', ops: ['Que revise bien sus mensajes', 'Que fue un error de la empresa, con una disculpa y sin promesas que no dependen de ti', 'Que espere, por si falta alguien', 'Que entrará en el próximo grupo'], ok: 1, por: 'El error es de quien envió el mensaje. Prometer para aliviar solo cambia la fecha del segundo golpe.' },
  { q: 'Salud Ocupacional te dice «todavía no puede entrar». ¿Qué te toca saber a ti?', ops: ['El diagnóstico', 'Si puede empezar y desde cuándo', 'Qué medicinas toma', 'Nada, ni siquiera la fecha'], ok: 1, por: 'El detalle médico es un dato sensible (Ley 29733). Selección trabaja con «puede» y «desde cuándo».' },
  { q: '¿Cuándo se hace la inducción de seguridad?', ops: ['En el primer mes', 'Antes de que la persona empiece en el piso, y se deja registro', 'Cuando haya tiempo', 'Solo para quien nunca trabajó'], ok: 1, por: 'La capacitación se centra en el puesto y la inducción tiene registro obligatorio (Reglamento de la Ley 29783, arts. 27 y 33).' },
  { q: '¿Qué dice la ley sobre los turnos de noche?', ops: ['Que los hagan siempre las mismas personas', 'Que, en lo posible, los turnos sean rotativos', 'Que los hagan las más jóvenes', 'No dice nada'], ok: 1, por: 'D.S. 007-2002-TR, art. 8: los turnos que comprenden horario nocturno deben ser, en lo posible, rotativos.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'k1', t: '06:45', ch: 'presencial', who: 'doris', titulo: 'La número 26', banner: 'assets/foto2/pasillo.webp', lugar: 'Puerta de Emergencia', show: ['personas', 'etica', 'confianza'],
    body: (n, F) => `<p>Vas marcando nombres. Dora Quispe, presente. Y detrás de ella, otra mano levantada: Doris Quispe. La del miércoles. ${F.has('explicacion_honesta') ? 'La que te dijo que pensó que lo de la enfermera era obvio.' : 'La que te preguntó si fue por sus hijos.'}</p><p>Te enseña el celular. Domingo, 23:41, número de Selección: «Doris, te esperamos mañana a las 7. Trae tu uniforme». El uniforme es nuevo; todavía tiene los dobleces de la bolsa. «Pensé que alguna había renunciado», dice, y sonríe.</p><p>Tú no enviaste ese mensaje. <mark class="clave">Hay veinticinco personas mirando.</mark></p>`,
    type: 'choice', dilema: true, prompt: '¿Qué haces?',
    choices: [
      { id: 'b', label: 'Pedirle que espere en la cafetería: hay una persona que quizá no pueda entrar hoy, y a lo mejor se abre un cupo.',
        res: { q: 'riesgosa', fx: { personas: -4, confianza: -3 }, rel: { doris: -2 }, flags: ['doris_promesa'],
          out: 'Espera una hora y cuarto con el uniforme puesto. Cuando por fin le dices que no, ya le había mandado una foto a su mamá.',
          pro: { ok: 'Intentaste no humillarla en la puerta.', risk: 'Le alargaste la esperanza y le diste, sin querer, la vacante de otra persona.' },
          kusi: ['triste', 'Esa foto ya estaba enviada…'] } },
      { id: 'a', label: 'Llevarla aparte, a la sala chica, y decírselo: el mensaje era para Dora. Es un error de la clínica, no de ella. Lo sientes.',
        res: { q: 'buena', fx: { personas: 3, etica: 5 }, rel: { doris: -1 }, flags: ['doris_verdad'],
          out: 'No llora. Dobla el celular contra el pecho y pregunta cuánto cuesta un uniforme. Lo pregunta en serio: noventa soles. Le dices que la clínica se lo devuelve, y piensas que alguien va a tener que aprobar eso. «Dos veces me dijeron que no», dice en la puerta. «La segunda con uniforme.»',
          pro: { ok: 'La sacaste de la vista de todas y no la dejaste cargar con el error.', risk: 'Que hayas hecho bien no significa que ella se sienta mejor. No se lo pidas.', info: 'Lo del uniforme hay que cumplirlo hoy. Una disculpa con vuelto pendiente no es una disculpa.' },
          kusi: ['pensando', 'No siempre hay una manera linda. Hay una manera limpia.'] } },
      { id: 'c', label: 'Decirle con amabilidad que debió ser una confusión con el nombre y que revise el mensaje: su proceso cerró el miércoles.',
        res: { q: 'aceptable', fx: { personas: -3, etica: -4, tiempo: 2 }, rel: { doris: -2 }, flags: ['doris_excusa'],
          out: '«Pero dice Doris», contesta, y te lo vuelve a enseñar. Dice Doris. No sabes qué más decir y ella se va antes de que lo encuentres.',
          pro: { ok: 'Fue breve y sin escena.', risk: '«Una confusión», sin sujeto, deja la culpa flotando. Suele caerle a quien tiene menos poder.' },
          kusi: ['preocupado', 'El mensaje decía su nombre.'] } },
    ],
    rules: [[BP, 'Antes de citar: verifica nombre completo y DNI, no solo el nombre de pila.']],
    mirada: { ve: 'En una lista del sur puede haber cuatro Quispe y tres Mamani. Los homónimos no son mala suerte: son un riesgo conocido. Se controla con dos datos, nunca con uno. Y con no mandar citaciones a las 23:41 de un domingo.', visual: { tipo: 'cambio', titulo: 'Citar sin equivocarse', pares: [['Buscar «Quispe D.» en los chats', 'Nombre completo y DNI, desde la lista final'], ['Mensaje suelto, de noche', 'Envío único, revisado por dos personas'], ['Nadie confirma', 'Cada persona responde «voy»']] } },
  },
  {
    id: 'k2', t: '07:10', ch: 'presencial', who: 'edwin', titulo: 'Todavía no', banner: 'assets/3d/scenes/hospital.webp', lugar: 'Pasillo de Admisión', show: ['cumplimiento', 'personas', 'confianza'],
    body: () => `<p>Edwin Larico, 41 años. Doce conduciendo la ambulancia de un distrito de Camaná y, de noche, estudiando. Es el único del grupo que lleva su propio tensiómetro.</p><p>Mabel dijo que no puede entrar hasta el jueves, y que no preguntes más. Edwin sí pregunta: «<mark class="clave">¿Qué tengo?</mark>». Y enseguida, más bajo: «Yo ya renuncié allá, señorita. El viernes entregué las llaves».</p><p>Linares pasa con su café, oye la mitad y resuelve la otra mitad: «Que entre y no toque pacientes. Asunto arreglado».</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'c', label: 'Aceptar lo de Linares: que entre a la inducción y a ordenar material, sin pacientes. Así cobra desde hoy.',
        res: { q: 'riesgosa', fx: { cumplimiento: -6, personas: 1, confianza: -1 }, rel: { edwin: 1 }, flags: ['edwin_dentro'], cartera: { examenes: 'Larico entró sin examen concluido' },
          out: 'Edwin te aprieta la mano con las dos suyas. A las nueve, Mabel lo ve en el almacén del piso 4. No te grita. Escribe un correo de dos líneas, con copia, y no te vuelve a decir «mi reina» en todo el día.',
          pro: { ok: 'Pensaste en su sueldo, que es lo que a él le quita el sueño.', risk: 'Pasaste por encima de la única persona que sabía por qué no debía entrar.' },
          kusi: ['preocupado', 'Mabel dijo «todavía no». No dijo «más o menos».'] } },
      { id: 'a', label: 'Decirle que no sabes qué tiene, porque es reservado y se lo dirá Mabel a él. Y darle hoy, por escrito, que el puesto es suyo cuando ella confirme.',
        res: { q: 'buena', fx: { cumplimiento: 5, personas: 4, tiempo: -2 }, rel: { edwin: 1 }, flags: ['edwin_protegido'], cartera: { examenes: 'Larico: jueves, con carta de reserva' },
          out: 'Lo acompañas a Salud Ocupacional. A Linares le dices que son tres días y que lo firma Mabel, no tú. Resopla y firma la carta. Edwin la lee dos veces, la dobla en cuatro y la guarda con el tensiómetro. Son tres días sin sueldo. Eso no lo arregla la carta, y los dos lo saben.',
          pro: { ok: 'Separaste lo que te toca de lo que no, y le quitaste el miedo más grande: que se olviden de él.', risk: 'Tres días sin cobrar, después de renunciar, pesan. Si hay un adelanto o un apoyo posible, este es el momento de preguntarlo.', info: 'Aprende para la próxima: nadie debería renunciar antes de tener el examen concluido. Díselo a la persona al hacer la oferta.' },
          kusi: ['animo', 'Una hoja firmada también abriga.'] } },
      { id: 'b', label: 'Llamar a Mabel delante de él y pedirle que explique: es su cuerpo, tiene derecho a saberlo.',
        res: { q: 'aceptable', fx: { cumplimiento: -2, personas: 1, confianza: -2 },
          out: '«En el pasillo, no», dice Mabel, y corta. Tiene razón, y tú también tenías un poco. Edwin tiene derecho a saberlo. El resto del pasillo, no.',
          pro: { ok: 'Es cierto que la persona tiene derecho a conocer sus propios resultados.', risk: 'Un altavoz en Admisión convierte un derecho en un chisme.' },
          kusi: ['pensando', 'El derecho era de él. No del pasillo.'] } },
    ],
    rules: [[LEY, 'Reglamento de la Ley 29783, art. 101: los exámenes médicos ocupacionales están a cargo del empleador.'], [LEY, 'Ley 29733: el detalle médico es un dato sensible.']],
    mirada: { ve: 'Al final de tu checklist hay un agujero que hoy tiene nombre: le dijiste a la gente «estás dentro» antes de que el examen terminara, y Edwin entregó las llaves. El orden correcto se le explica a la persona, no solo a la hoja.' },
  },
  {
    id: 'k3', t: '08:05', ch: 'presencial', who: 'maritza', titulo: 'Nueve requisitos', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Unidad de Cuidados Intensivos, antesala', show: ['calidad', 'confianza'],
    body: (n, F) => `<p>La Lic. Maritza Begazo no se sienta. Detrás del vidrio, seis camas y un sonido que no para.</p><p>«Doce técnicas con dos años de UCI. En Arequipa no hay doce. ${F.has('uci_apurada') ? 'Y encima el doctor me dice que ustedes van a cambiarle una palabra al aviso del piso 4.' : 'Y el doctor me dice que ustedes son rápidas.'}» Lo de «rápidas» no suena a elogio. «A mí me las traen y yo las devuelvo. Así nos ahorramos el trámite.»</p><p><mark class="clave">Puedes preguntarle dos cosas antes de que suene algo</mark>.</p>`,
    type: 'ask', max: 2, prompt: 'Elige dos preguntas.',
    opts: [
      { id: 'devolvio', label: '¿Qué pasó con las últimas que devolvió?', info: 'Mira el vidrio. «Una apagó una alarma. No la atendió: la apagó, porque sonaba mucho. Hace dos años, un domingo. El paciente está bien.» Se acomoda la credencial, que ya estaba derecha. «Yo la había aceptado cansada, porque me faltaba gente.»' },
      { id: 'primer', label: '¿Qué se aprende aquí y qué hay que traer sabido?', info: 'Va a decir que todo. Se detiene. «Los equipos se aprenden. En un mes, si quieren. Lo que no se aprende es preguntar cuando no sabes. O sí se aprende, no sé. Yo aprendí a golpes.»' },
      { id: 'nueve', label: 'De los nueve requisitos, ¿cuáles tenía usted cuando entró a UCI?', info: 'Silencio. La técnica que está anotando presiones deja de anotar. «Dos», dice Begazo. «Y me tuvieron paciencia.» No le ha gustado la pregunta. Tampoco se va.' },
      { id: 'cuantos', label: '¿Para qué fecha las necesita?', info: '«Para ayer.» Saca una hoja: abrirán las camas de dos en dos. No son doce en un mes; son cuatro cada tres semanas. Linares no lo había dicho. O no lo sabía.' },
    ],
    res: picks => ({
      q: null, fx: { calidad: 3, confianza: picks.includes('nueve') ? 1 : 2 }, rel: { maritza: picks.includes('devolvio') || picks.includes('primer') ? 1 : 0 },
      flags: picks.includes('devolvio') || picks.includes('primer') ? ['uci_escuchada'] : [], cartera: { uci: 'Perfil en conversación con la Lic. Begazo' },
      out: 'Suena algo. No corre: camina muy rápido. Desde adentro te dice, sin volverse: «El correo se lo mando igual. Con los nueve».',
      kusi: ['curioso', 'Pide lo imposible para que nadie más le falle.'],
    }),
    mirada: { ve: 'Un perfil imposible casi siempre cuenta una historia. Nadie pide nueve requisitos por capricho: los pide para no volver a sentir lo que sintió una vez. Mientras no conozcas esa historia, vas a pelear con la lista. Cuando la conozcas, puedes conversar sobre el miedo.', visual: { tipo: 'matriz', x: 'Difícil de enseñar', y: 'Indispensable el primer día', cuadrantes: ['Se enseña antes de empezar', 'Se exige', 'Se enseña después', 'Se conversa'], items: [['Avisar y preguntar', .85, .92], ['Título verificado', .9, .8], ['Cómo suena cada alarma', .3, .75], ['Marca de los equipos', .15, .3], ['Dos años de UCI', .7, .35]] } },
  },
  {
    id: 'k4', t: '10:30', ch: 'documento', who: null, titulo: 'El programa', banner: 'assets/foto/capacitacion.webp', lugar: 'Auditorio, última fila', show: ['cumplimiento', 'calidad', 'personas'],
    body: () => `<p>Veinticuatro personas en el auditorio. Ofelia toma apuntes en un cuaderno escolar; a su lado, una chica de veintidós años le copia las siglas.</p><p>El programa de inducción es del año pasado. Lo hizo Milena. <mark class="clave">Queda una hora para cambiar lo que no funciona</mark> antes de que llegue el grupo del miércoles.</p>`,
    type: 'flag', prompt: 'Marca lo que cambiarías. Si algo te hace dudar, márcalo también.',
    doc: { t: 'Programa de inducción · personal de enfermería', sub: 'Versión 2025 · preparado por M. Cáceres' },
    lines: [
      { id: 'cargo', t: '08:30 · Firma del cargo «Recibí inducción completa» (se firma al llegar, para no olvidarlo).', bad: LEY, why: 'Firman haber recibido algo que todavía no ocurre. El registro de inducción tiene que decir la verdad.' },
      { id: 'bio', t: '09:00 · Riesgo biológico: agujas, guantes, qué hacer si te pinchas y a quién llamar a cualquier hora.' },
      { id: 'video', t: '10:00 · Video institucional (38 minutos, sin subtítulos).', bad: BP, why: 'Yesenia se lo pierde entero. Y, siendo sinceras, las otras veintitrés también.' },
      { id: 'gest', t: '11:00 · Que levanten la mano las que estén embarazadas, para asignarles área.', bad: LEY, why: 'Nadie tiene que contarlo en un auditorio. Se informa por un canal reservado, cuando ella quiera.' },
      { id: 'padrino', t: '11:30 · Cada persona conoce a la técnica con experiencia que la acompaña el primer mes.' },
      { id: 'org', t: '12:00 · Organigrama completo de la clínica (54 cajas).', duda: 'No es un error. Pero el primer día nadie necesita 54 cajas; necesita tres nombres y tres anexos.' },
    ],
    res: ({ missLey, hitsBp }) => ({
      q: missLey ? 'riesgosa' : hitsBp ? 'buena' : 'aceptable',
      fx: { cumplimiento: missLey ? -5 : 5, calidad: hitsBp ? 3 : 0, personas: missLey ? -1 : 3 }, flags: missLey ? [] : ['induccion_real'],
      out: missLey ? 'Mejoras un par de cosas. Una de las que no viste vuelve a pasar el miércoles, delante de veinte personas.' : 'Milena, pálida, mira tus tachones. «Ese programa lo hice yo.» Lo lee otra vez. «Lo de levantar la mano… ¿yo escribí eso?» Lo borra ella misma, con más fuerza de la necesaria.',
      pro: { ok: 'El registro dirá lo que pasó y lo que pasó servirá.', risk: 'Corregir el trabajo de tu jefa sin decirle primero también se nota.', info: 'Tres nombres, tres anexos y qué hacer si te pinchas. Si solo recuerdan eso, el día valió.' },
      kusi: missLey ? ['preocupado', 'Falta algo que no debería estar ahí.'] : ['animo', 'Lo de las agujas, que se quede bien grande.'],
    }),
    rules: [[LEY, 'Reglamento de la Ley 29783, arts. 27 y 33 g): capacitación centrada en el puesto y registro de inducción.'], [LEY, 'Ley 29733: el embarazo y la salud no se declaran en público.']],
    mirada: { ve: 'La inducción es el momento en que más gente está dispuesta a escucharte y el que más se desperdicia. La gente no recuerda la misión y la visión. Recuerda si alguien le dijo dónde está el baño y a quién llamar cuando se equivoque.' },
  },
  {
    id: 'k5', t: '13:20', ch: 'presencial', who: 'angel', titulo: 'La escalera de servicio', banner: 'assets/esc/escalera.webp', lugar: 'Entre el piso 3 y el 4', show: ['personas', 'etica', 'confianza'],
    body: () => `<p>Ángel no está en el almuerzo. Lo encuentras sentado en la escalera, con la credencial en la mano.</p><p>En su recorrido, un paciente le pidió agua. Se la dio. Estaba en ayunas para una cirugía. No llegó a beber: Rosario le quitó el vaso y le dijo, delante de la familia, <mark class="clave">«aquí no hay segundas»</mark>.</p><p>«Mejor me voy ahora», dice. «Antes de hacer algo de verdad.» Las manos le tiemblan. Las mira como si fueran de otro.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Sentarte un escalón más abajo. Preguntarle qué haría mañana si otro paciente le pide agua. Y después dejar que decida.',
        res: { q: 'buena', fx: { personas: 5, etica: 3, tiempo: -2 }, rel: { angel: 1 }, flags: ['angel_quedo'],
          out: '«Miraría el letrero de la cama. Y si no hay, preguntaría.» Lo dice sin pensar, y se da cuenta de que lo dijo. Se queda un rato más. Cuando te levantas, él no se levanta contigo. Sube solo, seis minutos después; lo sabes porque miraste el reloj.',
          pro: { ok: 'No negaste el error ni lo hiciste más grande. Le devolviste la decisión.', risk: 'Podía haber dicho que se iba. Eso también habría sido una respuesta válida.', info: 'Lo que pasó con Rosario hay que hablarlo con Rosario, no con él.' },
          kusi: ['feliz', 'Subió solo. Eso cuenta doble.'] } },
      { id: 'b', label: 'Decirle que no pasó nada, que a todos les pasa y que Rosario es así con todo el mundo.',
        res: { q: 'aceptable', fx: { personas: 1, calidad: -3 }, flags: ['angel_empujado'],
          out: 'Asiente. Se pone la credencial, te da las gracias y sube. Pero sí pasó algo: un paciente casi pierde su cirugía. Ángel lo sabe, y ahora sabe también que contigo no se puede hablar de eso.',
          pro: { ok: 'Lo calmaste y volvió a trabajar.', risk: 'Consolar negando enseña a esconder. En una clínica, eso tarda poco en costar caro.' },
          kusi: ['pensando', '«No pasó nada» no es lo mismo que «no se acabó todo».'] } },
      { id: 'c', label: 'Llevarlo donde Rosario para que ella se disculpe por habérselo dicho delante de la familia.',
        res: { q: 'riesgosa', fx: { personas: -3, confianza: -2 }, rel: { rosario: -1, angel: -1 },
          out: '«Si tenía el vaso en la mano, ¿qué quería, que se lo pida por favor?» Rosario tiene algo de razón y lo dice muy alto. Ángel mira el piso. Ahora es el que fue a quejarse el primer día.',
          pro: { ok: 'Corregir a alguien delante de la familia no estuvo bien, y lo viste.', risk: 'Lo hiciste sin preguntarle a él si quería. Tu justicia le salió cara.' },
          kusi: ['preocupado', '¿Le preguntaste si quería ir?'] } },
    ],
    mirada: { ve: 'Rosario hizo bien en quitar el vaso y mal en la frase. Ángel hizo mal en dar agua y bien en asustarse. Casi nada de lo que pasa el primer día cabe en «bueno» o «malo». Lo que sí puedes cuidar es que la próxima vez pregunte, en lugar de esconderse.' },
  },
  {
    id: 'k6', t: '15:10', ch: 'whatsapp', who: 'rosario', titulo: 'El rol de noches', banner: 'assets/esc/planilla.webp', lugar: 'Estación de Enfermería, piso 4', show: ['etica', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>El rol está pegado con esparadrapo. Ofelia tiene once noches en el mes. Yesenia, diez. Una tal Fabiola Tejada, dos. Rosario se apellida Tejada.</p><p>${F.has('rosario_aliada') ? 'Rosario entrevistó contigo en el cambio de turno cuando nadie más quiso. Se quedó gratis tres tardes.' : 'Rosario lleva dieciséis años en el piso y nadie le ha revisado nunca un rol.'} No es tu área. <mark class="clave">Pero tú les dijiste a todas «turnos rotativos»</mark>.</p>`,
    type: 'compose', enviaA: 'rosario', para: 'Para: Lic. Rosario Tejada', boton: 'Enviar', prompt: 'Arma el mensaje. También puedes decidir no decir gran cosa.',
    slots: [
      { id: 'abre', t: 'Cómo empiezas', ops: [
        { id: 'a2', t: 'Licenciada, vi que su sobrina casi no tiene noches 👀', ok: false, por: 'Puede ser cierto. Y ya perdiste la conversación en la primera línea.' },
        { id: 'a1', t: 'Licenciada, gracias por el rol. Le escribo porque yo les ofrecí turnos rotativos a las 25 y quiero cumplirles.', ok: true, por: 'Hablas de tu promesa, no de su apellido.' },
        { id: 'a3', t: 'Licenciada, ¡qué rápido salió el rol! 👏', ok: null, por: 'Amable. Todavía no has dicho nada.' },
      ] },
      { id: 'dato', t: 'El dato', ops: [
        { id: 'd1', t: 'Hay quien tiene once noches y quien tiene dos.', ok: true, por: 'Números. Ella sabrá de quién hablas.' },
        { id: 'd2', t: 'Algunas chicas se están quejando.', ok: false, por: 'No es verdad: nadie se quejó. Y ahora Rosario va a buscar quién fue.' },
      ] },
      { id: 'pide', t: 'Lo que propones', ops: [
        { id: 'p1', t: '¿Le ayudo a armar una regla? Un máximo de noches por persona, igual para todas, y los cambios escritos.', ok: true, por: 'Te ofreces a hacer la parte aburrida.' },
        { id: 'p2', t: 'Tiene que rehacerlo antes de las 5.', ok: false, por: 'No eres su jefa, y ella lo tiene presente.' },
        { id: 'p3', t: 'Solo quería comentárselo.', ok: null, por: 'Una frase que sirve para no pedir nada.' },
      ] },
    ],
    res: sel => {
      const v = Object.values(sel), mal = ['a2', 'd2', 'p2'].filter(x => v.includes(x)).length, bien = ['a1', 'd1', 'p1'].filter(x => v.includes(x)).length;
      const q = mal ? 'riesgosa' : bien === 3 ? 'buena' : 'aceptable';
      return {
        q, fx: { etica: q === 'buena' ? 5 : q === 'aceptable' ? -1 : 1, confianza: q === 'riesgosa' ? -4 : 1, cumplimiento: q === 'buena' ? 3 : 0 }, rel: { rosario: q === 'riesgosa' ? -1 : 0 },
        flags: [q === 'buena' ? 'rol_justo' : 'rol_callado'], cartera: { turnos: q === 'buena' ? 'Máximo de noches por persona' : 'Publicado sin cambios' },
        out: q === 'buena' ? 'Dos tics azules durante cuarenta minutos. Después: «Fabiola cuida a mi hermana, que está en diálisis. Por eso». Y al rato: «Pero tiene razón, no lo escribí en ningún lado. Venga a las 5». Quedan en siete noches como máximo. Fabiola también pide la suya por escrito.' : q === 'riesgosa' ? 'Te llama en vez de escribir. No la dejas hablar bien, ella tampoco a ti. Al colgar, te enteras por otra que Fabiola cuida a una mujer en diálisis. El rol se queda como estaba.' : 'Responde con un pulgar. El rol se queda como estaba. Ofelia, cuando la cruzas, te dice que todo bien, señorita, que ella se organiza.',
        pro: { ok: 'Pediste una regla en lugar de un culpable.', risk: 'Había una razón detrás, y ninguna forma de saberla mirando la hoja.', info: 'Un favor con motivo sigue siendo un favor si nadie más sabe que se puede pedir.' },
        kusi: [q === 'buena' ? 'animo' : q === 'riesgosa' ? 'preocupado' : 'pensando', q === 'buena' ? 'Tenía un motivo. Y faltaba una regla. Las dos cosas.' : q === 'riesgosa' ? 'Entraste por el apellido…' : 'Ofelia dice «todo bien». Ajá.'],
      };
    },
    rules: [[LEY, 'D.S. 007-2002-TR, art. 8: los turnos que comprenden horario nocturno deben ser, en lo posible, rotativos.']],
    mirada: { ve: 'Cuando un reparto parece injusto, a veces hay un abuso y a veces una historia que nadie contó. La pregunta útil sirve para los dos casos: «¿cuál es la regla?». Si no hay regla, da igual que el motivo fuera noble: las otras veintitrés están adivinando.' },
  },
  {
    id: 'k7', t: '17:50', ch: 'presencial', who: 'milena', titulo: 'Quién lo mandó', banner: 'assets/foto/cafe.webp', lugar: 'Oficina de Selección', show: ['etica', 'confianza', 'personas'],
    body: (n, F) => `<p>Linares ha preguntado dos veces quién envió las citaciones. Milena cierra la puerta. Ha comido galletas de agua todo el día.</p><p>«Fui yo. Anoche, en la cama, con un ojo cerrado. Busqué “Quispe D” y le di a la primera.» Se frota la cara. «Mi contrato se renueva en unos meses y ya me la tiene jurada por los 58. ${F.has('doris_verdad') ? 'Tú ya hablaste con ella, y lo hiciste bien.' : ''} <mark class="clave">¿Podemos decirle que fue Selección, así, en general?</mark>»</p><p>En Selección son dos.</p>`,
    type: 'choice', dilema: true, prompt: '¿Qué le contestas?',
    choices: [
      { id: 'b', label: 'Que sí, y que si pregunta más, fuiste tú: estás en tu tercera semana, a ti te lo van a perdonar.',
        res: { q: 'aceptable', fx: { confianza: 2, etica: -4 }, rel: { milena: 1 }, flags: ['milena_cubierta'],
          out: 'Te abraza. Linares contesta «Que no se repita», y a partir de ese día te copia en los correos con su nombre completo en el asunto. Milena te trae el desayuno tres mañanas seguidas. Ninguna de las dos lo comenta.',
          pro: { ok: 'Fuiste generosa con alguien que lo ha sido contigo.', risk: 'Un error que cambia de dueño no se corrige. Y ahora hay un secreto entre las dos.' },
          kusi: ['pensando', 'La quieres cuidar. ¿Quién la cuida de sí misma?'] } },
      { id: 'a', label: 'Que no vas a decir su nombre, pero tampoco el tuyo. Que se lo diga ella a Linares, con la solución al lado. Y que llame a Doris.',
        res: { q: 'buena', fx: { etica: 6, confianza: 1, personas: 2 }, rel: { milena: -1 }, flags: ['milena_dicho'],
          out: 'No le gusta. Se queda mirando el teclado. «Me enseñas lo que yo te enseñé, qué pesada», dice, y no se ríe. Pero a las seis la oyes por la puerta: «Doris, soy Milena. Fui yo la que te escribió». Después, un silencio largo.',
          pro: { ok: 'No la delataste ni la cubriste. Es la opción más incómoda de las tres.', risk: 'Hoy se va a ir a casa un poco enojada contigo.', info: 'La solución al lado: lista final única, doble revisión y nada de citaciones después de las ocho.' },
          kusi: ['animo', 'Se enojó. Y llamó.'] } },
      { id: 'c', label: 'Que lo sientes, pero que Linares lo preguntó por escrito y tú le vas a responder la verdad hoy mismo.',
        res: { q: 'aceptable', fx: { etica: 2, confianza: -5, personas: -2 }, rel: { milena: -2 },
          out: 'Le respondes a las 17:58. Es verdad cada palabra. Milena se entera por la copia. «Podías haberme dado hasta mañana», te dice. También es verdad.',
          pro: { ok: 'No mentiste ni cargaste con lo ajeno.', risk: 'Tenías la razón y dos minutos para dejar que ella la dijera primero.' },
          kusi: ['triste', 'Era verdad. Faltó una puerta.'] } },
    ],
    mirada: { ve: 'Milena te enseñó que nadie debe enterarse por un silencio. Hoy te pidió uno. No es una hipócrita: es una buena profesional con miedo a fin de mes. Vas a trabajar toda la vida con gente así. Y habrá días en que esa gente seas tú.', visual: { tipo: 'balanza', a: { t: 'Cubrirla', items: ['Le evitas un mal rato', 'El error no se corrige', 'Quedan dos versiones'] }, b: { t: 'Que lo diga ella', items: ['Hoy se enoja', 'Doris recibe una disculpa con nombre', 'Se arregla el envío'] } } },
  },
];

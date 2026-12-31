// Analista de Administración de Personal · Capítulo 15 · «El último bus» · Semana 3, viernes.
// Hilo: el fundo 4 se apaga. 52 pagos finales, una despedida, una vacante para dos y una llamada de Rotterdam que lo cambia todo.
// Normas citadas:
// - Beneficios sociales y certificado de trabajo: dentro de las 48 horas del cese (D.S. 001-97-TR y D.S. 001-96-TR).
// - Ley 31110 y D.S. 005-2021-MIDAGRI: derecho preferente de recontratación.
//   https://lpderecho.pe/reglamento-ley-regimen-laboral-agrario-ley-31110-decreto-supremo-005-2021-midagri
// - Ley 28806 y D.S. 019-2006-TR: medida de requerimiento y plazo para corregir.
//   https://lpderecho.pe/ley-28806-ley-general-de-inspeccion-del-trabajo-actualizada/

export const CAP = {
  n: 15, titulo: 'El último bus', dia: 'Semana 3, viernes', foto: 'assets/foto2/caminan.webp',
  lugar: 'Agrícola Valle Verde · Fundo 4',
  inicio: '05:45', fin: '19:15', cierreHora: '19:00',
  apertura: 'Viernes, último día del fundo 4. Cincuenta y dos personas cobran y se van. A las 16:20 sonará el teléfono de Ricardo, y nada de lo que firmaste esta semana será tan simple.', boton: 'Subir al fundo 4',
  kusi: 'Hay lugares que se apagan de a poquitos. Trae agua y pañuelos.',
  lead: 'Pagaste a cincuenta y dos personas sin que tuvieran que volver, dejaste que Wendy te frenara, despediste a Josué, opinaste sobre una vacante para dos y le dijiste a Gerencia que una persona no es un interruptor.',
  fotoFin: 'assets/foto2/pasillo.webp',
  reflexion: 'De todas las personas de esta semana, ¿a quién le habrías respondido distinto si pudieras repetir el día?',
  siguiente: { n: 16, titulo: 'La misma gente', dia: 'Semana 4, lunes' },
};

export const CARTERA = [
  { id: 'pagos', p: 'Pagos finales', j: 'Wendy · tú', d: 1, e: '52 personas, hoy' },
  { id: 'fundo4', p: 'Oferta a las otras 132', j: 'Planillas', d: 2, e: 'Responden hasta el lunes' },
  { id: 'noventa', p: 'Traslado de 90 personas', j: 'Raúl · Lucía', d: 2, e: 'Empiezan el lunes' },
  { id: 'vacante', p: 'Plaza de asistente', j: 'Mónica', d: 0, e: 'Aprobada: una' },
  { id: 'carpeta', p: 'Requerimiento de SUNAFIL', j: 'Mónica · Legal', d: 8, e: 'Por llegar' },
];

export const FUTURO = {
  pagos_limpios: ['Las 52 personas salieron con su pago, su hoja y su certificado.', 'Ninguna tuvo que volver a preguntar.'],
  pagos_apurados: ['Los pagos salieron con apuro y con un error adentro.', 'El lunes habrá fila en la ventanilla.'],
  wendy_freno: ['Wendy detuvo el archivo y tenía razón.', 'Ya no pide permiso para preguntar.'],
  wendy_ignorada: ['Wendy avisó y no la escuchaste.', 'Volverá a callarse.'],
  vacante_proceso: ['Propusiste que la plaza se decida con un proceso abierto a las dos.', 'Será la semana que viene, y será incómodo.'],
  vacante_dedo: ['Diste un nombre para la plaza.', 'La otra se enteró antes del lunes.'],
  regreso_legal: ['Le dijiste a Ricardo que volver a llamar tiene reglas, precio y memoria.', 'El lunes hay que convocar a quienes acaban de irse.'],
  regreso_atajo: ['Aceptaste volver a contratar a la misma gente por menos.', 'Una cosechadora de la cuadrilla 9 guardó sus dos contratos.'],
};

export const CHATS = {
  grupo: { n: 'Planillas Valle Verde', sub: 'Mónica, Joel, Wendy, Yusbely y tú', c: '#2F6B3F' },
  monica: { n: 'Mónica Uribe', sub: 'Jefa de Planillas', who: 'monica' },
  ricardo: { n: 'Ricardo Benavides', sub: 'Gerente de Operaciones', c: '#334155', who: 'ricardo' },
  teresa: { n: 'Teresa Huamaní', sub: 'Caporala · cuadrilla 7', c: '#B5651D', who: 'teresa' },
  josue: { n: 'Josué Mendoza', sub: 'Cosechador · fundo 4', c: '#0F766E' },
  yusbely: { n: 'Yusbely Rangel', sub: 'Apoyo en Planillas', c: '#BE185D', who: 'yusbely' },
};

export const WSP = [
  { chat: 'grupo', t: '05:50', de: 'Joel', txt: 'Hoy apago el reloj del fundo 4. Es raro. Nunca pensé que me iba a dar pena un reloj.' },
  { chat: 'teresa', t: '07:35', de: 'Teresa', txt: 'Hay quienes trajeron ropa bonita para la foto. ¿Alguien puede tomar una foto?' },
  { chat: 'yusbely', t: '12:40', de: 'Yusbely', txt: 'Encontré mi primer recibo de Valle Verde. Me faltaban las horas de un domingo. No quise decir nada porque ahora estoy de este lado.' },
  { chat: 'ricardo', t: '16:22', de: 'Ricardo', txt: 'Llámeme. Es Rotterdam. Buenas noticias.' },
  { chat: 'josue', t: '18:20', de: 'Josué', txt: 'Ya estoy en el bus a Lima. Gracias por preguntarme si quería. 🙌', si: 'josue_se_va_bien' },
];

export const CORREOS = [
  { t: '09:00', de: 'Gerencia General', para: 'Mónica Uribe', asunto: 'Plaza de asistente de planillas', html: '<p>Se aprueba <b>una</b> plaza estable para Planillas desde enero. Por favor, indique a quién propone.</p>' },
  { t: '18:35', de: 'SUNAFIL Ica · Notificaciones', para: 'Agrícola Valle Verde S.A.C.', asunto: 'Medida de requerimiento', html: '<p>Se notifica la medida de requerimiento derivada de las actuaciones inspectivas. La empresa deberá acreditar lo indicado en el plazo de <b>diez días hábiles</b>.</p><p>Se agrega un punto: <b>información sobre 63 cartas de renuncia fechadas en el fundo 4</b>, de las que esta intendencia ha tomado conocimiento.</p>' },
];

export const QUIZ = [
  { q: '¿En cuánto tiempo se pagan los beneficios de quien termina su contrato?', ops: ['Con la siguiente quincena', 'Dentro de las 48 horas del cese', 'En 30 días', 'Cuando lo pida'], ok: 1, por: 'El plazo es de 48 horas. Pagar el mismo día evita que alguien tenga que volver desde lejos.' },
  { q: 'Tu practicante detiene el archivo porque algo no cuadra. Estás segura de que está bien. ¿Qué haces?', ops: ['Mandarlo igual, por tiempo', 'Parar y revisar con ella', 'Decirle que después lo hablan', 'Pedir otra opinión'], ok: 1, por: 'Un control que se puede saltar cuando hay apuro no es un control.' },
  { q: 'Rotterdam vuelve a comprar. ¿A quién se llama primero?', ops: ['A gente nueva, que cobra menos', 'A quienes trabajaron en la temporada, por su derecho preferente', 'A quien Raúl prefiera', 'A quien llegue primero'], ok: 1, por: 'Ley 31110: quienes trabajaron en temporada tienen preferencia para ser contratados de nuevo.' },
  { q: 'Hay una plaza y dos personas que apoyan en tu oficina. ¿Cuál es la mejor propuesta?', ops: ['La más antigua, siempre', 'La más preparada, siempre', 'Un proceso corto, con criterios conocidos y abierto a las dos', 'Echarlo a la suerte'], ok: 2, por: 'Nombrar a dedo a alguien bueno sigue siendo nombrar a dedo. Y las dos merecen saber cómo se decide.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'e1', t: '06:10', ch: 'documento', who: null, titulo: 'Que nadie tenga que volver', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Mesa bajo el parrón · Fundo 4', show: ['calidad', 'cumplimiento', 'personas'],
    body: () => `<p>Cincuenta y dos personas terminan hoy. Diecinueve viajan esta noche a Huancavelica y Ayacucho. Si algo queda mal, no volverán por S/ 60: simplemente lo perderán.</p><p>Teresa vino, como prometió, con las que se van. <mark class="clave">Ordena la jornada para que cada persona salga con todo</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena los pasos. Usa las flechas.', boton: 'Empezar los pagos',
    items: [
      { id: 'horas', t: 'Cerrar las horas de esta semana con cada caporala', por: 'Sin horas correctas, todo lo demás sale mal.' },
      { id: 'calc', t: 'Calcular los pagos y que Wendy los revise', por: 'Quien carga no revisa.' },
      { id: 'expl', t: 'Explicar la hoja a cada persona, una por una, antes de que firme', por: 'Entender va antes que firmar. El martes quedó claro.' },
      { id: 'banco', t: 'Enviar el archivo al banco y confirmar que se abonó', por: 'Con tiempo para resolver las cuentas observadas.' },
      { id: 'cert', t: 'Entregar la hoja, el certificado y un número para dudas', por: 'Se llevan todo en un sobre. Nadie regresa por un papel.' },
      { id: 'baja', t: 'Registrar las bajas en el T-Registro al día siguiente', por: 'Con la fecha real: hoy trabajaron.' },
    ],
    res: (bien, total) => { const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, personas: q === 'riesgosa' ? -2 : 2 }, cartera: { pagos: 'Orden definido. Horas en revisión' },
        out: q === 'buena' ? 'Al cerrar las horas, una caporala recuerda que el sábado se quedaron hasta las tres. No estaba en ningún lado. Son 22 personas y una tarde entera. Apareció porque preguntaste primero.' : 'A las nueve ya hay hojas calculadas y una caporala que dice: «¿Y el sábado?». Hay que recalcular 22.',
        pro: { ok: 'El orden cuida a quien no podrá reclamar desde lejos.', risk: 'Cuando la persona vive a nueve horas, un error de una semana se vuelve para siempre.', info: 'Pregunta siempre: «¿Hubo algún día distinto?». Es la pregunta que más horas perdidas encuentra.' }, kusi: ['pensando', 'El sábado hasta las tres. Casi se pierde.'] }; },
    rules: [[LEY, 'Los beneficios sociales y el certificado se entregan dentro de las 48 horas del cese.'], [BP, 'Explicar, firmar y entregar copia. Siempre así.']],
    mirada: { ve: 'Para la oficina hay un plazo de 48 horas. Para Eugenia, que toma el bus de las ocho, el plazo es hoy. Cumplir la ley habría sido suficiente en el papel. Mirar dónde vive cada persona es lo que convierte un trámite en un pago de verdad.' },
  },
  {
    id: 'e2', t: '09:20', ch: 'sistema', who: 'wendy', titulo: '«No lo mandes»', banner: 'assets/foto2/tablet-equipo.webp', lugar: 'Oficina de Planillas', show: ['calidad', 'confianza', 'tiempo'],
    body: (n, F) => `<p>El archivo está listo. Lo revisaste dos veces. El banco corta a las 10:00.</p><p>Wendy no te pasa la firma. ${F.has('doble_mirada') ? 'Se acuerda de tu regla.' : 'Nadie le había dado una regla, y aun así revisó.'} «No lo mandes.» Le tiembla un poco la voz. «Son 52 personas y sumé 51 sobres. <mark class="clave">Falta alguien y no sé quién es.</mark>» Son las 9:24.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Parar. Sentarte con ella, cruzar la lista con los sobres y avisar al banco que quizá necesiten el segundo horario.',
        res: { q: 'buena', fx: { calidad: 5, confianza: 3, tiempo: -3 }, flags: ['wendy_freno', 'pagos_limpios'], cartera: { pagos: '52 completas. Van en el segundo horario' },
          out: 'Es Eugenia Taipe. Su DNI empieza con cero y el Excel se lo comió. El mismo error del primer martes. El archivo sale a las 11:40 y la gente espera casi dos horas al sol. Algunos se quejan. Wendy reparte agua sin que nadie se lo pida.',
          pro: { ok: 'La regla funcionó el primer día que te incomodó.', risk: 'Cincuenta y una personas esperaron por una. Explícaselo: la mayoría lo entiende.', info: 'Guarda los DNI como texto, no como número. Es la segunda vez.' }, kusi: ['celebra', '¡Wendy te frenó! Y dijiste que sí.'] } },
      { id: 'b', label: 'Mandarlo ahora y resolver el sobre faltante en la tarde: 51 personas no pueden esperar por una.',
        res: { q: 'riesgosa', fx: { calidad: -4, confianza: -3, tiempo: 2 }, flags: ['wendy_ignorada', 'pagos_apurados'], cartera: { pagos: '51 pagadas, una pendiente' },
          out: 'Sale a las 9:58. A las seis, cuando encuentran el error, Eugenia Taipe ya va camino a Huancavelica sin su pago. No tiene celular. Wendy no dice «te lo dije». No dice nada en toda la tarde.',
          pro: { ok: 'Pensaste en la mayoría.', risk: 'El control existía para este momento exacto. Y Wendy aprendió que no sirve hablar.' }, kusi: ['triste', 'Eugenia no tiene celular…'] } },
      { id: 'c', label: 'Pedirle a Wendy que lo revise sola mientras tú avanzas con los certificados.',
        res: { q: 'aceptable', fx: { calidad: 2, confianza: 0, tiempo: -2 }, flags: ['wendy_freno', 'pagos_limpios'], cartera: { pagos: '52 completas, con retraso' },
          out: 'Lo encuentra a las 11:10. Eran cinco minutos entre dos: ella buscaba un nombre y tú habrías reconocido el cero. Sale en el segundo horario.',
          pro: { ok: 'Confiaste en ella.', risk: 'Confiar no es dejarla sola. Tú ya conocías ese error.' }, kusi: ['pensando', 'El cero otra vez. Tú lo habrías visto.'] } },
    ],
    rules: [[BP, 'Si quien revisa dice «alto», se detiene. También cuando hay apuro, y sobre todo entonces.']],
    mirada: { ve: 'Una regla se prueba el día en que te estorba. Hace dos semanas, Wendy vio algo raro en las tijeras y calló. Hoy habló con la voz temblando, contra su jefa directa y contra el reloj. Si quieres medir si un equipo mejora, mira quién se anima a frenar y qué le pasa después.', visual: { tipo: 'cambio', titulo: 'Wendy, en tres semanas', pares: [['Vio el error y calló', 'Lo vio y lo dijo'], ['Tardó cuatro días', 'Tardó cuatro minutos'], ['Temía que la culparan', 'Temía que faltara alguien']] } },
  },
  {
    id: 'e3', t: '12:10', ch: 'presencial', who: null, titulo: 'La foto', banner: 'assets/foto2/collage.webp', lugar: 'Fundo 4 · Última hilera', show: ['personas', 'confianza'],
    body: () => `<p>Joel toma la foto subido a una jaba. Teresa acomoda a la gente por altura, sin hablarte todavía. Un muchacho cuelga su sombrero en el último parrón y lo deja ahí.</p><p>Tienes diez minutos antes del siguiente grupo. <mark class="clave">Puedes acercarte a dos personas</mark>.</p>`,
    type: 'ask', max: 2, prompt: '¿A quiénes te acercas?',
    opts: [
      { id: 'josue', label: 'A Josué, que guarda sus guantes', info: '«Mi hermano dice que el almacén tiene techo.» Se ríe. «Dos años cosechando y lo que más quiero es un techo.» Te pide que le revises el certificado: quiere ver su nombre bien escrito. Está bien escrito.' },
      { id: 'eugenia', label: 'A Eugenia, que cuenta su sobre por tercera vez', info: '«¿Esto es todo mío?» Se lo explicas otra vez, concepto por concepto. Aprendió a firmar en esta campaña, en los refrigerios. Escribe su nombre despacio y saca la lengua un poquito, como los niños.' },
      { id: 'teresa', label: 'A Teresa, aunque siga molesta', info: '«Mi sobrina no sacó la cocina», dice sin mirarte. Pasa un rato. «La carapulcra, ¿estaba buena?» Estaba buena. «Le faltaba maní.» No es una reconciliación. Es algo.' },
      { id: 'raul', label: 'A Raúl, que mira desde la camioneta', info: 'Tiene la radio apagada. «En el 2009 nadie se tomó una foto.» Es todo lo que dice. Después se baja y ayuda a cargar las bolsas al bus.' },
    ],
    res: picks => ({ q: null, fx: { personas: 3, confianza: 1 }, cartera: { fundo4: 'Cosecha detenida a las 13:00' },
      out: `A la una se apaga la bomba de riego. Nadie había notado cuánto ruido hacía. ${picks.includes('raul') ? 'Raúl es el último en subir a la gente.' : 'De lejos ves a Raúl cargar una bolsa que no es suya.'} El sombrero se queda en el parrón.`,
      kusi: ['triste', 'Dejó su sombrero. ¿Habrá querido volver?'] }),
    mirada: { ve: 'Ningún indicador recoge estos diez minutos. Tampoco cambian el resultado: el fundo cerró y la gente se fue. Pero las personas recuerdan con mucha precisión cómo terminó algo. Y tú también necesitas verlo. Quien solo mira la planilla olvida, con el tiempo, qué está firmando.' },
  },
  {
    id: 'e4', t: '14:30', ch: 'presencial', who: 'monica', titulo: 'Una plaza, dos sillas', banner: 'assets/foto/oficina-abierta.webp', lugar: 'Oficina de Planillas', show: ['etica', 'personas', 'calidad'],
    body: (n, F) => `<p>Mónica cierra la puerta. «Aprobaron una plaza estable. Una.» A través del vidrio se ve a Wendy y a Yusbely ${F.has('wendy_celos') ? 'trabajando de espaldas.' : 'compartiendo un pan con palta.'}</p><p>«Yusbely sabe más que yo a su edad. Wendy se quedó cada noche y hoy nos salvó. <mark class="clave">Gerencia quiere un nombre el lunes. Dime uno.</mark>»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'No darle un nombre, sino una propuesta: un proceso corto la próxima semana, con el puesto por escrito, una prueba igual y alguien de fuera que también evalúe.',
        res: { q: 'buena', fx: { etica: 5, calidad: 2, personas: 1 }, rel: { monica: 0 }, flags: ['vacante_proceso'], cartera: { vacante: 'Proceso la próxima semana' },
          out: '«Me estás haciendo trabajar más», dice Mónica. Se frota los ojos. «Y las dos me van a mirar toda la semana.» Sí. Lo acepta igual. Cuando salen, Wendy y Yusbely dejan de hablar. Ya saben que hay una sola plaza. Lo ven en tu cara.',
          pro: { ok: 'No repartiste la plaza como un premio.', risk: 'Será una semana tensa. Díganselo hoy a las dos, juntas y con las mismas palabras.', info: 'Tú trabajas con ambas y les tienes cariño. No deberías ser la única que evalúe.' }, kusi: ['pensando', 'Lo vieron en tu cara. Díselo hoy.'] } },
      { id: 'b', label: 'Yusbely: tiene doce años de experiencia, y sería absurdo devolverla al surco.',
        res: { q: 'aceptable', fx: { calidad: 2, etica: -2, personas: -2 }, flags: ['vacante_dedo'], cartera: { vacante: 'Propuesta: Yusbely' },
          out: 'Es un buen argumento. A las cinco, Wendy vacía su cajón en una bolsa. «¿Al menos alguien iba a preguntarme?», dice.',
          pro: { ok: 'Reconociste un talento que nadie veía.', risk: 'Puede que sea la mejor. Nadie podrá saberlo, porque no hubo con qué comparar.' }, kusi: ['triste', 'Quizá era ella. Pero así, no.'] } },
      { id: 'c', label: 'Wendy: estuvo desde el principio y se lo ganó.',
        res: { q: 'aceptable', fx: { personas: 1, etica: -2, calidad: -1 }, flags: ['vacante_dedo'], cartera: { vacante: 'Propuesta: Wendy' },
          out: 'Wendy llora de alegría. Yusbely la abraza de verdad. Después, sola frente a la pantalla, abre el archivo de turnos y busca el suyo: lunes, fundo 2, raleo.',
          pro: { ok: 'Valoraste el esfuerzo y lo que creció.', risk: 'La lealtad es una razón. No puede ser la única, ni decidirse en un minuto.' }, kusi: ['pensando', 'Yusbely la abrazó. Y luego buscó su turno.'] } },
    ],
    rules: [[BP, 'Nombrar a dedo a una buena persona sigue siendo nombrar a dedo.']],
    mirada: { ve: 'Ayer le dijiste a Teresa que no podías mover la lista por cariño. Hoy el cariño es tuyo y la lista tiene dos nombres. La coherencia se paga en momentos así, cuando nadie de fuera la está mirando.', visual: { tipo: 'matriz', x: 'Se puede explicar', y: 'Cuida a las dos', cuadrantes: ['Dejarlo para después', 'Proceso abierto', 'La que mejor me cae', 'Decidir hoy, con razones'], items: [['Dar un nombre', .55, .2], ['Proceso corto', .9, .8], ['Esperar', .15, .5]] } },
  },
  {
    id: 'e5', t: '16:25', ch: 'llamada', who: 'ricardo', titulo: 'Rotterdam, otra vez', banner: 'assets/foto/llamada.webp', show: ['cumplimiento', 'etica', 'personas'],
    body: () => `<p>Ricardo está eufórico. «¡Volvieron! Otro proveedor les falló. Quieren tres contenedores. Reabrimos el fundo 4 el miércoles. Necesito ciento cuarenta personas.»</p><p>Hace una pausa. «Y mire la oportunidad: como ya salieron, <mark class="clave">los contratamos de nuevo, con el mínimo y sin las campañas anteriores. Borrón y cuenta nueva.</mark>» El último bus todavía está en la puerta, con el motor prendido.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Alegrarte con él y ponerle condiciones: primero volver a ofrecer sus labores a los 132, que siguen con contrato; después llamar a las 52 por su preferencia, y a nadie en peores condiciones por haberse ido.',
        res: { q: 'buena', fx: { cumplimiento: 5, etica: 4, confianza: -1 }, rel: { ricardo: 0 }, flags: ['regreso_legal'], cartera: { fundo4: 'Reabre el miércoles. 132 siguen con contrato' },
          out: '«¿O sea que los 132 siguen siendo míos?», pregunta Ricardo. Siguen, porque nadie los hizo firmar. Se oye que se sienta. «Si hubiéramos usado las cartas…» No termina la frase. Tampoco te da la razón. Dice: «El lunes a las siete». Es lo más parecido que tiene.',
          pro: { ok: 'Cumplir los contratos terminó siendo también lo más práctico.', risk: 'No siempre sale así. Hoy hacer lo correcto convino; otro día solo va a costar.', info: 'Que hoy no se firme ningún acuerdo de salida: quien aceptó podría querer volver.' }, kusi: ['celebra', '¡Los 132 siguen ahí! Nadie firmó.'] } },
      { id: 'b', label: 'Aceptar: la gente recupera el trabajo, que es lo que importa, y el mínimo es legal.',
        res: { q: 'riesgosa', fx: { cumplimiento: -5, etica: -4 }, rel: { ricardo: 1 }, flags: ['regreso_atajo'], cartera: { fundo4: 'Contratos nuevos, con menos' },
          out: 'Una cosechadora de la cuadrilla 9 recibe el contrato nuevo. No sabe leerlo, pero su nieta sí. «Abuela, aquí dice que eres nueva.» Guarda los dos papeles juntos: el de octubre y este.',
          pro: { ok: 'Quieres que vuelvan a trabajar.', risk: 'Cortar y recontratar para pagar menos se lee como una simulación. Con dos contratos en la mano, se prueba solo.' }, kusi: ['triste', '«Aquí dice que eres nueva.»'] } },
      { id: 'c', label: 'Decirle que lo revisarás el lunes con Mónica y Legal, y no comprometerte a nada.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, tiempo: -2 }, flags: [], cartera: { fundo4: 'Reapertura por definir' },
          out: 'Suena prudente. Pero el bus sale a las 16:40 con gente que podría querer quedarse, y tú tienes la mano en el teléfono y no lo dices.',
          pro: { ok: 'No improvisaste condiciones.', risk: 'Hay noticias que caducan en quince minutos. Avisar «quizá los llamemos, ¿a qué número?» no comprometía a nada.' }, kusi: ['preocupado', 'El bus… ¡tiene el motor prendido!'] } },
    ],
    rules: [[LEY, 'Quien trabajó en temporada tiene derecho preferente a ser convocado (Ley 31110 y su reglamento).'], [LEY, 'Cortar un vínculo para volver a contratar por menos puede ser considerado una simulación: manda lo que pasa en los hechos.'], [BP, 'Cuando el plan cambia, avisa primero a quien está por irse.']],
    mirada: { ve: 'El lunes, Ricardo quería 274 renuncias. Si se las hubieran dado, hoy no tendría a quién mandar al fundo. No es un final feliz fabricado: la demanda agrícola sube y baja así. Quien trata a la gente como un interruptor descubre tarde que no siempre vuelve a encender.', visual: { tipo: 'linea', titulo: 'Cinco días', hitos: [['Lunes', '«Que todos renuncien»'], ['Martes', '63 cartas anuladas'], ['Miércoles', '«Se puede decir que no»'], ['Viernes', 'Rotterdam vuelve a comprar']] } },
  },
  {
    id: 'e6', t: '16:36', ch: 'presencial', who: null, titulo: 'Cuatro minutos', banner: 'assets/foto2/caminan.webp', lugar: 'Puerta del bus a Huancavelica', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Subes al bus sin aliento. Huele a fruta y a mantas. Diecinueve caras te miran con sus sobres en la mano. El chofer señala su reloj.</p><p>No tienes contratos ni fechas confirmadas. <mark class="clave">Tienes cuatro minutos y la obligación de no vender humo</mark>.</p>`,
    type: 'compose', para: 'A las 19 personas del bus', boton: 'Hablarles', prompt: 'Elige qué decir en cada parte.',
    slots: [
      { id: 'que', t: 'La noticia', ops: [
        { id: 'q1', t: 'Es posible que el fundo 4 vuelva a abrir la próxima semana. Todavía no está confirmado.', ok: true, por: 'La posibilidad y el límite, juntos.' },
        { id: 'q2', t: '¡Buenas noticias, vuelven a tener trabajo!', ok: false, por: 'Alguien se bajaría del bus por una frase tuya.' }] },
      { id: 'hoy', t: 'Qué hacen hoy', ops: [
        { id: 'h1', t: 'Viajen tranquilos. Lo que cobraron es suyo y no cambia.', ok: true, por: 'Responde al primer miedo: que haya que devolver algo.' },
        { id: 'h2', t: 'Si pueden, espérense hasta el lunes.', ok: false, por: '¿Dónde dormirían? ¿Y si no se confirma?' }] },
      { id: 'como', t: 'Cómo se enterarán', ops: [
        { id: 'c1', t: 'Díganme un número donde encontrarlos, aunque sea de un vecino. El martes llamo a todos, haya trabajo o no.', ok: true, por: 'Incluye a quien no tiene celular, y promete algo que sí puedes cumplir.' },
        { id: 'c2', t: 'Estén atentos al WhatsApp del fundo.', ok: false, por: 'Eugenia no tiene celular.' }] },
    ],
    res: sel => { const b = ['q1', 'h1', 'c1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { personas: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, confianza: q === 'buena' ? 3 : 0 }, cartera: { pagos: q === 'riesgosa' ? 'Pagadas. Faltan contactos' : 'Pagadas. 19 números anotados' },
        out: q === 'riesgosa' ? 'Dos personas se bajan con sus bolsas. «¿Entonces nos quedamos?» No sabes qué contestar. El chofer cierra la puerta.' : 'Hay un silencio y después todos hablan a la vez. Anotas diecinueve números en el dorso de una boleta. El de Eugenia es el de la bodega de su comunidad. «Pregunte por la mamá de Edison.» Un hombre mayor, al fondo, no te da el suyo. «Yo ya no vuelvo, señorita», dice, y te sonríe.',
        pro: { ok: 'Diste una posibilidad sin convertirla en promesa.', risk: 'El martes tienes que llamar a los diecinueve, también si la respuesta es no.', info: 'Ponlo en tu calendario ahora. Las promesas de un viernes se pierden el lunes.' }, kusi: [q === 'riesgosa' ? 'preocupado' : 'animo', q === 'riesgosa' ? 'Se bajaron con sus bolsas…' : '«La mamá de Edison.» Anotado.'] }; },
    rules: [[BP, 'Una posibilidad se cuenta como posibilidad, con fecha de respuesta.']],
    mirada: { ve: 'Prometer que llamarás aunque la respuesta sea no parece poca cosa. Para alguien que se va a nueve horas de camino, saber que no tendrá que adivinar lo es casi todo. Y el señor del fondo también cuenta: no todos esperaban volver.' },
  },
  {
    id: 'e7', t: '18:35', ch: 'correo', who: null, titulo: 'Un punto más', banner: 'assets/esc/reloj.webp', lugar: 'Oficina de Planillas', show: ['cumplimiento', 'calidad', 'confianza'],
    body: (n, F) => `<p>Llega lo que esperaban desde hace una semana: la medida de SUNAFIL. Las altas tardías, las constancias de boletas… y un punto nuevo. <b>Las 63 cartas.</b> Alguien les contó.</p><p>Mónica lee de pie. ${F.has('hojas_guardadas') ? '«¿Las tuvimos guardadas?», pregunta. Tú sabes la respuesta.' : 'No pregunta quién fue. Casi parece aliviada.'} Quedan diez días hábiles. <mark class="clave">Antes de irte, dejas listo por dónde empezar</mark>.</p>`,
    type: 'builder', prompt: 'Arma el plan del lunes.', boton: 'Dejarlo en el escritorio de Mónica',
    bloques: [
      { id: 'cartas', t: 'Sobre las 63 cartas', n: 2, ops: [
        { id: 'a1', t: 'Contar lo que pasó, con hora y nombres de quienes intervinieron, aunque nos deje mal.', ok: true, por: 'La inspectora ya lo sabe. Falta ver si se lo dicen ustedes.' },
        { id: 'a2', t: 'Mostrar qué se corrigió: anulación, devolución y ninguna baja registrada.', ok: true, por: 'Es la diferencia entre un abuso y un abuso que se detuvo.' },
        { id: 'a3', t: 'Averiguar quién lo denunció.', ok: false, por: 'Buscar a quien habló es el inicio de una represalia.' }] },
      { id: 'altas', t: 'Sobre lo demás', n: 1, ops: [
        { id: 'b1', t: 'Un responsable y una fecha por cada punto, dejando dos días de margen.', ok: true, por: 'Diez días hábiles se van rápido cuando hay cosecha.' },
        { id: 'b2', t: 'Pedir más plazo desde el inicio.', ok: false, por: 'Primero se mira cuánto falta. Quizá no lo necesiten.' }] },
      { id: 'gente', t: 'Con el equipo', n: 1, ops: [
        { id: 'c1', t: 'Decirle a Raúl que el lunes hablaremos con él antes que con nadie.', ok: true, por: 'Que no se entere por un oficio. También tiene derecho a contar su versión.' },
        { id: 'c2', t: 'No comentar nada hasta tener la respuesta completa.', ok: false, por: 'El rumor ya corre. Llegó hasta SUNAFIL.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { cumplimiento: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, etica: q === 'riesgosa' ? -2 : 2 }, cartera: { carpeta: 'Notificada: 10 días hábiles' },
        out: q === 'riesgosa' ? 'Mónica lee tu plan y tacha una línea. «Si buscamos a quien habló, el próximo punto será ese.»' : 'Mónica guarda tu hoja en su bolso, no en la bandeja. «Yo no sé quién les avisó», dice mientras apaga la luz. «Pero el martes estuve con la inspectora hasta las diez.» Te mira un segundo más de lo normal y se va. Te quedas en la oscuridad, haciendo cuentas.',
        pro: { ok: 'Contar y mostrar la corrección, sin buscar culpables de haber hablado.', risk: 'Decir la verdad no garantiza evitar la multa. Sirve para que no crezca.', info: 'El plazo se cuenta en días hábiles desde la notificación. Anota la fecha exacta.' }, kusi: ['curioso', 'Espera… el martes Mónica estuvo en SUNAFIL.'] }; },
    rules: [[LEY, 'La medida de requerimiento fija un plazo para corregir y acreditar (Ley 28806 y su reglamento).'], [BP, 'Nunca busques a quien denunció. Busca lo que hay que corregir.']],
    mirada: { ve: 'La semana termina con una sospecha que no vas a resolver hoy: quizá la jefa que temía tanto a una multa fue quien habló. O quizá fue el primo de Fidel, que tenía la foto. ¿Cambiaría algo saberlo? El fundo 4 se apagó el viernes y se enciende el miércoles. En el medio quedan 184 personas esperando que las llames por su nombre.' },
  },
];

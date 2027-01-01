// Asistente de RR.HH. · Capítulo 11 · «La carta de SUNAFIL» · Semana 3, lunes.
// Hilo: la comparecencia. Faltan cargos firmados y alguien muy buena gente ofrece firmarlos con fecha de la semana pasada.
// Normas citadas:
// - Ley 28806, Ley General de Inspección del Trabajo (comparecencia y deber de colaboración), ya citada en el capítulo 10.
// - Ley 29783, art. 35 a) (entrega del RISST) y art. 71 (confidencialidad de los resultados médicos), ya citados en los capítulos 2 y 5.
// - Los contratos modales ya no se presentan ante el Ministerio de Trabajo desde noviembre de 2016 (D. Leg. 1246): https://noticierocontable.com/?p=5735

export const CAP = {
  n: 11, titulo: 'La carta de SUNAFIL', dia: 'Semana 3, lunes', foto: 'assets/foto/mesa-papeles.webp',
  lugar: 'Supermercados Norte · Oficina central de Piura',
  inicio: '06:50', fin: '18:30', cierreHora: '18:10',
  apertura: 'Lunes, seis y cincuenta. Betty ya está en la oficina, con la misma blusa del viernes. Hay cuarenta y cinco legajos en el piso, en filas, como una tienda chiquita hecha de papel.', boton: 'Entrar sin pisar nada',
  kusi: 'Cuarenta y cinco. Los conté dos veces.',
  lead: 'Llevaste a la inspección lo que había y dijiste lo que faltaba, rechazaste una mentira ofrecida con cariño y conociste el error que no dejaba dormir a tu jefa.',
  reflexion: '¿Alguna vez alguien bueno te ofreció una mentira para ayudarte? ¿Qué hiciste?',
  siguiente: { n: 12, titulo: 'La primera boleta', dia: 'Semana 3, martes' },
};

export const CARTERA = [
  { id: 'sunafil', p: 'Comparecencia de las 9:00', j: 'Betty · tú', d: 0, e: 'Faltan documentos' },
  { id: 'risst', p: 'Cargos del reglamento de seguridad', j: 'Ing. Alvarado', d: 0, e: 'Cuatro sin firma' },
  { id: 'planilla', p: 'Primera planilla de la tienda 13', j: 'César', d: 1, e: 'Se paga mañana' },
  { id: 'karina', p: 'Seguimiento de Karina', j: 'Betty', d: 20, e: 'A 30 días' },
  { id: 't14', p: 'Tienda 14 · Sullana', j: 'Gerencia', d: 30, e: 'Cronograma entregado' },
];

export const FUTURO = {
  verdad_papeles: ['Llevaste a SUNAFIL los cargos que faltaban con la fecha real.', 'El inspector lo anotó a favor y en contra. Las dos cosas.'],
  fecha_falsa: ['Cuatro cargos llevan una fecha que no es la verdadera.', 'El reloj marcador dice otra cosa.'],
  faltantes_ocultos: ['Entregaste la carpeta sin avisar que faltaban cuatro cargos.', 'El inspector los contó en dos minutos.'],
  betty_12: ['Betty te contó lo que firmó en la tienda 12.', 'No se lo había dicho a nadie.'],
  denuncia_respetada: ['Nadie preguntó quién se había quejado.', 'En la tienda, eso se comentó.'],
  denuncia_buscada: ['Wilmer buscó a quien se había quejado.', 'Tres personas dejaron de hablarle a RR.HH.'],
  carpeta_limpia: ['La carpeta llevó lo pedido, sin resultados médicos ni quejas.', 'Nadie vio lo que no debía ver.'],
};

export const CHATS = {
  grupo: { n: 'RR.HH. Supermercados Norte', sub: 'Betty, César y tú', c: '#2F6B3F' },
  betty: { n: 'Betty Seminario', sub: 'Jefa de RR.HH.', who: 'betty' },
  cesar: { n: 'César Chunga', sub: 'Analista de Planillas', who: 'cesar' },
  wilmer: { n: 'Wilmer Sosa', sub: 'Jefe de la tienda 13', who: 'wilmer' },
  rosa: { n: 'Rosa Chiroque', sub: 'Panadera', c: '#C05621', who: 'rosa' },
  equipo: { n: 'Tienda 13 · Equipo', sub: '45 participantes', c: '#7A5C1E' },
};

export const WSP = [
  { chat: 'grupo', t: '06:20', de: 'Betty', txt: 'Ya estoy en la oficina. No dormí mucho. Trae pan, por favor.' },
  { chat: 'rosa', t: '07:15', de: 'Rosa', txt: 'Señorita, don Teodoro me contó lo de la inspección. Yo le firmo lo que haga falta, con la fecha que usted me diga. Usted fue buena conmigo.' },
  { chat: 'wilmer', t: '10:30', de: 'Wilmer', txt: '¿Ya saben quién fue? Porque yo tengo mis sospechas.' },
  { chat: 'cesar', t: '12:50', de: 'César', txt: 'Una consulta tonta: en el sistema me salen 45 legajos, pero en tu Excel la última fila dice 46. ¿Dedo gordo?' },
  { chat: 'equipo', t: '16:20', de: 'Jhonatan', txt: 'Gente, ¿es verdad que vino SUNAFIL? ¿Nos van a cerrar? 😰' },
];

export const CORREOS = [
  { t: '07:00', de: 'César Chunga · Planillas', para: 'Betty Seminario; Asistente de RR.HH.', asunto: 'Altas y reloj', html: '<p>Ahí van las constancias de alta y el reporte del reloj. Todo cuadra.</p><p>Una advertencia de viejo: el reloj tiene <b>hora y día de todo</b>. Si algún papel dice otra cosa, el que miente es el papel.</p>' },
];

export const QUIZ = [
  { q: 'Falta la firma de un cargo y hoy lo pide la inspección. ¿Qué haces?', ops: ['Firmarlo con fecha de la semana pasada', 'Entregar el documento hoy, con la fecha de hoy, y decirlo', 'Firmar tú por la persona', 'No mencionarlo'], ok: 1, por: 'Un incumplimiento corregido tarde se puede explicar. Un documento con fecha falsa es otro problema, y más grave.' },
  { q: '¿Qué va en la carpeta que pidió el inspector?', ops: ['Todo el legajo, para demostrar transparencia', 'Solo lo requerido, completo y ordenado', 'Lo que salga bien', 'Una carta de gerencia'], ok: 1, por: 'Los resultados médicos y las quejas no se pidieron y son reservados. Entregar de más también es un error.' },
  { q: 'El jefe de tienda quiere saber quién se quejó. ¿Qué respondes?', ops: ['Que lo averiguarás con discreción', 'Que no se busca a quien se queja', 'Que sospechas de alguien', 'Que pregunte en el grupo'], ok: 1, por: 'Denunciar es un derecho. Buscar al denunciante asusta a todos y puede verse como represalia.' },
  { q: '¿Hay que presentar los contratos temporales al Ministerio de Trabajo para registrarlos?', ops: ['Sí, en quince días', 'Sí, solo los de tiendas', 'No: dejó de ser obligatorio en 2016, pero deben estar por escrito y a la mano', 'Solo si son más de 20'], ok: 2, por: 'El D. Leg. 1246 eliminó esa presentación. La inspección sí puede pedirlos. Los contratos de trabajadores extranjeros tienen sus propias reglas.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'a1', t: '07:20', ch: 'presencial', who: 'betty', titulo: 'Con la fecha que usted me diga', banner: 'assets/foto/revisa.webp', lugar: 'Oficina central', show: ['cumplimiento', 'etica', 'tiempo'],
    body: (n, F) => `<p>${F.has('pendientes_legales') ? 'El viernes juntaste casi todo. Igual faltan cuatro cargos del reglamento de seguridad: se hicieron, se entregó el librito, y nadie les pidió la firma.' : 'El viernes se fueron en otras cosas. Faltan cuatro cargos del reglamento de seguridad.'} Uno es el de Rosa, que acaba de ofrecerte <mark class="clave">«la fecha que usted me diga»</mark>.</p><p>Le muestras el mensaje a Betty. Esperas que se ría. Betty mira el reloj de la pared, mira la hoja y no se ríe. «Son cuatro firmitas», dice. «Nadie se perjudica.»</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que no, que lleven los cuatro con la fecha de hoy y una nota que explique qué pasó. Y escribirle a Rosa para que firme hoy, en su horario.',
        res: { q: 'buena', fx: { etica: 6, cumplimiento: 1, confianza: -1 }, flags: ['verdad_papeles'], cartera: { risst: 'Cuatro cargos, con fecha de hoy' },
          out: 'Betty se queda con el lapicero en el aire. «Tú no sabes lo que cuesta una multa», dice. No lo sabes. Un minuto después tapa el lapicero. «Ya. Con fecha de hoy.» No parece aliviada. Parece alguien que se acuerda de algo.',
          pro: { ok: 'Dijiste que no a dos personas que quieres, con una salida posible.', risk: 'La empresa puede ser observada por esos cuatro cargos. Decir la verdad no borra la falta.', info: 'Revisa el registro de capacitación: demuestra que la charla sí se dio, y cuándo.' }, kusi: ['animo', 'Le dijiste que no a tu jefa. Con pan en la mano.'] } },
      { id: 'b', label: 'Aceptar: la entrega sí se hizo, la firma es un trámite y Rosa está de acuerdo.',
        res: { q: 'riesgosa', fx: { etica: -6, cumplimiento: -5, confianza: 2 }, flags: ['fecha_falsa'], cartera: { risst: 'Cuatro cargos con fecha de la semana pasada' },
          out: 'Rosa pasa a las ocho y firma con su mejor letra: «viernes». El viernes de la inducción, Rosa estaba trabajando en otra panadería. Lo dice su ficha. Lo dice el reloj. Lo sabes tú.',
          pro: { ok: 'Es verdad que el librito se entregó.', risk: 'Convertiste un olvido en un documento falso, y pusiste a Rosa a firmarlo.' }, kusi: ['triste', 'Ese viernes, Rosa ni estaba.'] } },
      { id: 'c', label: 'Llevar la carpeta sin esos cargos y no decir nada. Si el inspector no pregunta, mejor.',
        res: { q: 'aceptable', fx: { etica: -2, cumplimiento: -1, tiempo: 1 }, flags: ['faltantes_ocultos'], cartera: { risst: 'Cuatro cargos ausentes' },
          out: '«Quizá ni los cuenta», dice Betty. Es lo que se dicen las dos en el taxi, por turnos, durante quince minutos.',
          pro: { ok: 'No falsificaste nada.', risk: 'Apostaste a que alguien cuyo trabajo es contar no iba a contar.' }, kusi: ['pensando', 'Su trabajo es contar…'] } },
    ],
    rules: [[LEY, 'El reglamento de seguridad se entrega a cada trabajador y se conserva el cargo (Ley 29783, art. 35 a).'], [BP, 'La fecha de un documento es la del día en que se firma. Siempre.']],
    mirada: { ve: 'Las mentiras de oficina rara vez las propone un villano. Las propone Rosa, agradecida, a las siete de la mañana. O una jefa cansada que de verdad no quiere dañar a nadie. Por eso cuesta: no tienes que enfrentar la maldad, sino el cariño. Ayuda tener lista una frase corta: «Prefiero que nos observen por tarde que por falso».', visual: { tipo: 'cambio', titulo: 'Lo que se dice y lo que es', pares: [['«Son cuatro firmitas»', 'Son cuatro documentos falsos'], ['«Nadie se perjudica»', 'Rosa, que los firma'], ['Falso y a tiempo', 'Tarde y verdadero']] } },
  },
  {
    id: 'a2', t: '08:10', ch: 'documento', who: null, titulo: 'Lo que entra en la carpeta', banner: 'assets/esc/planilla.webp', lugar: 'Oficina central', show: ['cumplimiento', 'calidad', 'etica'],
    body: () => `<p>Betty quiere llevar todo. «Que vean que no escondemos nada.» Ya metió en la caja los cuarenta y cinco legajos completos. El taxi espera abajo con la maletera abierta.</p><p><mark class="clave">Revisa el índice y marca lo que no debe viajar</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que sacas de la caja.',
    doc: { t: 'Índice de la carpeta', sub: 'Comparecencia · tienda 13' },
    lines: [
      { id: 'contratos', t: 'Contratos de trabajo firmados, en orden alfabético.' },
      { id: 'altas', t: 'Constancias de alta en el T-Registro.' },
      { id: 'medicos', t: 'Resultados de los exámenes médicos, por persona.', bad: 'ley', why: 'Son confidenciales y nadie los pidió. Si preguntan por los exámenes, basta el certificado de aptitud.' },
      { id: 'reloj', t: 'Reporte original del reloj marcador.' },
      { id: 'queja', t: 'Registro de la queja de una cajera y su seguimiento.', bad: 'bp', why: 'Es un caso reservado. Que esté en la caja «por si acaso» es la mejor forma de que lo lea quien no debe.' },
      { id: 'sst', t: 'Lista de asistencia a la capacitación de seguridad.' },
      { id: 'excel', t: 'Excel con teléfono, dirección y religión de los 45.', bad: 'ley', why: '¿Religión? Alguien la puso para «organizar las fiestas». No se pidió, es un dato sensible y no debería existir.' },
    ],
    res: ({ missLey }) => ({ flags: missLey ? [] : ['carpeta_limpia'], cartera: { sunafil: 'Carpeta lista' },
      out: missLey ? 'En el taxi, Betty abre la caja y encuentra un hemograma. Lo dobla y lo guarda en su cartera. «Que esto no vuelva a pasar», dice. No sabes si te habla a ti o a ella.' : 'La caja baja a la mitad. El taxista lo agradece. Betty relee el índice y pasa el dedo por cada línea. «Yo habría llevado todo», admite. «Por miedo. Una cree que mucho papel protege.»',
      pro: { ok: 'Entregar lo justo también es cumplir.', risk: 'Si el inspector pide algo más, tendrás que enviarlo. Ten a alguien en la oficina listo para hacerlo.', info: 'Borra la columna de religión del Excel hoy. Y averigua quién la creó.' },
      kusi: missLey ? ['preocupado', 'Un hemograma, de paseo.'] : ['celebra', '¡Media caja menos!'] }),
    rules: [[LEY, 'Los resultados médicos de los trabajadores son confidenciales (Ley 29783, art. 71).'], [BP, 'Se entrega lo requerido, completo. Lo demás se queda.']],
    mirada: { ve: 'El miedo tiene dos formas de armar una carpeta: esconder o inundar. Betty pasó de una a otra en cincuenta minutos. Lo profesional es más aburrido: leer la carta, hacer la lista de lo pedido y poner exactamente eso, en ese orden. Quien revisa lo agradece.' },
  },
  {
    id: 'a3', t: '09:15', ch: 'presencial', who: 'purizaca', titulo: 'El inspector cuenta', banner: 'assets/foto/entrevista.webp', lugar: 'SUNAFIL · Piura', show: ['cumplimiento', 'etica', 'confianza'],
    body: (n, F) => `<p>Edwin Purizaca tiene unos 35 años, una camisa bien planchada y un ventilador que solo apunta a su escritorio. Lo gira hacia ustedes antes de empezar. Cuenta los cargos con el pulgar, como quien cuenta billetes.</p><p>${F.has('fecha_falsa') ? 'Se detiene en el de Rosa. Mira el reporte del reloj. Vuelve a mirar el cargo.' : F.has('faltantes_ocultos') ? '«Cuarenta y uno», dice. «Son cuarenta y cinco.» Betty abre la boca y no le sale nada.' : 'Llega a los cuatro con fecha de hoy y levanta la vista.'} ${F.has('firma_en_blanco') ? 'Al costado tiene la foto de un contrato, tomada con celular. Es el de Milagros, antes de que cambiaras la hoja.' : ''} <mark class="clave">«¿Me explican esto?»</mark></p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Contarle lo que pasó, tal cual y en orden: qué se hizo a tiempo, qué no, cuándo se dieron cuenta y qué cambiaron para la tienda 14.',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 3, confianza: 2 }, flags: [], cartera: { sunafil: 'Explicada. Visita a la tienda a las 11:00' },
          out: 'Escribe sin mirar el teclado. «Va a quedar como observación», dice. «No le puedo decir otra cosa.» Hace una pausa. «Tampoco me suelen decir la verdad antes de las diez.» Luego te mira a ti. «¿Y usted desde cuándo trabaja ahí?» Le dices que hace tres semanas. Lo anota en un papel aparte.',
          pro: { ok: 'Explicaste sin adornar y con un cambio concreto.', risk: 'Habrá una observación, y Gerencia preguntará por qué hablaste tanto.', info: 'Si había un documento con fecha falsa, decirlo ahora es lo más difícil y lo único que no empeora.' }, kusi: ['curioso', '¿Por qué anotó lo tuyo aparte?'] } },
      { id: 'b', label: 'Decir que fue un error del área de Seguridad, que es la responsable de esos cargos.',
        res: { q: 'riesgosa', fx: { etica: -4, confianza: -4 }, flags: [], cartera: { sunafil: 'Piden hablar con Seguridad' },
          out: '«Muy bien. Que venga el ingeniero», dice, y estira la mano hacia el teléfono. El ingeniero Alvarado te dejó los formatos en la mano el día de la inducción. Lo recuerdas mientras marca.',
          pro: { ok: 'Es cierto que Seguridad dictó la charla.', risk: 'Te tocaba a ti hacerlos firmar. Lo sabrá en la próxima llamada.' }, kusi: ['preocupado', 'Te los dio a ti, en la mano.'] } },
      { id: 'c', label: 'Dejar que responda Betty: es la jefa y conoce el lenguaje de las inspecciones.',
        res: { q: 'aceptable', fx: { confianza: -2, cumplimiento: 0 }, flags: [], cartera: { sunafil: 'En revisión' },
          out: 'Betty habla de «un desfase administrativo en la trazabilidad de los cargos». El inspector espera a que termine. «O sea que se olvidaron», dice. «Sí», dice Betty. Era más corto.',
          pro: { ok: 'Respetaste quién representa a la empresa.', risk: 'Tú conocías los hechos. Ella, las palabras para taparlos.' }, kusi: ['pensando', 'Un «desfase administrativo»…'] } },
    ],
    rules: [[LEY, 'Ante la inspección, la empresa debe colaborar y entregar información veraz (Ley 28806).']],
    mirada: { ve: 'Un inspector ve muchas carpetas perfectas, y las perfectas lo hacen desconfiar. Las que recuerda son las que tienen un hueco y a una persona que sabe explicarlo. No lo hagas para caerle bien. Hazlo porque es la única versión que no tendrás que recordar después.', visual: { tipo: 'flujo', pasos: ['Qué se hizo a tiempo', 'Qué faltó', 'Cuándo lo vieron', 'Qué cambió'] } },
  },
  {
    id: 'a4', t: '11:30', ch: 'llamada', who: 'wilmer', titulo: '«Tengo mis sospechas»', banner: 'assets/foto/llamada.webp', show: ['etica', 'personas', 'confianza'],
    body: () => `<p>El inspector está recorriendo la tienda 13 con el ingeniero Alvarado. Tú te quedaste en la oficina provisional. El celular suena tres veces en diez minutos.</p><p><mark class="clave">Todos quieren saber lo mismo, y lo preguntan distinto</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Wilmer Sosa', 'Jefe de la tienda 13', 'Fue la venezolana, ¿no? O la Zapata. Dime nomás, no le voy a hacer nada. Solo quiero saber con quién estoy trabajando.'],
      ['Yorgelis Pérez', 'Cajera', 'Señorita, yo no fui. Nadie me preguntó, pero me están mirando raro. Yo lo que tengo que decir lo digo de frente.'],
      ['Secretaria de Gerencia', 'Oficina central', 'El gerente pregunta si se puede saber el origen de la denuncia. Dice que no es para nada malo. Que es «para entender».'],
    ],
    prompt: '¿Qué haces con la pregunta?',
    choices: [
      { id: 'a', label: 'Responder a los tres lo mismo: la empresa no busca a quien se queja. Pedirle a Wilmer que no lo converse con nadie y a Yorgelis, que te avise si alguien la presiona.',
        res: { q: 'buena', fx: { etica: 5, personas: 3, confianza: -1 }, flags: ['denuncia_respetada'], cartera: { sunafil: 'Sin buscar culpables' },
          out: 'Wilmer refunfuña: «¿Y si fue alguien de la 13?». Le dices que entonces algo habrá que arreglar en la 13. Se queda callado. La secretaria anota tu respuesta palabra por palabra y te pide que se la repitas más despacio. Va a tener que leérsela a alguien.',
          pro: { ok: 'Le diste la misma respuesta a un jefe, a una cajera y a Gerencia.', risk: 'El gerente no está acostumbrado a un «no» de la asistente. Avísale a Betty antes de que la llame.', info: 'Si alguien cambia de trato con Yorgelis esta semana, regístralo.' }, kusi: ['animo', 'La misma frase, tres veces. Difícil.'] } },
      { id: 'b', label: 'Decirle a Wilmer que no sabes, pero que Yorgelis ya llamó para aclarar que no fue ella.',
        res: { q: 'riesgosa', fx: { etica: -3, personas: -4, confianza: -3 }, flags: ['denuncia_buscada'], cartera: { sunafil: 'Wilmer busca por su cuenta' },
          out: '«¿Y por qué llamó, si nadie le preguntó?», dice Wilmer. Querías sacarla de la lista. La pusiste primera.',
          pro: { ok: 'Intentaste protegerla.', risk: 'Al responder «quién no fue», aceptaste que se podía preguntar quién.' }, kusi: ['triste', 'La pusiste primera en la lista.'] } },
      { id: 'c', label: 'No contestar ninguna y esperar a Betty.',
        res: { q: 'aceptable', fx: { tiempo: -1, personas: -2 }, flags: ['denuncia_buscada'], cartera: { sunafil: 'Rumores en la tienda' },
          out: 'Betty vuelve a la una. Para entonces, Wilmer ya conversó con cuatro personas «sin ninguna mala intención». Yorgelis almorzó sola.',
          pro: { ok: 'No dijiste nada indebido.', risk: 'Hay preguntas que, si no se cortan en la primera hora, se contestan solas.' }, kusi: ['pensando', 'Yorgelis almorzó sola.'] } },
    ],
    rules: [[BP, 'Nunca se busca a quien denunció. Se busca qué hay que corregir.']],
    mirada: { ve: '«No le voy a hacer nada, solo quiero saber.» Wilmer lo cree de verdad. Lo que no ve es lo que pasa después de saber: un turno peor, un saludo que falta, un silencio. Nadie decide esas cosas. Por eso la única forma segura de no tomar represalias es no tener el nombre.' },
  },
  {
    id: 'a5', t: '15:10', ch: 'presencial', who: 'betty', titulo: 'La tienda 12', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Oficina central, puerta cerrada', show: ['personas', 'confianza', 'etica'],
    body: (n, F) => `<p>Betty cierra la puerta y se saca los zapatos. ${F.has('fecha_falsa') ? 'No ha dicho una palabra desde la mañana.' : '«Hoy me dijiste que no», empieza.'} «La denuncia no es de la 13», dice. «Me lo dejó ver el inspector. Es de la 12. De la cajera que se desmayó.»</p><p>«Yo firmé sus papeles. <mark class="clave">Después</mark>. Con fecha de antes. Cinco exámenes que no existían.» Mira el termo. «Tú el primer día me preguntaste qué había fallado. Te conté la mitad.» Dos preguntas, si te animas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'porque', label: '¿Por qué lo hizo?', info: '«Porque me lo pidieron bonito. Como hoy Rosa. Me dijeron: “Son cinco papelitos, Betty, nadie se perjudica”.» Se oye repetir la frase de la mañana y se tapa los ojos.' },
      { id: 'ella', label: '¿Qué pasó con la cajera?', info: '«Estuvo bien. Físicamente. Renunció al mes. Nunca la llamé.» Tiene el número guardado. Te enseña el contacto: «Maribel T12 · LLAMAR». Lleva así un año.' },
      { id: 'ahora', label: '¿Qué va a hacer ahora?', info: '«Decirlo. Antes de que me lo pregunten.» Lo dice muy rápido, como quien salta al agua fría. «¿Tú crees que me boten?» Es la primera vez que ella te pregunta algo así a ti.' },
      { id: 'quien', label: '¿Gerencia lo sabe?', info: 'Betty tarda. «Gerencia me lo pidió.» Y agrega enseguida: «Pero la mano fue mía. Eso también hay que decirlo».' },
    ],
    res: () => ({ q: 'buena', fx: { personas: 3, confianza: 4 }, flags: ['betty_12'], cartera: { sunafil: 'Hay algo más, de la tienda 12' },
      out: 'No le dices que no pasa nada, porque sí pasa. Le dices que te quedas mientras escribe. Betty redacta tres párrafos y borra dos. Al final levanta el teléfono y busca a Maribel. Timbra. Nadie contesta. Deja un mensaje de voz de cuarenta segundos, y en los primeros diez no puede hablar.',
      pro: { ok: 'La escuchaste sin absolverla ni juzgarla.', risk: 'Ahora sabes algo serio. Si Betty no lo dice, también te tocará a ti.', info: 'Betty debería hablar con la asesoría legal antes de declarar. No para callar: para hacerlo bien.' }, kusi: ['triste', '«LLAMAR». Hace un año.'] }),
    rules: [[BP, 'Cuando alguien te cuenta un error grave, acompáñalo a decirlo por el canal correcto.']],
    mirada: { ve: 'Betty te enseñó desde el primer día a no repetir lo de la tienda 12, y esta mañana estuvo a punto de repetirlo. No es mala memoria. Las personas solemos volver al lugar del error por el mismo camino: cansancio, prisa y alguien que lo pide con cariño. Le sirvió que esta vez hubiera otra persona en la oficina.', visual: { tipo: 'linea', titulo: 'El mismo pedido', hitos: [['Hace un año', '«Son cinco papelitos, Betty»'], ['Hoy, 7:20', '«Son cuatro firmitas»'], ['Hoy, 15:10', '«Te conté la mitad»']] } },
  },
  {
    id: 'a6', t: '17:20', ch: 'whatsapp', who: null, titulo: '¿Nos van a cerrar?', banner: 'assets/esc/reloj.webp', show: ['confianza', 'personas'],
    body: () => `<p>El grupo de la tienda tiene 63 mensajes. Circulan dos versiones: que cierran la tienda y que van a botar a los que declararon. Ninguna es cierta.</p><p><mark class="clave">Escribe algo que se entienda en la pausa del turno</mark>, entre una bandeja de pan y la otra.</p>`,
    type: 'compose', enviaA: 'equipo', para: 'Para: Tienda 13 · Equipo', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'que', t: 'Qué pasó', ops: [
        { id: 'q1', t: 'Hoy vino un inspector de SUNAFIL a revisar documentos y la tienda. Es parte de su trabajo. La tienda no se cierra.', ok: true, por: 'Responde la pregunta que más asusta, en la primera línea.' },
        { id: 'q2', t: 'Estimados, se les informa que se viene atendiendo un requerimiento de la autoridad competente.', ok: false, por: 'Jhonatan lo leerá y preguntará otra vez si los van a cerrar.' }] },
      { id: 'falta', t: 'Lo que faltaba', ops: [
        { id: 'f1', t: 'Encontró cuatro cargos sin firmar a tiempo. Fue un descuido de RR.HH. y ya lo estamos corrigiendo.', ok: true, por: 'Asumes lo tuyo delante de todos.' },
        { id: 'f2', t: 'Todo salió perfecto gracias al compromiso del equipo.', ok: false, por: 'Cuatro personas de ese grupo firmaron hoy. Saben que no.' }] },
      { id: 'hablar', t: 'Sobre hablar', ops: [
        { id: 'h1', t: 'Si el inspector conversa con alguien, puede responder con tranquilidad. Nadie tiene que contarnos qué dijo.', ok: true, por: 'Quita el miedo sin pedir nada a cambio.' },
        { id: 'h2', t: 'Si el inspector les pregunta algo, por favor avísennos primero para orientarlos.', ok: false, por: 'Suena a ayuda. Se lee como control.' }] },
    ],
    res: sel => { const b = ['q1', 'f1', 'h1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, personas: q === 'buena' ? 2 : 0 }, cartera: { sunafil: 'Equipo informado' },
        out: q === 'buena' ? 'Siguen doce pulgares y un sticker de un pan con cara feliz. Don Teodoro, que nunca escribe, pone: «Gracias por avisar». Cuando guardas el celular ves el mensaje de César sobre la fila 46. Borras la fila del Excel. Será un error de dedo.' : 'El grupo se queda en silencio, y eso es peor que los 63 mensajes. Cuando guardas el celular ves lo de la fila 46. Borras la fila del Excel. Será un error de dedo.',
        pro: { ok: 'Corto, cierto y a tiempo.', risk: 'Reconocer un error en público no le gusta a todo el mundo. A Gerencia, por ejemplo.', info: 'Antes de borrar una fila que no entiendes, averigua por qué estaba ahí.' }, kusi: ['curioso', 'Cuarenta y seis… ¿Quién era?'] }; },
    rules: [[BP, 'En un momento de miedo, la primera línea contesta la pregunta que todos se hacen.']],
    mirada: { ve: 'Hoy tres personas quisieron arreglar las cosas con una fecha, un nombre o una frase elegante. Tu día consistió en decir que no con buenos modales. Nadie te lo va a agradecer mañana, porque mañana pagan. Y una planilla tiene sus propias sorpresas.' },
  },
];

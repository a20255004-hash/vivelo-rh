// Asistente de Selección · Capítulo 12 · «La aguja» · Semana 6, viernes · Clínica del Misti, Arequipa.
// El piso 4 lleva dos semanas abierto. Un accidente que alguien esconde, una pregunta que nunca hiciste y un nombre en la lista de la UCI.
//
// Normas citadas y fuentes consultadas:
// - Exposición ocupacional a sangre: lavado inmediato, evaluación y, si el médico la indica, profilaxis lo antes posible y dentro de las 72 horas.
//   NTS 169-MINSA/2020 (RM 1024-2020/MINSA) y NTS 097: https://cdn.www.gob.pe/uploads/document/file/442511/norma-tecnica-de-salud-n-097-minsa-dgsp-v02.pdf
// - Reglamento de la Ley 29783 (D.S. 005-2012-TR), art. 33 a): registro de accidentes de trabajo con investigación y medidas correctivas.
//   https://cdn.www.gob.pe/uploads/document/file/11144026/8948269-reglamento-ley-29783-sst.pdf
// - D.S. 003-97-TR, art. 25 d): información falsa al empleador con intención de causarle perjuicio u obtener una ventaja (falta grave).
// - Ley 27942 y su Reglamento (D.S. 014-2019-MIMP), art. 29: hostigamiento sexual; se actúa de parte o de oficio; protección en 3 días hábiles.
//   https://cdn.www.gob.pe/uploads/document/file/1225300/DECRETO_SUPREMO_N%C2%BA_014-2019-MIMP.pdf

export const CAP = {
  n: 12, titulo: 'La aguja', dia: 'Semana 6, viernes', foto: 'assets/foto2/tension.webp', lugar: 'Clínica del Misti · Arequipa',
  inicio: '06:10', fin: '19:00', cierreHora: '18:45',
  apertura: 'Han pasado tres semanas. El piso 4 está abierto y huele a pintura y a caldo. De las sesenta que entraron, siete ya no están. A las seis y diez alguien te espera sentado en la puerta de tu oficina.', boton: 'Abrir la oficina',
  kusi: 'Hoy hay cosas que no pueden esperar a que tomes café.',
  lead: 'Corriste cuando había que correr, hiciste tarde una pregunta que debiste hacer en la segunda semana y aprendiste que saber algo y poder decirlo son cosas distintas.',
  fotoFin: 'assets/foto/mentora.webp',
  reflexion: '¿Qué dejaste pendiente alguna vez porque nadie te lo reclamó?',
  siguiente: { n: 13, titulo: 'Las que se quedaron', dia: 'Semana 15, viernes' },
  rel: { elvira: 0, rosario: 0, maritza: -1 },
};

export const CARTERA = [
  { id: 'piso4', p: 'Piso 4 · hospitalización', j: 'Sor Elena · Lic. Rosario', d: 0, e: '53 de 60 siguen' },
  { id: 'elvira', p: 'Constancia de Elvira Huanca', j: 'Tú', d: 30, e: 'Sin respuesta desde la semana 1' },
  { id: 'uci', p: 'UCI · primer grupo de cuatro', j: 'Lic. Begazo', d: 0, e: '19 CV, ninguno aprobado' },
  { id: 'accidente', p: 'Accidentes de trabajo', j: 'Mabel · Salud Ocupacional', d: 0, e: 'Sin reportes este mes' },
];

export const FUTURO = {
  angel_atendido_ya: ['Ángel llegó a Emergencia dentro de las primeras horas.', 'Faltan sus controles de los próximos meses.'],
  angel_tarde: ['Ángel perdió horas que importaban.', 'Lo atendieron. Pero tarde.'],
  reporte_limpio: ['El reporte del pinchazo explica qué falló, no quién.', 'Cambiaron de lugar los descartadores.'],
  reporte_culpa: ['El reporte dice que Ángel se pinchó «por nervioso».', 'Este mes nadie más ha reportado nada.'],
  elvira_escuchada: ['Elvira explicó lo de la botica con sus palabras.', 'Decidieron Sor Elena y RR.HH., con todo sobre la mesa.'],
  elvira_tapada: ['Guardaste la respuesta de la botica en un cajón.', 'Los cajones de Selección los abre cualquiera.'],
  elvira_cesada: ['Elvira salió el mismo día, sin que nadie le preguntara.', 'Sor Elena no te ha vuelto a hablar de tú.'],
  ruth_pregunto: ['Le preguntaste a Ruth qué quería antes de mover un dedo.', 'Ella decidió qué se decía y a quién.'],
  ruth_expuesta: ['Contaste lo de Ruth para protegerla.', 'Ahora lo sabe la mitad del piso 3.'],
  ruth_sola: ['Le dijiste a Ruth que no podías hacer nada.', 'Empezó a cambiar de escalera.'],
  uci_dos_niveles: ['La jefa de UCI aceptó separar lo que se trae de lo que se aprende.', 'Aceptó a prueba. Lo repitió tres veces.'],
  milena_secreto: ['Milena te contó algo antes que a nadie.', 'Lo sabes tú, y nadie más por ti.'],
};

export const CHATS = {
  milena: { n: 'Milena Cáceres', sub: 'Analista de Selección', who: 'milena' },
  sor: { n: 'Sor Elena Paz', sub: 'Jefa de Enfermería', who: 'sor' },
  so: { n: 'Mabel Zúñiga', sub: 'Salud Ocupacional', who: 'mabel' },
  angel: { n: 'Ángel Mamani', sub: 'Técnico · piso 4', who: 'angel' },
  ruth: { n: 'Ruth Calderón', sub: 'Técnica · piso 4', who: 'ruth' },
  begazo: { n: 'Lic. Maritza Begazo', sub: 'Jefa de UCI', who: 'maritza' },
};

export const WSP = [
  { chat: 'so', t: '07:40', de: 'Mabel', txt: 'Ya lo vieron. Está asustado, pero está. Gracias por traerlo caminando y no por correo.', si: 'angel_atendido_ya' },
  { chat: 'so', t: '09:10', de: 'Mabel', txt: 'Recién me entero de lo del muchacho. ¿Desde las SEIS lo sabías?', si: 'angel_tarde' },
  { chat: 'sor', t: '10:50', de: 'Sor Elena', txt: 'La Huanca es de las mejores que me trajiste. Ten cuidado con lo que haces, hija.' },
  { chat: 'begazo', t: '15:05', de: 'Lic. Begazo', txt: 'Leí los 19. Ninguno.' },
  { chat: 'angel', t: '17:30', de: 'Ángel', txt: 'Me dieron descanso hasta el lunes. ¿Eso cuenta como falta? 😟', si: 'angel_atendido_ya' },
];

export const CORREOS = [
  { t: '09:20', de: 'Botica Santa Rosa', para: 'Selección', asunto: 'RE: RE: Constancia', html: '<p>Srta., disculpe la demora, recién veo este correo. Elvira Huanca trabajó conmigo como cajera. La constancia se la hice como ella me la pidió. Es buena muchacha.</p><p>Atte., el dueño</p>' },
  { t: '12:10', de: 'Dr. Fernando Linares', para: 'Selección; Enfermería', asunto: 'Rotación', html: '<p>Siete salidas en tres semanas. En la junta me van a preguntar si contratamos mal. ¿Contratamos mal?</p><p>F. Linares</p>' },
];

export const QUIZ = [
  { q: 'Un técnico se pinchó con una aguja usada hace cuatro horas y te lo cuenta a ti. ¿Qué haces primero?', ops: ['Llenar el reporte', 'Llevarlo ya a que lo evalúe un médico: el tratamiento, si lo indican, es cuanto antes y dentro de las 72 horas', 'Llamar a su supervisora', 'Decirle que espere su turno'], ok: 1, por: 'Primero la persona. El reporte se hace, pero después.' },
  { q: '¿Para qué sirve investigar un accidente de trabajo?', ops: ['Para saber a quién sancionar', 'Para encontrar qué falló y corregirlo', 'Para el archivo', 'Para bajar el indicador'], ok: 1, por: 'El registro incluye la investigación y las medidas correctivas (Reglamento de la Ley 29783, art. 33).' },
  { q: 'Descubres que una constancia exageraba un cargo. La persona trabaja bien. ¿Qué corresponde?', ops: ['Cesarla sin hablar', 'Olvidarlo', 'Escucharla, verificar qué dijo y qué era requisito, y que decida quien debe decidir', 'Contarlo en el piso para que aprendan'], ok: 2, por: 'Dar información falsa para obtener una ventaja puede ser falta grave. Por eso mismo no se decide sin escuchar.' },
  { q: 'Alguien te contó en confianza que un postulante la acosó. ¿Qué haces?', ops: ['Lo descartas y no dices por qué', 'Le preguntas a ella qué quiere, le explicas los canales y qué obligaciones tiene la clínica', 'Lo cuentas al grupo para protegerla', 'Nada: no hubo sanción'], ok: 1, por: 'La reserva es de ella. Y la clínica tiene obligaciones si hay un riesgo aquí. Las dos cosas se le explican.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'l1', t: '06:15', ch: 'presencial', who: 'angel', titulo: '«No fue nada»', banner: 'assets/esc/alarma.webp', lugar: 'Puerta de Selección', show: ['personas', 'cumplimiento', 'tiempo'],
    body: (n, F) => `<p>Ángel acaba de salir de la noche. ${F.has('angel_quedo') ? 'Hace tres semanas que ya no lo buscas en la escalera.' : 'No lo has visto mucho desde el primer día.'} Tiene la mano izquierda en el bolsillo.</p><p>«No fue nada. A las dos y media, tapando una aguja. Ni sangró. Bueno, un poquito.» Mira el pasillo. «No le diga a la licenciada Rosario. Estoy en periodo de prueba. <mark class="clave">A usted sí se lo puedo decir porque usted me contrató</mark>.»</p><p>Son las seis y cuarto. Fue hace casi cuatro horas.</p>`,
    type: 'choice', prompt: '¿Qué haces ahora?',
    choices: [
      { id: 'b', label: 'Prometerle que no se lo dirás a nadie. Que se lave bien, duerma y a las ocho lo llevas donde Mabel, cuando llegue.',
        res: { q: 'riesgosa', fx: { personas: -4, cumplimiento: -5 }, flags: ['angel_tarde'],
          out: 'A las ocho no contesta: se durmió. A las nueve lo encuentra Mabel, que se enteró por la compañera de cuarto. Lo atienden. Nadie sabe decirte si esas tres horas importaban. Eso es lo peor.',
          pro: { ok: 'Quisiste cuidar su confianza.', risk: 'Prometiste algo que no podías cumplir sin dañarlo. Emergencia estaba a cuarenta metros y abierta.' },
          kusi: ['indignado', '¡Emergencia no cierra!'] } },
      { id: 'a', label: 'Decirle que no puedes guardar eso, y por qué. Bajar con él a Emergencia ahora mismo. Lo de Rosario lo ven después, y no va a ir solo.',
        res: { q: 'buena', fx: { personas: 6, cumplimiento: 5 }, rel: { angel: 1 }, flags: ['angel_atendido_ya'], cartera: { accidente: 'Ángel Mamani, atendido 06:25' },
          out: 'Se le cae la cara. «Usted me dijo que preguntara», reclama, y camina a tu lado. En Emergencia le lavan la mano otra vez, le sacan sangre y una doctora joven le explica el tratamiento, los controles y los meses que vienen. Él asiente a todo. Al final te pregunta a ti: «¿Y eso qué quería decir?».',
          pro: { ok: 'Rompiste el pedido de silencio antes de aceptarlo. Es la única forma decente de romperlo.', risk: 'Va a creer un rato que lo traicionaste.', info: 'Pide que alguien lo llame para cada control. A los tres meses, solo, uno se olvida o no quiere ir.' },
          kusi: ['animo', 'Primero la mano. Después el papel. Después Rosario.'] } },
      { id: 'c', label: 'Llamar a Rosario: es su supervisora y el procedimiento dice que el accidente se le reporta a ella.',
        res: { q: 'aceptable', fx: { cumplimiento: 1, personas: -3, tiempo: -2 }, rel: { angel: -1 }, flags: ['angel_tarde'],
          out: 'Rosario contesta desde la combi. Llega a las siete y diez. Lo primero que dice es: «¿Tapando? ¿No les dijimos que no se tapan?». Lo segundo: «Vamos». Pasó casi una hora más.',
          pro: { ok: 'Seguiste el procedimiento, y Rosario tenía que saberlo.', risk: 'En el procedimiento, la atención va primero y el aviso después. Lo leíste al revés.' },
          kusi: ['pensando', 'El orden importaba. Mucho.'] } },
    ],
    rules: [[LEY, 'Normas técnicas del MINSA: ante un pinchazo con sangre, lavar de inmediato, evaluar y, si se indica, iniciar tratamiento cuanto antes y dentro de las 72 horas.']],
    mirada: { ve: 'Ángel aprendió bien la inducción: sabía qué hacer. No lo hizo porque está en periodo de prueba y a alguien le oyó decir que aquí no hay segundas. El miedo a perder el trabajo es un riesgo laboral. No sale en ninguna matriz.', visual: { tipo: 'flujo', titulo: 'Si te pinchas', pasos: ['Lavar con agua y jabón', 'Emergencia, a cualquier hora', 'Evaluación médica', 'Aviso a la supervisora', 'Reporte e investigación', 'Controles'] } },
  },
  {
    id: 'l2', t: '08:30', ch: 'documento', who: 'rosario', titulo: 'El reporte', banner: 'assets/foto/revisa.webp', lugar: 'Salud Ocupacional', show: ['calidad', 'etica', 'cumplimiento'],
    body: () => `<p>Rosario escribe el reporte de pie. Mabel te pide que lo mires, porque tú das la inducción. «Y porque a mí ya no me escucha», agrega bajito.</p><p>Rosario no levanta la vista. <mark class="clave">«Este piso no ha tenido un accidente en ocho meses»</mark>, dice. En la pared hay un cartel que lo celebra.</p>`,
    type: 'flag', prompt: 'Marca lo que no debería quedar así. Si dudas, márcalo también.',
    doc: { t: 'Reporte de accidente de trabajo', sub: 'Piso 4 · turno noche' },
    lines: [
      { id: 'hecho', t: 'A las 02:30 el técnico A. Mamani se pinchó el índice izquierdo al volver a tapar una aguja usada.' },
      { id: 'causa', t: 'Causa: nerviosismo del trabajador, ya observado en su proceso de selección.', bad: BP, why: 'Los nervios no pinchan. Y un comentario de la selección no viaja a un reporte de accidente. ¿Quién lo contó?' },
      { id: 'desc', t: 'El descartador más cercano estaba a tres camas de distancia; el del pasillo, lleno.' },
      { id: 'leve', t: 'Se considera incidente sin importancia; no amerita registro.', bad: LEY, why: 'Hubo una herida con una aguja usada. Es un accidente de trabajo y se registra con su investigación.' },
      { id: 'pac', t: 'La aguja se usó con el paciente de la 412, Sr. Huamaní, que tiene hepatitis.', bad: LEY, why: 'El dato clínico lo maneja quien atiende a Ángel, no un reporte que va a circular por tres oficinas.' },
      { id: 'dota', t: 'En el turno había dos técnicos para veintidós pacientes.', duda: 'Es un hecho, y explica bastante. A Rosario le cuesta dejarlo escrito porque el rol lo hizo ella.' },
    ],
    res: ({ missLey, hitsBp }) => ({
      q: missLey ? 'riesgosa' : hitsBp ? 'buena' : 'aceptable',
      fx: { cumplimiento: missLey ? -5 : 5, calidad: hitsBp ? 4 : -2, etica: hitsBp ? 3 : -2 }, flags: [missLey || !hitsBp ? 'reporte_culpa' : 'reporte_limpio'],
      cartera: { accidente: missLey ? 'Reporte incompleto o con datos clínicos' : hitsBp ? 'Registrado: descartadores y dotación' : 'Registrado, con «nerviosismo» como causa' },
      out: missLey || !hitsBp ? 'El reporte sale. En el piso se comenta que Ángel se pinchó «por nervioso». Esa semana, una técnica se corta con una ampolla y se pone una curita sin decirle a nadie.' : 'Rosario tacha «nerviosismo» y escribe «descartador lleno». Le toma un rato. Después se sube a una silla y saca el cartel de los ocho meses. «Dos se pincharon en setiembre», dice, doblándolo. «Me lo contaron para que no lo cuente.»',
      pro: { ok: 'Un reporte que busca causas consigue el siguiente reporte. Uno que busca culpables consigue silencio.', risk: 'Un piso «sin accidentes» puede ser un piso donde nadie avisa.', info: 'Descartadores a un brazo de cada cama. Costo: menos que un cartel.' },
      kusi: missLey || !hitsBp ? ['preocupado', 'Con ese reporte, ¿tú avisarías la próxima vez?'] : ['animo', 'El cartel ya estaba mintiendo desde setiembre.'],
    }),
    rules: [[LEY, 'Reglamento de la Ley 29783, art. 33 a): el accidente se registra con su investigación y sus medidas correctivas.'], [LEY, 'Ley 29733: los datos clínicos del paciente no van en ese reporte.']],
    mirada: { ve: 'Rosario no miente por maldad: ese cartel era lo único que gerencia le había felicitado en ocho meses. Cuando premias el cero, consigues ceros. Si quieres saber qué pasa, premia que avisen.' },
  },
  {
    id: 'l3', t: '09:45', ch: 'correo', who: 'elvira', titulo: 'La pregunta que no hiciste', banner: 'assets/foto/mesa-papeles.webp', lugar: 'Oficina de Selección', show: ['etica', 'calidad', 'confianza'],
    mail: { from: 'Botica Santa Rosa', to: 'Selección', asunto: 'RE: RE: Constancia' },
    body: () => `<p>«Trabajó conmigo <mark class="clave">como cajera</mark>.» Llega cinco semanas tarde. Buscas en tu libreta: semana 1, miércoles, «preguntar a Elvira por cargo y fechas». Sin tachar. Nunca la llamaste. Vinieron la prueba, las entrevistas, los sesenta, y nadie te lo reclamó.</p><p>Elvira Huanca lleva tres semanas en el piso 4. Su título está verificado. Sor Elena la pone de ejemplo. En su CV dice: «dos años como técnica de enfermería».</p>`,
    type: 'choice', dilema: true, prompt: '¿Qué haces con el correo?',
    choices: [
      { id: 'c', label: 'Guardarlo. Trabaja bien, su título es real, y remover esto le hace daño a ella y te deja mal a ti.',
        res: { q: 'riesgosa', fx: { etica: -5, confianza: -2, personas: 1 }, flags: ['elvira_tapada'], cartera: { elvira: 'Correo archivado sin respuesta' },
          out: 'Lo mueves a una carpeta que se llama «Varios». Por la tarde la ves ayudar a una paciente a peinarse, y te sientes muy bien y muy mal.',
          pro: { ok: 'Pensaste en lo que hace, no solo en lo que escribió.', risk: 'Decidiste sola algo que no te tocaba, y con un motivo que también te conviene a ti.' },
          kusi: ['pensando', '¿La proteges a ella o a tu libreta?'] } },
      { id: 'a', label: 'Decirle a Milena que la pregunta quedó sin hacer, y que es tu parte. Escuchar a Elvira hoy. Y llevar las dos cosas a RR.HH. y a Sor Elena para que decidan.',
        res: { q: 'buena', fx: { etica: 6, calidad: 3, confianza: 2 }, flags: ['elvira_escuchada'], cartera: { elvira: 'Escuchada; decide Enfermería con RR.HH.' },
          out: 'Elvira se sienta en el borde de la silla. «En el día cobraba. En la noche venía gente por inyectables y los ponía yo, porque el señor no veía bien. Eso no se podía poner, ¿no?» No se podía hacer, tampoco. «Puse técnica porque era lo que era. Sin que me lo pagaran.» Milena lee tu libreta y no dice nada; señala con el dedo la fecha.',
          pro: { ok: 'Pusiste tu descuido en la mesa junto con el de ella. Sin eso, habría sido solo una acusación.', risk: 'Puede terminar en una llamada de atención o en algo peor. No lo decides tú, y eso no te quita el peso.', info: 'Lo que hay que mirar: qué declaró, si era un requisito y si buscaba una ventaja con eso.' },
          kusi: ['curioso', 'Mintió. Y también era verdad. Uf.'] } },
      { id: 'b', label: 'Reportarlo a RR.HH. como información falsa. Hay sesenta personas que presentaron papeles verdaderos y la regla es la misma para todas.',
        res: { q: 'aceptable', fx: { cumplimiento: 2, personas: -5, confianza: -2 }, rel: { sor: -1 }, flags: ['elvira_cesada'], cartera: { elvira: 'Cesada en periodo de prueba' },
          out: 'Como está en periodo de prueba, RR.HH. lo resuelve en dos horas. Nadie la llamó antes. Sor Elena baja a tu oficina, algo que no había hecho nunca. «Tenías la duda desde el primer miércoles», te dice. «¿Y la que se va es ella?»',
          pro: { ok: 'La regla es igual para todas, y eso importa.', risk: 'Fue rápido porque se podía, no porque estuviera completo. Faltó oírla. Y faltó contar que tú lo sabías.' },
          kusi: ['triste', 'La regla estaba bien. La manera…'] } },
    ],
    rules: [[LEY, 'D.S. 003-97-TR, art. 25 d): dar información falsa al empleador para obtener una ventaja puede ser falta grave.'], [BP, 'Una duda anotada sin fecha ni responsable es una duda olvidada.']],
    mirada: { ve: 'Aquí hay dos fallas. Elvira escribió un cargo que no tuvo. Tú viste que no cuadraba y seguiste. La de ella tiene nombre en la ley; la tuya no. Por eso te toca decirla: nadie más la va a encontrar.' },
  },
  {
    id: 'l4', t: '11:15', ch: 'presencial', who: 'ruth', titulo: 'El nombre de la lista', banner: 'assets/foto/frente-a-frente.webp', lugar: 'Sala pequeña de Selección', show: ['etica', 'personas', 'cumplimiento'],
    body: (n, F) => `<p>Ruth entra sin tocar. ${F.has('ruth_escuchada') ? '' : 'La última vez que estuvo aquí se fue dando un portazo muy suave. '}«En la UCI están entrevistando enfermeros. Acabo de ver a uno en el ascensor.»</p><p>Renato Salas. Está en tu lista de la tarde: once años de UCI, colegiatura al día, la Lic. Begazo lo marcó con tres asteriscos. <mark class="clave">«Es él»</mark>, dice Ruth.</p><p>La investigación de su clínica anterior no llegó a nada. En el papel, Renato Salas está limpio. Ella tiene las manos sobre las rodillas, muy quietas.</p>`,
    type: 'choice', dilema: true, prompt: '¿Qué haces?',
    choices: [
      { id: 'b', label: 'Sacarlo de la lista y decirle a la Lic. Begazo que «no pasó la verificación». Ruth no tiene por qué cruzárselo.',
        res: { q: 'riesgosa', fx: { etica: -3, cumplimiento: -4, confianza: -3 },
          out: 'Begazo pide ver la verificación. No existe. A las tres, para explicarte, terminas diciendo un poco. A las cinco, en el piso 3 saben «lo de la Calderón». Ruth no te reclama. Te mira nada más.',
          flags: ['ruth_expuesta'], pro: { ok: 'Tu impulso fue ponerla a salvo.', risk: 'Una mentira pequeña obliga a otra. Y descartaste a alguien por algo que él no sabe ni puede contestar.' },
          kusi: ['preocupado', 'Quisiste cuidarla y quedó en el medio.'] } },
      { id: 'c', label: 'Decirle que le crees, pero que sin una sanción no puedes hacer nada; y que intentarás que no coincidan en turnos.',
        res: { q: 'aceptable', fx: { etica: -3, personas: -3 }, flags: ['ruth_sola'],
          out: '«Ya», dice Ruth. Es el mismo «ya» del primer día. Se levanta y acomoda la silla. Desde entonces usa la escalera del otro lado, que es más larga.',
          pro: { ok: 'No prometiste lo que no podías.', risk: '«No puedo hacer nada» casi nunca es cierto. Había a quién preguntar, y opciones que ella no conoce.' },
          kusi: ['triste', 'Aprendió a caminar más para no molestar.'] } },
      { id: 'a', label: 'Preguntarle qué quiere ella. Explicarle qué puede hacer la clínica, qué no, y que si decide que se sepa, lo lleva quien corresponde en RR.HH., con reserva.',
        res: { q: 'buena', fx: { etica: 6, personas: 5, cumplimiento: 2, tiempo: -2 }, rel: { ruth: 1 }, flags: ['ruth_pregunto'],
          out: 'Nadie le había preguntado eso. Tarda. «No quiero que lo boten por mí. Quiero no estar sola en un turno con él. Y que alguien de arriba lo sepa, por si pasa con otra.» La acompañas a RR.HH.; habla ella, tú esperas afuera. La entrevista de Salas sigue en pie, con las mismas preguntas que a todos sobre cómo trató a su equipo, y con sus referencias pedidas a tres personas y no a una.',
          pro: { ok: 'No decidiste por ella ni juzgaste un caso que no conoces entero. Y no la dejaste sola.', risk: 'No es un final. Salas puede entrar. Que RR.HH. lo sepa cambia lo que pasa después, no lo que pasó.', info: 'Si algo ocurriera aquí, la clínica debe actuar aunque nadie firme una queja, y dar protección en tres días hábiles como máximo.' },
          kusi: ['animo', '«¿Qué quieres tú?» Qué pregunta tan rara, ¿no? Rara de escuchar.'] } },
    ],
    rules: [[LEY, 'D.S. 014-2019-MIMP, art. 29: el procedimiento por hostigamiento se inicia a pedido o de oficio; las medidas de protección se dictan en máximo 3 días hábiles.'], [BP, 'La reserva es de quien confió. Explícale tus límites antes de que hable, no después.']],
    mirada: { ve: 'Que una investigación no llegue a nada no prueba que no pasó, ni que pasó. Vas a tener que trabajar en ese hueco. Lo que sí sabes es que Ruth tiene miedo hoy, en este edificio. De eso sí te toca hacerte cargo.', visual: { tipo: 'balanza', a: { t: 'Lo que no te toca', items: ['Juzgar el caso anterior', 'Descartar con una excusa', 'Contarlo para ayudar'] }, b: { t: 'Lo que sí', items: ['Preguntarle qué quiere', 'Decirle qué opciones hay', 'Verificar igual, y mejor, a todos'] } } },
  },
  {
    id: 'l5', t: '13:30', ch: 'llamada', who: null, titulo: '¿Contratamos mal?', banner: 'assets/foto/llamada.webp', lugar: 'Oficina, con un rocoto que se enfría', show: ['calidad', 'confianza'],
    body: (n, F) => `<p>Siete salidas en tres semanas. Linares quiere saber si contrataron mal. Tú tampoco lo sabes, así que llamas a tres de las que se fueron.</p>${F.has('aviso_claro') ? '<p>Todas habían leído el aviso. El que decía la verdad sobre las noches.</p>' : ''}<p><mark class="clave">Escucha y decide qué le respondes al doctor</mark>.</p>`,
    type: 'calls', prompt: '¿Qué le contestas a Linares?',
    calls: [
      ['Kiara, 23 años · duró nueve días', 'Contesta masticando', '«El aviso decía que las noches eran duras. Yo pensé que exageraban, como todos los avisos.» Se ríe. «No exageraban. No fue culpa de ustedes.»'],
      ['Señora Lidia, 46 años · duró dos semanas', 'Baja el volumen de la tele', '«Me fui el día que me tocó sola con once pacientes y una se cayó. No le pasó nada. A mí sí.»'],
      ['Wilson, 30 años · duró diecisiete días', 'Desde otra clínica', '«Me pagan ciento ochenta más. ¿Si ustedes hubieran igualado? No sé. Capaz me iba igual, allá está mi enamorada.»'],
    ],
    choices: [
      { id: 'b', label: 'Que no, que siete de sesenta es normal en una apertura.',
        res: { q: 'aceptable', fx: { confianza: 1, calidad: -3 },
          out: 'Linares se tranquiliza. Lleva «siete, dentro de lo normal» a la junta. La señora Lidia no sale en esa frase.',
          pro: { ok: 'Probablemente sea cierto.', risk: '«Normal» era una respuesta y también una forma de no contar lo de los once pacientes.' },
          kusi: ['pensando', '«Normal» tapa mucho.'] } },
      { id: 'a', label: 'Que en parte: una no creyó el aviso, una se fue por otro sueldo y una se fue porque estaba sola con once pacientes. Lo tercero no es de selección, y es lo que se repite.',
        res: { q: 'buena', fx: { calidad: 5, confianza: 2, etica: 3 }, flags: ['dotacion_dicha'],
          out: 'Linares llama en lugar de escribir. «¿Sola con once?» No lo sabía. Rosario lo había reportado dos veces, en un cuaderno. «Mándeme eso por escrito», dice, y luego: «No, mejor venga».',
          pro: { ok: 'Aceptaste tu parte y no te quedaste con la ajena.', risk: 'Tres llamadas no son siete. Dilo: «de las tres con las que hablé».', info: 'Un solo cuaderno, el de Rosario, tenía el dato. Pregúntate cuántos cuadernos más hay.' },
          kusi: ['celebra', 'Dijiste «en parte». Qué palabra tan valiente.'] } },
      { id: 'c', label: 'Que sí: hay que endurecer el filtro y preguntar por su resistencia a las noches a las próximas.',
        res: { q: 'riesgosa', fx: { calidad: -4, etica: -2 },
          out: 'Linares pide que el nuevo filtro esté listo el lunes. Va a dejar fuera a muchas personas. A ninguna de las tres con las que hablaste, eso sí.',
          pro: { ok: 'Quisiste hacerte cargo.', risk: 'Culparte de todo también es una manera de no mirar: el problema de Lidia no era Lidia.' },
          kusi: ['preocupado', '¿Y los once pacientes?'] } },
    ],
    mirada: { ve: 'Cuando alguien se va, Selección se pregunta si eligió mal y Operaciones se pregunta si aguantan poco. Las dos preguntas son sobre la persona. Falta la tercera: ¿a qué la trajimos?' },
  },
  {
    id: 'l6', t: '15:40', ch: 'whatsapp', who: 'maritza', titulo: 'Ninguno', banner: 'assets/esc/lupa.webp', lugar: 'Antesala de la UCI', show: ['calidad', 'confianza', 'tiempo'],
    body: (n, F) => `<p>Diecinueve CV, diecinueve veces «no». ${F.has('uci_escuchada') ? 'Sabes lo de la alarma apagada, aquel domingo. Ella sabe que lo sabes.' : 'Todavía no sabes por qué.'} Entre los descartados hay tres técnicas del piso 3 con ganas de aprender y una enfermera de Lima a la que le faltan cuatro meses para los dos años.</p><p><mark class="clave">Escríbele</mark>. Tienes una sola oportunidad antes de que cierre el tema.</p>`,
    type: 'compose', enviaA: 'begazo', para: 'Para: Lic. Maritza Begazo', boton: 'Enviar', prompt: 'Arma el mensaje.',
    slots: [
      { id: 'abre', t: 'Empiezas por', ops: [
        { id: 'a2', t: 'Licenciada, con ese perfil no vamos a encontrar a nadie.', ok: false, por: 'Puede ser cierto. Ella lo va a oír como «baje la valla».' },
        { id: 'a1', t: 'Licenciada, no quiero traerle a nadie que apague una alarma. Quiero preguntarle cómo se nota eso en una entrevista.', ok: true, por: 'Empiezas por su miedo, no por tu plazo.' },
        { id: 'a3', t: 'Licenciada, el doctor Linares está preguntando por la UCI.', ok: false, por: 'La presión de arriba es justo lo que la hizo aceptar mal hace dos años.' },
      ] },
      { id: 'prop', t: 'Propones', ops: [
        { id: 'p1', t: 'Partir la lista en dos: lo que se trae sabido y lo que se aprende el primer mes con usted. Los nueve siguen ahí.', ok: true, por: 'Nadie le quita un requisito. Cambian de lugar.' },
        { id: 'p2', t: 'Que los dos años sean «deseables».', ok: null, por: 'Razonable. Suena a negociar el precio.' },
        { id: 'p3', t: 'Que acepte a cuatro y, si no funcionan, las cambiamos.', ok: false, por: 'Son personas. Y eso es exactamente lo que le pasó.' },
      ] },
      { id: 'cierra', t: 'Cierras', ops: [
        { id: 'c1', t: 'Una tarde de prueba al lado de una técnica suya, sin tocar pacientes. Usted mira. Usted decide.', ok: true, por: 'Le das ojos, no papeles.' },
        { id: 'c2', t: '¿Le parece si lo conversamos el lunes?', ok: null, por: 'El lunes tendrá otras seis camas en la cabeza.' },
      ] },
    ],
    res: sel => {
      const v = Object.values(sel), mal = ['a2', 'a3', 'p3'].filter(x => v.includes(x)).length, bien = ['a1', 'p1', 'c1'].filter(x => v.includes(x)).length;
      const q = mal ? 'riesgosa' : bien === 3 ? 'buena' : 'aceptable';
      return {
        q, fx: { calidad: q === 'buena' ? 6 : q === 'aceptable' ? 1 : -3, confianza: q === 'buena' ? 4 : q === 'aceptable' ? 0 : -3 }, rel: { maritza: q === 'buena' ? 1 : q === 'riesgosa' ? -1 : 0 },
        flags: q === 'buena' ? ['uci_dos_niveles'] : [], cartera: { uci: q === 'buena' ? 'Cuatro a tarde de prueba' : 'Detenida: ningún CV aprobado' },
        out: q === 'buena' ? '«A prueba», contesta. «A PRUEBA.» Y al minuto: «La de Lima, que venga. Y la bajita del piso 3, la que siempre pregunta. A prueba». Al día siguiente, el correo que te manda ya no tiene nueve requisitos. Tiene cuatro y cinco.' : q === 'aceptable' ? '«Lo pienso», responde. Lo piensa hasta el miércoles. Mientras tanto, la enfermera de Lima firma con otra clínica.' : '«Entonces no encuentren a nadie», responde. Dos camas de la UCI se quedan cerradas otras tres semanas.',
        pro: { ok: 'No le bajaste la valla: le diste otra manera de mirar por encima.', risk: 'Una tarde de prueba es para observar, no para cubrir un turno gratis. Que quede escrito y sea corta.' },
        kusi: [q === 'buena' ? 'celebra' : 'pensando', q === 'buena' ? '¡Dijo «a prueba» tres veces! Eso es un sí con casco.' : 'Oyó el plazo. No te oyó a ti.'],
      };
    },
    mirada: { ve: 'Fíjate en a quién eligió: la que siempre pregunta. No estaba en ninguno de los nueve requisitos. Estaba en lo que te dijo el primer día, si le preguntaste. La gente pide credenciales y elige confianza.' },
  },
  {
    id: 'l7', t: '18:10', ch: 'presencial', who: 'milena', titulo: 'Galletas de agua', banner: 'assets/foto/cafe.webp', lugar: 'Paradero de la avenida Ejército', show: ['personas', 'confianza', 'etica'],
    body: (n, F) => `<p>Bajan juntas hasta el paradero. ${F.has('milena_dicho') ? 'Volvieron a hablarse normal hace unos días, sin que ninguna dijera nada.' : 'Hace días que Milena está callada.'} Saca una galleta de agua de la cartera, la mira y la guarda.</p><p>«Tengo siete semanas», dice. Pasa una combi, y otra. «<mark class="clave">No lo sabe nadie aquí</mark>. Mi contrato vence en el verano y no quiero que Linares haga cuentas. Yo, que me pasé la vida diciéndoles a las demás que no tengan miedo.»</p><p>Se ríe, y de pronto no.</p>`,
    type: 'choice', cotidiano: true, prompt: '¿Qué le dices?',
    choices: [
      { id: 'a', label: '«¿Cómo estás tú?»',
        res: { q: null, fx: { personas: 4 }, rel: { milena: 1 }, flags: ['milena_secreto'],
          out: '«Con sueño. Feliz. Aterrada. Con ganas de aceitunas.» Lo cuenta con los dedos. Deja pasar su combi dos veces. No hablan del contrato.', kusi: ['feliz', 'A veces la mejor pregunta no resuelve nada.'] } },
      { id: 'b', label: '«La ley te protege, incluso en estos meses. Y no tienes que contarlo hasta que quieras.»',
        res: { q: null, fx: { cumplimiento: 2, personas: 2 }, rel: { milena: 1 }, flags: ['milena_secreto'],
          out: '«Ya lo sé, si yo te lo enseñé.» Se queda callada. «No sirve de mucho saberlo a las dos de la mañana.» Te aprieta el brazo antes de subir. «Pero dímelo otra vez el lunes.»', kusi: ['animo', 'Saberlo y sentirlo no llegan juntos.'] } },
      { id: 'c', label: 'No decir nada. Quedarte ahí, con el ruido de las combis.',
        res: { q: null, fx: { personas: 3, confianza: 1 }, rel: { milena: 1 }, flags: ['milena_secreto'],
          out: 'Apoya la cabeza en tu hombro medio minuto. Huele a alcohol en gel. «Gracias por no decirme que todo va a salir bien», dice.', kusi: ['feliz', 'Medio minuto. Bien usado.'] } },
    ],
    mirada: { ve: 'La persona que mejor conoce los derechos de todas tiene miedo de usar el suyo. No es ignorancia: es que las reglas se ven distintas desde adentro. Recuérdalo la próxima vez que alguien te diga «todo bien, señorita».' },
  },
];

// Asistente de Selección · Capítulo 13 · «Las que se quedaron» · Semana 15, viernes · Clínica del Misti, Arequipa.
// Tres meses después del primer ingreso. Lo que la selección no vio, y lo que alguien quiere hacer con el puesto de Milena.
//
// Normas citadas y fuentes consultadas:
// - D.S. 003-97-TR, art. 10 (periodo de prueba de tres meses), art. 18 (renuncia) y art. 29 e), modificado por la Ley 31152: se presume que el
//   despido tiene por motivo el embarazo si ocurre en la gestación o en los 90 días posteriores al parto.
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=35
// - Ley 30709, art. 6: prohibido despedir o no renovar el contrato por motivos vinculados al embarazo o la lactancia.
//   https://diariooficial.elperuano.pe/Normas/obtenerDocumento?idNorma=120025
// - Ley 29973, art. 50: ajustes razonables en el empleo (capítulo 5).
// - D.S. 007-2002-TR, art. 8: turnos con horario nocturno, en lo posible, rotativos (capítulo 11).

const uci = F => F?.has('uci_dos_niveles');
const elv = F => !F?.has('elvira_cesada');

export const CAP = {
  n: 13, titulo: 'Las que se quedaron', dia: 'Semana 15, viernes', foto: 'assets/foto2/mesa-mujeres.webp', lugar: 'Clínica del Misti · Arequipa',
  inicio: '07:00', fin: '19:10', cierreHora: '18:55',
  apertura: 'Tres meses. Llueve en Arequipa, que no sabe muy bien qué hacer con la lluvia. El lunes el primer grupo termina su periodo de prueba, y a ti te toca mirar la lista con otros ojos.', boton: 'Abrir la lista del primer día',
  kusi: 'Hoy se ve qué elegiste. Y qué no podías saber. ¡Dale!',
  lead: 'Separaste un prejuicio de un hecho, repartiste algo que no alcanzaba, dejaste ir al mejor de los 96 y no buscaste reemplazo para alguien que no se había ido.',
  fotoFin: 'assets/foto2/caminan.webp',
  reflexion: '¿Qué persona de esta historia te hizo cambiar de opinión?',
  siguiente: { n: 14, titulo: 'La silla de Milena', dia: 'Semana 16, lunes' },
  rel: { rosario: 0, maritza: 0 },
};

export const CARTERA = F => [
  { id: 'prueba', p: 'Fin del periodo de prueba', j: 'Sor Elena · RR.HH.', d: 0, e: elv(F) ? '49 de 60 siguen' : '48 de 60 siguen' },
  { id: 'noches', p: 'Dos puestos de solo día', j: 'Lic. Rosario', d: 0, e: 'Cuatro personas los piden' },
  { id: 'uci', p: 'UCI', j: 'Lic. Begazo', d: 0, e: uci(F) ? '8 de 12, sin devoluciones' : '3 de 12' },
  { id: 'milena', p: 'Contrato de Milena Cáceres', j: 'Dr. Linares', d: 0, e: 'Vence a fin de mes' },
];

export const FUTURO = {
  yesenia_hechos: ['Revisaste el registro de llamadas antes de hablar de audífonos.', 'La alarma luminosa ya está pedida para todo el piso.'],
  yesenia_mudada: ['A Yesenia la pasaron al día «por seguridad».', 'Ella no lo pidió.'],
  jhon_libre: ['Jhon volvió a Juliaca.', 'Te dejó tres nombres y un paquete de cañihuaco.'],
  linares_frenado: ['Linares no abrió la vacante de Milena.', 'Tardó en entender por qué. Pero lo escribió él.'],
  linares_perfil: ['Escribiste el perfil para reemplazar a Milena.', 'Ella lo encontró en la impresora.'],
  linares_revelado: ['Linares supo del embarazo de Milena por ti.', 'Tenías razón en todo, menos en eso.'],
  milena_carta: ['Milena avisó con una carta corta, sin pedir disculpas.', 'La escribieron juntas.'],
  entrevistas_tu: ['Sor Elena te pidió que entrevistes a su lado.', 'No como asistente que anota.'],
};

export const CHATS = {
  milena: { n: 'Milena Cáceres', sub: 'Analista de Selección', who: 'milena' },
  sor: { n: 'Sor Elena Paz', sub: 'Jefa de Enfermería', who: 'sor' },
  angel: { n: 'Ángel Mamani', sub: 'Técnico · piso 4', who: 'angel' },
  yesenia: { n: 'Yesenia Apaza', sub: 'Técnica · piso 4', who: 'yesenia' },
  edwin: { n: 'Edwin Larico', sub: 'Técnico · piso 4', who: 'edwin' },
  doris: { n: 'Doris Quispe', sub: 'Postulante', who: 'doris' },
  rrhh: { n: 'RR.HH. · Contratos', sub: 'Clínica del Misti', c: '#8C5A3C' },
};

export const WSP = [
  { chat: 'angel', t: '07:05', de: 'Ángel', txt: 'Salió mi control. Todo bien. TODO BIEN 😭 Me falta el de los seis meses. Se lo cuento a usted primero, después a mi mamá.', si: 'angel_atendido_ya' },
  { chat: 'angel', t: '07:05', de: 'Ángel', txt: 'Salió mi control. Está bien. Me falta el de los seis meses. No duermo mucho hasta entonces.', si: 'angel_tarde' },
  { chat: 'edwin', t: '10:20', de: 'Edwin', txt: 'El lunes cumplo tres meses, señorita. Sigo con la carta en la billetera, no sé por qué.', si: 'edwin_protegido' },
  { chat: 'doris', t: '12:45', de: 'Doris', txt: 'Vi el aviso nuevo. ¿Puedo postular otra vez o ya estoy marcada? Esta vez sí digo lo de la enfermera.' },
  { chat: 'yesenia', t: '16:30', de: 'Yesenia', txt: 'Rosario me pidió que le enseñe a hablar de frente. Le dije que lleva tres meses haciéndolo mal 😂', si: 'yesenia_hechos' },
];

export const CORREOS = [
  { t: '07:15', de: 'RR.HH. · Contratos', para: 'Selección', asunto: 'Fin de periodo de prueba', html: '<p>El lunes termina el periodo de prueba del primer grupo. Por favor confirmar que no hay observaciones pendientes. Desde ese día tienen protección contra el despido arbitrario.</p>' },
  { t: '13:10', de: 'Dr. Fernando Linares', para: 'Asistente de Selección', asunto: 'Consulta', html: '<p>¿Puede pasar por mi oficina a la 1:30? Sola, por favor.</p><p>F. Linares</p>' },
];

export const QUIZ = [
  { q: 'El contrato de una trabajadora embarazada vence a fin de mes y la quieren reemplazar «porque la ven cansada». ¿Qué dice la ley?', ops: ['Es libre: el contrato vence', 'No se puede dejar de renovar por motivos vinculados al embarazo', 'Se puede si avisan con un mes', 'Depende del cargo'], ok: 1, por: 'Ley 30709, art. 6. Y si la despiden, se presume que fue por el embarazo salvo que haya una causa justa (D.S. 003-97-TR, art. 29 e).' },
  { q: 'Tú sabes que una compañera está embarazada y ella no lo ha contado. Tu gerente pregunta por ella. ¿Qué haces?', ops: ['Se lo dices para protegerla', 'Frenas la decisión con razones que no la exponen y le avisas a ella', 'Niegas todo', 'Le pides que lo cuente hoy'], ok: 1, por: 'La noticia es de ella. Tú puedes defender el proceso sin contarla.' },
  { q: 'Dicen que una técnica con hipoacusia no atendió un timbre. ¿Por dónde empiezas?', ops: ['Por pasarla al turno de día', 'Por el registro de llamadas y las tres versiones', 'Por sus audífonos', 'Por su expediente médico'], ok: 1, por: 'Primero el hecho. Después, si hace falta, el ajuste; nunca el castigo disfrazado de cuidado.' },
  { q: 'Hay dos puestos de día y cuatro personas que los piden. ¿Qué lo hace justo?', ops: ['Que decida quien pidió primero en secreto', 'Que haya un criterio conocido, una fecha de revisión y se explique a quien no le tocó', 'Que se sortee sin decirlo', 'Que nadie se entere'], ok: 1, por: 'Cuando no alcanza, no hay reparto perfecto. Sí hay reparto explicable.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'n1', t: '07:30', ch: 'sistema', who: null, titulo: 'La lista del primer día', banner: 'assets/esc/planilla.webp', lugar: 'Oficina de Selección', show: ['calidad', 'confianza'],
    body: () => `<p>Pones tu matriz del día 1 al lado de la lista de hoy. Los puntajes de entonces, las personas de ahora.</p><p>La mejor nota de la prueba escrita se fue a los nueve días. La que «no miraba a los ojos» enseña a las nuevas. A nadie le has contado que tú, en tu libreta, le habías puesto un signo de interrogación a Ofelia.</p><p>Milena te pide <mark class="clave">tres cosas para mejorar la próxima selección</mark>. Solo las que estos datos sostengan.</p>`,
    type: 'pick', n: 3, prompt: 'Elige tres conclusiones que los datos permitan.', boton: 'Anotar', resumen: 'Anotaste',
    cols: ['Conclusión', 'En qué se apoya'],
    rows: [
      { id: 'caso', cells: ['La pregunta del caso real anticipó mejor el desempeño que la prueba escrita', 'Comparación de 60 personas'] },
      { id: 'edad', cells: ['Las mayores de 45 rinden más: hay que preferirlas', 'Tres de tres siguen'] },
      { id: 'noche', cells: ['Quien trabajó noches antes se quedó más', '31 de 34 frente a 18 de 26, más o menos'] },
      { id: 'instinto', cells: ['Mi primera impresión acertó casi siempre', 'Lo que recuerdo'] },
      { id: 'falta', cells: ['No sabemos nada de las 312 que no elegimos', 'No hay datos'] },
      { id: 'perfecta', cells: ['El proceso funciona: la mayoría sigue', '49 de 60'] },
    ],
    score: { caso: 3, noche: 3, falta: 3, perfecta: -1, edad: -4, instinto: -3 },
    res: (picks, sc) => {
      const q = sc >= 8 ? 'buena' : sc >= 3 ? 'aceptable' : 'riesgosa';
      return {
        q, fx: { calidad: q === 'buena' ? 6 : q === 'aceptable' ? 2 : -4, etica: picks.includes('edad') ? -3 : 1 },
        out: q === 'buena' ? 'Milena se detiene en la tercera. «Las que no elegimos.» Se queda pensando. «Capaz ahí había veinte Ofelias.» No hay forma de saberlo. Lo escriben igual.' : picks.includes('edad') ? '«Tres personas no son una regla», dice Milena. «Y si en vez de “mayores” dijera “jóvenes”, ya me estarías corrigiendo tú a mí.»' : 'Milena asiente a dos y rodea la otra con lápiz. «Esta te la crees porque te gusta.»',
        pro: { ok: 'Distinguiste lo que sabes de lo que te gustaría creer.', risk: 'Un prejuicio amable sigue siendo un prejuicio. Con la edad, además, es ilegal.', info: 'Compara siempre con lo que dijiste al inicio, por escrito. La memoria edita.' },
        kusi: [q === 'buena' ? 'curioso' : 'pensando', q === 'buena' ? 'Las 312. Uf. Nunca se habla de ellas.' : '¿El dato lo dice, o lo dices tú?'],
      };
    },
    rules: [[LEY, 'Ley 26772: la edad no es criterio, ni a favor ni en contra.']],
    mirada: { ve: 'Solo puedes evaluar a quien contrataste. De las demás no sabes nada, y ahí pueden estar tus peores errores. Quien trabaja en Selección y no se acuerda de eso, con los años se vuelve muy segura.' },
  },
  {
    id: 'n2', t: '08:50', ch: 'llamada', who: 'yesenia', titulo: 'El timbre de la 408', banner: 'assets/esc/reloj.webp', lugar: 'Estación de Enfermería, piso 4', show: ['etica', 'calidad', 'personas'],
    body: () => `<p>Anoche, el paciente de la 408 tocó el timbre y nadie fue durante once minutos. Estaba bien; quería ir al baño. Su hija puso una queja.</p><p>Rosario ya tiene la explicación: <mark class="clave">«Yo sabía que esto iba a pasar. Con todo cariño, pero no oye»</mark>. Quiere pasar a Yesenia al día «por seguridad». Oyes a las tres partes.</p>`,
    type: 'calls', prompt: '¿Qué propones?',
    calls: [
      ['Yesenia Apaza', 'Escribe en su libreta y te la gira', '«La 408 no es mía. La mía es de la 413 a la 422. Está en el rol.» Subraya «mía». Debajo, más pequeño: «Pero si suena y estoy de espaldas, es verdad que no lo oigo. Lo dije el primer día».'],
      ['Registro del panel de llamadas', 'Mabel te lo imprime', '408: 03:12, 03:16, 03:23. Atendido 03:23. Y otras dos noches: 402, nueve minutos; 419, doce minutos. En ninguna de esas noches estaba Yesenia.'],
      ['Fabiola Tejada · tenía la 408', 'Mira a su tía antes de hablar', '«Estaba en la 401, con una vía que se salió. Lo oí. No podía ir.» Pausa. «No sabía que le iban a echar la culpa a ella.»'],
    ],
    choices: [
      { id: 'b', label: 'Aceptar el cambio de Yesenia al día por ahora, hasta que pase la queja. La cuidas a ella también.',
        res: { q: 'riesgosa', fx: { etica: -6, personas: -4 }, rel: { yesenia: -1 }, flags: ['yesenia_mudada'],
          out: 'Yesenia lee el papel. Pierde las noches, que pagan más, por un timbre que no era suyo. «Es por tu seguridad», le dice Rosario, de espaldas. Yesenia no contesta. No la oyó.',
          pro: { ok: 'Quisiste bajar la tensión.', risk: 'La castigaste por una sospecha y lo llamaste cuidado. El panel decía otra cosa y lo tenías en la mano.' },
          kusi: ['indignado', '¡La 408 no era suya!'] } },
      { id: 'a', label: 'Responder la queja con el registro: faltaban manos, no oídos. Y pedir avisos de luz para todo el piso, que a Yesenia le sirven y a las demás también.',
        res: { q: 'buena', fx: { etica: 6, calidad: 4, personas: 4, confianza: -1 }, rel: { yesenia: 1 }, flags: ['yesenia_hechos'],
          out: 'Rosario lee el registro dos veces. «Yo la aprecio», dice, y es verdad. «Por eso me preocupaba.» Mira a Fabiola, que mira el piso. Se pone roja hasta el cuello. No pide disculpas en ese momento. Al mediodía la ves escribiendo algo en la libreta de Yesenia.',
          pro: { ok: 'Fuiste primero al hecho y después al ajuste. Las dos cosas eran ciertas: no fue ella, y le hacía falta la luz desde el primer día.', risk: 'El ajuste que ella pidió hace tres meses se quedó en la inducción. Eso es de la clínica, y un poco tuyo.', info: 'Un ajuste bien pensado casi siempre le sirve a alguien más. Pregúntale a la que estaba en la 401.' },
          kusi: ['celebra', 'No eran oídos. Eran manos.'] } },
      { id: 'c', label: 'Decirle a Rosario que está discriminando a Yesenia y que, si insiste, lo vas a reportar.',
        res: { q: 'aceptable', fx: { etica: 2, confianza: -4 }, rel: { rosario: -2 },
          out: '«¿Yo?», dice Rosario. «¿Yo, que le enseñé a usar la bomba?» Se cierra. Tenías razón en el fondo. El registro se queda sobre el mostrador y nadie lo lee.',
          pro: { ok: 'Lo que proponía era injusto y lo nombraste.', risk: 'La palabra era exacta y llegó antes que la prueba. Se puso a defenderse y dejó de escuchar.' },
          kusi: ['pensando', 'Tenías el papel perfecto en la mano…'] } },
    ],
    rules: [[LEY, 'Ley 29973, art. 50: los ajustes razonables los hace el empleador en el puesto de trabajo.']],
    mirada: { ve: 'Rosario no odia a Yesenia. Le enseñó la bomba, le guarda almuerzo. Y a la primera falla buscó la explicación donde ya la esperaba. Los prejuicios más difíciles de ver son los de la gente que nos quiere bien.', visual: { tipo: 'linea', titulo: 'La noche de la 408', hitos: [['03:10', 'Fabiola entra a la 401'], ['03:12', 'Primer timbre'], ['03:16', 'Segundo timbre'], ['03:23', 'La atienden'], ['07:00', 'Ya hay una culpable'], ['08:50', 'Alguien pide el registro']] } },
  },
  {
    id: 'n3', t: '10:30', ch: 'documento', who: 'ofelia', titulo: 'Dos puestos de día', banner: 'assets/esc/pendulo.webp', lugar: 'Oficina de Sor Elena', show: ['etica', 'personas', 'calidad'],
    body: (n, F) => `<p>Se abren dos puestos sin noches. Los piden cuatro personas. Sor Elena te pide una propuesta: «Tú no las tratas todos los días. Por eso».</p><p>Ofelia dejó su hoja doblada, casi escondida bajo el kárdex. ${F.has('rol_callado') ? 'Nunca te dijo que el rol la estaba agotando. Tú tampoco preguntaste dos veces.' : ''} <mark class="clave">Esta vez no hay una respuesta que no le cueste a alguien</mark>.</p>`,
    type: 'pick', n: 2, prompt: 'Elige a dos. Las otras dos lo sabrán hoy.', boton: 'Proponer', resumen: 'Propones a',
    cols: ['Quién', 'Lo que escribió'],
    rows: [
      { id: 'ofelia', cells: ['Ofelia Quispe, 52', '«Las noches me cuestan. Puedo seguir si hace falta.» Mabel recomienda reducirle noches. No dice por qué'] },
      { id: 'fabiola', cells: ['Fabiola Tejada, 28', '«Mi mamá se dializa tres veces por semana, a las seis de la mañana. La llevo yo»'] },
      { id: 'edwin', cells: ['Edwin Larico, 41', '«Quiero terminar un curso de emergencias. Es de noche. Dura cuatro meses»'] },
      { id: 'flor', cells: ['Flor Ccallo, 31', '«Mi hija entra a primero de primaria y no tengo con quién dejarla en la noche»'] },
    ],
    score: { ofelia: 3, fabiola: 3, flor: 3, edwin: 1 },
    res: picks => {
      const nom = { ofelia: 'Ofelia', fabiola: 'Fabiola', edwin: 'Edwin', flor: 'Flor' }, fuera = Object.keys(nom).filter(k => !picks.includes(k));
      const eco = {
        ofelia: 'Ofelia dice «no se preocupe, señorita, yo me organizo», y te das cuenta de que es la tercera vez que te lo dice. Esta vez ya sabes que hay que buscar otra salida: menos noches, no cero.',
        fabiola: 'Fabiola pregunta si puede cambiar turnos por su cuenta. Rosario, a su lado, no abre la boca. Le cuesta.',
        edwin: 'Edwin asiente. «El curso se abre de nuevo en agosto», dice. Ya lo había averiguado, por si acaso.',
        flor: 'Flor no dice nada. Pide permiso para salir diez minutos a llamar a su hermana.',
      };
      return {
        q: picks.includes('ofelia') ? 'buena' : 'aceptable', fx: { personas: 2, etica: picks.includes('ofelia') ? 4 : 1, tiempo: -1 }, flags: picks.includes('ofelia') ? ['ofelia_dia'] : [],
        cartera: { noches: picks.map(p => nom[p]).join(' y ') + '; se revisa en cuatro meses' },
        out: `Sor Elena firma sin discutir y te pasa el lapicero. «A las otras dos se lo dices tú.» ${fuera.map(k => eco[k]).join(' ')}`,
        pro: { ok: picks.includes('ofelia') ? 'Atendiste primero la recomendación de Salud Ocupacional; no hacía falta saber el motivo.' : 'Elegiste con razones que se pueden decir en voz alta.', risk: picks.includes('ofelia') ? 'Alguien con una necesidad real se quedó fuera. No lo suavices.' : 'Había una recomendación de Mabel en la mesa. Esa no compite con las demás: se atiende.', info: 'Ponle fecha de revisión. Un puesto de día «para siempre» es el favor que nadie más podrá pedir.' },
        kusi: ['pensando', 'No hay celebración hoy. Y está bien.'],
      };
    },
    rules: [[LEY, 'Ley 29783: el empleador cuida la salud en el puesto; una recomendación de Salud Ocupacional se atiende.'], [BP, 'Criterio conocido, fecha de revisión y una explicación a quien no le tocó.']],
    mirada: { ve: 'Te vas a encontrar muchas veces con cuatro razones buenas y dos lugares. Quien te diga que hay una fórmula no ha tenido que caminar después por el pasillo. Lo que sí puedes hacer es que las que quedaron fuera sepan por qué, cuándo se revisa, y que lo oigan de ti.' },
  },
  {
    id: 'n4', t: '11:50', ch: 'presencial', who: 'jhon', titulo: 'El mejor de los 96', banner: 'assets/foto/acuerdo.webp', lugar: 'Banca del patio, bajo el alero', show: ['personas', 'calidad'],
    body: (n, F) => `<p>Jhon Ccori trae su carta de renuncia en una mica, con los treinta días contados. ${F.has('jhon_verificado') ? 'Esperaste cuatro días por su título cuando era más fácil tacharlo.' : 'Casi se queda fuera por un título que no aparecía.'} Es el mejor técnico del piso. Lo dice hasta Rosario.</p><p>La lluvia hace un ruido raro sobre las calaminas. «No es por el trabajo, señorita», empieza.</p><p><mark class="clave">Puedes preguntarle dos cosas</mark>.</p>`,
    type: 'ask', max: 2, prompt: 'Elige dos preguntas. No es para convencerlo.',
    opts: [
      { id: 'porque', label: '¿Qué pasó?', info: '«Mi hijo menor me habla de usted.» Se ríe por la nariz. «Tres meses por celular. El domingo fui y se escondió detrás de su mamá.» Mira la mica. «Yo vine por ellos. Eso es lo gracioso.»' },
      { id: 'aviso', label: '¿Hubo algo que te debimos preguntar antes?', info: 'Lo piensa en serio. «En la entrevista me preguntaron si podía mudarme. Dije que sí. Nadie me preguntó si quería.» Se apura: «No es reclamo. Yo tampoco me lo pregunté».' },
      { id: 'quedar', label: '¿Hay algo que podamos hacer?', info: '«¿Traer Juliaca?» Sonríe. Después, más bajo: «Si un día abren allá, me llama. Aunque sea para la limpieza». Lo dice en broma, y te deja el número de su esposa por si cambia el suyo.' },
      { id: 'quien', label: '¿A quién llamarías tú en tu lugar?', info: 'Ya lo traía escrito, en el reverso de un boleto de bus: tres nombres. «La segunda es tímida. No la descarten por eso.»' },
    ],
    res: picks => ({
      q: null, fx: { personas: 4, calidad: picks.includes('quien') || picks.includes('aviso') ? 4 : 1 }, rel: { jhon: 1 }, flags: ['jhon_libre'].concat(picks.includes('aviso') ? ['pregunta_quieres'] : []),
      cartera: { prueba: 'Jhon Ccori renuncia; 30 días' },
      out: 'Antes de irse saca de la mochila un paquete de cañihuaco envuelto en papel de cuaderno. «Es de mi mamá. Para usted y para la señorita Milena, que últimamente come galletas de agua.» No se le escapa nada. Por eso era el mejor.',
      kusi: ['triste', 'Hicieron todo bien. Y se va. Las dos cosas.'],
    }),
    mirada: { ve: 'Jhon cumplió los tres requisitos, pasó cuatro filtros y era exactamente quien parecía. No hubo ningún error que corregir. Hay salidas que no son una falla del proceso ni de la persona: son la vida, que tenía otra dirección. Aprende a reconocerlas, o te vas a culpar por todas.' },
  },
  {
    id: 'n5', t: '13:30', ch: 'presencial', who: 'linares', titulo: '«Sola, por favor»', banner: 'assets/foto2/entrevista-cv.webp', lugar: 'Gerencia de Operaciones', show: ['etica', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>Linares cierra la puerta y te ofrece un café, cosa que no ha hecho nunca.</p><p>«El contrato de Milena vence a fin de mes. La veo cansada, distraída. ${F.has('milena_cubierta') ? 'Usted ha crecido mucho, incluso con lo de las citaciones, que ya le perdoné.' : F.has('milena_dicho') ? 'Lo de las citaciones, que admitió, y ahora esto.' : 'Lo de las citaciones, y ahora esto.'} <mark class="clave">Vaya armando el perfil para buscar a alguien.</mark> Con discreción.» Revuelve el café. «O pensemos en usted. Usted ya hace la mitad de su trabajo.»</p><p>Es verdad que haces la mitad. Sabes por qué. Y él no.</p>`,
    type: 'choice', dilema: true, prompt: '¿Qué le contestas?',
    choices: [
      { id: 'c', label: 'Decirle que Milena está embarazada, y que por eso no puede dejar de renovarle. Es la forma más segura de detenerlo.',
        res: { q: 'riesgosa', fx: { cumplimiento: 2, etica: -5, personas: -5 }, rel: { milena: -2 }, flags: ['linares_revelado'], cartera: { milena: 'Linares lo sabe, y no por ella' },
          out: 'Funciona. Linares se pone blanco y cancela todo. A las dos y cuarto felicita a Milena en el pasillo, delante de tres personas. Ella sonríe, agradece y te busca con la mirada. Sigue sonriendo.',
          pro: { ok: 'Tenías razón en la ley, y lo frenaste.', risk: 'Usaste lo único que ella te pidió que no usaras. Se podía frenar sin eso.' },
          kusi: ['triste', 'Era su noticia…'] } },
      { id: 'a', label: 'Decirle que no puedes armar ese perfil: no hay ninguna evaluación que diga que trabaja mal. Que si hay algo, se lo diga a ella. Y que «la veo cansada» es una frase que no querría ver escrita.',
        res: { q: 'buena', fx: { etica: 7, cumplimiento: 5, confianza: -1 }, flags: ['linares_frenado'], cartera: { milena: 'Sin vacante: primero, una conversación con ella' },
          out: 'Deja la cucharita. Es médico, no es tonto. Te mira un segundo de más, y ves cómo se le ordena algo detrás de los anteojos. No pregunta. Tú no dices. «Entiendo», dice despacio. «Entonces haga de cuenta que el café era por el buen trabajo.» El café sigue lleno. En la escalera te tiemblan un poco las piernas: también te acaba de ofrecer un ascenso.',
          pro: { ok: 'Defendiste el proceso y no la expusiste. No mentiste ni una vez.', risk: 'Puede haberlo adivinado. Avísale a Milena hoy, antes de que se entere por otro lado.', info: 'Si el contrato no se renovara por un motivo vinculado al embarazo, sería ilegal. Él ya no podría decir que nadie se lo advirtió.' },
          kusi: ['celebra', '¡Y sin decir ni una palabra de más!'] } },
      { id: 'b', label: 'Decirle que lo vas armando, y ganar unos días para avisarle a Milena.',
        res: { q: 'aceptable', fx: { etica: -3, confianza: 2, tiempo: 1 }, flags: ['linares_perfil'], cartera: { milena: 'Perfil de reemplazo en borrador' },
          out: 'Lo escribes a medias, sin ganas, para tener algo que mostrar. Lo mandas a imprimir y te llaman del piso 4. Cuando vuelves, Milena está de pie junto a la impresora. Lee «Analista de Selección». Lee la fecha.',
          pro: { ok: 'Pensabas decírselo. De verdad.', risk: 'Un «sí» para ganar tiempo es un sí hasta que lo deshaces. Y el papel no explica intenciones.' },
          kusi: ['preocupado', 'La impresora. Ay, no.'] } },
    ],
    rules: [[LEY, 'Ley 30709, art. 6: no se puede despedir ni dejar de renovar un contrato por motivos vinculados al embarazo o la lactancia.'], [LEY, 'D.S. 003-97-TR, art. 29 e): si despiden a una trabajadora gestante, se presume que fue por eso salvo que se pruebe una causa justa.']],
    mirada: { ve: 'Linares te ofreció algo que querías con algo que no debías. Pasa más de lo que parece, y casi siempre con café. No necesitabas contar el secreto de nadie: bastaba con preguntar cuál era el motivo y si lo podía escribir.', visual: { tipo: 'cambio', titulo: 'Frenar sin exponer', pares: [['«Está embarazada»', '«¿Qué evaluación lo sustenta?»'], ['«No puede hacer eso»', '«¿Ese motivo lo pondría por escrito?»'], ['«Voy armando el perfil»', '«No hay vacante: hay una persona»']] } },
  },
  {
    id: 'n6', t: '15:30', ch: 'documento', who: 'milena', titulo: 'Una carta sin disculpas', banner: 'assets/esc/escritorio.webp', lugar: 'Oficina de Selección, con llave', show: ['personas', 'cumplimiento', 'confianza'],
    body: (n, F) => `<p>${F.has('linares_revelado') ? 'Milena no te habla durante veinte minutos. Después gira su pantalla hacia ti. «Ya que lo contaste tú, por lo menos ayúdame a escribirlo.»' : F.has('linares_perfil') ? 'Se lo explicas todo. Te cree, o decide creerte. «La próxima vez me lo dices antes de encender la impresora.» Gira su pantalla.' : 'Se lo cuentas con la puerta cerrada: lo que dijo él y lo que no dijiste tú. Se queda muy quieta. «Ya. Se acabó lo de las galletas a escondidas.» Gira su pantalla.'}</p><p>Su borrador empieza así: «Lamento informar…». <mark class="clave">Lleva doce años corrigiendo cartas ajenas.</mark></p>`,
    type: 'builder', prompt: 'Ayúdala a armar la carta a Recursos Humanos.', boton: 'Imprimir la carta',
    bloques: [
      { id: 'dice', t: 'Lo que informa', n: 2, ops: [
        { id: 'd1', t: 'Que está gestando y la fecha probable de parto.', ok: true, por: 'Lo necesario para planificar.' },
        { id: 'd2', t: 'Que adjunta el certificado médico.', ok: true, por: 'Deja constancia, y que le sellen la copia.' },
        { id: 'd3', t: 'Que lamenta los inconvenientes que esto pueda causar.', ok: false, por: 'La borra antes de que termines de leerla. La vuelve a escribir. La borra.' },
        { id: 'd4', t: 'Que ha tenido náuseas y por eso bajó su rendimiento.', ok: false, por: 'Nadie le ha señalado nada por escrito. No tiene que defenderse de una frase de pasillo.' },
      ] },
      { id: 'pide', t: 'Lo que pide', n: 2, ops: [
        { id: 'p1', t: 'Que Salud Ocupacional revise su puesto y sus horarios.', ok: true, por: 'Es una clínica: hay riesgos que evaluar.' },
        { id: 'p2', t: 'Coordinar con tiempo quién cubre Selección durante su licencia.', ok: true, por: 'Cubrir no es reemplazar. Conviene que lo diga ella primero.' },
        { id: 'p3', t: 'Que no se comente con nadie, ni siquiera con RR.HH.', ok: false, por: 'La carta es para RR.HH. Pedir reserva sí; pedir lo imposible, no.' },
      ] },
      { id: 'cierra', t: 'Cómo termina', n: 1, ops: [
        { id: 'c1', t: '«Quedo atenta. Milena Cáceres.»', ok: true, por: 'Corto. Como las cartas de quien sabe que tiene derecho.' },
        { id: 'c2', t: '«Prometo dejar todo listo para que no se note mi ausencia.»', ok: false, por: 'Se va a notar. Que se note.' },
      ] },
    ],
    res: (buenos, total) => {
      const k = buenos / total, q = k >= .99 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return {
        q, fx: { cumplimiento: q === 'riesgosa' ? 0 : 4, personas: q === 'buena' ? 5 : 2 }, flags: ['milena_carta'], cartera: { milena: 'Aviso entregado, con cargo' },
        out: q === 'buena' ? 'Seis líneas. Las lee en voz alta y se le quiebra la voz en «fecha probable». Va ella sola a entregarla. Vuelve con el sello en la copia y una mandarina que le regaló Mabel, que por supuesto ya sabía.' : q === 'aceptable' ? 'La carta sale con una disculpa de más. «Déjala», dice. «Es que soy yo.» La entrega y vuelve con el sello.' : 'La carta queda larga y se defiende de cosas que nadie le preguntó. La entrega igual. En RR.HH. le sellan la copia y la felicitan, y ella se queda pensando para qué escribió tanto.',
        pro: { ok: 'Un aviso con cargo de recepción protege. Y ordena lo que viene.', risk: 'Haberlo contado no la obliga a contar nada más.', info: 'Guarda siempre la copia sellada. Vale para esto y para casi todo.' },
        kusi: [q === 'buena' ? 'feliz' : 'animo', 'Doce años corrigiendo «lamento». Le tocaba.'],
      };
    },
    rules: [[LEY, 'D.S. 003-97-TR, art. 29 e), y Ley 30709: protección durante la gestación y la lactancia.'], [BP, 'Todo aviso importante, por escrito y con cargo de recepción.']],
    mirada: { ve: 'Ayudar no fue escribirle la carta. Fue estar al lado mientras tachaba «lamento». Las cartas que más cuesta escribir suelen ser las más cortas, porque hay que sacarles el miedo palabra por palabra.' },
  },
  {
    id: 'n7', t: '17:10', ch: 'presencial', who: 'sor', titulo: 'A quién habría dicho que no', banner: 'assets/foto/mentora.webp', lugar: 'Capilla de la clínica, última banca', show: ['confianza', 'personas', 'calidad'],
    body: (n, F) => `<p>Sor Elena está sentada con los zapatos afuera. Nunca le habías visto los pies. Treinta años de pasillos.</p><p>«Voy a decirte algo y no lo anotas. Al muchacho Mamani yo le habría dicho que no. El primer día le vi las manos y dije: no.» Se soba un tobillo. «Anoche una señora se nos iba, y el que no soltó la mano fue él. No le temblaba. <mark class="clave">Treinta años eligiendo gente, y no lo vi.</mark>»</p><p>Se queda callada. «Begazo lo quiere para la UCI, encima.»</p>`,
    type: 'choice', cotidiano: true, prompt: '¿Qué le dices?',
    choices: [
      { id: 'a', label: '«Yo le puse un signo de interrogación a Ofelia. En mi libreta. Nunca se lo dije a nadie.»',
        res: { q: null, fx: { confianza: 4, personas: 3 }, rel: { sor: 1 }, flags: ['entrevistas_tu'],
          out: 'Se ríe tan fuerte que se tapa la boca y mira al altar. «Entonces ya somos dos.» Busca los zapatos con el pie. «El lunes hay entrevistas a las seis. No quiero que anotes. Quiero que preguntes.»', kusi: ['celebra', '¡Vas a preguntar tú!'] } },
      { id: 'b', label: '«¿Y qué le vio usted a la señora Ofelia que los demás no?»',
        res: { q: null, fx: { calidad: 3, confianza: 3 }, rel: { sor: 1 }, flags: ['entrevistas_tu'],
          out: '«Que no me mintió con las noches. La gente que te dice lo que le cuesta te va a avisar cuando algo salga mal.» Lo piensa. «Eso debería estar en tu matriz.» Se pone de pie con un quejido. «El lunes a las seis. Preguntas tú.»', kusi: ['curioso', 'Lo que cuesta. Anótalo. Bueno, no lo anotes.'] } },
      { id: 'c', label: '«¿Y ahora cómo hacemos para no equivocarnos?»',
        res: { q: null, fx: { confianza: 3, personas: 2 }, rel: { sor: 1 }, flags: ['entrevistas_tu'],
          out: '«Uy, hija. No hacemos.» Se amarra un pasador. «Nos equivocamos con más cuidado. Dos personas mirando, no una. Por eso el lunes, a las seis, entras tú conmigo. Y preguntas.»', kusi: ['animo', '«Con más cuidado.» Me lo quedo.'] } },
    ],
    mirada: { ve: 'La persona que más sabe de elegir gente en esta clínica acaba de contarte su error, descalza. No perdió autoridad. Fíjate en eso cuando te toque a ti tener treinta años de experiencia y una duda.' },
  },
  {
    id: 'n8', t: '18:20', ch: 'presencial', who: 'milena', titulo: 'La silla', banner: 'assets/foto2/caminan.webp', lugar: 'Puerta de Emergencia', show: ['confianza', 'personas'],
    body: (n, F) => `<p>Dejó de llover y el Misti apareció blanco, de golpe, detrás de los edificios. Es la misma puerta del primer café. ${F.has('linares_revelado') ? 'Milena todavía está dolida, y vino igual.' : 'Milena trae dos, y el suyo es de manzanilla.'}</p><p>«RR.HH. va a necesitar que alguien cubra Selección cuatro o cinco meses. No es un regalo: vas a tener a Linares, a Begazo y a treinta y tantas vacantes. Y lo más feo: después vuelvo.» Sopla su vaso. «<mark class="clave">Les dije que te preguntaran a ti primero. Pero quería preguntarte yo.</mark>»</p>`,
    type: 'choice', cotidiano: true, prompt: '¿Qué le respondes?',
    choices: [
      { id: 'a', label: '«Sí. Con el sueldo de lo que voy a hacer, y por escrito.»',
        res: { q: null, fx: { confianza: 4, cumplimiento: 2 }, rel: { milena: 1 }, flags: ['silla_si'],
          out: 'Milena levanta su manzanilla. «Eso. Eso es lo primero que te enseñé y lo último que esperaba que usaras conmigo.» Por la puerta entra una ambulancia. Las dos se hacen a un lado, a la vez, sin mirarse.', kusi: ['celebra', '¡Por escrito! ¡Mi orgullo!'] } },
      { id: 'b', label: '«Me da miedo. ¿Y si hago lo de las citaciones, pero peor?»',
        res: { q: null, fx: { personas: 3, confianza: 2 }, rel: { milena: 1 }, flags: ['silla_miedo'],
          out: '«Lo vas a hacer. Distinto, pero lo vas a hacer.» Lo dice como quien da una buena noticia. «Y vas a llamar a la persona y le vas a decir que fuiste tú. A mí me lo enseñó una asistente.»', kusi: ['feliz', 'El miedo también viene al trabajo. Que se siente al lado.'] } },
      { id: 'c', label: '«Déjame pensarlo hasta el lunes. Quiero entrevistar con Sor Elena primero.»',
        res: { q: null, fx: { calidad: 3, confianza: 2 }, rel: { milena: 1 }, flags: ['silla_pensar'],
          out: 'Asiente, sorprendida. «A mí me lo propusieron y dije que sí antes de que terminaran la frase. Me tomó dos años darme cuenta de que no sabía a qué.» Choca su vaso con el tuyo. «Hasta el lunes, entonces.»', kusi: ['pensando', 'Pensar también es contestar.'] } },
    ],
    mirada: {
      ve: 'Hace quince semanas no sabías dónde estaba Emergencia. Elegiste a sesenta personas, y ellas te fueron mostrando todo lo que una matriz no ve: quién pregunta, quién esconde la mano, quién se queda cuando nadie mira. Te equivocaste con algunas. Unas se fueron y no fue tu culpa; otras se quedaron y tampoco fue solo mérito tuyo. El lunes hay una silla vacía a tu lado. O debajo de ti.',
      visual: { tipo: 'linea', titulo: 'Quince semanas', hitos: [['Semana 1', '214 CV y un café'], ['Semana 2', 'Sesenta nombres'], ['Semana 3', 'La número 26'], ['Semana 6', 'La aguja'], ['Semana 15', 'Las que se quedaron'], ['Semana 16', 'La silla de Milena…']] },
    },
  },
];

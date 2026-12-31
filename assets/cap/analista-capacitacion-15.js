// Analista de Capacitación y Desarrollo · Capítulo 15 · «Dos maneras de cobrar» · Semana 3, viernes.
// Hilo: Cumbe y Chimú se sientan en la misma sala. Sale mejor de lo esperado. Y a las 16:40, Gerencia pide las notas para algo que nadie avisó.
// Normas citadas:
// - Ley 29733, art. 6 (principio de finalidad).
//   https://www.smv.gob.pe/Uploads/Ley_29733_vigente_2025.pdf
// - Fusión por absorción: los contratos continúan; la fusión no es causa de despido.
//   https://elperuano.pe/noticia/263452-fusion-empresarial-que-pasa-con-los-trabajadores-conoce-sus-derechos-y-beneficios-garantizados

export const CAP = {
  n: 15, titulo: 'Dos maneras de cobrar', dia: 'Semana 3, viernes', foto: 'assets/foto2/reunion-circulos.webp',
  lugar: 'Agencia Cumbe · Cajamarca',
  inicio: '08:00', fin: '19:00', cierreHora: '18:45',
  apertura: 'Viernes, Cajamarca otra vez. Veinte asesores de Cumbe y diez de Chimú comparten una sala por primera vez. Se sentaron en dos mitades, con un pasillo vacío en el medio.', boton: 'Entrar por el pasillo',
  kusi: 'Mira ese pasillo. Cabe un río ahí.',
  lead: 'Juntaste a dos grupos que se tenían miedo, dejaste que un desacuerdo enseñara más que un taller, le respondiste a Gerencia quién aprende de quién y defendiste para qué era una evaluación.',
  fotoFin: 'assets/foto2/pasillo.webp',
  reflexion: 'Si una persona te cuenta en qué falla porque le dijiste que era para ayudarla, ¿qué le debes?',
  siguiente: { n: 16, titulo: 'Para qué era la prueba', dia: 'Semana 4, lunes' },
};

export const CARTERA = [
  { id: 'encuentro', p: 'Encuentro Cumbe y Chimú', j: 'Tú', d: 0, e: '9:00, treinta personas' },
  { id: 'observacion', p: 'Observación en campo', j: 'Ruth · Kevin', d: 0, e: 'Primeras diez, hoy' },
  { id: 'respuesta', p: '¿Quién aprende de quién?', j: 'Elvira', d: 4, e: 'Hoy a las 15:00' },
  { id: 'puestos', p: 'Respuesta sobre los puestos', j: 'Elvira', d: 4, e: 'Sin respuesta' },
  { id: 'sandra', p: 'Sandra', j: 'Sandra', d: 1, e: 'Descansando' },
];

export const FUTURO = {
  sala_mezclada: ['Lograste que los dos grupos trabajaran juntos.', 'Ya hay siete parejas que quieren visitarse.'],
  sala_partida: ['Los dos grupos terminaron el día como empezaron: separados.', 'Habrá que volver a intentarlo.'],
  desacuerdo_util: ['Convertiste la pelea entre Kevin y Wilder en la mejor parte del día.', 'Los dos cambiaron algo.'],
  respuesta_matices: ['Le dijiste a Elvira qué aprende cada lado y qué no sabes todavía.', 'Aprobó probarlo en tres agencias.'],
  respuesta_bonita: ['Le dijiste a Elvira lo que quería oír.', 'Aprobó un plan que no aguanta preguntas.'],
  notas_protegidas: ['Te negaste a entregar las evaluaciones para decidir quién se va.', 'El lunes, Elvira quiere verte.'],
  notas_entregadas: ['Entregaste las evaluaciones para elegir a sesenta.', 'Wilder tenía escrito «necesita apoyo con el sistema».'],
  wilder_verdad: ['Le dijiste a Wilder lo que podías decirle.', 'No le dijo a nadie. Sabe que hay más.'],
};

export const CHATS = {
  grupo: { n: 'Desarrollo · Chimú', sub: 'Lorena y tú', c: '#2F6B3F' },
  lorena: { n: 'Lorena Villanueva', sub: 'Jefa de Desarrollo', who: 'lorena' },
  victor: { n: 'Víctor Alvarado', sub: 'Gerente regional', who: 'victor' },
  kevin: { n: 'Kevin Paredes', sub: 'Asesor · El Porvenir', c: '#3D6E8F', who: 'kevin' },
  sandra: { n: 'Sandra Rojas', sub: 'Asesora de negocios', who: 'sandra' },
  wilder: { n: 'Wilder Chilón', sub: 'Asesor · Cajamarca', c: '#2B7A78', who: 'wilder' },
  edelmira: { n: 'Edelmira Tafur', sub: 'Formadora · Cajamarca', c: '#7A5C1E', who: 'edelmira' },
};

export const WSP = [
  { chat: 'edelmira', t: '07:50', de: 'Edelmira', txt: 'ya hice caldo para treinta y dos por si traen más' },
  { chat: 'sandra', t: '08:30', de: 'Sandra', txt: 'Dormí once horas. No voy a contestar más hoy. Suerte 🙂', si: 'sandra_cuidada' },
  { chat: 'sandra', t: '08:30', de: 'Sandra', txt: 'Ya estoy en la agencia. Dame un ratito, que me siento un poco mareada.', si: 'sandra_presionada' },
  { chat: 'victor', t: '14:10', de: 'Víctor', txt: 'Dos de mis administradores quieren hacer lo de las visitas acompañadas. Yo no les dije nada. ¿Tú?' },
  { chat: 'kevin', t: '15:45', de: 'Kevin', txt: 'Don Lizandro pagó ayer. Los 180. Sin papel. Me lo acaba de decir Wilder. Ya van cinco cosas que no sabía.', si: 'kevin_aprende' },
  { chat: 'lorena', t: '16:45', de: 'Lorena', txt: '¿Leíste el correo de Elvira? No contestes. Llámame. No, espera. Contesta tú, pero llámame antes.' },
  { chat: 'wilder', t: '18:05', de: 'Wilder', txt: 'Señorita, disculpe. Mi primo de sistemas dice que pidieron la lista de los que fallan. ¿Es la nuestra?' },
];

export const CORREOS = [
  { t: '08:10', de: 'Patricia Chu · Riesgos', para: 'Analista de Capacitación; Lorena Villanueva', asunto: 'Primer corte de los 20 del taller', html: '<p>Tres semanas después del taller: la colocación del grupo pasó de −18 % a <b>−7 %</b>. Las promesas de pago cumplidas siguen en 58 %.</p><p>De la mora no digo nada hasta los 90 días. Y tú tampoco, por favor.</p>' },
  { t: '16:40', de: 'Elvira Cabanillas · Gerencia General', para: 'Lorena Villanueva; Analista de Capacitación', asunto: 'Reservado · Cajamarca', html: '<p>El Directorio aprobó la integración con una condición: mantener <b>60 de los 90 asesores</b>.</p><p>Quiero hacerlo de la manera más justa posible, con datos y no con preferencias. Por eso necesito para el lunes las evaluaciones que están tomando: notas, observaciones y comentarios de cada uno.</p><p>Por favor, no lo comenten todavía.</p><p>Elvira</p>' },
];

export const QUIZ = [
  { q: 'Dijiste por escrito que una evaluación era para dar apoyo. Gerencia la pide para decidir ceses. ¿Qué haces?', ops: ['Entregarla: es información de la empresa', 'Negarte a ese uso y explicar por qué, con el documento en la mano', 'Entregarla sin nombres', 'Borrarla'], ok: 1, por: 'Los datos se usan para el fin que se informó (Ley 29733, art. 6). Y si la usas así, nadie volverá a mostrar en qué falla.' },
  { q: '¿La absorción de una empresa justifica por sí sola un despido?', ops: ['Sí, siempre', 'No: el vínculo continúa y hace falta una causa legal con su procedimiento', 'Sí, si se avisa', 'Solo con los más antiguos'], ok: 1, por: 'Los contratos continúan con la nueva empresa. La fusión, por sí sola, no es causa de despido.' },
  { q: 'Dos personas discuten qué método es mejor frente al grupo. ¿Qué haces como facilitadora?', ops: ['Decidir quién gana', 'Cambiar de tema', 'Pedirles que cada uno pruebe el método del otro con el mismo caso', 'Pedirles que se disculpen'], ok: 2, por: 'El desacuerdo es material de aprendizaje si se convierte en una prueba y no en un duelo.' },
  { q: 'La colocación pasó de −18 % a −7 % tres semanas después del taller. ¿Qué puedes afirmar?', ops: ['Que el taller funcionó', 'Que la colocación se está recuperando, y que la mora se sabrá a los 90 días', 'Que ya no hay que medir', 'Que Víctor tenía razón'], ok: 1, por: 'Dices lo que el dato muestra y la fecha del que falta.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'e1', t: '08:15', ch: 'documento', who: null, titulo: 'El pasillo del medio', banner: 'assets/foto/plano-equipo.webp', lugar: 'Sala comunal, Cajamarca', show: ['calidad', 'personas', 'tiempo'],
    body: (n, F) => `<p>${F.has('ronald_dentro') ? 'Ronald llegó con las manos vacías y una bufanda. Mira la sala y dice bajito: «Si empezamos hablando de valores, los perdimos».' : 'Hoy facilitas tú. Miras las dos mitades de la sala y te tiembla el plumón.'}</p><p>Tienes tres horas. <mark class="clave">Ordena la mañana para que ese pasillo desaparezca sin que nadie lo ordene</mark>.</p>`,
    type: 'secuencia', prompt: 'Ordena la mañana. Usa las flechas.', boton: 'Empezar',
    items: [
      { id: 'caldo', t: 'Caldo verde de pie, sin sillas y sin nombres de empresa en la credencial', por: 'Comer juntos antes de hablar. Edelmira lo sabe hace veintisiete años.' },
      { id: 'reglas', t: 'Decir para qué es el día y qué pasará con lo que se observe', por: 'Después de lo del miércoles, nadie se suelta sin saber esto.' },
      { id: 'error', t: 'En parejas mezcladas, cada quien cuenta el crédito que peor le salió', por: 'Presumir separa. Contar un fracaso acerca.' },
      { id: 'caso', t: 'Resolver el mismo caso con los dos métodos', por: 'Ahora sí hay confianza para comparar.' },
      { id: 'calle', t: 'Salir a una visita real, una persona de cada lado', por: 'Lo de la sala se prueba en la calle.' },
      { id: 'cuadra', t: 'Volver caminando y preguntarse «¿qué viste?»', por: 'Se cierra con la pregunta de Edelmira, y no con una encuesta.' },
    ],
    res: (bien, total) => { const q = bien === total ? 'buena' : bien >= total - 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 2 : -2, personas: q === 'riesgosa' ? -1 : 3 }, flags: [q === 'riesgosa' ? 'sala_partida' : 'sala_mezclada'], cartera: { encuentro: 'En marcha' },
        out: q === 'riesgosa' ? 'Empiezan por el caso. Cada mitad defiende lo suyo desde su lado. A las diez, el pasillo sigue ahí y ya tiene dueño.' : 'Un asesor de Virú cuenta que le prestó a su propio primo y nunca más lo vio. Segundo, el jefe de zona que no quería globos, suelta una carcajada enorme. «El mío era mi compadre», dice. A las nueve y media ya no hay pasillo. Nadie recuerda quién movió las sillas.',
        pro: { ok: 'Primero la confianza, después el contenido.', risk: 'Una mañana buena no borra una semana de miedo. Todavía no hay respuesta sobre los puestos.', info: 'Los fracasos que cuenten se quedan en la sala. Dilo antes, y cúmplelo.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'celebra', q === 'riesgosa' ? 'El pasillo sigue ahí.' : '¡El compadre! Todos tenemos uno.'] }; },
    rules: [[BP, 'Comer, aclarar para qué, contar un error, comparar, probar en la calle y preguntar.']],
    mirada: { ve: 'Para unir a dos grupos, muchas empresas hacen una dinámica con globos o un video de valores. Esto fue más simple: treinta personas admitiendo a quién le prestaron mal. La vulnerabilidad compartida une más rápido que cualquier logo. Pero solo si alguien garantizó primero que no se va a usar en su contra. Tú lo garantizaste.' },
  },
  {
    id: 'e2', t: '10:40', ch: 'presencial', who: 'wilder', titulo: 'Papel o palabra', banner: 'assets/foto2/tension.webp', lugar: 'Sala comunal', show: ['calidad', 'confianza', 'personas'],
    body: (n, F) => `<p>El mismo caso, dos métodos. Kevin consigue en cuatro minutos un acuerdo firmado, con fecha. Wilder conversa doce y no firma nada. «Va a pagar», dice.</p><p>«¿Y cómo lo demuestras?», salta Kevin. ${F.has('kevin_humilla') ? '«Como no se lo demostré a usted el martes», contesta Wilder, y la sala se congela.' : '«Pagando», contesta Wilder. Alguien silba.'} Treinta personas esperan. <mark class="clave">Todas miran hacia ti</mark>.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Pedirles que cambien: Kevin cobra sin papel, Wilder deja el acuerdo escrito, con el mismo cliente. Y que la sala anote qué se gana y qué se pierde con cada uno.',
        res: { q: 'buena', fx: { calidad: 5, confianza: 3 }, flags: ['desacuerdo_util'], cartera: { encuentro: 'El cambio de papeles, lo mejor del día' },
          out: 'Kevin, sin su hoja, no sabe qué hacer con las manos. Pregunta por la familia y se le olvida la fecha. Wilder escribe el acuerdo tan despacio que el cliente se lo dicta. La sala se ríe con ellos. En la pizarra queda escrito: «El papel ayuda a recordar. La palabra ayuda a querer pagar». Lo dijo una asesora de Chepén que no había hablado en toda la mañana.',
          pro: { ok: 'Convertiste un duelo en un experimento.', risk: 'Es una frase bonita y todavía una hipótesis. Mídela en las visitas.', info: 'Deja que las conclusiones las escriban ellos. Se recuerdan mejor y nadie las siente impuestas.' }, kusi: ['celebra', '¡Kevin no sabía qué hacer con las manos!'] } },
      { id: 'b', label: 'Explicar que los dos métodos son valiosos y pasar al siguiente punto.',
        res: { q: 'aceptable', fx: { calidad: -1, confianza: 0 }, flags: [], cartera: { encuentro: 'Un empate cordial' },
          out: 'Todos asienten. Nadie aprendió nada. En el refrigerio, los de Chimú comentan que Wilder es lento, y los de Cumbe, que Kevin es atrevido. Ahora lo dicen bajito.',
          pro: { ok: 'Evitaste una pelea.', risk: 'También evitaste la única conversación que valía la pena tener.' }, kusi: ['pensando', '«Los dos son valiosos.» Bostezo.'] } },
      { id: 'c', label: 'Decir cuál funciona mejor: los datos muestran menos mora en Cumbe.',
        res: { q: 'riesgosa', fx: { calidad: -2, confianza: -3 }, flags: [], cartera: { encuentro: 'Chimú, a la defensiva' },
          out: 'Los de Cumbe aplauden. Los diez de Chimú cruzan los brazos. Uno dice: «Con doce créditos al mes, yo también tengo mora cero». No tienes cómo contestarle, porque puede ser verdad.',
          pro: { ok: 'Usaste un dato.', risk: 'Lo usaste para declarar un ganador, y ese dato no alcanza para tanto.' }, kusi: ['preocupado', 'Volvió el pasillo.'] } },
    ],
    rules: [[BP, 'Un desacuerdo se resuelve probando, no votando.']],
    mirada: { ve: 'Tu instinto te pedía calmar la sala. Una facilitadora con experiencia oye un choque y piensa: aquí está la clase. Kevin aprendió que su papel no reemplaza una conversación. Wilder, que su palabra se va con él el día que falte. Ninguno de los dos lo habría aceptado si se lo decías tú.', visual: { tipo: 'balanza', a: { t: 'El papel de Kevin', items: ['Queda registro', 'Rápido', 'Se firma sin querer'] }, b: { t: 'La palabra de Wilder', items: ['Genera compromiso', 'Lenta', 'Depende de él'] } } },
  },
  {
    id: 'e3', t: '13:10', ch: 'presencial', who: 'edelmira', titulo: 'Para qué sirvo yo', banner: 'assets/foto/cafe.webp', lugar: 'Cocina comunal', show: ['personas', 'confianza'],
    body: (n, F) => `<p>Edelmira lava treinta y dos platos hondos y no deja que nadie la ayude. ${F.has('edelmira_habla') ? 'Riesgos la citó para el martes. No ha dormido bien.' : 'Está más callada que otros días.'}</p><p>«Hoy se enseñaron entre ellos», dice. «No me necesitaron.» No sabes si está orgullosa o triste. <mark class="clave">«¿Para qué sirvo yo ahora, señorita?»</mark></p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Tomar un secador, ponerte a su lado y preguntarle qué le gustaría hacer si pudiera escoger.',
        res: { q: null, fx: { personas: 3, confianza: 2 }, out: 'Tarda cuatro platos en contestar. «Enseñarles a los que enseñan», dice. «Y volver a mi casa antes de que anochezca.» Se ríe. «Lo segundo, más.» Secan el resto sin hablar. Es una buena respuesta, y ninguna de las dos sabe si habrá un puesto para eso.', kusi: ['feliz', 'Cuatro platos de silencio. Valió la pena.'] } },
      { id: 'b', label: 'Decirle que es indispensable, que sin ella nada de esto habría sido posible.',
        res: { q: null, fx: { personas: 0, confianza: -1 }, out: '«Indispensable», repite, y enjuaga un plato. «Eso me dijeron en la cooperativa. Y me operaron, y siguió abriendo todos los días.» No lo dice con amargura. Te está enseñando algo.', kusi: ['pensando', 'Lo oyó antes. Y no era cierto.'] } },
    ],
    mirada: { ve: 'El éxito de quien enseña es volverse prescindible, y nadie te prepara para lo que se siente. Edelmira lo logró esta mañana y le dolió. No le hace falta un discurso sobre su valor. Le hace falta que alguien le pregunte qué quiere, algo que en veintisiete años quizá no pasó.' },
  },
  {
    id: 'e4', t: '15:00', ch: 'llamada', who: 'elvira', titulo: '¿Quién aprende de quién?', banner: 'assets/foto2/presentacion.webp', show: ['calidad', 'confianza', 'etica'],
    body: () => `<p>Elvira cumple su palabra: a las tres en punto está en la pantalla. Suena cansada. «El Directorio me tuvo cuatro horas», dice. No cuenta más.</p><p>«Te di una semana. A ver.» <mark class="clave">Arma tu respuesta con lo que viste, y no con lo que te habría gustado ver</mark>.</p>`,
    type: 'builder', prompt: 'Elige lo que le dirás.', boton: 'Responderle a Elvira',
    bloques: [
      { id: 'cumbe', t: 'Qué aprende Chimú', n: 2, ops: [
        { id: 'c1', t: 'A no mandar solo a nadie a la calle antes de acompañarlo.', ok: true, por: 'Es la diferencia más grande entre las dos empresas.' },
        { id: 'c2', t: 'A ofrecer menos cuando la cuota aprieta, aunque la meta pida más.', ok: true, por: 'Toca la meta. Dilo igual.' },
        { id: 'c3', t: 'A ser más humanos.', ok: false, por: 'Víctor preguntaría cómo se mide eso, y tendría razón.' }] },
      { id: 'chimu', t: 'Qué aprende Cumbe', n: 2, ops: [
        { id: 'd1', t: 'A dejar todo por escrito: recibos, acuerdos y ningún DNI retenido.', ok: true, por: 'Protege al cliente y al asesor.' },
        { id: 'd2', t: 'A aprobar en dos días lo que hoy demora cinco.', ok: true, por: 'Ruth te lo pidió desde el lunes.' },
        { id: 'd3', t: 'A trabajar como nosotros.', ok: false, por: 'Con una mora de 7,4 %, mejor no todo.' }] },
      { id: 'nose', t: 'Qué no sé todavía', n: 1, ops: [
        { id: 'n1', t: 'Si su mora sigue baja al colocar más créditos. Propongo probarlo en tres agencias durante 90 días.', ok: true, por: 'Era la duda de Víctor. Mereces responderla con una prueba.' },
        { id: 'n2', t: 'Nada: los resultados son claros.', ok: false, por: 'Una semana no da para tanto.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3, confianza: q === 'buena' ? 2 : 0 }, flags: [q === 'riesgosa' ? 'respuesta_bonita' : 'respuesta_matices'], cartera: { respuesta: q === 'riesgosa' ? 'Aceptada, con dudas' : 'Tres agencias, 90 días' },
        out: q === 'riesgosa' ? 'Elvira dice «bien» y mira la hora. Víctor, que estaba en la llamada sin avisar, pregunta: «¿Y eso cómo lo mido?». Nadie contesta.' : 'Elvira toma apuntes, algo que no le habías visto hacer. «Tres agencias», acepta. Luego se quita los lentes. «Me gusta esto. De verdad. Por eso me va a costar lo que sigue.» Cuelga antes de que preguntes qué sigue.',
        pro: { ok: 'Dos aprendizajes por lado y una duda honesta con fecha.', risk: 'Presta atención a esa última frase.', info: 'Manda el resumen hoy. Lo que se aprueba en una llamada cansada se olvida el lunes.' }, kusi: ['preocupado', '«Lo que sigue»… ¿qué sigue?'] }; },
    rules: [[BP, 'Qué funciona allá, qué funciona acá y qué falta probar.']],
    mirada: { ve: 'El lunes, la pregunta era cómo enseñarles a noventa personas a trabajar «como nosotros». Hoy tienes una respuesta con dos direcciones y una duda. Nadie salió ganando del todo, y por eso es creíble. Cuando un diagnóstico le da la razón a una sola parte, conviene revisarlo.', visual: { tipo: 'cambio', titulo: 'La pregunta cambió', pares: [['«¿Qué les enseñamos?»', '«¿Quién aprende de quién?»'], ['«Dos semanas»', '«Tres agencias, 90 días»'], ['«Como nosotros»', '«Mejor que antes, los dos»']] } },
  },
  {
    id: 'e5', t: '16:45', ch: 'correo', who: 'elvira', titulo: 'Sesenta de noventa', banner: 'assets/esc/alarma.webp', lugar: 'Vereda de la agencia', show: ['etica', 'cumplimiento', 'confianza'],
    body: () => `<p>Lees el correo tres veces. <b>Sesenta de los noventa.</b> Y pide las evaluaciones: las notas, las observaciones y los comentarios de esta mañana, cuando contaron su peor crédito porque tú dijiste que era para ayudarlos.</p><p>Elvira escribe «de la manera más justa posible», y lo cree. <mark class="clave">Lorena está en la línea, callada. Quiere oírte a ti primero</mark>.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Contestar que no puedes entregarlas para eso: se tomaron para dar apoyo y así se les dijo por escrito. Pedir que Legal revise la decisión de los treinta y ofrecer ayuda para definir criterios que sí correspondan.',
        res: { q: 'buena', fx: { etica: 5, cumplimiento: 4, confianza: -3 }, flags: ['notas_protegidas'], cartera: { puestos: 'Sesenta de noventa. Reservado', observacion: 'Bajo resguardo' },
          out: 'Lorena suelta el aire. «Fírmalo con las dos», dice. «Yo ya firmé una vez algo sin leer.» El correo sale a las 17:12. Elvira contesta a las 17:14: «Lunes, 8:00. Las dos». Sin punto de reunión, sin «gracias». El Directorio ya decidió sesenta. No sabes si tu «no» cambia algo para los otros treinta.',
          pro: { ok: 'Defendiste el propósito de los datos y no te quedaste solo en el «no».', risk: 'Puede costarte. Y no has salvado a treinta personas: has evitado que se elijan con una promesa rota.', info: 'Guarda en un lugar seguro el mensaje del miércoles, donde consta para qué era la evaluación.' }, kusi: ['animo', 'Lorena firmó contigo. Esta vez leyó todo.'] } },
      { id: 'b', label: 'Entregarlas: si van a elegir a sesenta de todos modos, mejor con datos que a dedo.',
        res: { q: 'riesgosa', fx: { etica: -5, cumplimiento: -4, confianza: 1 }, flags: ['notas_entregadas'], cartera: { puestos: 'Sesenta de noventa. Con tus notas', observacion: 'Entregada a Gerencia' },
          out: 'Adjuntas el archivo. En la fila 34 se lee: «Wilder Chilón. Gran criterio. Necesita apoyo con el sistema». Escribiste «necesita apoyo» para que se lo dieran. Leído el lunes, con prisa y con treinta por sacar, dice otra cosa.',
          pro: { ok: 'Tu argumento no es absurdo: a dedo puede ser peor.', risk: 'Usaste contra ellos lo que te confiaron. Nadie en esta empresa volverá a decir en qué falla.' }, kusi: ['triste', '«Necesita apoyo.» Lo escribiste para ayudarlo.'] } },
      { id: 'c', label: 'Mandarlas sin nombres ni comentarios, solo los promedios por agencia.',
        res: { q: 'aceptable', fx: { etica: 0, cumplimiento: 0, confianza: -1 }, flags: ['notas_protegidas'], cartera: { puestos: 'Sesenta de noventa. Reservado', observacion: 'Entregada en promedios' },
          out: 'Elvira contesta: «Gracias. Ahora con nombres, por favor». Ganaste cuatro minutos. Y ya concediste que servían para eso.',
          pro: { ok: 'Protegiste la identidad de cada uno, por ahora.', risk: 'Evitaste decir que no. La pregunta volvió enseguida.' }, kusi: ['pensando', 'Cuatro minutos después, la misma pregunta.'] } },
    ],
    rules: [[LEY, 'Un dato personal se usa para la finalidad que se informó al recogerlo (Ley 29733, art. 6).'], [LEY, 'La sola fusión no justifica despidos. Reducir personal exige una causa legal y su procedimiento.'], [BP, 'Una evaluación para aprender no se reutiliza para despedir.']],
    mirada: { ve: 'El miércoles te preguntaste para qué era la frase «otras decisiones de personal». Era para esto. Elvira no es un monstruo: le impusieron un número y busca una forma de no ser arbitraria. Pero lo justo no se construye con una confianza prestada. Si hoy entregas esas notas, el área de Capacitación se convierte en el lugar donde nadie admite que no sabe.', visual: { tipo: 'matriz', x: 'Cuida la confianza', y: 'Ayuda a decidir bien', cuadrantes: ['Datos mal usados', 'Criterios nuevos y avisados', 'A dedo', 'Solo decir que no'], items: [['Entregar las notas', .12, .55], ['Negarse y callar', .75, .2], ['Negarse y proponer', .85, .8]] } },
  },
  {
    id: 'e6', t: '18:10', ch: 'whatsapp', who: null, titulo: 'La pregunta de Wilder', banner: 'assets/esc/camino.webp', show: ['etica', 'confianza', 'personas'],
    body: (n, F) => `<p>«¿Es la nuestra?» El mensaje de Wilder sigue en tu pantalla. Lo del Directorio es reservado y no te toca anunciarlo. ${F.has('notas_entregadas') ? 'Y el archivo ya salió.' : 'El archivo no ha salido.'}</p><p>Afuera pasan tres asesores, uno de Cumbe y dos de Chimú, buscando dónde comer. Van riéndose. <mark class="clave">¿Qué le contestas?</mark></p>`,
    type: 'compose', enviaA: 'wilder', para: 'Para: Wilder Chilón', boton: 'Contestarle', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'puedo', t: 'Lo que puedes decir', ops: [
        { id: 'p1', t: 'Wilder, hay un tema del que no puedo hablar todavía. No te voy a decir que no pasa nada.', ok: true, por: 'No rompes la reserva y no le mientes.' },
        { id: 'p2', t: 'Wilder, no te preocupes, son rumores.', ok: false, por: 'No lo son, y lo sabrá el lunes.' }] },
      { id: 'mio', t: 'Lo que depende de ti', ops: [
        { id: 'm1', t: 'Lo que les dije por escrito el miércoles lo voy a sostener ante quien me lo pida.', ok: true, por: 'Hablas de lo que tú harás, no de lo que decidan otros.' },
        { id: 'm2', t: 'Yo me encargo de que a ti no te pase nada.', ok: false, por: 'No puedes prometerlo. Y hay otros ochenta y nueve.' }] },
      { id: 'hoy', t: 'Qué hace él hoy', ops: [
        { id: 'h1', t: 'Guarda ese mensaje mío. El lunes te cuento lo que pueda, aunque sea poco.', ok: true, por: 'Le das algo útil y una fecha.' },
        { id: 'h2', t: 'Por favor, borra esta conversación.', ok: false, por: 'Pedirle que borre es pedirle que tenga miedo.' }] },
    ],
    res: sel => { const b = ['p1', 'm1', 'h1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { etica: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -4, confianza: q === 'buena' ? 3 : q === 'aceptable' ? 0 : -3 }, flags: q === 'riesgosa' ? [] : ['wilder_verdad'], cartera: { encuentro: 'Cerrado. Siete parejas quieren visitarse' },
        out: q === 'riesgosa' ? 'Wilder contesta «ya, gracias». Más tarde ves que salió del grupo «Cumbe y Chimú». Fue el primero.' : 'Wilder escribe, borra y vuelve a escribir. Al final: «ya señorita. no le digo a nadie. mañana igual salgo con el Kevin, que quiere ver lo de los cuyes». Guardas el celular. En la libreta, debajo de «es una señora», anotas: «¿para qué era la prueba?».',
        pro: { ok: 'Fuiste leal a la reserva sin mentirle.', risk: 'Él va a sacar conclusiones, y probablemente acierte.', info: 'Llama a Lorena esta noche. El lunes no vayan con el mismo discurso, sino con el mismo documento.' }, kusi: ['triste', 'Mañana salen juntos. Por los cuyes.'] }; },
    rules: [[BP, 'Si no puedes contarlo, di que no puedes. Nunca que no existe.']],
    mirada: { ve: 'Terminas la semana con lo mejor y lo peor del oficio en el mismo día. En la mañana, treinta personas aprendieron unas de otras. En la tarde, alguien quiso usar eso para elegir a quiénes sacar. Ninguna de las dos cosas es mentira. El lunes a las ocho te toca explicar por qué la primera se acaba si aceptas la segunda.' },
  },
];

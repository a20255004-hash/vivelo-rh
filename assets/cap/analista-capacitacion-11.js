// Analista de Capacitación y Desarrollo · Capítulo 11 · «Doce agencias más» · Semana 3, lunes.
// Hilo: Chimú absorbe la Cooperativa Cumbe Ltda. (ficticia), de Cajamarca. Todos quieren enseñarles. Los datos dicen que quizá toque aprender.
// Cifras de la historia: 90 asesores, 12 agencias. Mora de la cooperativa 2,9 %; de Chimú, 7,4 %. Créditos nuevos al mes por asesor: 12 contra 30.
// Normas citadas:
// - Fusión por absorción: el vínculo laboral continúa, con la misma antigüedad y condiciones.
//   https://elperuano.pe/noticia/263452-fusion-empresarial-que-pasa-con-los-trabajadores-conoce-sus-derechos-y-beneficios-garantizados
// - Ley 29783, art. 49 g), y D.S. 005-2012-TR, arts. 27-A y 28: capacitación en seguridad presencial al ingresar o cambiar de función, dentro de la jornada y sin costo para el trabajador.
//   https://lpderecho.pe/reglamento-ley-seguridad-salud-trabajo-ley-decreto-supremo-005-2012-tr-actualizado

export const CAP = {
  n: 11, titulo: 'Doce agencias más', dia: 'Semana 3, lunes', foto: 'assets/foto2/reunion-circulos.webp',
  lugar: 'Financiera Chimú · Sede central de Trujillo',
  inicio: '07:20', fin: '18:30', cierreHora: '18:15',
  apertura: 'Lunes, siete y veinte. Lorena trae dos cafés y una carpeta nueva. En cuarenta minutos, Elvira quiere saber cómo vas a convertir a 90 personas en asesores de Chimú.', boton: 'Abrir la carpeta',
  kusi: '¿Y si no hay que convertir a nadie? Solo pregunto.',
  lead: 'Leíste un plan de bienvenida que borraba el pasado de 90 personas, pediste los datos correctos, llevaste a Gerencia una pregunta incómoda y le escribiste a la mujer que formó a todos ellos.',
  reflexion: '¿Alguna vez llegaste a un lugar donde asumieron que no sabías nada? ¿Qué te habría gustado que te preguntaran?',
  siguiente: { n: 12, titulo: 'La escuela de Edelmira', dia: 'Semana 3, martes' },
};

export const CARTERA = [
  { id: 'cajamarca', p: 'Llegada de 90 asesores', j: 'Elvira · Gerencia General', d: 0, e: 'Se anuncia hoy a las 12:00' },
  { id: 'datos', p: 'Datos de la cooperativa', j: 'Riesgos · Patricia Chu', d: 0, e: 'Por pedir' },
  { id: 'replica', p: 'Cinco agencias', j: 'Víctor · Negocios', d: 3, e: 'Empieza en enero' },
  { id: 'sst', p: 'Capacitaciones de seguridad', j: 'Rosario', d: 4, e: 'Mañana, El Porvenir' },
  { id: 'sandra', p: 'Facilitadores internos', j: 'Sandra · Don Aurelio', d: 3, e: 'Con mucha demanda' },
];

export const FUTURO = {
  bienvenida_justa: ['Corregiste el plan que trataba a 90 personas con años de trabajo como si fueran nuevas.', 'Llegan con su antigüedad reconocida.'],
  bienvenida_borron: ['El plan de bienvenida salió con errores que borran su antigüedad.', 'Legal recibirá las primeras cartas esta semana.'],
  dato_mora: ['Encontraste que la cooperativa tiene menos mora que Chimú.', 'Cambió la pregunta de Gerencia.'],
  dato_adorno: ['Pediste datos que no servían para decidir qué enseñar.', 'Viajas a Cajamarca casi a ciegas.'],
  intercambio: ['Propusiste un intercambio: aprender de ellos y enseñarles.', 'Elvira aceptó por una semana.'],
  mision_ensenar: ['Aceptaste ir a enseñar sin preguntar.', 'En Cajamarca ya lo saben.'],
  kevin_viaja: ['Kevin viaja contigo a Cajamarca.', 'Va con ganas, y con demasiada seguridad.'],
  edelmira_invitada: ['Le escribiste a Edelmira para pedirle que te enseñara.', 'Te espera con su cuaderno.'],
};

export const CHATS = {
  grupo: { n: 'Desarrollo · Chimú', sub: 'Lorena y tú', c: '#2F6B3F' },
  lorena: { n: 'Lorena Villanueva', sub: 'Jefa de Desarrollo', who: 'lorena' },
  victor: { n: 'Víctor Alvarado', sub: 'Gerente regional', who: 'victor' },
  sandra: { n: 'Sandra Rojas', sub: 'Asesora de negocios', who: 'sandra' },
  kevin: { n: 'Kevin Paredes', sub: 'Asesor · El Porvenir', c: '#3D6E8F', who: 'kevin' },
  rosario: { n: 'Rosario Ccahua', sub: 'Supervisora de SST', c: '#8A3B3B', who: 'rosario' },
  edelmira: { n: 'Edelmira Tafur', sub: 'Cooperativa Cumbe · Cajamarca', c: '#7A5C1E', who: 'edelmira' },
};

export const WSP = [
  { chat: 'grupo', t: '07:05', de: 'Lorena', txt: 'Traje café y mala cara. Elvira ya mandó una presentación. Léela antes de que lleguemos a su oficina.' },
  { chat: 'lorena', t: '07:35', de: 'Lorena', txt: 'Le prometiste a Elvira una inducción en dos semanas. Hoy toca explicarle que faltaba una pregunta. Lo hacemos juntas.', si: 'cajamarca_promesa' },
  { chat: 'victor', t: '09:50', de: 'Víctor', txt: 'Doce agencias que colocan 12 al mes. DOCE. Mi abuelita coloca más.' },
  { chat: 'sandra', t: '12:20', de: 'Sandra', txt: 'Ya anunciaron. Me piden para Cajamarca, Chepén y El Porvenir esta semana. ¿Está bien, no? Yo puedo.' },
  { chat: 'rosario', t: '16:00', de: 'Rosario', txt: 'Los 90 que llegan también manejan moto. La capacitación de seguridad de ingreso es presencial. No me la vayan a volver un video.' },
];

export const CORREOS = [
  { t: '07:22', de: 'Elvira Cabanillas · Gerencia General', para: 'Lorena Villanueva; Analista de Capacitación', asunto: 'Bienvenida Cajamarca · borrador', html: '<p>Va un borrador que armamos anoche con Víctor. Es una base, corrijan lo que haga falta.</p><p>Una sola condición: que en dos semanas trabajen <b>como nosotros</b>.</p><p>Elvira</p>' },
  { t: '09:10', de: 'Patricia Chu · Riesgos', para: 'Analista de Capacitación', asunto: 'RE: Datos de Cumbe', html: '<p>Te mando lo que tengo de la cooperativa. Ojo con dos cifras, que las verifiqué tres veces:</p><p>Mora en microcréditos: <b>2,9 %</b> (nosotros, 7,4 %).<br>Créditos nuevos por asesor al mes: <b>12</b> (nosotros, 30).</p><p>Hay algo más en la cartera de créditos grandes que todavía estoy revisando. Eso no fue culpa de los asesores.</p>' },
];

export const QUIZ = [
  { q: 'Tu empresa absorbe a otra. ¿Qué pasa con la antigüedad de sus trabajadores?', ops: ['Empieza de cero', 'Se mantiene, igual que sus condiciones', 'Se reconoce solo la mitad', 'Depende del nuevo jefe'], ok: 1, por: 'En una fusión por absorción, el vínculo continúa con la misma antigüedad, remuneración y beneficios.' },
  { q: 'Antes de diseñar una inducción para 90 asesores con experiencia, ¿qué averiguas primero?', ops: ['Su talla de polo', 'Qué saben hacer y qué resultados tienen', 'Si les gusta el logo', 'Cuántos cursos hicieron'], ok: 1, por: 'Sin eso, corres el riesgo de enseñarles a hacer peor algo que ya hacen bien.' },
  { q: '¿Cómo debe ser la capacitación de seguridad de alguien que ingresa o cambia de función?', ops: ['Un video cuando pueda', 'Presencial y dentro de la jornada', 'Una firma en la lista', 'Opcional'], ok: 1, por: 'D.S. 005-2012-TR, arts. 27-A y 28.' },
  { q: 'Un equipo tiene menos mora y coloca menos créditos que el tuyo. ¿Qué concluyes?', ops: ['Que son lentos', 'Que son mejores', 'Que hay que entender cómo se relacionan las dos cifras', 'Que hay que igualarlos ya'], ok: 2, por: 'Colocar menos puede ser la causa de la mora baja, o puede haber algo que aprender. Todavía no lo sabes.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 'a1', t: '07:30', ch: 'documento', who: 'lorena', titulo: '«Bienvenidos a la familia»', banner: 'assets/foto2/presentacion.webp', lugar: 'Oficina de Lorena', show: ['cumplimiento', 'etica', 'calidad'],
    body: () => `<p>La presentación tiene globos dorados y la frase «Bienvenidos a la familia Chimú». Lorena la lee en la pantalla mientras sopla su café.</p><p>«Está hecha con cariño», dice. «Y si la mandamos así, <mark class="clave">noventa personas van a sentir que su vida laboral empezó hoy</mark>.»</p>`,
    type: 'flag', prompt: 'Marca lo que no puede salir así.',
    doc: { t: 'Bienvenida Cajamarca', sub: 'Borrador · Gerencia General y Negocios' },
    lines: [
      { id: 'anuncio', t: 'Anuncio a los 90 asesores, hoy a las 12:00, por videollamada y con sus jefes presentes.' },
      { id: 'cero', t: 'Todos inician su periodo de prueba de tres meses como nuevos colaboradores.', bad: 'ley', why: 'No son nuevos. En una absorción el vínculo sigue, con su antigüedad. Algunos tienen veinte años.' },
      { id: 'sueldo', t: 'Su sueldo básico se ajusta a la escala de Chimú, aunque sea menor.', bad: 'ley', why: 'Las condiciones se mantienen. No se puede bajar un sueldo por cambiar de logo.' },
      { id: 'noche', t: 'Inducción virtual de 12 horas, de 7 a 10 p. m., para no afectar las metas.', bad: 'ley', why: 'Otra vez la noche. La capacitación obligatoria va dentro de la jornada, y la de seguridad de ingreso es presencial.' },
      { id: 'clientes', t: 'Cada asesor conserva a sus clientes durante los primeros seis meses.' },
      { id: 'ensenar', t: 'Objetivo: enseñarles a evaluar y a cobrar.', bad: 'bp', why: '¿Alguien revisó si ya saben? El objetivo salió antes que el diagnóstico.' },
      { id: 'polo', t: 'Entrega de polo, credencial y tableta el primer día.' },
    ],
    res: ({ missLey }) => ({
      out: missLey ? 'Lorena marca una línea más con la uña. «Esta la firmo yo», dice, «y después la explico yo». La corrigen en el ascensor.' : 'Lorena borra los globos y las tres líneas. «Elvira la hizo con ilusión», advierte. «Le vas a decir que no a algo que hizo un domingo por la noche. Entra tú primero.»',
      flags: [missLey ? 'bienvenida_borron' : 'bienvenida_justa'], cartera: { cajamarca: missLey ? 'Borrador con un error pendiente' : 'Borrador corregido' },
      pro: { ok: 'Leíste desde el lugar de quien va a recibirla.', risk: 'Quien la hizo puede tomarlo como un desprecio. Separa la intención, que era buena, del contenido.', info: 'Consulta con Legal la fecha exacta de la absorción: desde ahí cambian el empleador y los registros.' },
      kusi: missLey ? ['pensando', 'Una línea se nos escapó.'] : ['pensando', 'Los globos eran bonitos. Lo demás, no tanto.'],
    }),
    rules: [[LEY, 'En una fusión por absorción, los contratos continúan con la misma antigüedad, remuneración y beneficios.'], [LEY, 'La capacitación va dentro de la jornada. La de seguridad, al ingresar o cambiar de función, es presencial (D.S. 005-2012-TR, arts. 27-A y 28).'], [BP, 'Primero se averigua qué saben. Después se escribe el objetivo.']],
    mirada: { ve: '«Bienvenidos a la familia» suena cálido para quien ya vive en la casa. Para quien llega, puede sonar a «olvida la tuya». En una absorción, nadie renunció ni postuló: los trajeron. Antes de darles la bienvenida conviene reconocer que están perdiendo algo.', visual: { tipo: 'cambio', titulo: 'Cómo suena del otro lado', pares: [['«Bienvenidos, nuevos colaboradores»', 'Llevo veinte años en esto'], ['«Les enseñaremos a cobrar»', '¿Vieron nuestra mora?'], ['«Ya son parte de la familia»', '¿Y la mía?']] } },
  },
  {
    id: 'a2', t: '08:00', ch: 'sistema', who: null, titulo: 'Tres datos', banner: 'assets/esc/lupa.webp', lugar: 'Sala de espera de Gerencia', show: ['calidad', 'tiempo'],
    body: (n, F) => `<p>${F.has('cajamarca_datos') ? 'El viernes pediste datos, y Riesgos ya abrió la carpeta de la cooperativa.' : 'El viernes prometiste una inducción sin pedir ningún dato. Hoy lo haces de pie, en la sala de espera.'} Patricia Chu te puede mandar tres cosas antes de las nueve.</p><p><mark class="clave">¿Qué necesitas saber para decidir qué enseñar, o si hay que enseñar?</mark></p>`,
    type: 'pick', n: 3, prompt: 'Elige tres datos.', boton: 'Pedírselos a Riesgos', resumen: 'Pediste',
    cols: ['Dato', 'Qué te diría'],
    rows: [
      { id: 'mora', cells: ['Mora por asesor y por antigüedad', 'Si hay un problema, y en quiénes'] },
      { id: 'proceso', cells: ['Cuántos días y visitas toma aprobar un crédito', 'Cómo trabajan de verdad'] },
      { id: 'forma', cells: ['Quién forma a los asesores nuevos y cómo', 'Si ya existe una escuela'] },
      { id: 'edad', cells: ['Edad de los asesores', 'Quién se adaptará más rápido'] },
      { id: 'cursos', cells: ['Lista de cursos que han llevado', 'Qué temas ya vieron'] },
      { id: 'clima', cells: ['Fotos de sus agencias', 'Cómo son sus locales'] },
    ],
    score: { mora: 3, proceso: 3, forma: 3, cursos: 1, clima: 0, edad: -2 },
    res: (p, sc) => { const q = sc >= 9 ? 'buena' : sc >= 6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 5 : q === 'aceptable' ? 2 : -3 }, flags: [q === 'riesgosa' ? 'dato_adorno' : 'dato_mora'], cartera: { datos: q === 'riesgosa' ? 'Recibidos, poco útiles' : 'Recibidos: mora de 2,9 %' },
        out: q === 'riesgosa' ? 'Los datos llegan a las nueve. Sabes cuántos años tienen y cómo son sus fachadas. Lorena lee por encima de tu hombro: «¿Y la mora?». La pide ella misma.' : 'A las 9:10 llega el correo. Lorena lo lee dos veces y te gira la pantalla. <b>2,9 % contra 7,4 %.</b> «¿Y nosotras íbamos a enseñarles a cobrar?», dice. No se ríe. Tú tampoco.',
        pro: { ok: 'Preguntaste por resultados, proceso y aprendizaje.', risk: 'Un buen número tampoco se entiende solo: colocan menos de la mitad que ustedes.', info: '«Cuántos cursos llevaron» suena importante y casi nunca responde qué saben hacer.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'curioso', q === 'riesgosa' ? '¿La fachada nos dice algo?' : '¡Dos coma nueve! ¿Cómo hacen?'] }; },
    rules: [[BP, 'Resultados, proceso y quién enseña. Con eso se empieza un diagnóstico.']],
    mirada: { ve: 'Hace dos semanas descubriste que el plan de Chimú no respondía a ninguna necesidad. Hoy casi repites la historia con 90 personas de otra ciudad. Un diagnóstico no es una etapa que se cumple una vez: es la costumbre de preguntar antes de ayudar.' },
  },
  {
    id: 'a3', t: '09:20', ch: 'presencial', who: 'elvira', titulo: '«Como nosotros»', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Oficina de Elvira', show: ['confianza', 'etica', 'calidad'],
    body: () => `<p>Elvira tiene una mata de ruda en la ventana y los lentes colgados. Víctor está junto a la puerta, de pie, como siempre.</p><p>«Yo salí de Otuzco con una caja de cartón», dice ella. «Aprendí rápido o me regresaba. Eso quiero para ellos: dos semanas, y que trabajen como nosotros.» Señala tu carpeta. <mark class="clave">«¿Qué les van a enseñar?»</mark></p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Poner las dos cifras sobre la mesa y proponer una semana de intercambio: ver cómo logran esa mora y mostrarles cómo colocan ustedes. Recién ahí decidir.',
        res: { q: 'buena', fx: { calidad: 4, etica: 3, confianza: 1 }, rel: { victor: -1 }, flags: ['intercambio'], cartera: { cajamarca: 'Una semana de intercambio aprobada' },
          out: '«Tienen menos mora porque no colocan», corta Víctor. «Así cualquiera.» Puede tener razón, y se lo dices. Elvira mira las dos cifras un buen rato. «Una semana. Y el viernes me dicen quién aprende de quién.» Víctor sale sin despedirse de ti.',
          pro: { ok: 'Llevaste una duda bien armada, con fecha para resolverla.', risk: 'Reconocer que Víctor podría tener razón te deja sin una respuesta cómoda. Es lo honesto.', info: 'Dos cifras que se mueven juntas no dicen cuál causa la otra. Ese será tu trabajo esta semana.' }, kusi: ['pensando', 'Te dio una semana. Y Víctor, un portazo suave.'] } },
      { id: 'b', label: 'Presentar un plan de dos semanas con los temas de Chimú, y ajustar en el camino: Elvira pidió velocidad y necesita ver un plan.',
        res: { q: 'riesgosa', fx: { calidad: -4, etica: -2, confianza: 2 }, rel: { victor: 1 }, flags: ['mision_ensenar'], cartera: { cajamarca: 'Plan de enseñanza aprobado' },
          out: 'Elvira sonríe: «Así me gusta». Víctor te da la mano. En el pasillo, Lorena camina delante de ti sin hablar. En la carpeta sigue el correo de Patricia, sin mencionar.',
          pro: { ok: 'Le diste a Gerencia lo que pidió.', risk: 'Tenías un dato que cambiaba la decisión y no lo dijiste. Lo van a leer igual, en el informe de Riesgos.' }, kusi: ['preocupado', 'El 2,9 se quedó en la carpeta.'] } },
      { id: 'c', label: 'Decirle que ellos son mejores y que habría que copiar su método en las 40 agencias.',
        res: { q: 'aceptable', fx: { calidad: -1, confianza: -2 }, rel: { victor: -1 }, flags: ['intercambio'], cartera: { cajamarca: 'Una semana para demostrarlo' },
          out: '«¿Mejores?», repite Elvira. «Colocan doce créditos y están cerrando.» Tiene un punto. Te da una semana para probarlo, pero ahora tienes que defender algo que todavía no conoces.',
          pro: { ok: 'No escondiste el dato incómodo.', risk: 'Saltaste de «no saben nada» a «saben todo». Las dos cosas se dijeron sin ir a mirar.' }, kusi: ['pensando', 'Del otro extremo también se cae uno.'] } },
    ],
    rules: [[BP, 'Un dato que contradice el pedido de Gerencia se muestra, aunque incomode.']],
    mirada: { ve: 'Elvira habla de su caja de cartón con orgullo, y es una historia valiosa. También es la razón de su apuro: como ella pudo sola, cree que todos deben poder. A mucha gente que la pasó mal le cuesta ver que el camino podía haber sido menos duro. No se lo discutas. Muéstrale las cifras.', visual: { tipo: 'balanza', a: { t: 'Cumbe', items: ['Mora de 2,9 %', '12 créditos al mes', 'Cinco días para aprobar'] }, b: { t: 'Chimú', items: ['Mora de 7,4 %', '30 créditos al mes', 'Un día para aprobar'] } } },
  },
  {
    id: 'a4', t: '11:10', ch: 'llamada', who: null, titulo: 'Tres voces de Cajamarca', banner: 'assets/foto/llamada.webp', lugar: 'Sala pequeña, la del aire que gotea', show: ['personas', 'calidad'],
    body: () => `<p>El anuncio es a las doce. Elvira autorizó que hables antes con los tres jefes de zona, que ya lo saben. Se oye lluvia en el teléfono. <mark class="clave">Todos empiezan igual: «¿Y nosotros qué?»</mark></p>`,
    type: 'calls',
    calls: [
      ['Edelmira Tafur', 'Formó a los asesores durante 27 años', 'Señorita, yo no tengo diapositivas. Tengo un cuaderno. A todos les enseñé a mirar la cocina antes que la tienda. Si quiere, venga y le explico. Si no quiere, también entiendo.'],
      ['Segundo Huaripata', 'Jefe de zona · 49 años', 'Que nos digan de frente cuántos se quedan. No nos traigan globos. Ya nos hicieron eso en la última asamblea.'],
      ['Ruth Llanos', 'Jefa de zona · 33 años', 'Yo sí quiero lo de ustedes, ¿eh? Aquí un crédito demora cinco días y el cliente se va a la competencia. No todo lo nuestro es bonito.'],
    ],
    prompt: '¿Con quién armas la semana de intercambio?',
    choices: [
      { id: 'a', label: 'Con Edelmira y con Ruth: una sabe qué conservar y la otra sabe qué cambiar.',
        res: { q: 'buena', fx: { calidad: 4, personas: 3 }, flags: [], cartera: { cajamarca: 'Edelmira y Ruth arman el intercambio' },
          out: '«Con Ruth me peleo todas las semanas», avisa Edelmira. Mejor. A Segundo le dices la verdad: que no sabes cuántos se quedan y que se lo preguntarás a Elvira hoy. «Al menos no me mintió», contesta. Y cuelga.',
          pro: { ok: 'Elegiste dos miradas que no coinciden.', risk: 'Vas a mediar una pelea antigua que no conoces.', info: 'La pregunta de Segundo es la que los 90 tienen en la cabeza. Sin respuesta, nadie va a aprender nada.' }, kusi: ['curioso', '«Mirar la cocina antes que la tienda.» ¿Qué será?'] } },
      { id: 'b', label: 'Con Ruth: habla nuestro idioma y quiere el cambio. Será más fácil avanzar.',
        res: { q: 'aceptable', fx: { calidad: 1, personas: -2 }, flags: [], cartera: { cajamarca: 'Ruth arma el intercambio' },
          out: 'Ruth responde en minutos y manda hasta un cronograma. Más tarde te escribe: «Edelmira pregunta si hizo algo malo». Formó a los noventa y se enteró de que no la llamaron.',
          pro: { ok: 'Buscaste una aliada que empuja.', risk: 'Trabajar solo con quien está de acuerdo te da velocidad y te quita información.' }, kusi: ['pensando', 'Veintisiete años, y nadie la llamó.'] } },
      { id: 'c', label: 'Con ninguno todavía: primero que se anuncie, y después vemos quién se ofrece.',
        res: { q: 'riesgosa', fx: { personas: -3, tiempo: -2 }, flags: [], cartera: { cajamarca: 'Sin contraparte en Cajamarca' },
          out: 'Después del anuncio nadie se ofrece. Los que podrían ayudarte están contestando ochenta llamadas de gente asustada.',
          pro: { ok: 'No quisiste imponer a nadie.', risk: 'Un lunes de malas noticias, nadie levanta la mano. Había que llamar antes.' }, kusi: ['pensando', 'Nadie se ofrece cuando tiene miedo.'] } },
    ],
    rules: [[BP, 'Para diseñar con otros, busca a quien conoce el oficio y a quien quiere cambiarlo.']],
    mirada: { ve: 'Ruth te dio un regalo: criticó lo suyo. Sin ella, habrías vuelto enamorada de una cooperativa perfecta que no existe. Cuando algo te sorprende para bien, busca pronto a alguien de adentro que se queje. Verás el cuadro completo.' },
  },
  {
    id: 'a5', t: '13:10', ch: 'presencial', who: 'kevin', titulo: 'Kevin quiere ir', banner: 'assets/foto/cafe.webp', lugar: 'Menú de la esquina', show: ['confianza', 'personas'],
    body: () => `<p>Kevin te encuentra en el menú con un cebiche a medio comer. Tiene zapatos nuevos. Hace dos semanas llamaba a don Julio de noche; ahora lleva 14 acuerdos firmados.</p><p>«Lléveme a Cajamarca. <mark class="clave">Yo les puedo enseñar a cobrar.</mark> Ya tengo mi técnica.» Lo dice en serio. Tiene tres meses y medio en el puesto.</p>`,
    type: 'choice', cotidiano: true,
    choices: [
      { id: 'a', label: 'Llevarlo, con un encargo: que en dos días anote cinco cosas que él no sabía.',
        res: { q: null, fx: { personas: 2, confianza: 1 }, flags: ['kevin_viaja'], out: '«¿Cinco?», pregunta Kevin. «¿Y si no encuentro?» Le dices que entonces volverán a buscar. Se ríe, seguro de que es una broma. Compra un cuaderno de camino a la agencia.', kusi: ['feliz', '¡Zapatos nuevos! Y le falta un cuaderno.'] } },
      { id: 'b', label: 'Decirle que todavía es pronto y que siga juntando experiencia.',
        res: { q: null, fx: { personas: -1 }, flags: ['kevin_viaja'], out: 'Kevin se mira los zapatos. A las tres, Víctor te llama: «Llévate a Kevin, que está motivado. Yo invito». Kevin ya había hablado con él. Aprendió también a negociar.', kusi: ['pensando', 'Fue por la otra puerta. Vaya, Kevin.'] } },
    ],
    mirada: { ve: 'Quien acaba de aprender algo suele estar en su momento más seguro: conoce una manera que funciona y todavía ninguna que falle. No lo apagues ni lo pongas a dictar. Dale un encargo en el que tenga que mirar. Tú también estuviste ahí, con un taller y un 7,6 de promedio.' },
  },
  {
    id: 'a6', t: '15:00', ch: 'documento', who: null, titulo: 'Una semana de ida y vuelta', banner: 'assets/esc/planilla.webp', lugar: 'Tu escritorio', show: ['calidad', 'cumplimiento', 'personas'],
    body: () => `<p>El anuncio duró once minutos. De los noventa, solo tres encendieron la cámara. Nadie preguntó nada.</p><p>Ahora toca armar el intercambio. <mark class="clave">Que parezca una semana de aprendizaje y no una inspección con bocaditos</mark>.</p>`,
    type: 'builder', prompt: 'Arma la semana.', boton: 'Enviar a Edelmira y a Ruth',
    bloques: [
      { id: 'ver', t: 'Martes y miércoles, en Cajamarca', n: 2, ops: [
        { id: 'v1', t: 'Acompañar visitas reales con asesores de Cumbe, sin corregir nada.', ok: true, por: 'Primero se mira. Es lo que funcionó en El Porvenir.' },
        { id: 'v2', t: 'Que Edelmira cuente cómo forma a un asesor desde el primer día.', ok: true, por: 'Ahí puede estar la explicación de esa mora.' },
        { id: 'v3', t: 'Aplicar una encuesta de satisfacción a los 90.', ok: false, por: '¿Satisfacción con qué? Llevan tres horas en Chimú.' }] },
      { id: 'dar', t: 'Lo que Chimú pone', n: 2, ops: [
        { id: 'd1', t: 'Mostrar cómo se aprueba un crédito en un día, con el sistema abierto y clientes reales.', ok: true, por: 'Es lo que Ruth pidió. Ellos también tienen necesidades.' },
        { id: 'd2', t: 'La capacitación de seguridad de ingreso, presencial y en horario, con Rosario.', ok: true, por: 'Es obligatoria, y todos manejan moto.' },
        { id: 'd3', t: 'Un módulo de historia y valores de Chimú, de cuatro horas.', ok: false, por: 'Hoy no les importa la historia de la empresa. Les importa la suya.' }] },
      { id: 'duda', t: 'La pregunta de todos', n: 1, ops: [
        { id: 'q1', t: 'Pedirle a Elvira una respuesta escrita sobre los puestos antes del miércoles.', ok: true, por: 'No la sabes, pero sabes a quién le toca.' },
        { id: 'q2', t: 'Decirles que se concentren en aprender y no en los rumores.', ok: false, por: 'Nadie aprende con el sueldo en duda.' }] },
    ],
    res: (b, t) => { const k = b / t, q = k >= .85 ? 'buena' : k >= .6 ? 'aceptable' : 'riesgosa';
      return { q, fx: { calidad: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, cumplimiento: q === 'riesgosa' ? -1 : 2 }, cartera: { cajamarca: 'Programa enviado. Falta la respuesta sobre los puestos' },
        out: q === 'riesgosa' ? 'Ruth te llama: «Con todo respeto, ¿esto en qué momento es un intercambio?». Rehaces dos bloques.' : 'Elvira responde sobre los puestos con una línea: «Todavía no se ha decidido nada». Se la pasas a Edelmira, a Ruth y a Segundo tal como está. Segundo contesta: «O sea que hay algo por decidir».',
        pro: { ok: 'Equilibraste lo que vas a mirar y lo que vas a dar.', risk: 'Una respuesta vaga de Gerencia asusta más que ninguna. Tendrás que insistir.', info: 'Pregunta el horario de atención de cada agencia antes de fijar las visitas.' }, kusi: ['preocupado', '«Todavía no.» Mmm. Esa frase tiene cola.'] }; },
    rules: [[BP, 'En un intercambio, cada lado aprende algo y cada lado muestra algo.']],
    mirada: { ve: 'Un silencio de noventa cámaras apagadas dice mucho. No preguntaron porque no esperan respuestas, o porque ya les mintieron antes. Segundo te dio la pista: «ya nos hicieron eso en la última asamblea». La primera capacitación que van a recibir de Chimú será cómo les hablan.' },
  },
  {
    id: 'a7', t: '17:30', ch: 'whatsapp', who: null, titulo: 'A la señora del cuaderno', banner: 'assets/esc/camino.webp', show: ['personas', 'confianza'],
    body: () => `<p>Tu bus sale a las diez de la noche. Seis horas de curvas. Edelmira contesta los mensajes con dictado y sin comas.</p><p><mark class="clave">Le escribes para que mañana no te reciba como a una inspectora</mark>.</p>`,
    type: 'compose', enviaA: 'edelmira', para: 'Para: Edelmira Tafur', boton: 'Enviar el mensaje', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'por', t: 'Por qué vas', ops: [
        { id: 'p1', t: 'Señora Edelmira, llego mañana temprano. Quiero entender cómo forman a su gente, porque su mora es menos de la mitad que la nuestra.', ok: true, por: 'Dice el motivo verdadero, con respeto y con el dato.' },
        { id: 'p2', t: 'Señora Edelmira, llego mañana para iniciar el proceso de integración cultural.', ok: false, por: '¿Y eso qué es? Suena a que alguien va a perder su cultura.' }] },
      { id: 'pide', t: 'Qué le pides', ops: [
        { id: 'q1', t: '¿Me dejaría ver su cuaderno y acompañar una visita?', ok: true, por: 'Concreto, y puede decir que no.' },
        { id: 'q2', t: 'Por favor, prepare una presentación de sus procesos.', ok: false, por: 'Te dijo que no tiene diapositivas.' }] },
      { id: 'honesta', t: 'Lo que no sabes', ops: [
        { id: 'h1', t: 'Sobre los puestos, no tengo respuesta todavía. Se la pedí a Gerencia y le contaré lo que me digan.', ok: true, por: 'Lo dices antes de que tenga que preguntarlo.' },
        { id: 'h2', t: 'No se preocupe por nada, todo va a salir bien.', ok: false, por: 'No depende de ti, y ella lo sabe.' }] },
    ],
    res: sel => { const b = ['p1', 'q1', 'h1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, personas: q === 'buena' ? 2 : 0 }, flags: q === 'riesgosa' ? [] : ['edelmira_invitada'], cartera: { cajamarca: 'Viaje de esta noche' },
        out: q === 'riesgosa' ? 'Edelmira responde: «ya señorita la esperamos con la documentación». Suena a que está ordenando papeles para una auditoría.' : 'Edelmira responde a los veinte minutos: «ya señorita traiga chompa y no desayune en el bus que aquí hay caldo verde». Es la primera frase cálida del día, y vino del lado que perdió.',
        pro: { ok: 'Reconociste su oficio y tu ignorancia en el mismo mensaje.', risk: 'Decir «no sé» sobre los puestos puede asustarla. Callarlo la habría ofendido.', info: 'Averigua si alguien sufre con la altura. Cajamarca está a 2.750 metros.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? '«Documentación»… cree que es auditoría.' : '¡Caldo verde! Lleva chompa.'] }; },
    rules: [[BP, 'Di a qué vas, qué pides y qué no sabes todavía.']],
    mirada: { ve: 'Edelmira perdió hoy el nombre de su cooperativa y te está guardando desayuno. No lo confundas con conformidad. En la sierra, a quien viaja de noche se le da de comer, aunque venga a traer problemas. Mañana, primero el caldo y después las preguntas.' },
  },
];

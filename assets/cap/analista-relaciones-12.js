// Analista de Relaciones Laborales · Capítulo 12 · «Seis contratos» · Semana 3, martes.
// Hilo: seis contratos «de temporada» vencen el viernes. Gladys no quiere renovar a dos. Los dos son del sindicato nuevo. Y uno de ellos, de verdad, trabaja mal.
// Normas y criterios citados:
// - TUO del D. Leg. 728 (D.S. 003-97-TR), art. 29 a) (despido nulo por afiliación) y art. 77 d) (contrato modal con simulación o fraude = plazo indeterminado).
// - La Corte Suprema ha resuelto en los dos sentidos la no renovación tras afiliarse: depende de los indicios.
//   Nulo, con contrato desnaturalizado: Cas. Lab. 13166-2016 Lima Este  https://lpderecho.pe/trabajador-sindicalizo-vencimiento-contrato-despido-nulo-reposicion-cas-lab-13166-2016-lima-este
//   No nulo, sin prueba de motivo antisindical: Cas. Lab. 8075-2018 Callao  https://lpderecho.pe/despido-no-es-nulo-aunque-trabajador-se-hubiera-afiliado-a-sindicato-7-dias-antes-de-ser-cesado-cas-lab-8075-2018-callao
// - Contrato de temporada sin causa objetiva bien precisada: https://www.elperuano.pe/noticia/292725-corte-suprema-de-justicia-precisa-las-causas-para-el-contrato-laboral-de-temporada

export const CAP = {
  n: 12, titulo: 'Seis contratos', dia: 'Semana 3, martes', foto: 'assets/foto/mesa-papeles.webp',
  lugar: 'Conservas del Pacífico · Chimbote',
  inicio: '07:45', fin: '18:50', cierreHora: '18:30',
  apertura: 'Martes. Gladys te espera con seis fólderes. Cuatro tienen un visto verde. Dos, una cruz roja. Dice que no tiene nada que ver con el sindicato, antes de que se lo preguntes.', boton: 'Abrir los fólderes',
  kusi: 'Contestó una pregunta que nadie hizo. Interesante.',
  lead: 'Comparaste seis casos con la misma regla, encontraste una temporada que dura cuatro años, conversaste con un dirigente que sí llega tarde y evitaste que un problema real se resolviera con una salida falsa.',
  reflexion: '¿Cómo tratas a alguien que tiene un derecho y, además, no hace bien su trabajo?',
  siguiente: { n: 13, titulo: 'La mesa partida', dia: 'Semana 3, miércoles' },
};

export const CARTERA = [
  { id: 'contratos', p: 'Seis contratos de temporada', j: 'Gladys · Milagros', d: 3, e: 'Dos, sin renovar' },
  { id: 'italo', p: 'Tardanzas de Ítalo Chunga', j: 'Gladys', d: 0, e: 'Nueve en dos meses' },
  { id: 'reglas', p: 'Reglas para los dos sindicatos', j: 'Relaciones Laborales', d: 0, e: 'Entregadas a las 8:00' },
  { id: 'inspeccion', p: 'Inspección de SUNAFIL', j: 'Valeria', d: 1, e: 'Respuesta mañana' },
  { id: 'movilidad', p: 'Movilidad de madrugada', j: 'Logística', d: 3, e: 'Falta un conductor' },
];

export const FUTURO = {
  criterio_parejo: ['Los seis contratos se midieron con la misma regla.', 'La decisión se puede explicar sin mencionar a ningún sindicato.'],
  cruz_roja: ['Aceptaste no renovar a los dos afiliados del sindicato nuevo.', 'Valeria ya está preparando la defensa.'],
  temporada_falsa: ['Encontraste contratos de «temporada» que llevan cuatro años seguidos.', 'Son más de seis. Nadie sabe cuántos.'],
  temporada_callada: ['Viste que los contratos no tenían temporada y lo dejaste pasar.', 'Jhon tiene las mismas copias que tú.'],
  italo_plan: ['Ítalo sigue en la planta, con un compromiso de puntualidad por escrito.', 'Lleva un día cumpliéndolo.'],
  italo_intocable: ['Dejaste sin tocar las tardanzas de Ítalo por miedo a que pareciera una represalia.', 'Sus compañeros lo cubren, y se cansan.'],
  gladys_aclara: ['Gladys reconoció que la cruz roja de Mirtha no tenía motivo.', 'Le costó, y lo dijo delante de ti.'],
};

export const CHATS = {
  grupo: { n: 'Relaciones Laborales', sub: 'Arturo, Valeria y tú', c: '#0F2A3D' },
  arturo: { n: 'Dr. Arturo Benavides', sub: 'Jefe de Relaciones Laborales', who: 'arturo' },
  lucho: { n: 'Lucho Paredes', sub: 'Secretario general del sindicato', who: 'lucho' },
  jhon: { n: 'Jhon Rivas', sub: 'Sindicato de Trabajadores Jóvenes', c: '#2B6CB0', who: 'jhon' },
  gladys: { n: 'Gladys Ruiz', sub: 'Jefa de planta', who: 'gladys' },
  valeria: { n: 'Valeria Castro', sub: 'Abogada laboralista', who: 'valeria' },
  milagros: { n: 'Milagros Chero', sub: 'Asistencia y planillas', c: '#2E7D6B', who: 'milagros' },
  italo: { n: 'Ítalo Chunga', sub: 'Montacarguista · almacén', c: '#8A4B2A', who: 'italo' },
};

export const WSP = [
  { chat: 'lucho', t: '08:20', de: 'Lucho', txt: 'Recibí su papel. Mandé mis observaciones. La primera dice «once años». Las demás son más cortas.' },
  { chat: 'jhon', t: '10:15', de: 'Jhon', txt: 'Señorita, me dicen que a Ítalo y a Mirtha no los van a renovar. ¿Es verdad? Los dos están en nuestra junta directiva.' },
  { chat: 'gladys', t: '12:40', de: 'Gladys', txt: 'Si se queda el Ítalo, ¿qué les digo a los que sí llegan temprano? Contéstame eso.' },
  { chat: 'milagros', t: '16:00', de: 'Milagros', txt: 'Saqué los contratos de «temporada» de toda la planta. Son 94. ¿Se lo mando o mejor lo vemos el lunes?', si: 'temporada_falsa' },
  { chat: 'italo', t: '18:25', de: 'Ítalo', txt: 'Oiga, gracias. Mañana entro 6:50. Ya puse tres alarmas.', si: 'italo_plan' },
];

export const CORREOS = [
  { t: '07:50', de: 'Gladys Ruiz · Planta', para: 'Relaciones Laborales', asunto: 'Renovaciones · viernes', html: '<p>Renuevo a cuatro. No renuevo a <b>Ítalo Chunga</b> (montacargas) ni a <b>Mirtha Solano</b> (etiquetado).</p><p>Es mi decisión como jefa de planta. No tiene nada que ver con lo del sindicato.</p>' },
  { t: '09:30', de: 'Milagros Chero · Planillas', para: 'Relaciones Laborales', asunto: 'Historial de los seis', html: '<p>Los seis tienen contrato «de temporada». Le pongo el tiempo que llevan <b>sin interrupción</b>:</p><p>Ítalo, 4 años · Mirtha, 3 años y 8 meses · Los otros cuatro, entre 2 y 4 años.</p><p>Renovaciones cada tres meses. Todas dicen: «por incremento de la campaña».</p>' },
];

export const QUIZ = [
  { q: 'Un contrato «de temporada» se renueva sin pausa durante cuatro años. ¿Qué riesgo hay?', ops: ['Ninguno, si está firmado', 'Que se considere a plazo indeterminado, porque la causa temporal no es real', 'Que el trabajador deba devolver dinero', 'Que pierda sus vacaciones'], ok: 1, por: 'TUO del D. Leg. 728, art. 77, inciso d: si hay simulación o fraude, el contrato se considera indeterminado.' },
  { q: 'Dos de seis contratos no se renuevan, y los dos son de la directiva del sindicato nuevo. ¿Qué haces?', ops: ['Renovar a todos sin mirar', 'Comparar a los seis con el mismo criterio y pedir el motivo por escrito', 'Aceptar: es decisión de la jefa', 'Renovar solo a esos dos'], ok: 1, por: 'La coincidencia no prueba una represalia. Pero si no puedes explicar la diferencia, lo parece.' },
  { q: 'Un dirigente sindical llega tarde con frecuencia. ¿Qué corresponde?', ops: ['No decirle nada: tiene fuero', 'Despedirlo para dar el ejemplo', 'Tratar las tardanzas igual que las de cualquier otra persona', 'Pedirle al sindicato que lo cambie'], ok: 2, por: 'El fuero protege de ser castigado por su actividad sindical. No lo exime de sus obligaciones.' },
  { q: '¿Qué ha dicho la Corte Suprema sobre no renovar a quien se acaba de afiliar?', ops: ['Siempre es despido nulo', 'Nunca es despido nulo', 'Depende de los indicios de cada caso', 'No se ha pronunciado'], ok: 2, por: 'Hay fallos en los dos sentidos. Pesan la cercanía de fechas, el trato a los demás y si el contrato temporal era real.' },
];

const LEY = 'ley', BP = 'bp';

export const ESCENAS = [
  {
    id: 't1', t: '08:30', ch: 'presencial', who: 'gladys', titulo: 'Cuatro vistos y dos cruces', banner: 'assets/foto/revisa.webp', lugar: 'Oficina de Planta', show: ['cumplimiento', 'calidad', 'etica'],
    body: () => `<p>Gladys alinea los seis fólderes como si fueran latas. «Ítalo llega tarde. Nueve veces en dos meses. Mirtha… no me convence.» Busca la palabra y no la encuentra.</p><p>«Y antes de que me digas: no sabía que eran del sindicato.» <mark class="clave">Puede ser cierto. También es lo primero que te va a preguntar un juez</mark>. Dos preguntas.</p>`,
    type: 'ask', max: 2, prompt: 'Elige qué preguntarle.',
    opts: [
      { id: 'otros', label: '¿Cuántas tardanzas tienen los otros cuatro?', info: 'No lo sabe. Llama a Milagros, con altavoz. «Nolasco, once. Los demás, entre cero y dos.» Gladys mira el fólder de Nolasco. Tiene un visto verde. «Es buen muchacho», dice, más bajo.' },
      { id: 'mirtha', label: '¿Qué hizo Mirtha, exactamente?', info: '«Contesta.» ¿Contesta mal? «Pregunta por qué. En todo. ¿Por qué esta faja, por qué este turno?» Gladys se escucha a sí misma. «No es una falta, ya sé.»' },
      { id: 'italo', label: '¿Ítalo recibió alguna llamada de atención?', info: '«Le he gritado.» ¿Por escrito? «No tengo tiempo de escribir cartas.» Nueve tardanzas y ningún papel. En el legajo de Ítalo no consta que alguien le haya dicho algo.' },
      { id: 'cuando', label: '¿Cuándo decidiste quiénes no iban?', info: '«El sábado.» El sábado. La carta del sindicato llegó el viernes a las 18:35. Gladys cuenta los días con los dedos y se calla.' },
    ],
    res: picks => ({ q: 'buena', fx: { calidad: 3, cumplimiento: 2 }, flags: picks.includes('mirtha') ? ['gladys_aclara'] : [], cartera: { contratos: 'Dos cruces sin motivo escrito' },
      out: picks.includes('otros') ? '«Once y nueve», repite Gladys. «Y le puse visto al de once.» No lo hizo por maldad: Nolasco la saluda todas las mañanas. Ítalo, no.' : 'Gladys recoge los fólderes, pero deja los dos rojos sobre la mesa. «Míralos tú», dice. En ella, eso es casi pedir ayuda.',
      pro: { ok: 'Preguntaste por hechos y por fechas, y dejaste que ella viera el hueco.', risk: 'Gladys tiene un problema de verdad con Ítalo. Si solo le das la parte legal, sentirá que otra vez protegen al que falla.', info: 'Anota lo que te dijo y cuándo. Hoy es una conversación; mañana puede ser una declaración.' }, kusi: ['curioso', 'Once con visto. Nueve con cruz. Mmm.'] }),
    rules: [[BP, 'Antes de discutir una decisión, pide el mismo dato de todos los casos.']],
    mirada: { ve: 'Gladys no miente cuando dice que no fue por el sindicato. Quizá ni ella sabe cuánto pesó. Así funcionan muchas represalias: nadie las decide, solo de pronto alguien «no convence». Por eso se compara. Lo que una persona no reconoce en sí misma, una tabla de seis filas lo muestra enseguida.', visual: { tipo: 'cambio', titulo: 'Con la misma regla', pares: [['Ítalo: 9 tardanzas', 'Cruz roja'], ['Nolasco: 11 tardanzas', 'Visto verde'], ['Mirtha: 0 tardanzas', 'Cruz roja']] } },
  },
  {
    id: 't2', t: '10:30', ch: 'documento', who: null, titulo: 'Una temporada de cuatro años', banner: 'assets/esc/lupa.webp', lugar: 'Archivo de Personal', show: ['cumplimiento', 'calidad'],
    body: () => `<p>El archivo huele a cartón húmedo. Pones sobre la mesa los dieciséis contratos de Ítalo, uno cada tres meses. Todos tienen la misma hoja; solo cambia la fecha.</p><p><mark class="clave">Lee el último como lo leería alguien que quiere saber si la temporada existe</mark>.</p>`,
    type: 'flag', prompt: 'Marca lo que no se sostiene.',
    doc: { t: 'Contrato sujeto a modalidad · Temporada', sub: 'Ítalo Chunga · renovación n.º 16' },
    lines: [
      { id: 'puesto', t: 'Puesto: operador de montacargas, almacén central.' },
      { id: 'causa', t: 'Causa: «por incremento de la campaña».', bad: 'ley', why: '¿Qué campaña? ¿De qué especie, entre qué fechas? La causa debe ser precisa y real. Esta frase sirve para cualquier día del año.' },
      { id: 'plazo', t: 'Plazo: tres meses, renovables según necesidad.', duda: 'El plazo puede ser válido. El problema es que lleva dieciséis seguidos.' },
      { id: 'sincorte', t: 'Antecedente: presta servicios sin interrupción desde hace cuatro años.', bad: 'ley', why: 'Una temporada empieza y termina. Si nunca paró, el puesto es permanente, diga lo que diga el título.' },
      { id: 'funcion', t: 'Funciones: recepción y despacho durante todo el año.', bad: 'bp', why: 'El propio contrato lo cuenta: todo el año. Alguien lo escribió sin leer lo de arriba.' },
      { id: 'sueldo', t: 'Remuneración: igual a la del personal estable del mismo puesto.' },
      { id: 'sst', t: 'Obligación de cumplir las normas de seguridad y salud en el trabajo.' },
    ],
    res: ({ missLey }) => ({ flags: [missLey ? 'temporada_callada' : 'temporada_falsa'], cartera: { contratos: missLey ? 'Revisión incompleta' : 'Sin causa temporal real' },
      out: missLey ? 'El doctor toma el contrato, lo lee de pie y te señala una línea. «Esto es lo que Jhon tiene subrayado», dice. Se te había pasado.' : 'El doctor cuenta los contratos de dos en dos. Dieciséis. «Estos los firmé yo», dice, y se sienta. No busca excusas. «Entonces no estamos hablando de renovar. Estamos hablando de si alguna vez fueron temporales.»',
      pro: { ok: 'Dejaste de mirar la cruz roja y miraste el papel que había debajo.', risk: 'Lo que vale para Ítalo vale para muchos más. Esto va a costar, y alguien preguntará por qué lo abriste ahora.', info: 'No corrijas contratos antiguos ni cambies fechas. Lo que haya que regularizar se hace hacia adelante y con Valeria.' },
      kusi: missLey ? ['pensando', 'Jhon sí lo vio.'] : ['preocupado', 'Dieciséis veces «por la campaña».'] }),
    rules: [[LEY, 'El contrato de temporada exige una causa objetiva precisa y real. Con simulación o fraude, se considera a plazo indeterminado (TUO del D. Leg. 728, arts. 72 y 77 d).']],
    mirada: { ve: 'El doctor Benavides cita artículos de memoria y firmó dieciséis veces la misma hoja sin causa. No es ignorancia. Es costumbre, que es más difícil de ver. Cuando un documento se repite mucho, deja de leerse. Revisa siempre lo que tu área firma sin discutir.', normas: [{ ley: 'TUO del D. Leg. 728 (D.S. 003-97-TR), art. 77 d)', dice: 'Los contratos sujetos a modalidad se consideran de duración indeterminada cuando el trabajador demuestra simulación o fraude a las normas de la ley.', practica: 'Si el puesto se necesita todo el año, el título del contrato no lo vuelve temporal.' }] },
  },
  {
    id: 't3', t: '12:15', ch: 'presencial', who: 'italo', titulo: 'Ítalo llega a las 12:27', banner: 'assets/foto/entrevista.webp', lugar: 'Almacén central', show: ['personas', 'confianza', 'etica'],
    body: () => `<p>Lo citaste a las 12:15. Llega a las 12:27, sonriendo. Tiene 24 años y maneja el montacargas mejor que nadie: el mes pasado evitó que una ruma de 900 cajas cayera sobre dos personas.</p><p>«¿Es por el sindicato?», dispara. «Porque tengo fuero.» <mark class="clave">Tiene fuero. Y tiene nueve tardanzas</mark>. Las dos cosas son ciertas.</p>`,
    type: 'choice', dilema: true,
    choices: [
      { id: 'a', label: 'Decirle que su contrato se va a ver aparte y que hoy hablan de las tardanzas, igual que lo harás con Nolasco. Preguntarle qué pasa en las mañanas.',
        res: { q: 'buena', fx: { etica: 4, personas: 3, confianza: 1 }, flags: ['italo_plan'], cartera: { italo: 'Compromiso escrito, igual que Nolasco' },
          out: 'Deja de sonreír. «Nadie me había preguntado.» Trabaja de noche en un grifo, tres veces por semana. «Con contratos de tres meses, ¿quién me alquila?» No justifica nada, y explica bastante. Firman un compromiso de puntualidad. Le aclaras que el fuero no lo cubre si vuelve a fallar. «Ya sé», dice. «Igual lo iba a intentar.»',
          pro: { ok: 'Separaste dos asuntos que todos querían mezclar: él, Gladys y Jhon.', risk: 'Un operador de montacargas que duerme cuatro horas es un riesgo para todos. Avísale a seguridad hoy.', info: 'Haz la misma conversación con Nolasco esta semana. Si no, esta no vale.' }, kusi: ['preocupado', 'Del grifo al montacargas, sin dormir.'] } },
      { id: 'b', label: 'No tocar las tardanzas por ahora: cualquier cosa que le digas hoy va a parecer una represalia.',
        res: { q: 'aceptable', fx: { etica: -1, personas: -2, cumplimiento: -1 }, flags: ['italo_intocable'], cartera: { italo: 'Nadie le dijo nada' },
          out: 'Hablan del clima y del montacargas. Ítalo sale silbando. Desde la faja, tres compañeros lo miran pasar. Uno le marcó la entrada de sus cajas esta mañana para que no se notara. «Ahora es intocable», dice. No lo dice con admiración.',
          pro: { ok: 'Evitaste darle un argumento a una denuncia.', risk: 'El fuero protege su actividad sindical. Si lo conviertes en permiso, los perjudicas a él y a todo su sindicato.' }, kusi: ['pensando', 'Los que cubren también se cansan.'] } },
      { id: 'c', label: 'Mostrarle las nueve tardanzas y decirle que, con ese récord, lo mejor para todos es que no renueve.',
        res: { q: 'riesgosa', fx: { etica: -4, cumplimiento: -5, personas: -3 }, flags: ['cruz_roja'], cartera: { italo: 'No se renueva', contratos: 'Cruz roja confirmada' },
          out: '«¿Y a Nolasco también se lo va a decir?», pregunta Ítalo. Ya sabía lo de Nolasco. Todos lo sabían. Saca su celular y lo pone boca arriba sobre la mesa. Estaba grabando desde que entró.',
          pro: { ok: 'Le hablaste de un problema real.', risk: 'Lo usaste como pretexto: mismas faltas, trato distinto, tres días después de formar un sindicato.' }, kusi: ['preocupado', 'Estaba grabando. Desde el inicio.'] } },
    ],
    rules: [[LEY, 'Despedir por la afiliación o la actividad sindical es nulo (TUO del D. Leg. 728, art. 29 a).'], [BP, 'Una falta real se trata igual en todos, con o sin fuero.']],
    mirada: { ve: 'Ítalo es la prueba difícil. Con un dirigente ejemplar, defender sus derechos es cómodo. Él llega tarde a la reunión sobre sus tardanzas y usa el fuero de escudo antes de saludar. Igual le corresponde el mismo trato. Los derechos que solo funcionan para gente simpática son favores.', visual: { tipo: 'matriz', x: 'Cumple con su trabajo', y: 'Tiene protección sindical', cuadrantes: ['Proteger y exigir', 'Proteger', 'Exigir', 'Nada que tratar'], items: [['Ítalo', .25, .85], ['Mirtha', .8, .85], ['Nolasco', .2, .2]] } },
  },
  {
    id: 't4', t: '14:20', ch: 'llamada', who: null, titulo: 'Tres opiniones sobre el viernes', banner: 'assets/foto/llamada.webp', show: ['cumplimiento', 'calidad', 'tiempo'],
    body: () => `<p>Faltan tres días hábiles para el vencimiento. El doctor te pide que lleves una recomendación a las cuatro. <mark class="clave">Haces tres llamadas y cada una te deja menos tranquila que la anterior</mark>.</p>`,
    type: 'calls',
    calls: [
      ['Valeria Castro', 'Abogada laboralista', 'Hay sentencias en los dos sentidos. En unas, no renovar a un afiliado reciente fue nulo; en otras, no hubo prueba suficiente. ¿Quieres saber cuál nos toca? Con dieciséis contratos sin causa y Nolasco renovado, yo no apostaría.'],
      ['Patricia Salcedo', 'Jefa de Finanzas', 'Pasarlos a estables no cambia el sueldo: ya les pagamos igual. Lo que cambia es que nadie los puede soltar en abril. Y eso, a los de arriba, les da más miedo que un juicio.'],
      ['Mirtha Solano', 'Etiquetado · tres años y ocho meses', 'Yo solo quiero saber si compro los útiles de mi hija. Cada tres meses es lo mismo. Uno no reclama por valiente, señorita. Reclama por cansancio.'],
    ],
    prompt: '¿Qué recomiendas a las cuatro?',
    choices: [
      { id: 'a', label: 'Que los seis pasen a plazo indeterminado, porque el puesto es permanente, y que se revise a todos los que estén igual, con un calendario. Las tardanzas de Ítalo y de Nolasco van por otro carril.',
        res: { q: 'buena', fx: { cumplimiento: 5, calidad: 3, confianza: -2, tiempo: -1 }, flags: ['criterio_parejo'], cartera: { contratos: 'Seis, a plazo indeterminado. Por aprobar' },
          out: 'El doctor lee la recomendación dos veces. «Me estás pidiendo que le diga al gerente que llevo años firmando mal.» Sí. Se acomoda la corbata. «Entonces que sea antes de que me lo diga un juez.» No te da las gracias. Te pide que lo acompañes.',
          pro: { ok: 'Corregiste la causa y no solo los dos nombres con cruz.', risk: 'El gerente va a sentir que el sindicato de Jhon ganó sin pedirlo. Y quizá tenga razón.', info: 'Lleva el costo de las dos opciones: regularizar ahora o defender los casos después.' }, kusi: ['animo', 'Lo acompañas. Eso también es lealtad.'] } },
      { id: 'b', label: 'Renovar a los seis otros tres meses, sin más, para no mover el avispero en plena semana de dos sindicatos.',
        res: { q: 'aceptable', fx: { cumplimiento: -2, tiempo: 2 }, flags: ['criterio_parejo', 'temporada_callada'], cartera: { contratos: 'Seis, renovados por tres meses' },
          out: 'El doctor suspira aliviado. Firma seis hojas más. «Por incremento de la campaña.» Mirtha compra la mitad de los útiles. En tres meses estarás otra vez en esta silla, con diecisiete contratos.',
          pro: { ok: 'Trataste igual a los seis y evitaste una represalia.', risk: 'Firmaste de nuevo una causa que hoy comprobaste que no existe.' }, kusi: ['pensando', 'Diecisiete. Y contando.'] } },
      { id: 'c', label: 'Apoyar la decisión de Gladys: hay sentencias a favor de la empresa y el contrato simplemente vence.',
        res: { q: 'riesgosa', fx: { cumplimiento: -5, etica: -5, confianza: 1 }, flags: ['cruz_roja'], cartera: { contratos: 'Dos sin renovar' },
          out: 'El gerente está encantado: «Por fin alguien que lee la jurisprudencia». Leíste la mitad. Jhon responde el correo de aviso en cuatro minutos, con copia a la Autoridad de Trabajo. Ya lo tenía escrito.',
          pro: { ok: 'Encontraste un argumento que existe.', risk: 'Esos fallos exigían que no hubiera indicios. Aquí hay tres: la fecha, Nolasco y los dieciséis contratos.' }, kusi: ['triste', 'Mirtha preguntó solo por los útiles.'] } },
    ],
    rules: [[LEY, 'La Corte Suprema ha resuelto en ambos sentidos: nulo cuando el contrato estaba desnaturalizado y el cese siguió a la afiliación (Cas. Lab. 13166-2016); no nulo cuando no hubo prueba del motivo (Cas. Lab. 8075-2018).']],
    mirada: { ve: 'Una analista con poca experiencia busca la sentencia que le da la razón a su jefe. Una buena lee las dos y pregunta a cuál se parece su caso. Valeria no te dio una respuesta. Te dio algo mejor: los tres hechos que un juez va a mirar primero.', visual: { tipo: 'balanza', a: { t: 'Indicios de represalia', items: ['Decidido al día siguiente', 'Nolasco, renovado', 'Contratos sin causa'] }, b: { t: 'A favor de la empresa', items: ['Nueve tardanzas reales', 'El plazo vence'] } } },
  },
  {
    id: 't5', t: '16:00', ch: 'presencial', who: 'olaechea', titulo: 'Noventa y cuatro', banner: 'assets/foto/reunion-jefa.webp', lugar: 'Oficina de Gerencia', show: ['cumplimiento', 'confianza', 'etica'],
    body: () => `<p>El doctor lo dice todo en una frase, sin adornos: «Ingeniero, los contratos de temporada no tienen temporada. Los firmé yo». El ingeniero Olaechea lo mira con algo que se parece al cariño. Llevan quince años juntos.</p><p>Después te mira a ti. <mark class="clave">«¿Cuántos son en total?»</mark> Milagros acaba de contarlos: noventa y cuatro. Ella misma dudó de si era mejor verlo el lunes.</p>`,
    type: 'choice',
    choices: [
      { id: 'a', label: 'Decirle el número, noventa y cuatro, y proponer un orden: los que vencen este viernes, los de más años y el resto en noventa días.',
        res: { q: 'buena', fx: { cumplimiento: 4, etica: 4, confianza: -2 }, flags: ['temporada_falsa'], cartera: { contratos: 'Seis el viernes. Noventa y cuatro en revisión' },
          out: 'El gerente se queda sin voz un segundo. «Noventa y cuatro familias que no puedo soltar si el mar se calienta», dice. No está actuando. En 2023 no hubo pesca y vendió su camioneta para pagar la planilla. «Los seis, sí. Lo demás me lo traes con números.» Es menos de lo que pediste. Es más de lo que había.',
          pro: { ok: 'Diste el número completo y una forma de llegar.', risk: 'Su miedo es real: la pesca para. Hay que estudiar qué puestos son de verdad estacionales.', info: 'Quizá no los noventa y cuatro sean permanentes. Revisa puesto por puesto.' }, kusi: ['pensando', 'Vendió su camioneta. No lo sabías.'] } },
      { id: 'b', label: 'Decirle que Milagros todavía está contando, para no asustarlo antes de cerrar lo de los seis.',
        res: { q: 'aceptable', fx: { etica: -2, confianza: 1 }, flags: ['temporada_callada'], cartera: { contratos: 'Seis aprobados. El total, pendiente' },
          out: 'Aprueba los seis con un gesto. En la escalera, el doctor te pregunta por qué no le dijiste el número. «Para no asustarlo.» «Ya se asustará», contesta. «Y se acordará de que lo sabías.»',
          pro: { ok: 'Aseguraste seis personas.', risk: 'Callaste un riesgo de noventa y cuatro ante quien tiene que decidirlo.' }, kusi: ['pensando', 'Y se va a acordar…'] } },
      { id: 'c', label: 'Decirle que son noventa y cuatro y que, si no regulariza a todos esta semana, el sindicato de Jhon lo denunciará.',
        res: { q: 'riesgosa', fx: { confianza: -4, etica: -2 }, flags: ['temporada_falsa'], cartera: { contratos: 'Gerencia, a la defensiva' },
          out: '«¿Me estás amenazando con Jhon?» El gerente se levanta. Usaste a un sindicato como palo, igual que él quería usarlo contra Lucho. Aprueba los seis para que te vayas.',
          pro: { ok: 'El número era correcto y el riesgo también.', risk: 'Hablaste en nombre de un sindicato que no te pidió nada.' }, kusi: ['preocupado', 'Jhon no te pidió eso.'] } },
    ],
    rules: [[BP, 'Un riesgo se informa entero, con un orden para resolverlo.']],
    mirada: { ve: 'El ingeniero Olaechea empuja atajos porque una vez vio la planta cerrada. Eso no los justifica, pero cambia cómo hablarle. Si solo le citas la ley, oye «vas a quebrar». Si llevas un calendario y separas lo estacional de lo permanente, puede escuchar.', visual: { tipo: 'embudo', titulo: 'Contratos de «temporada»', niveles: [['En toda la planta', 94], ['Vencen este viernes', 6], ['Con cruz roja', 2]] } },
  },
  {
    id: 't6', t: '17:50', ch: 'correo', who: null, titulo: 'Lo que recibe Gladys', banner: 'assets/esc/escritorio.webp', show: ['confianza', 'personas', 'calidad'],
    body: () => `<p>Gladys te hizo una pregunta a las 12:40 y nadie se la ha contestado: «¿Qué les digo a los que sí llegan temprano?». Es una buena pregunta. Merece algo mejor que un artículo.</p><p><mark class="clave">Escríbele de modo que mañana pueda usarlo en la línea</mark>.</p>`,
    type: 'compose', para: 'Para: Gladys Ruiz · Copia: Dr. Benavides', boton: 'Enviar', prompt: 'Elige una frase para cada parte.',
    slots: [
      { id: 'razon', t: 'Lo que tienes que reconocerle', ops: [
        { id: 'r1', t: 'Gladys, tienes razón en algo importante: las tardanzas pesan sobre los que cumplen, y nadie te dio una herramienta para tratarlas.', ok: true, por: 'Empieza por lo que es verdad.' },
        { id: 'r2', t: 'Gladys, entiendo tu malestar, pero la ley es la ley.', ok: false, por: 'El «pero» borra lo anterior. Y ella ya no lee más.' }] },
      { id: 'regla', t: 'La regla', ops: [
        { id: 'g1', t: 'Desde mañana, a la tercera tardanza del mes se conversa y queda por escrito. Con Ítalo, con Nolasco y con quien sea. Yo te acompaño en las primeras.', ok: true, por: 'Misma regla, con nombre y con ayuda.' },
        { id: 'g2', t: 'Te pido ser más objetiva en tus evaluaciones.', ok: false, por: '¿Y eso cómo se hace a las siete de la mañana?' }] },
      { id: 'mirtha', t: 'Lo de Mirtha', ops: [
        { id: 'm1', t: 'Mirtha se queda. Preguntar por qué no es una falta, y a veces es lo que evita un accidente.', ok: true, por: 'Claro, corto y con una razón que Gladys respeta: la seguridad.' },
        { id: 'm2', t: 'Sobre Mirtha, preferiría que lo conversemos en otro momento.', ok: false, por: 'Ese otro momento no llega. Y Mirtha trabaja mañana con ella.' }] },
    ],
    res: sel => { const b = ['r1', 'g1', 'm1'].filter(x => Object.values(sel).includes(x)).length, q = b === 3 ? 'buena' : b === 2 ? 'aceptable' : 'riesgosa';
      return { q, fx: { confianza: q === 'buena' ? 4 : q === 'aceptable' ? 1 : -3, personas: q === 'buena' ? 2 : 0 }, rel: { gladys: q === 'buena' ? 1 : q === 'riesgosa' ? -1 : 0 }, cartera: { italo: 'Regla de tardanzas para todos' },
        out: q === 'riesgosa' ? 'Gladys contesta «ok». Con ella, «ok» es una puerta metálica cerrándose.' : 'Gladys contesta a las siete de la noche: «Lo de Nolasco se lo digo yo. Me toca». Y un minuto después: «A Mirtha la voy a poner en el comité de seguridad. Que pregunte ahí». No sabes si es un castigo o un ascenso. Ella tampoco, probablemente.',
        pro: { ok: 'Respondiste su pregunta, no solo su error.', risk: 'Una regla nueva necesita que alguien la cumpla el primer día difícil. Ese día es mañana.', info: 'El comité de seguridad tiene su propio procedimiento de elección. Gladys no puede «poner» a nadie. Dile que Mirtha puede postular.' }, kusi: [q === 'riesgosa' ? 'pensando' : 'feliz', q === 'riesgosa' ? 'Ese «ok» sonó a metal.' : '¡«Que pregunte ahí»! Ay, Gladys.'] }; },
    rules: [[BP, 'Corregir a una jefa incluye darle algo que sirva mejor que lo que usaba.']],
    mirada: { ve: 'Hoy nadie era del todo inocente. Ítalo llega tarde, Gladys no fue pareja, el doctor firmó sin leer y el gerente quería callar. También hoy cada uno hizo algo mejor de lo que había hecho ayer. Las relaciones laborales se hacen casi siempre con gente así.' },
  },
];

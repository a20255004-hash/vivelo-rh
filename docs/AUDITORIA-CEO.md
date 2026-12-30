# VÍVELO RH · Auditoría con ojos de CEO / innovador

*Fecha: 9 de diciembre de 2026. Basada en el código y el contenido del repositorio (no en métricas de uso reales: hoy no hay analítica instalada). Donde digo «creo», es criterio; donde digo «hay», lo verifiqué en los archivos.*

## 1. Veredicto en una línea

**Tienes un producto con alma y una ejecución poco común para un proyecto de una sola persona, pero todavía es una gran demo, no un negocio.** Falta lo que convierte a un visitante curioso en un cliente que paga y en alguien que lo recomienda: prueba social, una credencial que el usuario pueda mostrar, medición, y un camino claro para quien compra por volumen (universidades y empresas).

## 2. Nota actual

| Dimensión | Nota | Por qué |
|---|---|---|
| Idea y diferenciación | **9 / 10** | «Vive el trabajo antes de elegirlo» es una promesa clara y casi nadie la cumple en RR.HH. en español. Kusi le da identidad. |
| Contenido y rigor | **8 / 10** | 30 puestos jugables (40 en catálogo), ~290 capítulos, 48 términos de glosario, 40 conceptos de Academia, normativa peruana verificada. Es el activo más difícil de copiar. |
| Diseño y experiencia | **8 / 10** | Sistema visual coherente, modo oscuro, voz, bento, animación con sentido. Resta: la portada es larga y la intro aparece en cada visita. |
| Rendimiento y accesibilidad | **7 / 10** | Mejoró con esta ronda (menos trabajo en cada fotograma, video diferido). Falta medir en un teléfono real de gama media; en este entorno no hay GPU. |
| Conversión y precios | **6 / 10** | Escalera de precio buena (S/ 0 → S/ 20 → S/ 49) pero sin prueba social, sin garantía visible junto al botón y sin captura de correo para quien aún no compra. |
| Preparación como negocio | **4 / 10** | Sin analítica, sin certificado, sin verificar que la sincronización de cuentas funcione de punta a punta y sin que el usuario la vea, sin canal B2B más allá de un WhatsApp. |
| **Global** | **7,0 / 10** | Producto 8,5; negocio 4,5. La brecha está en lo que no es contenido. |

## 3. Lo que ya es una ventaja (no lo toques)

1. **Aprender haciendo con consecuencias** (decisiones que cambian la historia). Es el foso.
2. **Primer día gratis por puesto.** El mejor motor de adquisición posible: el producto se vende solo si engancha.
3. **Normativa peruana al día** y documentos reales (ahora con ejemplos y Excel descargable). Esto no lo hace un curso genérico.
4. **Voz propia** (Luzmila, «qué bacán», Kusi). La gente recuerda personas, no plataformas.

## 4. Lo que falta, por orden de impacto en dinero

### A. Prueba social (impacto alto · esfuerzo bajo)
No hay ni un testimonio, ni un número de usuarios, ni logos. Hoy el visitante decide por fe.
- Pide a 10 estudiantes o practicantes un comentario de una frase y una foto (con permiso por escrito) y ponlos junto al botón de comprar.
- Un contador honesto («1,240 días vividos esta semana») sirve más que mil adjetivos. Sale de la analítica del punto C.

### B. Una credencial que se pueda mostrar (impacto alto · esfuerzo medio)
Quien termina dos semanas de un puesto se lleva… nada. Dale **un certificado de práctica simulada con verificación** (enlace público tipo `verificar/ABC123`) y un **portafolio** de decisiones tomadas («Tomé 14 decisiones como Analista de Planillas; mi criterio de equidad: 86 %»). Para el estudiante es material de LinkedIn y de entrevista; para ti es publicidad gratis cada vez que alguien lo comparte.

### C. Medición (impacto alto · esfuerzo bajo)
Hoy no sabes cuántas personas entran, cuántas abren el día 1, cuántas llegan al día 3 ni cuántas compran. Instala analítica sin cookies (Plausible, Umami o GoatCounter) y mide cuatro cosas: visita → día 1 abierto → día 3 abierto → compra. Con eso decides con datos qué puesto promocionar y dónde se caen.

### D. Hacer visible y confiable la cuenta (impacto alto · esfuerzo medio)
*Corrección:* una versión anterior de este documento decía que todo vivía solo en el navegador. No es así: `assets/cuenta.js` ya ofrece inicio de sesión (Google o código por correo) y sube a la nube todas las claves `vivelo-*` (progreso por día, glosario, brújula, nombre), salvo tema, sonido y sesión. Fuera de una cuenta, el progreso sigue siendo **por navegador y por dispositivo**; eso explica el caso típico «jugué el día 1 y al volver empieza de cero» cuando se entra desde otro navegador, en modo incógnito o tras borrar datos.

Lo que falta no es construir la cuenta sino: (1) **verificar de punta a punta** que sube y baja bien (no se pudo comprobar desde el entorno de desarrollo, que no tiene acceso a la red del proveedor); (2) **hacerla visible**: ya se muestra «Progreso guardado en tu cuenta» o «Solo en este dispositivo · Guardar también con Google» al abrir y al cerrar cada día; falta medir cuántas personas lo usan; (3) definir qué pasa con el acceso pagado cuando se cambia de dispositivo. Desde esta versión, además, el día se guarda **después de cada decisión** (clave `vivelo-<puesto>-c<día>-parcial`), así que se retoma a mitad de jornada y viaja a la cuenta como el resto.

### E. Canal para universidades y empresas (impacto alto · esfuerzo medio)
La sección «Empresas y universidades» termina en un WhatsApp. Un coordinador de carrera o una jefa de RR.HH. necesita algo que pueda reenviar a su director: una **página propia** (`/universidades`) con el problema («tus egresados llegan sin haber visto una planilla»), un piloto de 4 semanas con precio cerrado, un panel simple por grupo (qué puestos vivieron, qué decisiones tomaron) y un PDF de una página. Es donde está el ticket grande: un grupo de 40 estudiantes vale más que 40 compras sueltas y llega con un solo contrato.

### F. Captura para quien todavía no compra (impacto medio · esfuerzo bajo)
Un campo de correo bajo el primer día gratis («Te aviso cuando salga un puesto nuevo») y una guía descargable (por ejemplo, «Las 5 plantillas de RR.HH. que todo practicante debe saber usar») que ya tienes casi hecha con la biblioteca de Documentos. Construye una lista propia; las redes cambian, un correo no.

### G. SEO y descubrimiento (impacto medio · esfuerzo bajo-medio)
- Falta `robots.txt` y `documentos.html` no estaba en el `sitemap.xml` (ya lo agregué).
- Las páginas de Documentos (IPERC, boleta, liquidación, PLAME…) son oro para búsquedas reales («qué es una matriz IPERC», «ejemplo de boleta de pago Perú»). Cada una merece su propia URL indexable con título y descripción propios; hoy es una sola página con `#hash`.
- La versión en inglés se genera en el navegador: Google la ve en español. Si el inglés es una apuesta comercial (reclutadores extranjeros, hispanohablantes en el exterior), conviene una versión estática en `/en/`.

### H. Experiencia de entrada (impacto medio · esfuerzo bajo)
- La intro de Kusi se muestra en **cada** carga. Para quien vuelve, que se acorte o se salte sola (ya hay un saludo distinto para quien regresa; falta no repetir la animación).
- Un **test de 60 segundos** («¿Qué puesto te calza?») como primera acción de la portada, antes de la lista de 30 puestos. La brújula ya existe: sácala al frente.

## 5. Qué quitaría, fusionaría o reduciría

1. **Archivos pesados en la raíz del repositorio**: había tres paquetes `.whl` (≈ 7 MB: Pillow, pngquant, puremagic) que se publicaban junto al sitio sin necesidad. Ya se eliminaron.
2. **`legacy/index-original.html` y `temporada-seleccion.html`**: si ya no se enlazan, retíralos del sitio para no diluir el SEO ni confundir.
3. **Cantidad de puestos en la portada**: 30 jugables + 40 en catálogo abruma. Promociona **3–4 puestos estrella** (por ejemplo Practicante, Analista de Selección, Analista de Planillas y SST) y deja el resto como «explorar».
4. **Cuatro vías de entrada a lo mismo** (Academia, Retos, Quiz, Glosario). Es valioso, pero un nuevo usuario no sabe por dónde empezar. Un recorrido sugerido («Día 1 → un concepto → un reto») reduce el abandono.
5. **Precios en tres sitios** (portada, `precios.html`, `pago.html`): unifica la fuente de los montos para que nunca se desfasen.

## 6. Hoja de ruta sugerida

| Plazo | Entregable | Resultado esperado |
|---|---|---|
| Semana 1 | Analítica sin cookies, `robots.txt`, 5 testimonios, garantía visible junto al botón, intro corta para quien vuelve | Empiezas a ver datos y sube la confianza |
| Semanas 2–4 | Captura de correo + guía descargable, test de 60 s en portada, 4 puestos estrella | Lista propia y primera conversión medible |
| Mes 2 | Certificado verificable + portafolio de decisiones | Cada usuario te hace publicidad |
| Mes 2–3 | Página `/universidades` + piloto con 1–2 instituciones | Primer contrato B2B |
| Mes 3+ | Verificar y mostrar la sincronización de cuentas (ya existe), invitar a iniciar sesión tras el día 1, versión `/en/` estática si hay demanda | Retención y reembolsos bajos |

## 7. Riesgos que vigilaría

- **Derechos de imagen**: una de las imágenes que enviaste tenía marca de agua de un banco de fotos de pago y **no la usé**. Confirma que tienes licencia de todas las fotos del sitio; es el riesgo legal más barato de evitar.
- **Datos personales (Ley 29733)**: en cuanto captures correos o abras cuentas, necesitas registro del banco de datos, aviso y consentimiento. Los textos de `legal.html` ya van encaminados; hay que ajustarlos a lo que realmente recolectes.
- **Vigencia normativa**: topes, UIT y reglas cambian cada año. Pon la fecha de última revisión en cada documento y un recordatorio anual.
- **Una sola persona**: todo depende de Luzmila. Documenta cómo se agrega un puesto o un documento (ya hay guías en `docs/`) para poder delegar o contratar a un editor.

## 8. Métricas norte (las únicas cuatro que miraría)

1. **Activación**: % de visitantes que abren el día 1 de algún puesto.
2. **Enganche**: % que llega al día 3.
3. **Conversión**: % de quienes llegaron al día 3 que compran.
4. **Recomendación**: certificados compartidos por semana.

Si tuviera que apostar un solo cambio: **certificado verificable + analítica**. Cuestan poco, miden todo lo demás y convierten a cada estudiante en tu canal de ventas.

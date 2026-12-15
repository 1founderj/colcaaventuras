# PRD — Colca Aventuras

## Sitio web multipágina, internacional y orientado a reservas

**Versión:** 1.0 — documento fundacional  
**Fecha:** 14 de diciembre de 2026  
**Idiomas:** español (base), inglés, francés y alemán  
**Alcance:** estrategia, arquitectura, contenido, experiencia, i18n, SEO, accesibilidad, rendimiento, tecnología y lanzamiento.

> Este documento define el producto completo que se construirá desde cero. Es la fuente de verdad para diseño, contenido, desarrollo, traducción, marketing y operaciones. Las decisiones que no estén cerradas aquí se recogen en la sección 22.

---

## 1. Resumen para dirección

Colca Aventuras operará un sitio web propio que sea el mejor lugar para **entender, comparar y reservar** sus experiencias en Arequipa, la Laguna de Salinas y el Cañón del Colca.

El sitio no será un folleto ni un escaparate de tarjetas. Será un producto digital claro y confiable, diseñado para que una persona que nunca ha visitado el Perú pueda saber en pocos minutos qué tour elegir, qué vivirá, a qué hora, a qué altura, cuánto cuesta y cómo reservar.

### Apuestas estratégicas

1. **Una página por experiencia.** Cada tour tiene su propia ficha, con identidad, itinerario, fotos, precio, condiciones, reseñas y CTA.
2. **La claridad es la característica principal.** La información operativa —hora, lugar, altitud, duración, comida, recojo, esfuerzo— es tan visible como el titular.
3. **Reservar es un proceso, no un salto al vacío.** Cada botón conoce su tour, su idioma, su acción y su contexto.
4. **Cuatro idiomas de verdad.** Español, inglés, francés y alemán con URLs propias, contenido completo y experiencia equivalente.
5. **Confianza demostrable.** Identidad, equipo, políticas, reseñas con fuente y fotografía propia.
6. **Excelencia técnica medible.** SEO correcto, accesibilidad WCAG 2.2 AA, rendimiento móvil y cero dependencias innecesarias.
7. **Operación sostenible.** Una sola fuente de verdad para los datos y un flujo editorial que evita contradicciones entre idiomas y canales.

### Cómo se sabrá que funciona

- Un visitante nuevo comprende qué es el tour estrella, cuánto dura y cuánto cuesta en los primeros segundos.
- Cada tour se puede encontrar, comparar y abrir desde el listado o desde una búsqueda orgánica.
- Todas las solicitudes de reserva llegan con tour, fecha, pasajeros, idioma y origen; ninguna se pierde por un botón mal configurado.
- Las cuatro versiones idiomáticas tienen la misma calidad y los mismos datos operativos.
- El sitio es rápido, accesible y fácil de mantener por un equipo pequeño.

---

## 2. Visión, misión y promesa

### 2.1 Visión

Ser la referencia digital de las experiencias de altura en Arequipa: la forma más clara y confiable de descubrir y reservar la Laguna de Salinas, el Cañón del Colca y las rutas de aventura de la región.

### 2.2 Misión del producto

Convertir cada visita en una decisión informada y en una reserva directa, eliminando dudas sobre itinerario, altitud, precio, inclusiones y disponibilidad.

### 2.3 Promesa de marca

> **Sabes exactamente qué vivirás, a qué altura, a qué hora y cuánto cuesta.**

La promesa se sostiene con verificación operativa, no con adjetivos. Si un dato no se puede comprobar, no se publica como hecho.

### 2.4 Diferenciadores que deben poder demostrarse

- Operador local con conocimiento de la zona y trato directo.
- Grupos reducidos y transporte 4x4 en las rutas que lo requieran.
- Itinerarios claros y con tiempo para disfrutar, no carreras de paradas.
- Acceso a la fauna y los paisajes del altiplano en su contexto real.
- Información honesta sobre temporada, clima, altitud y avistamientos.
- Turismo responsable: respeto por la fauna, las comunidades y los espacios protegidos.
- Atención en español e inglés; cuando exista guía en otros idiomas, se mostrará con claridad.

Cada diferenciador debe tener una prueba: una foto, una página de equipo, una política, un dato operativo o un perfil público verificable.

### 2.5 Personalidad

Cálida, experta, directa y respetuosa. Habla como un buen anfitrión local: explica sin tecnicismos, no exagera, no presiona y disfruta del lugar. En español trata de "tú" de forma consistente. En todos los idiomas evita el tono de folleto publicitario vacío.

---

## 3. Objetivos y métricas

### 3.1 Objetivos de negocio

- Aumentar las solicitudes de reserva directas, cualificadas y trazables.
- Construir un canal propio que complemente la venta en marketplaces.
- Posicionar las fichas de tour y las guías de Arequipa, Salinas y Colca en búsqueda orgánica.
- Reducir consultas repetitivas sobre horarios, precios, altitud, comidas y recogida.
- Aumentar el valor medio por reserva mediante la venta cruzada de experiencias relacionadas.
- Reducir la dependencia de comisiones de terceros sin abandonar los canales que aportan confianza.

### 3.2 Objetivos de experiencia

- **Comprensión:** en menos de 15 segundos se entiende qué es el tour, dónde se hace, cuánto dura y a qué altura llega.
- **Comparación:** en menos de 90 segundos se puede comparar el tour estrella con otras alternativas.
- **Reserva:** en menos de 3 minutos se puede enviar una solicitud válida desde el móvil.
- **Confianza:** toda afirmación relevante tiene respaldo verificable.
- **Accesibilidad:** el sitio es plenamente operable con teclado, lector de pantalla y preferencias de movimiento reducido.
- **Idiomas:** la experiencia en inglés, francés y alemán es tan completa como la española.

### 3.3 Métricas

| Métrica                        | Definición                                          |                  Meta para los primeros 90 días |
| ------------------------------ | --------------------------------------------------- | ----------------------------------------------: |
| Tasa de solicitud              | Solicitudes válidas / sesiones                      | ≥ 2,5 % (hipótesis a calibrar con datos reales) |
| Tasa de confirmación           | Reservas confirmadas / solicitudes válidas          |                                          ≥ 35 % |
| Clics en CTA por tour          | Clics con `tour_id`, idioma, posición y acción      |                                 100 % trazables |
| CTA con producto equivocado    | Pruebas automáticas y manuales                      |                                               0 |
| Tiempo hasta primera respuesta | Tiempo entre solicitud y primer contacto            |   ≤ 4 horas laborables (si se puede garantizar) |
| Cobertura de idiomas           | Páginas críticas completas en 4 idiomas             |                                           100 % |
| Canonical y hreflang correctos | Páginas indexables con etiquetas recíprocas válidas |                                           100 % |
| Páginas en sitemap             | Páginas públicas indexables incluidas               |                                           100 % |
| LCP móvil p75                  | Core Web Vitals de campo                            |                                         ≤ 2,5 s |
| CLS p75                        | Core Web Vitals de campo                            |                                           ≤ 0,1 |
| INP p75                        | Core Web Vitals de campo                            |                                        ≤ 200 ms |
| Lighthouse móvil               | Home y ficha de tour                                |   Rendimiento ≥ 90; SEO 100; Accesibilidad ≥ 95 |
| Accesibilidad                  | axe-core + auditoría manual WCAG 2.2 AA             |                 0 violaciones críticas o serias |
| Traducción                     | Cobertura de textos de interfaz y contenido crítico |                                           100 % |

Las metas de conversión son hipótesis de producto que se validarán con datos. No se deben presentar como garantías.

### 3.4 No objetivos de la primera versión

- Ser un marketplace con múltiples operadores.
- Tener cuentas de usuario, login o programa de fidelidad.
- Incluir pagos en línea si no existe un motor de reservas aprobado.
- Crear una aplicación móvil nativa.
- Cubrir más idiomas antes de validar demanda y calidad en los cuatro actuales.
- Automatizar contenido con inteligencia artificial sin revisión humana.
- Competir por precio con tours masivos. La competencia es por confianza, claridad y experiencia.

---

## 4. Audiencias y trabajos por hacer

### 4.1 Personas

**Laura, planificadora internacional (inglés).** Tiene 6 días en Perú y arma su itinerario desde su país. Compara tours en marketplaces y webs de operadores. Quiere saber si el tour encaja en su horario, si vale la pena, qué incluye y si puede reservar con confianza. Abandona si las fotos no coinciden con el texto o si el precio cambia según la tarjeta.

**Diego, viajero independiente (español).** Está en Arequipa y busca un plan para mañana o pasado. Quiere una excursión de medio día, un tour de un día o una aventura corta. Usa el móvil, pregunta por WhatsApp y necesita respuesta rápida. Valora saber si lo recogen en su hotel y a qué hora vuelve.

**Claire y Marc, viajeros francófonos.** Viajan en pareja, disfrutan de la naturaleza y la fotografía. Buscan información en francés, no quieren depender de traducciones automáticas y valoran que se les hable con claridad sobre el esfuerzo físico y la altitud. Pagan más por una experiencia bien organizada y auténtica.

**Thomas, viajero alemán.** Planea con detalle y compara duración, altitud, grupo, seguro y políticas de cancelación. Desconfía de promesas vagas. Quiere ver nombres, condiciones, números y una política clara de qué ocurre si llueve o si no se puede llegar.

**Ana, viajera con familia.** Viaja con una persona mayor o con niños. Necesita saber si el tour es apto, cuánto se camina, qué comidas hay, si hay baños, cómo es el recojo y qué pasa con el mal de altura. Si no encuentra esa información, elige un tour más conservador.

### 4.2 Trabajos por hacer

- "Quiero entender el tour antes de reservar."
- "Quiero comparar duración, altura y precio sin leer todo."
- "Quiero saber si es apto para mí o para mi familia."
- "Quiero reservar de forma sencilla y saber qué ocurre después."
- "Quiero confiar en que la empresa existe y que conoce el lugar."
- "Quiero leer la información en mi idioma y pagar sin sorpresas."

### 4.3 Objeciones que el sitio debe resolver

- ¿Es peligroso por la altura?
- ¿Cuánto se camina realmente?
- ¿Qué ocurre si llueve o no hay flamencos?
- ¿Qué está incluido y qué pagaré aparte?
- ¿Me recogen en mi hotel?
- ¿En qué idioma será el guía?
- ¿Puedo cancelar o cambiar la fecha?
- ¿Es un grupo pequeño?
- ¿Es un tour privado o compartido?
- ¿Cuál es la diferencia entre las opciones de Salinas y Colca?

---

## 5. Principios de experiencia

1. **La claridad vende.** La narrativa acompaña; los datos operativos lideran.
2. **Una página, una decisión.** El home ayuda a descubrir; la ficha del tour ayuda a reservar; la guía ayuda a informarse.
3. **Cada dato tiene un lugar.** Hora, lugar, altitud, duración y tipo de parada nunca comparten campo.
4. **La verdad es el diseño.** No se publican fotos, reseñas, cifras o promesas que no correspondan.
5. **El móvil es el dispositivo principal.** La primera pantalla debe permitir entender, comparar y actuar.
6. **La información importante no se esconde.** Nada de letra pequeña para precios, cancelación, exclusiones o esfuerzo.
7. **Ningún callejón sin salida.** Cada CTA lleva a una acción clara; cada formulario confirma lo que acaba de ocurrir.
8. **La confianza se demuestra.** Personas reales, políticas, fuentes y trayectoria verificable.
9. **La accesibilidad es parte del producto.** Se diseña y se prueba, no se añade al final.
10. **El rendimiento es parte de la experiencia.** Cada imagen, fuente y script debe justificar su peso.
11. **La internacionalización es contenido, no un selector.** URLs, formatos, monedas, pruebas y atención se localizan.
12. **La operación manda.** Si el equipo no puede mantener un dato actualizado, ese dato debe vivir en un lugar controlado y verificable.

---

## 6. Arquitectura de información, URLs y navegación

### 6.1 Principio rector

Cada intención de búsqueda y cada producto tienen una URL propia. La arquitectura separa tres capas:

- **Transaccional:** fichas de tour.
- **Descubrimiento:** home, listado de tours y páginas de destino.
- **Contenido:** guías de viaje que responden preguntas y enlazan a los tours.

### 6.2 Host y locales

- **Host canónico:** `https://www.colcaaventuras.com`.
- **Español:** sin prefijo, en la raíz del dominio.
- **Inglés, francés y alemán:** con prefijo `/en/`, `/fr/` y `/de/`.
- **x-default:** apunta a la versión en español.
- **Idioma base:** español de Perú, con tono neutro y términos locales explicados cuando sea necesario.

### 6.3 Mapa de páginas

| Página                    | URL base (español)             | Equivalente inglés                 | Propósito                                     | Acción principal                        |
| ------------------------- | ------------------------------ | ---------------------------------- | --------------------------------------------- | --------------------------------------- |
| Inicio                    | `/`                            | `/en/`                             | Marca, confianza y producto estrella          | Ver tour de Salinas / Solicitar reserva |
| Listado de tours          | `/tours/`                      | `/en/tours/`                       | Explorar y comparar el catálogo               | Abrir ficha de tour                     |
| Ficha de tour             | `/tours/{slug}/`               | `/en/tours/{slug}/`                | Informar y convertir                          | Solicitar reserva                       |
| Destino Laguna de Salinas | `/destinos/laguna-de-salinas/` | `/en/destinations/salinas-lagoon/` | Resolver dudas del destino y atraer búsquedas | Ver tours de Salinas                    |
| Destino Cañón del Colca   | `/destinos/canon-del-colca/`   | `/en/destinations/colca-canyon/`   | Resolver dudas del destino y atraer búsquedas | Ver tours del Colca                     |
| Guías de viaje            | `/guias/`                      | `/en/guides/`                      | Atraer tráfico informacional                  | Leer guía / ver tour relacionado        |
| Artículo de guía          | `/guias/{slug}/`               | `/en/guides/{slug}/`               | Responder una pregunta concreta               | Ir al tour relacionado                  |
| Galería                   | `/galeria/`                    | `/en/gallery/`                     | Mostrar la experiencia real                   | Ver tour relacionado                    |
| Nosotros                  | `/nosotros/`                   | `/en/about/`                       | Confianza y equipo                            | Ver tours / Contactar                   |
| Opiniones                 | `/opiniones/`                  | `/en/reviews/`                     | Prueba social verificada                      | Solicitar reserva                       |
| Preguntas frecuentes      | `/preguntas-frecuentes/`       | `/en/faq/`                         | Resolver objeciones                           | Contactar / Reservar                    |
| Contacto                  | `/contacto/`                   | `/en/contact/`                     | Canales, horarios y ubicación                 | Enviar mensaje                          |
| Solicitud de reserva      | `/reservar/`                   | `/en/book/`                        | Captura de la solicitud                       | Enviar solicitud                        |
| Gracias                   | `/reservar/gracias/`           | `/en/book/thank-you/`              | Confirmación y siguientes pasos               | Continuar por WhatsApp / Volver         |
| Legal                     | `/legal/...`                   | `/en/legal/...`                    | Cumplimiento y transparencia                  | Leer y volver                           |
| 404                       | `/404/`                        | `/en/404/`                         | Recuperar la navegación                       | Ir a tours / Contacto                   |

Las URLs de francés y alemán siguen exactamente el mismo patrón, con prefijo `/fr/` y `/de/` y slugs localizados. Ejemplo: `/fr/tours/lagune-de-salinas-4x4/`.

### 6.4 Catálogo de productos

El catálogo se organiza en tres familias. La dirección define el catálogo final, los nombres comerciales, los precios y qué productos se pueden reservar directamente; la arquitectura debe soportar todas las fichas sin cambiar de plantilla.

**1. Laguna de Salinas — producto estrella**

- Tour completo en 4x4 (día completo).
- Experiencia corta de desayuno con llamas y laguna (medio día), si operaciones la ofrece como producto diferenciado.

**2. Cañón del Colca**

- Trekking 2D/1N.
- Trekking 3D/2N.
- Full day.
- Caminata de un día.
- Tour convencional 2D/1N sin trekking.

**3. Arequipa y aventura**

- Ruta del Sillar.
- Catarata de Pillones y bosque de piedra de Puruña.
- Rafting en el valle de Chilina.

**Reglas de catálogo:**

- Cada producto tiene un nombre único, una promesa distinta y una URL propia.
- Los productos que parezcan similares deben diferenciarse por duración, esfuerzo, inclusión o tipo de experiencia; si no se pueden diferenciar, se consolidan.
- Las tarjetas nunca mezclan monedas ni condiciones sin explicación.
- Los productos "a consultar" no muestran un botón "Reservar" si no existe disponibilidad.
- El home destaca tres productos; el catálogo completo vive en `/tours/`.

### 6.5 URLs

- Minúsculas, sin acentos, con guiones y barra final.
- Sin fechas, IDs numéricos ni parámetros en las URLs de contenido.
- Slugs cortos, legibles y localizados.
- Una sola URL canónica por página.
- Las URLs son permanentes. Si una URL cambia, se deja una redirección 301.
- Los filtros y ordenaciones del listado usan parámetros no indexables y canonical al listado.
- Los idiomas no se cambian con cookies ni parámetros; cada versión tiene su propia URL.

### 6.6 Navegación

**Cabecera:** logo · Tours · Destinos · Guías de viaje · Nosotros · Contacto · selector de idioma · CTA principal.

- El CTA principal de la cabecera usa la etiqueta adecuada según el destino: "Reservar" solo si hay disponibilidad real; en caso contrario, "Solicitar reserva".
- El selector de idioma muestra los nombres en su propio idioma y lleva a la página equivalente, no al inicio.
- En móvil, el menú es un panel a pantalla completa con foco gestionado, cierre con Escape y retorno de foco.

**Footer:** identidad legal, dirección, RUC, teléfono, WhatsApp, email, horario, enlaces a tours, destinos, guías, opiniones, FAQ, políticas, libro de reclamaciones, métodos de pago y selector de idioma.

### 6.7 Páginas de sistema

- **404:** mensaje claro, buscador de tours o enlaces a los más visitados.
- **Error de formulario:** explicación y alternativa de contacto.
- **Gracias:** resumen de la solicitud, expectativa de respuesta y canal de WhatsApp.
- **Legal:** términos, cancelación, privacidad, cookies y libro de reclamaciones.

---

## 7. Producto estrella: experiencia Laguna de Salinas 4x4

La Laguna de Salinas es el producto que mejor resume la propuesta: altura, volcanes, fauna, grupo pequeño, 4x4 y una experiencia visual fuerte. El home y las fichas relacionadas deben construir toda su narrativa alrededor de esta experiencia y de su claridad operativa.

### 7.1 Idea central

> **Un salar de altura, sin multitudes.**

La idea se usa como territorio creativo, no como promesa comercial automática. La web debe poder sostenerla con grupos pequeños, horarios que evitan las horas de mayor afluencia y una operación real. Si no se puede garantizar, se usa una alternativa verificable: "Un salar de altura, en grupos de máximo seis personas".

### 7.2 "La experiencia": especificación editorial

La sección debe responder tres preguntas en este orden:

1. **Qué es** la Laguna de Salinas.
2. **Qué se vive** durante el día.
3. **Cómo cambia** según la temporada.

**Estructura:**

- Eyebrow: `LA EXPERIENCIA`.
- H2: "Un salar de altura, sin multitudes".
- Párrafo de entrada (máximo 60 palabras) que explique qué es la laguna, dónde está y por qué es especial.
- Tres momentos narrativos, cada uno con una foto propia y un texto de 35–60 palabras:
  - Desayuno andino.
  - Laguna y flamencos.
  - Volcanes y fauna.
- Panel de temporadas con dos tarjetas comparativas: temporada de lluvias y temporada seca.
- Nota de transparencia sobre fauna: los avistamientos dependen de la temporada y de las condiciones del día; no se garantizan.
- Enlace a "Ver itinerario completo" y al bloque de esfuerzo y altitud.

**Copy base para validación:**

> A 4.300 m y a unos 60 km de Arequipa, dentro de la Reserva Nacional Salinas y Aguada Blanca, la Laguna de Salinas es un salar de altura. Con las lluvias de enero a marzo suele haber más agua y mayor presencia de flamencos; en la temporada seca, la costra de sal y los reflejos del cielo toman el protagonismo.
>
> **Desayuno andino.** Productos locales, vistas al Misti y al Pichu Pichu, y la presencia de llamas y alpacas. La escena y la ubicación exactas se definen con operaciones.
>
> **La laguna cambia.** La caminata por la orilla es fácil. La presencia de flamencos depende de la temporada y del nivel de agua; cuando no están, el paisaje sigue siendo el protagonista.
>
> **Volcanes y fauna.** El Misti, el Pichu Pichu y el Ubinas enmarcan el recorrido. En el camino es posible ver vicuñas, alpacas, llamas y vizcachas. Viajamos en 4x4, en grupos de máximo seis personas.

**Reglas de redacción:**

- Explicar "salar de altura" desde la primera frase.
- Modificar la promesa de avistamientos: "mayor probabilidad", "según temporada y nivel de agua", nunca "verás flamencos".
- Distinguir la altitud de Arequipa (2.335 m), la laguna (4.300 m) y el punto más alto del recorrido, que debe estar confirmado por operaciones.
- Sustituir comparaciones no verificables ("donde otros no llegan") por beneficios comprobables (grupo máximo, 4x4, guía local).
- No repetir en chips o listas lo que ya dicen los párrafos.
- Cada foto debe corresponder al momento que ilustra.

**Temporadas:**

| Bloque                                    | Mensaje                                                                                                                     | Imagen                          |
| ----------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Temporada de lluvias (aprox. enero–marzo) | Más agua y mayor probabilidad de flamencos; paisaje reflectante. Validar meses exactos con operaciones y fuentes oficiales. | Laguna con agua y aves.         |
| Temporada seca (aprox. abril–diciembre)   | Costra de sal, cielos abiertos y vistas amplias.                                                                            | Salar blanco con luz de mañana. |
| Nota transversal                          | La fauna no está garantizada; depende de condiciones naturales.                                                             | —                               |

### 7.3 "Itinerario": especificación obligatoria

**Titular:** "Del amanecer al salar".

**Introducción:** "Horarios aproximados en hora local de Arequipa (GMT-5). La hora de recojo se confirma según tu hotel; el orden puede variar por clima o tránsito."

**Campos obligatorios por parada:**

| Campo     | Regla                                                              |
| --------- | ------------------------------------------------------------------ |
| Hora      | Solo horas o `~hora` si es estimada. Nunca un lugar en este campo. |
| Lugar     | Nombre del lugar.                                                  |
| Altitud   | En metros, asociada al lugar.                                      |
| Actividad | Qué se hace, en una frase.                                         |
| Duración  | Tiempo estimado de la parada o del traslado.                       |
| Tipo      | Traslado, parada, caminata o regreso.                              |
| Inclusión | Si la comida o la entrada está incluida en esa parada.             |

**Plantilla de contenido:**

| Hora    | Lugar y altitud               | Actividad                                                           | Duración  |
| ------- | ----------------------------- | ------------------------------------------------------------------- | --------- |
| 06:00   | Arequipa · 2.335 m            | Recojo en tu hotel y salida en 4x4                                  | 20–30 min |
| [HH:MM] | Chiguata · 3.000 m            | Mirador del Misti y el Pichu Pichu y desayuno andino                | [min]     |
| [HH:MM] | Mirador de Cacawasi · 4.400 m | Caminata fácil de 20–30 min, panorámica y avistamiento de fauna     | [min]     |
| [HH:MM] | Laguna de Salinas · 4.300 m   | Caminata por la orilla, fotos y observación de aves según temporada | [min]     |
| ~13:00  | Arequipa · 2.335 m            | Fin del tour                                                        | —         |

Los valores entre corchetes provienen de la fuente de verdad operativa. **La ficha no se publica si faltan.** Las horas estimadas se marcan con `~`; las duraciones se expresan en minutos u horas. No se inventan precisiones para llenar la tabla. Las altitudes de Chiguata, Cacawasi y la laguna se confirman con operaciones y fuentes locales; la cifra aprobada se usa igual en los cuatro idiomas.

**Comportamiento y jerarquía visual:**

- En escritorio, el itinerario ocupa dos tercios del ancho; la columna lateral contiene resumen del tour, mapa, altitud máxima y "qué llevar".
- En móvil, las paradas se apilan en orden cronológico. La hora es un bloque visual independiente; el lugar y la actividad van debajo.
- Los traslados se distinguen de las paradas con una etiqueta y un icono, no solo con color.
- La duración total y la altitud máxima aparecen en la parte superior del bloque.
- Se incluye una nota de flexibilidad y un enlace a la política de clima.
- Un bloque de "Esfuerzo y altitud" indica dificultad, distancia aproximada, desnivel si se conoce, recomendaciones de aclimatación y restricciones de salud.
- Un mapa estático o una imagen de mapa con enlace al mapa interactivo muestra la ruta y las paradas.
- Las fotos de cada parada son reales y llevan pie de foto.

**Semántica:**

```html
<ol class="itinerary">
  <li>
    <time datetime="06:00">06:00</time>
    <p class="place">Arequipa <span>2.335 m</span></p>
    <h3>Recojo en tu hotel</h3>
    <p>Salimos en 4x4 rumbo al altiplano.</p>
    <p class="meta">Traslado · 20–30 min</p>
  </li>
</ol>
```

`<time>` se usa solo para horas. Los lugares nunca van dentro de `<time>`. El orden debe ser comprensible con lector de pantalla.

### 7.4 Altitud, esfuerzo y seguridad

La ficha debe mostrar, sin que el usuario tenga que buscarlo:

- Altitud de salida, altitud de la laguna y altitud máxima del recorrido.
- Duración total y duración estimada de caminata.
- Distancia y desnivel si se conocen.
- Dificultad: fácil, moderada o exigente, con criterio.
- Recomendación de aclimatación y de consultar a un médico si existe alguna condición de salud.
- Qué llevar: agua, protector solar, ropa de abrigo, calzado adecuado y medicación personal.
- Teléfono de emergencia o protocolo de actuación.
- Política de actuación por clima adverso.

No se ofrecen diagnósticos ni consejos médicos. Se informa con claridad y se recomienda consultar a un profesional.

### 7.5 Criterios de aceptación del módulo

- Un visitante puede decir, sin abrir otra página, hora de salida, hora de regreso, altitud máxima, duración total y tiempo de caminata.
- No aparece una altitud sin un lugar asociado.
- Cada parada tiene hora o está numerada explícitamente como secuencia sin hora.
- Las fotos corresponden a la parada y tienen pie.
- El desayuno, la grafía del mirador y las horas intermedias están aprobados por operaciones.
- El texto no promete fauna ni condiciones que no se puedan garantizar.
- La versión móvil no presenta scroll horizontal, solapamientos ni texto recortado.
- El módulo se puede recorrer con teclado y con lector de pantalla.

---

## 8. Plantillas y páginas

### 8.1 Global

- Cabecera accesible, con enlace de salto al contenido, navegación, selector de idioma y CTA.
- Footer con identidad legal, contacto, horarios, políticas y enlaces útiles.
- Migas de pan en todas las páginas internas.
- Botón de WhatsApp con etiqueta accesible y mensaje contextual.
- Aviso de cookies solo si se usan cookies no esenciales.
- Página 404 útil.
- Indicador de carga solo cuando exista una operación asíncrona; nunca para ocultar contenido.

### 8.2 Inicio

**Objetivo:** presentar la marca, generar confianza y conducir al tour estrella o al catálogo.

**Composición:**

1. Cabecera.
2. Hero estático con imagen propia de la Laguna de Salinas, H1 claro, subtítulo con duración, altura y grupo máximo, dos CTA y una prueba social enlazada.
3. Barra de datos rápidos: duración, altura máxima, grupo máximo, idiomas de guía y recojo.
4. Resumen de "La experiencia" con tres momentos y enlace al tour.
5. Avance del itinerario con las primeras paradas y enlace al itinerario completo.
6. "Por qué Colca Aventuras": cuatro pruebas verificables, no adjetivos.
7. Tres o cuatro tours destacados con foto correcta, duración, precio desde, grupo y CTA.
8. Reseñas verificadas con fuente y fecha.
9. Guías de viaje recientes.
10. FAQ con las cuatro preguntas que más frenan la reserva.
11. CTA final y canales de contacto.
12. Footer.

**Reglas:** no usar un carrusel automático en el hero; no listar todo el catálogo en el home; no incluir una galería masiva; una sola idea por sección.

### 8.3 Listado de tours

- Título y entradilla orientados a la comparación.
- Filtros por familia (Salinas, Colca, Arequipa), duración y tipo de experiencia, accesibles y utilizables sin JavaScript.
- Tarjetas con foto correcta, nombre, duración, altitud máxima, precio desde, tipo de grupo y CTA.
- Orden inicial editorial, no por precio.
- Enlace a la ficha de cada producto.
- Nota común sobre moneda, impuestos y qué significa "desde".
- Canonical al listado; filtros sin URLs indexables.

### 8.4 Ficha de tour

**Orden recomendado:**

1. Migas de pan.
2. H1, subtítulo, valoración verificada y enlaces a reseñas.
3. Galería de 5 a 7 fotos reales, con pies, alt traducido y lightbox accesible.
4. Tarjeta de reserva (sticky en escritorio; barra inferior en móvil): precio, fecha, pasajeros, CTA, resumen de cancelación y canal de contacto.
5. Datos rápidos: duración, altitud máxima, dificultad, grupo, idiomas, recojo y comidas.
6. Highlights verificables.
7. La experiencia.
8. El itinerario.
9. Incluye / No incluye.
10. Qué llevar y altitud.
11. Punto de recojo y zonas.
12. Guía, vehículo y grupo.
13. Condiciones: cancelación, cambios, clima y pago.
14. Opiniones del tour.
15. FAQ específica.
16. Contenido relacionado.
17. CTA final.

**Reglas:**

- Si no hay disponibilidad en tiempo real, el CTA dice "Solicitar reserva" o "Consultar disponibilidad".
- Todos los datos operativos provienen de la fuente de verdad.
- La ficha debe poder imprimirse o guardarse en PDF con un diseño legible.
- No se muestran precios tachados ni urgencia artificial.
- Las fotos y los textos deben corresponder al producto concreto.

### 8.5 Páginas de destino

Dos páginas principales: **Laguna de Salinas** y **Cañón del Colca**.

Cada página incluye:

- Qué es el destino y por qué visitarlo.
- Cómo llegar y desde dónde salen los tours.
- Mejor época, clima y altitud.
- Qué ver y qué llevar.
- Errores comunes.
- Tours relacionados.
- FAQ.
- Fotos propias con crédito.
- Enlaces contextuales a las fichas.

No compiten con las fichas: resuelven preguntas amplias y derivan a los productos.

### 8.6 Guías de viaje

Colección editorial con autor, fecha de publicación, fecha de actualización y fuentes. Primeros temas:

1. Laguna de Salinas: qué ver, mejor época y cómo visitarla.
2. ¿Cuándo se pueden ver flamencos en Arequipa?
3. Mal de altura en Arequipa: cómo aclimatarse.
4. Cuánto dura el tour a la Laguna de Salinas y qué incluye.
5. Cañón del Colca en 1, 2 o 3 días: cómo elegir.
6. Ruta del Sillar: qué ver y cómo prepararse.
7. Qué llevar a un tour de altura en Arequipa.
8. Laguna de Salinas o Cañón del Colca: cuál elegir.

**Formato:** la respuesta principal en las primeras 60 palabras; secciones con H2/H3; tablas cuando ayuden; fotos propias; enlaces internos; fuentes oficiales citadas. Cada artículo termina con un tour relacionado y un CTA.

### 8.7 Galería

- Fotos propias organizadas por destino o tour.
- Filtros accesibles.
- Lightbox con descripción, crédito y enlace al tour.
- Carga paginada o "ver más"; no decenas de imágenes de golpe.
- Sin fotos de personas sin autorización ni imágenes sensibles usadas como relleno.
- Textos alternativos reales y localizados.

### 8.8 Nosotros

- Historia de la empresa y trayectoria verificable.
- Nombre legal, RUC, licencias y permisos si aplican.
- Fotos y nombres del equipo, guías y conductores.
- Vehículos, seguridad, protocolos y seguros.
- Compromiso con la reserva, las comunidades y el turismo responsable.
- Enlaces a perfiles oficiales y reseñas.

### 8.9 Opiniones

- Reseñas reales con fuente, fecha y enlace.
- Idioma original y etiqueta si se traduce.
- Sin testimonios inventados ni ediciones que cambien el sentido.
- `AggregateRating` solo si las reseñas son visibles y verificables; de lo contrario, no se usa.
- Formulario de reseña solo si existe un proceso de autenticación.

### 8.10 Preguntas frecuentes

Categorías obligatorias: altitud y salud, temporada y fauna, inclusiones, cancelación y cambios, clima, recogida, idiomas, tamaño de grupo, niños, pagos, accesibilidad, equipaje, comida y comportamiento responsable. Las respuestas enlazan a la política correspondiente cuando corresponde.

### 8.11 Contacto

- Teléfono, WhatsApp, email, dirección con mapa y horario.
- Tiempo de respuesta esperado.
- Formulario general con tour de interés opcional.
- Enlaces a FAQ y políticas.
- Mensaje inicial de WhatsApp sin datos personales.
- Página de error de envío con alternativa.

### 8.12 Legal, confianza y transparencia

- Identidad de la empresa.
- Equipo.
- Políticas.
- Licencias.
- Seguridad y sostenibilidad.
- Declaración de accesibilidad y canal para reportar barreras.
- Datos de contacto verificables.

---

## 9. Conversión y reserva

### 9.1 Regla de oro

Cada CTA debe conocer:

- El tour al que pertenece.
- El idioma de la página.
- La acción: reservar, solicitar reserva, consultar disponibilidad o ver tour.
- Su posición en la página.
- El origen del tráfico, cuando exista.

No se permite un mensaje genérico que sirva para todos los productos.

### 9.2 Taxonomía de CTA

| Situación                                   | Etiqueta                 | Destino                                       |
| ------------------------------------------- | ------------------------ | --------------------------------------------- |
| El tour tiene disponibilidad en tiempo real | Reservar                 | Motor de reservas con tour, fecha y pasajeros |
| El tour se gestiona mediante solicitud      | Solicitar reserva        | Formulario con tour preseleccionado           |
| El tour se cotiza                           | Consultar disponibilidad | Formulario o WhatsApp con mensaje específico  |
| Contenido editorial                         | Ver tour relacionado     | Ficha del tour                                |
| Página de destino                           | Ver tours de {destino}   | Listado filtrado o ficha                      |
| Contacto                                    | Escríbenos               | Formulario o WhatsApp                         |

La misma etiqueta no se usa para acciones distintas. Las etiquetas se traducen por idioma, no se copian literalmente.

### 9.3 Flujo recomendado

**Fase 1: solicitud de reserva + WhatsApp.**

1. La persona elige fecha y pasajeros en la ficha del tour.
2. Completa un formulario corto.
3. El formulario se envía a un endpoint seguro.
4. Se guarda la solicitud, se envía una notificación al equipo y un email de confirmación a la persona.
5. La persona ve una página de gracias con el resumen y un botón para continuar por WhatsApp.
6. El equipo confirma disponibilidad, método de pago y siguientes pasos.
7. La persona recibe la confirmación de la reserva por el canal acordado.

**Fase 2: motor de reservas.** Cuando el volumen y la operación lo justifiquen, se integra un motor con disponibilidad y pago. Mientras no exista, no se simula disponibilidad en tiempo real.

### 9.4 Formulario

Campos mínimos:

- Tour preseleccionado.
- Fecha deseada.
- Adultos y niños, con edades.
- Hotel o zona de recojo.
- Idioma preferido del guía, con nota de que no es el idioma del sitio.
- Nombre, email y WhatsApp o teléfono.
- Comentarios y necesidades especiales.
- Consentimiento de privacidad y condiciones.
- Botón "Enviar solicitud".

**Requisitos:**

- Etiquetas persistentes, no solo placeholders.
- Validación en cliente y servidor.
- Mensajes de error junto al campo y resumen de errores al inicio.
- Autocompletado.
- Protección contra spam (honeypot y Turnstile o equivalente).
- Límite de tasa.
- Correo de confirmación y registro en CRM.
- Mensaje explícito de que la solicitud no constituye una reserva confirmada hasta recibir respuesta del operador.
- Sin datos de pago.
- Consentimiento de menores gestionado por su tutor.

### 9.5 WhatsApp

- Número oficial en formato E.164.
- Enlaces `https://wa.me/...` sin "+" ni espacios.
- Mensaje prellenado por tour e idioma.
- Horario de atención y tiempo de respuesta visibles.
- Clics medidos con tour y origen.
- Alternativa de email si WhatsApp no está disponible.

### 9.6 Precios y monedas

- **Moneda canónica:** PEN.
- **Visualización:** PEN por defecto. Conversión referencial a EUR/USD solo si se ofrece un selector y se indica la fecha del tipo de cambio.
- **Unidad:** por persona; informar de impuestos, descuentos y tarifas de entrada.
- **"Desde":** solo si hay variantes; si no, precio único.
- **No mezclar monedas** sin explicación.
- **Revisión:** trimestral y antes de cada temporada; fecha de actualización visible.
- **Datos:** precio, moneda, unidad, impuestos, vigencia y fuente.

### 9.7 Confirmación y seguimiento

- Email transaccional en el idioma del sitio con resumen, número de referencia y siguientes pasos.
- Página de gracias con resumen y enlace a WhatsApp.
- SLA de respuesta publicado solo si se cumple.
- Estados de lead: nuevo, contactado, cotizado, reservado, perdido; motivo de pérdida.
- Registro de consentimiento y de la fuente del lead.

### 9.8 Canales de venta

El sitio es el canal propio. Los marketplaces pueden seguir siendo canales de distribución y prueba social, pero la experiencia del sitio debe ser superior: contenido propio, precios claros, atención directa y políticas visibles. Los enlaces a marketplaces se usan como fuente de reseñas o alternativa de compra cuando aporten valor, nunca para esconder la falta de información.

---

## 10. Internacionalización

### 10.1 Idiomas y mercados

| Código | Idioma  | Mercado principal                       | Consideraciones                                     |
| ------ | ------- | --------------------------------------- | --------------------------------------------------- |
| `es`   | Español | Perú y LatAm                            | Idioma base y fuente inicial de contenido.          |
| `en`   | Inglés  | EE. UU., Reino Unido, Canadá, Australia | Mercado prioritario para reservas internacionales.  |
| `fr`   | Francés | Francia, Bélgica, Canadá                | Revisión nativa y glosario de términos de viaje.    |
| `de`   | Alemán  | Alemania, Austria, Suiza                | Cuidar compuestos y precisión en datos y políticas. |

No se asume que el visitante tendrá guía en su idioma por estar en una web traducida. Los idiomas de guía se indican en cada ficha y en la FAQ.

### 10.2 URLs y relación entre idiomas

- Cada página existe en los cuatro idiomas con URL propia.
- El selector de idioma lleva a la página equivalente.
- `hreflang` recíproco, autocanonical en cada versión y `x-default` al español.
- No se redirige automáticamente por el idioma del navegador.
- Se puede recordar la preferencia explícita del usuario para futuras visitas, pero sin secuestrar la navegación.
- Si una página no está disponible en un idioma, se avisa; no se sirve una versión en otro idioma sin indicarlo.
- Las fichas de tour y las páginas críticas deben existir en los cuatro idiomas desde el lanzamiento.

### 10.3 Contenido y formatos

- Una sola fuente de verdad para datos operativos; las traducciones son capas de texto.
- Traducción profesional y revisión nativa. No se publica traducción automática sin revisión.
- Fechas, números y monedas con `Intl`; horas en formato 24 h (`06:00`) con la zona horaria indicada.
- Unidades métricas; alturas en metros.
- Glosario de marca: Colca Aventuras, Laguna de Salinas, Cañón del Colca, Reserva Nacional Salinas y Aguada Blanca, Misti, Pichu Pichu, Ubinas, Cacawasi.
- Los nombres de producto, políticas y condiciones legales se traducen con cuidado y se revisan por el responsable legal.
- Las reseñas se muestran en su idioma original, con etiqueta si se traducen.

### 10.4 Proceso de traducción

Cada contenido tiene un estado:

`Borrador` → `Datos operativos aprobados` → `Traducido` → `Revisión nativa` → `QA` → `Publicado`.

Un tour no se publica en ningún idioma hasta que todas sus versiones estén aprobadas. Un cambio en precio, hora, altitud o política genera una tarea de actualización en los cuatro idiomas.

### 10.5 Pruebas de i18n

- Ningún texto sin traducir ni mezcla de idiomas en la interfaz.
- Selector de idioma operativo en todas las plantillas.
- Fechas y monedas correctas por locale.
- URLs y hreflang correctos.
- Contenido legal disponible.
- Búsquedas y correos transaccionales en el idioma del sitio.
- Textos expansivos (alemán) que no rompan botones, tarjetas ni tablas.

---

## 11. SEO

### 11.1 Fundamentos técnicos

- Host canónico definido y redirección 301 desde el otro host.
- HTTPS obligatorio.
- `canonical` absoluto y coincidente con la URL final.
- `hreflang` recíproco y `x-default`.
- `robots.txt` con referencia al sitemap.
- Sitemap index con sitemaps por idioma y `lastmod`.
- `noindex` en staging, páginas de gracias, filtros y formularios.
- Sin cadenas de redirecciones.
- HTML semántico y válido.
- Favicon, apple-touch-icon, manifest y `theme-color`.
- Metadatos únicos por página: `title` de 50–60 caracteres, `description` de 140–160, Open Graph y Twitter Card.
- `og:image` de 1200 × 630 con imagen propia y texto localizado.
- Imágenes con nombres descriptivos, alt real, dimensiones y formatos modernos.

### 11.2 Arquitectura de contenido

- **Transaccional:** una página por tour con intención de reserva.
- **Destino:** páginas de Salinas y Colca para preguntas amplias.
- **Informacional:** guías que responden preguntas concretas.
- **Marca:** home, nosotros, contacto, opiniones.
- Cada guía enlaza a los tours relacionados; cada tour enlaza a guías y experiencias relacionadas.
- Una intención principal por URL. Los artículos no compiten con las fichas por la misma palabra clave.
- Sin páginas huérfanas ni contenido duplicado.
- Contenido propio, original y actualizado; no se copian descripciones de otros operadores.

### 11.3 Temas y palabras clave iniciales

| Intención     | Español                         | Inglés                            | Francés                            | Alemán                         |
| ------------- | ------------------------------- | --------------------------------- | ---------------------------------- | ------------------------------ |
| Tour estrella | tour Laguna de Salinas 4x4      | Salinas Lagoon 4x4 tour           | tour lagune de Salinas 4x4         | Salinas-Lagune 4x4 Tour        |
| Colca         | trekking Cañón del Colca 2 días | Colca Canyon 2 day trek           | trek Cañón del Colca 2 jours       | Colca-Canyon-Trek 2 Tage       |
| Informacional | mejor época Laguna de Salinas   | best time to visit Salinas Lagoon | meilleure saison lagune de Salinas | beste Reisezeit Salinas-Lagune |
| Local         | tours en Arequipa               | Arequipa tours                    | excursions à Arequipa              | Arequipa-Ausflüge              |
| Aventura      | rafting Arequipa                | Arequipa rafting                  | rafting à Arequipa                 | Rafting Arequipa               |

La lista es una hipótesis de trabajo. Se valida con datos de búsqueda y Search Console; no se crea una página por cada variante.

### 11.4 Datos estructurados

- **Organization / TravelAgency:** nombre, URL, logo, dirección, teléfono, email, `sameAs`, horario y año de fundación si se confirma.
- **WebSite** con `inLanguage` y publisher.
- **WebPage** por página, con `inLanguage`.
- **TouristTrip** con nombre, descripción, imágenes, proveedor, itinerario como `ItemList` de lugares y `offers` si hay precio real.
- **Offer** con precio, moneda, disponibilidad y URL; solo si la información es verdadera.
- **BreadcrumbList** en tours y destinos.
- **FAQPage** para preguntas visibles.
- **Article / BlogPosting** para guías, con autor y fechas.
- **Review / AggregateRating** solo con reseñas visibles, verificables y enlazadas a su fuente.
- El JSON-LD se genera desde los mismos datos de la página y se valida en CI.

### 11.5 SEO local y autoridad

- Google Business Profile con horarios, servicios, fotos y reseñas.
- NAP idéntico en el sitio y en directorios.
- Enlaces a perfiles oficiales de marketplace y redes.
- Menciones locales, alianzas y contenido de expertos.
- Artículos y guías actualizados con periodicidad.
- Sin compra de reseñas, granjas de enlaces ni contenido generado en masa.

### 11.6 Contenido para buscadores y respuestas generativas

- Responder la pregunta principal en las primeras líneas de cada guía.
- Usar encabezados que reflejen preguntas reales.
- Incluir datos verificables: distancias, altitudes, duraciones, altitudes máximas, precios, temporadas.
- Citar fuentes oficiales cuando se habla de normativa, salud, clima o fauna.
- Mantener fecha de actualización y autoría.
- No inventar estadísticas. Las cifras sin fuente se eliminan.

### 11.7 Medición

- Search Console verificado para el dominio.
- Sitemap enviado y revisado tras cada cambio relevante.
- Revisión mensual de impresiones, clics, CTR, consultas y páginas de aterrizaje.
- Revisión de canibalización y enlazado interno.
- Monitorización de 404 y redirecciones.

---

## 12. Accesibilidad

### 12.1 Compromiso y criterio

El sitio cumple **WCAG 2.2 AA**. La accesibilidad se verifica en diseño, contenido, desarrollo y QA.

### 12.2 Requisitos

- Contraste mínimo 4,5:1 en texto normal y 3:1 en texto grande.
- Tokens de color accesibles: no usar combinaciones de bajo contraste en botones, etiquetas, estados ni textos pequeños.
- Foco visible y consistente en todos los elementos interactivos.
- Menú móvil con foco atrapado, cierre con Escape y retorno de foco al botón.
- Contenido cerrado realmente oculto (`hidden`/`inert`), no solo desplazado fuera de pantalla.
- Sin carrusel automático. Si se usa un carrusel manual, las diapositivas ocultas no son enfocables.
- El contenido es visible por defecto; las animaciones son mejora progresiva.
- Itinerario con lista ordenada, horas en `<time>` y lugares fuera de `<time>`.
- Imágenes con alt real y localizado; las decorativas llevan `alt=""`.
- Formularios con etiquetas persistentes, errores anunciados y foco en el primer error.
- Áreas táctiles de al menos 44 × 44 px recomendadas y nunca inferiores a 24 × 24 px.
- Respeto de `prefers-reduced-motion`.
- Zoom al 200 % y reflow a 320 px sin pérdida de contenido.
- Enlaces con texto descriptivo.
- Idioma de fragmentos en otro idioma declarado con `lang`.
- Componentes de terceros (mapas, reservas, vídeo) accesibles o con alternativa equivalente.

### 12.3 Pruebas

- 0 violaciones críticas o serias de axe en plantillas y estados.
- Prueba completa con teclado.
- Prueba manual con NVDA y VoiceOver.
- Prueba de zoom, alto contraste y movimiento reducido.
- Prueba de lectura de errores de formulario.
- Prueba de idioma y de textos expandidos.

---

## 13. Rendimiento

### 13.1 Presupuestos

| Recurso                   |                                     Presupuesto |
| ------------------------- | ----------------------------------------------: |
| HTML inicial              |                                    ≤ 40 KB gzip |
| CSS crítico               |                                    ≤ 30 KB gzip |
| JavaScript inicial        |                                    ≤ 50 KB gzip |
| Imagen LCP móvil          |                                        ≤ 200 KB |
| Peso total inicial móvil  |                                          ≤ 1 MB |
| Fuentes                   | 2 familias, WOFF2, self-hosted, pesos limitados |
| Terceros en carga inicial |                                      0 críticos |

### 13.2 Objetivos

- LCP ≤ 2,5 s en p75 móvil.
- CLS ≤ 0,1.
- INP ≤ 200 ms.
- TTFB ≤ 0,8 s.

### 13.3 Implementación

- Imágenes responsivas con `<picture>`, `srcset` y `sizes`; AVIF/WebP y fallback.
- Hero con `fetchpriority="high"`; imágenes bajo el pliegue con `loading="lazy"` y `decoding="async"`.
- `width` y `height` en todas las imágenes; relación de aspecto reservada.
- Sin fondos CSS para imágenes de contenido.
- Sin carrusel automático.
- Fuentes autohospedadas, subconjuntos latinos y precarga solo de la fuente crítica.
- Mapas como imagen estática con enlace; el mapa interactivo se carga bajo interacción.
- Motor de reservas y widgets cargados de forma diferida.
- CSS y JS mínimos; sin framework de cliente si no es necesario.
- Cacheo con hash y cabeceras inmutables; compresión Brotli; CDN.
- Revisión de presupuestos en CI y con datos de campo.

---

## 14. Diseño, arte y contenido

### 14.1 Concepto

**Altiplano editorial.** La web se siente como una revista de viaje con la precisión de una guía de montaña:

- Fotografía amplia y protagonista.
- Tipografía con carácter en los titulares y gran legibilidad en el cuerpo.
- Mucho aire, ritmo y jerarquía.
- Azul profundo, arena, terracota y rosa como paleta.
- Datos claros integrados en la narrativa.
- Menos tarjetas repetidas, más contraste entre secciones.

### 14.2 Sistema visual

- Grid de 12 columnas, ancho máximo 1280 px.
- Escala tipográfica consistente; cuerpo de 17–18 px en escritorio y 16 px mínimo en móvil.
- Cormorant Garamond para titulares y citas; Inter para texto, datos y controles.
- Línea de texto de 60–75 caracteres.
- Iconografía lineal coherente.
- Botones con altura mínima de 44 px, foco visible y estados definidos.
- Componentes documentados: cabecera, footer, botón, tarjeta de tour, tarjeta de datos, itinerario, galería, formulario, modal, acordeón, breadcrumbs, selector de idioma, aviso y estado vacío.
- Movimiento sutil de 150–250 ms y respeto por `prefers-reduced-motion`.

**Paleta base recomendada:**

| Token            | Uso                                            | Hex       |
| ---------------- | ---------------------------------------------- | --------- |
| `--night`        | Fondos oscuros y texto sobre claro             | `#0E2A47` |
| `--blue`         | Enlaces y acentos sobre claro                  | `#1A5A99` |
| `--sand`         | Fondos cálidos                                 | `#F2E5D7` |
| `--rose`         | Acento sobre fondo oscuro; texto oscuro encima | `#E89777` |
| `--terra`        | Acento decorativo                              | `#CD7F32` |
| `--terra-action` | Fondo de botón con texto blanco                | `#A9651F` |
| `--terra-deep`   | Hover y texto de acento sobre claro            | `#8B4A14` |
| `--ink`          | Texto principal sobre claro                    | `#1C2430` |

Las combinaciones de texto y fondo se prueban con contraste real. Los hex son un punto de partida; la implementación usa tokens semánticos y no valores sueltos.

### 14.3 Fotografía y vídeo

La fotografía es un requisito de producto, no un adorno. Se necesita una producción propia o una licencia verificada con brief.

**Lista de tomas:**

- Salinas en hora dorada, costra de sal, reflejos, flamencos, vicuñas, 4x4 en camino de tierra y grupo reducido caminando.
- Cacawasi: mirador, vista a la laguna, guía y caminata.
- Desayuno: productos locales, montaje real y presencia de llamas/alpacas a distancia segura.
- Equipo: retratos del equipo, guía y conductor, vehículo y punto de encuentro.
- Colca: cóndor, profundidad del cañón, oasis de Sangalle, aguas termales, pueblos y grupos de trekking.
- Sillar: canteras y cañón de Culebrillas.
- Pillones: catarata y bosque de piedra de Puruña.
- Rafting: acción real con equipación de seguridad.
- Vídeo: pieza de 15–30 s sin audio, con subtítulos si lleva locución y póster accesible.

**Reglas:**

- Las fotos que ilustran un tour deben ser de ese tour.
- Nada de banco de imágenes que se presente como propio si no corresponde al lugar.
- Sin matrículas legibles, menores identificables sin consentimiento ni personas sin autorización.
- Sin restos humanos o contextos funerarios usados como relleno comercial.
- Tratamiento de color homogéneo.
- Formatos: hero 16:9 (mínimo 2400 × 1350), tarjetas 3:2 o 4:5, galería 3:2.
- Cada imagen tiene archivo descriptivo, alt localizado, crédito, pie, tour relacionado y autorización.
- Verificar permisos para drones y grabaciones en espacios protegidos.

### 14.4 Tono de voz

- Cercano y profesional; en español, tuteo consistente.
- Frases cortas, voz activa y datos concretos.
- Sin superlativos sin prueba.
- Sin promesas de fauna o clima.
- Explicar términos locales la primera vez.
- Los textos legales se redactan con precisión y revisión profesional.

---

## 15. Contenido, datos y gobernanza editorial

### 15.1 Fuente de verdad

Los datos operativos se guardan una sola vez y se muestran en todos los idiomas. Los textos se traducen encima de esos datos.

**Entidades principales:**

| Entidad         | Campos clave                                                                                                                                                                                                                                                                                                             |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Tour`          | id, slugs por idioma, familia, nombre, resumen, duración, salida, regreso, altitud máxima, altitud de la laguna, distancia, dificultad, grupo máximo, tipo de grupo, idiomas de guía, zonas de recojo, precio, inclusiones, exclusiones, qué llevar, imágenes, FAQ, tours relacionados, SEO, estado, última verificación |
| `ItineraryStop` | orden, tipo, hora de inicio, hora de fin, duración, lugar, altitud, título, descripción, incluido, imagen, notas                                                                                                                                                                                                         |
| `Destination`   | slug, nombre, introducción, cómo llegar, mejor época, altitud, qué ver, qué llevar, FAQ, tours relacionados, SEO                                                                                                                                                                                                         |
| `Guide`         | slug, título, resumen, autor, fecha de publicación, fecha de actualización, cuerpo, imágenes, fuentes, tours relacionados, SEO                                                                                                                                                                                           |
| `Review`        | fuente, autor, país, fecha, valoración, texto original, traducción si existe, tour, enlace                                                                                                                                                                                                                               |
| `Season`        | nombre, meses, descripción, imagen, notas de verificación                                                                                                                                                                                                                                                                |
| `MediaAsset`    | archivo, relación de aspecto, alt por idioma, crédito, derechos, pie, tour, persona retratada y autorización                                                                                                                                                                                                             |
| `Policy`        | tipo, resumen, texto legal por idioma, vigencia                                                                                                                                                                                                                                                                          |

### 15.2 Reglas de validación

- Un tour no se publica sin precio, duración, altitud, grupo, inclusiones, itinerario, imágenes y SEO.
- Un `ItineraryStop` no se publica sin hora o secuencia, lugar, actividad y duración.
- Los campos de texto deben existir en los cuatro idiomas críticos.
- Los precios deben tener moneda, unidad y fecha de verificación.
- Las imágenes deben tener alt, crédito y derechos.
- Un `Review` debe tener fuente y fecha.
- Los campos calculados (duración total, resumen) se generan desde los datos, no se escriben a mano.
- El build falla si faltan campos obligatorios o si un idioma crítico está incompleto.

### 15.3 Roles y flujo

- **Operaciones:** valida ruta, horarios, altitudes, comidas, vehículos, seguridad y clima.
- **Contenido:** redacta y edita; mantiene el tono.
- **Traducción:** traduce y revisa con hablante nativo.
- **Marketing/SEO:** metadatos, palabras clave, enlazado interno y medición.
- **Desarrollo:** implementa, valida y publica.
- **Legal:** revisa políticas.

Estados: `Borrador` → `Verdades operativas aprobadas` → `Traducido` → `Revisión nativa` → `QA` → `Publicado`.

### 15.4 Ritmo de actualización

- Precios y disponibilidad: revisión trimestral y antes de cada temporada.
- Horarios y ruta: revisión antes de cada temporada y tras cualquier cambio operativo.
- Reseñas: actualización mensual desde la fuente.
- Guías: revisión semestral o cuando cambie una norma, tarifa o servicio.
- Políticas: revisión anual y tras cambios legales.
- Fotos: revisión anual; sustituir imágenes obsoletas o de baja calidad.

---

## 16. Arquitectura técnica

### 16.1 Recomendación

| Capa        | Recomendación                                                                                                  | Motivo                                                                          |
| ----------- | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Frontend    | Astro + TypeScript, salida estática                                                                            | HTML ligero, islas de interactividad, buen SEO y rendimiento.                   |
| Estilos     | CSS con tokens y estilos de componente; Tailwind opcional                                                      | Control visual y consistencia sin dependencia de un framework cliente.          |
| Contenido   | CMS headless con localización (Sanity, Payload o similar). Alternativa: content collections versionadas en Git | Una fuente de verdad para datos y textos en cuatro idiomas.                     |
| Imágenes    | Cloudinary, Cloudflare Images o pipeline de Astro                                                              | AVIF/WebP, recortes, `srcset` y CDN.                                            |
| Formularios | Endpoint serverless + email transaccional + CRM                                                                | Validación, spam, trazabilidad y confirmación.                                  |
| Reservas    | Fase 1: formulario + WhatsApp. Fase 2: motor externo                                                           | Menor complejidad inicial; disponibilidad real cuando el volumen lo justifique. |
| Hosting     | Cloudflare Pages, Vercel o Netlify                                                                             | CDN global, HTTPS, previews, redirecciones y buena velocidad.                   |
| Analítica   | Plausible, Umami o GA4 con consentimiento                                                                      | Medición accionable y privacidad.                                               |
| Repositorio | Git + CI                                                                                                       | Revisiones, pruebas y despliegues reproducibles.                                |

### 16.2 Flujo de datos

1. El CMS guarda tours, itinerarios, guías, políticas y medios.
2. El build genera páginas estáticas por idioma con URL, hreflang, sitemap y JSON-LD.
3. El CDN sirve el sitio.
4. Los formularios llegan a una función serverless, que valida, guarda el lead, envía emails y registra el consentimiento.
5. La analítica registra eventos sin datos personales.
6. El equipo actualiza estados y precios desde el CMS; los cambios se publican con validación previa.

### 16.3 Ambientes

- Local.
- Preview por rama o por entrada del CMS, con `noindex`.
- Producción.

### 16.4 Seguridad

- HTTPS y HSTS.
- CSP, `X-Content-Type-Options`, `Referrer-Policy` y `Permissions-Policy`.
- Validación y saneamiento de formularios; límite de tasa; protección contra spam.
- Secretos solo en el servidor; nunca en el frontend.
- Acceso al CMS con roles y autenticación de dos factores.
- Copias de seguridad de contenido y leads.
- Registro de errores y monitorización de disponibilidad.

### 16.5 Calidad automatizada

- Build en cada pull request.
- Comprobación de enlaces internos y externos.
- Validación de HTML, JSON-LD y sitemap.
- Lighthouse CI.
- axe-core.
- Pruebas de CTA por tour e idioma.
- Pruebas de formulario: éxito, error de servidor, spam y campos inválidos.
- Bloqueo de despliegue si fallan checks críticos.

---

## 17. Analítica y experimentación

### 17.1 Eventos

| Evento            | Propiedades                                   |
| ----------------- | --------------------------------------------- |
| `view_tour`       | `tour_id`, `locale`, `page_type`              |
| `cta_click`       | `tour_id`, `locale`, `cta_position`, `action` |
| `booking_start`   | `tour_id`, `locale`, `device`                 |
| `booking_submit`  | `tour_id`, `locale`, `passengers`             |
| `booking_success` | `tour_id`, `locale` (sin PII)                 |
| `whatsapp_click`  | `tour_id`, `locale`, `origin`                 |
| `email_click`     | `tour_id`, `locale`, `origin`                 |
| `phone_click`     | `locale`, `origin`                            |
| `language_switch` | `from`, `to`, `page_type`                     |
| `guide_scroll`    | `guide_id`, porcentaje                        |
| `filter_use`      | `filter`, `value`                             |

No se envían nombres, emails, teléfonos ni contenidos de formularios a la herramienta de analítica.

### 17.2 Definiciones

- **Lead:** solicitud válida recibida.
- **Reserva confirmada:** reserva con pago o confirmación formal según la política.
- **Tasa de solicitud:** leads / sesiones.
- **Tasa de confirmación:** reservas confirmadas / leads.

Un clic en WhatsApp no es una reserva; un correo abierto no es un lead. Se miden por separado.

### 17.3 Paneles y ritual

- Panel semanal: tráfico por idioma, landing pages, tours, CTA, leads y tiempos de respuesta.
- Panel mensual: SEO, Core Web Vitals, conversión, ingresos, cancelaciones y motivos de pérdida.
- Revisión trimestral de contenido y precios.
- Registro de experimentos: hipótesis, cambio, métrica, resultado, decisión.

### 17.4 Primeros experimentos recomendados

1. Posición y texto del CTA en la tarjeta de reserva.
2. Orden de secciones de la ficha del tour.
3. Prueba social en el hero frente a prueba social más abajo.
4. Formulario corto frente a formulario con campo de hotel.
5. Página de destino con FAQ ampliada frente a versión breve.

---

## 18. Confianza, legal y sostenibilidad

### 18.1 Transparencia

- Identidad legal, RUC y dirección.
- Equipo con nombres y roles.
- Licencias y permisos si aplican.
- Política de cancelación, cambios, clima y pagos.
- Precios con impuestos, entradas y extras claros.
- Fuente de las reseñas.
- Explicación de qué ocurre después de solicitar una reserva.

### 18.2 Privacidad y datos

- Política de privacidad clara: responsable, finalidad, base legal, conservación, derechos y contacto.
- Consentimiento explícito en formularios.
- Minimización de datos.
- Cookies solo si son necesarias; preferir analítica sin cookies.
- Instrucciones para ejercer derechos.
- Registro de consentimiento.
- Contrato de tratamiento con proveedores cuando corresponda.

### 18.3 Legal

- Términos y condiciones.
- Política de cancelación y devoluciones.
- Política de privacidad.
- Política de cookies.
- Libro de Reclamaciones si la normativa aplicable lo exige.
- Aviso legal.
- Accesibilidad.

### 18.4 Sostenibilidad y ética

- No alimentar ni molestar a la fauna.
- No salir de los senderos.
- No dejar residuos.
- Respetar comunidades, propiedades y sitios arqueológicos.
- Promover proveedores y guías locales.
- Informar de la temporada y de las condiciones reales, no de expectativas imposibles.
- Verificar permisos para actividades en espacios protegidos.
- Evitar imágenes que exploten la pobreza, cosifiquen a las comunidades o usen restos humanos.

---

## 19. QA y criterios de aceptación

### 19.1 Funcional

- [ ] Todos los CTA identifican tour, idioma y acción correctos.
- [ ] WhatsApp y email funcionan; no hay marcadores ni enlaces rotos.
- [ ] El formulario valida, envía, confirma y registra el lead.
- [ ] Los errores se muestran con claridad y ofrecen alternativa.
- [ ] El selector de idioma mantiene la página equivalente.
- [ ] No hay enlaces internos rotos.
- [ ] 404 y página de gracias funcionan.

### 19.2 Contenido

- [ ] Cada tour tiene ficha completa, itinerario, inclusiones, exclusiones, precio y condiciones.
- [ ] Horas, altitudes, duración y lugares son consistentes en todos los idiomas.
- [ ] Cada dato operativo está aprobado por operaciones.
- [ ] Cada foto corresponde al tour, tiene crédito y autorización.
- [ ] No hay testimonios, cifras ni certificaciones sin respaldo.
- [ ] Las políticas están aprobadas por legal.
- [ ] No hay textos de relleno ni corchetes visibles.

### 19.3 SEO

- [ ] Canonical correcto y coincidente con el host.
- [ ] Hreflang recíproco y `x-default`.
- [ ] Sitemap y robots publicados.
- [ ] Títulos y descripciones únicos y dentro de longitud.
- [ ] JSON-LD válido y coherente.
- [ ] Sin ratings no respaldados.
- [ ] Enlazado interno completo.
- [ ] Metadatos sociales e imágenes.
- [ ] Search Console configurado.

### 19.4 Accesibilidad

- [ ] 0 violaciones críticas o serias de axe.
- [ ] Navegación con teclado en todas las plantillas.
- [ ] Prueba con NVDA y VoiceOver.
- [ ] Contraste, foco y áreas táctiles conformes.
- [ ] Zoom 200 % y reflow a 320 px.
- [ ] Menú, modal, galería y formulario con foco gestionado.
- [ ] Movimiento reducido respetado.

### 19.5 Rendimiento

- [ ] Core Web Vitals dentro de presupuesto en laboratorio al lanzar.
- [ ] Presupuesto de peso inicial respetado.
- [ ] Imágenes optimizadas, con dimensiones y formatos modernos.
- [ ] Sin fuentes externas bloqueantes ni scripts innecesarios.
- [ ] Monitorización de campo activada.

### 19.6 i18n

- [ ] Todas las páginas críticas en 4 idiomas.
- [ ] Sin textos sin traducir.
- [ ] Fechas, horas y monedas locales.
- [ ] Mensajes de WhatsApp, formularios y emails localizados.
- [ ] Idiomas de guía claramente informados.
- [ ] Selector de idioma en todas las plantillas.

### 19.7 Definición de "terminado" para una ficha de tour

Una ficha está terminada cuando los datos operativos están aprobados, el contenido está traducido y revisado en los cuatro idiomas, las fotos son correctas y tienen derechos, los CTA funcionan para ese tour, el JSON-LD valida, la página pasa Lighthouse/axe y operaciones la revisó en móvil.

---

## 20. Roadmap y equipo

Los plazos son orientativos y dependen de la disponibilidad de fotografía, traducción y definiciones de negocio.

| Fase                          | Duración estimada | Entregables                                                                                                                   | Puerta de salida                                                   |
| ----------------------------- | ----------------: | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| **0. Fundaciones**            |       1–2 semanas | Datos operativos aprobados, catálogo y precios, identidad legal, políticas, WhatsApp, brief fotográfico y plan de traducción. | Nada crítico por confirmar.                                        |
| **1. Experiencia y sistema**  |       2–3 semanas | Arquitectura UX/UI, sistema de diseño, home, ficha de Salinas 4x4 y plantilla de itinerario.                                  | Home y ficha estrella aprobadas en español y listas para traducir. |
| **2. Plataforma y catálogo**  |       3–4 semanas | Astro, CMS, plantillas de tour, listado, destinos, formulario de solicitud, WhatsApp, SEO técnico y analítica.                | Catálogo completo maquetado y navegable.                           |
| **3. Contenido y traducción** |       2–3 semanas | Todas las fichas, destinos, guías iniciales, legales, fotos y traducciones nativas.                                           | Contenido completo en 4 idiomas.                                   |
| **4. QA y lanzamiento**       |       1–2 semanas | QA funcional, SEO, accesibilidad, rendimiento, migración de dominio/DNS, monitorización y Search Console.                     | Checklist de lanzamiento completo.                                 |
| **5. Crecimiento**            |          Continuo | Contenido, CRO, motor de reservas, campañas y revisión de precios.                                                            | Iteración mensual con métricas.                                    |

**Equipo mínimo:** producto/UX, diseño UI, desarrollo frontend, contenido/edición, traducción nativa por idioma, fotografía y SEO/analítica. En equipos pequeños se combinan roles, pero la revisión nativa, la fotografía y QA de accesibilidad no se omiten.

---

## 21. Riesgos y mitigaciones

| Riesgo                                         | Impacto                                          | Mitigación                                                                                               |
| ---------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| Datos operativos incompletos o contradictorios | Alto: pérdida de confianza y reclamaciones       | Gate de verdades aprobadas; build que falla si faltan campos; responsable de operaciones.                |
| Fotos propias no disponibles a tiempo          | Alto: la web no puede vender la experiencia real | Brief y producción con antelación; imágenes con licencia claramente marcadas; nunca fotos de otro lugar. |
| Traducción automática sin revisión             | Medio: credibilidad y SEO                        | Traducción profesional, revisión nativa y glosario.                                                      |
| Deriva entre idiomas                           | Medio: información inconsistente                 | Datos únicos y textos como capas; validaciones de build.                                                 |
| Motor de reservas añade fricción o peso        | Medio: abandono                                  | Carga diferida, prueba en móvil, formulario propio como alternativa.                                     |
| Dependencia de marketplaces                    | Medio: comisiones y pérdida de marca             | Canal directo, contenido propio, reseñas y base de datos de leads.                                       |
| Spam en formularios                            | Medio: ruido operativo                           | Honeypot, Turnstile, límites de tasa y validación de servidor.                                           |
| Precios y tipos de cambio cambian              | Medio: promesas incumplidas                      | PEN canónico, fecha de actualización y revisión trimestral.                                              |
| Reseñas falsas o desactualizadas               | Medio: riesgo reputacional y de confianza        | Enlace a la fuente, actualización periódica y prohibición de inventar.                                   |
| Deuda de accesibilidad o rendimiento           | Medio: exclusión y peor conversión               | Presupuestos en CI y auditorías periódicas.                                                              |
| Cambios de alcance                             | Alto: retrasos y deuda                           | Este PRD, fases y control de cambios; MVP primero, mejoras después.                                      |

---

## 22. Decisiones y datos de arranque

| #   | Decisión o dato                                                                      | Responsable             | Impacto si falta                                |
| --- | ------------------------------------------------------------------------------------ | ----------------------- | ----------------------------------------------- |
| 1   | Ruta real, orden, horas, duraciones, ubicación del desayuno y grafía del mirador     | Operaciones             | No se publican fichas ni itinerarios.           |
| 2   | WhatsApp oficial, teléfono, horario, tiempo de respuesta y email                     | Dirección               | Los CTA no pueden completarse ni medirse.       |
| 3   | Catálogo final, nombres, variantes, precios y qué productos se reservan directamente | Dirección y operaciones | No se puede construir el listado ni las fichas. |
| 4   | Política de cancelación, cambios, clima, pagos y menores                             | Dirección y legal       | No se puede prometer ni cobrar con claridad.    |
| 5   | Idiomas de guía y tamaño/grupo de cada tour                                          | Operaciones             | Se comunica mal la experiencia.                 |
| 6   | Identidad legal, RUC, licencias y Libro de Reclamaciones                             | Dirección y legal       | Falta de confianza y posible incumplimiento.    |
| 7   | Presupuesto y calendario de fotografía/vídeo; derechos de uso                        | Marketing               | La web no puede mostrar la experiencia real.    |
| 8   | Fuente de reseñas, permisos y valoración vigente                                     | Marketing               | No se puede usar prueba social ni JSON-LD.      |
| 9   | Motor de reservas, presupuesto y pasarela de pago                                    | Dirección               | Se queda en solicitud + WhatsApp.               |
| 10  | CMS, hosting, dominio y accesos                                                      | TI                      | No se puede construir, publicar ni medir.       |
| 11  | Herramienta de analítica y política de cookies                                       | Marketing y legal       | Falta medición o hay incumplimiento.            |
| 12  | Autores y revisores de guías; política de actualización                              | Contenido               | El blog no puede posicionar con autoridad.      |

---

## Anexo A — Mensajes de WhatsApp

Los textos se generan con tour, fecha, pasajeros, hotel e idioma del guía.

**Español**

> Hola, quiero solicitar reserva para el tour «{tour}» el {fecha} para {personas} persona(s). Hotel/zona de recojo: {hotel}. Idioma del guía: {idioma}. Mi nombre es {nombre}.

**English**

> Hi, I'd like to request a booking for the "{tour}" tour on {date} for {people} person(s). Hotel/pickup area: {hotel}. Guide language: {language}. My name is {name}.

**Français**

> Bonjour, je souhaite demander une réservation pour le tour « {tour} » le {date} pour {personnes} personne(s). Hôtel/zone de prise en charge : {hotel}. Langue du guide : {langue}. Je m'appelle {nom}.

**Deutsch**

> Hallo, ich möchte eine Buchung für die Tour „{tour}“ am {Datum} für {Personen} Person(en) anfragen. Hotel/Abholbereich: {hotel}. Sprache des Guides: {Sprache}. Mein Name ist {Name}.

Para una consulta, se sustituye "quiero solicitar reserva" por "quisiera consultar disponibilidad". Nunca se usa un mensaje genérico si el CTA pertenece a un tour concreto.

---

## Anexo B — Checklist de lanzamiento

- [ ] Verdades operativas aprobadas por operaciones.
- [ ] Catálogo, precios y políticas aprobados.
- [ ] WhatsApp, teléfono y email reales; probados en los cuatro idiomas.
- [ ] Todos los CTA revisados uno por uno.
- [ ] Formulario probado en éxito, error, spam y servidor caído.
- [ ] Fichas completas en 4 idiomas.
- [ ] Fotos con derechos, créditos, alt y consentimiento.
- [ ] Páginas legales revisadas.
- [ ] Canonical, hreflang, sitemap, robots y host correctos.
- [ ] JSON-LD validado; sin ratings no respaldados.
- [ ] Search Console y analítica configurados; eventos probados.
- [ ] Lighthouse y axe dentro de objetivos; pruebas manuales de teclado y lector de pantalla.
- [ ] 404, gracias y estados de error revisados.
- [ ] Equipo de soporte capacitado y SLA publicado.
- [ ] Monitorización post-lanzamiento con responsable asignado.

---

## Anexo C — Checklist de contenido por tour

- [ ] Nombre único y promesa diferenciada.
- [ ] Resumen de 1–2 frases.
- [ ] Duración total, hora de salida y hora de regreso.
- [ ] Altitud máxima, altitud de la laguna si aplica, altitud de salida.
- [ ] Dificultad, distancia y duración de caminata.
- [ ] Tamaño y tipo de grupo.
- [ ] Idiomas de guía.
- [ ] Zonas y punto de recojo.
- [ ] Itinerario con todas las paradas.
- [ ] Incluye / No incluye.
- [ ] Precio por persona, moneda, impuestos y vigencia.
- [ ] Qué llevar.
- [ ] Aclimatación, salud y restricciones.
- [ ] Política de clima y cancelación.
- [ ] 5–7 fotos propias.
- [ ] 4 preguntas frecuentes específicas.
- [ ] Tours y guías relacionadas.
- [ ] Título SEO, descripción y imagen social.
- [ ] Fecha de última verificación.

---

**Fin del documento.**

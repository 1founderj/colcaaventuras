import type { LocaleContent } from "../types";

const content: LocaleContent = {
  meta: {
    home: {
      title: "Colca Aventuras | Tours en Arequipa, Salinas y el Colca",
      description:
        "Tours a la Laguna de Salinas, el Cañón del Colca y los volcanes de Arequipa. Horarios, altitud y precios claros. Solicita tu reserva directa.",
    },
    tours: {
      title: "Tours en Arequipa, Salinas y Colca | Colca Aventuras",
      description:
        "Compara los 13 tours de Colca Aventuras por duración, altitud y precio en soles: Laguna de Salinas, Cañón del Colca, Misti, Chachani y más.",
    },
    guides: {
      title: "Guías de viaje de Arequipa y el Colca | Colca Aventuras",
      description:
        "Guías prácticas sobre la Laguna de Salinas, el Cañón del Colca, el mal de altura y qué llevar a un tour de altura en Arequipa.",
    },
    gallery: {
      title: "Galería de Salinas, Colca y Arequipa | Colca Aventuras",
      description:
        "Paisajes de la Laguna de Salinas, el Cañón del Colca, los volcanes y las rutas de aventura de Arequipa, organizados por destino.",
    },
    about: {
      title: "Nosotros: operador local en Arequipa | Colca Aventuras",
      description:
        "Somos un operador local de Arequipa. Conoce dónde estamos, cómo trabajamos y nuestro compromiso con la información honesta y el turismo responsable.",
    },
    reviews: {
      title: "Opiniones de viajeros | Colca Aventuras",
      description:
        "Solo publicamos opiniones reales de viajeros, con su fuente y su fecha. Conoce cómo recopilamos las reseñas de nuestros tours en Arequipa.",
    },
    faq: {
      title: "Preguntas frecuentes sobre los tours | Colca Aventuras",
      description:
        "Altitud, temporada, qué incluye cada tour, cancelaciones, recojo, idiomas del guía, niños y pagos: respuestas claras antes de reservar.",
    },
    contact: {
      title: "Contacto y ubicación en Arequipa | Colca Aventuras",
      description:
        "Escríbenos por WhatsApp o correo, o visítanos en Bayoneta 102, San Lázaro, Arequipa. Atendemos las 24 horas.",
    },
    book: {
      title: "Solicitar reserva | Colca Aventuras",
      description:
        "Envía tu solicitud de reserva: tour, fecha, pasajeros y hotel. Te confirmamos disponibilidad y siguientes pasos.",
    },
    thanks: {
      title: "Solicitud recibida | Colca Aventuras",
      description:
        "Recibimos tu solicitud de reserva. Te escribiremos para confirmar disponibilidad y siguientes pasos.",
    },
  },
  salinas: {
    intro:
      "A 4.300 m y a unos 60 km de Arequipa, dentro de la Reserva Nacional Salinas y Aguada Blanca, la Laguna de Salinas es un salar de altura. Con las lluvias de enero a marzo suele haber más agua y mayor presencia de flamencos; en la temporada seca, la costra de sal y los reflejos del cielo toman el protagonismo.",
    moments: [
      {
        title: "Desayuno andino",
        text: "Productos locales, vistas al Misti y al Pichu Pichu, y la presencia de llamas y alpacas. Es una pausa tranquila antes de subir al altiplano; la ubicación exacta del desayuno se confirma con cada salida.",
      },
      {
        title: "La laguna cambia",
        text: "La caminata por la orilla es fácil. La presencia de flamencos depende de la temporada y del nivel de agua; cuando no están, el paisaje sigue siendo el protagonista.",
      },
      {
        title: "Volcanes y fauna",
        text: "El Misti, el Pichu Pichu y el Ubinas enmarcan el recorrido. En el camino es posible ver vicuñas, alpacas, llamas y vizcachas. Viajamos en 4x4, en grupos de máximo seis personas.",
      },
    ],
    rainy: "Más agua y mayor probabilidad de ver flamencos. La laguna se vuelve un espejo.",
    dry: "Costra de sal, cielos abiertos y vistas amplias hacia los volcanes.",
  },
  tours: {
    "salinas-4x4": {
      name: "Laguna de Salinas en 4x4",
      summary:
        "Un salar de altura a 4.300 m, con desayuno andino, mirador de Cacawasi y caminata por la orilla, en 4x4 y en grupos de máximo seis personas.",
      highlights: [
        "Laguna de Salinas, dentro de la Reserva Nacional Salinas y Aguada Blanca",
        "Vistas al Misti, al Pichu Pichu y al Ubinas",
        "Posibilidad de ver flamencos, vicuñas, alpacas y vizcachas, según temporada",
        "Vehículo 4x4 y grupo máximo de seis personas",
      ],
      stops: [
        "Recojo en tu hotel y salida en 4x4 rumbo al altiplano.",
        "Mirador del Misti y el Pichu Pichu, y desayuno andino.",
        "Caminata fácil, vista panorámica de la laguna y observación de fauna.",
        "Caminata por la orilla, fotos y observación de aves según temporada.",
        "Fin del tour en la ciudad.",
      ],
    },
    "salinas-desayuno": {
      name: "Salinas: desayuno con llamas y alpacas",
      summary:
        "Una mañana en la Laguna de Salinas: desayuno entre llamas y alpacas, caminata por el salar y mirador de Cacawasi. Sales temprano y vuelves a la 13:00.",
      highlights: [
        "Parada de desayuno rodeado de llamas y alpacas, a las que puedes alimentar",
        "Caminata por la laguna, donde habitan tres especies de flamencos (parihuanas)",
        "Mirador de Cacawasi con vista al salar y a los volcanes Pichu Pichu, Misti y Ubinas",
        "Salida temprana para evitar el viento fuerte de la tarde",
      ],
      stops: [
        "Recojo entre las 05:30 y las 05:45 y viaje escénico hacia Salinas.",
        "Parada de desayuno local entre llamas y alpacas. El desayuno se paga aparte.",
        "Paseo por la orilla para caminar, tomar fotos en la llanura blanca y buscar flamencos.",
        "Vista panorámica del salar y de los volcanes Pichu Pichu, Misti y Ubinas.",
        "Llegada a Arequipa y fin del tour.",
      ],
    },
    "colca-full-day": {
      name: "Cañón del Colca Full Day",
      summary:
        "El Colca en un día: Cruz del Cóndor, andenes de Antahuilque, Maca, Yanque y el mirador de los volcanes a 4.910 m. Sales de madrugada y vuelves por la tarde.",
      highlights: [
        "Mirador de la Cruz del Cóndor, punto habitual de vuelo del cóndor andino",
        "Andenes y mirador de Antahuilque",
        "Pueblos de Maca y Yanque, con opción de baños termales",
        "Mirador de los volcanes en Patapampa, a 4.910 m",
      ],
      stops: [
        "Recojo en hoteles del centro histórico entre las 03:00 y las 03:30.",
        "Desayuno tradicional del valle, incluido.",
        "Mirador para observar el vuelo del cóndor andino y conocer su significado cultural.",
        "Mirador y andenes agrícolas antiguos, con explicación de tu guía.",
        "Pueblo e iglesia colonial de Maca.",
        "Pueblo de Yanque y baños termales (opcional, se paga aparte).",
        "Mirador de los volcanes, el punto más alto del recorrido.",
        "Paso por la reserva, hábitat de llamas, alpacas y vicuñas.",
        "Llegada a Arequipa entre las 17:30 y las 18:00.",
      ],
    },
    "colca-caminata": {
      name: "Caminata de un día en el Cañón del Colca",
      summary:
        "Miradores, cóndores y una caminata de 5,3 km dentro del cañón, con desayuno pícnic y baños termales opcionales. Todo en un día desde Arequipa.",
      highlights: [
        "Caminata de 1 h 30 min (5,3 km) con vistas al fondo del cañón",
        "Cruz del Cóndor y mirador de Tapay para ver cóndores",
        "Tradicional «pago a la Pachamama» en el mirador La Bruja, a 4.900 m",
        "Degustación de frutas nativas y de Colca sour",
      ],
      stops: [
        "Recojo en tu hotel o en la plaza principal y viaje en vehículo privado.",
        "Tradicional «pago a la Pachamama» en el punto más alto de la ruta.",
        "Vista de andenes preincaicos y de la cordillera del Mismi, donde nace el Amazonas.",
        "Traslado hacia la Cruz del Cóndor.",
        "El mirador más conocido del cañón; nos quedamos unos 15 minutos.",
        "Otro mirador para ver cóndores y desayuno pícnic con vista al cañón.",
        "Inicio de la caminata: paisaje profundo del cañón, cóndores y flora local.",
        "Fin de la caminata y traslado a Yanque, con degustación de frutas nativas y Colca sour.",
        "Baños termales a unos 39 °C (entrada no incluida).",
        "Almuerzo en un restaurante campestre (no incluido).",
        "Regreso a Arequipa.",
        "Llegada al centro de la ciudad.",
      ],
    },
    "colca-2d1n": {
      name: "Colca convencional 2 días / 1 noche (sin trekking)",
      summary:
        "El valle del Colca con calma y sin caminatas largas: vicuñas, mirador de los volcanes, noche en Chivay y Cruz del Cóndor al día siguiente.",
      highlights: [
        "Pampa Cañahuas y bofedales de Tocra, con vicuñas y aves migratorias",
        "Mirador de los volcanes a 4.910 m",
        "Tarde libre en Chivay, con opción de baños termales de La Calera (35–38 °C)",
        "Cruz del Cóndor y pueblos de Maca y Yanque el segundo día",
      ],
      stops: [
        "Recojo en hoteles entre las 07:30 y las 08:00 y salida por la carretera de Yura.",
        "Parte de la reserva nacional, hábitat de las vicuñas.",
        "Humedales donde es posible observar aves migratorias, entre ellas flamencos.",
        "El punto más alto del viaje, con vista a buena parte de la cordillera occidental.",
        "Llegada al mediodía y almuerzo libre (no incluido).",
        "Baños termales opcionales (no incluidos) o descanso en el hotel. Por la noche, cena con show folclórico opcional.",
        "Desayuno en el alojamiento, incluido.",
        "Mirador para observar el vuelo de los cóndores.",
        "Iglesias coloniales y miradores de Antahuilque, Huayrapunko y Peña Blanca.",
        "Almuerzo en ruta (no incluido).",
        "Parada breve para estirar las piernas.",
        "Llegada a Arequipa por la tarde.",
      ],
    },
    "colca-trek-2d1n": {
      name: "Trekking Cañón del Colca 2 días / 1 noche",
      summary:
        "Bajar caminando al fondo del cañón, dormir en el oasis de Sangalle y subir al día siguiente. Itinerario y precio por confirmar.",
      highlights: [
        "Descenso a pie al fondo del Cañón del Colca",
        "Noche en el oasis de Sangalle",
        "Ascenso a Cabanaconde el segundo día",
      ],
      stops: [
        "Salida de Arequipa hacia el valle del Colca.",
        "Parada en el mirador de los cóndores.",
        "Descenso a pie hacia el fondo del cañón.",
        "Llegada al oasis y noche en el lugar.",
        "Ascenso a pie hasta el pueblo.",
        "Regreso a Arequipa.",
      ],
    },
    "colca-trek-3d2n": {
      name: "Trekking Cañón del Colca 3 días / 2 noches",
      summary:
        "El mismo cañón con más tiempo: etapas más cortas, pueblos del fondo del cañón y una noche en el oasis de Sangalle. Itinerario y precio por confirmar.",
      highlights: [
        "Etapas de caminata más cortas que en la versión de 2 días",
        "Pueblos de San Juan de Chuccho, Cosñirhua y Malata",
        "Noche en el oasis de Sangalle",
      ],
      stops: [
        "Salida de Arequipa hacia el valle del Colca.",
        "Parada en el mirador de los cóndores.",
        "Descenso a pie y primera noche en el pueblo.",
        "Caminata entre los pueblos del fondo del cañón.",
        "Llegada al oasis y segunda noche.",
        "Ascenso a pie hasta el pueblo.",
        "Regreso a Arequipa.",
      ],
    },
    chachani: {
      name: "Ascenso al Chachani",
      summary:
        "Tu oportunidad de subir un seismil en 2 días y 1 noche, con guía de alta montaña y campamento base a 5.200 m. Exige buena condición física y aclimatación previa.",
      highlights: [
        "Cumbre por encima de los 6.000 m",
        "Guía de alta montaña certificado",
        "Campamento base a 5.200 m con equipo de campamento incluido",
        "Charla de seguridad programada días antes",
      ],
      stops: [
        "Punto de encuentro o recojo en hotel del centro histórico. Revisamos que cada persona tenga el equipo adecuado.",
        "Salida de Arequipa en 4x4 hasta los 5.000 m.",
        "Caminata de unas 2 horas hasta el campamento base.",
        "Cena incluida y descanso.",
        "Mate de coca caliente con un sándwich y salida hacia la cumbre, con snacks y agua.",
        "Unas 6 horas de ascenso a paso lento y constante hasta la cumbre.",
        "Descenso al campamento base.",
        "Llegada aproximada a la ciudad.",
      ],
    },
    misti: {
      name: "Ascenso al Misti en 2 días",
      summary:
        "La cumbre del volcán de Arequipa, a 5.825 m, en dos días: campamento base a 4.600 m y ataque a la cumbre de madrugada. Ruta exigente.",
      highlights: [
        "Cruz de la cumbre a 5.825 m",
        "Si el tiempo lo permite, descenso al cráter o caminata por el borde",
        "Guía certificado de habla inglesa",
        "Equipo de campamento y comidas en montaña incluidos",
      ],
      stops: [
        "Recojo en tu hotel y viaje en 4x4 hasta la base del volcán.",
        "Punto máximo para los vehículos e inicio del ascenso por sendero de arena.",
        "Llegada al campamento base, cena energética, armado de carpas y descanso.",
        "Desayuno temprano e inicio del ascenso a la cumbre. En temporada de nieve se usan crampones y piolet.",
        "Cruz de la cumbre, fotos y, si el tiempo lo permite, visita al cráter.",
        "Descenso al campamento, recogida del equipo y bajada hasta el vehículo.",
        "Regreso a Arequipa.",
      ],
    },
    escalada: {
      name: "Escalada en roca en Arequipa",
      summary:
        "Una mañana de escalada a orillas del río Chili, en el valle de Chilina. Apto para principiantes y expertos, con instructor y equipo completo.",
      highlights: [
        "Sector Charcani: paredes de 10 a 25 m",
        "Vías desde nivel básico (5+) hasta intermedio/avanzado (8a)",
        "Grupos pequeños de máximo 4 personas",
        "Salidas diarias a las 10:00",
      ],
      stops: [
        "Recojo de pasajeros en su hotel.",
        "Salida hacia el valle y parada con vista al río Chili, a los tres volcanes y a los campos de cultivo.",
        "Introducción, entrenamiento y escalada.",
        "Fin de la escalada y regreso.",
        "Llegada al centro de la ciudad.",
      ],
    },
    pillones: {
      name: "Catarata de Pillones y bosque de piedras de Puruña",
      summary:
        "Un día por el altiplano: pueblo fantasma de Pampa de Arrieros, vicuñas, el bosque de piedras de Puruña y la catarata de Pillones. Vuelves a las 16:00.",
      highlights: [
        "Bosque de piedras de Puruña: columnas de ignimbrita talladas por la erosión",
        "Catarata de Pillones, con tiempo libre para bajar y tomar fotos",
        "Antigua estación de tren de Pampa de Arrieros",
        "Observación de vicuñas en la reserva nacional",
      ],
      stops: [
        "Recojo en hoteles céntricos o punto de encuentro en la Plaza de Armas (06:00–06:20). Salida por la carretera de Yura.",
        "Pueblo fantasma y antigua estación de tren.",
        "Observación de vicuñas.",
        "Parada para tomar un mate inca y aclimatarse. El desayuno se paga aparte.",
        "Caminata de alrededor de 1 hora entre columnas naturales de roca volcánica.",
        "Rocas moldeadas por el agua y tiempo libre junto a la catarata.",
        "Parada para almorzar.",
        "Llegada a Arequipa.",
      ],
    },
    sillar: {
      name: "Ruta del Sillar",
      summary:
        "Las canteras de la piedra volcánica blanca con la que se construyó Arequipa y la quebrada de Culebrillas. Itinerario y precio por confirmar.",
      highlights: [
        "Canteras de sillar de Añashuayco",
        "Quebrada de Culebrillas, un cañón estrecho de sillar",
        "Excursión corta desde la ciudad",
      ],
      stops: [
        "Salida de Arequipa.",
        "Visita a las canteras de sillar.",
        "Caminata corta por la quebrada.",
        "Regreso a la ciudad.",
      ],
    },
    rafting: {
      name: "Rafting en el valle de Chilina",
      summary:
        "Descenso en balsa por el río Chili, a pocos minutos del centro de Arequipa. Itinerario, requisitos y precio por confirmar.",
      highlights: [
        "Río Chili, en el valle de Chilina",
        "Actividad de medio día cerca de la ciudad",
        "Equipo de seguridad y charla previa",
      ],
      stops: [
        "Salida de Arequipa.",
        "Charla de seguridad y entrega del equipo.",
        "Descenso en balsa por el río.",
        "Regreso a la ciudad.",
      ],
    },
  },
  destinations: {
    salinas: {
      name: "Laguna de Salinas",
      title: "Laguna de Salinas: el salar de altura de Arequipa",
      intro:
        "La Laguna de Salinas es un salar de altura a 4.300 m, a unos 60 km de Arequipa, dentro de la Reserva Nacional Salinas y Aguada Blanca. Se visita en una mañana y cambia mucho según la temporada.",
      sections: [
        {
          h: "Por qué visitarla",
          p: "Es uno de los pocos lugares cerca de Arequipa donde ves, en el mismo paisaje, un salar, tres volcanes (Misti, Pichu Pichu y Ubinas) y fauna del altiplano como vicuñas, llamas, alpacas y flamencos, según la temporada.",
        },
        {
          h: "Cómo llegar",
          p: "Los tours salen de Arequipa muy temprano. El viaje dura alrededor de 2 h 30 min por trayecto, en parte por camino de tierra, por eso se hace con transporte turístico o 4x4 y guía.",
        },
        {
          h: "Mejor época, clima y altitud",
          p: "De enero a marzo, aproximadamente, suele haber más agua y más flamencos. El resto del año domina la costra de sal. Al amanecer la temperatura puede bajar de 0 °C y al mediodía el sol es muy fuerte. Pasarás de 2.335 m a más de 4.300 m en pocas horas.",
        },
        {
          h: "Qué ver",
          p: "La orilla de la laguna, el mirador de Cacawasi con vista panorámica del salar, y los volcanes que lo rodean. En la laguna habitan tres especies de flamencos: el de James, el andino y el chileno.",
        },
        {
          h: "Qué llevar",
          p: "Ropa por capas, protector solar de factor alto, bálsamo labial, lentes de sol polarizados (el reflejo de la sal deslumbra), agua y tu medicación personal.",
        },
        {
          h: "Errores comunes",
          p: "Ir el mismo día en que llegas a Arequipa, cenar pesado la noche anterior, olvidar los lentes de sol y esperar flamencos garantizados. Los avistamientos dependen de la naturaleza.",
        },
      ],
      faq: [
        {
          q: "¿Siempre hay flamencos?",
          a: "No. Su presencia depende de la temporada y del nivel de agua. La probabilidad es mayor en la temporada de lluvias.",
        },
        {
          q: "¿Cuánto se camina?",
          a: "Poco y en terreno plano: un paseo por la orilla y una caminata corta en el mirador. La dificultad viene de la altitud, no de la distancia.",
        },
        { q: "¿Hay que pagar entrada?", a: "Sí, la entrada cuesta S/ 6 y se paga aparte." },
      ],
    },
    colca: {
      name: "Cañón del Colca",
      title: "Cañón del Colca: cóndores, andenes y pueblos del valle",
      intro:
        "El Cañón del Colca es uno de los cañones más profundos del mundo. Desde Arequipa se visita en un día, en dos días sin trekking o caminando hasta el fondo del cañón en dos o tres días.",
      sections: [
        {
          h: "Por qué visitarlo",
          p: "Por el vuelo del cóndor andino en la Cruz del Cóndor, los andenes preincaicos que siguen cultivándose, los pueblos con iglesias coloniales y las aguas termales del valle.",
        },
        {
          h: "Cómo llegar",
          p: "Los tours salen de Arequipa por la carretera de Yura y cruzan la Reserva Nacional Salinas y Aguada Blanca. El tour de un día sale entre las 03:00 y las 03:30; el de dos días, entre las 07:30 y las 08:00.",
        },
        {
          h: "Mejor época, clima y altitud",
          p: "El camino pasa por el mirador de los volcanes de Patapampa, a 4.910 m, antes de bajar al valle. Las noches son frías todo el año y el sol es fuerte durante el día.",
        },
        {
          h: "Qué ver",
          p: "La Cruz del Cóndor, los miradores de Antahuilque, Huayrapunko y Peña Blanca, los pueblos de Chivay, Yanque y Maca, y los baños termales de La Calera o de Yanque.",
        },
        {
          h: "Qué llevar",
          p: "Ropa de abrigo, calzado cómodo, sombrero, lentes de sol, protector solar, ropa de baño si quieres entrar a las termas y efectivo en soles para el boleto turístico y las comidas no incluidas.",
        },
        {
          h: "Errores comunes",
          p: "No llevar efectivo para el boleto turístico (S/ 70 general, S/ 40 latinoamericanos, S/ 20 peruanos), subestimar el frío de la madrugada y elegir un trekking sin aclimatarse antes.",
        },
      ],
      faq: [
        {
          q: "¿Un día es suficiente?",
          a: "Para ver la Cruz del Cóndor y los miradores principales, sí, pero el día empieza a las 03:00. Con dos días el ritmo es más tranquilo.",
        },
        {
          q: "¿El boleto turístico está incluido?",
          a: "No. Se paga aparte en efectivo: S/ 70 tarifa general, S/ 40 latinoamericanos y S/ 20 peruanos.",
        },
        {
          q: "¿Se ven cóndores siempre?",
          a: "No se puede garantizar. La Cruz del Cóndor es el punto habitual de vuelo, pero depende del clima y del día.",
        },
      ],
    },
  },
  guides: {
    "salinas-guia": {
      title: "Laguna de Salinas: qué ver, mejor época y cómo visitarla",
      summary:
        "La Laguna de Salinas es un salar a 4.300 m, a unos 60 km de Arequipa. Se visita en una mañana con tour. De enero a marzo suele tener más agua y flamencos; el resto del año destaca la costra de sal.",
      sections: [
        {
          h: "Qué ver",
          p: "La orilla de la laguna, el mirador de Cacawasi y los volcanes Misti, Pichu Pichu y Ubinas. En el camino es habitual cruzarse con vicuñas, llamas y alpacas.",
        },
        {
          h: "Mejor época",
          p: "No hay una época mala, sino dos paisajes distintos: laguna con agua y aves en temporada de lluvias, y salar blanco con cielos despejados en temporada seca.",
        },
        {
          h: "Cómo visitarla",
          p: "Se sale muy temprano para evitar el viento fuerte de la tarde. El trayecto dura unas 2 h 30 min por sentido. Lleva abrigo, protección solar y agua.",
        },
      ],
    },
    flamencos: {
      title: "¿Cuándo se pueden ver flamencos en Arequipa?",
      summary:
        "La mayor probabilidad de ver flamencos cerca de Arequipa es en la Laguna de Salinas durante la temporada de lluvias, aproximadamente de enero a marzo, cuando hay más agua. No es un avistamiento garantizado.",
      sections: [
        {
          h: "Qué especies hay",
          p: "En la laguna se pueden observar tres especies de flamencos o parihuanas: el flamenco de James, el andino y el chileno. Llegan para alimentarse y anidar.",
        },
        {
          h: "De qué depende verlos",
          p: "Del nivel de agua, de la temporada y de las condiciones del día. En temporada seca puede haber menos aves o estar más lejos de la orilla.",
        },
        {
          h: "Cómo observarlos bien",
          p: "Mantén la distancia, no los persigas para la foto y sigue las indicaciones de tu guía. Unos binoculares o un teleobjetivo ayudan más que acercarse.",
        },
      ],
    },
    "mal-de-altura": {
      title: "Mal de altura en Arequipa: cómo aclimatarse",
      summary:
        "Arequipa está a 2.335 m y muchos tours superan los 4.300 m en pocas horas. Lo más útil es pasar al menos un día en la ciudad antes, hidratarte, comer ligero y subir con calma. Si tienes una condición de salud, consulta a tu médico.",
      sections: [
        {
          h: "Qué altitudes alcanzan los tours",
          p: "Laguna de Salinas: 4.300 m. Mirador de los volcanes camino al Colca: 4.910 m. Cumbre del Misti: 5.825 m. El Chachani supera los 6.000 m.",
        },
        {
          h: "Antes del tour",
          p: "Evita cenas pesadas y alcohol la noche anterior, duerme bien y bebe agua. Mucha gente toma mate de coca antes de salir. Lleva tu medicación habitual.",
        },
        {
          h: "Durante el tour",
          p: "Camina despacio, abrígate y avisa a tu guía si sientes dolor de cabeza fuerte, náuseas o mareo. Esta guía es informativa y no reemplaza el consejo médico.",
        },
      ],
    },
    "salinas-duracion": {
      title: "Cuánto dura el tour a la Laguna de Salinas y qué incluye",
      summary:
        "El tour de Salinas con desayuno entre llamas y alpacas dura una mañana: recojo entre las 05:30 y las 05:45 y regreso a Arequipa a la 13:00. Cuesta S/ 90 por persona e incluye transporte turístico y guía profesional.",
      sections: [
        {
          h: "Cómo se reparte el tiempo",
          p: "Unas 2 h 30 min de viaje por sentido. En destino: parada de desayuno, paseo por la laguna y mirador de Cacawasi.",
        },
        {
          h: "Qué incluye y qué no",
          p: "Incluye transporte turístico y guía profesional. No incluye el desayuno ni la entrada (S/ 6).",
        },
        {
          h: "Por qué se sale tan temprano",
          p: "Para disfrutar el salar con calma y evitar el viento fuerte que suele levantarse por la tarde.",
        },
      ],
    },
    "colca-dias": {
      title: "Cañón del Colca en 1, 2 o 3 días: cómo elegir",
      summary:
        "Con 1 día ves la Cruz del Cóndor y los miradores, pero sales a las 03:00. Con 2 días sin trekking vas con más calma y duermes en Chivay. Los trekkings de 2 o 3 días bajan caminando al fondo del cañón.",
      sections: [
        {
          h: "1 día",
          p: "Full day (S/ 90) o caminata de un día (S/ 135), que añade 5,3 km a pie dentro del cañón. Salida a las 03:00 y regreso entre las 17:30 y las 18:00.",
        },
        {
          h: "2 días sin trekking",
          p: "El tour convencional (S/ 200) sale a las 07:30, incluye alojamiento y desayuno, y deja la tarde libre en Chivay para las termas.",
        },
        {
          h: "Trekking de 2 o 3 días",
          p: "Para quienes quieren caminar hasta el oasis de Sangalle. La versión de 3 días reparte el esfuerzo en etapas más cortas. Consúltanos los datos actuales.",
        },
      ],
    },
    "sillar-guia": {
      title: "Ruta del Sillar: qué ver y cómo prepararse",
      summary:
        "La Ruta del Sillar recorre las canteras de la piedra volcánica blanca con la que se construyó el centro histórico de Arequipa, y la quebrada de Culebrillas. Es una excursión corta, cerca de la ciudad.",
      sections: [
        {
          h: "Qué es el sillar",
          p: "Una roca volcánica clara y ligera. Por ella a Arequipa la llaman «la Ciudad Blanca».",
        },
        {
          h: "Qué ver",
          p: "Las canteras de Añashuayco, donde se ve el trabajo de los canteros, y la quebrada de Culebrillas, un cañón estrecho de paredes de sillar.",
        },
        {
          h: "Cómo prepararse",
          p: "Hay poca sombra y mucho reflejo: lleva sombrero, lentes de sol, protector solar, agua y calzado cerrado.",
        },
      ],
    },
    "que-llevar": {
      title: "Qué llevar a un tour de altura en Arequipa",
      summary:
        "Para un tour de altura lleva ropa por capas, protector solar de factor alto, lentes de sol, sombrero, calzado cómodo, agua, efectivo en soles y tu medicación personal. Hace mucho frío al amanecer y mucho sol al mediodía.",
      sections: [
        {
          h: "Ropa",
          p: "Capa térmica, abrigo y cortaviento. En las salidas de madrugada la temperatura puede bajar de 0 °C.",
        },
        {
          h: "Sol",
          p: "Protector solar, bálsamo labial y lentes de sol, mejor si son polarizados: el reflejo del salar y de la nieve deslumbra.",
        },
        {
          h: "Dinero y extras",
          p: "Efectivo en soles para entradas, boleto turístico del Colca y comidas no incluidas. Ropa de baño si tu tour pasa por aguas termales.",
        },
      ],
    },
    "salinas-o-colca": {
      title: "Laguna de Salinas o Cañón del Colca: cuál elegir",
      summary:
        "Elige Salinas si tienes una mañana y buscas salar, volcanes y fauna del altiplano. Elige el Colca si tienes al menos un día entero y quieres ver cóndores, andenes y pueblos. Si puedes, haz los dos en días distintos.",
      sections: [
        {
          h: "Tiempo",
          p: "Salinas: de 05:30 a 13:00. Colca en un día: de 03:00 a 17:30–18:00. Colca convencional: 2 días y 1 noche.",
        },
        {
          h: "Altitud y esfuerzo",
          p: "Salinas llega a 4.300 m con caminatas cortas. El camino al Colca pasa por los 4.910 m; el esfuerzo depende de si eliges tour en vehículo o caminata.",
        },
        {
          h: "Precio",
          p: "Salinas con desayuno entre llamas: S/ 90. Colca full day: S/ 90. Caminata de un día: S/ 135. Colca 2 días: S/ 200. Entradas y comidas no incluidas se pagan aparte.",
        },
      ],
    },
  },
  faq: [
    {
      cat: "Altitud y salud",
      q: "¿Es peligroso por la altura?",
      a: "La mayoría de los tours supera los 4.000 m. Aclimátate al menos un día en Arequipa, hidrátate y avisa a tu guía si te sientes mal. Si tienes alguna condición de salud, consulta a tu médico antes de reservar.",
    },
    {
      cat: "Temporada y fauna",
      q: "¿Qué pasa si no hay flamencos o cóndores?",
      a: "Los avistamientos dependen de la temporada y de las condiciones del día y no se pueden garantizar. El recorrido se realiza igual.",
    },
    {
      cat: "Inclusiones",
      q: "¿Qué está incluido y qué pagaré aparte?",
      a: "Cada ficha de tour detalla qué incluye y qué no, con el precio de entradas y comidas cuando lo conocemos.",
    },
    {
      cat: "Cancelación y cambios",
      q: "¿Puedo cancelar o cambiar la fecha?",
      a: "La reserva se confirma con el pago total por adelantado. Las cancelaciones de último momento y las ausencias no tienen reembolso. Para cambios, escríbenos cuanto antes.",
    },
    {
      cat: "Clima",
      q: "¿Qué ocurre si llueve?",
      a: "Si el clima o la ruta impiden operar con seguridad, el orden de las paradas puede cambiar. Te avisamos por el canal que nos indiques.",
    },
    {
      cat: "Recogida",
      q: "¿Me recogen en mi hotel?",
      a: "Recogemos en hoteles del centro histórico de Arequipa. Si te alojas fuera del centro, coordinamos un punto de encuentro.",
    },
    {
      cat: "Idiomas",
      q: "¿En qué idioma será el guía?",
      a: "Depende del tour: cada ficha indica los idiomas confirmados. Que esta web esté en tu idioma no significa que haya guía en ese idioma; indícanos tu preferencia en la solicitud.",
    },
    {
      cat: "Tamaño de grupo",
      q: "¿Los grupos son pequeños?",
      a: "Indicamos el tamaño máximo de grupo en cada ficha cuando está confirmado. Por ejemplo, la escalada en roca es de máximo 4 personas.",
    },
    {
      cat: "Niños",
      q: "¿Pueden ir niños?",
      a: "Depende del tour y de la altitud. Indícanos las edades en la solicitud y te decimos qué opción es adecuada. Los ascensos al Misti y al Chachani no son aptos para niños.",
    },
    {
      cat: "Pagos",
      q: "¿Cómo se paga?",
      a: "Los precios están en soles (PEN) por persona. Al confirmar disponibilidad te indicamos los medios de pago. No pedimos datos de pago en esta web.",
    },
    {
      cat: "Accesibilidad",
      q: "¿Los tours son accesibles para personas con movilidad reducida?",
      a: "Varias rutas tienen terreno irregular y gran altitud. Cuéntanos tu caso en la solicitud y te diremos con honestidad qué es posible.",
    },
    {
      cat: "Equipaje",
      q: "¿Puedo llevar equipaje?",
      a: "En los tours de un día lleva solo una mochila pequeña. En los tours de dos días, equipaje ligero.",
    },
    {
      cat: "Comida",
      q: "¿Hay opciones para dietas especiales?",
      a: "Escríbelo en los comentarios de tu solicitud. Las comidas no incluidas se eligen en restaurantes de la ruta.",
    },
    {
      cat: "Comportamiento responsable",
      q: "¿Qué normas debo seguir en la reserva?",
      a: "No molestes a la fauna, no salgas de los senderos, llévate tus residuos y respeta a las comunidades y los sitios arqueológicos.",
    },
  ],
  legal: {
    terminos: {
      title: "Términos y condiciones",
      paras: [
        "Colca Aventuras organiza excursiones en Arequipa, la Laguna de Salinas y el Cañón del Colca. Al solicitar una reserva aceptas estas condiciones.",
        "El envío del formulario es una solicitud, no una reserva. La reserva queda confirmada cuando te respondemos con disponibilidad y se completa el pago total por adelantado.",
        "Los precios se expresan en soles peruanos (PEN) por persona. Las entradas, comidas y actividades no incluidas se indican en cada tour y se pagan aparte.",
        "Los horarios son aproximados. Por clima, tránsito o seguridad, el orden de las paradas puede cambiar. Los avistamientos de fauna no están garantizados.",
        "Cada participante es responsable de informar sobre su estado de salud y de llevar el equipo indicado en la ficha del tour.",
        "Texto pendiente de revisión legal. Razón social y RUC: por confirmar.",
      ],
    },
    cancelacion: {
      title: "Cancelación y cambios",
      paras: [
        "Para confirmar cualquier reserva se requiere el pago total por adelantado.",
        "Una vez pagado el tour, la reserva queda confirmada.",
        "Las cancelaciones de último momento y las ausencias (no presentarse) no tienen reembolso.",
        "Si necesitas cambiar la fecha, escríbenos cuanto antes por WhatsApp o correo y revisaremos la disponibilidad.",
        "Si no podemos operar un tour por clima o seguridad, te contactaremos para acordar una alternativa.",
      ],
    },
    privacidad: {
      title: "Política de privacidad",
      paras: [
        "Responsable: Colca Aventuras, Bayoneta 102, San Lázaro, Arequipa, Perú. Contacto: lonkohostel@gmail.com.",
        "Datos que recogemos: los que escribes en los formularios de reserva y contacto (nombre, correo, teléfono, tour, fecha, pasajeros, hotel y comentarios).",
        "Finalidad: responder tu solicitud y gestionar tu reserva. Base legal: tu consentimiento, que registramos al enviar el formulario.",
        "No vendemos tus datos ni los usamos para publicidad. Los conservamos el tiempo necesario para atender tu solicitud y cumplir obligaciones legales.",
        "Puedes pedir acceso, rectificación o eliminación de tus datos escribiendo al correo indicado.",
        "Texto pendiente de revisión legal.",
      ],
    },
    cookies: {
      title: "Política de cookies",
      paras: [
        "Esta web no usa cookies de publicidad ni de seguimiento.",
        "Solo se emplean los recursos técnicos imprescindibles para que el sitio funcione. Por eso no mostramos un aviso de cookies.",
        "Si en el futuro añadimos analítica o servicios de terceros que usen cookies no esenciales, pediremos tu consentimiento antes.",
      ],
    },
    reclamaciones: {
      title: "Libro de Reclamaciones",
      paras: [
        "Si quieres presentar una queja o un reclamo sobre nuestros servicios, escríbenos a lonkohostel@gmail.com o por WhatsApp al +51 971 518 033, indicando tu nombre, la fecha del tour y el detalle de lo ocurrido.",
        "También puedes presentarlo en persona en nuestra oficina: Bayoneta 102, San Lázaro, Arequipa.",
        "El Libro de Reclamaciones en formato oficial estará disponible aquí cuando se confirmen la razón social y el RUC de la empresa.",
      ],
    },
    accesibilidad: {
      title: "Declaración de accesibilidad",
      paras: [
        "Queremos que esta web pueda usarla cualquier persona. Nuestro objetivo es cumplir las pautas WCAG 2.2 nivel AA.",
        "El sitio se puede recorrer con teclado, usa textos alternativos en las imágenes, respeta la preferencia de movimiento reducido y mantiene un contraste suficiente.",
        "Si encuentras una barrera, escríbenos a lonkohostel@gmail.com y cuéntanos en qué página y con qué dispositivo. Lo revisaremos.",
      ],
    },
  },
  about: {
    intro:
      "Colca Aventuras es un operador local de Arequipa. Organizamos salidas a la Laguna de Salinas, al Cañón del Colca y a las rutas de aventura de la región, y creemos que la mejor forma de vender un tour es explicarlo con claridad.",
    sections: [
      {
        h: "Cómo trabajamos",
        p: "Cada tour muestra su hora de salida y regreso, la altitud, lo que incluye y lo que se paga aparte. Si un dato todavía no está confirmado, lo decimos en lugar de inventarlo.",
      },
      {
        h: "Dónde estamos",
        p: "Nuestra oficina está en Bayoneta 102, en el barrio de San Lázaro, dentro del centro histórico de Arequipa, a 10–15 minutos a pie de la Plaza de Armas. Atendemos las 24 horas.",
      },
      {
        h: "Turismo responsable",
        p: "No alimentamos ni molestamos a la fauna silvestre, no salimos de los senderos, no dejamos residuos y respetamos a las comunidades, sus propiedades y los sitios arqueológicos.",
      },
      {
        h: "Equipo, licencias y datos legales",
        p: "Estamos preparando esta sección con los nombres de nuestro equipo de guías y conductores, y con la razón social, el RUC y las licencias de la empresa. La publicaremos cuando esté verificada.",
      },
    ],
  },
};
export default content;

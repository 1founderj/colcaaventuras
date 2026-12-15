import type { LocaleContent } from "../types";

const content: LocaleContent = {
  meta: {
    home: {
      title: "Colca Aventuras | Touren in Arequipa, Salinas und Colca",
      description:
        "Touren zur Salinas-Lagune, in den Colca-Canyon und auf die Vulkane von Arequipa. Klare Zeiten, Höhen und Preise. Jetzt direkt Buchung anfragen.",
    },
    tours: {
      title: "Touren in Arequipa, Salinas und Colca | Colca Aventuras",
      description:
        "Vergleiche alle 13 Touren von Colca Aventuras nach Dauer, Höhe und Preis in Soles: Salinas-Lagune, Colca-Canyon, Misti, Chachani und mehr.",
    },
    guides: {
      title: "Reiseführer für Arequipa und Colca | Colca Aventuras",
      description:
        "Praktische Ratgeber zur Salinas-Lagune, zum Colca-Canyon, zur Höhenkrankheit und zur Packliste für Höhentouren in Arequipa.",
    },
    gallery: {
      title: "Galerie: Salinas, Colca und Arequipa | Colca Aventuras",
      description:
        "Landschaften der Salinas-Lagune, des Colca-Canyons, der Vulkane und der Abenteuerrouten rund um Arequipa, nach Reiseziel geordnet.",
    },
    about: {
      title: "Über uns: lokaler Veranstalter in Arequipa | Colca Aventuras",
      description:
        "Wir sind ein lokaler Veranstalter in Arequipa. Erfahre, wo du uns findest, wie wir arbeiten und wofür wir stehen: ehrliche Informationen.",
    },
    reviews: {
      title: "Bewertungen von Reisenden | Colca Aventuras",
      description:
        "Wir veröffentlichen nur echte Bewertungen von Reisenden, mit Quelle und Datum. So sammeln wir Bewertungen zu unseren Touren in Arequipa.",
    },
    faq: {
      title: "Häufige Fragen zu unseren Touren | Colca Aventuras",
      description:
        "Höhe, Jahreszeit, Leistungen, Stornierung, Abholung, Sprachen des Guides, Kinder und Zahlung: klare Antworten vor der Buchung.",
    },
    contact: {
      title: "Kontakt und Adresse in Arequipa | Colca Aventuras",
      description:
        "Schreib uns per WhatsApp oder E-Mail oder besuch uns in der Bayoneta 102, San Lázaro, Arequipa. Wir antworten rund um die Uhr.",
    },
    book: {
      title: "Buchung anfragen | Colca Aventuras",
      description:
        "Sende deine Buchungsanfrage: Tour, Datum, Reisende und Hotel. Wir bestätigen Verfügbarkeit und nächste Schritte.",
    },
    thanks: {
      title: "Anfrage erhalten | Colca Aventuras",
      description:
        "Wir haben deine Buchungsanfrage erhalten. Wir melden uns, um die Verfügbarkeit zu bestätigen.",
    },
  },
  salinas: {
    intro:
      "Auf 4.300 m und rund 60 km von Arequipa entfernt, im Nationalreservat Salinas y Aguada Blanca, liegt die Salinas-Lagune – ein Salzsee in der Höhe. Mit den Regenfällen von Januar bis März gibt es meist mehr Wasser und mehr Flamingos; in der Trockenzeit prägen die Salzkruste und die Spiegelungen des Himmels das Bild.",
    moments: [
      {
        title: "Andines Frühstück",
        text: "Lokale Produkte, Blick auf Misti und Pichu Pichu, Lamas und Alpakas in der Nähe. Eine ruhige Pause vor der Fahrt aufs Altiplano; der genaue Frühstücksort wird für jede Abfahrt bestätigt.",
      },
      {
        title: "Die Lagune verändert sich",
        text: "Der Spaziergang am Ufer ist leicht. Ob Flamingos da sind, hängt von Jahreszeit und Wasserstand ab; sind sie nicht da, bleibt die Landschaft die Hauptdarstellerin.",
      },
      {
        title: "Vulkane und Tierwelt",
        text: "Misti, Pichu Pichu und Ubinas rahmen die Route ein. Unterwegs lassen sich Vikunjas, Alpakas, Lamas und Viscachas beobachten. Wir fahren im 4x4, in Gruppen von höchstens sechs Personen.",
      },
    ],
    rainy: "Mehr Wasser und bessere Chancen auf Flamingos. Die Lagune wird zum Spiegel.",
    dry: "Salzkruste, offener Himmel und weite Blicke zu den Vulkanen.",
  },
  tours: {
    "salinas-4x4": {
      name: "Salinas-Lagune im 4x4",
      summary:
        "Ein Salzsee auf 4.300 m, mit andinem Frühstück, Aussichtspunkt Cacawasi und Spaziergang am Ufer – im 4x4 und in Gruppen von höchstens sechs Personen.",
      highlights: [
        "Salinas-Lagune im Nationalreservat Salinas y Aguada Blanca",
        "Blick auf Misti, Pichu Pichu und Ubinas",
        "Je nach Jahreszeit Chance auf Flamingos, Vikunjas, Alpakas und Viscachas",
        "Geländewagen und maximal sechs Personen pro Gruppe",
      ],
      stops: [
        "Abholung an deinem Hotel und Abfahrt im 4x4 Richtung Altiplano.",
        "Aussichtspunkt auf Misti und Pichu Pichu und andines Frühstück.",
        "Leichte Wanderung, Panoramablick auf die Lagune und Tierbeobachtung.",
        "Spaziergang am Ufer, Fotos und Vogelbeobachtung je nach Jahreszeit.",
        "Ende der Tour in der Stadt.",
      ],
    },
    "salinas-desayuno": {
      name: "Salinas: Frühstück mit Lamas und Alpakas",
      summary:
        "Ein Vormittag an der Salinas-Lagune: Frühstück zwischen Lamas und Alpakas, Spaziergang auf dem Salzsee und Aussichtspunkt Cacawasi. Früh los, um 13:00 Uhr zurück.",
      highlights: [
        "Frühstückspause zwischen Lamas und Alpakas, die du füttern kannst",
        "Spaziergang an der Lagune, an der drei Flamingoarten (Parihuanas) leben",
        "Aussichtspunkt Cacawasi mit Blick auf den Salzsee und die Vulkane Pichu Pichu, Misti und Ubinas",
        "Früher Start, um dem starken Nachmittagswind zu entgehen",
      ],
      stops: [
        "Abholung zwischen 05:30 und 05:45 Uhr und landschaftlich schöne Fahrt nach Salinas.",
        "Lokale Frühstückspause zwischen Lamas und Alpakas. Das Frühstück wird separat bezahlt.",
        "Spaziergang am Ufer, Fotos auf der weißen Ebene und Ausschau nach Flamingos.",
        "Panoramablick auf den Salzsee und die Vulkane Pichu Pichu, Misti und Ubinas.",
        "Ankunft in Arequipa und Ende der Tour.",
      ],
    },
    "colca-full-day": {
      name: "Colca-Canyon Tagestour",
      summary:
        "Der Colca an einem Tag: Cruz del Cóndor, Terrassen von Antahuilque, Maca, Yanque und der Vulkan-Aussichtspunkt auf 4.910 m. Abfahrt vor Sonnenaufgang, Rückkehr am späten Nachmittag.",
      highlights: [
        "Aussichtspunkt Cruz del Cóndor, wo Andenkondore üblicherweise kreisen",
        "Terrassen und Aussichtspunkt Antahuilque",
        "Die Dörfer Maca und Yanque, optional mit Thermalquellen",
        "Vulkan-Aussichtspunkt Patapampa auf 4.910 m",
      ],
      stops: [
        "Abholung an Hotels in der Altstadt zwischen 03:00 und 03:30 Uhr.",
        "Traditionelles Frühstück im Tal, inklusive.",
        "Aussichtspunkt, um den Flug des Andenkondors zu beobachten und seine kulturelle Bedeutung kennenzulernen.",
        "Aussichtspunkt und alte Ackerterrassen, erklärt von deinem Guide.",
        "Dorf und Kolonialkirche von Maca.",
        "Dorf Yanque und Thermalquellen (optional, separat zu bezahlen).",
        "Vulkan-Aussichtspunkt, der höchste Punkt der Route.",
        "Fahrt durch das Reservat, Lebensraum von Lamas, Alpakas und Vikunjas.",
        "Ankunft in Arequipa zwischen 17:30 und 18:00 Uhr.",
      ],
    },
    "colca-caminata": {
      name: "Tageswanderung im Colca-Canyon",
      summary:
        "Aussichtspunkte, Kondore und eine 5,3 km lange Wanderung im Canyon, mit Picknick-Frühstück und optionalen Thermalquellen. Alles an einem Tag ab Arequipa.",
      highlights: [
        "Wanderung von 1 Std. 30 Min. (5,3 km) mit Blick tief in den Canyon",
        "Cruz del Cóndor und Aussichtspunkt Tapay zur Kondorbeobachtung",
        "Traditionelles Ritual „pago a la Pachamama“ am Aussichtspunkt La Bruja auf 4.900 m",
        "Verkostung einheimischer Früchte und von Colca Sour",
      ],
      stops: [
        "Abholung am Hotel oder am Hauptplatz und Fahrt im Privatfahrzeug.",
        "Traditionelles Ritual „pago a la Pachamama“ am höchsten Punkt der Route.",
        "Blick auf vorinkaische Terrassen und die Mismi-Kette, wo der Amazonas entspringt.",
        "Fahrt zum Cruz del Cóndor.",
        "Der bekannteste Aussichtspunkt des Canyons; wir bleiben etwa 15 Minuten.",
        "Ein weiterer Aussichtspunkt für Kondore und Picknick-Frühstück mit Canyonblick.",
        "Start der Wanderung: tiefe Canyonlandschaft, Kondore und lokale Flora.",
        "Ende der Wanderung und Fahrt nach Yanque, unterwegs Verkostung einheimischer Früchte und Colca Sour.",
        "Thermalquellen mit etwa 39 °C (Eintritt nicht inbegriffen).",
        "Mittagessen in einem Landrestaurant (nicht inbegriffen).",
        "Rückfahrt nach Arequipa.",
        "Ankunft im Stadtzentrum.",
      ],
    },
    "colca-2d1n": {
      name: "Colca klassisch 2 Tage / 1 Nacht (ohne Trekking)",
      summary:
        "Das Colca-Tal in Ruhe und ohne lange Wanderungen: Vikunjas, Vulkan-Aussichtspunkt, eine Nacht in Chivay und Cruz del Cóndor am nächsten Morgen.",
      highlights: [
        "Pampa Cañahuas und Feuchtgebiete von Tocra, mit Vikunjas und Zugvögeln",
        "Vulkan-Aussichtspunkt auf 4.910 m",
        "Freier Nachmittag in Chivay, optional mit den Thermalquellen La Calera (35–38 °C)",
        "Cruz del Cóndor und die Dörfer Maca und Yanque am zweiten Tag",
      ],
      stops: [
        "Abholung an den Hotels zwischen 07:30 und 08:00 Uhr und Abfahrt über die Yura-Straße.",
        "Teil des Nationalreservats, Lebensraum der Vikunjas.",
        "Feuchtgebiete, in denen Zugvögel, darunter Flamingos, zu sehen sind.",
        "Der höchste Punkt der Reise, mit Blick auf weite Teile der Westkordillere.",
        "Ankunft gegen Mittag und Mittagessen nach Wahl (nicht inbegriffen).",
        "Optionale Thermalquellen (nicht inbegriffen) oder Erholung im Hotel. Abends optionales Abendessen mit Folkloreshow.",
        "Frühstück in der Unterkunft, inklusive.",
        "Aussichtspunkt, um den Flug der Kondore zu beobachten.",
        "Kolonialkirchen und die Aussichtspunkte Antahuilque, Huayrapunko und Peña Blanca.",
        "Mittagessen unterwegs (nicht inbegriffen).",
        "Kurzer Halt, um sich die Beine zu vertreten.",
        "Ankunft in Arequipa am Nachmittag.",
      ],
    },
    "colca-trek-2d1n": {
      name: "Colca-Canyon-Trek 2 Tage / 1 Nacht",
      summary:
        "Zu Fuß auf den Grund des Canyons, Übernachtung in der Oase Sangalle und Aufstieg am nächsten Tag. Ablauf und Preis werden noch bestätigt.",
      highlights: [
        "Abstieg zu Fuß auf den Grund des Colca-Canyons",
        "Nacht in der Oase Sangalle",
        "Aufstieg nach Cabanaconde am zweiten Tag",
      ],
      stops: [
        "Abfahrt von Arequipa ins Colca-Tal.",
        "Halt am Kondor-Aussichtspunkt.",
        "Abstieg zu Fuß Richtung Canyongrund.",
        "Ankunft in der Oase und Übernachtung.",
        "Aufstieg zu Fuß bis ins Dorf.",
        "Rückfahrt nach Arequipa.",
      ],
    },
    "colca-trek-3d2n": {
      name: "Colca-Canyon-Trek 3 Tage / 2 Nächte",
      summary:
        "Derselbe Canyon mit mehr Zeit: kürzere Etappen, Dörfer am Canyongrund und eine Nacht in der Oase Sangalle. Ablauf und Preis werden noch bestätigt.",
      highlights: [
        "Kürzere Wanderetappen als bei der 2-Tage-Variante",
        "Die Dörfer San Juan de Chuccho, Cosñirhua und Malata",
        "Nacht in der Oase Sangalle",
      ],
      stops: [
        "Abfahrt von Arequipa ins Colca-Tal.",
        "Halt am Kondor-Aussichtspunkt.",
        "Abstieg zu Fuß und erste Nacht im Dorf.",
        "Wanderung zwischen den Dörfern am Canyongrund.",
        "Ankunft in der Oase und zweite Nacht.",
        "Aufstieg zu Fuß bis ins Dorf.",
        "Rückfahrt nach Arequipa.",
      ],
    },
    chachani: {
      name: "Besteigung des Chachani",
      summary:
        "Deine Chance auf einen Sechstausender in 2 Tagen und 1 Nacht, mit Hochgebirgsführer und Basislager auf 5.200 m. Gute Kondition und vorherige Akklimatisierung sind Voraussetzung.",
      highlights: [
        "Gipfel über 6.000 m",
        "Zertifizierter Hochgebirgsführer",
        "Basislager auf 5.200 m, Campingausrüstung inklusive",
        "Sicherheitsbesprechung einige Tage vorher",
      ],
      stops: [
        "Treffpunkt oder Abholung am Hotel in der Altstadt. Wir prüfen, ob alle die passende Ausrüstung haben.",
        "Abfahrt von Arequipa im 4x4 bis auf 5.000 m.",
        "Etwa 2 Stunden Aufstieg zum Basislager.",
        "Abendessen inklusive und Ruhezeit.",
        "Heißer Kokatee mit Sandwich, dann Aufbruch zum Gipfel mit Snacks und Wasser.",
        "Etwa 6 Stunden Aufstieg in langsamem, gleichmäßigem Tempo bis zum Gipfel.",
        "Abstieg zum Basislager.",
        "Ungefähre Ankunft in der Stadt.",
      ],
    },
    misti: {
      name: "Besteigung des Misti in 2 Tagen",
      summary:
        "Der Gipfel des Hausvulkans von Arequipa auf 5.825 m in zwei Tagen: Basislager auf 4.600 m und Gipfelaufstieg vor Sonnenaufgang. Anspruchsvolle Route.",
      highlights: [
        "Gipfelkreuz auf 5.825 m",
        "Wenn die Zeit reicht, Abstieg in den Krater oder Gang am Kraterrand",
        "Zertifizierter englischsprachiger Guide",
        "Campingausrüstung und Verpflegung am Berg inklusive",
      ],
      stops: [
        "Abholung an deinem Hotel und Fahrt im 4x4 zum Fuß des Vulkans.",
        "Höchster Punkt für Fahrzeuge und Beginn des Aufstiegs auf sandigem Pfad.",
        "Ankunft im Basislager, kräftigendes Abendessen, Zeltaufbau und Ruhe.",
        "Frühes Frühstück und Beginn des Gipfelaufstiegs. In der Schneesaison mit Steigeisen und Eispickel.",
        "Gipfelkreuz, Fotos und, wenn die Zeit reicht, Besuch des Kraters.",
        "Abstieg zum Lager, Zusammenpacken und Abstieg zum Fahrzeug.",
        "Rückfahrt nach Arequipa.",
      ],
    },
    escalada: {
      name: "Klettern in Arequipa",
      summary:
        "Ein Vormittag Felsklettern am Ufer des Río Chili im Chilina-Tal. Für Einsteiger und Erfahrene, mit Kletterlehrer und kompletter Ausrüstung.",
      highlights: [
        "Sektor Charcani: Wände von 10 bis 25 m Höhe",
        "Routen von leicht (5+) bis mittel/fortgeschritten (8a)",
        "Kleine Gruppen mit maximal 4 Personen",
        "Tägliche Abfahrt um 10:00 Uhr",
      ],
      stops: [
        "Abholung an deinem Hotel.",
        "Abfahrt ins Tal und Halt mit Blick auf den Río Chili, die drei Vulkane und die Felder.",
        "Einführung, Training und Klettern.",
        "Ende des Kletterns und Rückfahrt.",
        "Ankunft im Stadtzentrum.",
      ],
    },
    pillones: {
      name: "Wasserfall von Pillones und Steinwald von Puruña",
      summary:
        "Ein Tag auf dem Altiplano: Geisterdorf Pampa de Arrieros, Vikunjas, der Steinwald von Puruña und der Wasserfall von Pillones. Rückkehr um 16:00 Uhr.",
      highlights: [
        "Steinwald von Puruña: von Erosion geformte Ignimbrit-Säulen",
        "Wasserfall von Pillones, mit freier Zeit zum Hinabsteigen und Fotografieren",
        "Alter Bahnhof von Pampa de Arrieros",
        "Vikunja-Beobachtung im Nationalreservat",
      ],
      stops: [
        "Abholung an zentralen Hotels oder Treffpunkt an der Plaza de Armas (06:00–06:20 Uhr). Abfahrt über die Yura-Straße.",
        "Geisterdorf und alter Bahnhof.",
        "Vikunja-Beobachtung.",
        "Halt für einen Inka-Tee und zur Akklimatisierung. Das Frühstück wird separat bezahlt.",
        "Etwa 1 Stunde Wanderung zwischen natürlichen Säulen aus Vulkangestein.",
        "Vom Wasser geformte Felsen und freie Zeit am Wasserfall.",
        "Mittagspause.",
        "Ankunft in Arequipa.",
      ],
    },
    sillar: {
      name: "Sillar-Route",
      summary:
        "Die Steinbrüche des weißen Vulkangesteins, aus dem Arequipa gebaut wurde, und die Schlucht von Culebrillas. Ablauf und Preis werden noch bestätigt.",
      highlights: [
        "Sillar-Steinbrüche von Añashuayco",
        "Schlucht von Culebrillas, ein enger Canyon aus Sillar",
        "Kurzer Ausflug ab der Stadt",
      ],
      stops: [
        "Abfahrt von Arequipa.",
        "Besuch der Sillar-Steinbrüche.",
        "Kurze Wanderung durch die Schlucht.",
        "Rückfahrt in die Stadt.",
      ],
    },
    rafting: {
      name: "Rafting im Chilina-Tal",
      summary:
        "Rafting auf dem Río Chili, wenige Minuten vom Zentrum Arequipas entfernt. Ablauf, Voraussetzungen und Preis werden noch bestätigt.",
      highlights: [
        "Río Chili im Chilina-Tal",
        "Halbtägige Aktivität nahe der Stadt",
        "Sicherheitsausrüstung und Einweisung vorab",
      ],
      stops: [
        "Abfahrt von Arequipa.",
        "Sicherheitseinweisung und Ausgabe der Ausrüstung.",
        "Raftingfahrt auf dem Fluss.",
        "Rückfahrt in die Stadt.",
      ],
    },
  },
  destinations: {
    salinas: {
      name: "Salinas-Lagune",
      title: "Salinas-Lagune: der Salzsee in der Höhe bei Arequipa",
      intro:
        "Die Salinas-Lagune ist ein Salzsee auf 4.300 m, rund 60 km von Arequipa entfernt, im Nationalreservat Salinas y Aguada Blanca. Man besucht sie an einem Vormittag, und sie verändert sich stark mit der Jahreszeit.",
      sections: [
        {
          h: "Warum hinfahren",
          p: "Es ist einer der wenigen Orte nahe Arequipa, an denen eine einzige Landschaft einen Salzsee, drei Vulkane (Misti, Pichu Pichu und Ubinas) und die Tierwelt des Altiplano vereint: Vikunjas, Lamas, Alpakas und je nach Jahreszeit Flamingos.",
        },
        {
          h: "Anreise",
          p: "Die Touren starten sehr früh in Arequipa. Die Fahrt dauert etwa 2 Std. 30 Min. pro Strecke, teils auf Schotterpisten – deshalb mit touristischem Transport oder 4x4 und Guide.",
        },
        {
          h: "Beste Reisezeit, Wetter und Höhe",
          p: "Etwa von Januar bis März gibt es meist mehr Wasser und mehr Flamingos. Im restlichen Jahr dominiert die Salzkruste. Bei Sonnenaufgang kann es unter 0 °C kalt sein, mittags ist die Sonne sehr stark. Du steigst in wenigen Stunden von 2.335 m auf über 4.300 m.",
        },
        {
          h: "Was es zu sehen gibt",
          p: "Das Ufer der Lagune, den Aussichtspunkt Cacawasi mit Panoramablick auf den Salzsee und die umliegenden Vulkane. An der Lagune leben drei Flamingoarten: James-, Anden- und Chileflamingo.",
        },
        {
          h: "Was du mitbringen solltest",
          p: "Kleidung im Zwiebelprinzip, Sonnencreme mit hohem Schutzfaktor, Lippenbalsam, polarisierte Sonnenbrille (das Salz blendet stark), Wasser und deine persönlichen Medikamente.",
        },
        {
          h: "Häufige Fehler",
          p: "Am Ankunftstag in Arequipa fahren, am Vorabend schwer essen, die Sonnenbrille vergessen und Flamingos fest erwarten. Beobachtungen hängen von der Natur ab.",
        },
      ],
      faq: [
        {
          q: "Gibt es immer Flamingos?",
          a: "Nein. Das hängt von Jahreszeit und Wasserstand ab. In der Regenzeit sind die Chancen höher.",
        },
        {
          q: "Wie viel wird gelaufen?",
          a: "Wenig und auf ebenem Gelände: ein Spaziergang am Ufer und eine kurze Wanderung am Aussichtspunkt. Anstrengend ist die Höhe, nicht die Strecke.",
        },
        {
          q: "Kostet der Besuch Eintritt?",
          a: "Ja, der Eintritt kostet S/ 6 und wird separat bezahlt.",
        },
      ],
    },
    colca: {
      name: "Colca-Canyon",
      title: "Colca-Canyon: Kondore, Terrassen und Dörfer im Tal",
      intro:
        "Der Colca-Canyon ist einer der tiefsten Canyons der Welt. Ab Arequipa besuchst du ihn an einem Tag, in zwei Tagen ohne Trekking oder zu Fuß bis zum Canyongrund in zwei oder drei Tagen.",
      sections: [
        {
          h: "Warum hinfahren",
          p: "Wegen des Flugs der Andenkondore am Cruz del Cóndor, der bis heute bewirtschafteten vorinkaischen Terrassen, der Dörfer mit Kolonialkirchen und der Thermalquellen im Tal.",
        },
        {
          h: "Anreise",
          p: "Die Touren verlassen Arequipa über die Yura-Straße und durchqueren das Nationalreservat Salinas y Aguada Blanca. Die Tagestour startet zwischen 03:00 und 03:30 Uhr, die Zweitagestour zwischen 07:30 und 08:00 Uhr.",
        },
        {
          h: "Beste Reisezeit, Wetter und Höhe",
          p: "Die Straße führt über den Vulkan-Aussichtspunkt Patapampa auf 4.910 m, bevor es ins Tal hinabgeht. Die Nächte sind das ganze Jahr über kalt, tagsüber ist die Sonne stark.",
        },
        {
          h: "Was es zu sehen gibt",
          p: "Cruz del Cóndor, die Aussichtspunkte Antahuilque, Huayrapunko und Peña Blanca, die Dörfer Chivay, Yanque und Maca sowie die Thermalquellen von La Calera oder Yanque.",
        },
        {
          h: "Was du mitbringen solltest",
          p: "Warme Kleidung, bequeme Schuhe, Hut, Sonnenbrille, Sonnencreme, Badekleidung für die Thermalquellen und Bargeld in Soles für das Touristenticket und nicht inbegriffene Mahlzeiten.",
        },
        {
          h: "Häufige Fehler",
          p: "Kein Bargeld für das Touristenticket dabeihaben (S/ 70 allgemein, S/ 40 Lateinamerikaner, S/ 20 Peruaner), die Kälte vor Sonnenaufgang unterschätzen und ein Trekking ohne Akklimatisierung wählen.",
        },
      ],
      faq: [
        {
          q: "Reicht ein Tag?",
          a: "Für Cruz del Cóndor und die wichtigsten Aussichtspunkte ja, aber der Tag beginnt um 03:00 Uhr. Mit zwei Tagen ist das Tempo entspannter.",
        },
        {
          q: "Ist das Touristenticket inbegriffen?",
          a: "Nein. Es wird separat in bar bezahlt: S/ 70 allgemeiner Tarif, S/ 40 Lateinamerikaner und S/ 20 Peruaner.",
        },
        {
          q: "Sieht man immer Kondore?",
          a: "Das lässt sich nicht garantieren. Am Cruz del Cóndor kreisen sie üblicherweise, aber es hängt von Wetter und Tag ab.",
        },
      ],
    },
  },
  guides: {
    "salinas-guia": {
      title: "Salinas-Lagune: Sehenswertes, beste Reisezeit und Besuch",
      summary:
        "Die Salinas-Lagune ist ein Salzsee auf 4.300 m, rund 60 km von Arequipa entfernt. Man besucht sie an einem Vormittag mit einer Tour. Von Januar bis März hat sie meist mehr Wasser und Flamingos; im restlichen Jahr prägt die Salzkruste das Bild.",
      sections: [
        {
          h: "Was es zu sehen gibt",
          p: "Das Ufer der Lagune, den Aussichtspunkt Cacawasi und die Vulkane Misti, Pichu Pichu und Ubinas. Unterwegs begegnet man oft Vikunjas, Lamas und Alpakas.",
        },
        {
          h: "Beste Reisezeit",
          p: "Es gibt keine schlechte Jahreszeit, sondern zwei verschiedene Landschaften: Lagune mit Wasser und Vögeln in der Regenzeit, weißer Salzsee unter klarem Himmel in der Trockenzeit.",
        },
        {
          h: "So besuchst du sie",
          p: "Man fährt sehr früh los, um dem starken Nachmittagswind zu entgehen. Die Fahrt dauert etwa 2 Std. 30 Min. pro Strecke. Nimm warme Kleidung, Sonnenschutz und Wasser mit.",
        },
      ],
    },
    flamencos: {
      title: "Wann kann man in Arequipa Flamingos sehen?",
      summary:
        "Die besten Chancen auf Flamingos nahe Arequipa hast du an der Salinas-Lagune in der Regenzeit, etwa von Januar bis März, wenn mehr Wasser da ist. Eine Garantie gibt es nie.",
      sections: [
        {
          h: "Welche Arten es gibt",
          p: "An der Lagune lassen sich drei Flamingoarten beobachten, vor Ort Parihuanas genannt: James-, Anden- und Chileflamingo. Sie kommen zum Fressen und Brüten.",
        },
        {
          h: "Wovon es abhängt",
          p: "Vom Wasserstand, von der Jahreszeit und von den Bedingungen des Tages. In der Trockenzeit sind es oft weniger Vögel, oder sie halten sich weiter vom Ufer entfernt auf.",
        },
        {
          h: "So beobachtest du sie richtig",
          p: "Halte Abstand, verfolge sie nicht für ein Foto und folge den Hinweisen deines Guides. Ein Fernglas oder Teleobjektiv hilft mehr als Nähe.",
        },
      ],
    },
    "mal-de-altura": {
      title: "Höhenkrankheit in Arequipa: so akklimatisierst du dich",
      summary:
        "Arequipa liegt auf 2.335 m, und viele Touren steigen in wenigen Stunden auf über 4.300 m. Am meisten hilft: vorher mindestens einen Tag in der Stadt verbringen, viel trinken, leicht essen und langsam gehen. Bei gesundheitlichen Einschränkungen frag deinen Arzt.",
      sections: [
        {
          h: "Welche Höhen die Touren erreichen",
          p: "Salinas-Lagune: 4.300 m. Vulkan-Aussichtspunkt auf dem Weg zum Colca: 4.910 m. Gipfel des Misti: 5.825 m. Der Chachani ist über 6.000 m hoch.",
        },
        {
          h: "Vor der Tour",
          p: "Vermeide schweres Abendessen und Alkohol am Vorabend, schlaf gut und trink Wasser. Viele trinken vor der Abfahrt Kokatee. Nimm deine üblichen Medikamente mit.",
        },
        {
          h: "Während der Tour",
          p: "Geh langsam, halte dich warm und sag deinem Guide Bescheid bei starken Kopfschmerzen, Übelkeit oder Schwindel. Dieser Ratgeber dient der Information und ersetzt keinen ärztlichen Rat.",
        },
      ],
    },
    "salinas-duracion": {
      title: "Wie lange dauert die Tour zur Salinas-Lagune und was ist inbegriffen?",
      summary:
        "Die Salinas-Tour mit Frühstück zwischen Lamas und Alpakas dauert einen Vormittag: Abholung zwischen 05:30 und 05:45 Uhr, Rückkehr nach Arequipa um 13:00 Uhr. Sie kostet S/ 90 pro Person und umfasst touristischen Transport und einen professionellen Guide.",
      sections: [
        {
          h: "So verteilt sich die Zeit",
          p: "Etwa 2 Std. 30 Min. Fahrt pro Strecke. Vor Ort: Frühstückspause, Spaziergang an der Lagune und Aussichtspunkt Cacawasi.",
        },
        {
          h: "Was inbegriffen ist und was nicht",
          p: "Inbegriffen sind touristischer Transport und professioneller Guide. Nicht inbegriffen sind das Frühstück und der Eintritt (S/ 6).",
        },
        {
          h: "Warum so früh",
          p: "Um den Salzsee in Ruhe zu erleben und dem starken Wind zu entgehen, der meist am Nachmittag aufkommt.",
        },
      ],
    },
    "colca-dias": {
      title: "Colca-Canyon in 1, 2 oder 3 Tagen: so wählst du",
      summary:
        "An 1 Tag siehst du Cruz del Cóndor und die Aussichtspunkte, startest aber um 03:00 Uhr. In 2 Tagen ohne Trekking ist das Tempo ruhiger und du übernachtest in Chivay. Die Treks über 2 oder 3 Tage führen zu Fuß auf den Canyongrund.",
      sections: [
        {
          h: "1 Tag",
          p: "Tagestour (S/ 90) oder Tageswanderung (S/ 135) mit zusätzlichen 5,3 km zu Fuß im Canyon. Abfahrt um 03:00 Uhr, Rückkehr zwischen 17:30 und 18:00 Uhr.",
        },
        {
          h: "2 Tage ohne Trekking",
          p: "Die klassische Tour (S/ 200) startet um 07:30 Uhr, umfasst Unterkunft und Frühstück und lässt den Nachmittag in Chivay frei für die Thermalquellen.",
        },
        {
          h: "Trek über 2 oder 3 Tage",
          p: "Für alle, die bis zur Oase Sangalle wandern möchten. Die 3-Tage-Variante verteilt die Anstrengung auf kürzere Etappen. Frag uns nach den aktuellen Angaben.",
        },
      ],
    },
    "sillar-guia": {
      title: "Sillar-Route: Sehenswertes und Vorbereitung",
      summary:
        "Die Sillar-Route führt zu den Steinbrüchen des weißen Vulkangesteins, aus dem die Altstadt von Arequipa gebaut wurde, und in die Schlucht von Culebrillas. Ein kurzer Ausflug nahe der Stadt.",
      sections: [
        {
          h: "Was Sillar ist",
          p: "Ein helles, leichtes Vulkangestein. Ihm verdankt Arequipa den Beinamen „Weiße Stadt“.",
        },
        {
          h: "Was es zu sehen gibt",
          p: "Die Steinbrüche von Añashuayco, wo man den Steinmetzen bei der Arbeit zusieht, und die Schlucht von Culebrillas, einen engen Canyon mit Wänden aus Sillar.",
        },
        {
          h: "So bereitest du dich vor",
          p: "Wenig Schatten und viel Blendung: Nimm Hut, Sonnenbrille, Sonnencreme, Wasser und geschlossene Schuhe mit.",
        },
      ],
    },
    "que-llevar": {
      title: "Packliste für eine Höhentour in Arequipa",
      summary:
        "Für eine Höhentour brauchst du Kleidung im Zwiebelprinzip, Sonnencreme mit hohem Schutzfaktor, Sonnenbrille, Hut, bequeme Schuhe, Wasser, Bargeld in Soles und deine persönlichen Medikamente. Morgens ist es sehr kalt, mittags sehr sonnig.",
      sections: [
        {
          h: "Kleidung",
          p: "Thermoschicht, warme Jacke und Windschutz. Bei Abfahrten vor Sonnenaufgang kann die Temperatur unter 0 °C fallen.",
        },
        {
          h: "Sonne",
          p: "Sonnencreme, Lippenbalsam und Sonnenbrille, am besten polarisiert: Salzsee und Schnee blenden stark.",
        },
        {
          h: "Geld und Extras",
          p: "Bargeld in Soles für Eintritte, das Colca-Touristenticket und nicht inbegriffene Mahlzeiten. Badekleidung, wenn deine Tour an Thermalquellen hält.",
        },
      ],
    },
    "salinas-o-colca": {
      title: "Salinas-Lagune oder Colca-Canyon: was wählen?",
      summary:
        "Wähle Salinas, wenn du einen Vormittag hast und Salzsee, Vulkane und Tiere des Altiplano suchst. Wähle den Colca, wenn du mindestens einen ganzen Tag hast und Kondore, Terrassen und Dörfer sehen möchtest. Wenn möglich, mach beides an verschiedenen Tagen.",
      sections: [
        {
          h: "Zeit",
          p: "Salinas: 05:30 bis 13:00 Uhr. Colca an einem Tag: 03:00 bis 17:30–18:00 Uhr. Colca klassisch: 2 Tage und 1 Nacht.",
        },
        {
          h: "Höhe und Anstrengung",
          p: "Salinas erreicht 4.300 m mit kurzen Spaziergängen. Der Weg zum Colca führt über 4.910 m; die Anstrengung hängt davon ab, ob du eine Fahrzeugtour oder eine Wanderung wählst.",
        },
        {
          h: "Preis",
          p: "Salinas mit Frühstück zwischen Lamas: S/ 90. Colca-Tagestour: S/ 90. Tageswanderung: S/ 135. Colca 2 Tage: S/ 200. Eintritte und nicht inbegriffene Mahlzeiten werden separat bezahlt.",
        },
      ],
    },
  },
  faq: [
    {
      cat: "Höhe und Gesundheit",
      q: "Ist die Höhe gefährlich?",
      a: "Die meisten Touren führen über 4.000 m. Akklimatisiere dich mindestens einen Tag in Arequipa, trink viel und sag deinem Guide Bescheid, wenn du dich unwohl fühlst. Bei gesundheitlichen Einschränkungen frag vor der Buchung deinen Arzt.",
    },
    {
      cat: "Jahreszeit und Tierwelt",
      q: "Was, wenn keine Flamingos oder Kondore da sind?",
      a: "Beobachtungen hängen von der Jahreszeit und den Bedingungen des Tages ab und lassen sich nicht garantieren. Die Tour findet wie geplant statt.",
    },
    {
      cat: "Leistungen",
      q: "Was ist inbegriffen und was zahle ich extra?",
      a: "Jede Tourseite listet auf, was inbegriffen ist und was nicht, mit dem Preis für Eintritte und Mahlzeiten, sofern wir ihn kennen.",
    },
    {
      cat: "Stornierung und Änderungen",
      q: "Kann ich stornieren oder das Datum ändern?",
      a: "Die Buchung wird mit der vollständigen Zahlung im Voraus bestätigt. Kurzfristige Stornierungen und Nichterscheinen werden nicht erstattet. Für Änderungen schreib uns so früh wie möglich.",
    },
    {
      cat: "Wetter",
      q: "Was passiert bei Regen?",
      a: "Wenn Wetter oder Straßenzustand einen sicheren Ablauf verhindern, kann sich die Reihenfolge der Stationen ändern. Wir informieren dich über den von dir angegebenen Kanal.",
    },
    {
      cat: "Abholung",
      q: "Holt ihr mich am Hotel ab?",
      a: "Wir holen an Hotels in der Altstadt von Arequipa ab. Wohnst du außerhalb des Zentrums, vereinbaren wir einen Treffpunkt.",
    },
    {
      cat: "Sprachen",
      q: "Welche Sprache spricht der Guide?",
      a: "Das hängt von der Tour ab: Jede Tourseite nennt die bestätigten Sprachen. Dass diese Website in deiner Sprache ist, bedeutet nicht, dass ein Guide sie spricht; nenn uns deinen Wunsch in der Anfrage.",
    },
    {
      cat: "Gruppengröße",
      q: "Sind die Gruppen klein?",
      a: "Die maximale Gruppengröße steht auf jeder Tourseite, sobald sie bestätigt ist. Beim Klettern sind es zum Beispiel höchstens 4 Personen.",
    },
    {
      cat: "Kinder",
      q: "Können Kinder mitkommen?",
      a: "Das hängt von Tour und Höhe ab. Nenn uns das Alter in der Anfrage, wir sagen dir, welche Option passt. Die Besteigungen von Misti und Chachani sind für Kinder nicht geeignet.",
    },
    {
      cat: "Zahlung",
      q: "Wie bezahle ich?",
      a: "Die Preise gelten in Soles (PEN) pro Person. Mit der Bestätigung der Verfügbarkeit nennen wir dir die Zahlungsarten. Auf dieser Website fragen wir keine Zahlungsdaten ab.",
    },
    {
      cat: "Barrierefreiheit",
      q: "Sind die Touren für Menschen mit eingeschränkter Mobilität geeignet?",
      a: "Mehrere Routen führen über unebenes Gelände in großer Höhe. Schildere uns deine Situation in der Anfrage, wir sagen dir ehrlich, was möglich ist.",
    },
    {
      cat: "Gepäck",
      q: "Kann ich Gepäck mitnehmen?",
      a: "Auf Tagestouren nur einen kleinen Tagesrucksack. Auf Zweitagestouren leichtes Gepäck.",
    },
    {
      cat: "Essen",
      q: "Gibt es Optionen für besondere Ernährungsweisen?",
      a: "Schreib es in die Anmerkungen deiner Anfrage. Nicht inbegriffene Mahlzeiten wählst du in Restaurants entlang der Route.",
    },
    {
      cat: "Verantwortungsvolles Verhalten",
      q: "Welche Regeln gelten im Reservat?",
      a: "Störe keine Tiere, bleib auf den Wegen, nimm deinen Müll wieder mit und respektiere Gemeinden und archäologische Stätten.",
    },
  ],
  legal: {
    terminos: {
      title: "Allgemeine Geschäftsbedingungen",
      paras: [
        "Colca Aventuras organisiert Ausflüge in Arequipa, zur Salinas-Lagune und in den Colca-Canyon. Mit einer Buchungsanfrage akzeptierst du diese Bedingungen.",
        "Das Absenden des Formulars ist eine Anfrage, keine Buchung. Die Buchung ist bestätigt, sobald wir die Verfügbarkeit bestätigt haben und die vollständige Zahlung im Voraus erfolgt ist.",
        "Die Preise gelten in peruanischen Soles (PEN) pro Person. Nicht inbegriffene Eintritte, Mahlzeiten und Aktivitäten stehen bei jeder Tour und werden separat bezahlt.",
        "Die Zeiten sind ungefähre Angaben. Die Reihenfolge der Stationen kann sich wegen Wetter, Verkehr oder Sicherheit ändern. Tierbeobachtungen sind nicht garantiert.",
        "Jede teilnehmende Person ist dafür verantwortlich, uns über ihren Gesundheitszustand zu informieren und die auf der Tourseite genannte Ausrüstung mitzubringen.",
        "Dieser Text wird noch rechtlich geprüft. Firmenname und Steuernummer (RUC): werden noch bestätigt.",
      ],
    },
    cancelacion: {
      title: "Stornierung und Änderungen",
      paras: [
        "Zur Bestätigung jeder Buchung ist die vollständige Zahlung im Voraus erforderlich.",
        "Sobald die Tour bezahlt ist, ist die Buchung bestätigt.",
        "Kurzfristige Stornierungen und Nichterscheinen werden nicht erstattet.",
        "Wenn du das Datum ändern musst, schreib uns so früh wie möglich per WhatsApp oder E-Mail, wir prüfen die Verfügbarkeit.",
        "Können wir eine Tour wegen Wetter oder Sicherheit nicht durchführen, melden wir uns, um eine Alternative zu vereinbaren.",
      ],
    },
    privacidad: {
      title: "Datenschutzerklärung",
      paras: [
        "Verantwortlich: Colca Aventuras, Bayoneta 102, San Lázaro, Arequipa, Peru. Kontakt: lonkohostel@gmail.com.",
        "Erhobene Daten: die Angaben aus dem Buchungs- und dem Kontaktformular (Name, E-Mail, Telefon, Tour, Datum, Reisende, Hotel und Anmerkungen).",
        "Zweck: deine Anfrage zu beantworten und deine Buchung zu verwalten. Rechtsgrundlage: deine Einwilligung, die wir beim Absenden des Formulars festhalten.",
        "Wir verkaufen deine Daten nicht und nutzen sie nicht für Werbung. Wir speichern sie so lange, wie es für deine Anfrage und gesetzliche Pflichten nötig ist.",
        "Du kannst Auskunft, Berichtigung oder Löschung deiner Daten verlangen, indem du an die genannte E-Mail-Adresse schreibst.",
        "Dieser Text wird noch rechtlich geprüft.",
      ],
    },
    cookies: {
      title: "Cookie-Richtlinie",
      paras: [
        "Diese Website verwendet keine Werbe- oder Tracking-Cookies.",
        "Sie nutzt nur die technischen Mittel, die für den Betrieb der Seite unbedingt nötig sind. Deshalb zeigen wir kein Cookie-Banner.",
        "Sollten wir künftig Analyse-Tools oder Dienste Dritter mit nicht notwendigen Cookies einsetzen, holen wir vorher deine Einwilligung ein.",
      ],
    },
    reclamaciones: {
      title: "Beschwerdebuch",
      paras: [
        "Wenn du eine Beschwerde zu unseren Leistungen einreichen möchtest, schreib an lonkohostel@gmail.com oder per WhatsApp an +51 971 518 033 und nenne deinen Namen, das Datum der Tour und was passiert ist.",
        "Du kannst sie auch persönlich in unserem Büro einreichen: Bayoneta 102, San Lázaro, Arequipa.",
        "Das offizielle Formular des Libro de Reclamaciones steht hier bereit, sobald Firmenname und Steuernummer (RUC) des Unternehmens bestätigt sind.",
      ],
    },
    accesibilidad: {
      title: "Erklärung zur Barrierefreiheit",
      paras: [
        "Wir möchten, dass alle diese Website nutzen können. Unser Ziel ist die Einhaltung der WCAG 2.2, Stufe AA.",
        "Die Seite lässt sich per Tastatur bedienen, bietet Alternativtexte für Bilder, respektiert die Einstellung für reduzierte Bewegung und hält ausreichenden Kontrast ein.",
        "Wenn du auf eine Barriere stößt, schreib an lonkohostel@gmail.com und nenne die Seite und dein Gerät. Wir kümmern uns darum.",
      ],
    },
  },
  about: {
    intro:
      "Colca Aventuras ist ein lokaler Veranstalter in Arequipa. Wir organisieren Ausflüge zur Salinas-Lagune, in den Colca-Canyon und auf die Abenteuerrouten der Region – und sind überzeugt, dass man eine Tour am besten verkauft, indem man sie klar erklärt.",
    sections: [
      {
        h: "So arbeiten wir",
        p: "Jede Tour zeigt Abfahrts- und Rückkehrzeit, Höhe, Leistungen und was separat bezahlt wird. Ist eine Angabe noch nicht bestätigt, sagen wir das, statt sie zu erfinden.",
      },
      {
        h: "Wo du uns findest",
        p: "Unser Büro liegt in der Bayoneta 102 im Viertel San Lázaro, mitten in der Altstadt von Arequipa, 10–15 Gehminuten von der Plaza de Armas. Wir sind rund um die Uhr erreichbar.",
      },
      {
        h: "Verantwortungsvoller Tourismus",
        p: "Wir füttern und stören keine Wildtiere, bleiben auf den Wegen, hinterlassen keinen Müll und respektieren die Gemeinden, ihr Eigentum und archäologische Stätten.",
      },
      {
        h: "Team, Lizenzen und rechtliche Angaben",
        p: "Wir bereiten diesen Abschnitt mit den Namen unserer Guides und Fahrer sowie mit Firmenname, Steuernummer (RUC) und Lizenzen vor. Wir veröffentlichen ihn, sobald alles geprüft ist.",
      },
    ],
  },
};
export default content;

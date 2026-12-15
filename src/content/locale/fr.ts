import type { LocaleContent } from "../types";

const content: LocaleContent = {
  meta: {
    home: {
      title: "Colca Aventuras | Excursions à Arequipa, Salinas et Colca",
      description:
        "Excursions à la lagune de Salinas, au canyon de Colca et sur les volcans d'Arequipa. Horaires, altitudes et prix clairs. Demandez votre réservation en direct.",
    },
    tours: {
      title: "Excursions à Arequipa, Salinas et Colca | Colca Aventuras",
      description:
        "Comparez les 13 tours de Colca Aventuras par durée, altitude et prix en soles : lagune de Salinas, canyon de Colca, Misti, Chachani et plus.",
    },
    guides: {
      title: "Guides de voyage Arequipa et Colca | Colca Aventuras",
      description:
        "Guides pratiques sur la lagune de Salinas, le canyon de Colca, le mal des montagnes et l'équipement pour une excursion en altitude à Arequipa.",
    },
    gallery: {
      title: "Galerie Salinas, Colca et Arequipa | Colca Aventuras",
      description:
        "Paysages de la lagune de Salinas, du canyon de Colca, des volcans et des itinéraires d'aventure d'Arequipa, classés par destination.",
    },
    about: {
      title: "À propos : opérateur local à Arequipa | Colca Aventuras",
      description:
        "Nous sommes un opérateur local d'Arequipa. Découvrez où nous sommes, notre façon de travailler et notre engagement pour une information honnête.",
    },
    reviews: {
      title: "Avis de voyageurs | Colca Aventuras",
      description:
        "Nous ne publions que de vrais avis de voyageurs, avec leur source et leur date. Découvrez comment nous recueillons les avis sur nos tours.",
    },
    faq: {
      title: "Questions fréquentes sur nos tours | Colca Aventuras",
      description:
        "Altitude, saison, prestations incluses, annulations, prise en charge, langues du guide, enfants et paiements : des réponses claires avant de réserver.",
    },
    contact: {
      title: "Contact et adresse à Arequipa | Colca Aventuras",
      description:
        "Écrivez-nous sur WhatsApp ou par e-mail, ou passez nous voir Bayoneta 102, San Lázaro, Arequipa. Nous répondons 24 h/24.",
    },
    book: {
      title: "Demander une réservation | Colca Aventuras",
      description:
        "Envoyez votre demande : tour, date, voyageurs et hôtel. Nous confirmons la disponibilité et les étapes suivantes.",
    },
    thanks: {
      title: "Demande reçue | Colca Aventuras",
      description:
        "Nous avons bien reçu votre demande de réservation. Nous vous écrirons pour confirmer la disponibilité.",
    },
  },
  salinas: {
    intro:
      "À 4 300 m et à environ 60 km d'Arequipa, dans la Réserve nationale Salinas y Aguada Blanca, la lagune de Salinas est un salar d'altitude. Avec les pluies de janvier à mars, il y a généralement plus d'eau et davantage de flamants ; en saison sèche, la croûte de sel et les reflets du ciel prennent le dessus.",
    moments: [
      {
        title: "Petit-déjeuner andin",
        text: "Produits locaux, vue sur le Misti et le Pichu Pichu, lamas et alpagas à proximité. Une pause tranquille avant de monter sur l'altiplano ; le lieu exact du petit-déjeuner est confirmé à chaque départ.",
      },
      {
        title: "La lagune change",
        text: "La marche le long de la rive est facile. La présence des flamants dépend de la saison et du niveau d'eau ; quand ils sont absents, le paysage reste le véritable protagoniste.",
      },
      {
        title: "Volcans et faune",
        text: "Le Misti, le Pichu Pichu et l'Ubinas encadrent le parcours. En chemin, on peut voir des vigognes, des alpagas, des lamas et des viscaches. Nous voyageons en 4x4, en groupes de six personnes maximum.",
      },
    ],
    rainy: "Plus d'eau et davantage de chances de voir des flamants. La lagune devient un miroir.",
    dry: "Croûte de sel, ciel dégagé et larges vues sur les volcans.",
  },
  tours: {
    "salinas-4x4": {
      name: "Lagune de Salinas en 4x4",
      summary:
        "Un salar d'altitude à 4 300 m, avec petit-déjeuner andin, mirador de Cacawasi et marche le long de la rive, en 4x4 et en groupes de six personnes maximum.",
      highlights: [
        "Lagune de Salinas, dans la Réserve nationale Salinas y Aguada Blanca",
        "Vues sur le Misti, le Pichu Pichu et l'Ubinas",
        "Possibilité de voir flamants, vigognes, alpagas et viscaches, selon la saison",
        "Véhicule 4x4 et groupe de six personnes maximum",
      ],
      stops: [
        "Prise en charge à votre hôtel et départ en 4x4 vers l'altiplano.",
        "Mirador sur le Misti et le Pichu Pichu, et petit-déjeuner andin.",
        "Marche facile, vue panoramique sur la lagune et observation de la faune.",
        "Marche le long de la rive, photos et observation des oiseaux selon la saison.",
        "Fin du tour en ville.",
      ],
    },
    "salinas-desayuno": {
      name: "Salinas : petit-déjeuner avec lamas et alpagas",
      summary:
        "Une matinée à la lagune de Salinas : petit-déjeuner parmi les lamas et les alpagas, marche sur le salar et mirador de Cacawasi. Départ tôt, retour à 13:00.",
      highlights: [
        "Halte petit-déjeuner entouré de lamas et d'alpagas, que vous pouvez nourrir",
        "Marche au bord de la lagune, où vivent trois espèces de flamants (parihuanas)",
        "Mirador de Cacawasi avec vue sur le salar et les volcans Pichu Pichu, Misti et Ubinas",
        "Départ matinal pour éviter le vent fort de l'après-midi",
      ],
      stops: [
        "Prise en charge entre 05:30 et 05:45 et trajet panoramique vers Salinas.",
        "Halte petit-déjeuner local parmi les lamas et les alpagas. Le petit-déjeuner se règle à part.",
        "Promenade le long de la rive pour marcher, photographier la plaine blanche et chercher les flamants.",
        "Vue panoramique sur le salar et les volcans Pichu Pichu, Misti et Ubinas.",
        "Arrivée à Arequipa et fin du tour.",
      ],
    },
    "colca-full-day": {
      name: "Canyon de Colca en une journée",
      summary:
        "Le Colca en un jour : Cruz del Cóndor, terrasses d'Antahuilque, Maca, Yanque et le mirador des volcans à 4 910 m. Départ avant l'aube, retour en fin d'après-midi.",
      highlights: [
        "Mirador de la Cruz del Cóndor, lieu habituel de vol du condor des Andes",
        "Terrasses et mirador d'Antahuilque",
        "Villages de Maca et de Yanque, avec sources chaudes en option",
        "Mirador des volcans à Patapampa, à 4 910 m",
      ],
      stops: [
        "Prise en charge dans les hôtels du centre historique entre 03:00 et 03:30.",
        "Petit-déjeuner traditionnel de la vallée, inclus.",
        "Mirador pour observer le vol du condor des Andes et comprendre sa signification culturelle.",
        "Mirador et anciennes terrasses agricoles, expliqués par votre guide.",
        "Village et église coloniale de Maca.",
        "Village de Yanque et sources chaudes (en option, à régler à part).",
        "Mirador des volcans, point le plus haut du parcours.",
        "Traversée de la réserve, habitat des lamas, alpagas et vigognes.",
        "Arrivée à Arequipa entre 17:30 et 18:00.",
      ],
    },
    "colca-caminata": {
      name: "Randonnée d'une journée dans le canyon de Colca",
      summary:
        "Miradors, condors et une randonnée de 5,3 km dans le canyon, avec petit-déjeuner pique-nique et sources chaudes en option. Le tout en une journée depuis Arequipa.",
      highlights: [
        "Randonnée de 1 h 30 (5,3 km) avec vues plongeantes sur le canyon",
        "Cruz del Cóndor et mirador de Tapay pour observer les condors",
        "Offrande traditionnelle « pago a la Pachamama » au mirador La Bruja, à 4 900 m",
        "Dégustation de fruits locaux et de Colca sour",
      ],
      stops: [
        "Prise en charge à votre hôtel ou sur la place principale et trajet en véhicule privé.",
        "Offrande traditionnelle « pago a la Pachamama » au point le plus haut de l'itinéraire.",
        "Vue sur les terrasses pré-incas et la cordillère du Mismi, où l'Amazone prend sa source.",
        "Trajet vers la Cruz del Cóndor.",
        "Le mirador le plus connu du canyon ; nous y restons environ 15 minutes.",
        "Un autre mirador pour les condors et petit-déjeuner pique-nique face au canyon.",
        "Début de la randonnée : paysages profonds du canyon, condors et flore locale.",
        "Fin de la randonnée et trajet vers Yanque, avec dégustation de fruits locaux et de Colca sour.",
        "Sources chaudes à environ 39 °C (entrée non incluse).",
        "Déjeuner dans un restaurant de campagne (non inclus).",
        "Retour vers Arequipa.",
        "Arrivée au centre-ville.",
      ],
    },
    "colca-2d1n": {
      name: "Colca classique 2 jours / 1 nuit (sans trek)",
      summary:
        "La vallée du Colca à un rythme tranquille et sans longue marche : vigognes, mirador des volcans, nuit à Chivay et Cruz del Cóndor le lendemain.",
      highlights: [
        "Pampa Cañahuas et zones humides de Tocra, avec vigognes et oiseaux migrateurs",
        "Mirador des volcans à 4 910 m",
        "Après-midi libre à Chivay, avec les sources chaudes de La Calera en option (35–38 °C)",
        "Cruz del Cóndor et villages de Maca et de Yanque le deuxième jour",
      ],
      stops: [
        "Prise en charge dans les hôtels entre 07:30 et 08:00 et départ par la route de Yura.",
        "Partie de la réserve nationale, habitat des vigognes.",
        "Zones humides où l'on peut observer des oiseaux migrateurs, dont des flamants.",
        "Le point le plus haut du voyage, avec vue sur une grande partie de la cordillère occidentale.",
        "Arrivée vers midi et déjeuner libre (non inclus).",
        "Sources chaudes en option (non incluses) ou repos à l'hôtel. Le soir, dîner avec spectacle folklorique en option.",
        "Petit-déjeuner à l'hébergement, inclus.",
        "Mirador pour observer le vol des condors.",
        "Églises coloniales et miradors d'Antahuilque, Huayrapunko et Peña Blanca.",
        "Déjeuner en route (non inclus).",
        "Courte halte pour se dégourdir les jambes.",
        "Arrivée à Arequipa dans l'après-midi.",
      ],
    },
    "colca-trek-2d1n": {
      name: "Trek du canyon de Colca 2 jours / 1 nuit",
      summary:
        "Descendre à pied au fond du canyon, dormir à l'oasis de Sangalle et remonter le lendemain. Itinéraire et prix à confirmer.",
      highlights: [
        "Descente à pied au fond du canyon de Colca",
        "Nuit à l'oasis de Sangalle",
        "Montée vers Cabanaconde le deuxième jour",
      ],
      stops: [
        "Départ d'Arequipa vers la vallée du Colca.",
        "Arrêt au mirador des condors.",
        "Descente à pied vers le fond du canyon.",
        "Arrivée à l'oasis et nuit sur place.",
        "Montée à pied jusqu'au village.",
        "Retour à Arequipa.",
      ],
    },
    "colca-trek-3d2n": {
      name: "Trek du canyon de Colca 3 jours / 2 nuits",
      summary:
        "Le même canyon avec plus de temps : étapes plus courtes, villages du fond du canyon et une nuit à l'oasis de Sangalle. Itinéraire et prix à confirmer.",
      highlights: [
        "Étapes de marche plus courtes que dans la version en 2 jours",
        "Villages de San Juan de Chuccho, Cosñirhua et Malata",
        "Nuit à l'oasis de Sangalle",
      ],
      stops: [
        "Départ d'Arequipa vers la vallée du Colca.",
        "Arrêt au mirador des condors.",
        "Descente à pied et première nuit au village.",
        "Marche entre les villages du fond du canyon.",
        "Arrivée à l'oasis et deuxième nuit.",
        "Montée à pied jusqu'au village.",
        "Retour à Arequipa.",
      ],
    },
    chachani: {
      name: "Ascension du Chachani",
      summary:
        "L'occasion de gravir un sommet de plus de 6 000 m en 2 jours et 1 nuit, avec guide de haute montagne et camp de base à 5 200 m. Bonne condition physique et acclimatation préalable indispensables.",
      highlights: [
        "Sommet à plus de 6 000 m",
        "Guide de haute montagne certifié",
        "Camp de base à 5 200 m, matériel de camping inclus",
        "Briefing de sécurité programmé quelques jours avant",
      ],
      stops: [
        "Point de rendez-vous ou prise en charge à l'hôtel dans le centre historique. Nous vérifions que chacun dispose du matériel adapté.",
        "Départ d'Arequipa en 4x4 jusqu'à 5 000 m.",
        "Environ 2 heures de marche jusqu'au camp de base.",
        "Dîner inclus et repos.",
        "Maté de coca chaud avec un sandwich, puis départ vers le sommet avec en-cas et eau.",
        "Environ 6 heures d'ascension à un rythme lent et régulier jusqu'au sommet.",
        "Descente au camp de base.",
        "Arrivée approximative en ville.",
      ],
    },
    misti: {
      name: "Ascension du Misti en 2 jours",
      summary:
        "Le sommet du volcan d'Arequipa, à 5 825 m, en deux jours : camp de base à 4 600 m et départ pour le sommet avant l'aube. Itinéraire exigeant.",
      highlights: [
        "Croix du sommet à 5 825 m",
        "Si le temps le permet, descente dans le cratère ou marche sur son bord",
        "Guide certifié anglophone",
        "Matériel de camping et repas en montagne inclus",
      ],
      stops: [
        "Prise en charge à votre hôtel et trajet en 4x4 jusqu'au pied du volcan.",
        "Point le plus haut pour les véhicules et début de l'ascension sur un sentier de sable.",
        "Arrivée au camp de base, dîner énergétique, montage des tentes et repos.",
        "Petit-déjeuner matinal et début de l'ascension. En saison de neige, on utilise crampons et piolet.",
        "Croix du sommet, photos et, si le temps le permet, visite du cratère.",
        "Descente au camp, rangement du matériel et descente jusqu'au véhicule.",
        "Retour à Arequipa.",
      ],
    },
    escalada: {
      name: "Escalade à Arequipa",
      summary:
        "Une matinée d'escalade au bord du río Chili, dans la vallée de Chilina. Pour débutants comme pour grimpeurs confirmés, avec moniteur et équipement complet.",
      highlights: [
        "Secteur Charcani : parois de 10 à 25 m",
        "Voies du niveau débutant (5+) au niveau intermédiaire/avancé (8a)",
        "Petits groupes de 4 personnes maximum",
        "Départs tous les jours à 10:00",
      ],
      stops: [
        "Prise en charge à votre hôtel.",
        "Départ vers la vallée et arrêt avec vue sur le río Chili, les trois volcans et les cultures.",
        "Introduction, entraînement et escalade.",
        "Fin de l'escalade et retour.",
        "Arrivée au centre-ville.",
      ],
    },
    pillones: {
      name: "Cascade de Pillones et forêt de pierres de Puruña",
      summary:
        "Une journée sur l'altiplano : village fantôme de Pampa de Arrieros, vigognes, forêt de pierres de Puruña et cascade de Pillones. Retour à 16:00.",
      highlights: [
        "Forêt de pierres de Puruña : colonnes d'ignimbrite sculptées par l'érosion",
        "Cascade de Pillones, avec temps libre pour descendre et prendre des photos",
        "Ancienne gare de Pampa de Arrieros",
        "Observation des vigognes dans la réserve nationale",
      ],
      stops: [
        "Prise en charge dans les hôtels du centre ou rendez-vous sur la Plaza de Armas (06:00–06:20). Départ par la route de Yura.",
        "Village fantôme et ancienne gare.",
        "Observation des vigognes.",
        "Halte pour un maté inca et acclimatation. Le petit-déjeuner se règle à part.",
        "Environ 1 heure de marche entre des colonnes naturelles de roche volcanique.",
        "Roches façonnées par l'eau et temps libre près de la cascade.",
        "Halte déjeuner.",
        "Arrivée à Arequipa.",
      ],
    },
    sillar: {
      name: "Route du Sillar",
      summary:
        "Les carrières de la pierre volcanique blanche avec laquelle Arequipa a été bâtie, et le ravin de Culebrillas. Itinéraire et prix à confirmer.",
      highlights: [
        "Carrières de sillar d'Añashuayco",
        "Ravin de Culebrillas, un étroit canyon de sillar",
        "Courte excursion depuis la ville",
      ],
      stops: [
        "Départ d'Arequipa.",
        "Visite des carrières de sillar.",
        "Courte marche dans le ravin.",
        "Retour en ville.",
      ],
    },
    rafting: {
      name: "Rafting dans la vallée de Chilina",
      summary:
        "Descente en raft du río Chili, à quelques minutes du centre d'Arequipa. Itinéraire, conditions et prix à confirmer.",
      highlights: [
        "Río Chili, dans la vallée de Chilina",
        "Activité d'une demi-journée près de la ville",
        "Équipement de sécurité et briefing préalable",
      ],
      stops: [
        "Départ d'Arequipa.",
        "Briefing de sécurité et remise de l'équipement.",
        "Descente de la rivière en raft.",
        "Retour en ville.",
      ],
    },
  },
  destinations: {
    salinas: {
      name: "Lagune de Salinas",
      title: "Lagune de Salinas : le salar d'altitude d'Arequipa",
      intro:
        "La lagune de Salinas est un salar d'altitude à 4 300 m, à environ 60 km d'Arequipa, dans la Réserve nationale Salinas y Aguada Blanca. Elle se visite en une matinée et change beaucoup selon la saison.",
      sections: [
        {
          h: "Pourquoi la visiter",
          p: "C'est l'un des rares endroits proches d'Arequipa où un même paysage réunit un salar, trois volcans (Misti, Pichu Pichu et Ubinas) et la faune de l'altiplano : vigognes, lamas, alpagas et, selon la saison, flamants.",
        },
        {
          h: "Comment s'y rendre",
          p: "Les tours quittent Arequipa très tôt. Le trajet dure environ 2 h 30 par sens, en partie sur piste : on y va donc en transport touristique ou en 4x4, avec un guide.",
        },
        {
          h: "Meilleure saison, climat et altitude",
          p: "De janvier à mars environ, il y a généralement plus d'eau et plus de flamants. Le reste de l'année, la croûte de sel domine. À l'aube, la température peut descendre sous 0 °C et le soleil est très fort à midi. Vous passez de 2 335 m à plus de 4 300 m en quelques heures.",
        },
        {
          h: "Que voir",
          p: "La rive de la lagune, le mirador de Cacawasi et sa vue panoramique sur le salar, et les volcans qui l'entourent. Trois espèces de flamants vivent sur la lagune : le flamant de James, le flamant des Andes et le flamant du Chili.",
        },
        {
          h: "Que prendre",
          p: "Plusieurs couches de vêtements, crème solaire à indice élevé, baume à lèvres, lunettes de soleil polarisées (la réverbération du sel éblouit), eau et vos médicaments personnels.",
        },
        {
          h: "Erreurs fréquentes",
          p: "Y aller le jour de votre arrivée à Arequipa, dîner lourdement la veille, oublier les lunettes de soleil et s'attendre à voir des flamants à coup sûr. Les observations dépendent de la nature.",
        },
      ],
      faq: [
        {
          q: "Y a-t-il toujours des flamants ?",
          a: "Non. Leur présence dépend de la saison et du niveau d'eau. Les chances sont plus élevées en saison des pluies.",
        },
        {
          q: "Marche-t-on beaucoup ?",
          a: "Peu, et sur terrain plat : une promenade le long de la rive et une courte marche au mirador. La difficulté vient de l'altitude, pas de la distance.",
        },
        { q: "Y a-t-il un droit d'entrée ?", a: "Oui, l'entrée coûte S/ 6 et se règle à part." },
      ],
    },
    colca: {
      name: "Canyon de Colca",
      title: "Canyon de Colca : condors, terrasses et villages de la vallée",
      intro:
        "Le canyon de Colca est l'un des plus profonds du monde. Depuis Arequipa, on le visite en une journée, en deux jours sans trek, ou à pied jusqu'au fond du canyon en deux ou trois jours.",
      sections: [
        {
          h: "Pourquoi le visiter",
          p: "Pour le vol du condor des Andes à la Cruz del Cóndor, les terrasses pré-incas toujours cultivées, les villages aux églises coloniales et les sources chaudes de la vallée.",
        },
        {
          h: "Comment s'y rendre",
          p: "Les tours quittent Arequipa par la route de Yura et traversent la Réserve nationale Salinas y Aguada Blanca. Le tour d'une journée part entre 03:00 et 03:30 ; celui de deux jours, entre 07:30 et 08:00.",
        },
        {
          h: "Meilleure saison, climat et altitude",
          p: "La route passe par le mirador des volcans de Patapampa, à 4 910 m, avant de descendre dans la vallée. Les nuits sont froides toute l'année et le soleil est fort en journée.",
        },
        {
          h: "Que voir",
          p: "La Cruz del Cóndor, les miradors d'Antahuilque, Huayrapunko et Peña Blanca, les villages de Chivay, Yanque et Maca, et les sources chaudes de La Calera ou de Yanque.",
        },
        {
          h: "Que prendre",
          p: "Vêtements chauds, chaussures confortables, chapeau, lunettes de soleil, crème solaire, maillot de bain pour les sources chaudes et espèces en soles pour le billet touristique et les repas non inclus.",
        },
        {
          h: "Erreurs fréquentes",
          p: "Ne pas avoir d'espèces pour le billet touristique (S/ 70 général, S/ 40 Latino-Américains, S/ 20 Péruviens), sous-estimer le froid avant l'aube et choisir un trek sans s'être acclimaté.",
        },
      ],
      faq: [
        {
          q: "Une journée suffit-elle ?",
          a: "Pour voir la Cruz del Cóndor et les principaux miradors, oui, mais la journée commence à 03:00. En deux jours, le rythme est plus tranquille.",
        },
        {
          q: "Le billet touristique est-il inclus ?",
          a: "Non. Il se règle à part en espèces : S/ 70 tarif général, S/ 40 Latino-Américains et S/ 20 Péruviens.",
        },
        {
          q: "Voit-on toujours des condors ?",
          a: "On ne peut pas le garantir. La Cruz del Cóndor est leur lieu de vol habituel, mais cela dépend de la météo et du jour.",
        },
      ],
    },
  },
  guides: {
    "salinas-guia": {
      title: "Lagune de Salinas : que voir, meilleure saison et comment la visiter",
      summary:
        "La lagune de Salinas est un salar à 4 300 m, à environ 60 km d'Arequipa. Elle se visite en une matinée avec un tour. De janvier à mars, elle a généralement plus d'eau et de flamants ; le reste de l'année, c'est la croûte de sel qui domine.",
      sections: [
        {
          h: "Que voir",
          p: "La rive de la lagune, le mirador de Cacawasi et les volcans Misti, Pichu Pichu et Ubinas. En chemin, on croise souvent des vigognes, des lamas et des alpagas.",
        },
        {
          h: "Meilleure saison",
          p: "Il n'y a pas de mauvaise saison, mais deux paysages différents : une lagune avec de l'eau et des oiseaux en saison des pluies, un salar blanc sous un ciel dégagé en saison sèche.",
        },
        {
          h: "Comment la visiter",
          p: "On part très tôt pour éviter le vent fort de l'après-midi. Le trajet dure environ 2 h 30 par sens. Prévoyez des vêtements chauds, une protection solaire et de l'eau.",
        },
      ],
    },
    flamencos: {
      title: "Quand peut-on voir des flamants à Arequipa ?",
      summary:
        "Les meilleures chances de voir des flamants près d'Arequipa se trouvent à la lagune de Salinas pendant la saison des pluies, de janvier à mars environ, quand il y a plus d'eau. L'observation n'est jamais garantie.",
      sections: [
        {
          h: "Quelles espèces",
          p: "On peut observer sur la lagune trois espèces de flamants, appelés localement parihuanas : le flamant de James, le flamant des Andes et le flamant du Chili. Ils viennent s'y nourrir et nicher.",
        },
        {
          h: "De quoi cela dépend",
          p: "Du niveau d'eau, de la saison et des conditions du jour. En saison sèche, les oiseaux peuvent être moins nombreux ou plus loin de la rive.",
        },
        {
          h: "Comment bien les observer",
          p: "Gardez vos distances, ne les poursuivez pas pour une photo et suivez les consignes de votre guide. Des jumelles ou un téléobjectif sont plus utiles que de s'approcher.",
        },
      ],
    },
    "mal-de-altura": {
      title: "Mal des montagnes à Arequipa : comment s'acclimater",
      summary:
        "Arequipa est à 2 335 m et de nombreux tours dépassent 4 300 m en quelques heures. Le plus utile : passer au moins une journée en ville avant, bien s'hydrater, manger léger et monter doucement. En cas de problème de santé, consultez votre médecin.",
      sections: [
        {
          h: "Altitudes atteintes par les tours",
          p: "Lagune de Salinas : 4 300 m. Mirador des volcans sur la route du Colca : 4 910 m. Sommet du Misti : 5 825 m. Le Chachani dépasse 6 000 m.",
        },
        {
          h: "Avant le tour",
          p: "Évitez les dîners lourds et l'alcool la veille, dormez bien et buvez de l'eau. Beaucoup de voyageurs boivent un maté de coca avant de partir. Emportez vos médicaments habituels.",
        },
        {
          h: "Pendant le tour",
          p: "Marchez lentement, couvrez-vous et prévenez votre guide en cas de fort mal de tête, de nausées ou de vertiges. Ce guide est informatif et ne remplace pas un avis médical.",
        },
      ],
    },
    "salinas-duracion": {
      title: "Combien de temps dure le tour de la lagune de Salinas et que comprend-il ?",
      summary:
        "Le tour de Salinas avec petit-déjeuner parmi les lamas et les alpagas dure une matinée : prise en charge entre 05:30 et 05:45, retour à Arequipa à 13:00. Il coûte S/ 90 par personne et comprend le transport touristique et un guide professionnel.",
      sections: [
        {
          h: "Répartition du temps",
          p: "Environ 2 h 30 de route par sens. Sur place : halte petit-déjeuner, promenade au bord de la lagune et mirador de Cacawasi.",
        },
        {
          h: "Ce qui est inclus ou non",
          p: "Le transport touristique et le guide professionnel sont inclus. Le petit-déjeuner et l'entrée (S/ 6) ne le sont pas.",
        },
        {
          h: "Pourquoi partir si tôt",
          p: "Pour profiter du salar tranquillement et éviter le vent fort qui se lève généralement l'après-midi.",
        },
      ],
    },
    "colca-dias": {
      title: "Canyon de Colca en 1, 2 ou 3 jours : comment choisir",
      summary:
        "En 1 jour, vous voyez la Cruz del Cóndor et les miradors, mais vous partez à 03:00. En 2 jours sans trek, le rythme est plus doux et vous dormez à Chivay. Les treks de 2 ou 3 jours descendent à pied au fond du canyon.",
      sections: [
        {
          h: "1 jour",
          p: "Journée complète (S/ 90) ou randonnée d'une journée (S/ 135), qui ajoute 5,3 km à pied dans le canyon. Départ à 03:00 et retour entre 17:30 et 18:00.",
        },
        {
          h: "2 jours sans trek",
          p: "Le tour classique (S/ 200) part à 07:30, comprend l'hébergement et le petit-déjeuner, et laisse l'après-midi libre à Chivay pour les sources chaudes.",
        },
        {
          h: "Trek de 2 ou 3 jours",
          p: "Pour ceux qui veulent marcher jusqu'à l'oasis de Sangalle. La version en 3 jours répartit l'effort en étapes plus courtes. Demandez-nous les informations à jour.",
        },
      ],
    },
    "sillar-guia": {
      title: "Route du Sillar : que voir et comment se préparer",
      summary:
        "La Route du Sillar parcourt les carrières de la pierre volcanique blanche qui a servi à bâtir le centre historique d'Arequipa, ainsi que le ravin de Culebrillas. C'est une courte excursion, près de la ville.",
      sections: [
        {
          h: "Qu'est-ce que le sillar",
          p: "Une roche volcanique claire et légère. C'est elle qui vaut à Arequipa son surnom de « Ville blanche ».",
        },
        {
          h: "Que voir",
          p: "Les carrières d'Añashuayco, où l'on observe le travail des tailleurs de pierre, et le ravin de Culebrillas, un étroit canyon aux parois de sillar.",
        },
        {
          h: "Comment se préparer",
          p: "Peu d'ombre et beaucoup de réverbération : prévoyez chapeau, lunettes de soleil, crème solaire, eau et chaussures fermées.",
        },
      ],
    },
    "que-llevar": {
      title: "Que prendre pour une excursion en altitude à Arequipa",
      summary:
        "Pour une excursion en altitude, prévoyez plusieurs couches de vêtements, une crème solaire à indice élevé, des lunettes de soleil, un chapeau, des chaussures confortables, de l'eau, des espèces en soles et vos médicaments. Il fait très froid à l'aube et très ensoleillé à midi.",
      sections: [
        {
          h: "Vêtements",
          p: "Une couche thermique, une veste chaude et un coupe-vent. Lors des départs avant l'aube, la température peut descendre sous 0 °C.",
        },
        {
          h: "Soleil",
          p: "Crème solaire, baume à lèvres et lunettes de soleil, de préférence polarisées : la réverbération du salar et de la neige éblouit.",
        },
        {
          h: "Argent et extras",
          p: "Des espèces en soles pour les entrées, le billet touristique du Colca et les repas non inclus. Un maillot de bain si votre tour passe par des sources chaudes.",
        },
      ],
    },
    "salinas-o-colca": {
      title: "Lagune de Salinas ou canyon de Colca : que choisir",
      summary:
        "Choisissez Salinas si vous avez une matinée et cherchez salar, volcans et faune de l'altiplano. Choisissez le Colca si vous avez au moins une journée entière et voulez voir condors, terrasses et villages. Si possible, faites les deux à des jours différents.",
      sections: [
        {
          h: "Temps",
          p: "Salinas : de 05:30 à 13:00. Colca en une journée : de 03:00 à 17:30–18:00. Colca classique : 2 jours et 1 nuit.",
        },
        {
          h: "Altitude et effort",
          p: "Salinas atteint 4 300 m avec de courtes marches. La route du Colca passe à 4 910 m ; l'effort dépend du choix entre un tour en véhicule et une randonnée.",
        },
        {
          h: "Prix",
          p: "Salinas avec petit-déjeuner parmi les lamas : S/ 90. Colca en une journée : S/ 90. Randonnée d'une journée : S/ 135. Colca 2 jours : S/ 200. Entrées et repas non inclus se règlent à part.",
        },
      ],
    },
  },
  faq: [
    {
      cat: "Altitude et santé",
      q: "L'altitude est-elle dangereuse ?",
      a: "La plupart des tours dépassent 4 000 m. Acclimatez-vous au moins une journée à Arequipa, hydratez-vous et prévenez votre guide si vous vous sentez mal. En cas de problème de santé, consultez votre médecin avant de réserver.",
    },
    {
      cat: "Saison et faune",
      q: "Que se passe-t-il s'il n'y a ni flamants ni condors ?",
      a: "Les observations dépendent de la saison et des conditions du jour et ne peuvent pas être garanties. Le tour a lieu comme prévu.",
    },
    {
      cat: "Prestations",
      q: "Qu'est-ce qui est inclus et que vais-je payer à part ?",
      a: "Chaque fiche de tour détaille ce qui est inclus ou non, avec le prix des entrées et des repas lorsque nous le connaissons.",
    },
    {
      cat: "Annulation et modifications",
      q: "Puis-je annuler ou changer de date ?",
      a: "La réservation est confirmée par le paiement intégral à l'avance. Les annulations de dernière minute et les absences ne sont pas remboursées. Pour une modification, écrivez-nous le plus tôt possible.",
    },
    {
      cat: "Météo",
      q: "Que se passe-t-il s'il pleut ?",
      a: "Si la météo ou l'état de la route empêchent d'opérer en sécurité, l'ordre des étapes peut changer. Nous vous prévenons par le canal que vous nous indiquez.",
    },
    {
      cat: "Prise en charge",
      q: "Venez-vous me chercher à mon hôtel ?",
      a: "Nous venons vous chercher dans les hôtels du centre historique d'Arequipa. Si vous logez hors du centre, nous convenons d'un point de rendez-vous.",
    },
    {
      cat: "Langues",
      q: "Dans quelle langue sera le guide ?",
      a: "Cela dépend du tour : chaque fiche indique les langues confirmées. Le fait que ce site soit dans votre langue ne signifie pas qu'un guide la parle ; indiquez votre préférence dans la demande.",
    },
    {
      cat: "Taille du groupe",
      q: "Les groupes sont-ils petits ?",
      a: "Nous indiquons la taille maximale du groupe sur chaque fiche lorsqu'elle est confirmée. L'escalade, par exemple, se fait à 4 personnes maximum.",
    },
    {
      cat: "Enfants",
      q: "Les enfants peuvent-ils participer ?",
      a: "Cela dépend du tour et de l'altitude. Indiquez leur âge dans la demande et nous vous dirons quelle option convient. Les ascensions du Misti et du Chachani ne conviennent pas aux enfants.",
    },
    {
      cat: "Paiements",
      q: "Comment payer ?",
      a: "Les prix sont en soles (PEN) par personne. Nous vous indiquons les moyens de paiement en confirmant la disponibilité. Nous ne demandons aucune donnée de paiement sur ce site.",
    },
    {
      cat: "Accessibilité",
      q: "Les tours sont-ils accessibles aux personnes à mobilité réduite ?",
      a: "Plusieurs itinéraires comportent un terrain irrégulier et une forte altitude. Expliquez-nous votre situation dans la demande et nous vous dirons honnêtement ce qui est possible.",
    },
    {
      cat: "Bagages",
      q: "Puis-je emporter des bagages ?",
      a: "Pour les tours d'une journée, prenez seulement un petit sac à dos. Pour les tours de deux jours, un bagage léger.",
    },
    {
      cat: "Repas",
      q: "Y a-t-il des options pour les régimes particuliers ?",
      a: "Indiquez-le dans les commentaires de votre demande. Les repas non inclus se choisissent dans les restaurants du parcours.",
    },
    {
      cat: "Comportement responsable",
      q: "Quelles règles respecter dans la réserve ?",
      a: "Ne dérangez pas la faune, restez sur les sentiers, remportez vos déchets et respectez les communautés et les sites archéologiques.",
    },
  ],
  legal: {
    terminos: {
      title: "Conditions générales",
      paras: [
        "Colca Aventuras organise des excursions à Arequipa, à la lagune de Salinas et au canyon de Colca. En demandant une réservation, vous acceptez ces conditions.",
        "L'envoi du formulaire est une demande, pas une réservation. La réservation est confirmée lorsque nous répondons avec la disponibilité et que le paiement intégral à l'avance est effectué.",
        "Les prix sont exprimés en soles péruviens (PEN) par personne. Les entrées, repas et activités non inclus sont indiqués dans chaque tour et se règlent à part.",
        "Les horaires sont approximatifs. L'ordre des étapes peut changer pour des raisons de météo, de circulation ou de sécurité. L'observation de la faune n'est pas garantie.",
        "Chaque participant est responsable de nous informer de son état de santé et d'apporter l'équipement indiqué sur la fiche du tour.",
        "Texte en attente de relecture juridique. Raison sociale et numéro fiscal (RUC) : à confirmer.",
      ],
    },
    cancelacion: {
      title: "Annulation et modifications",
      paras: [
        "Le paiement intégral à l'avance est requis pour confirmer toute réservation.",
        "Une fois le tour payé, la réservation est confirmée.",
        "Les annulations de dernière minute et les absences ne sont pas remboursées.",
        "Si vous devez changer de date, écrivez-nous le plus tôt possible par WhatsApp ou e-mail et nous vérifierons la disponibilité.",
        "Si nous ne pouvons pas assurer un tour pour des raisons de météo ou de sécurité, nous vous contacterons pour convenir d'une alternative.",
      ],
    },
    privacidad: {
      title: "Politique de confidentialité",
      paras: [
        "Responsable : Colca Aventuras, Bayoneta 102, San Lázaro, Arequipa, Pérou. Contact : lonkohostel@gmail.com.",
        "Données collectées : celles que vous saisissez dans les formulaires de réservation et de contact (nom, e-mail, téléphone, tour, date, voyageurs, hôtel et commentaires).",
        "Finalité : répondre à votre demande et gérer votre réservation. Base légale : votre consentement, enregistré à l'envoi du formulaire.",
        "Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires. Nous les conservons le temps nécessaire pour traiter votre demande et respecter nos obligations légales.",
        "Vous pouvez demander l'accès, la rectification ou la suppression de vos données en écrivant à l'adresse indiquée.",
        "Texte en attente de relecture juridique.",
      ],
    },
    cookies: {
      title: "Politique de cookies",
      paras: [
        "Ce site n'utilise pas de cookies publicitaires ni de suivi.",
        "Il n'emploie que les ressources techniques indispensables à son fonctionnement. C'est pourquoi nous n'affichons pas de bandeau de cookies.",
        "Si nous ajoutons à l'avenir des outils d'analyse ou des services tiers utilisant des cookies non essentiels, nous demanderons d'abord votre consentement.",
      ],
    },
    reclamaciones: {
      title: "Livre de réclamations",
      paras: [
        "Pour déposer une réclamation concernant nos services, écrivez à lonkohostel@gmail.com ou sur WhatsApp au +51 971 518 033, en indiquant votre nom, la date du tour et le détail des faits.",
        "Vous pouvez aussi la déposer sur place, à notre bureau : Bayoneta 102, San Lázaro, Arequipa.",
        "Le formulaire officiel du Libro de Reclamaciones sera disponible ici lorsque la raison sociale et le numéro fiscal (RUC) de l'entreprise seront confirmés.",
      ],
    },
    accesibilidad: {
      title: "Déclaration d'accessibilité",
      paras: [
        "Nous voulons que ce site soit utilisable par tous. Notre objectif est de respecter les WCAG 2.2 niveau AA.",
        "Le site est utilisable au clavier, propose des textes alternatifs pour les images, respecte la préférence de réduction des animations et maintient un contraste suffisant.",
        "Si vous rencontrez un obstacle, écrivez à lonkohostel@gmail.com en précisant la page et l'appareil utilisé. Nous l'examinerons.",
      ],
    },
  },
  about: {
    intro:
      "Colca Aventuras est un opérateur local d'Arequipa. Nous organisons des sorties à la lagune de Salinas, au canyon de Colca et sur les itinéraires d'aventure de la région, et nous pensons que la meilleure façon de vendre un tour est de l'expliquer clairement.",
    sections: [
      {
        h: "Notre façon de travailler",
        p: "Chaque tour indique son heure de départ et de retour, l'altitude, ce qui est inclus et ce qui se règle à part. Si une information n'est pas encore confirmée, nous le disons au lieu de l'inventer.",
      },
      {
        h: "Où nous trouver",
        p: "Notre bureau se trouve Bayoneta 102, dans le quartier de San Lázaro, au cœur du centre historique d'Arequipa, à 10–15 minutes à pied de la Plaza de Armas. Nous sommes joignables 24 h/24.",
      },
      {
        h: "Tourisme responsable",
        p: "Nous ne nourrissons ni ne dérangeons la faune sauvage, nous restons sur les sentiers, nous ne laissons aucun déchet et nous respectons les communautés, leurs biens et les sites archéologiques.",
      },
      {
        h: "Équipe, licences et informations légales",
        p: "Nous préparons cette section avec les noms de nos guides et chauffeurs, ainsi que la raison sociale, le numéro fiscal (RUC) et les licences de l'entreprise. Nous la publierons une fois vérifiée.",
      },
    ],
  },
};
export default content;

import type { LocaleContent } from "../types";

const content: LocaleContent = {
  meta: {
    home: {
      title: "Colca Aventuras | Arequipa, Salinas & Colca tours",
      description:
        "Tours to Salinas Lagoon, Colca Canyon and the volcanoes of Arequipa. Clear times, altitudes and prices. Request your booking directly.",
    },
    tours: {
      title: "Arequipa, Salinas & Colca Canyon tours | Colca Aventuras",
      description:
        "Compare all 13 Colca Aventuras tours by duration, altitude and price in soles: Salinas Lagoon, Colca Canyon, Misti, Chachani and more.",
    },
    guides: {
      title: "Arequipa & Colca travel guides | Colca Aventuras",
      description:
        "Practical guides to Salinas Lagoon, Colca Canyon, altitude sickness and what to pack for a high-altitude tour in Arequipa.",
    },
    gallery: {
      title: "Salinas, Colca & Arequipa gallery | Colca Aventuras",
      description:
        "Landscapes of Salinas Lagoon, Colca Canyon, the volcanoes and the adventure routes around Arequipa, organised by destination.",
    },
    about: {
      title: "About us: a local operator in Arequipa | Colca Aventuras",
      description:
        "We are a local operator in Arequipa. See where we are, how we work and our commitment to honest information and responsible tourism.",
    },
    reviews: {
      title: "Traveller reviews | Colca Aventuras",
      description:
        "We only publish real traveller reviews, with their source and date. See how we collect reviews of our tours in Arequipa.",
    },
    faq: {
      title: "Frequently asked questions about our tours | Colca Aventuras",
      description:
        "Altitude, season, what each tour includes, cancellations, pickup, guide languages, children and payments: clear answers before you book.",
    },
    contact: {
      title: "Contact and location in Arequipa | Colca Aventuras",
      description:
        "Write to us on WhatsApp or by email, or visit us at Bayoneta 102, San Lázaro, Arequipa. We answer 24 hours a day.",
    },
    book: {
      title: "Request a booking | Colca Aventuras",
      description:
        "Send your booking request: tour, date, travellers and hotel. We confirm availability and next steps.",
    },
    thanks: {
      title: "Request received | Colca Aventuras",
      description:
        "We have received your booking request. We will write to confirm availability and next steps.",
    },
  },
  salinas: {
    intro:
      "At 4,300 m and about 60 km from Arequipa, inside the Salinas y Aguada Blanca National Reserve, Salinas Lagoon is a high-altitude salt flat. With the rains from January to March there is usually more water and more flamingos; in the dry season, the salt crust and the reflections of the sky take centre stage.",
    moments: [
      {
        title: "Andean breakfast",
        text: "Local produce, views of Misti and Pichu Pichu, and llamas and alpacas nearby. It is a quiet pause before climbing to the altiplano; the exact breakfast spot is confirmed for each departure.",
      },
      {
        title: "The lagoon changes",
        text: "The walk along the shore is easy. Whether flamingos are present depends on the season and the water level; when they are not, the landscape is still the star.",
      },
      {
        title: "Volcanoes and wildlife",
        text: "Misti, Pichu Pichu and Ubinas frame the route. Along the way you may see vicuñas, alpacas, llamas and vizcachas. We travel by 4x4, in groups of no more than six.",
      },
    ],
    rainy: "More water and a better chance of seeing flamingos. The lagoon turns into a mirror.",
    dry: "Salt crust, open skies and wide views towards the volcanoes.",
  },
  tours: {
    "salinas-4x4": {
      name: "Salinas Lagoon by 4x4",
      summary:
        "A high-altitude salt flat at 4,300 m, with an Andean breakfast, the Cacawasi viewpoint and a walk along the shore, by 4x4 and in groups of no more than six.",
      highlights: [
        "Salinas Lagoon, inside the Salinas y Aguada Blanca National Reserve",
        "Views of Misti, Pichu Pichu and Ubinas",
        "A chance to see flamingos, vicuñas, alpacas and vizcachas, depending on the season",
        "4x4 vehicle and a maximum group of six",
      ],
      stops: [
        "Pickup from your hotel and departure by 4x4 towards the altiplano.",
        "Viewpoint over Misti and Pichu Pichu, and Andean breakfast.",
        "Easy walk, panoramic view of the lagoon and wildlife watching.",
        "Walk along the shore, photos and birdwatching depending on the season.",
        "End of the tour in the city.",
      ],
    },
    "salinas-desayuno": {
      name: "Salinas: breakfast with llamas and alpacas",
      summary:
        "A morning at Salinas Lagoon: breakfast among llamas and alpacas, a walk on the salt flat and the Cacawasi viewpoint. You leave early and are back by 13:00.",
      highlights: [
        "Breakfast stop surrounded by llamas and alpacas, which you can feed",
        "Walk by the lagoon, home to three species of flamingo (parihuanas)",
        "Cacawasi viewpoint over the salt flat and the Pichu Pichu, Misti and Ubinas volcanoes",
        "Early start to avoid the strong afternoon wind",
      ],
      stops: [
        "Pickup between 05:30 and 05:45 and a scenic drive to Salinas.",
        "Local breakfast stop among llamas and alpacas. Breakfast is paid separately.",
        "Stroll along the shore to walk, take photos on the white plain and look for flamingos.",
        "Panoramic view of the salt flat and the Pichu Pichu, Misti and Ubinas volcanoes.",
        "Arrival in Arequipa and end of the tour.",
      ],
    },
    "colca-full-day": {
      name: "Colca Canyon Full Day",
      summary:
        "Colca in one day: Cruz del Cóndor, the Antahuilque terraces, Maca, Yanque and the volcano viewpoint at 4,910 m. You leave before dawn and return in the late afternoon.",
      highlights: [
        "Cruz del Cóndor viewpoint, where Andean condors are usually seen in flight",
        "Antahuilque terraces and viewpoint",
        "The villages of Maca and Yanque, with optional hot springs",
        "Volcano viewpoint at Patapampa, 4,910 m",
      ],
      stops: [
        "Pickup from hotels in the historic centre between 03:00 and 03:30.",
        "Traditional valley breakfast, included.",
        "Viewpoint to watch Andean condors in flight and learn about their cultural meaning.",
        "Viewpoint and ancient farming terraces, explained by your guide.",
        "Village and colonial church of Maca.",
        "Village of Yanque and hot springs (optional, paid separately).",
        "Volcano viewpoint, the highest point of the route.",
        "Drive through the reserve, home to llamas, alpacas and vicuñas.",
        "Arrival in Arequipa between 17:30 and 18:00.",
      ],
    },
    "colca-caminata": {
      name: "Colca Canyon one-day hike",
      summary:
        "Viewpoints, condors and a 5.3 km hike inside the canyon, with a picnic breakfast and optional hot springs. All in one day from Arequipa.",
      highlights: [
        "1 h 30 min hike (5.3 km / 3.3 miles) with views deep into the canyon",
        "Cruz del Cóndor and the Tapay viewpoint for condor watching",
        "Traditional “pago a la Pachamama” offering at La Bruja viewpoint, 4,900 m",
        "Tasting of native fruit and Colca sour",
      ],
      stops: [
        "Pickup from your hotel or the main square and drive by private vehicle.",
        "Traditional “pago a la Pachamama” offering at the highest point of the route.",
        "View of pre-Inca terraces and the Mismi range, where the Amazon river has its source.",
        "Drive to Cruz del Cóndor.",
        "The best-known lookout of the canyon; we stay for about 15 minutes.",
        "Another lookout for condors and a picnic breakfast with a view of the canyon.",
        "Start of the hike: deep canyon scenery, condors and local flora.",
        "End of the hike and drive to Yanque, tasting native fruit and Colca sour on the way.",
        "Hot springs at around 39 °C (entrance not included).",
        "Lunch at a countryside restaurant (not included).",
        "Return to Arequipa.",
        "Arrival in the city centre.",
      ],
    },
    "colca-2d1n": {
      name: "Classic Colca 2 days / 1 night (no trek)",
      summary:
        "The Colca valley at an easy pace and without long hikes: vicuñas, the volcano viewpoint, a night in Chivay and Cruz del Cóndor the next morning.",
      highlights: [
        "Pampa Cañahuas and the Tocra wetlands, with vicuñas and migratory birds",
        "Volcano viewpoint at 4,910 m",
        "Free afternoon in Chivay, with the optional La Calera hot springs (35–38 °C)",
        "Cruz del Cóndor and the villages of Maca and Yanque on day two",
      ],
      stops: [
        "Pickup from hotels between 07:30 and 08:00 and departure along the Yura road.",
        "Part of the national reserve, home to the vicuñas.",
        "Wetlands where migratory birds, including flamingos, can be seen.",
        "The highest point of the journey, with views of much of the western range.",
        "Arrival around noon and lunch at your leisure (not included).",
        "Optional hot springs (not included) or rest at the hotel. In the evening, optional dinner with a folk show.",
        "Breakfast at your accommodation, included.",
        "Viewpoint to watch the condors in flight.",
        "Colonial churches and the Antahuilque, Huayrapunko and Peña Blanca viewpoints.",
        "Lunch en route (not included).",
        "Short stop to stretch your legs.",
        "Arrival in Arequipa in the afternoon.",
      ],
    },
    "colca-trek-2d1n": {
      name: "Colca Canyon trek 2 days / 1 night",
      summary:
        "Walk down to the bottom of the canyon, sleep at the Sangalle oasis and climb out the next day. Itinerary and price to be confirmed.",
      highlights: [
        "Descent on foot to the bottom of Colca Canyon",
        "Night at the Sangalle oasis",
        "Climb to Cabanaconde on day two",
      ],
      stops: [
        "Departure from Arequipa to the Colca valley.",
        "Stop at the condor viewpoint.",
        "Descent on foot towards the bottom of the canyon.",
        "Arrival at the oasis and overnight stay.",
        "Climb on foot up to the village.",
        "Return to Arequipa.",
      ],
    },
    "colca-trek-3d2n": {
      name: "Colca Canyon trek 3 days / 2 nights",
      summary:
        "The same canyon with more time: shorter stages, villages on the canyon floor and a night at the Sangalle oasis. Itinerary and price to be confirmed.",
      highlights: [
        "Shorter walking stages than the 2-day version",
        "The villages of San Juan de Chuccho, Cosñirhua and Malata",
        "Night at the Sangalle oasis",
      ],
      stops: [
        "Departure from Arequipa to the Colca valley.",
        "Stop at the condor viewpoint.",
        "Descent on foot and first night in the village.",
        "Walk between the villages on the canyon floor.",
        "Arrival at the oasis and second night.",
        "Climb on foot up to the village.",
        "Return to Arequipa.",
      ],
    },
    chachani: {
      name: "Chachani volcano ascent",
      summary:
        "Your chance to climb a six-thousander in 2 days and 1 night, with a high-mountain guide and base camp at 5,200 m. Good fitness and prior acclimatisation are essential.",
      highlights: [
        "Summit above 6,000 m",
        "Certified high-mountain guide",
        "Base camp at 5,200 m with camping gear included",
        "Safety talk scheduled a few days before",
      ],
      stops: [
        "Meeting point or pickup from your hotel in the historic centre. We check that everyone has suitable equipment.",
        "Departure from Arequipa by 4x4 up to 5,000 m.",
        "About 2 hours' walk to base camp.",
        "Dinner included and rest.",
        "Hot coca tea with a sandwich, then departure for the summit with snacks and water.",
        "About 6 hours of ascent at a slow, steady pace to the summit.",
        "Descent to base camp.",
        "Approximate arrival in the city.",
      ],
    },
    misti: {
      name: "Misti climb in 2 days",
      summary:
        "The summit of Arequipa's volcano, at 5,825 m, in two days: base camp at 4,600 m and a pre-dawn summit push. A demanding route.",
      highlights: [
        "Summit cross at 5,825 m",
        "Time permitting, descent into the crater or a walk around its rim",
        "Certified English-speaking guide",
        "Camping gear and meals on the mountain included",
      ],
      stops: [
        "Pickup from your hotel and 4x4 drive to the base of the volcano.",
        "Highest point for vehicles and start of the ascent on a sandy trail.",
        "Arrival at base camp, energising dinner, tent set-up and rest.",
        "Early breakfast and start of the summit ascent. Crampons and ice axe are used in snow season.",
        "Summit cross, photos and, time permitting, a visit to the crater.",
        "Descent to camp, packing up and walk down to the vehicle.",
        "Return to Arequipa.",
      ],
    },
    escalada: {
      name: "Rock climbing in Arequipa",
      summary:
        "A morning of climbing on the banks of the Chili river, in the Chilina valley. Suitable for beginners and experts, with instructor and full gear.",
      highlights: [
        "Charcani sector: walls from 10 to 25 m high",
        "Routes from basic (5+) to intermediate/advanced (8a)",
        "Small groups of up to 4 people",
        "Daily departures at 10:00",
      ],
      stops: [
        "Pickup from your hotel.",
        "Departure to the valley and a stop with views of the Chili river, the three volcanoes and crop fields.",
        "Introduction, training and climbing.",
        "End of climbing and return.",
        "Arrival in the city centre.",
      ],
    },
    pillones: {
      name: "Pillones waterfall and Puruña stone forest",
      summary:
        "A day on the altiplano: the ghost town of Pampa de Arrieros, vicuñas, the Puruña stone forest and Pillones waterfall. Back by 16:00.",
      highlights: [
        "Puruña stone forest: ignimbrite columns shaped by erosion",
        "Pillones waterfall, with free time to walk down and take photos",
        "The old train station of Pampa de Arrieros",
        "Vicuña watching in the national reserve",
      ],
      stops: [
        "Pickup from central hotels or meeting point at the Plaza de Armas (06:00–06:20). Departure along the Yura road.",
        "Ghost town and old train station.",
        "Vicuña watching.",
        "Stop for an Inca tea and acclimatisation. Breakfast is paid separately.",
        "About 1 hour's walk among natural columns of volcanic rock.",
        "Rocks shaped by water and free time by the waterfall.",
        "Lunch stop.",
        "Arrival in Arequipa.",
      ],
    },
    sillar: {
      name: "Sillar Route",
      summary:
        "The quarries of the white volcanic stone Arequipa was built with, and the Culebrillas ravine. Itinerary and price to be confirmed.",
      highlights: [
        "Añashuayco sillar quarries",
        "Culebrillas ravine, a narrow sillar canyon",
        "Short excursion from the city",
      ],
      stops: [
        "Departure from Arequipa.",
        "Visit to the sillar quarries.",
        "Short walk through the ravine.",
        "Return to the city.",
      ],
    },
    rafting: {
      name: "Rafting in the Chilina valley",
      summary:
        "Rafting on the Chili river, minutes from the centre of Arequipa. Itinerary, requirements and price to be confirmed.",
      highlights: [
        "Chili river, in the Chilina valley",
        "Half-day activity close to the city",
        "Safety gear and briefing beforehand",
      ],
      stops: [
        "Departure from Arequipa.",
        "Safety briefing and gear hand-out.",
        "Rafting down the river.",
        "Return to the city.",
      ],
    },
  },
  destinations: {
    salinas: {
      name: "Salinas Lagoon",
      title: "Salinas Lagoon: Arequipa's high-altitude salt flat",
      intro:
        "Salinas Lagoon is a high-altitude salt flat at 4,300 m, about 60 km from Arequipa, inside the Salinas y Aguada Blanca National Reserve. You can visit it in a morning, and it changes a great deal with the season.",
      sections: [
        {
          h: "Why visit",
          p: "It is one of the few places near Arequipa where a single landscape brings together a salt flat, three volcanoes (Misti, Pichu Pichu and Ubinas) and altiplano wildlife such as vicuñas, llamas, alpacas and, depending on the season, flamingos.",
        },
        {
          h: "Getting there",
          p: "Tours leave Arequipa very early. The drive takes around 2 h 30 min each way, partly on dirt roads, which is why it is done with tourist transport or 4x4 and a guide.",
        },
        {
          h: "Best time, weather and altitude",
          p: "From roughly January to March there is usually more water and more flamingos. The rest of the year the salt crust dominates. At dawn the temperature can drop below 0 °C and at midday the sun is very strong. You go from 2,335 m to over 4,300 m in a few hours.",
        },
        {
          h: "What to see",
          p: "The lagoon shore, the Cacawasi viewpoint with its panoramic view of the salt flat, and the surrounding volcanoes. Three species of flamingo live on the lagoon: James's, Andean and Chilean.",
        },
        {
          h: "What to bring",
          p: "Layers, high-SPF sunscreen, lip balm, polarised sunglasses (the glare from the salt is blinding), water and your personal medication.",
        },
        {
          h: "Common mistakes",
          p: "Going on the day you arrive in Arequipa, having a heavy dinner the night before, forgetting sunglasses and expecting guaranteed flamingos. Sightings depend on nature.",
        },
      ],
      faq: [
        {
          q: "Are there always flamingos?",
          a: "No. It depends on the season and the water level. The chances are higher in the rainy season.",
        },
        {
          q: "How much walking is there?",
          a: "Little, and on flat ground: a stroll along the shore and a short walk at the viewpoint. The difficulty comes from the altitude, not the distance.",
        },
        {
          q: "Is there an entrance fee?",
          a: "Yes, the entrance costs S/ 6 and is paid separately.",
        },
      ],
    },
    colca: {
      name: "Colca Canyon",
      title: "Colca Canyon: condors, terraces and valley villages",
      intro:
        "Colca Canyon is one of the deepest canyons in the world. From Arequipa you can visit it in one day, in two days without trekking, or by hiking to the canyon floor over two or three days.",
      sections: [
        {
          h: "Why visit",
          p: "For the flight of the Andean condor at Cruz del Cóndor, the pre-Inca terraces still farmed today, the villages with colonial churches and the valley's hot springs.",
        },
        {
          h: "Getting there",
          p: "Tours leave Arequipa along the Yura road and cross the Salinas y Aguada Blanca National Reserve. The one-day tour leaves between 03:00 and 03:30; the two-day tour between 07:30 and 08:00.",
        },
        {
          h: "Best time, weather and altitude",
          p: "The road passes the Patapampa volcano viewpoint at 4,910 m before dropping into the valley. Nights are cold all year and the sun is strong during the day.",
        },
        {
          h: "What to see",
          p: "Cruz del Cóndor, the Antahuilque, Huayrapunko and Peña Blanca viewpoints, the villages of Chivay, Yanque and Maca, and the hot springs of La Calera or Yanque.",
        },
        {
          h: "What to bring",
          p: "Warm clothing, comfortable shoes, a hat, sunglasses, sunscreen, swimwear if you want to use the hot springs, and cash in soles for the tourist ticket and meals not included.",
        },
        {
          h: "Common mistakes",
          p: "Not carrying cash for the tourist ticket (S/ 70 general, S/ 40 Latin Americans, S/ 20 Peruvians), underestimating the pre-dawn cold and choosing a trek without acclimatising first.",
        },
      ],
      faq: [
        {
          q: "Is one day enough?",
          a: "To see Cruz del Cóndor and the main viewpoints, yes, but the day starts at 03:00. With two days the pace is gentler.",
        },
        {
          q: "Is the tourist ticket included?",
          a: "No. It is paid separately in cash: S/ 70 general rate, S/ 40 Latin Americans and S/ 20 Peruvians.",
        },
        {
          q: "Will I definitely see condors?",
          a: "It cannot be guaranteed. Cruz del Cóndor is where they usually fly, but it depends on the weather and the day.",
        },
      ],
    },
  },
  guides: {
    "salinas-guia": {
      title: "Salinas Lagoon: what to see, best time and how to visit",
      summary:
        "Salinas Lagoon is a salt flat at 4,300 m, about 60 km from Arequipa. You visit it in a morning on a tour. From January to March it usually has more water and flamingos; the rest of the year the salt crust stands out.",
      sections: [
        {
          h: "What to see",
          p: "The lagoon shore, the Cacawasi viewpoint and the Misti, Pichu Pichu and Ubinas volcanoes. Vicuñas, llamas and alpacas are often seen along the way.",
        },
        {
          h: "Best time",
          p: "There is no bad season, just two different landscapes: a lagoon with water and birds in the rainy season, and a white salt flat under clear skies in the dry season.",
        },
        {
          h: "How to visit",
          p: "You leave very early to avoid the strong afternoon wind. The drive takes about 2 h 30 min each way. Bring warm layers, sun protection and water.",
        },
      ],
    },
    flamencos: {
      title: "When can you see flamingos in Arequipa?",
      summary:
        "Your best chance of seeing flamingos near Arequipa is at Salinas Lagoon during the rainy season, roughly January to March, when there is more water. It is never a guaranteed sighting.",
      sections: [
        {
          h: "Which species live there",
          p: "Three species of flamingo, locally called parihuanas, can be seen on the lagoon: James's, Andean and Chilean. They come to feed and nest.",
        },
        {
          h: "What it depends on",
          p: "The water level, the season and the conditions on the day. In the dry season there may be fewer birds, or they may be further from the shore.",
        },
        {
          h: "How to watch them well",
          p: "Keep your distance, do not chase them for a photo and follow your guide's instructions. Binoculars or a long lens help more than getting closer.",
        },
      ],
    },
    "mal-de-altura": {
      title: "Altitude sickness in Arequipa: how to acclimatise",
      summary:
        "Arequipa is at 2,335 m and many tours climb above 4,300 m within a few hours. The most useful steps are spending at least one day in the city first, staying hydrated, eating light and going slowly. If you have a health condition, ask your doctor.",
      sections: [
        {
          h: "How high the tours go",
          p: "Salinas Lagoon: 4,300 m. Volcano viewpoint on the way to Colca: 4,910 m. Misti summit: 5,825 m. Chachani rises above 6,000 m.",
        },
        {
          h: "Before the tour",
          p: "Avoid heavy dinners and alcohol the night before, sleep well and drink water. Many people drink coca tea before leaving. Bring your regular medication.",
        },
        {
          h: "During the tour",
          p: "Walk slowly, keep warm and tell your guide if you have a strong headache, nausea or dizziness. This guide is for information and does not replace medical advice.",
        },
      ],
    },
    "salinas-duracion": {
      title: "How long is the Salinas Lagoon tour and what does it include?",
      summary:
        "The Salinas tour with breakfast among llamas and alpacas takes a morning: pickup between 05:30 and 05:45 and return to Arequipa at 13:00. It costs S/ 90 per person and includes tourist transport and a professional guide.",
      sections: [
        {
          h: "How the time is split",
          p: "About 2 h 30 min of driving each way. On site: breakfast stop, a walk by the lagoon and the Cacawasi viewpoint.",
        },
        {
          h: "What is and is not included",
          p: "Tourist transport and a professional guide are included. Breakfast and the entrance fee (S/ 6) are not.",
        },
        {
          h: "Why the early start",
          p: "To enjoy the salt flat at a leisurely pace and avoid the strong wind that usually picks up in the afternoon.",
        },
      ],
    },
    "colca-dias": {
      title: "Colca Canyon in 1, 2 or 3 days: how to choose",
      summary:
        "In 1 day you see Cruz del Cóndor and the viewpoints, but you leave at 03:00. With 2 days and no trekking the pace is gentler and you sleep in Chivay. The 2- or 3-day treks walk down to the canyon floor.",
      sections: [
        {
          h: "1 day",
          p: "Full day (S/ 90) or the one-day hike (S/ 135), which adds 5.3 km on foot inside the canyon. Departure at 03:00 and return between 17:30 and 18:00.",
        },
        {
          h: "2 days without trekking",
          p: "The classic tour (S/ 200) leaves at 07:30, includes accommodation and breakfast, and leaves the afternoon free in Chivay for the hot springs.",
        },
        {
          h: "2- or 3-day trek",
          p: "For travellers who want to walk down to the Sangalle oasis. The 3-day version spreads the effort over shorter stages. Ask us for current details.",
        },
      ],
    },
    "sillar-guia": {
      title: "Sillar Route: what to see and how to prepare",
      summary:
        "The Sillar Route visits the quarries of the white volcanic stone used to build Arequipa's historic centre, and the Culebrillas ravine. It is a short excursion close to the city.",
      sections: [
        {
          h: "What sillar is",
          p: "A pale, light volcanic rock. It is the reason Arequipa is known as “the White City”.",
        },
        {
          h: "What to see",
          p: "The Añashuayco quarries, where you can watch the stonecutters at work, and the Culebrillas ravine, a narrow canyon with sillar walls.",
        },
        {
          h: "How to prepare",
          p: "There is little shade and a lot of glare: bring a hat, sunglasses, sunscreen, water and closed shoes.",
        },
      ],
    },
    "que-llevar": {
      title: "What to pack for a high-altitude tour in Arequipa",
      summary:
        "For a high-altitude tour bring layers, high-SPF sunscreen, sunglasses, a hat, comfortable shoes, water, cash in soles and your personal medication. It is very cold at dawn and very sunny at midday.",
      sections: [
        {
          h: "Clothing",
          p: "A thermal layer, a warm jacket and a windproof shell. On pre-dawn departures the temperature can drop below 0 °C.",
        },
        {
          h: "Sun",
          p: "Sunscreen, lip balm and sunglasses, ideally polarised: the glare from the salt flat and from snow is dazzling.",
        },
        {
          h: "Money and extras",
          p: "Cash in soles for entrance fees, the Colca tourist ticket and meals not included. Swimwear if your tour stops at hot springs.",
        },
      ],
    },
    "salinas-o-colca": {
      title: "Salinas Lagoon or Colca Canyon: which to choose",
      summary:
        "Choose Salinas if you have a morning and want a salt flat, volcanoes and altiplano wildlife. Choose Colca if you have at least a full day and want condors, terraces and villages. If you can, do both on different days.",
      sections: [
        {
          h: "Time",
          p: "Salinas: 05:30 to 13:00. Colca in one day: 03:00 to 17:30–18:00. Classic Colca: 2 days and 1 night.",
        },
        {
          h: "Altitude and effort",
          p: "Salinas reaches 4,300 m with short walks. The road to Colca passes 4,910 m; the effort depends on whether you choose a vehicle tour or a hike.",
        },
        {
          h: "Price",
          p: "Salinas with breakfast among llamas: S/ 90. Colca full day: S/ 90. One-day hike: S/ 135. Colca 2 days: S/ 200. Entrance fees and meals not included are paid separately.",
        },
      ],
    },
  },
  faq: [
    {
      cat: "Altitude and health",
      q: "Is the altitude dangerous?",
      a: "Most tours go above 4,000 m. Acclimatise for at least one day in Arequipa, stay hydrated and tell your guide if you feel unwell. If you have a health condition, ask your doctor before booking.",
    },
    {
      cat: "Season and wildlife",
      q: "What if there are no flamingos or condors?",
      a: "Sightings depend on the season and the conditions on the day and cannot be guaranteed. The tour runs as planned.",
    },
    {
      cat: "Inclusions",
      q: "What is included and what do I pay separately?",
      a: "Each tour page lists what is and is not included, with the price of entrance fees and meals when we know it.",
    },
    {
      cat: "Cancellation and changes",
      q: "Can I cancel or change the date?",
      a: "The booking is confirmed with full payment in advance. Last-minute cancellations and no-shows are non-refundable. For changes, write to us as early as possible.",
    },
    {
      cat: "Weather",
      q: "What happens if it rains?",
      a: "If weather or road conditions prevent us from operating safely, the order of stops may change. We will let you know through the channel you give us.",
    },
    {
      cat: "Pickup",
      q: "Do you pick me up at my hotel?",
      a: "We pick up from hotels in Arequipa's historic centre. If you are staying outside the centre, we agree on a meeting point.",
    },
    {
      cat: "Languages",
      q: "What language will the guide speak?",
      a: "It depends on the tour: each tour page shows the confirmed languages. This website being in your language does not mean a guide is available in it; tell us your preference in the request.",
    },
    {
      cat: "Group size",
      q: "Are the groups small?",
      a: "We show the maximum group size on each tour page once it is confirmed. Rock climbing, for example, takes a maximum of 4 people.",
    },
    {
      cat: "Children",
      q: "Can children join?",
      a: "It depends on the tour and the altitude. Tell us their ages in the request and we will say which option is suitable. The Misti and Chachani ascents are not suitable for children.",
    },
    {
      cat: "Payments",
      q: "How do I pay?",
      a: "Prices are in soles (PEN) per person. When we confirm availability we tell you the payment methods. We do not ask for payment details on this website.",
    },
    {
      cat: "Accessibility",
      q: "Are the tours accessible for people with reduced mobility?",
      a: "Several routes involve uneven ground and high altitude. Tell us about your situation in the request and we will say honestly what is possible.",
    },
    {
      cat: "Luggage",
      q: "Can I bring luggage?",
      a: "On day tours bring only a small daypack. On two-day tours, light luggage.",
    },
    {
      cat: "Food",
      q: "Are there options for special diets?",
      a: "Write it in the comments of your request. Meals not included are chosen at restaurants along the route.",
    },
    {
      cat: "Responsible behaviour",
      q: "What rules should I follow in the reserve?",
      a: "Do not disturb wildlife, stay on the trails, take your rubbish with you and respect communities and archaeological sites.",
    },
  ],
  legal: {
    terminos: {
      title: "Terms and conditions",
      paras: [
        "Colca Aventuras organises excursions in Arequipa, Salinas Lagoon and Colca Canyon. By requesting a booking you accept these conditions.",
        "Submitting the form is a request, not a booking. The booking is confirmed once we reply with availability and full payment in advance is completed.",
        "Prices are in Peruvian soles (PEN) per person. Entrance fees, meals and activities not included are listed on each tour and paid separately.",
        "Times are approximate. The order of stops may change because of weather, traffic or safety. Wildlife sightings are not guaranteed.",
        "Each participant is responsible for telling us about their health and for bringing the equipment listed on the tour page.",
        "This text is pending legal review. Legal name and tax ID (RUC): to be confirmed.",
      ],
    },
    cancelacion: {
      title: "Cancellation and changes",
      paras: [
        "Full payment in advance is required to confirm any booking.",
        "Once the tour is paid, the booking is confirmed.",
        "Last-minute cancellations and no-shows are non-refundable.",
        "If you need to change your date, write to us as early as possible on WhatsApp or by email and we will check availability.",
        "If we cannot operate a tour because of weather or safety, we will contact you to agree on an alternative.",
      ],
    },
    privacidad: {
      title: "Privacy policy",
      paras: [
        "Controller: Colca Aventuras, Bayoneta 102, San Lázaro, Arequipa, Peru. Contact: lonkohostel@gmail.com.",
        "Data we collect: what you enter in the booking and contact forms (name, email, phone, tour, date, travellers, hotel and comments).",
        "Purpose: to answer your request and manage your booking. Legal basis: your consent, which we record when you submit the form.",
        "We do not sell your data or use it for advertising. We keep it for as long as needed to handle your request and meet legal obligations.",
        "You can ask to access, correct or delete your data by writing to the email address above.",
        "This text is pending legal review.",
      ],
    },
    cookies: {
      title: "Cookie policy",
      paras: [
        "This website does not use advertising or tracking cookies.",
        "It only uses the technical resources strictly needed for the site to work. That is why we do not show a cookie banner.",
        "If we add analytics or third-party services that use non-essential cookies in the future, we will ask for your consent first.",
      ],
    },
    reclamaciones: {
      title: "Complaints book",
      paras: [
        "If you want to file a complaint about our services, write to lonkohostel@gmail.com or on WhatsApp at +51 971 518 033 with your name, the date of the tour and the details of what happened.",
        "You can also file it in person at our office: Bayoneta 102, San Lázaro, Arequipa.",
        "The official Libro de Reclamaciones form will be available here once the company's legal name and tax ID (RUC) are confirmed.",
      ],
    },
    accesibilidad: {
      title: "Accessibility statement",
      paras: [
        "We want everyone to be able to use this website. Our goal is to meet WCAG 2.2 level AA.",
        "The site can be used with a keyboard, has alternative text on images, respects the reduced-motion preference and keeps sufficient contrast.",
        "If you find a barrier, write to lonkohostel@gmail.com and tell us the page and the device. We will look into it.",
      ],
    },
  },
  about: {
    intro:
      "Colca Aventuras is a local operator in Arequipa. We run trips to Salinas Lagoon, Colca Canyon and the region's adventure routes, and we believe the best way to sell a tour is to explain it clearly.",
    sections: [
      {
        h: "How we work",
        p: "Every tour shows its departure and return time, the altitude, what is included and what is paid separately. If a detail is not confirmed yet, we say so instead of making it up.",
      },
      {
        h: "Where we are",
        p: "Our office is at Bayoneta 102, in the San Lázaro neighbourhood, inside Arequipa's historic centre, a 10–15 minute walk from the Plaza de Armas. We are available 24 hours a day.",
      },
      {
        h: "Responsible tourism",
        p: "We do not feed or disturb wildlife, we stay on the trails, we leave no rubbish and we respect communities, their property and archaeological sites.",
      },
      {
        h: "Team, licences and legal details",
        p: "We are preparing this section with the names of our guides and drivers, and with the company's legal name, tax ID (RUC) and licences. We will publish it once it is verified.",
      },
    ],
  },
};
export default content;

const etapes = [
  {
    titre: "San Francisco",
    region: "Californie",
    image: "san-francisco",
    jours: [
      {
        titre: "Premiers pas sur la baie",
        programme: "Depuis l’aéroport, prendre le BART vers le centre et poser les valises. Pour se mettre à l’heure locale, longer les quais du Ferry Building jusqu’au Pier 7 et dîner tôt dans North Beach.",
        nuit: "Airbnb à North Beach",
      },
      {
        titre: "Le Golden Gate à vélo",
        programme: "Louer quatre vélos à Fisherman’s Wharf. Rejoindre Crissy Field puis traverser le pont vers Sausalito si le vent le permet. Déjeuner sur le port et rentrer en ferry en vérifiant les places pour les vélos. Prévoir une veste contre la brume.",
        nuit: "Airbnb à North Beach",
      },
      {
        titre: "Alcatraz et les collines",
        programme: "Réserver la première traversée pour Alcatraz depuis le Pier 33. Au retour, explorer Chinatown puis prendre le cable car vers Russian Hill. Terminer par un concours photo dans les virages de Lombard Street.",
        nuit: "Airbnb à North Beach",
      },
    ],
  },
  {
    titre: "Yosemite",
    region: "Californie",
    image: "yosemite",
    jours: [
      {
        titre: "Des collines au granit",
        trajet: ["San Francisco, CA", "Mariposa, CA", "El Portal, CA"], km: 315, minutes: 270,
        programme: "Retirer le SUV de bonne heure et faire les courses avant de quitter la baie. C’est la fête nationale : prévoir des ralentissements. Pause à Mariposa, puis suivre la Merced River par la CA-140 jusqu’au motel.",
        nuit: "Motel à El Portal",
      },
      {
        titre: "Au pied d’El Capitan",
        trajet: ["El Portal, CA", "Yosemite Village Parking, CA"], allerRetour: true, km: 55, minutes: 80,
        programme: "Entrer tôt dans la vallée, stationner une fois et privilégier les navettes disponibles. Marcher jusqu’à Lower Yosemite Fall puis pique-niquer près de Swinging Bridge. Regarder les grimpeurs aux jumelles depuis El Capitan Meadow.",
        nuit: "Motel à El Portal",
      },
    ],
  },
  {
    titre: "Mammoth Lakes",
    region: "Californie",
    image: "mammoth",
    jours: [
      {
        titre: "Traversée de la Sierra Nevada",
        trajet: ["El Portal, CA", "Olmsted Point, CA", "Tenaya Lake, CA", "Tioga Pass, CA", "Mammoth Lakes, CA"], km: 205, minutes: 240,
        programme: "Si Tioga Road est ouverte, s’arrêter à Olmsted Point et au lac Tenaya, puis redescendre vers Lee Vining. En cas de fermeture, remplacer les nuits des 6 et 7 par Bakersfield puis Barstow via Fresno et la CA-58, avant de rejoindre Las Vegas par l’I-15.",
        nuit: "Airbnb à Mammoth Lakes",
      },
      {
        titre: "Les lacs de montagne",
        trajet: ["Mammoth Lakes, CA", "Gull Lake, June Lake, CA", "Grant Lake, Mono County, CA"], allerRetour: true, km: 85, minutes: 100,
        programme: "Prendre la route panoramique de June Lake, marcher sur les rives de Gull Lake et sortir le pique-nique. Après-midi libre à Mammoth pour une balade à vélo ou une pause au chalet avant la grande étape du lendemain.",
        nuit: "Airbnb à Mammoth Lakes",
      },
    ],
  },
  {
    titre: "Las Vegas",
    region: "Nevada",
    image: "vegas",
    jours: [
      {
        titre: "De la montagne aux néons",
        trajet: ["Mammoth Lakes, CA", "Bishop, CA", "Tonopah, NV", "Las Vegas, NV"], km: 590, minutes: 405,
        programme: "Faire le plein et partir tôt. Passer par Bishop, l’US-6 et l’US-95 pour éviter la Vallée de la Mort. Alterner les conducteurs inscrits au contrat et prévoir une vraie pause à Tonopah. Dîner près du motel.",
        nuit: "Motel avec piscine à Las Vegas",
      },
      {
        titre: "Une journée à Las Vegas",
        programme: "Matinée piscine puis visite du Neon Museum selon les horaires et la chaleur. L’après-midi, choisir un spectacle accessible aux moins de 21 ans. Rejoindre les fontaines du Bellagio en soirée, sans s’attarder dans les espaces de jeu.",
        nuit: "Motel avec piscine à Las Vegas",
      },
    ],
  },
  {
    titre: "Zion & Bryce Canyon",
    region: "Utah",
    image: "bryce",
    jours: [
      {
        titre: "Cap sur les falaises de Zion",
        trajet: ["Las Vegas, NV", "St. George, UT", "Springdale, UT"], km: 260, minutes: 180,
        programme: "Avancer les montres d’une heure en entrant dans l’Utah. Déjeuner à St. George puis s’installer à Springdale. Repérer la navette pour demain et parcourir un tronçon du Pa’rus Trail en fin de journée s’il fait assez frais.",
        nuit: "Motel à Springdale",
      },
      {
        titre: "Le long de la Virgin River",
        programme: "Prendre la navette matinale vers Temple of Sinawava. Suivre Riverside Walk jusqu’au bord de l’eau sans s’engager dans les Narrows. Vérifier les alertes de crue avant de partir. Retour au frais à midi puis balade dans Springdale.",
        nuit: "Motel à Springdale",
      },
      {
        titre: "Les cheminées de fée de Bryce",
        trajet: ["Springdale, UT", "Zion-Mount Carmel Tunnel, UT", "Sunset Point, Bryce Canyon National Park, UT", "Bryce Canyon City, UT"], km: 155, minutes: 150,
        programme: "Traverser l’est de Zion par la route du mont Carmel si elle est ouverte. À Bryce, relier Sunrise Point et Sunset Point par le sentier de crête. Rester en hauteur pour admirer les hoodoos, sans s’exposer en cas d’orage.",
        nuit: "Motel à Bryce Canyon City",
      },
    ],
  },
  {
    titre: "Page & Monument Valley",
    region: "Arizona · Utah",
    image: "monument",
    jours: [
      {
        titre: "Les courbes du Colorado",
        trajet: ["Bryce Canyon City, UT", "Kanab, UT", "Horseshoe Bend Parking, Page, AZ", "Page, AZ"], km: 265, minutes: 195,
        programme: "Passer par Kanab puis rejoindre Page, une heure en arrière en juillet. Après une pause au frais, marcher jusqu’au belvédère de Horseshoe Bend si la température le permet. Emporter de l’eau même pour cette courte balade sans ombre.",
        nuit: "Motel à Page",
      },
      {
        titre: "Antelope Canyon et les mesas",
        trajet: ["Page, AZ", "Lower Antelope Canyon, Page, AZ", "Kayenta, AZ", "Monument Valley Visitor Center, AZ"], km: 215, minutes: 165,
        programme: "Prévoir une visite guidée matinale d’Antelope Canyon, sous réserve des conditions de crue. Confirmer l’heure de rendez-vous avec le guide. Rejoindre Monument Valley à l’heure de la Nation navajo (+1 h sur Page). Admirer les Mittens depuis le belvédère.",
        nuit: "Motel à Monument Valley",
      },
    ],
  },
  {
    titre: "Grand Canyon",
    region: "Arizona",
    image: "canyon",
    jours: [
      {
        titre: "L’entrée par Desert View",
        trajet: ["Monument Valley Visitor Center, AZ", "Cameron, AZ", "Desert View Watchtower, AZ", "Grandview Point, Grand Canyon, AZ", "Tusayan, AZ"], km: 310, minutes: 250,
        programme: "Au lever du soleil, privilégier une excursion avec un guide navajo plutôt que la piste en SUV de location. Partir vers la rive sud du Grand Canyon via Cameron. S’arrêter à Desert View puis à Grandview Point. Reculer la montre d’une heure en quittant le territoire navajo.",
        nuit: "Motel à Tusayan",
      },
      {
        titre: "Panoramas de la rive sud",
        trajet: ["Tusayan, AZ", "Grand Canyon Visitor Center, South Rim, AZ"], allerRetour: true, km: 25, minutes: 40,
        programme: "Lever du soleil à Mather Point, puis balade sur le Rim Trail jusqu’au musée de géologie de Yavapai. Après une pause à l’ombre, utiliser les navettes pour rejoindre les belvédères de Hermit Road. Ne pas descendre dans le canyon par forte chaleur.",
        nuit: "Motel à Tusayan",
      },
    ],
  },
  {
    titre: "Route 66",
    region: "Arizona",
    image: "route66",
    jours: [
      {
        titre: "Enseignes rétro et diners",
        trajet: ["Tusayan, AZ", "Williams, AZ", "Seligman, AZ", "Peach Springs, AZ", "Kingman, AZ"], km: 310, minutes: 240,
        programme: "Prendre le petit déjeuner à Williams, puis rejoindre Seligman et ses vitrines colorées. Suivre la portion historique de la Route 66 par Peach Springs et Hackberry. À Kingman, partager un milkshake et choisir ensemble la playlist du dernier grand trajet.",
        nuit: "Motel à Kingman",
      },
    ],
  },
  {
    titre: "Los Angeles",
    region: "Californie",
    image: "los-angeles",
    jours: [
      {
        titre: "Retour vers le Pacifique",
        trajet: ["Kingman, AZ", "Barstow, CA", "Santa Monica, CA"], km: 550, minutes: 360,
        programme: "Traverser le Mojave par l’I-40 avant les fortes chaleurs, réservoir plein et eau en réserve. Déjeuner à Barstow. Garder une marge pour le trafic de Los Angeles avant de retrouver le Pacifique sur la jetée de Santa Monica.",
        nuit: "Airbnb avec parking à Santa Monica",
      },
      {
        titre: "Hollywood et Griffith Park",
        trajet: ["Santa Monica, CA", "Hollywood Boulevard, Los Angeles, CA", "Griffith Observatory, Los Angeles, CA"], allerRetour: true, km: 65, minutes: 120,
        programme: "Choisir en famille une visite de studios à réserver en amont ou une promenade sur Hollywood Boulevard. En fin d’après-midi, rejoindre l’observatoire Griffith pour voir le panneau Hollywood puis les lumières de la ville.",
        nuit: "Airbnb avec parking à Santa Monica",
      },
      {
        titre: "Santa Monica et Venice Beach",
        programme: "Laisser le SUV au parking. Louer des vélos pour longer la plage jusqu’à Venice, observer les figures au skatepark et flâner le long des canaux. Dernier dîner à quatre face à l’océan : chacun choisit son souvenir préféré du voyage.",
        nuit: "Airbnb avec parking à Santa Monica",
      },
      {
        titre: "Dernier matin en Californie",
        trajet: ["Santa Monica, CA", "Aéroport de Los Angeles (LAX), CA"], km: 20, minutes: 45,
        programme: "Selon l’heure du vol, prendre un dernier brunch près de la plage. Prévoir du temps pour le trafic, le plein, l’état des lieux du SUV et le transfert au terminal de LAX. Vérifier l’heure d’arrivée recommandée par la compagnie.",
      },
    ],
  },
];

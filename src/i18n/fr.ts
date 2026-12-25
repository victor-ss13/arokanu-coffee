import type { Dictionary } from "@/i18n/en";

// French, with "vous". \u00a0 is the space that never breaks: before ":" and "?", and before units
export const fr: Dictionary = {
  meta: {
    home: {
      title: "Arokanu Coffee\u00a0: café vert de Kainantu, Papouasie-Nouvelle-Guinée",
      description:
        "Café vert de Kainantu, traité sur place et préparé pour l'exportation. Une entreprise fictive.",
    },
    coffees: {
      title: "Cafés\u00a0: Arokanu Coffee",
      description: "Lots d'exemple de café vert d'un exportateur fictif de Kainantu.",
    },
    origin: {
      title: "Origine\u00a0: Arokanu Coffee",
      description:
        "À quelle altitude pousse le café près de Kainantu, en Papouasie-Nouvelle-Guinée, et comment il est traité.",
    },
    quality: {
      title: "Qualité et export\u00a0: Arokanu Coffee",
      description:
        "Grades, cribles et documents\u00a0: comment le café vert quitte la Papouasie-Nouvelle-Guinée.",
    },
    request: {
      title: "Demander un échantillon\u00a0: Arokanu Coffee",
      description: "Demandes d'échantillon et de devis à un exportateur fictif de café vert.",
    },
  },
  nav: {
    home: "Accueil",
    coffees: "Cafés",
    origin: "Origine",
    quality: "Qualité et export",
    request: "Demander un échantillon",
  },
  shareImageAlt: "Rangées de caféiers sur un coteau vert",
  a11y: {
    skipToContent: "Aller au contenu",
    menu: "Menu",
    mainNav: "Principale",
    footerNav: "Pied de page",
    language: "Langue",
  },
  demoNotice: "Projet de démonstration. Arokanu Coffee est une entreprise fictive.",
  illustrativeImage: "Image d'illustration",
  illustrativeVideo: "Vidéo d'illustration",
  illustrativeModel: "Modèle 3D d'illustration",
  home: {
    title: "Des hautes terres à votre atelier.",
    text: "Café vert de Kainantu, traité sur place et préparé pour l'exportation.",
    viewLots: "Découvrir les lots",
    photoAlt: "Rangées de caféiers sur un coteau vert",
    meter: {
      farms: {
        place: "Plantations de café près de Kainantu",
        altitude: "1\u00a0300–1\u00a0850\u00a0m",
      },
      port: { place: "Port de Lae", altitude: "Niveau de la mer" },
    },
  },
  lots: {
    title: "Les lots du moment",
    exampleData: "Données d'exemple",
    columns: {
      lot: "Lot",
      altitude: "Altitude",
      grade: "Grade",
      process: "Procédé",
      price: "Prix",
    },
    scale: "échelle",
    processes: { natural: "Nature", washed: "Lavé" },
    pricesTitle: "Les prix par quantité",
    orderSize: "Quantité commandée",
    bag: "sac",
    bags: "sacs",
    bagNote:
      "Un sac contient 60\u00a0kg de café vert, soit environ 132\u00a0lb. Une livre anglo-saxonne (lb) équivaut à 0,454\u00a0kg.",
  },
  coffees: {
    title: "Des cafés verts, lot par lot.",
    text: "Plus vous commandez de sacs, plus le prix par lb baisse. Chaque lot a sa fiche complète, à imprimer ou à enregistrer en PDF.",
    stack: "Pile de sacs de café en 3D. Les flèches gauche et droite la font tourner.",
    bagCount: "Nombre de sacs",
  },
  lotSheet: {
    metaDescription: "Lot d'exemple de café vert d'un exportateur fictif de Kainantu.",
    back: "Tous les cafés",
    region: { label: "Région", value: "Kainantu, Papouasie-Nouvelle-Guinée" },
    print: "Imprimer ou enregistrer en PDF",
    processes: {
      natural: {
        text: "La cerise sèche entière, le fruit encore autour des grains.",
        photoAlt: "Cerises de café en train de sécher, certaines foncées, d'autres encore rouges",
      },
      washed: {
        text: "Le fruit est d'abord retiré, puis les grains sont lavés et séchés.",
        photoAlt: "Grains de café en train de sécher dans des bacs en bois",
      },
    },
  },
  processing: {
    title: "De la cerise au café vert.",
    process: "Procédé lavé",
    steps: ["Cueillette", "Dépulpage", "Fermentation", "Lavage", "Séchage", "Tri"],
    photoAlt: "Grains de café vert vus de dessus",
    turnBean: "Faire tourner le grain de café vert",
  },
  origin: {
    title: "Les hautes terres de Kainantu.",
    text: "Ici, le café se cultive entre 1\u00a0300 et 1\u00a0850\u00a0m, selon deux importateurs.",
    photoAlt: "Cerises de café, vertes et rouges, le long d'une branche",
    source: "Source\u00a0:",
    sources: "Sources\u00a0:",
    facts: {
      altitude: {
        value: "1\u00a0300–1\u00a0850\u00a0m",
        text: "Altitude de plantations de café près de Kainantu, d'après deux fourchettes publiées.",
      },
      growers: {
        value: "Au moins 85\u00a0%",
        text: "Part du café du pays qui vient de petits producteurs.",
      },
      harvest: {
        value: "De mai à septembre",
        text: "La récolte principale en Papouasie-Nouvelle-Guinée. Une autre, plus petite, suit en janvier et février.",
      },
    },
    relief: {
      title: "Le café prend de l'altitude.",
      text: "En clair, toutes les terres à l'altitude de ces plantations. La maquette ne dit pas où le café est planté, et Arokanu n'y possède aucune plantation.",
      above: "Au-dessus de 1\u00a0850\u00a0m",
      inside: "1\u00a0300–1\u00a0850\u00a0m",
      below: "Au-dessous de 1\u00a0300\u00a0m",
      scale:
        "Environ 51 × 51\u00a0km. Les hauteurs sont multipliées par 3, avec une courbe de niveau tous les 250\u00a0m.",
      town: "Kainantu",
      label:
        "Maquette en relief des terres autour de Kainantu, où tout ce qui se trouve entre 1\u00a0300 et 1\u00a0850 mètres est mis en évidence. Les flèches du clavier la font tourner.",
      turnLeft: "Tourner à gauche",
      turnRight: "Tourner à droite",
    },
    processes: {
      title: "Lavé ou nature, deux chemins.",
      note: "Durées habituelles, qui n'ont pas été mesurées chez Arokanu.",
      washed: {
        name: "Procédé lavé",
        steps: [
          { name: "Cueillette", text: "Les cerises sont cueillies à la main." },
          {
            name: "Dépulpage",
            text: "Une machine retire la peau et la plus grande partie de la pulpe.",
          },
          {
            name: "Fermentation",
            text: "En 16 à 36\u00a0heures, ce qui reste du fruit se détache.",
          },
          { name: "Lavage", text: "De l'eau propre l'emporte." },
          {
            name: "Séchage",
            text: "Environ 9 à 10\u00a0jours, encore dans une fine enveloppe, la parche.",
          },
          { name: "Tri", text: "La parche est retirée et les grains sont triés." },
        ],
      },
      natural: {
        name: "Procédé nature",
        steps: [
          { name: "Cueillette", text: "Les cerises sont cueillies à la main." },
          {
            name: "Séchage",
            text: "Jusqu'à quatre semaines en cerises entières, ratissées le jour et couvertes la nuit.",
          },
          { name: "Tri", text: "Le fruit sec est retiré et les grains sont triés." },
        ],
      },
    },
  },
  quality: {
    title: "Du tri à l'embarquement.",
    text: "Comment le café vert quitte la Papouasie-Nouvelle-Guinée, d'après les règles publiées. Arokanu est fictive et n'exporte rien.",
    photoAlt:
      "Sac de jute portant l'inscription Papua New Guinea, des grains d'arabica crus et le numéro 166",
    grades: {
      title: "Une lettre pour les défauts.",
      text: "Grains noirs, grains aigres, morceaux de bois et pierres sont des défauts. Moins on en trouve dans un kilo, plus le grade est élevé.",
      list: [
        {
          grade: "A",
          limit: "Jusqu'à 10 par kg",
          cup: "Plein et équilibré, avec un corps et une acidité prononcés.",
        },
        {
          grade: "B",
          limit: "Jusqu'à 30 par kg",
          cup: "Net et régulier, avec une acidité moyenne à élevée.",
        },
        {
          grade: "Y",
          limit: "Jusqu'à 70 par kg",
          cup: "Bon corps et bonne acidité, un peu de fruit, moins homogène.",
        },
        {
          grade: "Y2",
          limit: "Jusqu'à 150 par kg",
          cup: "Irrégulier, avec un corps et une acidité corrects.",
        },
        {
          grade: "Y3",
          limit: "Jusqu'à 30\u00a0% de défauts",
          cup: "Aucun goût désagréable ou étranger.",
        },
      ],
      tray: {
        alt: "Plateau de grains de café vert, vu de dessus",
        start: "À vous de trier\u00a0: retirez les défauts.",
        perKilo: "défauts par kg",
        remove: "Retirer\u00a0:",
        once: "compte une fois.",
        twice: "compte deux fois.",
        good: "Ce grain est bon. Il reste.",
        almost: "C'est assez pour le grade A.",
        clean: "Le tri est terminé.",
        reset: "Remettre les défauts",
        note: "Une illustration. Le plateau représente 100 grammes\u00a0: un défaut compte donc comme dix dans un kilogramme, et seule une partie des bons grains est montrée. Un vrai grade dépend aussi de la couleur, de l'odeur et de la tasse.",
        defects: {
          black: "Grain noir",
          sour: "Grain aigre",
          largeStone: "Grosse pierre",
          mediumStone: "Pierre moyenne",
          largeStick: "Gros morceau de bois",
          mediumStick: "Morceau de bois moyen",
        },
      },
    },
    screens: {
      title: "Un chiffre pour le crible.",
      text: "Les grains passent sur des cribles à trous ronds. A-18, c'est le grade A avec des grains au-dessus du crible 18. Sans chiffre, les tailles sont mélangées.",
      screen: "Crible",
      note: "Les trous sont dessinés plus grands que nature, tous à la même échelle.",
    },
    mark: {
      title: "Trois numéros, un seul lot.",
      text: "Ils figurent dans un cadre sur chaque sac d'exportation, comme sur la photo ci-dessus.",
      parts: [
        {
          digits: "166",
          name: "Le pays",
          text: "La Papouasie-Nouvelle-Guinée, dans la liste de l'International Coffee Organization.",
        },
        {
          digits: "0000",
          name: "L'exportateur",
          text: "Jusqu'à quatre chiffres, attribués par la Coffee Industry Corporation.",
        },
        {
          digits: "00000",
          name: "Le lot",
          text: "Jusqu'à cinq chiffres, comptés par l'exportateur.",
        },
      ],
      note: "Les zéros ne font que tenir la place\u00a0: Arokanu n'existe pas et n'a donc aucun numéro.",
    },
    facts: {
      moisture: {
        value: "8–12,5\u00a0%",
        text: "Taux d'humidité admis pour le café vert à l'exportation.",
      },
      bag: {
        value: "60\u00a0kg",
        text: "Poids net d'un sac d'exportation, en jute neuf et propre.",
      },
      container: {
        value: "21\u00a0600\u00a0kg",
        text: "Le maximum qu'un conteneur de 20\u00a0pieds peut transporter en vrac. Cela équivaut à 360\u00a0sacs.",
      },
    },
    documents: {
      title: "Les papiers du voyage.",
      list: {
        inspection: {
          name: "Contrôle de qualité",
          text: "Des inspecteurs de la Coffee Industry Corporation prélèvent des échantillons et certifient le café avant son départ.",
        },
        license: {
          name: "Licence d'exportation",
          text: "Le même organisme délivre la licence ou enregistre le contrat.",
        },
        originCertificate: {
          name: "Certificat d'origine",
          text: "Il couvre chaque exportation de café et reprend le marquage des sacs.",
        },
        phytosanitary: {
          name: "Certificat phytosanitaire",
          text: "Délivré par l'autorité de quarantaine après l'inspection de la marchandise.",
        },
        customs: {
          name: "Facture, liste de colisage et déclaration",
          text: "Un commissionnaire en douane agréé dépose la déclaration, avec la quantité et la valeur.",
        },
      },
      note: "Un résumé pour un projet d'étude. Les règles changent\u00a0: vérifiez-les auprès de chaque autorité.",
    },
    port: {
      title: "À Lae, le café prend la mer.",
      value: "Environ 90\u00a0%",
      text: "des exportations de café du pays partent de Lae, son plus grand port. La Highlands Highway le relie aux régions du café.",
    },
  },
  request: {
    title: "Tout commence par un échantillon.",
    text: "Choisissez vos lots et indiquez leur destination. Le même formulaire sert pour un devis ou pour toute autre question.",
    demo: "Ce formulaire est une démonstration. Rien de ce que vous saisissez n'est envoyé ni conservé.",
    noScript: "Ce formulaire nécessite JavaScript.",
    topic: "Que souhaitez-vous\u00a0?",
    topics: { sample: "Un échantillon", quote: "Un devis", question: "Autre chose" },
    lots: "Quels lots\u00a0?",
    details: "Vos coordonnées",
    fields: {
      name: "Nom",
      company: "Entreprise",
      email: "E-mail",
      address: "Adresse de livraison, avec le pays",
      port: "Port ou pays de destination",
      question: "Votre question",
      message: "Autre chose à ajouter\u00a0? (facultatif)",
    },
    errors: {
      lots: "Choisissez au moins un lot.",
      name: "Saisissez votre nom.",
      company: "Saisissez le nom de votre entreprise.",
      email: "Saisissez une adresse e-mail, comme name@example.com.",
      destination: "Indiquez où le café doit être livré.",
      message: "Écrivez votre question.",
    },
    submit: "Envoyer la demande",
    result: {
      title: "Rien n'a été envoyé.",
      text: "Ceci est une démonstration. Un véritable exportateur recevrait ceci\u00a0:",
    },
  },
  closing: {
    title: "Goûtez d'abord, achetez ensuite.",
    text: "Dites-nous quels lots vous tentent et où envoyer l'échantillon.",
    videoAlt: "Café versé d'une carafe en verre dans une tasse blanche",
    playVideo: "Lire la vidéo",
    pauseVideo: "Mettre la vidéo en pause",
  },
  footer: {
    contactText: "Échantillons, devis et autres questions\u00a0:",
    contactLink: "Nous contacter",
    statement:
      "Arokanu Coffee n'existe pas. L'entreprise, ses lots et ses prix ont été inventés pour un projet d'étude.",
    photos: "Photos d'Unsplash\u00a0:",
  },
  notFound: {
    metaTitle: "Page introuvable\u00a0: Arokanu Coffee",
    title: "Cette page n'existe pas.",
    text: "Le lien est peut-être ancien ou mal saisi.",
    home: "Retour à l'accueil",
  },
};

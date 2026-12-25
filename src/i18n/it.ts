import type { Dictionary } from "@/i18n/en";

// Italian, with "tu". \u00a0 keeps a number and its unit on the same line
export const it: Dictionary = {
  meta: {
    home: {
      title: "Arokanu Coffee: caffè crudo da Kainantu, Papua Nuova Guinea",
      description:
        "Caffè crudo di Kainantu, lavorato all'origine e preparato per l'esportazione. Un'azienda fittizia.",
    },
    coffees: {
      title: "Caffè: Arokanu Coffee",
      description: "Lotti di esempio di caffè crudo di un esportatore fittizio di Kainantu.",
    },
    origin: {
      title: "Origine: Arokanu Coffee",
      description:
        "A che quota cresce il caffè vicino a Kainantu, in Papua Nuova Guinea, e come viene lavorato.",
    },
    quality: {
      title: "Qualità ed export: Arokanu Coffee",
      description: "Gradi, crivelli e documenti: come il caffè crudo lascia la Papua Nuova Guinea.",
    },
    request: {
      title: "Richiedi un campione: Arokanu Coffee",
      description: "Richieste di campioni e preventivi a un esportatore fittizio di caffè crudo.",
    },
  },
  nav: {
    home: "Home",
    coffees: "Caffè",
    origin: "Origine",
    quality: "Qualità ed export",
    request: "Richiedi un campione",
  },
  shareImageAlt: "Filari di piante di caffè su un pendio verde",
  a11y: {
    skipToContent: "Vai al contenuto",
    menu: "Menu",
    mainNav: "Principale",
    footerNav: "Piè di pagina",
    language: "Lingua",
  },
  demoNotice: "Progetto demo. Arokanu Coffee è un'azienda fittizia.",
  illustrativeImage: "Immagine illustrativa",
  illustrativeVideo: "Video illustrativo",
  illustrativeModel: "Modello 3D illustrativo",
  home: {
    title: "Dagli altopiani alla tua torrefazione.",
    text: "Caffè crudo di Kainantu, lavorato all'origine e preparato per l'esportazione.",
    viewLots: "Scopri i lotti",
    photoAlt: "Filari di piante di caffè su un pendio verde",
    meter: {
      farms: { place: "Piantagioni di caffè vicino a Kainantu", altitude: "1.300–1.850\u00a0m" },
      port: { place: "Porto di Lae", altitude: "Livello del mare" },
    },
  },
  lots: {
    title: "Lotti disponibili",
    exampleData: "Dati di esempio",
    columns: {
      lot: "Lotto",
      altitude: "Altitudine",
      grade: "Grado",
      process: "Lavorazione",
      price: "Prezzo",
    },
    scale: "scala",
    processes: { natural: "Naturale", washed: "Lavato" },
    pricesTitle: "Prezzi per quantità",
    orderSize: "Quantità ordinata",
    bag: "sacco",
    bags: "sacchi",
    bagNote:
      "Ogni sacco contiene 60\u00a0kg di caffè crudo, circa 132\u00a0lb. Una libbra (lb) equivale a 0,454\u00a0kg.",
  },
  coffees: {
    title: "Caffè crudo, lotto per lotto.",
    text: "Più sacchi ordini, meno costa la libbra. Ogni lotto ha la sua scheda completa, da stampare o salvare in PDF.",
    stack: "Pila di sacchi di caffè in 3D. Le frecce sinistra e destra la fanno ruotare.",
    bagCount: "Numero di sacchi",
  },
  lotSheet: {
    metaDescription: "Lotto di esempio di caffè crudo di un esportatore fittizio di Kainantu.",
    back: "Tutti i caffè",
    region: { label: "Regione", value: "Kainantu, Papua Nuova Guinea" },
    print: "Stampa o salva in PDF",
    processes: {
      natural: {
        text: "La ciliegia si essicca intera, con il frutto ancora attorno ai chicchi.",
        photoAlt: "Ciliegie di caffè in essiccazione, alcune scure e altre ancora rosse",
      },
      washed: {
        text: "Prima si toglie il frutto, poi i chicchi vengono lavati ed essiccati.",
        photoAlt: "Chicchi di caffè in essiccazione in cassoni di legno",
      },
    },
  },
  processing: {
    title: "Dalla ciliegia al caffè crudo.",
    process: "Processo lavato",
    steps: ["Raccolta", "Spolpatura", "Fermentazione", "Lavaggio", "Essiccazione", "Selezione"],
    photoAlt: "Chicchi di caffè crudo visti dall'alto",
    turnBean: "Ruota il chicco di caffè crudo",
  },
  origin: {
    title: "Gli altopiani di Kainantu.",
    text: "Qui il caffè si coltiva tra 1.300 e 1.850\u00a0m, secondo due importatori.",
    photoAlt: "Ciliegie di caffè, verdi e rosse, lungo un ramo",
    source: "Fonte:",
    sources: "Fonti:",
    facts: {
      altitude: {
        value: "1.300–1.850\u00a0m",
        text: "Altitudine delle piantagioni di caffè vicino a Kainantu, da due intervalli pubblicati.",
      },
      growers: {
        value: "Almeno l'85%",
        text: "Quanta parte del caffè del Paese nasce da piccoli produttori.",
      },
      harvest: {
        value: "Da maggio a settembre",
        text: "Il raccolto principale in Papua Nuova Guinea. Tra gennaio e febbraio ce n'è un altro, più piccolo.",
      },
    },
    relief: {
      title: "Le quote del caffè.",
      text: "La fascia chiara è tutta la terra alla quota di quelle piantagioni. Non dice dove il caffè è piantato, e Arokanu lì non ha piantagioni.",
      above: "Sopra 1.850\u00a0m",
      inside: "1.300–1.850\u00a0m",
      below: "Sotto 1.300\u00a0m",
      scale:
        "Circa 51 × 51\u00a0km. Le altezze sono triplicate, con una curva di livello ogni 250\u00a0m.",
      town: "Kainantu",
      label:
        "Modello in rilievo del territorio intorno a Kainantu, con tutto ciò che sta tra 1.300 e 1.850 metri in evidenza. Le frecce lo fanno ruotare.",
      turnLeft: "Ruota a sinistra",
      turnRight: "Ruota a destra",
    },
    processes: {
      title: "Lavato o naturale, due strade.",
      note: "Tempi abituali, non misurati da Arokanu.",
      washed: {
        name: "Processo lavato",
        steps: [
          { name: "Raccolta", text: "Le ciliegie si raccolgono a mano." },
          {
            name: "Spolpatura",
            text: "Una macchina toglie la buccia e la maggior parte della polpa.",
          },
          { name: "Fermentazione", text: "In 16-36 ore si stacca ciò che resta del frutto." },
          { name: "Lavaggio", text: "L'acqua pulita lo porta via." },
          {
            name: "Essiccazione",
            text: "Circa 9-10 giorni, ancora dentro una pellicola sottile, il pergamino.",
          },
          {
            name: "Selezione",
            text: "Il pergamino viene rimosso e i chicchi vengono selezionati.",
          },
        ],
      },
      natural: {
        name: "Processo naturale",
        steps: [
          { name: "Raccolta", text: "Le ciliegie si raccolgono a mano." },
          {
            name: "Essiccazione",
            text: "Fino a quattro settimane in ciliegie intere, rastrellate di giorno e coperte di notte.",
          },
          {
            name: "Selezione",
            text: "Il frutto secco viene rimosso e i chicchi vengono selezionati.",
          },
        ],
      },
    },
  },
  quality: {
    title: "Dal crivello alla nave.",
    text: "Il viaggio del caffè crudo fuori dalla Papua Nuova Guinea, secondo le regole pubblicate. Arokanu è fittizia e non esporta nulla.",
    photoAlt:
      "Sacco di iuta con la scritta Papua New Guinea, chicchi di arabica crudi e il numero 166",
    grades: {
      title: "La lettera parla dei difetti.",
      text: "Chicchi neri, chicchi acidi, legnetti e pietre sono difetti. Meno ne trovi in un chilo, più alto è il grado.",
      list: [
        {
          grade: "A",
          limit: "Fino a 10 per kg",
          cup: "Pieno ed equilibrato, con corpo e acidità pronunciati.",
        },
        {
          grade: "B",
          limit: "Fino a 30 per kg",
          cup: "Pulito e regolare, con acidità da media ad alta.",
        },
        {
          grade: "Y",
          limit: "Fino a 70 per kg",
          cup: "Buon corpo e buona acidità, un po' di frutta, meno uniforme.",
        },
        {
          grade: "Y2",
          limit: "Fino a 150 per kg",
          cup: "Irregolare, con corpo e acidità discreti.",
        },
        {
          grade: "Y3",
          limit: "Fino al 30% di difetti",
          cup: "Nessun sapore sgradevole o estraneo.",
        },
      ],
      tray: {
        alt: "Vassoio di chicchi di caffè crudo, visto dall'alto",
        start: "Prova tu: togli i difetti.",
        perKilo: "difetti per kg",
        remove: "Togli:",
        once: "conta una volta.",
        twice: "conta due volte.",
        good: "Questo chicco è buono. Resta.",
        almost: "Basta per il grado A.",
        clean: "Vassoio pulito. Non c'è altro da togliere.",
        reset: "Rimetti i difetti",
        note: "È un'illustrazione. Il vassoio rappresenta 100 grammi, quindi un difetto vale come dieci in un chilogrammo, e si vede solo una parte dei chicchi buoni. Un grado reale dipende anche dal colore, dall'odore e dalla tazza.",
        defects: {
          black: "Chicco nero",
          sour: "Chicco acido",
          largeStone: "Pietra grande",
          mediumStone: "Pietra media",
          largeStick: "Legnetto grande",
          mediumStick: "Legnetto medio",
        },
      },
    },
    screens: {
      title: "Il numero parla del crivello.",
      text: "I chicchi passano su crivelli a fori rotondi. A-18 vuol dire grado A, chicchi sopra il crivello 18. Senza numero, le dimensioni sono miste.",
      screen: "Crivello",
      note: "I fori sono disegnati più grandi del vero, tutti nella stessa scala.",
    },
    mark: {
      title: "Tre numeri, un solo lotto.",
      text: "Sono nel riquadro di ogni sacco da esportazione, come nella foto in alto.",
      parts: [
        {
          digits: "166",
          name: "Il Paese",
          text: "La Papua Nuova Guinea, nell'elenco dell'International Coffee Organization.",
        },
        {
          digits: "0000",
          name: "L'esportatore",
          text: "Fino a quattro cifre, assegnate dalla Coffee Industry Corporation.",
        },
        {
          digits: "00000",
          name: "Il lotto",
          text: "Fino a cinque cifre, contate dall'esportatore.",
        },
      ],
      note: "Gli zeri tengono solo il posto: Arokanu non esiste, quindi non ha numeri.",
    },
    facts: {
      moisture: {
        value: "8–12,5%",
        text: "Umidità ammessa nel caffè crudo al momento dell'esportazione.",
      },
      bag: {
        value: "60\u00a0kg",
        text: "Peso netto di un sacco da esportazione, in iuta nuova e pulita.",
      },
      container: {
        value: "21.600\u00a0kg",
        text: "Il massimo che un container da 20 piedi può portare alla rinfusa. Equivale a 360 sacchi.",
      },
    },
    documents: {
      title: "I documenti di viaggio.",
      list: {
        inspection: {
          name: "Ispezione di qualità",
          text: "Gli ispettori della Coffee Industry Corporation prelevano campioni e certificano il caffè prima della partenza.",
        },
        license: {
          name: "Licenza di esportazione",
          text: "Lo stesso ente rilascia la licenza o registra il contratto.",
        },
        originCertificate: {
          name: "Certificato di origine",
          text: "Accompagna ogni esportazione di caffè e riporta la marcatura dei sacchi.",
        },
        phytosanitary: {
          name: "Certificato fitosanitario",
          text: "Rilasciato dall'autorità di quarantena dopo l'ispezione della merce.",
        },
        customs: {
          name: "Fattura, distinta dei colli e dichiarazione",
          text: "Uno spedizioniere doganale autorizzato presenta la dichiarazione, con quantità e valore.",
        },
      },
      note: "Un riassunto per un progetto di studio. Le regole cambiano: verificale con ciascuna autorità.",
    },
    port: {
      title: "Da Lae, via mare.",
      value: "Circa il 90%",
      text: "delle esportazioni di caffè del Paese parte da Lae, il suo porto più grande. La Highlands Highway lo collega alle regioni del caffè.",
    },
  },
  request: {
    title: "Tutto parte da un campione.",
    text: "Scegli i lotti e dicci dove spedirli. Con lo stesso modulo puoi chiedere un preventivo o farci altre domande.",
    demo: "Questo modulo è una demo. Nulla di ciò che scrivi viene inviato o salvato.",
    noScript: "Questo modulo richiede JavaScript.",
    topic: "Cosa ti serve?",
    topics: { sample: "Un campione", quote: "Un preventivo", question: "Altro" },
    lots: "Quali lotti?",
    details: "I tuoi dati",
    fields: {
      name: "Nome",
      company: "Azienda",
      email: "Email",
      address: "Indirizzo di consegna, con il Paese",
      port: "Porto o Paese di destinazione",
      question: "La tua domanda",
      message: "Altro da aggiungere? (facoltativo)",
    },
    errors: {
      lots: "Scegli almeno un lotto.",
      name: "Inserisci il tuo nome.",
      company: "Inserisci il nome della tua azienda.",
      email: "Inserisci un indirizzo email, come name@example.com.",
      destination: "Indica dove deve arrivare il caffè.",
      message: "Scrivi la tua domanda.",
    },
    submit: "Invia la richiesta",
    result: {
      title: "Non è stato inviato nulla.",
      text: "Questa è una demo. Un vero esportatore riceverebbe questo:",
    },
  },
  closing: {
    title: "Prima l'assaggio, poi l'ordine.",
    text: "Dicci quali lotti vuoi assaggiare e dove spedire il campione.",
    videoAlt: "Caffè versato da una caraffa di vetro in una tazza bianca",
    playVideo: "Riproduci il video",
    pauseVideo: "Metti in pausa il video",
  },
  footer: {
    contactText: "Campioni, preventivi e altre domande:",
    contactLink: "Contattaci",
    statement:
      "Arokanu Coffee non esiste. L'azienda, i suoi lotti e i suoi prezzi sono stati inventati per un progetto di studio.",
    photos: "Foto da Unsplash:",
  },
  notFound: {
    metaTitle: "Pagina non trovata: Arokanu Coffee",
    title: "Questa pagina non c'è.",
    text: "Il link potrebbe essere vecchio o scritto male.",
    home: "Torna alla home",
  },
};

import type { Dictionary } from "@/i18n/en";

// German, with "Sie". \u00a0 keeps a number and its unit on the same line, and \u00ad is where a
// long word may break
export const de: Dictionary = {
  meta: {
    home: {
      title: "Arokanu Coffee: Rohkaffee aus Kainantu, Papua-Neuguinea",
      description:
        "Rohkaffee, in Kainantu aufbereitet und für den Export vorbereitet. Ein fiktives Unternehmen.",
    },
    coffees: {
      title: "Kaffees: Arokanu Coffee",
      description: "Beispielpartien Rohkaffee eines fiktiven Exporteurs in Kainantu.",
    },
    origin: {
      title: "Herkunft: Arokanu Coffee",
      description: "Wo bei Kainantu in Papua-Neuguinea Kaffee wächst und wie er aufbereitet wird.",
    },
    quality: {
      title: "Qualität & Export: Arokanu Coffee",
      description:
        "Wie Rohkaffee in Papua-Neuguinea klassifiziert und für den Export vorbereitet wird.",
    },
    request: {
      title: "Muster anfordern: Arokanu Coffee",
      description: "Muster- und Angebotsanfragen an einen fiktiven Rohkaffee-Exporteur.",
    },
  },
  nav: {
    home: "Startseite",
    coffees: "Kaffees",
    origin: "Herkunft",
    quality: "Qualität & Export",
    request: "Muster anfordern",
  },
  shareImageAlt: "Reihen von Kaffeepflanzen an einem grünen Hang",
  a11y: {
    skipToContent: "Zum Inhalt springen",
    menu: "Menü",
    mainNav: "Hauptnavigation",
    footerNav: "Fußzeile",
    language: "Sprache",
  },
  demoNotice: "Demoprojekt. Arokanu Coffee ist ein fiktives Unternehmen.",
  illustrativeImage: "Symbolbild",
  illustrativeVideo: "Symbolvideo",
  illustrativeModel: "Illustratives 3D-Modell",
  home: {
    title: "Vom Hochland in Ihre Rösterei.",
    text: "Rohkaffee, in Kainantu aufbereitet und für den Export vorbereitet.",
    viewLots: "Aktuelle Partien ansehen",
    photoAlt: "Reihen von Kaffeepflanzen an einem grünen Hang",
    meter: {
      farms: { place: "Kaffeefarmen bei Kainantu", altitude: "1.300–1.850\u00a0m" },
      port: { place: "Hafen von Lae", altitude: "Meereshöhe" },
    },
  },
  lots: {
    title: "Aktuelle Partien",
    exampleData: "Beispieldaten",
    columns: {
      lot: "Partie",
      altitude: "Anbauhöhe",
      grade: "Klasse",
      process: "Aufbereitung",
      price: "Preis",
    },
    scale: "Skala",
    processes: { natural: "Natural", washed: "Gewaschen" },
    pricesTitle: "Preis nach Bestellmenge",
    orderSize: "Bestellmenge",
    bag: "Sack",
    bags: "Säcke",
    bagNote: "Jeder Sack enthält 60\u00a0kg Rohkaffee, etwa 132\u00a0lb.",
  },
  coffees: {
    title: "Rohkaffee nach Partien.",
    text: "Je größer die Bestellung, desto niedriger der Preis pro Pfund (lb). Öffnen Sie eine Partie, um das vollständige Datenblatt zu sehen, zu drucken oder als PDF zu speichern.",
    stack: "3D-Stapel aus Kaffeesäcken. Mit den Pfeiltasten links und rechts drehen Sie ihn.",
    bagCount: "Anzahl der Säcke",
  },
  lotSheet: {
    metaDescription: "Beispielpartie Rohkaffee eines fiktiven Exporteurs in Kainantu.",
    back: "Alle Kaffees",
    region: { label: "Region", value: "Kainantu, Papua-Neuguinea" },
    print: "Drucken oder als PDF speichern",
    processes: {
      natural: {
        text: "Als ganze Kirsche getrocknet, das Fruchtfleisch bleibt um die Bohnen.",
        photoAlt: "Kaffeekirschen beim Trocknen, einige dunkel, einige noch rot",
      },
      washed: {
        text: "Das Fruchtfleisch wird entfernt, die Bohnen werden vor dem Trocknen gewaschen.",
        photoAlt: "Kaffeebohnen beim Trocknen in Holzkästen",
      },
    },
  },
  processing: {
    title: "Von der Kirsche zur Rohbohne.",
    process: "Gewaschene Aufbereitung",
    steps: ["Ernten", "Entpulpen", "Fermentieren", "Waschen", "Trocknen", "Sortieren"],
    photoAlt: "Rohe Kaffeebohnen von oben gesehen",
    turnBean: "Rohkaffeebohne drehen",
  },
  origin: {
    title: "Das Hochland um Kainantu.",
    text: "Die Kaffeefarmen liegen hier auf 1.300 bis 1.850\u00a0m, so die Angaben zweier Importeure.",
    photoAlt: "Grüne und rote Kaffeekirschen an einem Zweig",
    source: "Quelle:",
    sources: "Quellen:",
    facts: {
      altitude: {
        value: "1.300–1.850\u00a0m",
        text: "Höhenlage von Kaffeefarmen bei Kainantu, aus zwei veröffentlichten Angaben.",
      },
      growers: {
        value: "Mindestens 85\u00a0%",
        text: "Anteil des Kaffees im Land, den Kleinbauern anbauen.",
      },
      harvest: {
        value: "Mai bis September",
        text: "Haupternte in Papua-Neuguinea. Eine kleinere folgt im Januar und Februar.",
      },
    },
    relief: {
      title: "Kaffeeland nach Höhe.",
      text: "Das helle Band zeigt alles Land auf der Höhe dieser Farmen. Es zeigt nicht, wo Kaffee angebaut wird, und Arokanu hat dort keine Farm.",
      above: "Über 1.850\u00a0m",
      inside: "1.300–1.850\u00a0m",
      below: "Unter 1.300\u00a0m",
      scale:
        "Etwa 51 × 51\u00a0km. Die Höhen sind dreifach überhöht, mit einer Höhenlinie alle 250\u00a0m.",
      town: "Kainantu",
      label:
        "Reliefmodell des Gebiets um Kainantu. Alles zwischen 1.300 und 1.850 Metern ist hervorgehoben. Mit den Pfeiltasten drehen Sie es.",
      turnLeft: "Nach links drehen",
      turnRight: "Nach rechts drehen",
    },
    processes: {
      title: "Zwei Wege von der Kirsche zur Rohbohne.",
      note: "Übliche Zeiten, nicht bei Arokanu gemessen.",
      washed: {
        name: "Gewaschene Aufbereitung",
        steps: [
          { name: "Ernten", text: "Die Kirschen werden von Hand gepflückt." },
          {
            name: "Entpulpen",
            text: "Eine Maschine entfernt die Haut und den größten Teil des Fruchtfleischs.",
          },
          { name: "Fermentieren", text: "In 16 bis 36 Stunden löst sich der Rest der Frucht." },
          { name: "Waschen", text: "Sauberes Wasser spült ihn weg." },
          { name: "Trocknen", text: "Etwa 9 bis 10 Tage, noch in der dünnen Pergamenthaut." },
          {
            name: "Sortieren",
            text: "Die Pergamenthaut wird abgeschält, die Bohnen werden sortiert.",
          },
        ],
      },
      natural: {
        name: "Natürliche Aufbereitung",
        steps: [
          { name: "Ernten", text: "Die Kirschen werden von Hand gepflückt." },
          {
            name: "Trocknen",
            text: "Bis zu vier Wochen als ganze Kirsche, tagsüber gewendet und nachts abgedeckt.",
          },
          {
            name: "Sortieren",
            text: "Die trockene Frucht wird abgeschält, die Bohnen werden sortiert.",
          },
        ],
      },
    },
  },
  quality: {
    title: "Von der Klasse bis zum Hafen.",
    text: "Wie Rohkaffee Papua-Neuguinea verlässt, nach den veröffentlichten Regeln des Landes. Arokanu ist fiktiv und exportiert nichts.",
    photoAlt: "Jutesack mit dem Aufdruck Papua New Guinea, rohen Arabica-Bohnen und der Nummer 166",
    grades: {
      title: "Der Buchstabe zählt die Defekte.",
      text: "Schwarze Bohnen, saure Bohnen, Holzstücke und Steine sind Defekte. Je weniger davon in einem Kilogramm, desto höher die Klasse.",
      list: [
        {
          grade: "A",
          limit: "Bis zu 10 pro kg",
          cup: "Voll und ausgewogen, mit ausgeprägtem Körper und deutlicher Säure.",
        },
        {
          grade: "B",
          limit: "Bis zu 30 pro kg",
          cup: "Sauber und gleichmäßig, mit mittlerer bis hoher Säure.",
        },
        {
          grade: "Y",
          limit: "Bis zu 70 pro kg",
          cup: "Guter Körper und gute Säure, etwas Frucht, weniger einheitlich.",
        },
        {
          grade: "Y2",
          limit: "Bis zu 150 pro kg",
          cup: "Ungleichmäßig, mit ordentlichem Körper und ordentlicher Säure.",
        },
        { grade: "Y3", limit: "Bis zu 30\u00a0% Defekte", cup: "Kein Fehl- oder Fremdgeschmack." },
      ],
      tray: {
        alt: "Tablett mit rohen Kaffeebohnen, von oben gesehen",
        start: "Nehmen Sie die Defekte heraus.",
        perKilo: "Defekte pro kg",
        remove: "Herausnehmen:",
        once: "zählt einfach.",
        twice: "zählt doppelt.",
        good: "Eine gute Bohne. Sie bleibt.",
        almost: "Das reicht für Klasse A.",
        clean: "Es gibt nichts mehr herauszunehmen.",
        reset: "Defekte zurücklegen",
        note: "Eine Illustration. Das Tablett steht für 100 Gramm, ein Defekt zählt also wie zehn in einem Kilogramm, und nur ein Teil der guten Bohnen ist zu sehen. Eine echte Einstufung hängt auch von Farbe, Geruch und Geschmack in der Tasse ab.",
        defects: {
          black: "Schwarze Bohne",
          sour: "Saure Bohne",
          largeStone: "Großer Stein",
          mediumStone: "Mittlerer Stein",
          largeStick: "Großes Holzstück",
          mediumStick: "Mittleres Holzstück",
        },
      },
    },
    screens: {
      title: "Die Zahl ist die Größe.",
      text: "Die Bohnen laufen durch Siebe mit runden Löchern. A-18 steht für Klasse A mit Bohnen über Sieb 18. Eine Klasse ohne Zahl mischt die Größen.",
      screen: "Sieb",
      note: "Die Löcher sind größer als in Wirklichkeit gezeichnet, alle im selben Maßstab.",
    },
    mark: {
      title: "Drei Nummern führen zu einer Partie zurück.",
      text: "Jeder Exportsack trägt sie in einem Kasten, wie auf dem Foto oben.",
      parts: [
        {
          digits: "166",
          name: "Das Land",
          text: "Papua-Neuguinea in der Liste der International Coffee Organization.",
        },
        {
          digits: "0000",
          name: "Der Exporteur",
          text: "Bis zu vier Ziffern, vergeben von der Coffee Industry Corporation.",
        },
        {
          digits: "00000",
          name: "Die Partie",
          text: "Bis zu fünf Ziffern, vom Exporteur fortlaufend gezählt.",
        },
      ],
      note: "Die Nullen sind nur Platzhalter: Arokanu existiert nicht und hat daher keine Nummern.",
    },
    facts: {
      moisture: {
        value: "8–12,5\u00a0%",
        text: "Zulässiger Wassergehalt von Rohkaffee beim Export.",
      },
      bag: {
        value: "60\u00a0kg",
        text: "Nettogewicht eines Exportsacks aus neuer, sauberer Jute.",
      },
      container: {
        value: "21.600\u00a0kg",
        text: "Höchstmenge, die ein 20-Fuß-Container lose laden darf. Das entspricht 360 Säcken.",
      },
    },
    documents: {
      title: "Die Papiere, die mitreisen.",
      list: {
        inspection: {
          name: "Qualitätsprüfung",
          text: "Prüfer der Coffee Industry Corporation nehmen Proben und zertifizieren den Kaffee vor der Ausfuhr.",
        },
        license: {
          name: "Exportlizenz",
          text: "Dieselbe Behörde erteilt die Lizenz oder registriert den Vertrag.",
        },
        originCertificate: {
          name: "Ursprungszeugnis",
          text: "Begleitet jede Kaffeeausfuhr und wiederholt die Kennzeichnung der Säcke.",
        },
        phytosanitary: {
          name: "Pflanzen\u00adgesundheits\u00adzeugnis",
          text: "Wird von der Quarantäne\u00adbehörde ausgestellt, nachdem sie die Ware geprüft hat.",
        },
        customs: {
          name: "Rechnung, Packliste und Zollanmeldung",
          text: "Ein zugelassener Zollagent reicht die Anmeldung mit Menge und Wert ein.",
        },
      },
      note: "Eine Zusammenfassung für ein Studienprojekt. Regeln ändern sich: Prüfen Sie sie bei der jeweiligen Behörde.",
    },
    port: {
      title: "Dann das Schiff, in Lae.",
      value: "Rund 90\u00a0%",
      text: "der Kaffeeexporte des Landes gehen über Lae, den größten Hafen. Der Highlands Highway verbindet ihn mit den Kaffeeregionen.",
    },
  },
  request: {
    title: "Beginnen Sie mit einem Muster.",
    text: "Wählen Sie die Partien und nennen Sie das Ziel. Für Angebote und andere Fragen dient dasselbe Formular.",
    demo: "Dieses Formular ist eine Demo. Ihre Eingaben werden weder gesendet noch gespeichert.",
    noScript: "Dieses Formular benötigt JavaScript.",
    topic: "Was benötigen Sie?",
    topics: { sample: "Ein Muster", quote: "Ein Angebot", question: "Etwas anderes" },
    lots: "Welche Partien?",
    details: "Ihre Angaben",
    fields: {
      name: "Name",
      company: "Unternehmen",
      email: "E-Mail",
      address: "Lieferadresse mit Land",
      port: "Zielhafen oder Zielland",
      question: "Ihre Frage",
      message: "Noch etwas? (optional)",
    },
    errors: {
      lots: "Wählen Sie mindestens eine Partie.",
      name: "Geben Sie Ihren Namen ein.",
      company: "Geben Sie den Namen Ihres Unternehmens ein.",
      email: "Geben Sie eine E-Mail-Adresse ein, zum Beispiel name@example.com.",
      destination: "Geben Sie an, wohin der Kaffee gehen soll.",
      message: "Schreiben Sie Ihre Frage.",
    },
    submit: "Anfrage senden",
    result: {
      title: "Es wurde nichts gesendet.",
      text: "Dies ist eine Demo. Ein echter Exporteur würde Folgendes erhalten:",
    },
  },
  closing: {
    title: "Erst probieren, dann kaufen.",
    text: "Sagen Sie uns, welche Partien Sie interessieren und wohin das Muster gehen soll.",
    videoAlt: "Kaffee wird aus einer Glaskanne in eine weiße Tasse gegossen",
    playVideo: "Video abspielen",
    pauseVideo: "Video anhalten",
  },
  footer: {
    contactText: "Muster, Angebote und andere Fragen:",
    contactLink: "Kontakt",
    statement:
      "Arokanu Coffee existiert nicht. Das Unternehmen, seine Partien und seine Preise wurden für ein Studienprojekt erfunden.",
    photos: "Fotos von Unsplash:",
  },
  notFound: {
    metaTitle: "Seite nicht gefunden: Arokanu Coffee",
    title: "Diese Seite gibt es nicht.",
    text: "Der Link ist vielleicht veraltet oder falsch geschrieben.",
    home: "Zur Startseite",
  },
};

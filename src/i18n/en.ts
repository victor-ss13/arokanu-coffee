import type { PageKey } from "@/config/pages";

// The title and description of each page, for search engines and link previews
const meta: Record<PageKey, { title: string; description: string }> = {
  home: {
    title: "Arokanu Coffee: green coffee from Kainantu, Papua New Guinea",
    description: "Green coffee processed in Kainantu and prepared for export. A fictional company.",
  },
  coffees: {
    title: "Coffees: Arokanu Coffee",
    description: "Example lots of green coffee from a fictional exporter in Kainantu.",
  },
  origin: {
    title: "Origin: Arokanu Coffee",
    description: "Where coffee grows near Kainantu, Papua New Guinea, and how it is processed.",
  },
  quality: {
    title: "Quality & Export: Arokanu Coffee",
    description: "How green coffee is graded and prepared for export from Papua New Guinea.",
  },
  request: {
    title: "Request a sample: Arokanu Coffee",
    description: "Sample and quote requests for a fictional green coffee exporter.",
  },
};

const nav: Record<PageKey, string> = {
  home: "Home",
  coffees: "Coffees",
  origin: "Origin",
  quality: "Quality & Export",
  request: "Request a sample",
};

// Every visible or spoken text lives here, never inside a component.
export const en = {
  meta,
  nav,
  shareImageAlt: "Rows of coffee plants on a green hillside",
  a11y: {
    skipToContent: "Skip to content",
    menu: "Menu",
    mainNav: "Main",
    footerNav: "Footer",
  },
  demoNotice: "Demo project. Arokanu Coffee is a fictional company.",
  illustrativeImage: "Illustrative image",
  illustrativeVideo: "Illustrative video",
  illustrativeModel: "Illustrative 3D model",
  home: {
    title: "From the highlands to your roastery.",
    text: "Green coffee processed in Kainantu and prepared for export.",
    viewLots: "View current lots",
    photoAlt: "Rows of coffee plants on a green hillside",
    meter: {
      farms: { place: "Coffee farms near Kainantu", altitude: "1,300–1,850 m" },
      port: { place: "Port of Lae", altitude: "Sea level" },
    },
  },
  lots: {
    title: "Current lots",
    exampleData: "Example data",
    columns: {
      lot: "Lot",
      altitude: "Altitude",
      grade: "Grade",
      process: "Process",
      price: "Price",
    },
    scale: "scale", // "Altitude (scale 1,300–1,850 m)"
    processes: { natural: "Natural", washed: "Washed" },
    pricesTitle: "Price by order size",
    orderSize: "Order size",
    bag: "bag",
    bags: "bags",
    bagNote: "Each bag holds 60 kg of green coffee, about 132 lb.",
  },
  coffees: {
    title: "Green coffee by the lot.",
    text: "The larger the order, the lower the price per pound. Open a lot for its full sheet, ready to print or save as a PDF.",
    stack: "Stack of coffee bags in 3D. The left and right arrow keys turn it.",
    bagCount: "Number of bags",
  },
  lotSheet: {
    metaDescription: "Example lot of green coffee from a fictional exporter in Kainantu.",
    back: "All coffees",
    region: { label: "Region", value: "Kainantu, Papua New Guinea" },
    print: "Print or save as PDF",
    processes: {
      natural: {
        text: "Dried as whole cherries, with the fruit still around the beans.",
        photoAlt: "Coffee cherries drying, some dark and some still red",
      },
      washed: {
        text: "The fruit is removed and the beans are washed before drying.",
        photoAlt: "Coffee beans drying in wooden beds",
      },
    },
  },
  processing: {
    title: "From cherry to green bean.",
    process: "Washed process", // the natural lot has other steps
    steps: ["Picking", "Pulping", "Fermenting", "Washing", "Drying", "Sorting"],
    photoAlt: "Green coffee beans, seen from above",
    turnBean: "Turn the green coffee bean",
  },
  origin: {
    title: "The highlands around Kainantu.",
    text: "Coffee farms here stand between 1,300 and 1,850\u00a0m, according to two importers.",
    photoAlt: "Coffee cherries, green and red, along a branch",
    source: "Source:",
    sources: "Sources:",
    facts: {
      altitude: {
        value: "1,300–1,850 m",
        text: "Altitude of coffee farms near Kainantu, from two published ranges.",
      },
      growers: {
        value: "At least 85%",
        text: "Share of the country's coffee that smallholders grow.",
      },
      harvest: {
        value: "May to September",
        text: "Main harvest in Papua New Guinea. A smaller one follows in January and February.",
      },
    },
    relief: {
      title: "Coffee country by altitude.",
      text: "The light band is all the land at the altitude of those farms. It does not show where coffee is planted, and Arokanu has no farm on it.",
      above: "Above 1,850 m",
      inside: "1,300–1,850 m",
      below: "Below 1,300 m",
      scale: "About 51 × 51 km. Heights are drawn 3 times taller, with a contour line every 250 m.",
      town: "Kainantu",
      label:
        "Relief model of the land around Kainantu, with everything between 1,300 and 1,850 meters highlighted. The arrow keys turn it.",
      turnLeft: "Turn left",
      turnRight: "Turn right",
    },
    processes: {
      title: "Two ways from cherry to green bean.",
      note: "Typical times, not measured at Arokanu.",
      washed: {
        name: "Washed process",
        steps: [
          { name: "Picking", text: "Cherries are picked by hand." },
          { name: "Pulping", text: "A machine takes off the skin and most of the fruit." },
          { name: "Fermenting", text: "16 to 36 hours loosen what is left of the fruit." },
          { name: "Washing", text: "Clean water carries it away." },
          { name: "Drying", text: "About 9 to 10 days, still inside a thin skin." },
          { name: "Sorting", text: "The skin is hulled off and the beans are sorted." },
        ],
      },
      natural: {
        name: "Natural process",
        steps: [
          { name: "Picking", text: "Cherries are picked by hand." },
          {
            name: "Drying",
            text: "Up to four weeks as whole cherries, raked by day and covered at night.",
          },
          { name: "Sorting", text: "The dry fruit is hulled off and the beans are sorted." },
        ],
      },
    },
  },
  quality: {
    title: "From the grade to the port.",
    text: "How green coffee leaves Papua New Guinea, by its published rules. Arokanu is fictional and exports nothing.",
    photoAlt:
      "Jute sack printed with Papua New Guinea, raw arabica coffee beans and the number 166",
    grades: {
      title: "The letter counts the defects.",
      text: "Black beans, sour beans, sticks and stones are defects. The fewer in a kilogram, the higher the grade.",
      list: [
        {
          grade: "A",
          limit: "Up to 10 per kg",
          cup: "Full and balanced, with pronounced body and acidity.",
        },
        {
          grade: "B",
          limit: "Up to 30 per kg",
          cup: "Clean and regular, with medium to high acidity.",
        },
        {
          grade: "Y",
          limit: "Up to 70 per kg",
          cup: "Good body and acidity, some fruit, less uniform.",
        },
        { grade: "Y2", limit: "Up to 150 per kg", cup: "Irregular, with fair body and acidity." },
        { grade: "Y3", limit: "Up to 30% defects", cup: "No foul or foreign flavor." },
      ],
      tray: {
        alt: "Tray of green coffee beans, seen from above",
        start: "Take out the defects.",
        perKilo: "defects per kg",
        remove: "Take out:",
        once: "counts once.",
        twice: "counts twice.",
        good: "A good bean. It stays.",
        almost: "Enough for grade A.",
        clean: "Nothing left to take out.",
        reset: "Put the defects back",
        note: "An illustration. The tray stands for 100 grams, so one defect counts as ten in a kilogram, and only some of the good beans are shown. A real grade also depends on the color, the smell and the cup.",
        defects: {
          black: "Black bean",
          sour: "Sour bean",
          largeStone: "Large stone",
          mediumStone: "Medium stone",
          largeStick: "Large stick",
          mediumStick: "Medium stick",
        },
      },
    },
    screens: {
      title: "The number is the size.",
      text: "Beans are sifted through screens with round holes. A-18 is grade A with beans above screen 18. A grade without a number mixes sizes.",
      screen: "Screen",
      note: "The holes are drawn larger than life, all to the same scale.",
    },
    mark: {
      title: "Three numbers lead back to one lot.",
      text: "Every export bag carries them in a box, like the one in the photo above.",
      parts: [
        {
          digits: "166",
          name: "The country",
          text: "Papua New Guinea, in the list of the International Coffee Organization.",
        },
        {
          digits: "0000",
          name: "The exporter",
          text: "Up to four digits, given by the Coffee Industry Corporation.",
        },
        {
          digits: "00000",
          name: "The lot",
          text: "Up to five digits, counted by the exporter.",
        },
      ],
      note: "The zeros only hold the place: Arokanu does not exist, so it has no numbers.",
    },
    facts: {
      moisture: { value: "8–12.5%", text: "Water that green coffee may hold when it is exported." },
      bag: { value: "60 kg", text: "Net weight of an export bag, in new and clean jute." },
      container: {
        value: "21,600 kg",
        text: "The most a 20-foot container may carry in bulk. It equals 360 bags.",
      },
    },
    documents: {
      title: "The papers that go with it.",
      list: {
        inspection: {
          name: "Quality inspection",
          text: "Inspectors of the Coffee Industry Corporation take samples and certify the coffee before it leaves.",
        },
        license: {
          name: "Export license",
          text: "The same corporation issues the license or registers the contract.",
        },
        originCertificate: {
          name: "Certificate of origin",
          text: "Covers each export of coffee and repeats the mark of the bags.",
        },
        phytosanitary: {
          name: "Phytosanitary certificate",
          text: "Issued by the quarantine authority after it inspects the goods.",
        },
        customs: {
          name: "Invoice, packing list and declaration",
          text: "A licensed customs broker lodges the declaration, with the quantity and the value.",
        },
      },
      note: "A summary for a study project. Rules change: check them with each authority.",
    },
    port: {
      title: "Then the ship, in Lae.",
      value: "About 90%",
      text: "of the country's coffee exports leave from Lae, its largest port. The Highlands Highway links it to the coffee regions.",
    },
  },
  request: {
    title: "Start with a sample.",
    text: "Choose the lots and say where they should go. Quotes and other questions use the same form.",
    demo: "This form is a demo. Nothing you type is sent or stored.",
    noScript: "This form needs JavaScript.",
    topic: "What do you need?",
    topics: { sample: "A sample", quote: "A quote", question: "Something else" },
    lots: "Which lots?",
    details: "Your details",
    fields: {
      name: "Name",
      company: "Company",
      email: "Email",
      address: "Delivery address, with the country",
      port: "Destination port or country",
      question: "Your question",
      message: "Anything else? (optional)",
    },
    errors: {
      lots: "Choose at least one lot.",
      name: "Enter your name.",
      company: "Enter the name of your company.",
      email: "Enter an email address, like name@example.com.",
      destination: "Enter where the coffee should go.",
      message: "Write your question.",
    },
    submit: "Send request",
    result: {
      title: "Nothing was sent.",
      text: "This is a demo. A real exporter would receive this:",
    },
  },
  closing: {
    title: "Taste it before you buy it.",
    text: "Tell us which lots interest you and where to send the sample.",
    videoAlt: "Coffee poured from a glass jug into a white cup",
    playVideo: "Play video",
    pauseVideo: "Pause video",
  },
  footer: {
    contactText: "Samples, quotes and other questions:",
    contactLink: "Contact us",
    statement:
      "Arokanu Coffee does not exist. The company, its lots and its prices were invented for a study project.",
    photos: "Photos from Unsplash:",
  },
  placeholder: "This page is still being built.",
  notFound: {
    metaTitle: "Page not found: Arokanu Coffee",
    title: "This page isn't here.",
    text: "The link may be old or mistyped.",
    home: "Back to home",
  },
};

// The base language defines the shape: a missing key in another language breaks the build
export type Dictionary = typeof en;

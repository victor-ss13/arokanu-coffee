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

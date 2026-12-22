// The photos the site uses. Sources and licenses are in CREDITS.md.
const config = {
  inputDir: "images/work", // originals, never committed
  outputDir: "public/images/work", // copies without metadata, committed
  widths: [480, 828, 1200, 1600, 2048], // capped at each photo's own width
  quality: 72,
  photos: [
    // Home, hero: only the coffee rows. The crop starts below a tractor that is spraying the field
    {
      name: "coffee-hillside",
      crop: { left: 1400, top: 1950, width: 2990, height: 1794 },
      portrait: { left: 700, width: 1196, resize: 1100, quality: 65 },
    },
    // Home, processing: only the beans, without the wall and the rim of the basket
    { name: "green-beans", crop: { left: 0, top: 2200, width: 3330, height: 2800 } },
    // Origin
    { name: "coffee-branch" },
    // Origin, washed process
    { name: "drying-washed", quality: 55 },
    // Origin, natural process
    { name: "drying-natural", quality: 55 },
    // Quality & Export: only the sack from Papua New Guinea
    { name: "coffee-sacks", crop: { left: 2750, top: 250, width: 2250, height: 3494 } },
  ],
};

export default config;

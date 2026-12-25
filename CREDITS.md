# Credits

Items marked **TO CONFIRM** are not verified yet. None may remain at publishing.

## Photos

All from Unsplash, under the [Unsplash License](https://unsplash.com/license), collected 2026-12-22. They are illustrative: none shows Arokanu, which does not exist, and none is presented as Kainantu. Each one needs the caption "Illustrative image".

| File in `public/images/work/` | Photo | Author | Used for | Edits |
| --- | --- | --- | --- | --- |
| `coffee-hillside-*` | [zOVRgigQMQA](https://unsplash.com/photos/a-lush-green-hillside-covered-in-lots-of-trees-zOVRgigQMQA) | Projeto Café Gato-Mourisco | Home, hero; also `public/images/share.jpg` | Cropped to the coffee rows, which leaves out a tractor spraying; separate crop for phones |
| `green-beans-*` | [m4RoI2SxA-o](https://unsplash.com/photos/raw-green-coffee-beans-in-basket-m4RoI2SxA-o) | stephan de MARANTHI | Home, processing | Cropped to the beans |
| `coffee-branch-*` | [p7xchIkJrJA](https://unsplash.com/photos/a-bunch-of-coffee-beans-hanging-from-a-tree-p7xchIkJrJA) | David Restrepo | Origin | None |
| `drying-washed-*` | [119ijF4bWzo](https://unsplash.com/photos/a-row-of-wooden-boats-sitting-on-top-of-a-pile-of-gravel-119ijF4bWzo) | Jonathan Sanchez | Origin, washed process; sheets of the washed lots | None |
| `drying-natural-*` | [RqvgyrWPccE](https://unsplash.com/photos/dried-and-fresh-coffee-beans-side-by-side-RqvgyrWPccE) | Hi zhee | Origin, natural process; sheets of the natural lots | None |
| `coffee-sacks-*` | [1JRQNpbakjM](https://unsplash.com/photos/brown-sack-lot-close-up-photography-1JRQNpbakjM) | Diego Catto | Quality & Export | Cropped to the sack marked "Papua New Guinea" |

## Video

| File in `public/videos/` | Video | Used for | Edits |
| --- | --- | --- | --- |
| `coffee-pour.mp4`, `coffee-pour.webp` | [Mixkit 100253](https://mixkit.co/free-stock-video/pouring-coffee-into-cup-with-cinnamon-sticks-and-beans-100253/) under the "Mixkit Stock Video Free License", read on the page of the video on 2026-12-23 | Home, closing section | Cropped to the left, without sound, 6 s joined into a loop; one frame as the still image |

It is illustrative and needs the caption "Illustrative video".

## 3D models and libraries

- Green bean: modeled in code for this site, in `src/components/green-bean/createBean.ts`. No outside files. `public/images/green-bean.webp` is a picture of it.
- Tray of beans: `public/images/tray.webp` and `public/images/tray-defects.webp` are pictures made with the model of the green bean, plus stones and sticks modeled in code. No outside files. The colors of the black and sour beans are illustrative.
- Coffee bags: modeled in code for this site, in `src/components/bag-stack/createStack.ts`. No outside files. `public/images/bags-*.webp` are pictures of them. The print on the bags is invented. Their size when full is an estimate, from the size of the empty bag under "Copy sources".
- Relief of Kainantu: `public/models/kainantu.bin`, 256 x 256 heights averaged from the [Copernicus DEM GLO-30](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM), longitude 145.64 to 146.10, latitude -6.52 to -6.06. The heights include vegetation and buildings. The license asks for the notice in `src/data/sources.ts`, shown beside the relief. `public/images/relief-kainantu.webp` is a picture of it.
- [Three.js](https://github.com/mrdoob/three.js), copyright 2010-2026 three.js authors, [MIT License](https://github.com/mrdoob/three.js/blob/dev/LICENSE). Draws the bean, the bags and the relief.

## AI-generated material

- `design/generated*.png` and `design/images/generated*.png`: images generated with pen.dev for the mockups, 2026-12-22. They are not used on the site.
- `design/direcao-*.pen`: mockups made with the pen.dev agent, 2026-12-22.

## Copy sources

The company, its lots and its prices are invented. The facts about the region are:

| Claim                                                                        | Source                                                                                      | Date collected | Status                                                       |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | -------------- | ------------------------------------------------------------ |
| Coffee farms near Kainantu, from 1,300 m (lower end of a 1,300–1,600 m range) | [InterAmerican Coffee, Arokara](https://interamericancoffee.com/papua-new-guinea-arokara/)   | 2026-12-22     | Published by the importer, about farms unrelated to this site |
| Coffee farms near Kainantu, up to 1,850 m (upper end of a 1,700–1,850 m range) | [Sucafina, Baroida Estate](https://sucafina.com/na/offerings/baroida-estate-washed)          | 2026-12-22     | Published by the importer, about farms unrelated to this site |
| Export bags of Papua New Guinea: 60 kg of coffee, jute, 1,020–1,070 mm long and 535–610 mm wide when empty | [Coffee Industry Corporation, Appendix 4](https://www.cic.org.pg/wp-content/uploads/2021/08/APPENDIX-4.pdf) | 2026-12-24 | Published by the coffee authority of the country. The site states only the 60 kg |
| Smallholders grow at least 85% of the coffee of Papua New Guinea; main harvest from May to September, a smaller one in January and February | [Sucafina, Papua New Guinea](https://www.sucafina.com/na/origins/papua-new-guinea) | 2026-12-24 | Published by the importer |
| Cherries picked by hand near Kainantu | [InterAmerican Coffee, Arokara](https://interamericancoffee.com/papua-new-guinea-arokara/) | 2026-12-24 | Published by the importer, about farms unrelated to this site |
| Washed: pulping by machine, 16 to 36 hours of fermentation. Natural: up to four weeks of drying as cherries, raked by day and covered at night | [Institute of Food Technologists](https://www.ift.org/food-technology-magazine/how-coffee-is-processed) | 2026-12-24 | About coffee in general, not about the region |
| Washed coffee dries in about 9 to 10 days; hulling takes off the dry skin | [FAO](https://www.fao.org/4/ae939e/ae939e08.htm) | 2026-12-24 | About coffee in general, not about the region |
| Export grades A, B, Y, Y2 and Y3 with their limits of defects and cup; how much each defect counts; screens 15 to 20 in millimeters; moisture from 8 to 12.5%; 60 kg of coffee in a new, clean jute bag; at most 21,600 kg, or 360 bags, in a bulk 20-foot container; the three numbers of the mark; samples taken by inspectors | [Coffee Industry Corporation, Appendix 4](https://www.cic.org.pg/wp-content/uploads/2021/08/APPENDIX-4.pdf) | 2026-12-24 | Published by the coffee authority of the country, dated 2016 |
| Grade names such as A-18; the grades of 2021 replaced the older ones | [Coffee Strategies](https://www.coffeestrategies.com/2021/08/26/new-papua-new-guinea-coffee-grades-implemented/?amp=1) | 2026-12-24 | Trade press |
| Certificate of origin for every export, with the mark of the bags | [International Coffee Organization, ICC 102-9](https://ico.org/documents/cy2019-20/icc-102-9-r2e-rules-certificates-origin.pdf) | 2026-12-24 | Rules of the organization, with exceptions such as samples up to 60 kg |
| Export license or contract registration; invoice, packing list and customs declaration | [PNG Customs Service](https://customs.gov.pg/trade/export_procedures) | 2026-12-24 | Published by the customs service |
| Phytosanitary certificates issued after inspection | [NAQIA, at UNCTAD](https://unctad.org/system/files/non-official-document/TAB_31.05.22_National_Agriculture_Quarantine_and_Inspection_Authority.pdf) | 2026-12-24 | About exports in general, not only coffee. Presentation of 2022 |
| About 90% of coffee exports leave from Lae, the largest port; the Highlands Highway links it to the highlands | [Logistics Cluster](https://d10.dlca.logcluster.org/node/5183) | 2026-12-24 | The page has no date |

## Fonts

Loaded with `next/font` in `src/styles/fonts.ts`. The site serves the files itself. Hanken Grotesk is downloaded from Google Fonts at build time.

`src/styles/fonts/newsreader-latin.woff2` is the Latin file of Google Fonts, collected 2026-12-25 and cut with the instancer of fonttools 4.69.1 to `opsz` 20 to 72 and `wght` 400 to 500. The drawing is the same and the file goes from 132 KB to 65 KB. The copyright and the license stay inside it.

`src/styles/fonts/noto-serif-jp-headings.woff2` is Noto Serif JP of Google Fonts, collected 2026-12-25 and cut with fonttools 4.69.1 to weight 400 and to the Japanese characters of `src/i18n/ja.ts`. Only the Japanese pages download it. A character that is not in it shows in the font of the visitor's system. To cut it again, with `NotoSerifJP[wght].ttf` from Google Fonts and Python (`pip install fonttools brotli`):

```sh
fonttools varLib.instancer "NotoSerifJP[wght].ttf" wght=400 -o NotoSerifJP-400.ttf
pyftsubset NotoSerifJP-400.ttf --text-file=src/i18n/ja.ts --flavor=woff2 --layout-features=palt,kern,locl --name-IDs='*' --output-file=src/styles/fonts/noto-serif-jp-headings.woff2
```

| Font | Copyright | License |
| --- | --- | --- |
| [Newsreader](https://github.com/productiontype/Newsreader) | 2020 The Newsreader Project Authors | [SIL Open Font License 1.1](https://github.com/google/fonts/blob/main/ofl/newsreader/OFL.txt) |
| [Noto Serif JP](https://github.com/notofonts/noto-cjk) | 2012 Google Inc. | [SIL Open Font License 1.1](https://github.com/google/fonts/blob/main/ofl/notoserifjp/OFL.txt) |
| [Hanken Grotesk](https://github.com/marcologous/hanken-grotesk) | 2021 The Hanken Grotesk Project Authors | [SIL Open Font License 1.1](https://github.com/google/fonts/blob/main/ofl/hankengrotesk/OFL.txt) |

## Translations

German, Italian, French, Brazilian Portuguese and Japanese were written with Claude on 2026-12-25. Each one has its own copy, for the roasters and importers who read it, and not a word for word translation; the facts, the numbers and the sources are those of the English text. **No native speaker has reviewed German, Italian, French or Japanese.** The names of the companies, of the lots and of the public bodies are not translated, and the credit of the elevation data stays in English, as its license asks.

## Icons

None yet.

## Logo

The symbol was drawn in code for this project with Claude, 2026-12-24, with no outside files: `design/logo/`, `src/components/brand-mark/BrandMark.tsx`, the icons in `src/app/` and `public/images/logo.png`. The name in the logo files is Newsreader turned into outlines; its license is under "Fonts".

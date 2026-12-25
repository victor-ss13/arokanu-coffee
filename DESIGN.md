---
# These values are the source of src/styles/_tokens.scss. Keep both in step.
name: "Arokanu Coffee"
description: "Fictional exporter of green coffee from Kainantu, Papua New Guinea: dark highland opening, warm paper below, trade data in plain sight"
colors:
  bg: "#F6F0E1"
  surface: "#FFFDF7"
  surface-strong: "#E3D3AE"
  text: "#10292B"
  muted: "#4B5F5E"
  accent: "#7A4F12"
  accent-hover: "#5E3B0C"
  line: "#DDD3BC"
  line-strong: "#66736F"
  focus: "#10292B"
colors-dark:
  bg: "#10292B"
  surface: "#1B3A3C"
  text: "#EDF3F1"
  muted: "#A9C0BC"
  accent: "#F2B84B"
  accent-hover: "#FFCF78"
  line: "#2F4D4E"
  line-strong: "#7F9A96"
  focus: "#EDF3F1"
typography:
  h1:
    fontFamily: "Newsreader"
    fontSize: "clamp(min(2.75rem, 14vw), 6.6667vw, 6rem)"
    fontWeight: "400"
    lineHeight: "1.02"
    letterSpacing: "-0.025em"
  display:
    fontFamily: "Newsreader"
    fontSize: "clamp(min(2.75rem, 14vw), 5.5556vw, 5rem)"
    fontWeight: "400"
    lineHeight: "1.02"
    letterSpacing: "-0.0225em"
  h2:
    fontFamily: "Newsreader"
    fontSize: "clamp(min(2.375rem, 11vw), 3.3334vw, 3rem)"
    fontWeight: "400"
    lineHeight: "1.05"
    letterSpacing: "-0.015em"
  h3:
    fontFamily: "Newsreader"
    fontSize: "clamp(min(1.875rem, 9vw), 2.5vw, 2.25rem)"
    fontWeight: "400"
    lineHeight: "1.1"
    letterSpacing: "-0.01em"
  figure:
    fontFamily: "Newsreader"
    fontSize: "clamp(min(1.375rem, 7vw), 2.0834vw, 1.875rem)"
    fontWeight: "400"
    lineHeight: "1.2"
  price:
    fontFamily: "Hanken Grotesk"
    fontSize: "min(1.375rem, 7vw)"
    fontWeight: "600"
    lineHeight: "1.3"
  body:
    fontFamily: "Hanken Grotesk"
    fontSize: "1.125rem"
    fontWeight: "400"
    lineHeight: "1.5"
  label:
    fontFamily: "Hanken Grotesk"
    fontSize: "1rem"
    fontWeight: "500"
    lineHeight: "1.3"
  small:
    fontFamily: "Hanken Grotesk"
    fontSize: "0.875rem"
    fontWeight: "400"
    lineHeight: "1.35"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "24": "24px"
  "32": "32px"
  "48": "48px"
  "64": "64px"
  "96": "96px"
  "128": "128px"
rounded:
  sm: "2px"
  md: "4px"
  lg: "8px"
---

# Arokanu Coffee: DESIGN.md

## Overview

Status: source of truth. Direction D, approved on 2026-12-22 with four adjustments, listed under "Changes from the mockup". The mockup is `design/direcao-d.pen`. Where the two differ, this file wins.

**Creative North Star: "From the highlands to the cupping table"**

The page opens inside a coffee garden, dark and green, and then moves to warm paper where a buyer can read altitude, grade, process and price. Photos say where coffee grows; the lots panel says what can be ordered. Depth comes from paper overlapping photos. Motion explains height, order and the product itself.

**Key characteristics:**

- Dark opening and dark closing, light paper between them. A page may have one more dark band in the middle, when a 3D model or a photo fills it.
- A large, quiet serif for names and headings; a plain sans for data.
- The altitude meter in the opening, repeated in small in every lot.
- Gold marks the action on dark green. Bronze does the same job on paper.

### Principles (testable)

1. "Request a sample" is visible on the first screen at 390 x 800 and 1440 x 900.
2. The hero photo shows coffee plants, not only mountains.
3. Every lot shows altitude, grade, process and price without a click.
4. Two neighboring sections never differ by background color alone: a panel, a photo or an overlap also separates them.
5. Every example, illustrative image and demo statement is labeled where it appears.

## Colors

Two sets with the same role names. The light set is the default (`:root`). A dark section sets `data-theme="dark"`, which gives the same tokens the dark values, so a component works in both without a color of its own.

### Light (default)

| Token          | Value   | Use                                                     |
| -------------- | ------- | ------------------------------------------------------- |
| bg             | #F6F0E1 | Page background                                         |
| surface        | #FFFDF7 | Lots panel, cards, forms                                |
| surface-strong | #E3D3AE | The processing steps block. Site-specific token         |
| text           | #10292B | Primary text                                            |
| muted          | #4B5F5E | Secondary text on solid backgrounds                     |
| accent         | #7A4F12 | Links, buttons on paper, altitude marks, the steps line |
| accent-hover   | #5E3B0C | Hover of the accent                                     |
| line           | #DDD3BC | Decorative dividers only, never on `surface-strong`     |
| line-strong    | #66736F | Borders of controls                                     |
| focus          | #10292B | Focus outline                                           |

### Dark (`data-theme="dark"`: openings, the relief band of the Origin page, closing section, footer)

| Token        | Value   | Use                                     |
| ------------ | ------- | --------------------------------------- |
| bg           | #10292B | Section background and photo shade      |
| surface      | #1B3A3C | Demo notice, open phone menu            |
| text         | #EDF3F1 | Primary text, links and the hero meter  |
| muted        | #A9C0BC | Secondary text on solid backgrounds     |
| accent       | #F2B84B | Button background, cherry of the logo   |
| accent-hover | #FFCF78 | Hover of the button background          |
| line         | #2F4D4E | Decorative dividers only                |
| line-strong  | #7F9A96 | Borders of controls                     |
| focus        | #EDF3F1 | Focus outline                           |

The cherry of the logo is the one place where `accent` (dark) is not a button.

Button text is `--color-bg` in both sets: paper on bronze, dark green on gold.

## Contrast (WCAG 2.x)

Computed from the hex values above.

| Foreground         | Background           | Ratio   | Allowed for                 |
| ------------------ | -------------------- | ------- | --------------------------- |
| text               | bg                   | 13.44:1 | Text                        |
| text               | surface              | 15.02:1 | Text                        |
| text               | surface-strong       | 10.33:1 | Text                        |
| muted              | bg                   | 5.96:1  | Text                        |
| muted              | surface              | 6.66:1  | Text                        |
| muted              | surface-strong       | 4.58:1  | Text, no smaller than label |
| accent             | bg                   | 6.25:1  | Links, marks, button        |
| accent             | surface              | 6.99:1  | Links, marks                |
| accent             | surface-strong       | 4.80:1  | Marks, links                |
| accent-hover       | bg                   | 8.77:1  | Links, button               |
| accent-hover       | surface              | 9.80:1  | Links                       |
| line-strong        | bg                   | 4.35:1  | Borders of controls         |
| line-strong        | surface              | 4.86:1  | Borders of controls         |
| text (dark)        | bg (dark)            | 13.60:1 | Text, focus outline         |
| text (dark)        | surface (dark)       | 10.89:1 | Text, focus outline         |
| muted (dark)       | bg (dark)            | 7.97:1  | Text                        |
| muted (dark)       | surface (dark)       | 6.38:1  | Text                        |
| bg (dark)          | accent (dark)        | 8.54:1  | Button text                 |
| bg (dark)          | accent-hover (dark)  | 10.51:1 | Button text                 |
| line-strong (dark) | bg (dark)            | 5.07:1  | Borders of controls         |
| line-strong (dark) | surface (dark)       | 4.06:1  | Borders of controls         |

**Forbidden pairs:**

| Foreground    | Background | Ratio  | Why                                                  |
| ------------- | ---------- | ------ | ---------------------------------------------------- |
| accent (dark) | bg (light) | 1.57:1 | Gold cannot be read, or seen as a control, on paper  |
| line          | bg         | 1.31:1 | Dividers only, never the border of a field or button |
| surface       | bg         | 1.12:1 | Two backgrounds: the difference cannot carry meaning |

**Text over photos.** Samples of the mockup beside the text, at the lightest 2% of the pixels:

| Place                                | Ratio                                        |
| ------------------------------------ | -------------------------------------------- |
| Desktop, lowest sample ("Port of Lae") | 5.07:1                                     |
| Phone, beside "Port of Lae"          | 3.78:1, or 6.76:1 with the added shade below |
| Desktop, new caption position        | 7.87:1 in `muted`                            |

These numbers belong to the generated photo of the mockup. Measure again with the final photo, against the lightest area behind each text, before the hero is accepted.

## Typography

Newsreader for headings, lot names and altitudes: an editorial serif that stays calm at large sizes. Hanken Grotesk for everything a buyer reads or compares. Both are loaded with `next/font`, so they are served by the site itself. The licenses are in `CREDITS.md`. The file of Newsreader holds only weights 400 to 500 and sizes from 20 px up: do not use it outside them.

| Role    | Size, phone to 1440 px / line height | Used for                                 |
| ------- | ------------------------------------ | ---------------------------------------- |
| h1      | 44 to 96 px / 1.02                   | One per page                             |
| display | 44 to 80 px / 1.02                   | Heading of the closing section           |
| h2      | 38 to 48 px / 1.05                   | Section headings                         |
| h3      | 30 to 36 px / 1.1                    | Lot names, processing steps              |
| figure  | 22 to 30 px / 1.2                    | Altitudes in the hero meter              |
| price   | 22 px / 1.3                          | Prices, with `tabular-nums`              |
| body    | 18 px / 1.5                          | Text, links, buttons, navigation         |
| label   | 16 px / 1.3                          | Column names, captions, "Example data"   |
| small   | 14 px / 1.35                         | The demo notice on phones, nothing else  |

**Japanese:** Newsreader and Hanken Grotesk have no Japanese characters. Headings use Noto Serif JP 400, cut to the characters of the dictionary, with a line height of 1.25, no negative letter spacing and line breaks only where the dictionary marks them. Text uses the sans of the visitor's system.

Wordmark: Newsreader 500, 24 px on phones and 30 px from `lg`. Links and navigation use weight 500; buttons and lot actions use 600. Text lines stay under 65 characters. Headings are in sentence case.

## Layout

- Content width 1280 px. Gutter 24 px, 64 px from `lg`. At 1440 px this leaves the 80 px margins of the mockup.
- Breakpoints from the standards: `md` 768, `lg` 1024, `xl` 1440.
- Section padding 64 px, 96 px from `lg`; the closing section uses 128 px from `lg`.
- Header 64 px, 96 px from `lg`.
- Spacing only from the scale. Mockup values outside it move to the nearest step: 14 to 12 or 16, 20 to 16 or 24, 28 to 24 or 32, 36 to 32, 56 to 48 or 64.

**Home, in order:** demo notice, header, hero, current lots, processing, closing section, footer.

- **Hero:** 864 px high at 1440 px and 800 px at 390 px, as minimum heights so that larger text can grow. Text on the left on desktop, at the bottom on phones; the meter on the right in both.
- **Current lots:** from `lg`, the panel rises 160 px over the hero photo. On phones it is a full-width band directly below the hero.
- **Processing:** from `lg`, the photo takes about two thirds of the width and the steps block covers its right edge. On phones the block overlaps the bottom of the photo by 56 px and reaches the right edge of the screen.
- **Closing section:** heading, text and button on the left, the video on the right 42% of the width, up to the edge of the screen. On phones the video comes first.

**Coffees:** a dark opening in one block with the header, with the h1, one sentence, the order sizes and the stack of bags, then the price panel. From `lg`, the stack stands on the right half and the panel rises 96 px over the opening. On phones it is a full-width band directly below.

**Lot sheet (`/coffees/[slug]`):** the data on the left, the photo on the right 38% of the width, up to the edge of the screen. On phones the data comes first and the photo after the actions. The h1 uses the display size, so a lot name fits on one line.

**Origin, in order:** a dark opening in one block with the header, with the h1 in the display size, one sentence and a photo of coffee cherries on the right 42% of the width; three facts about the region on paper, each with its source; the relief on a dark band; the two processes side by side on paper; the closing section. On phones the photo comes after the text, the relief before its text, and the natural process after the washed one.

**Quality & Export, in order:** a dark opening like the one of the Origin page, with the photo of an export sack; how to read a grade, first the letter, with the tray of beans on the right of its table, then the screen size; the mark of the bag on a `surface-strong` panel; three figures about the bag, each with its source; the documents on the left and the port of Lae on the right; the closing section. On phones everything follows in this order, and the tray comes before its table.

**Request:** a dark opening in one block with the header, with the h1 in the display size and one sentence, then the form on a panel. From `lg`, the panel rises 96 px over the opening and has two columns: the request on the left, which stays on the screen while the visitor scrolls, and the details on the right. On phones it is a full-width band directly below, in the same order. There is no closing section, because the form is its destination.

Overlap distances are layout sizes, not spacing, and live in the section's own file.

## Elevation and depth

Depth is paper over a photo. One shadow exists, on the lots panel, the price panel and the form panel from `lg`: `0 16px 40px rgb(16 41 43 / 18%)`, as `--shadow-panel`. Nothing else has a shadow.

## Shapes

- Buttons, fields, panel and steps block: `md` (4 px).
- `lg` (8 px): the card of a lot on phones, nothing else.
- `sm` (2 px): skip link and small marks.
- Photos are square and run to the edge of the screen. No pills, no circles, except the screen holes of the Quality & Export page, which are round in reality.

## Logo

An A made of a coffee leaf, a stem and a cherry, to the left of the name in the wordmark type. Approved on 2026-12-24.

- **Files:** `design/logo/`, symbol and full logo, each for dark backgrounds, for light backgrounds and in one color. On the site, the `BrandMark` component draws the symbol.
- **Colors:** leaf and stem in `text`, cherry in `accent`: gold on dark, bronze on paper. The one-color version is for places that print a single ink. No other colors, shadow or outline.
- **Size:** the symbol is 1.15 times the font size of the name, with 12 px between them. From 48 px down, the symbol alone uses the simple drawing of `src/app/icon.svg`, without the vein of the leaf.
- **Clear space:** at least the diameter of the cherry on every side.
- **Icons:** on a `bg` (dark) tile. `icon.svg` and `favicon.ico` for the browser tab, `apple-icon.png` for the phone, `public/images/logo.png` for the structured data.
- **Link preview:** the full logo over the hero photo, under 55% of `bg` (dark). `node scripts/make-share-image.mjs` builds it.
- The symbol is decoration beside the name, so it is hidden from screen readers. It has no meaning in any language, and the site does not explain it.

## Components

- **Primary button:** `accent` background, `bg` text, 56 px high in sections and 48 px in the header, 32 px of side padding. Hover changes to `accent-hover`. Full width on phones.
- **Text link:** underlined, at least 48 px high as a target. `text` on dark, `accent` on paper.
- **Focus:** 2 px `focus` outline with a 3 px offset on every control.
- **Demo notice:** first line of every page: "Demo project. Arokanu Coffee is a fictional company." It contains nothing else.
- **Header:** over the photo on the home page, not sticky. Logo, Coffees, Origin, Quality & Export, and "Request a sample". On phones, the logo and a 48 px menu button. The language switcher closes the row on desktop and stands beside the menu button on phones.
- **Language switcher:** a 48 px box with a `line-strong` border and the code of the language, such as EN. It opens a list with the name of each language, written in that language, and each one leads to the same page. The current one is underlined and in 600. It works without JavaScript and is not printed.
- **Altitude meter (hero):** a vertical line with two ends, "Coffee farms near Kainantu, 1,300–1,850 m" and "Port of Lae, Sea level". The range joins two published sources about real farms in the region. The Origin page cites both, and the site never says that it is the altitude of an Arokanu farm.
- **Lots panel:** columns Lot, Altitude, Grade, Process, Price and the action, with "Example data" beside the heading. Below `lg`, each lot is a card with its name and price first and every value labeled.
- **Card of a lot (phones and tablets):** in the lots panel and the price panel below `lg`, a `bg` card on the `surface` band, with the `lg` radius, 12 px between cards and no border or shadow. It reaches 12 px past the text on both sides, so the text stays in line with the heading. The name in the h3 size opens each card, so the background is never the only separation. In print, a line separates the lots instead.
- **Altitude mark (lot):** a 64 px line, 52 px on phones, with a 3 px tick. **The scale runs from 1,300 m at the bottom to 1,850 m at the top**, not from sea level. Position from the bottom is `(altitude - 1300) / 550`: 82% for 1,750 m, 55% for 1,600 m and 18% for 1,400 m. The column name states the scale: "Altitude (scale 1,300–1,850 m)"; on phones it is written once above the lots. The mark is `aria-hidden`, because the altitude is always written beside it.
- **Order sizes (Coffees):** three buttons, 1–9, 10–49 and 50+ bags, showing 1, 10 and 50 bags. The chosen one has a `surface` background, a `text` border and a 3 px line. A slider below them picks any number from 1 to 50. The page opens with 10 bags.
- **Stack of bags (Coffees):** a 3D stack on wooden platforms, 25 bags on each, with the number of bags, their weight and a height mark beside it. Dragging sideways or the arrow keys turn it. An image takes its place until the 3D loads, and stays if there is no WebGL. Caption: "Illustrative 3D model". It is not printed.
- **Price panel (Coffees):** one row per lot, one column per order size (1–9, 10–49 and 50+ bags), with "Example data" beside the heading. The first size has the price of the home page. Lot names link to the sheets. The chosen order size is in `text` and bold, with a 3 px `accent` line under its column name; the other prices are `muted`. Below `lg`, each lot is a card and each size is a line with its price on the right.
- **Lot sheet:** altitude with its mark and scale, grade, region, process and the prices by order size, under "Example data". Actions: "Request a sample" as the button and "Print or save as PDF" as a text link. The photo shows the drying of the lot's own process.
- **Print:** the sheet fits one page, A4 or Letter. Navigation, actions and photos stay on the screen; the demo notice, "Example data" and the demo statement are always printed. Dark sections print with the light values.
- **Processing steps:** an ordered list with a line and ticks in `accent`: Picking, Pulping, Fermenting, Washing, Drying, Sorting. **The label "Washed process" stands directly above the list**, because this sequence is not true for the natural lot. The natural process is explained on the Origin page.
- **Green bean (processing):** a 3D bean beside the steps, or below them where there is no room. It is a button: a click or Enter turns it once, and dragging turns it freely. An image takes its place until the 3D loads, and stays if there is no WebGL. Caption: "Illustrative 3D model".
- **Relief (Origin):** a 3D block of the land around Kainantu, about 51 x 51 km, from public elevation data. Below 1,300 m it is `#2B5254`, from 1,300 to 1,850 m `surface-strong`, above that `line-strong` (dark). A legend repeats the three colors with their altitudes, and the text says that the band is not a map of plantations. Dragging, two 48 px buttons or the arrow keys turn it. On phones a finger turns it sideways and the page still scrolls. An image takes its place until the 3D loads, and stays if there is no WebGL. It is not printed.
- **Region facts (Origin):** three figures in the h3 size, one sentence and the link to the source under each.
- **Process comparison (Origin):** a photo, the name and the steps of each process, with the line and ticks of the processing steps. From `lg` the rows are shared, so sorting stands beside sorting and the long drying of the natural process fills the space of four washed steps.
- **Grades (Quality & Export):** the five export grades of the Coffee Industry Corporation, with the letter in the h3 size, the limit of defects in bold and the cup in one sentence. The lots use the same names: A, or A-17 when the size is given.
- **Tray of beans (Quality & Export):** green beans seen from above with ten defects among them: black beans, sour beans, stones and sticks. A click takes a defect out and the grade goes from Y2 to A. The tray stands for 100 grams, so each defect counts ten times in a kilogram; the weights are those of the Coffee Industry Corporation. The table marks the grade of the tray like the chosen size of the price panel: `text` and bold, with a 3 px `accent` line; the others are `muted`. Each defect is a button of at least 48 px. A note says that it is an illustration and that a real grade also depends on the color, the smell and the cup. It is not printed.
- **Screen holes (Quality & Export):** screens 20 to 15 as circles in `text`, 8 px for each millimeter, on one line, with the number and the millimeters below. A note says that they are larger than life and share one scale.
- **Bag mark (Quality & Export):** the slanted box of an export sack, with a 3 px `text` border: 166, 0000 and 00000. Each number is explained below. The note says that the zeros only hold the place, because Arokanu has no numbers.
- **Documents (Quality & Export):** a list with the name in the figure size, one sentence and the source of each. From `lg`, the port stays beside it while it scrolls.
- **Loop video (closing section):** silent, with a 48 px play and pause button always visible. Caption: "Illustrative video".
- **Forms:** label above the field, 48 px minimum height, `line-strong` border, `surface` background. An error is text beside the field, never color alone. In the demo, the form says before and after submitting that nothing is sent.
- **Request form:** the visitor asks for a sample, a quote or something else, and only the fields of that choice appear. A lot link opens it with the lot chosen, and "Contact us" in the footer opens it on "Something else". Each lot shows altitude, grade, process and price, under "Example data"; in a quote, the price follows the order size.
- **Choices (request form):** real radio buttons and checkboxes in boxes at least 48 px high, and the whole box is the target. The chosen one has a `bg` background, a `text` border and a 3 px `accent` line. Each question is in the figure size.
- **Errors (request form):** all appear when the form is submitted, and the focus goes to the first one. A field with an error has a 2 px `text` border and the message in bold below it, which goes away when the field changes.
- **Request summary:** after submitting, a `surface-strong` block below the button says "Nothing was sent." and lists what a real exporter would receive. It goes away when a field changes.
- **Footer:** dark. Navigation, contact, image credits and the demo statement.

## Imagery

- Subjects: coffee plants, cherries, green beans, drying and sorting, highland landscape with coffee in the foreground.
- The hero photo needs dark, quiet areas on the left and at the top right. On phones it needs its own crop.
- Shade: `bg` (dark) gradients from the top and the left on desktop, from the top and the bottom on phones. **On phones, the area behind the meter gets 45% more shade than in the mockup.** Photos are not tinted in any other way.
- Every photo has the caption "Illustrative image" on or directly beside it. **In the desktop hero, it sits inside the photo at the bottom left, aligned with the text and just above the lots panel**, not in the demo notice. Steps block and panel never cover a caption.
- The mockup photos are AI-generated and are placeholders. Final photos come from Unsplash. Origin and license of every image go in `CREDITS.md`.
- Never: smiling models in cafés, latte art, roasted beans as a background, invented farm portraits, certification seals.

## Motion

| What                         | Effect                                        | Duration | Curve                         |
| ---------------------------- | --------------------------------------------- | -------- | ----------------------------- |
| Hero meter line              | Draws once from the port up to the farms, 500ms after the page opens | 1.2s | ease-out |
| Hero photo | Starts 12% larger and comes to rest, once | 2s | cubic-bezier(0.22, 1, 0.36, 1) |
| Panels over a dark opening | Rise 96 px into place, once, from 1024 px | 900ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Altitude mark of a lot | The tick climbs from the base to its altitude | Scroll | linear |
| Facts, parts of the bag mark, papers | Rise into place as they enter the screen | Scroll | linear |
| Holes of the screens | Open from the largest to the smallest | Scroll | linear |
| Bag mark | Printed from left to right | Scroll | linear |
| Page change | One page fades into the next | Browser default | Browser default |
| Processing lines             | Draw with the scroll (`animation-timeline`)  | Scroll   | linear                        |
| Green bean                   | One full turn when it appears, then on demand | 4.5s     | linear                        |
| Bags                         | Fall into place, one after another, on demand | Under 2.5s | Accelerates, as in a fall     |
| Relief                       | Turns with the scroll until the visitor turns it | Scroll | linear                   |
| Defects of the tray          | Rise 24 px and fade out when taken out        | 300ms    | ease-out                      |
| Closing video                | Repeats while on screen, with a pause button  | 6s       | None                          |
| Buttons and links            | Color change on hover                         | 200ms    | ease-out                      |
| Phone menu                   | Opens and closes with opacity and an 8 px vertical move | 200ms    | ease-out                      |

The meter shows height, the steps line shows order, the bean shows the product from every side, the bags show how much an order is, the relief shows the land from more than one side, a defect leaves the tray so that the grade can rise, and the video shows the cup it becomes; that is their reason to move. Blocks that rise never fade, so their text can be read at any moment. The hero is the only photo with a zoom.

**Never animated:** the demo notice, "Example data", captions, headings, prices and every photo but the hero (a panel moves as one piece, with what is in it). The mark of the chosen size changes at once.

**Reduced motion:** every line, tick, hole, photo and block is complete and in place, pages change at once, the bean and the relief turn only by hand, the bags appear in place, the defects disappear at once, the phone menu opens and closes at once, and the video starts only with its button. Color changes remain.

**With the scroll:** each movement ends while its element is still on the screen, except the long lines of the Origin page, which follow the reading. On paper, and in a browser without scroll animations, everything is in its final state.

**Library:** Three.js, only for the 3D models. It loads when the model is near the screen, never with the page. The bags are on the first screen, so they load right after it. If the browser drops a model, as phones do with pages in the background, its image comes back and the model starts again, up to three times.

## Named rules

**The Gold Rule.** Gold is only the background of a button on dark green. It is never text and never appears on paper. There is no red.

**The Coffee in Frame Rule.** A landscape needs coffee plants in it. Mountains alone are not enough.

**The Honest Scale Rule.** A drawn measure states its two ends beside it. A lot outside 1,300 to 1,850 m changes the scale for every lot; it is never clamped.

**The Right Process Rule.** A sequence of steps names the process it belongs to.

**The Label Stays Close Rule.** "Illustrative image" stays with its photo and "Example data" with its data.

## Changes from the mockup

Approved:

1. The altitude mark of the lots uses a 1,300 to 1,850 m scale. It ran from sea level, so the three lots looked the same.
2. The hero caption on desktop moves from the demo notice into the photo.
3. The processing steps carry the label "Washed process".
4. More shade behind the meter on phones.
5. The closing section has a video, and a 3D green bean stands beside the processing steps (2026-12-23).
6. The Coffees page has a 3D stack of bags that follows the order size (2026-12-24).
7. The Origin page has a 3D relief on a dark band in the middle of the page (2026-12-24).
8. The lots use the current grade names of Papua New Guinea, A and A-17. The mockup had AX, from the older system (2026-12-24).
9. The Quality & Export page has a tray of beans that the visitor sorts (2026-12-24).

Made while writing this file, to fit the standards:

10. "Current lots" (44 px) and "From cherry to green bean." (52 px) share one h2 size, 48 px. Lot names and steps share one h3 size.
11. Spacing moves to the scale, as listed under Layout.
12. The language switcher, hidden while English was the only language, appears with the other five (2026-12-25).
13. Data labels on phones go from 14 to 16 px.

## Do's and don'ts

### Do

- **Do** keep "Request a sample" as the only filled button in a section.
- **Do** let a photo or an overlap mark the change of section.
- **Do** write units and currency in full, in the format of each language: 1,750 m and US$5.60/lb in English, 1.750 m and 5,60 US$/lb in German.

### Don't

- **Don't** state a certification, award, volume, client or testimonial. The company is fictional.
- **Don't** explain the meaning of the name "Arokanu". It is invented.
- **Don't** add a color to separate sections.
- **Don't** put `muted` text over a photo without measuring it.

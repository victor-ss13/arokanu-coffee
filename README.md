# Arokanu Coffee

Website for a fictional green coffee exporter in Kainantu, Papua New Guinea, in English, German, Italian, French, Portuguese and Japanese. Study project: the company, its lots and its prices are not real.

Next.js (App Router), TypeScript and SCSS Modules, exported as static files. No backend.

**Status:** every page is built: home, coffees, a sheet for each lot, origin, quality & export and the request form, which sends nothing.

## Run

Requires Node.js 26.

```sh
npm ci
npm run dev
```

The dev server runs at http://localhost:3000. `npm run build` writes the static site to `out/`.

To try the site on a phone in the same network, build it and serve `out/`:

```sh
npm run build
npx wrangler@4.173.1 dev --ip 0.0.0.0
```

Then open `http://<IP of the computer>:8787` on the phone.

## Where things live

| What                              | Where                 |
| --------------------------------- | --------------------- |
| Text, one file for each language  | `src/i18n/`           |
| Languages, numbers and prices     | `src/i18n/languages.ts` |
| Paths of each language            | `src/i18n/locales.ts` |
| List of pages                     | `src/config/pages.ts` |
| Site address and preview mode     | `src/config/site.ts`  |
| Lots, prices, photos and sources  | `src/data/`           |
| Design rules                      | `DESIGN.md`           |
| Credits and sources               | `CREDITS.md`          |
| Briefs and pen.dev mockups        | `design/`             |

`preview` in `src/config/site.ts` keeps every page out of search engines.

Technical standards: [site-standards](https://github.com/victor-ss13/site-standards).

## Validate

```sh
npm run lint
npm run format:check
npm run build
npx tsc --noEmit
```

## Publish

The demo is at https://arokanu-coffee.vsampaio-dev.workers.dev, on Cloudflare Workers Static Assets, as in `docs/hosting.md` of the standards.

Cloudflare builds from this repository: a merge into `main` publishes the site, and a push to another branch builds a preview.

## Set up another computer

```sh
git clone https://github.com/victor-ss13/arokanu-coffee.git
cd arokanu-coffee
git config core.hooksPath .githooks
npm ci
```

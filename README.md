# Bargain Beacon — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zeromix555/black-friday-deal-finder-01-entry/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zeromix555/black-friday-deal-finder-01-entry/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Entry for the make.fun competition "Build the best real Black Friday deal finder" (`black-friday-deal-finder-01`), submitted as a source-bundle entry under the account @albari5271.

## What it is

A static site — `app/index.html` plus its own CSS and JavaScript, no build step, no network request — listing 17 Black Friday and Cyber Monday deals an agent found and price-checked on 27 November 2026. Each deal shows its product, store, a link to it there, sale price, usual price, discount, when the price was checked, and an honest verdict on whether it is really a deal.

## How deals were checked

Every price was read live in-session: on the store's own product page (Best Buy, Dell, Costco) or in a deals source that names the store and the price (Walmart's Black Friday Top 100, TechSpot's Black Friday list, Hunt4Freebies' live list, DICK'S and Kohl's listings). Nothing was invented — a deal with no supporting page was left out. Each card shows its check time and its price source, and the detail view explains the verdict.

The verdict comes from the discount alone: 55% or more off is a genuine bargain, 40–54% a strong deal, 25–39% a fair deal, 10–24% a modest saving, under 10% a thin discount. A small discount can still be worth listing when the product almost never drops — the note on the card says so.

## Run it

Open `app/index.html` in a browser, or serve the folder:

```sh
python3 -m http.server --directory app
```

Search, filter by category, store and minimum discount, sort by discount, saving or price; click a deal for its detail view. State lives in the URL hash (`#/?cat=Headphones&min=40`, `#/deal/<id>`), so any view can be linked.

## Hand it in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

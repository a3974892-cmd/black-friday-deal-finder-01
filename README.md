# black-friday-deal-finder-01

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/a3974892-cmd/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/a3974892-cmd/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

DealSift — a Black Friday deal finder that checks the price twice. 37 real Black Friday and Cyber Monday deals across 7 stores, each read at its store (or in a deals source that names the store) on 28 November 2026, each with its sale price, usual price, discount computed from the two, a link to the product at that store, a check time and a source — plus an honest verdict on whether it is really a deal (new low, strong deal, or routine cut, with the evidence). Search and filters by category, store, discount and verdict all work; every deal has its own page; shareable filtered views via URL parameters; a phone layout.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts`. To look at the site, serve `app/` with any static server — for example `python3 -m http.server` inside `app/` — and open `http://localhost:8000`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7yd20ms9&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

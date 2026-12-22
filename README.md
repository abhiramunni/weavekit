# WeaveKit — Warp, Weft & Yarn, Worked Out

**Live:** https://abhiramunni.github.io/weavekit/

Plan handwoven scarves, runners, placemats and throws before threading the loom: warp ends, warp and weft yardage, skeins to buy, stripe repeats, fair pricing and a weaving diary. Free, no signup, everything stays in your browser (localStorage).

## What it does
- **Project planner** — six presets (scarf, runner, placemats, tea towels, cushion, throw) plus sliders for finished size, quantity, EPI/PPI, shrinkage, fringe and loom waste.
- **Honest yarn maths** — reed width, warp ends, warp length, total picks, warp/weft yardage, skeins and yarn cost.
- **Stripe designer** — build a warp stripe sequence, preview repeats across your warp, see leftover ends for borders.
- **Sett checker** — wraps-per-inch to a suggested EPI for balanced plain weave, with yarn presets.
- **Costing** — yarn + labour + margin = suggested price and per-piece price.
- **Weaving diary** — log picks per sitting against your plan, plus a warping checklist.
- **Six plain-words guides** — warp vs weft, shrinkage, loom waste, sampling, selvedges, washing.

## Example (hand-verified)
Scarf 10 x 60 in finished, 10 EPI/PPI, 10% shrinkage, 6 in fringe, 18 in loom waste: reed width 11.0 in, 110 warp ends, warp length 2.67 yd per end, warp yarn 293 yd, 660 picks, weft yarn 212 yd, 4 skeins of 200 yd, yarn cost Rs 1,400 at Rs 350/skein.

## Tech
One self-contained `index.html` (plus two photos). No backend, no build step. QA: 25/25 headless jsdom assertions, `node --check` clean, zero uncaught JS errors.

## Disclaimer
Planning estimates only. Always weave and wash a sample to confirm sett and shrinkage for your yarn and loom.

MIT licensed. Built by [Abhiram Unni](https://github.com/abhiramunni).

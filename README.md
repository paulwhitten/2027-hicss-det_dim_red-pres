# 2027 HICSS-60 Presentation

Slides for **Deterministic-Dimension Reduction for Reliable LLM Agents: A Design-Science
Study of Spatial Construction and Edge Deployment** (Whitten, Baddam, and Chen), HICSS-60,
Hilton Waikoloa Village, Big Island, Hawaii, January 5-8, 2027.

A [reveal.js](https://revealjs.com) deck built on the same setup as the
[NAECON 2026 deck](https://github.com/paulwhitten/2026-naecon-pres-2.5d-deconstruction).
`index.html` at the repo root is the only slide source.

- Paper: <https://paul.whitten.dev/Whitten_hicss60_submission.pdf>
- Paper source: `../hiccs/hicss_submission.tex` in the `build_what_i_mean` workspace
- Code: <https://github.com/paulwhitten/AgentWhetters-bwim> (tag v1.0.5)

## Viewing

The repo root is a self-contained static site with no build step and no runtime network
dependencies. Any static server works:

```bash
npm run serve        # python3 -m http.server 8003, then open http://localhost:8003
```

Press `s` for the speaker view with notes and timing, and `?` for key bindings. Append
`?print-pdf` to the URL and print from Chrome to export a PDF handout.

### Live-reload development (optional)

| Script | What it does |
| --- | --- |
| `npm run getReveal` | Downloads reveal.js into `reveal.js-master/`. Run once. |
| `npm start` | Copies `index.html`, `images/`, `katex/` into `reveal.js-master/` and serves with Vite on port 8002 |
| `npm run monitor` | pm2 watcher that re-copies `index.html` into `reveal.js-master/` on change |
| `npm run stopMonitor` | Stops the watcher |
| `npm run clean` | Deletes `reveal.js-master/` |

Port 8002 avoids colliding with the NAECON deck on 8001. The NAECON README's troubleshooting
notes (Zscaler and puppeteer, reveal.js 6 plugin paths) apply here unchanged.

## Structure and timing

The main path is timed at about 20 minutes. The HICSS site says presentations run 10 to 15 minutes
depending on the session, followed by 10 to 15 minutes of Q&A, and minitrack chairs confirm the
time per paper on January 5. Each slide's speaker notes open with a timing estimate.

| # | Slide | Design-science role |
| --- | --- | --- |
| 1-2 | Title, outline | |
| 3-4 | Problem, design questions DQ1 to DQ3 | Problem relevance |
| 5 | Design-science positioning | Improvement contribution, artifact types, artificial summative evaluation |
| 6 | The design principle | Aim, mechanism, context, rationale |
| 7-9 | Free and deterministic dimensions, dominance argument, applicability and taxonomy | Principle rationale and constructs |
| 10-13 | BWIM task, instantiation (+ figure), pipeline, underspecification | Instantiation |
| 14 | Evaluation design | Maps conditions to DQs |
| 15-18 | DQ1 ablation (+ reanalysis), DQ2 model and cost (+ edge), DQ3 IGLU, error attribution | Evaluation findings |
| 19 | Design implications | Design knowledge |
| 20-21 | Limitations, conclusion | Boundary conditions |
| 22 | References | |
| Backup | NAECON relation, cross-model check, prior work on offloading | Q&A |

Vertical sub-slides (press down) hold the 2.5-D figure, the height-rule reanalysis, and the edge
latency table. For a 15-minute slot, skip the outline, the three vertical sub-slides, the
pipeline, underspecification, and evaluation-design slides (about 5 minutes, leaving about 15.5), and answer
from them in Q&A.

## Content rules

- **Numbers come from the shipped paper only.** The paper is final and cannot change, so any
  later result (for example the SLM ablation) belongs in a clearly labelled backup slide, not in
  the main findings.
- **Prose rules match the paper** (`AGENTS.md` in the workspace). No em dash, no semicolon, and no
  colon inside sentences, in slide text and in speaker notes. APA citation separators,
  verbatim reference titles, math, and table placeholders are exempt.
- **Fonts.** HICSS asks for Verdana, Tahoma, Arial, or Helvetica at 24 pt minimum, without
  crowded slides. Body text uses the `.mid` class (30px) and dense tables use `.medium` (25px).
  `.smaller` is only for the references slide.
- **Design-science language.** The framing follows `../hiccs/design_science_lang.md`, which
  describes an improvement contribution (Gregor and Hevner, 2013), a principle in aim, mechanism,
  context, rationale form (Gregor, Chandra Kruse, and Seidel, 2020), and an artificial, summative
  evaluation (Venable, Pries-Heje, and Baskerville, 2016). The last two citations appear on the
  slides but are not in the paper's bibliography.

## Figures and logos

- `images/25d_decomposition.svg`, `images/tshape_example.svg`. These are the same TikZ figures as
  the HICSS paper, copied from the NAECON deck. The sources are in
  `../dist/naecon2026/figures/*.tex`, and they convert with `pdftocairo -svg`.
- `images/hicss60_logo.png`. The HICSS-60 graphic from hicss.hawaii.edu
  (`wp-content/uploads/2026/01/HICSS_60_NV.png`). The site does not label it as the official
  logo.
- `images/RA_Logo_*.svg`. Rockwell Automation logos, copied from the NAECON deck.

## Publishing to GitHub Pages

Point Pages at the `main` branch root and the deck serves at
<https://paulwhitten.github.io/2027-hicss-det_dim_red-pres/>. The title slide already links
there.

`dist/` holds only the six reveal.js files the deck references, and `katex/` is the vendored
KaTeX with woff2 fonts only, both copied from the NAECON deck. If you re-copy from
`reveal.js-master/`, copy only those six files.

# 2027 HICSS-60 Presentation

Slides for **Deterministic-Dimension Reduction for Reliable LLM Agents: A Design-Science
Study of Spatial Construction and Edge Deployment** (Whitten, Baddam, and Chen), HICSS-60,
Hilton Waikoloa Village, Big Island, Hawaii, January 5-8, 2027.

A [reveal.js](https://revealjs.com) deck built on the same setup as the
[NAECON 2026 deck](https://github.com/paulwhitten/2026-naecon-pres-2.5d-deconstruction).
`index.html` at the repo root is the only slide source.

- Paper: the official HICSS-60 proceedings link, to be added here and on the Contributions slide once it is published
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
| `npm run diagrams` | Rebuilds the figure SVGs in `images/` from `diagrams/*.tex` (needs TeX Live) |
| `npm run diagrams:clean` | Removes the `.aux`, `.log`, and `.pdf` intermediates in `diagrams/` |

Port 8002 avoids colliding with the NAECON deck on 8001. The NAECON README's troubleshooting
notes (Zscaler and puppeteer, reveal.js 6 plugin paths) apply here unchanged.

## Structure and timing

HICSS asks for a 10 to 15 minute presentation followed by 10 to 15 minutes of Q&A
(`resources/pres_specs.md`). Minitrack chairs confirm the time per paper at the 5 pm chairs meeting on
the first day, January 5. The main path is timed at about 12.5 minutes, and each slide's
speaker notes open with a timing estimate.

| # | Slide | Role |
| --- | --- | --- |
| 1 | Title, with collaborators | Promise (spoken) |
| 2 | The problem, against the best competing system | Situate |
| 3 | Don't generate what you can compute | Fence against the competition, slogan 1 |
| 4 | The design principle | Aim, mechanism, context, rationale |
| 5 | No height in the plan (2.5-D figure) | The symbol, ask the room, Connect Four story |
| 6 | Three design questions | Verbal punctuation, roadmap into the results |
| 7 | DQ1. Component ablation | Evaluation |
| 8 | DQ2. Smaller model, higher accuracy | The surprise, competition again, slogan 2 |
| 9 | DQ2. On the edge | Evaluation, skippable |
| 10 | DQ3. Transfer to IGLU | Evaluation |
| 11 | Design implications | Design knowledge |
| 12 | Boundaries | Limitations |
| 13 | Contributions | Final slide, stays up for Q&A, slogan 3 |
| 14 (down) | Backup stack, one vertical column below the Backup divider. Positioning, instantiation, dominance, taxonomy, pipeline, when to ask, evaluation design, height reanalysis, error attribution, NAECON, cross-model, edge energy, prior work, and two hidden references slides | Q&A |

For a 10-minute slot, skip slide 9 and shorten slides 6 and 11, which leaves about 11
minutes. Everything cut from the main path is in a backup slide or the speaker notes.

The structure follows Patrick Winston's "How to Speak" lecture (MIT, 2018). It opens with a
promise rather than a joke, states the vision and the competition within two minutes, and
repeats one slogan three times. Each result is numbered DQ1 to DQ3 as verbal punctuation. It
ends on a Contributions slide and a salute to the audience, not on "thank you". The
`/how_to_speak_diztalliation` skill in `~/.claude/skills` holds the checklist.

`resources/` holds working references that are not published. It contains the HICSS
presenter guidance (`pres_specs.md`) and a transcript of Winston's lecture
(`how_to_speak-winston.txt`, from <https://youtu.be/Unzc731iCUY>). The folder is
gitignored, so the transcript, which is MIT's material, stays out of the repository and out
of GitHub Pages. Cite transcript line numbers when a slide decision rests on it, for
example the empowerment promise (lines 41-46), cycling (49-55), contributions as a mirror
of the opening steps (401-411), and the final Contributions slide (476-485).

## Content rules

- **Numbers come from the shipped paper only.** The paper is final and cannot change, so any
  later result (for example the SLM ablation) belongs in a clearly labelled backup slide, not in
  the main findings.
- **Prose rules match the paper** (`AGENTS.md` in the workspace). No em dash, no semicolon, and no
  colon inside sentences, in slide text and in speaker notes. APA citation separators,
  verbatim reference titles, math, and table placeholders are exempt.
- **Fonts.** HICSS asks for Verdana, Tahoma, Arial, or Helvetica at 24 pt minimum, without
  crowded slides. The canvas is 1280 x 720, the standard 16:9 presentation ratio, and
  reveal.js scales it to the screen, so the floor is measured relative to slide height.
  24 pt on a 7.5 inch slide is 4.4% of its height, which is 32 px on this canvas. Nothing presented is below 32 px (`.medium`), and body text is 36 px
  (`.mid`). The two references slides at the end of the backups use 16 px, but they are
  hidden with `data-visibility="hidden"`, so they appear in neither the presentation nor
  the PDF export. Remove that attribute, or add `?showHiddenSlides=true` to the URL, to
  show them. They list every work cited in the slides and notes. Detail that does not fit goes into speaker
  notes or a backup slide, not into a smaller font.
- **Design-science language.** The framing follows `../hiccs/design_science_lang.md`, which
  describes an improvement contribution (Gregor and Hevner, 2013), a principle in aim, mechanism,
  context, rationale form (Gregor, Chandra Kruse, and Seidel, 2020), and an artificial
  evaluation, meaning benchmark tasks rather than deployed use, which is the paper's own
  wording. The slides do not call the evaluation summative. BWIM failure modes shaped the
  prompts and enrichment rules before the code was frozen, so development on BWIM was
  formative. Gregor, Chandra Kruse, and Seidel (2020) is cited in the speaker notes, and
  Venable, Pries-Heje, and Baskerville (2016) on the backup positioning slide. Neither is in
  the paper's bibliography.

## Figures and logos

- `diagrams/*.tex` are slide versions of the HICSS paper's TikZ figures, copied from
  `../dist/naecon2026/figures/*.tex`. Labels are enlarged so they stay above the 24 pt floor
  at the size each slide shows them, and the 2.5-D figure is re-laid out side by side for
  16:9, with its build sequence moved into the slide text. `npm run diagrams` (which runs
  `make -C diagrams`) rebuilds `images/25d_decomposition.svg` and `images/tshape_example.svg`
  with `pdflatex` and `pdftocairo`, and `npm run diagrams:clean` removes the intermediates.
  The generated SVGs are committed, so GitHub Pages serves them with no build step. The
  `.aux`, `.log`, and `.pdf` files in `diagrams/` are intermediates and are gitignored. The
  paper figures themselves are unchanged.
- `images/hicss60_logo.png`. The HICSS-60 graphic from hicss.hawaii.edu
  (`wp-content/uploads/2026/01/HICSS_60_NV.png`). The site does not label it as the official
  logo.
- `images/RA_Logo_*.svg`. Rockwell Automation logos, copied from the NAECON deck.
- The corner logos appear on the title slide only, in the browser and in the `?print-pdf`
  export.

## Publishing to GitHub Pages

Point Pages at the `main` branch root and the deck serves at
<https://paulwhitten.github.io/2027-hicss-det_dim_red-pres/>. The title slide already links
there.

`dist/` holds only the six reveal.js files the deck references, and `katex/` is the vendored
KaTeX with woff2 fonts only, both copied from the NAECON deck. If you re-copy from
`reveal.js-master/`, copy only those six files.

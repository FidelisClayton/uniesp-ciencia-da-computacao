---
name: nova-aula
description: Take new lesson material (slide PDFs, a zip of a subject's lessons, video links) from intake to published aula pages, chaining extrair-aula, gerar-material and make-it-visual. Use when the user sends slides or a zip with no other instruction, or says "material novo", "nova aula", "nova matéria", "aulas novas de <matéria>" or "rodar o fluxo".
---

# nova-aula

Run the whole pipeline for new material: intake, subject setup, transcription, glossary, pages, deploy, visuals. This skill only orders the work and holds the stops where the user decides; each stage follows its own skill (`extrair-aula`, `gerar-material`, `make-it-visual`) and AGENTS.md.

The user decides three things, each at a fixed stop: the intake mapping and subject card (step 1), the visuals worth drafting (step 7), and the draft to build (inside `make-it-visual`). Everything else runs without asking.

Where the harness has background agents, give each aula its own agent in steps 3 and 5 (disjoint files), and keep steps 1, 2, 4 and 6 in the main session. Without agents, run the aulas one after the other.

## 1. Intake, then stop

1. Unpack into `.slides/<slug>/` (gitignored, never committed): `unzip -o <zip> -d .slides/<slug>/`. The slug is the subject's name in kebab case without accents (`interacao-humano-computador`), or the existing folder under `content/`.
2. List every file with its page count. Read any README or `LEIA-ME` in the zip for titles and links.
3. Propose the mapping, one line per aula: file → `aula-NN`, título, `tipo` (`aula`, `revisao`, `video`). Flag what does not map cleanly: a missing number, a review PDF, links without slides, a file that repeats another.
4. New subject only: propose the card from `content/*/materia.yaml` fields: `nome`, slug, `descricao` (topics by content, no turma or term), `glyph` (one or two symbols), `hue` (oklch, far from the hues in other `materia.yaml` files), `autoria` (as written on the slides).

Send the mapping and the card in one message with one question per open point, each with a recommended answer. **Stop until the user answers.**

Done when the user approved the mapping and, for a new subject, the card.

## 2. Subject setup (new subject only)

- `content/<slug>/materia.yaml` with the approved card.
- `content/<slug>/glossario.yaml` with `termos: []` (filled in step 4).
- `src/materias/<slug>/mdx.ts`: the barrel each aula imports from. Copy the shared exports at the top of `src/materias/logica-matematica/mdx.ts` (`Secao`, `Callout`, `VF`, `Reveal`, `Burst`, `Termo`) plus any shared component from `src/components/` the pages need (`Quiz`). Subject components are added later by `make-it-visual`.
- Glyph: when it uses a symbol outside Inter, add it to the Noto Sans Math `text=` list in `src/partials/Head.astro` (URL-encoded UTF-8), or the home tile falls back to a system font.

Commit: `<Matéria>: ficha, glossário vazio e barrel`.

## 3. Transcribe

Run `extrair-aula` once per PDF of the approved mapping, plus the video aulas (frontmatter and links only).

- **Read slide images in batches of at most 6.** Longer runs lose images from context and the agent starts describing slides it no longer sees.
- **Second pass per fonte:** a separate agent re-reads every slide image against the written fonte and fixes what differs (symbols, accents, table cells, figure descriptions). The IHC run found 3 errors this way after the first pass.
- Transcribe evaluation guidance, dates and Classroom codes verbatim like everything else; the pages leave them out later (AGENTS.md, Content principles).

Commit: `<Matéria>: transcrição das aulas NN, NN …`.

Done when every mapped aula has `content/<slug>/fontes/aula-NN.md` with one `## Slide` section per page.

## 4. Glossary

`gerar-material` never edits the glossary, and the build fails on a `<Termo>` missing from it, so the terms come first.

Read all fontes of the subject and add to `content/<slug>/glossario.yaml` each domain term a student must know to follow the slides: `termo` as the slides write it, `definicao` in one or two plain sentences supported by the slides, `categoria` when the subject has clear groups. For an existing subject, add only terms the new fontes introduce; never reword existing ones.

Commit: `<Matéria>: glossário`.

## 5. Pages

Run `gerar-material` once per aula. Each run builds into its own temp `--outDir`, so parallel runs do not collide.

Then, once, from the repo root:

```sh
mise exec -- pnpm verify
```

Fix what fails (or send it back to the aula's agent) and rerun until it passes.

Commit: `<Matéria>: páginas das aulas NN a NN`.

## 6. Deploy

Push `main`; the Pages action deploys. Wait for the Pages run to finish: run `gh run watch <run id> --exit-status` as a background command and wait for its completion notification, never a sleep loop. Then open the subject page on the live site and check one aula renders.

Report to the user: the live link of the subject page, one line per aula (sections, questions, anything left out and why), slide errors found (`[Nota: …]` in the fontes), and the step 7 list.

## 7. Visuals, then stop

Collect `visuais_pendentes` from every new aula into one list: aula, slide, `trecho`, `motivo`. Ask the user which items to draft, recommending at most 3 that most need something the student can *see move or change*. **Stop until the user picks.** An empty list ends the skill here.

For each picked item, run `make-it-visual` (it drafts, stops for the user's pick, then builds). After each build: `pnpm verify`, commit, push.

Done when every picked item is built or the user dropped it, and `visuais_pendentes` lists only the items still open.

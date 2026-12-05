---
name: gerar-material
description: Write the aula page `content/<materia>/aulas/aula-NN.mdx` from its transcription `fontes/aula-NN.md`, using only existing components. Use when the user says "gerar material", "gerar a aula", "criar a página da aula" or "transformar a fonte em aula", or right after `extrair-aula` finishes.
---

# gerar-material

Turn one fonte into one aula page: plain Portuguese, one idea per section, interactive pieces from the existing components, every answer computed or taken from the slide key. The page teaches **what the slides teach**; it adds plain explanations of what the slides show and nothing else.

Writes only `content/<materia>/aulas/aula-NN.mdx`. Never edits components, `lib/`, `glossario.yaml`, routes or other aulas. A needed component that does not exist becomes a `visuais_pendentes` entry (consumed by `make-it-visual`), not new code.

## 1. Prepare

Get the matéria slug and the aula number. Then run, from the repo root:

```sh
node .claude/skills/gerar-material/scripts/catalogo.mjs
```

Read the regenerated `references/componentes.md`, `references/regras.md` and `references/escrita.md`, and `content/<materia>/glossario.yaml` (the only terms `<Termo>` accepts). Open an existing aula of the same subject as a model (for Lógica: `aula-04.mdx`).

Done when the catalogue was regenerated in this run and the three references and the glossary are read.

## 2. Read the fonte

Read `content/<materia>/fontes/aula-NN.md` from the first line to the last, slide by slide. List: definitions, each worked example, each exercise with its answer key, tables, figures, "bizu" boxes, errors flagged by `[Nota: …]`. Note the slide number of each.

Done when every `## Slide` section is accounted for: used in a section, or deliberately left out (cover, agenda, memes, a repeated reveal step, dates, exam tips; see `regras.md`).

## 3. Plan the sections

Write the `secoes` list before the body: one section per idea, in page order, each with `id`, `titulo` (states the point) and `resumo` (one short line). Reading order of the slides is the default; group a progressive-reveal exercise into one section. When sibling concepts share one rule (tautologia, contradição and contingência: "read only the last column"), state that rule once in the first section's opening line and again in the interactive section.

For each section pick the piece that shows the idea instead of describing it: a table computed from an expression, a classifier, a quiz, a callout for a slide's "bizu". Use the catalogue to choose; props and kinds come from it, not from memory.

Done when every section has a title that states its point and at least one component or a reason for none.

## 4. Write the MDX

Follow `regras.md` (content, answers, citations, imports) and `escrita.md` (plain Portuguese, hover terms). Order: frontmatter, one import line, sections.

Done when the file has: every `secoes` id as a `<Secao id>`; a citation on every question and worked example; no answer typed by hand that the engine can compute; `<Termo>` on domain words, each present in the glossary.

## 5. List `visuais_pendentes`

For each passage where the existing components show the idea poorly or not at all, add `{ trecho, slide, motivo }` to the frontmatter:

- `trecho`: the passage in the page's own words ("Ideia do dobro nas linhas da tabela").
- `slide`: the number of the slide that holds it.
- `motivo`: what a visual would make clear that text and the current components do not.

First search `componentes.md` for a component that already runs the procedure (a step-by-step walkthrough, a practice mode); a passage it covers is not pending. Then ask for each remaining candidate: does the student have to *see something move or change* to get it? A passage already well served by a table, quiz or callout is not pending. An empty list (`visuais_pendentes: []`) is a valid answer; do not pad it.

Done when each entry names a real slide and a reason that is about understanding, not decoration.

## 6. Check

```sh
mise exec -- pnpm check
mise exec -- pnpm astro build --outDir "$(mktemp -d)"
```

Use a temp `--outDir`: other workers may build `dist/` at the same time. To test a draft that lives outside `content/`, copy it in under a spare number (`aula-99.mdx` with `numero: 99`, because the route comes from `numero`, not the file name), build, and delete the copy. The build fails on an unknown `<Termo>`, a `gabarito` the engine disagrees with, or a `secoes` id missing in the body. Then open the page (`pnpm preview`, or the built output) at 390 and 1440 px, light and dark: no horizontal scroll, tables readable, every island interacts.

Done when check and build pass and you looked at the page at both widths. Fix and rerun; report anything you could not fix.

## 7. Report

Terse: file written; sections; how many questions, and how many answers come from the slide key versus "Resolução da página"; `visuais_pendentes` entries; slide discrepancies found (`[Nota: …]` in the fonte); anything you left out and why.

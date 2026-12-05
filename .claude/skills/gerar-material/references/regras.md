# Project rules for an aula page

Condensed from `AGENTS.md` and the archived plan's settled decisions. Examples are from Lógica Matemática; the rules hold for every subject.

## Content: true after the term ends

The page is a lasting reference. Leave out of the page, even when the fonte transcribes it:

- **Class and term:** no turma, semestre, período, year.
- **Assessment logistics:** no exam, reposição, final or avaliação dates; no grouping or labels by prova or unidade. "Revisão da unidade 1" becomes "Revisão das aulas 01 a 05".
- **Relative time:** no "hoje", "esta semana", "próxima aula".
- **What happened in one class:** no "o professor pediu", "visto na última aula", "não foi dado em sala". Describe the scope: "Mapas de 2, 3 e 4 variáveis".
- **Exam framing:** no "como cai na prova", "vai cair", "decore". Use "Como aparece nos exercícios", "Exemplos". A slide's "BIZU" box stays, titled by content ("Bizu do slide").
- **Class-only links** and **the professor's name** as page metadata. Credit goes in the source note, which the layout already builds.

Keep: aula numbers ("Aula 04"), slide citations, and the slide's own examples with their names and sentences ("Renato é vascaíno").

## No content beyond the slides

Every definition, example, rule and exercise comes from the fonte. You may add a plain explanation of what a slide shows (read the last column; why "ou" gives V). You may not add new examples, theorems, exercises, history or "further reading". If a slide is unclear or wrong, say what it shows and use the computed value; do not fill gaps from memory.

Exception that is not content: a note that the slide's usage differs from the formal one when the slide says so or its key forces it (Aula 04: concurso questions call an always-true fact a "tautologia"; formally a simple proposition is a contingência. Show the slide key and one honest line).

## Answers

- **Computed, never typed:** every truth table, verdict and classification comes from the subject engine in `src/materias/<materia>/lib/` through its components (`TruthTable`, `Classifier`, `Questoes` kinds). Do not write V/F tables by hand in MDX.
- **The slide key wins.** `why` starts with "Gabarito do slide: X." and then explains.
- **No key on the slide:** `why` says "Resolução da página (conferida pela tabela-verdade)." and the answer is the engine's.
- **A slide table with a mistake** (see `[Nota: …]` in the fonte): show the engine's correct value; say in `why` where the slide differs. Keep the slide's final answer when it is right.
- **`src` is the citation only** ("Aula 04, slides 11 a 16"). The answer and its explanation go in `why`, never in `src`.
- A `gabarito` that disagrees with the engine fails the build. If it fails, the slide key or your reading of it is wrong; re-read the slide image, do not delete the `gabarito`.

## Questoes

`<Questoes client:visible itens={[…]} />`; question text is an HTML string limited to `<code>` and `<b>`; props must be serializable (no JSX). Pick the kind by what the slide asks (the catalogue lists the kinds and their fields; `src` and `why` are common to all):

- table-decided question → the matching computed kind (`classificar`, `tautologia`, `entre`);
- the slide prints a last column and asks if it is right → `coluna` (`ultimaColuna`, `gabarito`, `ordemLinhas` when the slide does not use the class row order);
- anything the engine cannot decide (a sentence, a concept) → explicit `q`, `o`, `a`, with the slide key in `why`, and `tabela` to append a table.

Use one `<Questoes>` per section so the student works through its items in one run; split it only to place a walkthrough or an explanation between two exercises, with an `###` heading per part.

A slide shown in several reveal steps is one question, cited as a range ("slides 17 a 21"). Several questions of one slide group go in one `<Questoes>` with `label="Exercício"` or the default.

## Citations

Every question and every worked example cites its slides: "Aula 04, slide 17" or "slides 11 a 16". Numbers come from the `## Slide N` headings of the fonte. A section that explains a definition ends with its citation line ("Aula 04, slides 3 a 8.").

## Glossary: `<Termo>`

`<Termo t="Tautologia">tautologia</Termo>` marks a domain word at its **first use in a section**. `t` must match a `termo` in `content/<materia>/glossario.yaml` (case-insensitive); an unknown term fails the build. The skill never edits the glossary: when a word needs a definition that is not there, report it.

## Structure and imports

- **Frontmatter** follows the `aulas` schema (`src/content.config.ts`): `materia`, `numero`, `titulo`, `resumo`, `tipo` (`aula` | `revisao` | `video`), `fonte` (path of the fonte), `video` (`null` or URL), `secoes` (`{ id, titulo, resumo }` in page order), `visuais_pendentes`.
- Every `secoes[].id` must exist as `<Secao id="…">` in the body (a test checks it). Reusing the title in `<Secao titulo>` is fine; the body title states the point and may be longer than the nav title.
- **One import** from the subject barrel, after the frontmatter: `import { Secao, Callout, TruthTable, Questoes, Termo } from '@/materias/<materia>/mdx';`. Never a `components` map; client directives work only on components imported in the `.mdx`.
- Interactive components take `client:visible`; static ones (Callout, VF, Secao, a plain `TruthTable`) do not.
- Notation on the page: `¬ ∧ ∨ ⊻ → ↔` and `V`/`F`, in `<code>` / backticks. Slide spellings (`~ ^ v`) appear only when explaining that the slide writes them so. Keep the slide's parentheses in exercises.
- Internal links use `import.meta.env.BASE_URL` (no trailing slash).

## Cross-aula links

Link to another aula only when the fonte itself refers to it or the page depends on it ("a tabuada lógica da aula 02"). Write it as a plain citation ("Aula 02, slide 12"); the aulas have fixed numbers, so no link component is needed. Do not summarise the other aula; do not link to aulas that do not exist yet.

## Video aulas

`tipo: video`: no `<Questoes>`; a section with the link(s) from the fonte and one line of scope by content.

# Migration notes (Lógica Matemática)

Things the component and source tasks left for the migration (T7) or for review. Each T7 worker reads the items for its aulas.

## Aulas 09–10 (Karnaugh)

- **Walkthrough teaching chapters.** The archived "Passo a passo: da tabela-verdade ao mapa simplificado" was a hand-written multi-chapter story (cell labels, neighbours, wrong groups, the Gray sequence). `KarnaughWalkthrough` is generic (`karnaughSteps`). Port those chapters as MDX prose with `KarnaughMap` stills (`highlight`, `marked`, `groups`), so no teaching content is lost. Source: `.migracao/legacy/prova-2-src.html`, section `karnaugh`.
- **"Sua vez: qual é a forma mais simples?"** Build with the shared `Quiz`, each question showing a `KarnaughMap small`; answers from `solveKarnaugh`.
- **"Como cai na prova"** is not carried over (AGENTS.md). Its useful content, if any, goes under "Como aparece nos exercícios".
- **"Por que funciona"** is static prose: carry it over.
- **Examples progress** ("Resolvido", "Resposta vista") now lasts only for the visit; the archived page kept it in localStorage. Intended.

## Aula 08

- **Exercícios em sala 03–06:** checked against the slide images in `fontes/aula-08.md` (slides 19–30): all four match the archived page's expressions. The text layer's versions without overbars are wrong; do not use them.
- **Aula 07 slide 23 (example 4):** the slide's final expression shows a single bar over `(A+B)+(C*D)` although its own values use the two inner negations. `fontes/aula-07.md` notes it. On the page, use the expression the values support and add a short note.

## Aulas 07–08 (gates and circuits)

- **Slide citations in stories/tests** are ranges guessed from the archived page (examples 10–12, exercícios em sala 13–24, finais 30–31, tables 26 and 29, De Morgan 5). Use the exact slide numbers from `fontes/aula-07.md` and `fontes/aula-08.md` in the MDX.
- **Widgets with no component:** the `pairs` panel in `derivadas` and the `pcols` binary-count widget in `tabela`. Carry their content over (as prose, a static table, or a small new component if the content needs interaction). Do not drop them.
- **Static panels** "Quatro nomes para o mesmo par" and "As 3 operações primárias" (`bits`) are MDX prose.
- **Exercícios finais** are composed: `Reveal` + `LiveCircuit`, `<details>` hints, `ValueChallenge` with `values`, `BooleanTruthTable mode="steps"` (see the `LiveCircuit` story `ExerciciosFinaisComReveal`).
- **Multiple-choice items** `q-bits`, `q-ex`, `q-gate`, `q-dm`, `q3a` use the shared `Quiz` (answers computed with `gateOutput`/`evaluateBool`).

## Aula 05

- **Desafio 1–4 (slides 28–31) have no key on the slides.** The archived 1B 2B 3C 4A were computed. Mark them "Resolução da página (conferida pela tabela-verdade)".

## All aulas

- **Quiz citation** is shown after answering (it was visible before answering on the archived page).
- **Progress tracking** (`markDone`, nav dots, hero meter) was dropped on purpose.
- **Reveal label** is "Ver resposta" as on the archived page.
- **Left-out items** found in the sources so far: aula 01 slide 4 (evaluation dates), aula 01 slides 33 and 36 (Classroom code and logo). The `fontes/` keep them; the aula pages leave them out.

## Aula 06

- **Revisão 10 (a)–(h)**: the archived `tauto` section held 8 classification items for revisão 10. They were left out of aula 04 on purpose and belong to aula 06 (`Questoes` with `classificar`, keys from `fontes/aula-06.md`).

## Follow-ups from the migration

- **Hand-keyed answers in aulas 01–03:** valor lógico, connective, translation and table-count items are `Questoes` `Texto` items with the key typed (checked once by a temporary test, since deleted). Add computed kinds to `Questoes` (e.g. `valor`: expression + values → V/F; `colunas`: row count) and switch these items, so the answer rule holds for them too.
- **Atividade 1** appears in aula 01 (slides 34–35) and aula 02 (slides 5–6); it lives only in aula 01.
- **Section ids for cross-links:** aula-01 `proposicao`, `conectivos`, `traduzir`; aula-02 `tabela`, `valor`, `traduzir`, `morgan`; aula-03 `proposicoes`, `compostas`, `tabela`.
- **`ComparisonTable` overflow:** its sr-only caption is `position: absolute` and adds ~84px page overflow at 390 when the table is wider than the viewport. Fix in the component (clip the caption / `position: relative` on the wrapper); then aula 06's split tables can be merged back if clearer.
- **`Questoes` equivalence kind:** aula 05 desafios 1–4 and aula 06 questions 2, 3, 8, 9 use typed answers; add an `equivalente` kind (options are expressions; the right one is equivalent to the given one, computed with `equivalent`).
- **Partial tables:** aula 06 question 5 describes blank cells in text; `TruthTable` could accept a mask of hidden cells.
- **Markdown tables** in MDX render unstyled (aula 05 "Forma lógica / Nome / Lê-se"): add base table styles to `global.css` or the aula prose wrapper.
- **Hand-keyed answers in the aula 10 simulado** (9 items listed in the 09–10 report: 1+1, NAND 1 1, XOR 1 0, De Morgan of !(A·B), last gate of A+B·C, Gray order, letters left by a 4-cell group, aula 07 ex 4 S=0, where cell 110 goes): switch to computed kinds once `Questoes` has boolean kinds.

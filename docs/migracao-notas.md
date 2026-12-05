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

- **Quiz citation** is shown before answering, under the question, as on the archived page (user decision 2026-12-05).
- **Progress tracking** (`markDone`, nav dots, hero meter) was dropped on purpose.
- **Reveal label** is "Ver resposta" as on the archived page.
- **Left-out items** found in the sources so far: aula 01 slide 4 (evaluation dates), aula 01 slides 33 and 36 (Classroom code and logo). The `fontes/` keep them; the aula pages leave them out.

## Aula 06

- **Revisão 10 (a)–(h)**: the archived `tauto` section held 8 classification items for revisão 10. They were left out of aula 04 on purpose and belong to aula 06 (`Questoes` with `classificar`, keys from `fontes/aula-06.md`).

## Follow-ups from the migration

- **Done: hand-keyed answers in aulas 01–03.** Value, row-count and column items use `Questoes` kinds `vl`, `linhas`, `colunaDe`; the slide key is `gabarito` and a disagreement fails the build. Translation items and "which connective" items stay `Texto` (sentence to symbols cannot be computed); so do aula 03 exercício 5 (counts how many of three arithmetic statements are false) and aula 02's last item (I, II, III mix translation and a quantifier).
- **Not done: Atividade 1** still appears in aula 01 (slides 34–35) and aula 02 (slides 5–6); it lives only in aula 01. Editorial choice, not a build issue.
- **Section ids for cross-links:** aula-01 `proposicao`, `conectivos`, `traduzir`; aula-02 `tabela`, `valor`, `traduzir`, `morgan`; aula-03 `proposicoes`, `compostas`, `tabela`.
- **Done: `ComparisonTable` overflow.** `.rolagem` is now `position: relative`, so the sr-only caption stays inside the scroll wrapper. Aula 06's two split tables stay split on purpose: merged, `comparar` would mark almost every row and lose the contrapositive-versus-the-rest contrast.
- **Done: `Questoes` `equivalente`** (and `formas`): aula 05 desafios 1–4 and aula 06 questions 2, 3, 8 compute the right option. The Portuguese options carry a typed symbolic form each (`formas`); the engine checks that exactly one is equivalent. Aula 06 question 9 stays `Texto` (items II and III are not computable).
- **Done: partial tables.** `TruthTable` takes `ocultas` (blank cells as `[row, column]`); aula 06 question 5 uses the `brancos` kind, which shows the partial table above the unchanged question text and counts V and F in the blanks.
- **Done: Markdown tables in MDX** are styled in `Secao.module.css` (`.corpo > table`): scroll at 390, tokens for dark mode.
- **Done: aula 10 simulado.** The 9 items use `valor`, `igual`, `circuito` (accepts the slides' Portuguese gate names), and `QuestoesKarnaugh` kinds `ordem`, `tamanho` (letters left by a group), `onde` (cell position). `QuestoesKarnaugh` now also accepts every `Questoes` kind.

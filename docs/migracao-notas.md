# Migration notes (Lógica Matemática)

Things the component and source tasks left for the migration (T7) or for review. Each T7 worker reads the items for its aulas.

## Aulas 09–10 (Karnaugh)

- **Walkthrough teaching chapters.** The archived "Passo a passo: da tabela-verdade ao mapa simplificado" was a hand-written multi-chapter story (cell labels, neighbours, wrong groups, the Gray sequence). `KarnaughWalkthrough` is generic (`karnaughSteps`). Port those chapters as MDX prose with `KarnaughMap` stills (`highlight`, `marked`, `groups`), so no teaching content is lost. Source: `.migracao/legacy/prova-2-src.html`, section `karnaugh`.
- **"Sua vez: qual é a forma mais simples?"** Build with the shared `Quiz`, each question showing a `KarnaughMap small`; answers from `solveKarnaugh`.
- **"Como cai na prova"** is not carried over (AGENTS.md). Its useful content, if any, goes under "Como aparece nos exercícios".
- **"Por que funciona"** is static prose: carry it over.
- **Examples progress** ("Resolvido", "Resposta vista") now lasts only for the visit; the archived page kept it in localStorage. Intended.

## Aula 08

- **Exercícios em sala 03–06:** the slide text layer has no overbars. The archived page used e.g. `!(!(A+B)+!(C·D))` for 04. Use what `fontes/aula-08.md` reads from the images; report any difference from the archived page.

## Aula 05

- **Desafio 1–4 (slides 28–31) have no key on the slides.** The archived 1B 2B 3C 4A were computed. Mark them "Resolução da página (conferida pela tabela-verdade)".

## All aulas

- **Quiz citation** is shown after answering (it was visible before answering on the archived page).
- **Progress tracking** (`markDone`, nav dots, hero meter) was dropped on purpose.
- **Reveal label** is "Ver resposta" as on the archived page.
- **Left-out items** found in the sources so far: aula 01 slide 4 (evaluation dates), aula 01 slides 33 and 36 (Classroom code and logo). The `fontes/` keep them; the aula pages leave them out.

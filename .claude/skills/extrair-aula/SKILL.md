---
name: extrair-aula
description: Transcribe a lesson's slide PDF into a verbatim, permanent source note `content/<materia>/fontes/aula-NN.md`. Use when the user says "extrair aula", "transcrever slides", "adicionar aula nova", gives a lesson PDF, or drops a PDF in `.slides/`.
---

# extrair-aula

Turn one lesson's slide PDF into `content/<materia>/fontes/aula-NN.md`: the **verbatim** reference every aula page, citation and answer key is checked against. Transcribe what the slides show; never fix, reword or summarize.

Writes only `content/<materia>/fontes/` (and `content/<materia>/` when the matéria is new). Never edits `content/<materia>/aulas/`, never commits the PDF or the images.

## 1. Inputs

Get the PDF path (usually in `.slides/`, gitignored), the matéria slug (`logica-matematica`) and the aula number (two digits in the file name).

Done when all three are known and `content/<materia>/` exists. If the folder is missing, ask for the subject's name, create `content/<materia>/fontes/` and stop there; `materia.yaml` belongs to the user's setup, not to this skill.

Mapping examples (a later run asks the user; nothing is hard-coded): `LM-01.pdf` … `LM-05.pdf` → aulas 01–05, `revisao-unid1.pdf` → aula 06, `LM-07.pdf` → 07, `LM-08.pdf` → 08.

**Video aulas** have no PDF. Write only frontmatter (`materia`, `aula`, `titulo`, `video`: list of URLs) and a body with the links plus one line of scope by content ("Mapas de Karnaugh com 2 variáveis"). Skip steps 2–4; run the frontmatter check of step 5.

## 2. Render

```sh
OUT=$(mktemp -d) && node .claude/skills/extrair-aula/scripts/render.mjs <pdf> "$OUT"
```

Writes `slide-NN.png` (2x), `slide-NN.txt` (text layer) and `pages.json` (`{pdf, pages}`) into `$OUT`, which lives outside the repo. 2x (1440x1080 for a 720x540 slide) is the smallest scale where ∧ ∨ ↔ ⊻ ¬ and overbars stay distinct from ^ v ~ and the hand-written red values; 1x loses them. Use `render.mjs <pdf> <out> 3` only for a slide where a symbol is still ambiguous.

Done when `pages.json` lists the page count and `$OUT` holds that many PNGs.

## 3. Read every slide

Read each `slide-NN.png` together with its `.txt`, in order, no page skipped. The image wins: the text layer drops ∧ ∨ → ↔ ⊻ ¬ and overbars, scrambles table cells and misses everything inside pictures. Use the text only to copy long prose exactly.

## 4. Write `fontes/aula-NN.md`

Frontmatter, all fields required:

```yaml
materia: logica-matematica
aula: 4              # number
titulo: …            # as on the slides
autoria: …           # author line as on the cover, e.g. "Prof(a) Priscilla K. P. Almeida"
slides: 43           # page count from pages.json
arquivo: LM-04.pdf   # original PDF file name
```

Then one `## Slide N` section per page, in order, with exactly what that page shows:

- **Text:** verbatim, in reading order (title banner first, bullets, footer banner). Keep the slide's own spelling, accents and ASCII stand-ins (`^`, `v`, `->`, `~`).
- **Formulas:** symbols as drawn on the slide, read from the image.
- **Tables:** Markdown tables, one row per slide row, one column per slide column, V/F values placed by reading the image cell by cell. Blank cells stay blank.
- **Hand-written or red overlays:** mark `V (vermelho)`. A cell with several values lists them left to right: `V, F (vermelho)`. Put one `> Convenção: …` line after the frontmatter that says so.
- **Figures:** one line `[Figura: …]` per figure, diagram, meme or repeated box (a circuit: its gates and connections; circles and arrows: what they point at). A box repeated from an earlier slide: `[Figura: quadro "X", igual ao do slide N]`, with the full text only at its first appearance.
- **Answer keys:** `Gabarito no slide: …`, exactly as the slide states it.
- **Errors on the slide:** `[Nota: …]` saying what the slide shows. Leave the slide's value in the table.
- **Progressive reveal:** a slide repeated with more filled in is still one section per page, each with only what that page shows.
- **Left-out items stay:** dates, "unidade", exam tips, names and class-only text are transcribed. Only the aula pages drop them.

Done when every page has a section and every table cell was checked against its image.

## 5. Check

Run from the repo root; replace `F` with the file:

```sh
F=content/<materia>/fontes/aula-NN.md
grep -c '^## Slide ' "$F"                      # must equal pages.json "pages" and `slides:`
for k in materia aula titulo autoria slides arquivo; do grep -q "^$k:" "$F" || echo "missing $k"; done
grep -n '[∧∨→↔⊻¬]' "$F" | head -20             # symbols the text layer loses
```

Then compare against the images on a sample: pick at least 8 slides, including every one with a table, a formula or a figure, and re-read each PNG against its section: symbols, every V/F cell, circled items, banners.

Done when the section count equals the page count, no frontmatter field is missing, the sampled slides match their images, and you list the sampled slides in the report. Fix any mismatch and re-check the same slides.

Report: file written, section/table/figure/note counts, sampled slides, anything the images made ambiguous.

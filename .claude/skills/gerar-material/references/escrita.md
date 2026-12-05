# Writing rules

Carried over from `create-artifact`, adapted to MDX pages in Portuguese. Readers: students who scan, forget what is off screen, and do not know the domain's words yet. Many have ADHD. The rules are in ASD-STE100 spirit: Simplified Technical English, applied to plain Portuguese.

## Sentences

- One idea per sentence. Descriptions: 25 words or fewer. Instructions: 20 words or fewer.
- One idea per paragraph; 2 or 3 sentences, never more than 6.
- Active voice, present tense: "Monte a tabela", not "A tabela deve ser montada".
- Short, common words. "Use", not "utilize". No idioms, no metaphors for ordinary steps.
- **One word for one meaning**, on the whole page. If the slide says "proposição composta" and "sentença composta", pick the slide's first term and keep it. Do not alternate "resultado", "saída" and "valor" for the same column.
- Keep exact names, numbers, symbols, quotes and identifiers from the slides. A slide quote stays verbatim even when it breaks these rules.
- Instructions give the action first: "Preencha a tabela no papel e só depois abra a resposta."

## Structure for scanning

- **Section titles state the point**, not the topic: "Olhe a última coluna: tudo V, tudo F ou varia", not "Definições". The `secoes` title in the frontmatter can stay short because it is the nav label.
- One idea per section. When a section needs a second idea, split it. Sections are short enough to finish in one sitting.
- Prose only connects pieces. Each section has a picture or an interactive piece (table, classifier, quiz), or a reason it does not.
- Short lists, 5 items or fewer in view. Longer material goes into `<Questoes>` one item at a time or a table.
- Bold one key phrase per paragraph at most (`**todo verdadeiro**`). No emoji, no decorative headings, no numbering labels like "01".
- A caveat sits next to the thing it qualifies, in one line (a `<Callout tipo="atencao">` when it must not be missed).
- Show, then say: put the example or the interactive piece first when the idea is a procedure; add the rule after.

## Show, do not tell

Prefer the component that lets the student do the step: `TruthTable` with `praticar` (fill on paper, then reveal), `Classifier` for "classify this", `Questoes` for exercises, a walkthrough component for a multi-step procedure. A paragraph that describes a procedure the catalogue can run is a `visuais_pendentes` candidate only when no existing component runs it.

## Hover terms

Mark each domain word with `<Termo t="…">` at its first use in a section: names of concepts, kinds, laws and operations the student may not know ("tautologia", "tabuada lógica", "conectivo"). Do not mark the word inside its own definition sentence, in titles, or in the middle of `<code>`. The definition lives in `glossario.yaml`; do not repeat it in the prose.

## Invented material

Everything a student reads comes from the slides. A plain explanation of a slide is allowed; an invented example, fact or exercise is not. Mark nothing as "example" unless the slide gave it.

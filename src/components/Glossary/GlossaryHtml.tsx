import { Glossary } from './Glossary';

type Entry = { termo: string; definicao: string; categoria?: string };

const text = (html: string) => html.replace(/<[^>]+>/g, '');

/** Glossary for pages: entries come from the `glossarios` collection, with definitions as HTML strings. */
export function GlossaryHtml({ entries }: { entries: Entry[] }) {
  return (
    <Glossary
      entries={entries.map((e) => ({
        termo: e.termo,
        categoria: e.categoria,
        busca: text(e.definicao),
        definicao: <span dangerouslySetInnerHTML={{ __html: e.definicao }} />,
      }))}
    />
  );
}

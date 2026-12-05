import type { ReactNode } from 'react';
import { GlossaryTerm } from './GlossaryTerm';

/** GlossaryTerm for MDX: islands only take serializable props, so the definition is an HTML string (`<code>`, `<b>`). */
export function GlossaryTermHtml({ definicao, titulo, children }: { definicao: string; titulo: string; children: ReactNode }) {
  return (
    <GlossaryTerm titulo={titulo} definition={<span dangerouslySetInnerHTML={{ __html: definicao }} />}>
      {children}
    </GlossaryTerm>
  );
}

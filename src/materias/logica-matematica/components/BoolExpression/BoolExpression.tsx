import type { ReactNode } from 'react';
import { describeBool, safeParseBool, type BoolNode } from '../../lib/booleana';
import styles from './BoolExpression.module.css';

type Props = {
  /** A parsed expression, or source text such as "!(A+B)·C". */
  expr: string | BoolNode;
  size?: 'sm' | 'md' | 'lg';
};

const SEPARATOR = { or: ' + ', xor: ' ⊕ ', and: ' · ' } as const;
const PRECEDENCE = { or: 1, xor: 2, and: 3 } as const;

/** Same grouping rules as `formatBool`, but NOT is an overbar and S1 has a subscript. */
function draw(node: BoolNode, parent = 0): ReactNode {
  switch (node.type) {
    case 'var': {
      const m = /^S(\d)$/.exec(node.name);
      return m ? <>S<sub>{m[1]}</sub></> : node.name;
    }
    case 'const':
      return String(node.value);
    case 'not':
      return <span className={styles.bar}>{draw(node.arg)}</span>;
    default: {
      const body = node.args.flatMap((c, i) => [i ? SEPARATOR[node.type] : null, <span key={i}>{draw(c, PRECEDENCE[node.type])}</span>]);
      if (node.paren === '[') return <>[{body}]</>;
      return node.paren || PRECEDENCE[node.type] < parent ? <>({body})</> : <>{body}</>;
    }
  }
}

export function BoolExpression({ expr, size = 'md' }: Props) {
  const parsed = typeof expr === 'string' ? safeParseBool(expr) : { node: expr };
  if (!parsed.node) return <span className={styles.error}>{parsed.error}</span>;
  return (
    <span className={`${styles.expr} ${styles[size]}`} role="img" aria-label={describeBool(parsed.node)}>
      <span aria-hidden="true">{draw(parsed.node)}</span>
    </span>
  );
}

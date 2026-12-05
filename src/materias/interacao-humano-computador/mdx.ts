/**
 * Everything an IHC aula's MDX can use, from one import:
 *
 *   import { Secao, Callout, Quiz } from '@/materias/interacao-humano-computador/mdx';
 *
 * Islands need their client directive in the .mdx (`<Quiz client:visible />`).
 */
export { Secao } from '@/components/Secao/Secao';
export { Callout } from '@/components/Callout/Callout';
export { VF } from '@/components/VF/VF';
export { Reveal } from '@/components/Reveal/Reveal';
export { Burst } from '@/components/Burst/Burst';
export { Quiz } from '@/components/Quiz/Quiz';
export { default as Termo } from '@/components/Termo/Termo.astro';
export { CicloDaAcao } from './components/CicloDaAcao/CicloDaAcao';
export { PadroesDeMenu } from './components/PadroesDeMenu/PadroesDeMenu';
export { DiagramaMex } from './components/DiagramaMex/DiagramaMex';

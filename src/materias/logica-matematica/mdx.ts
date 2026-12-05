/**
 * Everything an aula's MDX can use, from one import:
 *
 *   import { Secao, Classifier, Questoes } from '@/materias/logica-matematica/mdx';
 *
 * Islands need their client directive in the .mdx (`<Classifier client:visible />`), and directives only work on
 * components imported in that file, so MDX never goes through a `components` map.
 */
export { Secao } from '@/components/Secao/Secao';
export { Callout } from '@/components/Callout/Callout';
export { VF } from '@/components/VF/VF';
export { Reveal } from '@/components/Reveal/Reveal';
export { Burst } from '@/components/Burst/Burst';
export { default as Termo } from '@/components/Termo/Termo.astro';

export { BitSwitches } from './components/BitSwitches/BitSwitches';
export { BooleanTruthTable } from './components/BooleanTruthTable/BooleanTruthTable';
export { CircuitBuilderSteps } from './components/CircuitBuilderSteps/CircuitBuilderSteps';
export { CircuitDiagram } from './components/CircuitDiagram/CircuitDiagram';
export { CircuitReader } from './components/CircuitReader/CircuitReader';
export { Classifier } from './components/Classifier/Classifier';
export { ComparisonTable } from './components/ComparisonTable/ComparisonTable';
export { ConnectiveToggles } from './components/ConnectiveToggles/ConnectiveToggles';
export { ContrapositiveBuilder } from './components/ContrapositiveBuilder/ContrapositiveBuilder';
export { DeMorganProof } from './components/DeMorganProof/DeMorganProof';
export { EquivalenceChecker } from './components/EquivalenceChecker/EquivalenceChecker';
export { ExpressionCircuitCalculator } from './components/ExpressionCircuitCalculator/ExpressionCircuitCalculator';
export { ExpressionInput } from './components/ExpressionInput/ExpressionInput';
export { GateDemo } from './components/GateDemo/GateDemo';
export { GateSymbol } from './components/GateSymbol/GateSymbol';
export { KarnaughEditor } from './components/KarnaughEditor/KarnaughEditor';
export { KarnaughExamples } from './components/KarnaughExamples/KarnaughExamples';
export { KarnaughMap } from './components/KarnaughMap/KarnaughMap';
export { KarnaughTrainer } from './components/KarnaughTrainer/KarnaughTrainer';
export { KarnaughWalkthrough } from './components/KarnaughWalkthrough/KarnaughWalkthrough';
export { LawCard } from './components/LawCard/LawCard';
export { LiveCircuit } from './components/LiveCircuit/LiveCircuit';
export { Questoes } from './components/Questoes/Questoes';
export { SlideColumnCheck } from './components/SlideColumnCheck/SlideColumnCheck';
export { TruthTable } from './components/TruthTable/TruthTable';
export { TruthTableWalkthrough } from './components/TruthTableWalkthrough/TruthTableWalkthrough';
export { ValueCalculator } from './components/ValueCalculator/ValueCalculator';
export { ValueChallenge } from './components/ValueChallenge/ValueChallenge';
export { Veredito } from './components/Veredito/Veredito';
export { BoolExpression } from './components/BoolExpression/BoolExpression';
export { QuestoesKarnaugh } from './components/QuestoesKarnaugh/QuestoesKarnaugh';
export { AfirmacaoNegacao } from './components/AfirmacaoNegacao/AfirmacaoNegacao';

/** MEX elements as the slides give them (Aula 08, slides 19-25; Aula 10, slide 8). */
export type MexId = 'individuo' | 'artefatos' | 'interacao' | 'momentos' | 'atividades' | 'contexto';

export type MexElemento = {
  id: MexId;
  nome: string;
  /** One line that says where the part sits in the slide's diagram. */
  nota: string;
  /** The slide's own definition. */
  definicao: string;
  src: string;
};

/** Build order: inside out, as the diagram grows. */
export const MEX: readonly MexElemento[] = [
  {
    id: 'individuo',
    nome: 'Indivíduo',
    nota: 'Comece pela pessoa, a figura humana à esquerda do diagrama.',
    definicao:
      'O elemento indivíduo corresponde ao conjunto de fatores internos ao ser humano que interferem em sua maneira de interagir com o mundo.',
    src: 'Aula 08, slide 20',
  },
  {
    id: 'artefatos',
    nome: 'Artefatos',
    nota: 'Do outro lado ficam os artefatos: celular, janela de software e controle de videogame.',
    definicao:
      'Os artefatos são os elementos que preenchem o ambiente e são relevantes para a experiência. Pode ser tanto o objeto principal (com o qual o usuário interage diretamente) quanto os que estão à sua volta e interferem de alguma forma nessa interação. A usabilidade exerce papel central.',
    src: 'Aula 08, slide 23',
  },
  {
    id: 'interacao',
    nome: 'Interação',
    nota: 'Entre a pessoa e os artefatos fica a seta de duas pontas: as interações.',
    definicao:
      'A interação é o elemento mais dinâmico da experiência do usuário, no qual existe uma constante troca de estímulos que definem como os artefatos se relacionam. Estímulo é o conceito chave da interação, um sinal enviado ou recebido que pode fazer a experiência fluir ou pará-la.',
    src: 'Aula 08, slide 24',
  },
  {
    id: 'momentos',
    nome: 'Momentos',
    nota: 'A primeira camada em volta de tudo é a dos momentos.',
    definicao:
      'Os momentos se referem a como a experiência é afetada em função do transcorrer do tempo. Segundo Dewey (1980) uma experiência precisa ter início, meio e fim, para ser completa e significativa.',
    src: 'Aula 08, slide 25',
  },
  {
    id: 'atividades',
    nome: 'Atividades',
    nota: 'Depois vem a camada das atividades.',
    definicao:
      'O elemento atividades se refere às ações ligadas às metas do usuário que justificam a experiência e delimitam seu escopo.',
    src: 'Aula 08, slide 21',
  },
  {
    id: 'contexto',
    nome: 'Contexto',
    nota: 'A camada externa é o contexto.',
    definicao:
      'O elemento contexto diz respeito ao estudo das situações e ambientes nas quais as experiências acontecem. Somente dentro de um contexto é possível a um determinado artefato adquirir significado e importância, o que o possibilita de fazer parte do “desenrolar” da experiência, influenciando o seu curso.',
    src: 'Aula 08, slide 22',
  },
];

/** Aula 10, slide 8: the elements most likely to be controlled. */
export const CONTROLAVEIS: readonly MexId[] = ['artefatos', 'interacao'];
export const NOTA_CONTROLAVEL = 'São os elementos mais prováveis de se controlar, pois tratam-se das coisas que nós desenvolvemos.';
export const SRC_CONTROLAVEL = 'Aula 10, slide 8';

/** Steps of the build: one per element, plus a last "controlável" step when asked. */
export const totalPassos = (controlavel: boolean) => MEX.length + (controlavel ? 1 : 0);

/** Ids drawn at step `i` (0-based). */
export const visiveis = (i: number): MexId[] => MEX.slice(0, i + 1).map((e) => e.id);

/** Step to jump to when the student taps `id` at step `i`; null while the part is not drawn yet. */
export const passoDe = (id: MexId, i: number): number | null => {
  const k = MEX.findIndex((e) => e.id === id);
  return k >= 0 && k <= i ? k : null;
};

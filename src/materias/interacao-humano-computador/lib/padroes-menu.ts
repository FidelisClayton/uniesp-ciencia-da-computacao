/** Menu patterns shown on Aula 03, slides 12 and 13. Names and labels are copied from the fonte. */
export type PadraoId = 'hamburger' | 'rolagem' | 'tabbar' | 'fab' | 'cheia';

export type Padrao = {
  id: PadraoId;
  /** Name as the slide prints it. */
  nome: string;
  slide: 12 | 13;
  /** Labels the slide figure shows. */
  rotulos: string[];
  /** What the student does in the drawing (not slide text). */
  dica: string;
};

export const PADROES: Padrao[] = [
  { id: 'hamburger', nome: 'HAMBURGER MENU', slide: 12, rotulos: ['Browse nearby', 'Nearby', 'Worldwide'], dica: 'Toque nas três barras do canto para abrir o menu.' },
  { id: 'rolagem', nome: 'BARRA DE ROLAGEM HORIZONTAL', slide: 12, rotulos: ['mobile navigation', 'ALL', 'IMAGES', 'VIDEOS', 'NEWS', 'MAP'], dica: 'Arraste as abas para o lado. A última aparece cortada na borda.' },
  { id: 'tabbar', nome: 'TAB BAR', slide: 12, rotulos: ['Overview', 'Transactions', 'Revenues', 'Settings'], dica: 'Toque nas abas da base para trocar de tela.' },
  { id: 'fab', nome: 'FLOATING ACTION BUTTON', slide: 13, rotulos: ['All Notes', '+'], dica: 'O botão "+" fica sobre a lista, no canto inferior direito. Toque nele.' },
  { id: 'cheia', nome: 'MENU DE NAVEGAÇÃO EM TELA CHEIA', slide: 13, rotulos: ['SERVICES', 'AUTO', 'JOB', 'REALTY'], dica: 'As quatro faixas ocupam a tela inteira. Toque numa para ampliá-la.' },
];

export const padrao = (id: PadraoId): Padrao => PADROES.find((p) => p.id === id)!;

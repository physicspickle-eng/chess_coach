import type { LessonModule } from '../types';

/**
 * Currículo do Caro-Kann (4 módulos).
 * O utilizador joga com as pretas contra 1.e4.
 */
export const CARO_KANN_MODULES: LessonModule[] = [
  {
    id: 'caro-kann-m1',
    number: 1,
    title: 'Estrutura inicial: ...c6, ...d5 e desenvolvimento',
    summary: 'A base do Caro-Kann: ...c6 e ...d5, a captura ...dxe4 e o desenvolvimento do bispo de casas claras antes de ...e6.',
    status: 'available',
  },
  {
    id: 'caro-kann-m2',
    number: 2,
    title: 'O bispo de casas claras e a estrutura de peões',
    summary: 'O bispo sai para f5 e recua para g6 e h7. A estrutura com ...h6 e ...Nd7 dá espaço ao bispo e prepara o meio-jogo.',
    status: 'available',
  },
  {
    id: 'caro-kann-m3',
    number: 3,
    title: 'Avanço 3.e5 e a quebra ...c5',
    summary: 'Contra o avanço 3.e5, o plano é ...Bf5, ...e6 e a quebra ...c5 para atacar o centro branco.',
    status: 'available',
  },
  {
    id: 'caro-kann-m4',
    number: 4,
    title: 'Meio-jogo: trocas e planos típicos',
    summary: 'Troca de bispos, desenvolvimento completo e roque. O plano de meio-jogo é atacar o centro com ...c5 ou ...e5.',
    status: 'available',
  },
  {
    id: 'caro-kann-m5',
    number: 5,
    title: 'Treino de meio-jogo após o Caro-Kann',
    summary: 'Posições reais do Caro-Kann com as melhores jogadas verificadas pela avaliação do Stockfish.',
    status: 'available',
  },
];

export const CARO_KANN_BASE_SEQUENCE = ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5'] as const;

import type { LessonModule } from '../types';

/**
 * Currículo completo da Slav Defense (9 módulos).
 * O utilizador joga com as pretas contra 1.d4.
 */
export const SLAV_MODULES: LessonModule[] = [
  {
    id: 'slav-m1',
    number: 1,
    title: 'Estrutura ...d5 e ...c6',
    summary: 'A base da Slav: ...d5 e ...c6, desenvolvimento com ...Nf6 e a captura ...dxc4 para ganhar tempo.',
    status: 'available',
  },
  {
    id: 'slav-m2',
    number: 2,
    title: 'O bispo de casas claras e o desenvolvimento',
    summary: '...Bf5 sai antes de ...e6. O bispo de f8 fica ativo em b4 e o cavalo de b8 vai para d7.',
    status: 'available',
  },
  {
    id: 'slav-m3',
    number: 3,
    title: 'Slav de troca e pressão no centro',
    summary: 'A Slav de troca com ...cxd5: estrutura sólida e o plano da quebra ...e5 contra o centro branco.',
    status: 'available',
  },
  {
    id: 'slav-m4',
    number: 4,
    title: 'Planos posicionais e linha principal',
    summary: 'Desenvolvimento completo, roque e a quebra ...e5 na linha principal da Slav.',
    status: 'available',
  },
  {
    id: 'slav-m5',
    number: 5,
    title: 'Treino de meio-jogo após a Slav',
    summary: 'Posições reais da Slav com as melhores jogadas verificadas pela avaliação do Stockfish.',
    status: 'available',
  },
  {
    id: 'slav-m6',
    number: 6,
    title: 'Slav: gambito Geller (5.e4)',
    summary: 'Contra o gambito Geller, as pretas aceitam o desafio com ...b5, ...e6 e ...Nbd7, devolvendo o peão no momento certo para completar o desenvolvimento.',
    status: 'available',
  },
  {
    id: 'slav-m7',
    number: 7,
    title: 'Slav: variante 6.Ne5 (gambito Slav)',
    summary: 'Com ...Bf5, ...e6 e ...Bb4, as pretas respondem a 6.Ne5 com desenvolvimento rápido, roque curto e a quebra ...c5.',
    status: 'available',
  },
  {
    id: 'slav-m8',
    number: 8,
    title: 'Slav lenta: 4.e3 e ...Bf5',
    summary: 'Contra o desenvolvimento calmo 4.e3, as pretas saem com ...Bf5 antes de ...e6, trocam em d5 e completam o desenvolvimento sem debilidades.',
    status: 'available',
  },
  {
    id: 'slav-m9',
    number: 9,
    title: 'Slav de troca com ...Bf5',
    summary: 'Na Slav de troca, ...Bf5 sai antes de ...e6 e o bispo de f8 procura ...Bb4, neutralizando o centro branco.',
    status: 'available',
  },
];

export const SLAV_BASE_SEQUENCE = ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4'] as const;

import type { LessonModule } from '../types';

/**
 * Currículo da Slav Defense (4 módulos).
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
];

export const SLAV_BASE_SEQUENCE = ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4'] as const;

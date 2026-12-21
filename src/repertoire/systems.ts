export type RepertoireSystemStatus = 'planned' | 'in-progress' | 'available';

export type RepertoireSystem = {
  id: 'london' | 'caro-kann' | 'slav';
  name: string;
  side: string;
  against: string;
  phase: string;
  status: RepertoireSystemStatus;
  summary: string;
  topics: string[];
};

/** Repertório compacto planeado: três sistemas com cenários diferentes. */
export const REPERTOIRE_SYSTEMS: RepertoireSystem[] = [
  {
    id: 'london',
    name: 'London System',
    side: 'Brancas',
    against: 'Qualquer resposta das pretas',
    phase: 'Fase 4',
    status: 'available',
    summary:
      'Abertura prioritária: estrutura sólida com d4, Bf4 e e3. O sistema adapta o plano às respostas reais das pretas em vez de exigir uma sequência fixa.',
    topics: [
      'Estrutura-base e desenvolvimento das peças',
      'Controlo do centro e roque',
      'Respostas a ...d5, ...Nf6, ...g6, ...e6, ...c5, ...Bf5, ...f5 e ...e5',
      'Quebras centrais e manobras de cavalos',
      'Ataques no flanco do rei e trocas favoráveis',
      'Erros frequentes e armadilhas táticas',
      'Transição para o meio-jogo',
    ],
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann',
    side: 'Pretas',
    against: '1.e4',
    phase: 'Fase 5',
    status: 'available',
    summary: 'Defesa sólida contra 1.e4 com ...c6 e ...d5, desenvolvimento do bispo de casas claras e quebra ...c5.',
    topics: [
      'Estrutura inicial e desenvolvimento das peças',
      'Desenvolvimento do bispo de casas claras',
      'Quebra ...c5 e estruturas de peões',
      'Planos de meio-jogo e respostas às principais variantes',
    ],
  },
  {
    id: 'slav',
    name: 'Slav Defense',
    side: 'Pretas',
    against: '1.d4',
    phase: 'Fase 5',
    status: 'available',
    summary: 'Defesa contra 1.d4 com ...d5 e ...c6, pressão sobre o centro e desenvolvimento do bispo de casas claras.',
    topics: [
      'Estrutura ...d5 e ...c6',
      'Desenvolvimento do bispo de casas claras',
      'Pressão sobre o centro e quebras ...c5 e ...e5',
      'Planos posicionais e principais variantes',
    ],
  },
];

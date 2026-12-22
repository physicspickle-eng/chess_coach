import type { LessonModule, LessonModuleStatus } from '../types';

export type { LessonModule, LessonModuleStatus };

/**
 * Currículo do London System (8 módulos).
 * Fase 1: apenas o plano dos módulos. As lições interativas chegam na Fase 4.
 */
export const LONDON_MODULES: LessonModule[] = [
  {
    id: 'london-m1',
    number: 1,
    title: 'Fundamentos e estrutura do London System',
    summary:
      'A estrutura-base com d4, Bf4, e3, Nf3, c3, Bd3, Nbd2 e O-O. Desenvolvimento das peças, controlo do centro e roque.',
    status: 'planned',
  },
  {
    id: 'london-m2',
    number: 2,
    title: 'Respostas contra ...d5 e ...e6',
    summary: 'London clássico contra ...d5 e estruturas fechadas contra ...e6, com controlo central e desenvolvimento.',
    status: 'planned',
  },
  {
    id: 'london-m3',
    number: 3,
    title: 'Respostas contra ...c5',
    summary: 'Pressão central antecipada: como manter os planos do London contra ...c5.',
    status: 'planned',
  },
  {
    id: 'london-m4',
    number: 4,
    title: 'Respostas contra ...g6',
    summary: 'Estruturas com fianchetto: planos contra o bispo de g7 e a organização dos peões.',
    status: 'planned',
  },
  {
    id: 'london-m5',
    number: 5,
    title: 'Respostas contra ...Bf5',
    summary: 'Desenvolvimento do bispo das pretas antes de ser bloqueado e planos para o contrariar.',
    status: 'planned',
  },
  {
    id: 'london-m6',
    number: 6,
    title: 'Planos típicos de meio-jogo',
    summary: 'Quebras centrais, manobras de cavalos, ataques no flanco do rei e trocas favoráveis.',
    status: 'planned',
  },
  {
    id: 'london-m7',
    number: 7,
    title: 'Táticas e erros frequentes',
    summary: 'Armadilhas táticas e erros comuns na estrutura London e como os evitar.',
    status: 'planned',
  },
  {
    id: 'london-m8',
    number: 8,
    title: 'Partidas completas comentadas',
    summary: 'Transição para o meio-jogo através de partidas completas explicadas passo a passo.',
    status: 'planned',
  },
  {
    id: 'london-m9',
    number: 9,
    title: 'Treino de meio-jogo após o London',
    summary: 'Posições reais da linha London com as melhores jogadas verificadas pela avaliação do Stockfish.',
    status: 'available',
  },
];

export const LONDON_BASE_SEQUENCE = ['d4', 'Bf4', 'e3', 'Nf3', 'c3', 'Bd3', 'Nbd2', 'O-O'] as const;

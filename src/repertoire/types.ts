import type { PlayerColor } from '../types/chess';

export type LessonModuleStatus = 'planned' | 'available';

export type LessonModule = {
  id: string;
  number: number;
  title: string;
  summary: string;
  status: LessonModuleStatus;
};

export type LessonStep = {
  id: string;
  /** Posição de onde o utilizador tem de jogar. O lado a jogar é o lado do curso. */
  fen: string;
  /** Jogada esperada em notação algébrica (SAN). */
  expected: string;
  /** O que pedir ao utilizador no modo Aprender. */
  prompt: string;
  /** Pista progressiva. */
  hint: string;
  /** Explicação depois da jogada certa. */
  feedback: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  /** Índice da opção correta em `options`. */
  answer: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  number: number;
  title: string;
  summary: string;
  /** Lado que o utilizador joga neste curso. */
  side: PlayerColor;
  /** Parágrafos de teoria do módulo. */
  theory: string[];
  steps: LessonStep[];
  quiz: QuizQuestion[];
};

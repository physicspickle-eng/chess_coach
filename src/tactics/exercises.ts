/**
 * Exercícios táticos (Fase 6).
 * Cada posição é um FEN real e a jogada esperada é validada por testes com o chess.js.
 */
import type { PlayerColor } from '../types/chess';
import type { PlayerLevel } from '../types/settings';
import { LICHESS_PUZZLES } from './lichessPuzzles';

export type TacticExercise = {
  id: string;
  title: string;
  /** Categoria tática (ex.: "Garfos", "Mate em um"). */
  category: string;
  difficulty: PlayerLevel;
  /** Posição inicial. O lado a jogar é `side`. */
  fen: string;
  side: PlayerColor;
  /** Solução esperada em notação algébrica (SAN). */
  expected: string;
  /** Linha completa da solução: começa e termina com uma jogada do utilizador. */
  solution?: string[];
  /** Origem real do exercício, quando vem de uma base de dados. */
  source?: {
    name: string;
    url: string;
    rating?: number;
    themes?: string[];
    opening?: string;
    gameUrl?: string;
  };
  /** Objetivo do exercício, em linguagem simples. */
  objective: string;
  /** Pistas progressivas, da mais leve para a mais direta. */
  hints: string[];
  /** Explicação da solução depois de acertar. */
  explanation: string;
};

const LOCAL_EXERCISES: TacticExercise[] = [
  {
    id: 'mate-back-rank',
    title: 'Mate na última fila',
    category: 'Mate em um',
    difficulty: 'beginner',
    fen: '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1',
    side: 'w',
    expected: 'Rd8#',
    objective: 'Dá xeque-mate em uma jogada. O rei preto está preso atrás dos próprios peões.',
    hints: [
      'Os peões de f7, g7 e h7 tiram casas ao rei preto.',
      'A torre de d1 pode chegar à oitava fila.',
      'Joga a torre para d8.',
    ],
    explanation:
      'Rd8#: a torre domina a oitava fila. O rei preto não tem casas livres e não há peça para bloquear o xeque.',
  },
  {
    id: 'mate-scholar',
    title: 'O mate do estudioso',
    category: 'Mate em um',
    difficulty: 'beginner',
    fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
    side: 'w',
    expected: 'Qxf7#',
    objective: 'As pretas não defenderam f7. Encontra o xeque-mate.',
    hints: [
      'A dama em h5 já olha para f7, ao lado do rei preto.',
      'O bispo de c4 também ataca f7 e protege a dama.',
      'Captura o peão de f7 com a dama.',
    ],
    explanation:
      'Qxf7#: a dama captura em f7 com xeque. O bispo de c4 protege a dama, e o rei preto não tem fuga.',
  },
  {
    id: 'mate-fools',
    title: 'O mate do tolo',
    category: 'Mate em um',
    difficulty: 'beginner',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
    side: 'b',
    expected: 'Qh4#',
    objective: 'Jogas com as pretas. As brancas enfraqueceram o rei com f3 e g4. Dá xeque-mate.',
    hints: [
      'O rei branco está exposto na diagonal d8-h4.',
      'A dama preta pode sair para h4 com xeque.',
      'Joga a dama de d8 para h4.',
    ],
    explanation:
      'Qh4#: a dama dá xeque na diagonal e o rei branco não consegue escapar nem capturar a dama.',
  },
  {
    id: 'fork-knight',
    title: 'Garfo de cavalo',
    category: 'Garfos',
    difficulty: 'beginner',
    fen: 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1',
    side: 'w',
    expected: 'Nc7+',
    objective: 'Ganha a torre preta com uma jogada de cavalo que dá xeque ao mesmo tempo.',
    hints: [
      'Procura uma casa que ataque o rei e a torre ao mesmo tempo.',
      'O cavalo em b5 pode saltar para c7.',
      'Joga Nc7+, que dá xeque e ataca a torre de a8.',
    ],
    explanation:
      'Nc7+: é um garfo. O rei preto tem de responder ao xeque e o cavalo captura a torre de a8 na jogada seguinte.',
  },
  {
    id: 'pin-knight',
    title: 'Cravada contra o rei',
    category: 'Cravadas',
    difficulty: 'intermediate',
    fen: '7k/8/5n2/6P1/8/2B5/8/4K3 w - - 0 1',
    side: 'w',
    expected: 'gxf6',
    objective: 'O cavalo preto de f6 está cravado ao rei de h8. Captura-o.',
    hints: [
      'Se o cavalo de f6 sair, o bispo de c3 dá xeque ao rei de h8.',
      'O cavalo não pode sair porque expõe o rei.',
      'O peão de g5 captura em f6.',
    ],
    explanation:
      'gxf6: o cavalo de f6 está cravado na diagonal c3-h8. Não pode sair e é capturado pelo peão de g5.',
  },
  {
    id: 'skewer-rook',
    title: 'Espetada na oitava fila',
    category: 'Espetadas',
    difficulty: 'intermediate',
    fen: '4k2q/8/8/8/8/8/8/R5K1 w - - 0 1',
    side: 'w',
    expected: 'Ra8+',
    objective: 'O rei preto está à frente da dama na oitava fila. Usa uma jogada de torre.',
    hints: [
      'A torre de a1 tem a coluna a aberta.',
      'Um xeque na oitava fila obriga o rei a sair da frente da dama.',
      'Joga Ra8+, e depois captura a dama de h8.',
    ],
    explanation:
      'Ra8+: a torre dá xeque na oitava fila. O rei preto tem de sair e a torre captura a dama de h8 na jogada seguinte.',
  },
  {
    id: 'discovered-check',
    title: 'Xeque descoberto',
    category: 'Ataques descobertos',
    difficulty: 'intermediate',
    fen: '6k1/6p1/7p/3N4/2B5/8/8/4K3 w - - 0 1',
    side: 'w',
    expected: 'Nb6+',
    objective: 'O cavalo de d5 tapa a diagonal do bispo de c4. Move-o para dar xeque descoberto.',
    hints: [
      'O bispo de c4 aponta para o rei de g8, mas o cavalo de d5 está no caminho.',
      'Move o cavalo de d5 para b6.',
      'Joga Nb6+, que liberta a diagonal do bispo e dá xeque.',
    ],
    explanation:
      'Nb6+: o cavalo sai de d5 e descobre o xeque do bispo de c4 ao longo da diagonal até g8.',
  },
];

export const TACTIC_CATEGORIES = [
  { name: 'Garfos', description: 'Uma peça ataca duas peças ao mesmo tempo.' },
  { name: 'Cravadas', description: 'Uma peça não pode mover-se sem expor uma peça mais valiosa.' },
  { name: 'Espetadas', description: 'Uma peça atacada tem de sair e expõe a peça que está atrás.' },
  { name: 'Ataques descobertos', description: 'O movimento de uma peça abre a linha de ataque de outra.' },
  { name: 'Desvios', description: 'Uma peça é afastada da defesa de uma casa ou de outra peça.' },
  { name: 'Sobrecarga', description: 'Uma peça tem mais defesas do que consegue cumprir.' },
  { name: 'Mate em um', description: 'Encontrar o xeque-mate imediato.' },
  { name: 'Mate em dois', description: 'Calcular uma sequência de dois lances até ao xeque-mate.' },
  { name: 'Sacrifícios', description: 'Entregar material para obter uma vantagem maior.' },
  { name: 'Peças penduradas', description: 'Ganhar material com uma peça adversária mal defendida.' },
  { name: 'Finais', description: 'Técnica e cálculo em posições de final.' },
  { name: 'Promoção', description: 'Levar um peão à promoção com vantagem.' },
  { name: 'Combinações', description: 'Sequências forçadas que ganham material ou vantagem decisiva.' },
  { name: 'Lances intermédios', description: 'Um lance forçado entre duas ameaças.' },
  { name: 'Combinações posicionais', description: 'Sequências que melhoram a estrutura ou criam fraquezas duradouras.' },
] as const;

export const TACTIC_EXERCISES: TacticExercise[] = [...LOCAL_EXERCISES, ...LICHESS_PUZZLES];

export function exercisesByCategory(category: string): TacticExercise[] {
  return TACTIC_EXERCISES.filter((exercise) => exercise.category === category);
}

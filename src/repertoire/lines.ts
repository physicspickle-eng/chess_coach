import type { CourseId } from './courses';

/**
 * Linhas teóricas estudadas em cada curso.
 * Cada sequência começa na posição inicial padrão e usa notação algébrica (SAN).
 * As jogadas são validadas por testes com o chess.js.
 */
export type OpeningLine = {
  id: string;
  name: string;
  /** Ideia principal da linha, em linguagem simples. */
  summary: string;
  /** Sequência completa em SAN, alternando brancas e pretas. */
  moves: string[];
};

export type OpeningLineMatch = {
  /** Linhas cujo prefixo coincide com o histórico e que ainda têm jogadas por jogar. */
  activeLines: { line: OpeningLine; matched: number; nextMove: string }[];
  /** Linhas cujo início completo já foi jogado. */
  completedLines: OpeningLine[];
  /** O histórico segue pelo menos uma linha estudada. */
  covered: boolean;
  /** Linha mais relevante para a posição atual. */
  currentLine: OpeningLine | null;
  currentNextMove: string | null;
};

export const COURSE_LINES: Record<CourseId, OpeningLine[]> = {
  london: [
    {
      id: 'london-classic',
      name: 'London clássico com ...d5 e ...e6',
      summary:
        'Estrutura-base com d4, Bf4, e3, Nf3, c3, Bd3 e roque. O cavalo vai para e5 e a dama procura a quebra e4.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nd2', 'Bd6', 'Bg3', 'O-O',
        'Bd3', 'c5', 'c3', 'Nc6', 'Ngf3', 'b6', 'Ne5', 'Bb7', 'O-O',
      ],
    },
    {
      id: 'london-c5',
      name: 'London contra ...c5 imediato',
      summary:
        'Contra ...c5 cedo, o plano é e3, c3, Nbd2, Bd3 e Ne5, com o centro protegido e o bispo em g3.',
      moves: [
        'd4', 'd5', 'Bf4', 'c5', 'e3', 'Nc6', 'Nf3', 'e6', 'c3', 'Nf6',
        'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6', 'Ne5', 'Bb7', 'O-O',
      ],
    },
    {
      id: 'london-g6',
      name: 'London contra ...g6',
      summary:
        'Contra o fianchetto, as brancas seguram o centro com e3, c3 e Be2 e respondem a ...e5 com calma.',
      moves: [
        'd4', 'Nf6', 'Bf4', 'g6', 'e3', 'Bg7', 'Nf3', 'O-O', 'Be2', 'd6',
        'O-O', 'Nbd7', 'h3', 'Qe8', 'c3', 'e5',
      ],
    },
    {
      id: 'london-bf5',
      name: 'London contra ...Bf5',
      summary:
        'As pretas desenvolvem o bispo de casas claras; as brancas trocam bispos em d3 e completam o desenvolvimento com Nbd2.',
      moves: [
        'd4', 'd5', 'Bf4', 'Bf5', 'e3', 'e6', 'Nf3', 'Nf6', 'c3', 'Bd6',
        'Bg3', 'Nbd7', 'Bd3', 'Bxd3', 'Qxd3', 'O-O', 'Nbd2',
      ],
    },
    {
      id: 'london-e6-c5',
      name: 'London com ...e6 e ...c5',
      summary:
        'Ordem com Nd2 cedo: o bispo recua para g3, o peão de c3 segura d4 e o cavalo ocupa e5.',
      moves: [
        'd4', 'd5', 'Bf4', 'e6', 'e3', 'Nf6', 'Nd2', 'c5', 'c3', 'Nc6',
        'Ngf3', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6', 'Ne5', 'Bb7', 'O-O',
      ],
    },
  ],
  'caro-kann': [
    {
      id: 'caro-classical',
      name: 'Caro-Kann clássica',
      summary:
        'Depois de ...dxe4, ...Bf5 e ...Bg6, o bispo recua para h7 e as pretas completam o desenvolvimento com ...e6 e ...Ngf6.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6',
        'h4', 'h6', 'Nf3', 'Nd7', 'h5', 'Bh7', 'Bd3', 'Bxd3', 'Qxd3', 'e6',
        'Bf4', 'Qa5+', 'Bd2', 'Qc7', 'O-O-O', 'Ngf6',
      ],
    },
    {
      id: 'caro-advance',
      name: 'Caro-Kann, variante do avanço (3.e5)',
      summary:
        'Contra 3.e5, as pretas jogam ...Bf5, ...e6 e ...c5 para atacar a base do centro branco.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nf3', 'e6', 'Be2', 'c5',
        'Be3', 'cxd4', 'Nxd4', 'Ne7', 'Nc3', 'Nbc6', 'O-O',
      ],
    },
    {
      id: 'caro-exchange',
      name: 'Caro-Kann, variante da troca (Panov)',
      summary:
        'Depois de ...cxd5, as pretas desenvolvem o bispo com ...Bb4 e o cavalo para c6, com roque curto.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'c4', 'Nf6', 'Nc3', 'e6',
        'Nf3', 'Bb4', 'cxd5', 'Nxd5', 'Qc2', 'O-O', 'Bd3', 'Nc6',
      ],
    },
    {
      id: 'caro-karpov',
      name: 'Caro-Kann, variante Karpov (...Nd7)',
      summary:
        'O cavalo vai para d7, o bispo sai para d6 e as pretas trocam em e4 para chegar a um meio-jogo sólido.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Ng5', 'Ngf6',
        'Bd3', 'e6', 'N1f3', 'Bd6', 'Qe2', 'h6', 'Ne4', 'Nxe4', 'Qxe4',
      ],
    },
  ],
  slav: [
    {
      id: 'slav-main',
      name: 'Slav principal',
      summary:
        '...dxc4 obriga as brancas a recuperar o peão; ...Bf5, ...e6 e ...Bb4 dão desenvolvimento ativo e pressão em c3.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
        'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'Bg6', 'Ne5', 'Nxe5',
        'dxe5', 'Nd5', 'Bb3', 'Nxc3', 'bxc3',
      ],
    },
    {
      id: 'slav-exchange',
      name: 'Slav de troca',
      summary:
        'Depois de ...cxd5, as pretas desenvolvem o bispo para d6, o cavalo para c6 e rocam com uma estrutura sólida.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
        'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6', 'Qe2', 'Bb7', 'O-O',
      ],
    },
    {
      id: 'slav-gambit',
      name: 'Gambito Slav (6.Ne5)',
      summary:
        'As brancas jogam Ne5 e f3 para defender o peão; as pretas respondem ...e6, ...Bb4, ...h6 e rocam.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
        'Ne5', 'e6', 'f3', 'Bb4', 'Bg5', 'h6', 'Bh4', 'O-O', 'e4', 'c5',
      ],
    },
    {
      id: 'slav-na6',
      name: 'Slav com ...Na6',
      summary:
        'O cavalo de b8 sai para a6, ...Bg4 pressiona e ...e6 consolida o centro antes do desenvolvimento.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Na6',
        'e4', 'Bg4', 'Bxc4', 'e6',
      ],
    },
  ],
};

/** Compara o histórico de jogadas com as linhas estudadas do curso. */
export function matchOpeningLines(
  courseId: CourseId,
  moves: readonly (string | { san: string })[],
): OpeningLineMatch {
  const history = moves.map((move) => (typeof move === 'string' ? move : move.san));
  const activeLines: OpeningLineMatch['activeLines'] = [];
  const completedLines: OpeningLine[] = [];

  for (const line of COURSE_LINES[courseId] ?? []) {
    let matched = 0;
    while (
      matched < history.length &&
      matched < line.moves.length &&
      history[matched] === line.moves[matched]
    ) {
      matched += 1;
    }
    if (matched === 0) continue;
    if (matched === line.moves.length) {
      completedLines.push(line);
    } else if (matched === history.length) {
      activeLines.push({ line, matched, nextMove: line.moves[history.length] });
    }
  }

  completedLines.sort((a, b) => b.moves.length - a.moves.length);
  const current = activeLines[0] ?? null;
  return {
    activeLines,
    completedLines,
    covered: activeLines.length > 0 || completedLines.length > 0,
    currentLine: current?.line ?? completedLines[0] ?? null,
    currentNextMove: current?.nextMove ?? null,
  };
}

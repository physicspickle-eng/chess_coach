import type { CourseId } from './courses';

/**
 * Linhas teóricas estudadas em cada curso.
 * Cada sequência começa na posição inicial padrão e usa notação algébrica (SAN).
 * As jogadas são validadas por testes com o chess.js e verificadas com o Stockfish.
 * As linhas seguem fontes de teoria publicadas (365Chess, Chess Delta, Move Forge,
 * Modern Chess, ChessMind, ChessMentor, TheChessWorld, ChessWorld e ChessCodex).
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
      id: 'london-classic-nf3',
      name: 'London clássico com Nf3 cedo',
      summary:
        'Ordem principal com Nf3 antes de c3: o cavalo de b1 vai para d2, o bispo recua para g3 e o roque fecha o desenvolvimento.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6',
        'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3',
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
      name: 'London contra ...g6 com h3, Be2 e c3',
      summary:
        'Contra o fianchetto, h3 dá casa ao bispo e Be2 evita o ataque ...e5-e4; c3 e Qb3 seguram o centro.',
      moves: [
        'd4', 'Nf6', 'Bf4', 'g6', 'e3', 'Bg7', 'h3', 'O-O', 'Nf3', 'd6',
        'Be2', 'c5', 'c3', 'Qb6', 'Qb3', 'Be6',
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
    {
      id: 'london-qb6',
      name: 'London contra ...Qb6 com Qc2',
      summary:
        'Qc2 protege b2 e apoia e4 sem expor a dama; Nd2, Ngf3, Be2 e roque curam o desenvolvimento antes da quebra central.',
      moves: [
        'd4', 'd5', 'Bf4', 'Nf6', 'e3', 'c5', 'c3', 'Qb6', 'Qc2', 'Nc6',
        'Nd2', 'g6', 'Ngf3', 'Bg7', 'Be2', 'O-O', 'O-O', 'Bf5',
      ],
    },
    {
      id: 'london-b6',
      name: 'London contra ...b6 e ...Bb7',
      summary:
        'Contra a dama indiana, Bd3, Nbd2, c3 e e4 constroem o centro e tiram alcance ao bispo de b7.',
      moves: [
        'd4', 'Nf6', 'Bf4', 'b6', 'e3', 'Bb7', 'Nf3', 'e6', 'Bd3', 'Be7',
        'O-O', 'O-O', 'Nbd2', 'c5', 'c3', 'd6', 'e4',
      ],
    },
    {
      id: 'london-ki',
      name: 'London contra ...g6 e ...Nbd7',
      summary:
        'Contra o sistema índio do rei, h3, Be2 e c4 preparam a expansão central; depois de ...e5, Bh2 mantém o bispo ativo.',
      moves: [
        'd4', 'Nf6', 'Bf4', 'g6', 'Nf3', 'Bg7', 'e3', 'd6', 'h3', 'O-O',
        'Be2', 'Nbd7', 'O-O', 'Qe8', 'c4', 'e5', 'Bh2',
      ],
    },
    {
      id: 'london-jobava-e6',
      name: 'Jobava London contra ...e6 com Nb5',
      summary:
        'No Jobava London, Nb5 obriga ...Bd6 e troca o bispo bom das pretas; e3, Nf3 e c3 completam o desenvolvimento.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6', 'Bf4', 'e6', 'Nb5', 'Bd6',
        'Nxd6+', 'cxd6', 'e3', 'Nc6', 'Nf3', 'O-O', 'c3',
      ],
    },
    {
      id: 'london-jobava-bf5',
      name: 'Jobava London contra ...Bf5',
      summary:
        'Contra ...Bf5, as brancas jogam e3 e Nf3, oferecem a troca de bispos em d3 e recapturam com o peão de c.',
      moves: [
        'd4', 'd5', 'Nc3', 'Nf6', 'Bf4', 'Bf5', 'e3', 'e6',
        'Nf3', 'Bb4', 'Bd3', 'Bxd3', 'cxd3', 'O-O', 'O-O',
      ],
    },
    {
      id: 'london-bf5-c4',
      name: 'London contra ...Bf5 com c4',
      summary:
        'Linha mais ambiciosa contra ...Bf5: c4 ataca d5, Nc3 apoia o centro e Bd3 troca os bispos de casas claras.',
      moves: [
        'd4', 'd5', 'Bf4', 'Bf5', 'e3', 'e6', 'c4', 'Nf6',
        'Nc3', 'Bb4', 'Bd3', 'Bxd3', 'Qxd3', 'O-O', 'Nf3',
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
      name: 'Caro-Kann, variante da troca (4.Bd3)',
      summary:
        'Depois de ...cxd5, Bd3 tira a casa f5 ao bispo preto; c3, Bf4 e Qb3 desenvolvem com pressão em b7.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'Bd3', 'Nc6', 'c3', 'Nf6',
        'Bf4', 'Bg4', 'Qb3', 'Qd7', 'Nd2', 'e6', 'Ngf3', 'Bd6',
      ],
    },
    {
      id: 'caro-panov',
      name: 'Caro-Kann, Panov-Botvinnik',
      summary:
        'Depois de ...cxd5 e c4, as pretas desenvolvem com ...Nf6, ...e6, ...Bb4 e ...Nc6 e atacam d4.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'c4', 'Nf6', 'Nc3', 'e6',
        'Nf3', 'Bb4', 'cxd5', 'Nxd5', 'Qc2', 'Nc6', 'Bd3', 'Ba5', 'Be4', 'Nxd4',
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
        'Qc7',
      ],
    },
    {
      id: 'caro-fantasy',
      name: 'Caro-Kann, variante Fantasia (3.f3)',
      summary:
        'Contra 3.f3, ...dxe4 e ...e5 atacam o centro; ...Bg4, ...Nd7, ...Ngf6 e ...Bd6 contêm a iniciativa branca.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'f3', 'dxe4', 'fxe4', 'e5', 'Nf3', 'Bg4',
        'Bc4', 'Nd7', 'O-O', 'Ngf6', 'c3', 'Bd6',
      ],
    },
    {
      id: 'caro-two-knights-bg4',
      name: 'Caro-Kann, dois cavalos com ...Bg4',
      summary:
        'Contra 2.Nc3 e 3.Nf3, ...Bg4 troca o bispo pelo cavalo de f3 e ...e6 consolida o centro antes do desenvolvimento.',
      moves: [
        'e4', 'c6', 'Nc3', 'd5', 'Nf3', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'e6',
        'd4', 'Nf6', 'Bd3', 'Be7', 'O-O',
      ],
    },
    {
      id: 'caro-two-knights-dxe4',
      name: 'Caro-Kann, dois cavalos com ...dxe4 e ...Bf5',
      summary:
        'Depois de 2.Nc3 d5 3.Nf3, ...dxe4 e ...Bf5 desenvolvem; ...Bg4, ...Bxf3, ...Nd7 e ...h5 completam o plano.',
      moves: [
        'e4', 'c6', 'Nc3', 'd5', 'Nf3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg4',
        'h3', 'Bxf3', 'Qxf3', 'Nd7', 'Be2', 'Ndf6', 'a4', 'h5',
      ],
    },
    {
      id: 'caro-korchnoi',
      name: 'Caro-Kann, variante Tartakower/Korchnoi (5...exf6)',
      summary:
        'Depois de 4...Nf6 5.Nxf6+ exf6, as pretas aceitam peões dobrados em troca de desenvolvimento rápido com ...Bd6, ...O-O e ...Re8.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6',
        'Nxf6+', 'exf6', 'c3', 'Bd6', 'Bd3', 'O-O', 'Qc2', 'Re8+', 'Ne2',
      ],
    },
    {
      id: 'caro-tal',
      name: 'Caro-Kann, avanço com 4.h4 (variante Tal)',
      summary:
        'A variante Tal ganha espaço na ala do rei; ...h5 trava os peões e ...e6 seguido de ...Nc3 prepara o jogo no centro.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'h4', 'h5', 'c4', 'e6', 'Nc3',
      ],
    },
    {
      id: 'caro-van-der-wiel',
      name: 'Caro-Kann, ataque Van der Wiel (4.Nc3 e 5.g4)',
      summary:
        'O ataque Van der Wiel expulsa o bispo com g4 e avança h4-h5; as pretas respondem com ...c5 e ...h5 para atacar o centro.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Nc3', 'e6', 'g4', 'Bg6',
        'Nge2', 'c5', 'h4', 'h5',
      ],
    },
    {
      id: 'caro-bayonet',
      name: 'Caro-Kann, ataque Bayonet (4.g4)',
      summary:
        'O ataque Bayonet ataca logo o bispo com g4; depois de ...Be4, f3 e e6 as pretas desenvolvem com ...fxe6 e ...Bxd3.',
      moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'g4', 'Be4', 'f3', 'Bg6',
        'e6', 'fxe6', 'h4', 'h5', 'Bd3', 'Bxd3', 'Qxd3',
      ],
    },
  ],
  slav: [
    {
      id: 'slav-main',
      name: 'Slav principal com ...Bb4 e ...Bg6',
      summary:
        '...dxc4 obriga as brancas a recuperar o peão; ...Bb4 e ...Bg6 dão desenvolvimento ativo, e e4 e Bd3 preparam o centro.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
        'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'O-O', 'e4', 'Bg6',
        'Bd3', 'Bh5',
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
      name: 'Gambito Slav (6.Ne5 e f3)',
      summary:
        'As brancas jogam Ne5 e f3 para defender o peão; as pretas respondem ...e6, ...Bb4 e ...h6 e mantêm o peão de c4.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
        'Ne5', 'e6', 'f3', 'Bb4', 'Bg5', 'h6', 'Bh4',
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
    {
      id: 'slav-geller',
      name: 'Slav, gambito Geller (5.e4)',
      summary:
        'As pretas aceitam o gambito com ...b5 e ...e6, devolvem o peão em b5 e atacam o cavalo de c3 com ...Nxc3 e ...cxb5.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e4', 'b5',
        'e5', 'Nd5', 'a4', 'e6', 'axb5', 'Nxc3', 'bxc3', 'cxb5',
        'Ng5', 'Bb7',
      ],
    },
    {
      id: 'slav-ne5-nbd7',
      name: 'Slav, variante 6.Ne5 com ...Nbd7',
      summary:
        'Contra 6.Ne5, ...Nbd7 e ...Qc7 desenvolvem com calma; ...e5 e ...Nxe5 contestam o centro antes de ...Nfd7.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
        'Ne5', 'Nbd7', 'Nxc4', 'Qc7', 'g3', 'e5', 'dxe5', 'Nxe5',
        'Bf4', 'Nfd7',
      ],
    },
    {
      id: 'slav-slow',
      name: 'Slav lenta (4.e3 e ...Bf5)',
      summary:
        'Contra 4.e3, ...Bf5 sai antes de ...e6; Nh4 troca o bispo e ...hxg6 mantém a estrutura sólida.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'e3', 'Bf5', 'Nc3', 'e6',
        'Nh4', 'Bg6', 'Nxg6', 'hxg6', 'Qb3', 'Qb6',
      ],
    },
    {
      id: 'slav-exchange-bf5',
      name: 'Slav de troca com ...Bf5',
      summary:
        'Na Slav de troca, ...Bf5 sai antes de ...e6, ...Nc6 e ...Bb4 pressionam c3 e ...bxc6 abre a coluna b.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
        'Bf4', 'Bf5', 'e3', 'e6', 'Bb5', 'Bb4', 'Bxc6+', 'bxc6', 'Ne5', 'O-O',
      ],
    },
    {
      id: 'slav-meran',
      name: 'Semi-Slav, variante Meran',
      summary:
        'A Meran começa com ...e6 e ...dxc4; ...b5 e ...a6 dão espaço na ala da dama e ...c5 ataca o centro branco.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'e6', 'e3', 'Nbd7',
        'Bd3', 'dxc4', 'Bxc4', 'b5', 'Bd3', 'a6', 'e4', 'c5', 'e5', 'cxd4',
        'Nxb5', 'axb5', 'exf6', 'gxf6',
      ],
    },
    {
      id: 'slav-chebanenko',
      name: 'Slav, variante Chebanenko (4...a6)',
      summary:
        '...a6 prepara ...b5 e ...Bf5 sem fechar o bispo; c5 ganha espaço e ...Nh5 contesta o bispo de f4.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'a6',
        'c5', 'Bf5', 'Bf4', 'Nbd7', 'e3', 'Nh5',
      ],
    },
    {
      id: 'slav-alekhine',
      name: 'Slav, variante Alekhine (5.e3)',
      summary:
        'Em vez de 5.a4, as brancas jogam e3 e a4; ...b4 expulsa o cavalo para a2 e ...Bb7 dá fluxo ao bispo de c8.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e3', 'b5',
        'a4', 'b4', 'Na2', 'e6', 'Bxc4', 'Bb7', 'O-O', 'Nbd7',
      ],
    },
    {
      id: 'slav-botvinnik',
      name: 'Semi-Slav, variante Botvinnik',
      summary:
        'A Botvinnik é a linha mais afiada da Semi-Slav: ...dxc4, ...b5 e ...Bb7 compensam o peão com atividade e pressão central.',
      moves: [
        'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'e6', 'Bg5', 'dxc4',
        'e4', 'b5', 'e5', 'h6', 'Bh4', 'g5', 'Nxg5', 'hxg5', 'Bxg5',
        'Nbd7', 'exf6', 'Bb7',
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

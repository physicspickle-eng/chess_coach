/**
 * Conteúdo dos 9 módulos da Slav Defense.
 * O utilizador joga com as pretas. Cada FEN real e a jogada esperada são validados por testes com o chess.js.
 */
import type { Lesson } from '../types';
import { expandLessons } from '../lessonBuilder';
import { SLAV_EXPANSIONS } from './expansions';
import { SLAV_DEEP_EXPANSIONS, SLAV_EXTRA_LESSONS } from './extra';

const SLAV_BASE_LESSONS: Lesson[] = [
  {
    id: 'slav-m1',
    number: 1,
    title: 'Estrutura ...d5 e ...c6',
    summary: 'A base da Slav: ...d5 e ...c6, desenvolvimento com ...Nf6 e a captura ...dxc4 para ganhar tempo.',
    side: 'b',
    theory: [
      'A Slav começa com ...d5 e ...c6. O peão de c6 apoia ...d5 sem fechar o bispo de casas claras, ao contrário da Defesa Ortodoxa com ...e6.',
      'Depois de 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3, a resposta principal é ...dxc4. O peão de c6 fica livre para defender d5 mais tarde com ...b5 ou ...c5.',
      'Com ...dxc4, as pretas obrigam as brancas a gastar tempo a recuperar o peão. Esse tempo serve para desenvolver as peças.',
      'O plano é simples: segurar d5 com ...c6 e peões, desenvolver os cavalos e o bispo de casas claras, e rocar.',
    ],
    theoryBoard: {
      stepId: 'sl-m1-s4',
      caption: '...d5, ...c6, ...Nf6 e ...dxc4: as pretas ganham tempo para desenvolver.',
      highlight: ['d5', 'c6', 'c4'],
    },
    steps: [
      {
        id: 'sl-m1-s1',
        fen: 'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq - 0 1',
        expected: 'd5',
        prompt: 'As brancas jogaram 1.d4. Ocupa o centro com o peão da dama.',
        hint: 'O peão de d7 avança duas casas.',
        feedback: 'Peão em d5: disputa a casa central d4 e bloqueia o avanço das brancas.',
      },
      {
        id: 'sl-m1-s2',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/2PP4/8/PP2PPPP/RNBQKBNR b KQkq - 0 2',
        expected: 'c6',
        prompt: 'As brancas atacaram d5 com c4. Apoia o centro.',
        hint: 'O peão de c7 avança uma casa e defende d5.',
        feedback: 'Peão em c6: sustenta d5 e mantém a diagonal do bispo de c8 aberta.',
      },
      {
        id: 'sl-m1-s3',
        fen: 'rnbqkbnr/pp2pppp/2p5/3p4/2PP4/5N2/PP2PPPP/RNBQKB1R b KQkq - 1 3',
        expected: 'Nf6',
        prompt: 'Desenvolve o cavalo do flanco do rei.',
        hint: 'O cavalo de g8 salta para f6 e ataca e4 e d5.',
        feedback: 'Nf6: o cavalo desenvolve-se e controla as casas centrais e4 e d5.',
      },
      {
        id: 'sl-m1-s4',
        fen: 'rnbqkb1r/pp2pppp/2p2n2/3p4/2PP4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 4',
        expected: 'dxc4',
        prompt: 'As brancas desenvolveram o terceiro peça. Captura o peão de c4.',
        hint: 'O peão de d5 captura o peão branco de c4.',
        feedback: '...dxc4: as pretas ganham tempo e obrigam as brancas a recuperar o peão.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a diferença principal entre a Slav e a Defesa Ortodoxa contra 1.d4?',
        options: [
          'Na Slav, o peão de c está em c6 e deixa o bispo de casas claras livre; na Ortodoxa, o peão de e está em e6.',
          'Na Slav, as pretas jogam ...e5 logo no segundo lance.',
          'Na Slav, as pretas não jogam ...d5.',
        ],
        answer: 0,
        explanation: 'O peão de c6 apoia d5 sem bloquear o bispo de c8, que pode sair para f5.',
      },
      {
        question: 'Porque é útil ...dxc4 contra 4.Nc3?',
        options: [
          'Porque troca um peão de flanco por tempo e obriga as brancas a recuperá-lo.',
          'Porque ganha a dama branca.',
          'Porque impede o desenvolvimento do cavalo de g1.',
        ],
        answer: 0,
        explanation: '...dxc4 é a ideia central da Slav: as brancas perdem tempo a recuperar o peão de c4.',
      },
    ],
  },
  {
    id: 'slav-m2',
    number: 2,
    title: 'O bispo de casas claras e o desenvolvimento',
    summary: '...Bf5 sai antes de ...e6. O bispo de f8 fica ativo em b4 e o cavalo de b8 vai para d7.',
    side: 'b',
    theory: [
      'Depois de 5.a4, as brancas impedem ...b5. Joga ...Bf5: o bispo de c8 sai antes de ...e6 e controla e4.',
      'Com 6.e3, as brancas preparam o bispo de f1 para recuperar c4. Joga ...e6 e depois ...Bb4, dando xeque e desenvolvendo com tempo.',
      'As brancas jogam 7.Bxc4 e 8.O-O. Responde com ...Nbd7: o cavalo de b8 desenvolve-se e apoia c5 e e5.',
      'Nesta estrutura, o bispo de b4 fica ativo fora da cadeia de peões e pressiona o cavalo de c3.',
    ],
    theoryBoard: {
      stepId: 'sl-m2-s3',
      caption: '...Bf5 antes de ...e6 e ...Bb4+: desenvolvimento com xeque e pressão em c3.',
      highlight: ['b4', 'c3'],
    },
    steps: [
      {
        id: 'sl-m2-s1',
        fen: 'rnbqkb1r/pp2pppp/2p2n2/8/P1pP4/2N2N2/1P2PPPP/R1BQKB1R b KQkq - 0 5',
        expected: 'Bf5',
        prompt: 'As brancas jogaram a4. Desenvolve o bispo de casas claras antes de ...e6.',
        hint: 'O bispo de c8 vai para f5, pela diagonal livre d7-e6.',
        feedback: '...Bf5: o bispo sai antes de ser fechado por ...e6 e ataca e4.',
      },
      {
        id: 'sl-m2-s2',
        fen: 'rn1qkb1r/pp2pppp/2p2n2/5b2/P1pP4/2N1PN2/1P3PPP/R1BQKB1R b KQkq - 0 6',
        expected: 'e6',
        prompt: 'As brancas jogaram e3 para recuperar o peão de c4. Liberta o bispo de f8.',
        hint: 'O peão de e7 avança uma casa.',
        feedback: '...e6: abre a diagonal do bispo de f8 e prepara ...Bb4.',
      },
      {
        id: 'sl-m2-s3',
        fen: 'rn1qkb1r/pp3ppp/2p1pn2/5b2/P1BP4/2N1PN2/1P3PPP/R1BQK2R b KQkq - 0 7',
        expected: 'Bb4',
        prompt: 'As brancas recuperaram c4 com o bispo. Desenvolve o bispo de f8 com xeque.',
        hint: 'O bispo de f8 vai para b4 e dá xeque ao rei branco em e1.',
        feedback: '...Bb4+: desenvolvimento com tempo e pressão sobre o cavalo de c3.',
      },
      {
        id: 'sl-m2-s4',
        fen: 'rn1qk2r/pp3ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P3PPP/R1BQ1RK1 b kq - 2 8',
        expected: 'Nbd7',
        prompt: 'As brancas rocaram. Desenvolve o cavalo da dama.',
        hint: 'O cavalo de b8 salta para d7, apoiando c5 e e5.',
        feedback: '...Nbd7: o cavalo fica ativo e prepara o roque curto.',
      },
    ],
    quiz: [
      {
        question: 'Porque se joga ...Bf5 antes de ...e6 na Slav?',
        options: [
          'Para o bispo de c8 sair antes de o peão de e6 fechar a diagonal.',
          'Porque o bispo de f5 dá xeque ao rei branco.',
          'Porque o peão de e6 não pode ser jogado depois.',
        ],
        answer: 0,
        explanation: 'Com ...e6 primeiro, o bispo de c8 ficaria bloqueado e difícil de desenvolver.',
      },
      {
        question: 'Qual é a vantagem de ...Bb4 depois de 7.Bxc4?',
        options: [
          'Desenvolve o bispo com xeque e pressiona o cavalo de c3.',
          'Ganha o peão de a4.',
          'Impede o desenvolvimento do cavalo de g1.',
        ],
        answer: 0,
        explanation: '...Bb4 dá xeque e obriga as brancas a responder, enquanto o bispo fica ativo.',
      },
    ],
  },
  {
    id: 'slav-m3',
    number: 3,
    title: 'Slav de troca e pressão no centro',
    summary: 'A Slav de troca com ...cxd5: estrutura sólida e o plano da quebra ...e5 contra o centro branco.',
    side: 'b',
    theory: [
      'Na Slav de troca, as brancas capturam em d5 cedo: 3.cxd5. Recaptura com ...cxd5: ficas com um peão em d5 e uma estrutura simétrica.',
      'Com 4.Nc3 e 5.Nf3, as brancas desenvolvem os cavalos. Desenvolve ...Nf6 e ...Bf5, sempre antes de ...e6.',
      'O plano principal é a quebra ...e5. Quando as brancas têm um peão em e3 e o centro fecha, ...e5 ataca d4 e dá espaço ao bispo de f8.',
      'A estrutura simétrica é sólida mas passiva. Para criar contra-jogo, é preciso ativar as peças e procurar ...e5 ou ...c5 no momento certo.',
    ],
    theoryBoard: {
      stepId: 'sl-m3-s1',
      caption: 'Slav de troca: ...cxd5 deixa uma estrutura simétrica com peões em d5 e d4.',
      highlight: ['d5', 'd4'],
    },
    steps: [
      {
        id: 'sl-m3-s1',
        fen: 'rnbqkbnr/pp2pppp/2p5/3P4/3P4/8/PP2PPPP/RNBQKBNR b KQkq - 0 3',
        expected: 'cxd5',
        prompt: 'As brancas capturaram em d5. Recaptura com o peão de c6.',
        hint: 'O peão de c6 captura o peão branco de d5.',
        feedback: '...cxd5: estrutura simétrica e coluna c semiaberta.',
      },
      {
        id: 'sl-m3-s2',
        fen: 'rnbqkbnr/pp2pppp/8/3p4/3P4/2N5/PP2PPPP/R1BQKBNR b KQkq - 1 4',
        expected: 'Nf6',
        prompt: 'Desenvolve o cavalo do flanco do rei.',
        hint: 'O cavalo de g8 salta para f6 e controla e4.',
        feedback: '...Nf6: desenvolvimento natural e controlo da casa central e4.',
      },
      {
        id: 'sl-m3-s3',
        fen: 'rnbqkb1r/pp2pppp/5n2/3p4/3P4/2N2N2/PP2PPPP/R1BQKB1R b KQkq - 3 5',
        expected: 'Bf5',
        prompt: 'Desenvolve o bispo de casas claras antes de ...e6.',
        hint: 'O bispo de c8 vai para f5.',
        feedback: '...Bf5: o bispo sai ativo e ataca c2 e d3.',
      },
      {
        id: 'sl-m3-s4',
        fen: 'rn1qkb1r/pp2pppp/5n2/3p1b2/3P4/2N1PN2/PP3PPP/R1BQKB1R b KQkq - 0 6',
        expected: 'e6',
        prompt: 'As brancas consolidaram com e3. Liberta o bispo de f8 e prepara o roque.',
        hint: 'O peão de e7 avança uma casa.',
        feedback: '...e6: o bispo de f8 fica livre e o roque curto está pronto.',
      },
    ],
    quiz: [
      {
        question: 'Como se recaptura na Slav de troca?',
        options: ['...cxd5, com o peão de c6.', '...Qxd5, com a dama.', '...Nxd5, com o cavalo.'],
        answer: 0,
        explanation: '...cxd5 mantém o centro sólido e cria uma coluna semiaberta em c.',
      },
      {
        question: 'Qual é o plano típico das pretas na Slav de troca?',
        options: [
          'Ativar as peças e procurar a quebra ...e5 contra o centro branco.',
          'Trocar tudo e jogar para o empate imediato.',
          'Avançar o peão de h até h5 no segundo lance.',
        ],
        answer: 0,
        explanation: '...e5 ataca d4 e dá espaço às pretas, criando contra-jogo no centro.',
      },
    ],
  },
  {
    id: 'slav-m4',
    number: 4,
    title: 'Planos posicionais e linha principal',
    summary: 'Desenvolvimento completo, roque e a quebra ...e5 na linha principal da Slav.',
    side: 'b',
    theory: [
      'Na linha principal, depois de ...Nbd7, ...Be7 e ...O-O, as pretas desenvolvem todas as peças sem debilidades.',
      'As brancas jogam Qe2, Rd1 e e4 para ganhar espaço no centro. A resposta certa é a quebra ...e5: ataca d4 e impede um centro confortável.',
      'Depois de 12.dxe5, o cavalo de f6 captura em e5 com confiança. O cavalo fica centralizado e as pretas não têm debilidades.',
      'A ideia geral da Slav é esta: desenvolvimento sólido, roque e só depois a quebra central. Evita criar pontos fracos antes de as peças estarem ativas.',
    ],
    theoryBoard: {
      stepId: 'sl-m4-s3',
      caption: 'Na linha principal, ...e5 é a quebra central contra o centro branco.',
      highlight: ['e5', 'd4'],
    },
    steps: [
      {
        id: 'sl-m4-s1',
        fen: 'r2qk2r/pp1n1ppp/2p1pn2/5b2/PbBP4/2N1PN2/1P2QPPP/R1B2RK1 b kq - 4 9',
        expected: 'Be7',
        prompt: 'As brancas jogaram Qe2. Desenvolve o bispo de f8 e prepara o roque.',
        hint: 'O bispo de f8 vai para e7.',
        feedback: '...Be7: o bispo sai da primeira fila e o rei fica pronto para rocar.',
      },
      {
        id: 'sl-m4-s2',
        fen: 'r2qk2r/pp1nbppp/2p1pn2/5b2/P1BP4/2N1PN2/1P2QPPP/R1BR2K1 b kq - 6 10',
        expected: 'O-O',
        prompt: 'As brancas jogaram Rd1. Põe o rei em segurança.',
        hint: 'Faz o roque curto com o rei de e8.',
        feedback: '...O-O: o rei fica seguro e a torre de f8 apoia o plano central.',
      },
      {
        id: 'sl-m4-s3',
        fen: 'r2q1rk1/pp1nbppp/2p1pn2/5b2/P1BPP3/2N2N2/1P2QPPP/R1BR2K1 b - - 0 11',
        expected: 'e5',
        prompt: 'As brancas avançaram para e4 e ganharam espaço. Faz a quebra central.',
        hint: 'O peão de e6 avança uma casa e ataca d4.',
        feedback: '...e5: ataca a base do centro branco e cria contra-jogo.',
      },
      {
        id: 'sl-m4-s4',
        fen: 'r2q1rk1/pp1nb1pp/2p1pn2/4Pb2/P1BP4/2N2N2/1P2QPPP/R1BR2K1 b - - 0 12',
        expected: 'Nxe5',
        prompt: 'As brancas capturaram em e5. Recaptura com o cavalo.',
        hint: 'O cavalo de f6 captura o peão branco de e5.',
        feedback: '...Nxe5: o cavalo ocupa uma casa central forte e ataca c4 e d3.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a quebra central típica das pretas na linha principal da Slav?',
        options: ['...e5, quando as brancas jogam e4.', '...c5, logo no lance 5.', '...f5, para atacar e4.'],
        answer: 0,
        explanation: '...e5 ataca d4 e impede que as brancas fiquem com um centro confortável.',
      },
      {
        question: 'Porque se joga ...Nxe5 depois de ...e5 dxe5?',
        options: [
          'Porque o cavalo fica centralizado e ataca c4 e d3.',
          'Porque ganha a dama branca.',
          'Porque é a única jogada legal.',
        ],
        answer: 0,
        explanation: 'O cavalo de e5 é forte no centro e obriga as brancas a preocupar-se com as peças na ala da dama.',
      },
    ],
  },
  {
    id: 'slav-m5',
    number: 5,
    title: 'Treino de meio-jogo após a Slav',
    summary: 'Posições reais da Slav com as melhores jogadas verificadas pela avaliação do Stockfish.',
    side: 'b',
    theory: [
      'Na linha principal, depois de as brancas recuperarem c4, ...Bb4 crava o cavalo de c3 ao rei branco em e1 e desenvolve o bispo com ganho de tempo.',
      'Na Slav de troca, ...Bd6 coloca o bispo na diagonal d6-e5-f4 e prepara o roque curto.',
      'Na linha com ...Na6 e ...Bg4, ...Bxf3 troca o bispo pelo cavalo de f3 e obriga as brancas a recapturar, mantendo a posição ativa.',
      'As jogadas deste módulo foram confirmadas na avaliação da nuvem da Lichess (Stockfish) a partir das posições reais da linha.',
    ],
    theoryBoard: {
      stepId: 'sl-m5-s1',
      caption: '...Bb4 crava o cavalo de c3 ao rei branco de e1.',
      highlight: ['b4', 'c3', 'e1'],
    },
    steps: [
      {
        id: 'sl-m5-s1',
        fen: 'rn1qkb1r/pp3ppp/2p1pn2/5b2/P1BP4/2N1PN2/1P3PPP/R1BQK2R b KQkq - 0 7',
        expected: 'Bb4',
        prompt: 'As brancas recuperaram c4. Desenvolve o bispo de f8 com pressão sobre o cavalo de c3.',
        hint: 'O bispo de f8 vai para b4, pela diagonal e7-d6-c5-b4.',
        feedback: '...Bb4: crava o cavalo de c3 ao rei de e1 e desenvolve o bispo com ganho de tempo.',
      },
      {
        id: 'sl-m5-s2',
        fen: 'r1bqkb1r/pp3ppp/2n1pn2/3p4/3P1B2/2N1PN2/PP3PPP/R2QKB1R b KQkq - 0 7',
        expected: 'Bd6',
        prompt: 'Na Slav de troca, desenvolve o bispo de f8 para uma casa ativa.',
        hint: 'O bispo de f8 vai para d6, pela diagonal e7-d6.',
        feedback: '...Bd6: o bispo ocupa a diagonal d6-e5-f4, ataca o bispo branco e prepara o roque curto.',
      },
      {
        id: 'sl-m5-s3',
        fen: 'r2qkb1r/pp2pppp/n1p2n2/8/P1BPP1b1/2N2N2/1P3PPP/R1BQK2R b KQkq - 0 7',
        expected: 'Bxf3',
        prompt: 'O bispo de g4 pode trocar pelo cavalo de f3 e estragar a estrutura branca.',
        hint: 'O bispo de g4 captura o cavalo de f3.',
        feedback: '...Bxf3: troca o bispo pelo cavalo de f3 e obriga as brancas a recapturar com o peão ou a dama.',
      },
    ],
    quiz: [
      {
        question: 'Na Slav principal, qual é a ideia de ...Bb4 depois de as brancas recuperarem c4?',
        options: [
          'Cravar o cavalo de c3 ao rei e1 e desenvolver o bispo com tempo.',
          'Atacar imediatamente o peão de b2.',
          'Impedir o roque curto das brancas.',
        ],
        answer: 0,
        explanation: 'O bispo de b4 ataca o cavalo de c3, que não pode sair sem expor o rei de e1.',
      },
      {
        question: 'Na Slav de troca, o que faz ...Bd6?',
        options: [
          'Desenvolve o bispo para a diagonal d6-e5-f4 e prepara o roque curto.',
          'Troca imediatamente a dama branca.',
          'Bloqueia o peão de c6.',
        ],
        answer: 0,
        explanation: '...Bd6 dá ao bispo uma diagonal ativa e permite ...O-O na jogada seguinte.',
      },
    ],
  },
];

export const SLAV_LESSONS: Lesson[] = expandLessons(
  [...SLAV_BASE_LESSONS, ...SLAV_EXTRA_LESSONS],
  SLAV_EXPANSIONS,
  SLAV_DEEP_EXPANSIONS,
);

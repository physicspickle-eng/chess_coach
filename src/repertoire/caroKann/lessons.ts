/**
 * Conteúdo dos 9 módulos do Caro-Kann.
 * O utilizador joga com as pretas. Cada FEN real e a jogada esperada são validados por testes com o chess.js.
 */
import type { Lesson } from '../types';
import { expandLessons } from '../lessonBuilder';
import { CARO_KANN_EXPANSIONS } from './expansions';
import { CARO_KANN_DEEP_EXPANSIONS, CARO_KANN_EXTRA_LESSONS } from './extra';

const CARO_KANN_BASE_LESSONS: Lesson[] = [
  {
    id: 'caro-kann-m1',
    number: 1,
    title: 'Estrutura inicial: ...c6, ...d5 e desenvolvimento',
    summary: 'A base do Caro-Kann: ...c6 e ...d5, a captura ...dxe4 e o desenvolvimento do bispo de casas claras antes de ...e6.',
    side: 'b',
    theory: [
      'O Caro-Kann começa com ...c6 e ...d5. Ao contrário da Francesa, o peão de c6 dá apoio a ...d5 sem fechar o bispo de casas claras.',
      'Contra 1.e4 c6 2.d4 d5, as brancas costumam jogar 3.Nc3. A resposta é ...dxe4: troca o peão central e liberta a casa d5 para as peças.',
      'Depois de 4.Nxe4, joga ...Bf5. O bispo sai antes de ...e6, para não ficar bloqueado pelo próprio peão.',
      'Regra prática: primeiro desenvolvem-se as peças do flanco da dama e o bispo de casas claras. O peão de e só avança quando o bispo já saiu.',
    ],
    theoryBoard: {
      stepId: 'ck-m1-s4',
      caption: 'Caro-Kann: ...c6, ...d5 e ...Bf5 antes de ...e6.',
      highlight: ['c6', 'd5', 'f5'],
    },
    steps: [
      {
        id: 'ck-m1-s1',
        fen: 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
        expected: 'c6',
        prompt: 'As brancas jogaram 1.e4. Dá apoio ao centro com o peão de c.',
        hint: 'O peão de c7 avança uma casa.',
        feedback: 'Peão em c6: prepara ...d5 com apoio do peão.',
      },
      {
        id: 'ck-m1-s2',
        fen: 'rnbqkbnr/pp1ppppp/2p5/8/3PP3/8/PPP2PPP/RNBQKBNR b KQkq - 0 2',
        expected: 'd5',
        prompt: 'As brancas ocuparam o centro com d4. Disputa o centro branco.',
        hint: 'O peão de d7 avança duas casas, apoiado pelo peão de c6.',
        feedback: 'Peão em d5: ataca e4 e fica apoiado pelo peão de c6.',
      },
      {
        id: 'ck-m1-s3',
        fen: 'rnbqkbnr/pp2pppp/2p5/3p4/3PP3/2N5/PPP2PPP/R1BQKBNR b KQkq - 1 3',
        expected: 'dxe4',
        prompt: 'O cavalo branco ataca d5. Troca os peões centrais.',
        hint: 'O peão de d5 captura o peão branco de e4.',
        feedback: 'dxe4: elimina o peão central branco e abre a coluna d.',
      },
      {
        id: 'ck-m1-s4',
        fen: 'rnbqkbnr/pp2pppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR b KQkq - 0 4',
        expected: 'Bf5',
        prompt: 'Desenvolve o bispo de casas claras antes de ...e6.',
        hint: 'O bispo de c8 vai para f5, através da diagonal livre d7-e6.',
        feedback: 'Bf5: o bispo sai ativo e ataca a casa central d3.',
      },
    ],
    quiz: [
      {
        question: 'Porque se joga ...Bf5 antes de ...e6 no Caro-Kann?',
        options: [
          'Para o bispo de casas claras sair antes de ficar bloqueado por ...e6.',
          'Porque o peão de e6 não pode sair depois de ...Bf5.',
          'Para dar xeque ao rei branco em c2.',
        ],
        answer: 0,
        explanation: 'Com o peão em e6 primeiro, o bispo de c8 fica sem diagonal e demora a desenvolver.',
      },
      {
        question: 'O que faz a captura ...dxe4 contra 3.Nc3?',
        options: [
          'Troca o peão central branco e abre a coluna d.',
          'Ganha o cavalo branco de c3.',
          'Impede o roque das brancas.',
        ],
        answer: 0,
        explanation: '...dxe4 elimina o peão de e4 e serve de base à variante clássica do Caro-Kann.',
      },
    ],
  },
  {
    id: 'caro-kann-m2',
    number: 2,
    title: 'O bispo de casas claras e a estrutura de peões',
    summary: 'O bispo sai para f5 e recua para g6 e h7. A estrutura com ...h6 e ...Nd7 dá espaço ao bispo e prepara o meio-jogo.',
    side: 'b',
    theory: [
      'Depois de 5.Ng3, o cavalo branco ataca o bispo de f5. Recua para g6: o bispo continua ativo e olha para a diagonal h5-e2.',
      'As brancas ganham espaço com h4 e h5. Responde com ...h6 e ...Nd7. O peão de h6 impede o bispo de ser preso e o cavalo de b8 desenvolve-se para d7.',
      'A manobra ...Bh7 é típica: o bispo fica protegido pelo peão de h6 e continua a olhar para a ala da dama.',
      'Nunca deixes o bispo ser fechado por h5 e Ng5. A ordem ...Bg6, ...h6, ...Nd7, ...Bh7 resolve o problema.',
    ],
    theoryBoard: {
      stepId: 'ck-m2-s4',
      caption: '...Bg6, ...h6, ...Nd7 e ...Bh7: o bispo fica protegido em h7.',
      highlight: ['h7', 'h6'],
    },
    steps: [
      {
        id: 'ck-m2-s1',
        fen: 'rn1qkbnr/pp2pppp/2p5/5b2/3P4/6N1/PPP2PPP/R1BQKBNR b KQkq - 2 5',
        expected: 'Bg6',
        prompt: 'O cavalo branco de g3 ataca o teu bispo de f5. Recua-o para a diagonal ativa.',
        hint: 'O bispo de f5 recua para g6.',
        feedback: 'Bg6: o bispo fica ativo e fora do ataque do cavalo.',
      },
      {
        id: 'ck-m2-s2',
        fen: 'rn1qkbnr/pp2pppp/2p3b1/8/3P3P/6N1/PPP2PP1/R1BQKBNR b KQkq - 0 6',
        expected: 'h6',
        prompt: 'As brancas avançaram h4-h5 para prender o bispo. Dá-lhe uma casa segura.',
        hint: 'O peão de h7 avança uma casa e abre a casa h7 para o bispo.',
        feedback: 'h6: impede h5-h6 e prepara a casa h7 para o bispo.',
      },
      {
        id: 'ck-m2-s3',
        fen: 'rn1qkbnr/pp2ppp1/2p3bp/8/3P3P/5NN1/PPP2PP1/R1BQKB1R b KQkq - 1 7',
        expected: 'Nd7',
        prompt: 'Desenvolve o cavalo da dama para uma casa sólida.',
        hint: 'O cavalo de b8 salta para d7, atrás do peão de c6.',
        feedback: 'Nd7: o cavalo apoia c5 e e5 e liberta o bispo de c8.',
      },
      {
        id: 'ck-m2-s4',
        fen: 'r2qkbnr/pp1nppp1/2p3bp/7P/3P4/5NN1/PPP2PP1/R1BQKB1R b KQkq - 0 8',
        expected: 'Bh7',
        prompt: 'O peão branco de h5 ataca o bispo de g6. Retira-o para a diagonal que mantém ativa.',
        hint: 'O bispo de g6 recua para h7, protegido pelo peão de h6.',
        feedback: 'Bh7: o bispo fica protegido e continua a pressionar a ala da dama.',
      },
    ],
    quiz: [
      {
        question: 'Para que casa recua o bispo de f5 depois de 5.Ng3?',
        options: ['g6', 'b5', 'h3'],
        answer: 0,
        explanation: 'Bg6 mantém o bispo ativo na diagonal b1-h7 sem ser atacado pelo cavalo.',
      },
      {
        question: 'Porque é útil ...h6 na estrutura do Caro-Kann?',
        options: [
          'Para dar ao bispo a casa h7 e impedir o avanço h5-h6.',
          'Para dar xeque ao rei branco.',
          'Para abrir a coluna h para a torre.',
        ],
        answer: 0,
        explanation: '...h6 cria a casa h7 para o bispo e controla a casa de entrada do peão branco.',
      },
    ],
  },
  {
    id: 'caro-kann-m3',
    number: 3,
    title: 'Avanço 3.e5 e a quebra ...c5',
    summary: 'Contra o avanço 3.e5, o plano é ...Bf5, ...e6 e a quebra ...c5 para atacar o centro branco.',
    side: 'b',
    theory: [
      'Contra 3.e5, as brancas ganham espaço mas deixam o peão de d4 atrás. O plano é atacar a base do centro com ...c5.',
      'Primeiro desenvolve o bispo: ...Bf5, ...e6 e ...c5. A quebra ...c5 obriga as brancas a decidir entre trocar em d5 ou manter a tensão.',
      'Depois de ...cxd4, o cavalo branco de f3 recaptura em d4. Responde com ...Nc6, que ataca d4 outra vez e desenvolve uma peça.',
      'Se as brancas trocarem em d5, ...exd5 mantém um peão sólido em d5 e abre a coluna e para a torre.',
    ],
    theoryBoard: {
      stepId: 'ck-m3-s3',
      caption: 'Contra 3.e5, ...Bf5, ...e6 e ...c5 atacam a base do centro branco.',
      highlight: ['c5', 'd4'],
    },
    steps: [
      {
        id: 'ck-m3-s1',
        fen: 'rnbqkbnr/pp2pppp/2p5/3pP3/3P4/8/PPP2PPP/RNBQKBNR b KQkq - 0 3',
        expected: 'Bf5',
        prompt: 'As brancas avançaram para e5. Desenvolve o bispo de casas claras.',
        hint: 'O bispo de c8 sai para f5 antes de ...e6.',
        feedback: 'Bf5: o bispo sai ativo antes de o peão de e fechar a diagonal.',
      },
      {
        id: 'ck-m3-s2',
        fen: 'rn1qkbnr/pp2pppp/2p5/3pPb2/3P4/5N2/PPP2PPP/RNBQKB1R b KQkq - 2 4',
        expected: 'e6',
        prompt: 'Consolida o centro e prepara a quebra ...c5.',
        hint: 'O peão de e7 avança uma casa.',
        feedback: 'e6: apoia d5 e liberta o bispo de f8.',
      },
      {
        id: 'ck-m3-s3',
        fen: 'rn1qkbnr/pp3ppp/2p1p3/3pPb2/3P4/5N2/PPP1BPPP/RNBQK2R b KQkq - 1 5',
        expected: 'c5',
        prompt: 'Ataca a base do centro branco com a quebra típica.',
        hint: 'O peão de c6 avança duas casas e ataca d4.',
        feedback: '...c5: obriga as brancas a decidir sobre o peão de d4 e abre linhas no centro.',
      },
      {
        id: 'ck-m3-s4',
        fen: 'rn1qkbnr/pp3ppp/4p3/3pPb2/3N4/4B3/PPP1BPPP/RN1QK2R b KQkq - 0 7',
        expected: 'Nc6',
        prompt: 'O cavalo branco recapturou em d4. Ataca-o outra vez com desenvolvimento.',
        hint: 'O cavalo de b8 salta para c6, que ficou livre depois da quebra.',
        feedback: '...Nc6: ataca o cavalo de d4 e desenvolve uma peça com tempo.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a quebra típica contra o avanço 3.e5?',
        options: ['...c5, para atacar a base do centro branco.', '...f5, para atacar logo e4.', '...g5, para atacar o flanco do rei.'],
        answer: 0,
        explanation: '...c5 ataca o peão de d4, que é a base da cadeia de peões das brancas.',
      },
      {
        question: 'Depois de ...cxd4 Nxd4, porque é bom ...Nc6?',
        options: [
          'Porque ataca o cavalo de d4 e desenvolve uma peça ao mesmo tempo.',
          'Porque ameaça xeque-mate em uma jogada.',
          'Porque prende a dama branca em d1.',
        ],
        answer: 0,
        explanation: '...Nc6 ganha tempo sobre o cavalo central e continua o desenvolvimento.',
      },
    ],
  },
  {
    id: 'caro-kann-m4',
    number: 4,
    title: 'Meio-jogo: trocas e planos típicos',
    summary: 'Troca de bispos, desenvolvimento completo e roque. O plano de meio-jogo é atacar o centro com ...c5 ou ...e5.',
    side: 'b',
    theory: [
      'Na variante clássica, as brancas jogam 9.Bd3 e desafiam o teu bispo. Troca com ...Bxd3: não percas tempo, pois a dama branca recaptura em d3.',
      'Depois de 10.Qxd3, joga ...e6. O bispo de f8 fica livre e o rei pode rocar.',
      'Com 11.Bf4 e 12.O-O, as brancas desenvolvem as últimas peças. Desenvolve o cavalo de g8 para f6 e faz o roque com ...Be7 e ...O-O.',
      'No meio-jogo, o teu plano é simples: segura o centro com ...c6 e procura a quebra ...c5 ou ...e5. As trocas de peças aliviam a tua posição.',
    ],
    theoryBoard: {
      stepId: 'ck-m4-s4',
      caption: 'Depois de ...Bxd3 e ...e6, ...Ngf6 e ...Be7 preparam o roque.',
      highlight: ['e7', 'f6', 'd7'],
    },
    steps: [
      {
        id: 'ck-m4-s1',
        fen: 'r2qkbnr/pp1npppb/2p4p/7P/3P4/3B1NN1/PPP2PP1/R1BQK2R b KQkq - 2 9',
        expected: 'Bxd3',
        prompt: 'As brancas desenvolveram o bispo para d3 e desafiam o teu bispo. Troca sem perder tempo.',
        hint: 'O bispo de h7 captura o bispo branco de d3 pela diagonal.',
        feedback: 'Bxd3: troca os bispos de casas claras e tira o defensor da casa e4.',
      },
      {
        id: 'ck-m4-s2',
        fen: 'r2qkbnr/pp1nppp1/2p4p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq - 0 10',
        expected: 'e6',
        prompt: 'As brancas recapturaram com a dama. Liberta o bispo de f8 e prepara o roque.',
        hint: 'O peão de e7 avança uma casa.',
        feedback: 'e6: apoia d5, abre a diagonal do bispo de f8 e prepara ...Be7.',
      },
      {
        id: 'ck-m4-s3',
        fen: 'r2qkbnr/pp1n1pp1/2p1p2p/7P/3P1B2/3Q1NN1/PPP2PP1/R3K2R b KQkq - 1 11',
        expected: 'Ngf6',
        prompt: 'Desenvolve o cavalo do flanco do rei.',
        hint: 'O cavalo de g8 salta para f6, atacando e4 e d5.',
        feedback: 'Ngf6: o cavalo desenvolve-se e controla as casas centrais e4 e d5.',
      },
      {
        id: 'ck-m4-s4',
        fen: 'r2qkb1r/pp1n1pp1/2p1pn1p/7P/3P1B2/3Q1NN1/PPP2PP1/R4RK1 b kq - 3 12',
        expected: 'Be7',
        prompt: 'As brancas rocaram. Desenvolve o bispo de f8 e prepara o teu roque.',
        hint: 'O bispo de f8 vai para e7, na diagonal livre.',
        feedback: 'Be7: o bispo fica ativo e o roque curto está pronto.',
      },
    ],
    quiz: [
      {
        question: 'Na linha clássica do Caro-Kann, porque se troca ...Bxd3 quando as brancas jogam Bd3?',
        options: [
          'Porque é uma troca natural que não perde tempo e remove um defensor de e4.',
          'Porque o bispo branco de d3 ameaça xeque-mate.',
          'Porque obriga as brancas a jogar ...Qxd3.',
        ],
        answer: 0,
        explanation: 'Trocar os bispos de casas claras é a ideia normal da variante clássica e mantém a posição sólida.',
      },
      {
        question: 'Qual é o plano de meio-jogo das pretas no Caro-Kann?',
        options: [
          'Segurar o centro e procurar as quebras ...c5 ou ...e5.',
          'Trocar sempre as damas em e logo.',
          'Avançar todos os peões do flanco do rei.',
        ],
        answer: 0,
        explanation: 'Com uma estrutura sólida, as pretas procuram a quebra central no momento certo.',
      },
    ],
  },
  {
    id: 'caro-kann-m5',
    number: 5,
    title: 'Treino de meio-jogo após o Caro-Kann',
    summary: 'Posições reais do Caro-Kann com as melhores jogadas verificadas pela avaliação do Stockfish.',
    side: 'b',
    theory: [
      'Na variante clássica, depois de ...Bxd3 e Qxd3, as pretas abrem a diagonal do bispo de f8 com ...e6 e preparam o roque curto.',
      'Na variante Karpov, o cavalo de f6 captura em e4 para eliminar o cavalo central branco e manter a estrutura sólida.',
      'Quando as brancas rocam longo, ...Be7 completa o desenvolvimento e prepara o roque curto com segurança.',
      'As jogadas deste módulo foram confirmadas na avaliação da nuvem da Lichess (Stockfish) a partir das posições reais da linha.',
    ],
    theoryBoard: {
      stepId: 'ck-m5-s1',
      caption: 'Depois de ...Bxd3 e Qxd3, ...e6 abre a diagonal do bispo de f8 e prepara o roque.',
      highlight: ['e6', 'f8'],
    },
    steps: [
      {
        id: 'ck-m5-s1',
        fen: 'r2qkbnr/pp1nppp1/2p4p/7P/3P4/3Q1NN1/PPP2PP1/R1B1K2R b KQkq - 0 10',
        expected: 'e6',
        prompt: 'As brancas recapturaram em d3. Abre a diagonal do bispo de f8 e prepara o roque.',
        hint: 'O peão de e7 avança uma casa.',
        feedback: 'e6: liberta o bispo de f8, prepara ...Be7 e ...O-O e mantém o centro sólido.',
      },
      {
        id: 'ck-m5-s2',
        fen: 'r1bqk2r/pp1n1pp1/2pbpn1p/8/3PN3/3B1N2/PPP1QPPP/R1B1K2R b KQkq - 1 9',
        expected: 'Nxe4',
        prompt: 'As brancas jogaram Ne4 e ocuparam o centro. Elimina o cavalo central.',
        hint: 'O cavalo de f6 captura o cavalo branco de e4.',
        feedback: 'Nxe4: remove o cavalo ativo das brancas e mantém a estrutura de peões sólida.',
      },
      {
        id: 'ck-m5-s3',
        fen: 'r3kbnr/ppqn1pp1/2p1p2p/7P/3P4/3Q1NN1/PPPB1PP1/2KR3R b kq - 5 13',
        expected: 'Be7',
        prompt: 'As brancas rocaram longo. Desenvolve o bispo de f8.',
        hint: 'O bispo de f8 vai para e7, na diagonal livre.',
        feedback: 'Be7: o bispo fica ativo, o rei fica pronto para rocar e as peças completam o desenvolvimento.',
      },
    ],
    quiz: [
      {
        question: 'Depois de ...Bxd3 e Qxd3 na Caro-Kann clássica, porque se joga ...e6?',
        options: [
          'Para abrir a diagonal do bispo de f8 e preparar o roque curto.',
          'Para atacar imediatamente a dama branca de d3.',
          'Para impedir o roque das brancas.',
        ],
        answer: 0,
        explanation: '...e6 liberta o bispo de f8 e prepara ...Be7 e ...O-O, mantendo o centro sólido.',
      },
      {
        question: 'Na variante Karpov, o que faz ...Nxe4?',
        options: [
          'Elimina o cavalo central branco e mantém a estrutura sólida.',
          'Ganha a dama branca de e2.',
          'Abre o roque das brancas.',
        ],
        answer: 0,
        explanation: 'A troca do cavalo central reduz a atividade das brancas e mantém a posição preta sólida.',
      },
    ],
  },
];

export const CARO_KANN_LESSONS: Lesson[] = expandLessons(
  [...CARO_KANN_BASE_LESSONS, ...CARO_KANN_EXTRA_LESSONS],
  CARO_KANN_EXPANSIONS,
  CARO_KANN_DEEP_EXPANSIONS,
);

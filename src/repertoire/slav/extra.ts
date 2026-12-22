import { lineSteps, type LessonExpansion } from '../lessonBuilder';
import type { Lesson } from '../types';

/** Novas variantes da Slav Defense, com linhas validadas e continuadas. */
export const SLAV_EXTRA_LESSONS: Lesson[] = [
  {
    id: 'slav-m6',
    number: 6,
    side: 'b',
    title: 'Slav: gambito Geller (5.e4)',
    summary:
      'Contra o gambito Geller, as pretas aceitam o desafio com ...b5, ...e6 e ...Nbd7, devolvendo o peão no momento certo para completar o desenvolvimento.',
    theory: [
      'O gambito Geller surge com 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.e4. As brancas oferecem um peão para ganhar espaço central e recuperar c4 com tempo.',
      'A resposta sólida é 5...b5, que protege o peão de c4 e obriga as brancas a justificar o centro. Com 6.Be2 e6 7.O-O Nbd7 8.a4 b4, as pretas ganham tempo atacando o cavalo de c3.',
      'A linha segue 9.e5 bxc3. As brancas avançam o peão para atacar o cavalo de f6, mas ...bxc3 captura o cavalo de c3 e compensa o peão entregue no gambito.',
      'Se as brancas escolherem 6.e5 Nd5, o cavalo central ocupa d5, bloqueia o peão branco e obriga as brancas a defender o centro. As pretas continuam com ...e6, ...b4 e o desenvolvimento normal.',
      'As pretas devem completar o desenvolvimento e neutralizar a iniciativa branca; a vantagem material só conta se o rei estiver seguro e as peças coordenadas. O plano é rocar curto, trocar peças e usar a coluna b aberta.',
    ],
    keyPoints: [
      '5...b5 protege c4 e obriga as brancas a provar a compensação do gambito.',
      '...e6 e ...Nbd7 desenvolvem sem bloquear o bispo de c8.',
      '...b4 ganha tempo atacando o cavalo de c3.',
      '...bxc3 elimina uma peça central e compensa o peão entregue.',
    ],
    commonMistakes: [
      'Não proteger c4 com ...b5: o peão pode ser recuperado com ganho de tempo.',
      'Abrir o centro antes de terminar o desenvolvimento e dar iniciativa às brancas.',
      'Trocar o bispo de f8 por um cavalo sem ganhar tempo.',
    ],
    theoryBoard: {
      stepId: 'sl-m6-s5',
      caption: '...b5 protege o peão de c4 no gambito Geller.',
      highlight: ['b5', 'c4'],
    },
    steps: lineSteps(
      'sl-m6',
      ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e4', 'b5', 'Be2', 'e6', 'O-O', 'Nbd7', 'a4', 'b4', 'e5', 'bxc3'],
      'b',
      {
        prompt: 'Encontra a jogada principal contra o gambito Geller.',
        notes: [
          'd5: ocupa o centro e disputa a casa d4.',
          'c6: apoia d5 sem fechar a diagonal do bispo de c8.',
          'Nf6: desenvolve o cavalo e controla e4.',
          'dxc4: captura c4 e ganha tempo; obriga as brancas a recuperar o peão.',
          'b5: protege o peão de c4 e desafia a base branca na ala da dama.',
          'e6: controla d5 e f5 e abre a diagonal do bispo de f8.',
          'Nbd7: desenvolve o cavalo de b8 para d7 e controla e5.',
          'b4: avança com tempo e ataca o cavalo de c3.',
          'bxc3: captura o cavalo de c3 e compensa o peão entregue no gambito.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Qual é a ideia de ...b5 no gambito Geller?',
        options: [
          'Proteger o peão de c4 e desafiar o centro branco.',
          'Atacar d4 com o bispo de c8.',
          'Preparar o roque longo.',
        ],
        answer: 0,
        explanation: '...b5 apoia o peão de c4 e obriga as brancas a defender o centro.',
      },
      {
        question: 'O que faz ...b4 depois de a4?',
        options: [
          'Ganha tempo atacando o cavalo de c3.',
          'Protege a dama em d8.',
          'Impede o roque curto das pretas.',
        ],
        answer: 0,
        explanation: 'O peão de b4 ataca c3 e obriga o cavalo branco a decidir.',
      },
      {
        question: 'Qual é o plano das pretas depois de aceitar o gambito?',
        options: [
          'Completar o desenvolvimento, rocar curto e neutralizar a iniciativa branca.',
          'Trocar as damas de imediato e entregar o centro.',
          'Avançar ...g5 antes de rocar.',
        ],
        answer: 0,
        explanation: 'A segurança do rei e a coordenação das peças valem mais do que o peão extra.',
      },
    ],
  },
  {
    id: 'slav-m7',
    number: 7,
    side: 'b',
    title: 'Slav: variante 6.Ne5 (gambito Slav)',
    summary:
      'Com ...Bf5, ...e6 e ...Bb4, as pretas respondem a 6.Ne5 com desenvolvimento rápido, roque curto e a quebra ...c5.',
    theory: [
      'A linha começa com 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 dxc4 5.a4 Bf5. As pretas desenvolvem o bispo antes de ...e6, mantendo a estrutura flexível e controlando e4.',
      'Contra 6.Ne5, a resposta é 6...e6. O peão de e6 controla d5 e f5, abre a diagonal do bispo de f8 e obriga as brancas a decidir como recuperar c4.',
      'Com 7.e3 Bb4 8.Bd2 Nbd7, as pretas pressionam c3 e desenvolvem o cavalo da dama. ...Bb4 obriga Bd2, que coloca o bispo branco numa casa passiva e prepara ...O-O.',
      'Depois de 9.Nxc4 O-O 10.Be2 c5, as pretas completam o desenvolvimento e atacam d4 com a quebra ...c5. As peças ficam ativas e o rei seguro.',
      'Com o centro contestado, as pretas procuram ...cxd4, ...Nd5 e ...Rc8 para disputar a coluna c e neutralizar a iniciativa branca. Evita trocar o bispo de b4 por um cavalo sem ganhar tempo.',
    ],
    keyPoints: [
      '...Bf5 sai antes de ...e6 e controla e4.',
      '...e6 responde a Ne5 e abre o bispo de f8.',
      '...Bb4 pressiona c3 e obriga Bd2.',
      '...Nxc4 e ...c5 atacam d4 e completam o desenvolvimento.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5 e bloquear o bispo de c8.',
      'Permitir que as brancas recuperem c4 sem ...Bb4 ou ...Nbd7 e ganhem tempo.',
      'Abrir o centro com ...c5 antes de rocar e desenvolver o cavalo da dama.',
    ],
    theoryBoard: {
      stepId: 'sl-m7-s5',
      caption: '...Bf5 desenvolve o bispo antes de ...e6 contra 6.Ne5.',
      highlight: ['f5', 'e4'],
    },
    steps: lineSteps(
      'sl-m7',
      ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'Ne5', 'e6', 'e3', 'Bb4', 'Bd2', 'Nbd7', 'Nxc4', 'O-O', 'Be2', 'c5'],
      'b',
      {
        prompt: 'Encontra a jogada principal contra 6.Ne5.',
        notes: [
          'd5: ocupa o centro e disputa d4.',
          'c6: apoia d5 sem fechar a diagonal do bispo de c8.',
          'Nf6: desenvolve o cavalo e controla e4.',
          'dxc4: captura c4 e ganha tempo.',
          'Bf5: desenvolve o bispo de casas claras antes de ...e6 e controla e4.',
          'e6: responde a Ne5, controla d5 e f5 e abre o bispo de f8.',
          'Bb4: pressiona o cavalo de c3 e obriga as brancas a jogar Bd2.',
          'Nbd7: desenvolve o cavalo de b8, apoia e5 e prepara ...O-O.',
          'O-O: põe o rei em segurança e completa o desenvolvimento.',
          'c5: quebra o centro, ataca d4 e abre linhas para as peças pretas.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Porque se joga ...Bf5 antes de ...e6 na Slav?',
        options: [
          'Para desenvolver o bispo de casas claras antes de ficar bloqueado por ...e6.',
          'Para atacar d4 imediatamente com o bispo.',
          'Para impedir 6.Ne5.',
        ],
        answer: 0,
        explanation: 'Com ...e6 primeiro, o bispo de c8 fica sem diagonal e demora a sair.',
      },
      {
        question: 'Qual é a resposta a 6.Ne5?',
        options: [
          '...e6, controlando d5 e f5 e abrindo o bispo de f8.',
          '...Nxe5, abandonando o centro.',
          '...b5, sacrificando o bispo de f5.',
        ],
        answer: 0,
        explanation: '...e6 desafia o cavalo de e5 e abre a diagonal do bispo de f8.',
      },
      {
        question: 'O que procura ...Bb4 depois de e3?',
        options: [
          'Pressionar c3 e obrigar Bd2, ganhando tempo de desenvolvimento.',
          'Trocar as damas e entrar num final.',
          'Impedir o roque curto das pretas.',
        ],
        answer: 0,
        explanation: '...Bb4 ataca o cavalo de c3 e obriga o bispo branco a uma casa passiva.',
      },
    ],
  },
  {
    id: 'slav-m8',
    number: 8,
    side: 'b',
    title: 'Slav lenta: 4.e3 e ...Bf5',
    summary:
      'Contra o desenvolvimento calmo 4.e3, as pretas saem com ...Bf5 antes de ...e6, trocam em d5 e completam o desenvolvimento sem debilidades.',
    theory: [
      'A Slav lenta começa com 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.e3. As brancas adiam Nc3 e preferem uma estrutura sólida com o bispo de f1 livre.',
      '4...Bf5 sai antes de ...e6 e controla e4. Com 5.cxd5 cxd5, as pretas recapturam com o peão de c e mantêm um peão em d5 com estrutura simétrica.',
      'Com 6.Qb3 Qc7 7.Nc3 e6, as pretas colocam a dama em c7, apoiam d5 e abrem a diagonal do bispo de f8. O peão de e6 também controla d5 e f5.',
      'Depois de 8.Nh4 Be4 9.Bd2 h6, o bispo de e4 centraliza-se e ataca g2, enquanto ...h6 controla g5 e impede ideias com Bg5 ou Ng5. As pretas ficam com um jogo cómodo e sem fraquezas.',
      'O plano é rocar curto, desenvolver o cavalo de b8 para d7 e coordenar as torres na coluna c. Evita abrir o centro antes de completar o desenvolvimento e mantém a estrutura de peões firme.',
    ],
    keyPoints: [
      '...Bf5 sai antes de ...e6 e controla e4.',
      '5...cxd5 recaptura com o peão de c e mantém um peão em d5.',
      '6...Qc7 apoia d5 e prepara ...e6 e o roque.',
      '8...Be4 centraliza o bispo e ataca g2; ...h6 controla g5.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5 e bloquear o bispo de c8.',
      'Deixar o peão de d5 sem apoio e permitir cxd5 com ganho de tempo.',
      'Avançar ...h6 cedo demais sem necessidade e enfraquecer a ala do rei.',
    ],
    theoryBoard: {
      stepId: 'sl-m8-s4',
      caption: '...Bf5 sai antes de ...e6 na Slav lenta com 4.e3.',
      highlight: ['f5', 'e4'],
    },
    steps: lineSteps(
      'sl-m8',
      ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'e3', 'Bf5', 'cxd5', 'cxd5', 'Qb3', 'Qc7', 'Nc3', 'e6', 'Nh4', 'Be4', 'Bd2', 'h6'],
      'b',
      {
        prompt: 'Encontra a jogada principal contra a Slav lenta 4.e3.',
        notes: [
          'd5: ocupa o centro e disputa d4.',
          'c6: apoia d5 sem bloquear o bispo de c8.',
          'Nf6: desenvolve o cavalo e controla e4.',
          'Bf5: desenvolve o bispo antes de ...e6 e controla e4.',
          'cxd5: recaptura em d5 com o peão de c, mantendo um peão central e a coluna c aberta.',
          'Qc7: apoia o peão de d5 e prepara ...e6 e o roque curto.',
          'e6: apoia d5 e abre a diagonal do bispo de f8.',
          'Be4: centraliza o bispo em e4 e ataca g2, pressionando a ala do rei.',
          'h6: controla g5 e impede ideias com Bg5 ou Ng5 antes de completar o desenvolvimento.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Porque se joga ...Bf5 antes de ...e6 na Slav lenta?',
        options: [
          'Para desenvolver o bispo sem o bloquear com ...e6.',
          'Para atacar d4 de imediato.',
          'Para impedir Nc3.',
        ],
        answer: 0,
        explanation: 'O bispo de c8 precisa de sair antes de o peão de e ocupar e6.',
      },
      {
        question: 'Depois de 5.cxd5 cxd5, o que conseguem as pretas?',
        options: [
          'Recapturar com o peão de c e manter um peão em d5.',
          'Ganhar um cavalo.',
          'Trocar as damas.',
        ],
        answer: 0,
        explanation: '...cxd5 mantém a simetria e um peão firme no centro.',
      },
      {
        question: 'Qual é o objetivo de ...Be4?',
        options: [
          'Centralizar o bispo e atacar g2.',
          'Proteger o peão de h7.',
          'Preparar o roque longo.',
        ],
        answer: 0,
        explanation: 'O bispo em e4 fica ativo e pressiona g2 na ala do rei.',
      },
    ],
  },
  {
    id: 'slav-m9',
    number: 9,
    side: 'b',
    title: 'Slav de troca com ...Bf5',
    summary:
      'Na Slav de troca, ...Bf5 sai antes de ...e6 e o bispo de f8 procura ...Bb4, neutralizando o centro branco.',
    theory: [
      'A Slav de troca com ...Bf5 começa com 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.cxd5 cxd5 5.Nc3 Nc6 6.Bf4 Bf5. As pretas desenvolvem o bispo de casas claras antes de ...e6 e mantêm a estrutura simétrica.',
      'Com 7.e3 e6 8.Bb5 Bb4, as pretas pressionam o cavalo de c3. O bispo de b4 ataca c3 e obriga as brancas a defender o centro.',
      'Com 9.Bxc6+ bxc6, as brancas trocam o bispo pelo cavalo de c6 e as pretas recapturam com o peão de b. A coluna b fica aberta e a estrutura continua sólida.',
      'Com 10.Ne5 O-O, as pretas completam o roque e preparam ...Be7 e ...Rc8 para disputar a coluna c. O peão de d5 continua a segurar o centro.',
      'O meio-jogo é equilibrado: as pretas procuram trocar peças, manter um peão em d5 e usar a coluna c aberta para contrajogar. Evita debilitar o rei com ...g5 ou ...h5 antes de completar o desenvolvimento.',
    ],
    keyPoints: [
      'Na troca com ...Bf5, o bispo sai antes de ...e6 e controla e4.',
      '...Nc6 e ...Bb4 pressionam o cavalo de c3 e o centro branco.',
      'Depois de Bxc6+, ...bxc6 abre a coluna b e mantém a estrutura sólida.',
      'O plano é rocar curto, manter d5 e disputar a coluna c com as torres.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5 e bloquear o bispo de c8.',
      'Deixar o cavalo de c3 instalado sem contestação.',
      'Trocar o bispo de f5 por um cavalo sem ganhar uma casa central.',
    ],
    theoryBoard: {
      stepId: 'sl-m9-s8',
      caption: '...Bb4 pressiona c3 na Slav de troca com ...Bf5.',
      highlight: ['b4', 'c3'],
    },
    steps: lineSteps(
      'sl-m9',
      ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6', 'Bf4', 'Bf5', 'e3', 'e6', 'Bb5', 'Bb4', 'Bxc6+', 'bxc6', 'Ne5', 'O-O'],
      'b',
      {
        prompt: 'Encontra a jogada principal da Slav de troca com ...Bf5.',
        notes: [
          'd5: ocupa o centro e disputa d4.',
          'c6: apoia d5 sem bloquear o bispo de c8.',
          'Nf6: desenvolve o cavalo e controla e4.',
          'cxd5: recaptura em d5 com o peão de c e mantém a estrutura simétrica.',
          'Nc6: desenvolve o cavalo para c6 e controla d4 e e5.',
          'Bf5: desenvolve o bispo de casas claras antes de ...e6 e controla e4.',
          'e6: abre a diagonal do bispo de f8 e prepara ...Bb4 ou ...Bd6 e o roque.',
          'Bb4: pressiona o cavalo de c3 e aproveita a diagonal para perturbar o centro.',
          'bxc6: o peão de b recaptura o bispo e mantém a coluna b aberta.',
          'O-O: põe o rei em segurança e prepara ...Be7 e ...Rc8 para disputar a coluna c.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Na Slav de troca com ...Bf5, porque o bispo sai antes de ...e6?',
        options: [
          'Para desenvolver o bispo de casas claras sem ficar bloqueado.',
          'Para atacar d4 com o bispo imediatamente.',
          'Para impedir o roque curto das brancas.',
        ],
        answer: 0,
        explanation: 'O bispo de c8 precisa de sair antes de ...e6 fechar a diagonal.',
      },
      {
        question: 'O que procura ...Bb4 depois de Bb5?',
        options: [
          'Pressionar o cavalo de c3 e perturbar o centro branco.',
          'Trocar as damas de imediato.',
          'Preparar ...g5 contra o rei.',
        ],
        answer: 0,
        explanation: '...Bb4 ataca c3 e obriga as brancas a defender o cavalo e o centro.',
      },
      {
        question: 'Depois de 9.Bxc6+ bxc6, qual é o plano das pretas?',
        options: [
          'Roque curto, manter d5 e disputar a coluna c com as torres.',
          'Avançar ...h5 e ...g5 para atacar o rei.',
          'Entregar o peão de d5 para abrir linhas.',
        ],
        answer: 0,
        explanation: 'As pretas mantêm a estrutura sólida e usam a coluna b/c para contrajogar.',
      },
    ],
  },
];

/** Continuações extra para os módulos existentes da Slav Defense. */
export const SLAV_DEEP_EXPANSIONS: Record<string, LessonExpansion> = {
  'slav-m1': {
    steps: lineSteps('sl-m1', ['e4', 'Bg4', 'e5', 'Bc7', 'exf6', 'Qxf6', 'Bb3', 'Bxf3'], 'b', {
      startFen: 'rn1q1rk1/pp3ppp/2pbpn2/5b2/2BP4/2N1PN2/PP2QPPP/R1B2RK1 w - - 4 9',
      prompt: 'Continua a estrutura da Slav: encontra a jogada principal.',
      theme: 'Mantém a solidez e completa o desenvolvimento.',
      firstStepNumber: 9,
    }),
  },
  'slav-m2': {
    steps: lineSteps('sl-m2', ['cxb4', 'Bd3', 'Qd1', 'Bxf1', 'Qxf1', 'Qb6'], 'b', {
      startFen: 'r2q1rk1/pp3ppp/2p1p1b1/4P3/Pb6/1BP1P3/4QPPP/R1B2RK1 w - - 1 14',
      prompt: 'Continua o desenvolvimento da Slav: encontra a jogada principal.',
      theme: 'Pressiona o centro e coordena as peças.',
      firstStepNumber: 10,
    }),
  },
  'slav-m3': {
    steps: lineSteps('sl-m3', ['g5', 'Be7', 'Qf3', 'Rc8', 'Bd2', 'Qb6', 'Rb1', 'a6'], 'b', {
      startFen: 'r2qkb1r/pp1n1pp1/2n1p1p1/3p4/3P2PP/2N1P3/PP3P2/R1BQKB1R w KQkq - 1 11',
      prompt: 'Continua a Slav de troca: encontra a jogada principal.',
      theme: 'Mantém a estrutura sólida e prepara a quebra ...e5.',
      firstStepNumber: 9,
    }),
  },
  'slav-m4': {
    steps: lineSteps('sl-m4', ['a3', 'Bxg3', 'hxg3', 'h6', 'Rh4', 'Re8'], 'b', {
      startFen: 'r2q1rk1/pb3ppp/1pnbpn2/3p4/3P4/2NBPNB1/PP2QPPP/R3K2R w KQ - 2 11',
      prompt: 'Continua a linha principal da Slav: encontra a jogada principal.',
      theme: 'Segura o centro e prepara o roque.',
      firstStepNumber: 10,
    }),
  },
};

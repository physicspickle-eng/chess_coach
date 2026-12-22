import { lineSteps, type LessonExpansion } from '../lessonBuilder';
import type { Lesson } from '../types';

/** Novas variantes do Caro-Kann, com linhas validadas e continuadas. */
export const CARO_KANN_EXTRA_LESSONS: Lesson[] = [
  {
    id: 'caro-kann-m6',
    number: 6,
    side: 'b',
    title: 'Caro-Kann: variante Karpov (...Nd7)',
    summary:
      'O cavalo vai para d7, o bispo de f8 sai para d6 e as pretas trocam em e4 para chegar a um meio-jogo sólido.',
    theory: [
      'A variante Karpov começa com 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7. O cavalo de b8 desenvolve-se sem tapar o bispo de c8 e prepara ...Ngf6 para desafiar o cavalo branco.',
      'Depois de 5.Ng5 Ngf6 6.Bd3 e6 7.N1f3 Bd6, as pretas colocam o bispo de f8 na diagonal ativa d6-h2 sem bloquear o peão de e. O movimento ...h6 ataca o cavalo de g5 e ganha tempo.',
      'A troca de cavalos em e4, com ...h6 seguido de ...Nxe4 e Qxe4, elimina o cavalo ativo das brancas e prepara ...Qc7. As pretas ficam com uma posição compacta e sem debilidades fortes.',
            'No meio-jogo, o plano é rocar curto, colocar a dama em c7 e atacar d4 com a quebra ...c5. O bispo de d6 fica ativo, o cavalo de d7 controla c5 e e5, e a dama em c7 prepara ...O-O e a expansão central.',
      'Evita trocar o bispo de d6 sem razão e não deixes o peão branco de d4 ficar sem alvo: ...c5 deve ser preparado com ...Qc7 e ...O-O. A solidez da Karpov está na ordem: desenvolver, rocar e só depois abrir o centro.',
    ],
    keyPoints: [
      '...Nd7 desenvolve o cavalo sem bloquear o bispo de c8 e prepara ...Ngf6.',
      '...Bd6 coloca o bispo na diagonal d6-h2 e ajuda a controlar e5.',
      '...h6 expulsa o cavalo de g5 e prepara a troca ...Nxe4.',
      'Com ...Qc7, ...O-O e ...c5, as pretas atacam d4 e completam o desenvolvimento.',
    ],
    commonMistakes: [
      'Trocar o bispo de d6 por um cavalo sem ganhar uma casa central.',
      'Deixar o cavalo de g5 instalado em g5 sem ...h6.',
      'Abrir o centro com ...c5 antes de rocar e desenvolver o bispo de c8.',
    ],
    theoryBoard: {
      stepId: 'ck-m6-s6',
      caption: '...e6 abre o bispo de f8 e consolida o centro na variante Karpov.',
      highlight: ['e6', 'd7'],
    },
    steps: lineSteps(
      'ck-m6',
      ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Ng5', 'Ngf6', 'Bd3', 'e6', 'N1f3', 'Bd6', 'Qe2', 'h6', 'Ne4', 'Nxe4', 'Qxe4', 'Qc7'],
      'b',
      {
        prompt: 'Encontra a jogada principal da variante Karpov.',
        notes: [
          'c6: apoia ...d5 e mantém a diagonal do bispo de c8 aberta.',
          'd5: disputa o centro e desafia e4.',
          'dxe4: troca o peão central e liberta d5 para as peças.',
          'Nd7: desenvolve o cavalo sem bloquear o bispo de c8 e prepara ...Ngf6.',
          'Ngf6: desenvolve o cavalo do rei e disputa as casas centrais.',
          'e6: abre a diagonal do bispo de f8 e consolida o centro.',
          'Bd6: coloca o bispo na diagonal ativa d6-h2 e prepara o roque.',
          'h6: ataca o cavalo de g5 e ganha tempo para completar o desenvolvimento.',
          'Nxe4: captura o cavalo central e obriga a dama branca a recapturar em e4.',
          'Qc7: prepara o roque curto e a quebra ...c5 contra o peão de d4.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Qual é a ideia de ...Nd7 na variante Karpov?',
        options: [
          'Desenvolver o cavalo sem bloquear o bispo de c8 e preparar ...Ngf6.',
          'Atacar d4 imediatamente com a dama.',
          'Impedir o roque curto das brancas.',
        ],
        answer: 0,
        explanation: '...Nd7 desenvolve o cavalo de b8 e mantém a diagonal do bispo de c8 livre.',
      },
      {
        question: 'Porque se joga ...h6 depois de ...Bd6 e Qe2?',
        options: [
          'Para expulsar o cavalo de g5 e ganhar tempo.',
          'Para dar casa ao rei em h7 e rocar longo.',
          'Para atacar o peão de h2.',
        ],
        answer: 0,
        explanation: 'O peão de h6 ataca o cavalo de g5 e obriga-o a recuar para e4.',
      },
      {
        question: 'Qual é o plano de meio-jogo típico da Karpov?',
        options: [
          'Roque curto, ...Qc7 e ...c5 contra d4.',
          'Avançar ...g5 antes de desenvolver as peças.',
          'Trocar as damas de imediato com ...Qa5.',
        ],
        answer: 0,
        explanation: 'As pretas desenvolvem, rocam e só depois atacam o centro com ...c5.',
      },
    ],
  },
  {
    id: 'caro-kann-m7',
    number: 7,
    side: 'b',
    title: 'Caro-Kann: variante da troca e Panov-Botvinnik',
    summary:
      'Depois de ...cxd5, o plano é desenvolver com ...Nf6, ...e6, ...Bb4 e ...Nc6, pressionando o centro branco.',
    theory: [
      'A variante da troca começa com 3.exd5 cxd5. As pretas recapturam com o peão de c, mantêm um peão em d5 e aceitam uma estrutura simétrica com a coluna c aberta.',
      'Com 4.c4 Nf6 5.Nc3 e6 6.Nf3 Bb4, as pretas desenvolvem o bispo com pressão sobre c3 e preparam ...Nc6 e ...O-O. A ideia é atacar d4 e obrigar as brancas a decidir no centro.',
      'Depois de 7.cxd5 Nxd5 8.Qc2 Nc6 9.Bd3 Ba5 10.Be4 Nxd4, o cavalo de c6 elimina o peão de d4. A posição fica equilibrada, com as pretas a completar o desenvolvimento com ...O-O e ...Bg4 ou ...Be6.',
      'No Panov-Botvinnik, as brancas jogam c4 para ganhar espaço e atacar d5. As pretas respondem com ...Nf6, ...e6, ...Bb4 e ...Nc6, pressionando d4 e c3; se as brancas trocarem em d5, o cavalo recaptura em d5 e fica centralizado.',
      'Cuidado com a fraqueza de d4 e com o cavalo de c3: ...Bb4 pressiona c3, mas o bispo não deve ficar preso. Se as brancas jogarem a3, recua para a5 ou e7. A prioridade é o roque curto e a coordenação das torres.',
    ],
    keyPoints: [
      'Na troca, ...cxd5 recaptura com o peão de c e mantém um peão em d5.',
      '...Bb4 pressiona c3 e disputa o controle de d4.',
      'Se as brancas trocarem em d5, ...Nxd5 centraliza o cavalo e ataca c3.',
      '...Nc6 e ...O-O completam o desenvolvimento antes de abrir o centro.',
    ],
    commonMistakes: [
      'Recapturar em d5 com a dama e perder tempo de desenvolvimento.',
      'Deixar o bispo de b4 preso depois de a3 sem casa de recuo.',
      'Avançar ...e5 cedo e enfraquecer d5 sem necessidade.',
    ],
    theoryBoard: {
      stepId: 'ck-m7-s6',
      caption: '...Bb4 pressiona o cavalo de c3 na variante Panov.',
      highlight: ['b4', 'c3'],
    },
    steps: lineSteps(
      'ck-m7',
      ['e4', 'c6', 'd4', 'd5', 'exd5', 'cxd5', 'c4', 'Nf6', 'Nc3', 'e6', 'Nf3', 'Bb4', 'cxd5', 'Nxd5', 'Qc2', 'Nc6', 'Bd3', 'Ba5', 'Be4', 'Nxd4'],
      'b',
      {
        prompt: 'Encontra a jogada principal da variante Panov e da troca.',
        notes: [
          'c6: prepara ...d5 com apoio do peão.',
          'd5: ocupa o centro e desafia e4.',
          'cxd5: recaptura com o peão de c, mantém um peão em d5 e abre a coluna c.',
          'Nf6: desenvolve o cavalo e controla e4 e g4.',
          'e6: apoia d5 e abre a diagonal do bispo de f8.',
          'Bb4: pressiona o cavalo de c3 e disputa o controle do centro.',
          'Nxd5: recaptura com o cavalo, centraliza-o e ataca o cavalo de c3.',
          'Nc6: desenvolve o cavalo de b8 para c6 e reforça a pressão sobre d4.',
          'Ba5: recua o bispo para a5 e mantém a pressão sobre o cavalo de c3.',
          'Nxd4: o cavalo de c6 captura o peão de d4 e elimina a base do centro branco.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Depois de 3.exd5 cxd5, como recapturam as pretas?',
        options: [
          'Com o peão de c, mantendo um peão em d5.',
          'Com a dama, atacando d4.',
          'Com o cavalo, abandonando o centro.',
        ],
        answer: 0,
        explanation: '...cxd5 mantém a simetria e um peão firme em d5.',
      },
      {
        question: 'Qual é o objetivo de ...Bb4 na Panov?',
        options: [
          'Pressionar c3 e disputar o controle do centro.',
          'Atacar h2 e ameaçar mate.',
          'Preparar ...g5 contra o rei.',
        ],
        answer: 0,
        explanation: 'O bispo de b4 ataca o cavalo de c3 e ajuda a controlar d4.',
      },
      {
        question: 'O que faz ...Nxd4 na linha principal?',
        options: [
          'Captura o peão central de d4 e elimina a base branca do centro.',
          'Troca as damas e entra num final.',
          'Protege o peão de c6.',
        ],
        answer: 0,
        explanation: 'O cavalo de c6 captura d4, o peão que sustenta o centro branco.',
      },
    ],
  },
  {
    id: 'caro-kann-m8',
    number: 8,
    side: 'b',
    title: 'Caro-Kann: variante Fantasia (3.f3)',
    summary:
      'Contra 3.f3, as pretas jogam ...dxe4, ...e5 e ...exd4, aproveitando o centro branco adiantado e desenvolvendo com ...Nd7 e ...Ngf6.',
    theory: [
      'A variante Fantasia começa com 1.e4 c6 2.d4 d5 3.f3. As brancas reforçam e4 e preparam um centro amplo com fxe4, mas gastam tempo e enfraquecem ligeiramente a ala do rei.',
      'As pretas respondem com 3...dxe4 4.fxe4 e5. O contra-ataque central com ...e5 desafia d4 e obriga as brancas a decidir: defender o peão, avançar ou capturar.',
      'Depois de 5.Nf3 exd4 6.Bc4 Nd7, as pretas capturam o peão de d4, desenvolvem o cavalo para d7 e preparam ...Ngf6. O peão branco de e4 fica isolado e pode tornar-se um alvo.',
      'Com 7.O-O Ngf6 8.e5 Nd5 9.Bg5 Qb6, as pretas bloqueiam o avanço branco com o cavalo em d5, atacam b2 com a dama e desenvolvem o resto das peças. O cavalo de d5 controla c3 e f4, dificultando a coordenação branca.',
      'O plano é rocar curto, trocar peças para neutralizar o peão de e5 e usar a coluna d ou c para contrajogar. Evita abrir o centro antes de terminar o desenvolvimento: a vantagem branca de espaço só é perigosa se as peças pretas ficarem passivas.',
    ],
    keyPoints: [
      'Contra 3.f3, ...dxe4 e ...e5 atacam o centro branco.',
      '...exd4 deixa o peão branco de e4 isolado.',
      '...Nd5 bloqueia a expansão e controla c3 e f4.',
      '...Qb6 ataca b2 e obriga as brancas a defender.',
    ],
    commonMistakes: [
      'Aceitar o peão com ...dxe4 e não seguir com ...e5, deixando as brancas desenvolver sem pressão.',
      'Deixar o cavalo de d5 ser expulso sem ganhar tempo com ...Qb6 ou ...Be6.',
      'Avançar peões na ala do rei antes de rocar.',
    ],
    theoryBoard: {
      stepId: 'ck-m8-s4',
      caption: 'Contra 3.f3, ...e5 ataca o centro branco.',
      highlight: ['e5', 'd4'],
    },
    steps: lineSteps(
      'ck-m8',
      ['e4', 'c6', 'd4', 'd5', 'f3', 'dxe4', 'fxe4', 'e5', 'Nf3', 'exd4', 'Bc4', 'Nd7', 'O-O', 'Ngf6', 'e5', 'Nd5', 'Bg5', 'Qb6'],
      'b',
      {
        prompt: 'Encontra a jogada principal contra a variante Fantasia.',
        notes: [
          'c6: prepara ...d5 com apoio do peão.',
          'd5: disputa o centro e provoca a decisão das brancas.',
          'dxe4: aceita o peão oferecido e abre a coluna d.',
          'e5: contra-ataca o centro e desafia o peão de d4.',
          'exd4: captura d4 e deixa o peão branco de e4 isolado.',
          'Nd7: desenvolve o cavalo para d7 e prepara ...Ngf6.',
          'Ngf6: desenvolve o outro cavalo e ataca o peão de e4.',
          'Nd5: o cavalo centraliza-se em d5, controla c3 e f4 e trava a expansão branca.',
          'Qb6: a dama ataca b2, pressiona o centro e prepara o desenvolvimento do bispo de c8.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Como respondem as pretas a 3.f3 na variante Fantasia?',
        options: [
          '...dxe4 e ...e5, atacando o centro.',
          '...g6 e ...Bg7, ignorando o centro.',
          '...e6 e ...Bb4+, aceitando o peão.',
        ],
        answer: 0,
        explanation: '...dxe4 e ...e5 desafiam o centro branco antes que as brancas o consolidem.',
      },
      {
        question: 'O que faz ...exd4 depois de 4...e5?',
        options: [
          'Captura d4 e deixa o peão de e4 isolado.',
          'Troca as damas e simplifica.',
          'Abre caminho para o roque longo das pretas.',
        ],
        answer: 0,
        explanation: '...exd4 elimina o peão central de d4 e deixa o peão de e4 sem apoio.',
      },
      {
        question: 'Porque ...Nd5 é importante contra o avanço e5?',
        options: [
          'Centraliza o cavalo, controla c3 e f4 e dificulta a coordenação branca.',
          'Liberta a casa d7 para a dama.',
          'Prepara o roque longo.',
        ],
        answer: 0,
        explanation: 'O cavalo em d5 controla casas centrais e obriga as brancas a defender as suas peças.',
      },
    ],
  },
  {
    id: 'caro-kann-m9',
    number: 9,
    side: 'b',
    title: 'Caro-Kann: variante dos dois cavalos (2.Nc3 e 3.Nf3)',
    summary:
      'Com ...d5, ...dxe4 e ...Bf5, as pretas respondem ao desenvolvimento rápido dos dois cavalos e procuram ...Bg4, ...e6 e ...Nd7.',
    theory: [
      'A variante dos dois cavalos aparece com 1.e4 c6 2.Nc3 d5 3.Nf3. As brancas desenvolvem os dois cavalos antes de d4, e as pretas respondem com ...dxe4 e ...Bf5.',
      'Depois de 4.Nxe4 Bf5 5.Ng3 Bg4, as pretas atacam o cavalo de f3 e o peão de e2, ganhando tempo para completar o desenvolvimento.',
      'Com 6.h3 Bxf3 7.Qxf3 Nd7, as pretas trocam o bispo de casas claras pelo cavalo de f3 e obrigam a dama branca a recapturar em f3. O cavalo de d7 prepara ...Ndf6 e o resto do desenvolvimento.',
      'Com 8.Be2 Ndf6 9.a4 h5, as pretas levam o cavalo de d7 para f6, disputam e4 e g4 e ganham espaço com ...h5. A seguir vêm ...e6, ...Be7 e ...O-O.',
      'O plano é rocar curto, simplificar e usar a estrutura sólida com o peão de c6 para conter o centro branco. Depois do roque, as pretas procuram ...e6, ...Be7 e a quebra ...c5 ou ...e5 conforme a estrutura branca.',
    ],
    keyPoints: [
      'Contra 2.Nc3 e 3.Nf3, ...dxe4 e ...Bf5 desenvolvem com tempo.',
      '...Bg4 ataca o cavalo de f3 e o peão de e2.',
      '...Bxf3 troca o bispo pelo cavalo e obriga Qxf3.',
      '...Nd7 e ...Ndf6 completam o desenvolvimento; ...h5 ganha espaço e controla g4.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5 e bloquear o bispo de c8.',
      'Deixar o cavalo de f3 estabilizar-se em f3 sem contestação.',
      'Avançar ...h5 sem preparar o roque e enfraquecer g5.',
    ],
    theoryBoard: {
      stepId: 'ck-m9-s5',
      caption: '...Bg4 ataca o cavalo de f3 na variante dos dois cavalos.',
      highlight: ['g4', 'f3'],
    },
    steps: lineSteps(
      'ck-m9',
      ['e4', 'c6', 'Nc3', 'd5', 'Nf3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'Nd7', 'Be2', 'Ndf6', 'a4', 'h5'],
      'b',
      {
        prompt: 'Encontra a jogada principal da variante dos dois cavalos.',
        notes: [
          'c6: prepara ...d5 com apoio do peão.',
          'd5: disputa o centro e desafia e4.',
          'dxe4: troca os peões centrais e liberta d5 para as peças.',
          'Bf5: desenvolve o bispo de casas claras antes de ...e6 e controla e4.',
          'Bg4: ataca o cavalo de f3 e o peão de e2, ganhando tempo.',
          'Bxf3: troca o bispo pelo cavalo de f3 e obriga a dama a recapturar em f3.',
          'Nd7: desenvolve o cavalo de b8 e prepara ...Ndf6.',
          'Ndf6: leva o cavalo de d7 para f6, disputa e4 e g4 e prepara ...e6 e ...Be7.',
          'h5: ganha espaço na ala do rei, controla g4 e limita a expansão branca.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Como respondem as pretas a 2.Nc3 d5 3.Nf3?',
        options: [
          '...dxe4 e ...Bf5, desenvolvendo o bispo ativo.',
          '...d4, fechando o centro.',
          '...e5, sacrificando o peão de d5.',
        ],
        answer: 0,
        explanation: '...dxe4 elimina o peão central e ...Bf5 desenvolve o bispo antes de ...e6.',
      },
      {
        question: 'Qual é o objetivo de ...Bg4?',
        options: [
          'Atacar o cavalo de f3 e o peão de e2, ganhando tempo.',
          'Trocar a dama branca imediatamente.',
          'Impedir o roque curto das brancas.',
        ],
        answer: 0,
        explanation: 'O bispo de g4 pressiona f3 e e2 e obriga as brancas a decidir.',
      },
      {
        question: 'O que procura ...h5?',
        options: [
          'Ganhar espaço, controlar g4 e limitar a expansão branca.',
          'Trocar o peão de h por um cavalo.',
          'Preparar o roque longo.',
        ],
        answer: 0,
        explanation: '...h5 dá espaço na ala do rei e controla a casa g4.',
      },
    ],
  },
];

/** Continuações extra para os módulos existentes do Caro-Kann. */
export const CARO_KANN_DEEP_EXPANSIONS: Record<string, LessonExpansion> = {
  'caro-kann-m1': {
    steps: lineSteps('ck-m1', ['Bd2', 'Bb4'], 'b', {
      startFen: 'r3kbnr/pp1n1pp1/2p1p2p/q6P/3P1B2/3Q1NN1/PPP2PP1/R3K2R w KQkq - 2 12',
      prompt: 'Continua a Caro-Kann clássica: encontra a jogada principal.',
      theme: 'Conclui o desenvolvimento e prepara o meio-jogo.',
      firstStepNumber: 12,
    }),
  },
  'caro-kann-m2': {
    steps: lineSteps('ck-m2', ['Kb1', 'Be7', 'Ne4', 'O-O-O', 'c4', 'Nxe4'], 'b', {
      startFen: 'r3kb1r/ppqn1pp1/2p1pn1p/7P/3P4/3Q1NN1/PPPB1PP1/2KR3R w kq - 6 14',
      prompt: 'Continua a estrutura do bispo de casas claras: encontra a jogada principal.',
      theme: 'Protege o rei e mantém o bispo ativo.',
      firstStepNumber: 10,
    }),
  },
  'caro-kann-m3': {
    steps: lineSteps('ck-m3', ['Nd2', 'O-O', 'Nb3', 'Nb4', 'Qd2', 'd3', 'Bxc5', 'Nxc2+'], 'b', {
      startFen: 'r2qk2r/pp2nppp/2n5/2b1Pp2/3p1P2/3Q4/PPP1BBPP/RN2K2R w KQkq - 4 12',
      prompt: 'Continua contra o avanço 3.e5: encontra a jogada principal.',
      theme: 'Ataca o centro branco com peças e peões.',
      firstStepNumber: 9,
    }),
  },
  'caro-kann-m4': {
    steps: lineSteps('ck-m4', ['b4', 'axb3', 'Rxb3', 'Qa6', 'a4', 'c5'], 'b', {
      startFen: 'r2r2k1/1p1nbpp1/1qp1pn1p/4N2P/p1PP1B2/6N1/PP2QPP1/1R1R2K1 w - - 2 18',
      prompt: 'Continua o plano de meio-jogo: encontra a jogada principal.',
      theme: 'Disputa linhas abertas e melhora a posição das peças.',
      firstStepNumber: 10,
    }),
  },
};

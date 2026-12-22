import { lineSteps, type LessonExpansion } from '../lessonBuilder';
import type { Lesson } from '../types';

/** Novas variantes do London System, com linhas validadas e continuadas. */
export const LONDON_EXTRA_LESSONS: Lesson[] = [
  {
    id: 'london-m10',
    number: 10,
    side: 'w',
    title: 'London contra ...Qb6: pressão em d4 e ...c5',
    summary:
      'Como responder ao ataque ...Qb6 contra d4 com Qb3, trocas favoráveis e desenvolvimento completo antes da quebra central.',
    theory: [
      'A sequência 1.d4 d5 2.Bf4 Nf6 3.e3 c5 4.c3 Qb6 aparece quando as pretas atacam d4 e b2 com a dama antes de completar o desenvolvimento. A dama de b6 fica exposta na coluna b e convida as brancas a ganhar tempo com Qb3 ou Qc1.',
      'Com 5.Qb3, as brancas desafiam a dama de b6. Se as pretas responderem ...e6 e aceitarem a troca, 6.Qxb6 axb6 deixa o peão de b6 atrasado e vulnerável ao bispo de f4, que pode chegar a c7 e capturar em b6.',
      'A troca de damas não tira dinamismo ao London: Nd2, Bc7 e Bxb6 eliminam o peão de b6, enquanto o peão de c3 continua a segurar d4. Se as pretas evitarem a troca com ...c4, as brancas recuam a dama para c2 e mantêm o triângulo central.',
      'Contra ...c4, Qc2 é a casa natural: a dama sai da coluna b e o peão de c3 fica pronto para apoiar a expansão central. O bispo de f4 continua ativo e o desenvolvimento segue com Nbd2, e3 e Bd3.',
      'O plano de meio-jogo é abrir o centro com e4 no momento certo, depois de completar o desenvolvimento e neutralizar a dama preta. Não se deve avançar e4 enquanto o bispo de f1 e o cavalo de b1 não estiverem em jogo; a quebra central só funciona quando todas as peças estão prontas.',
    ],
    keyPoints: [
      'Qb3 desafia a dama de b6 e força a troca ou o avanço ...c4.',
      'Se as pretas aceitarem a troca em b6, o peão de b6 fica vulnerável a Bc7 e Bxb6.',
      'Contra ...c4, recua a dama para c2 e mantém o centro d4-c3-e3.',
      'Prepara e4 só depois de desenvolver o bispo de f1 e o cavalo de b1.',
    ],
    commonMistakes: [
      'Ignorar ...Qb6 e deixar d4 e b2 sem resposta: a pressão das pretas cresce.',
      'Jogar Qb3 sem proteger primeiro o peão de d4 com c3 e e3.',
      'Avançar e4 antes de completar o desenvolvimento e abrir o centro para a dama preta.',
    ],
    theoryBoard: {
      stepId: 'm10-s5',
      caption: 'Qb3 desafia a dama preta em b6 e prepara a troca de damas.',
      highlight: ['b3', 'b6'],
    },
    steps: lineSteps(
      'm10',
      ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'c5', 'c3', 'Qb6', 'Qb3', 'e6', 'Qxb6', 'axb6', 'Nd2', 'Bd7', 'Bc7', 'c4', 'Bxb6', 'Bd6', 'e4'],
      'w',
      {
        prompt: 'Encontra a jogada principal do London contra ...Qb6.',
        notes: [
          'd4: ocupa o centro e abre a diagonal do bispo de c1.',
          'Bf4: desenvolve o bispo antes de e3 para não o bloquear.',
          'e3: protege d4 e prepara Bd3.',
          'c3: reforça d4 e liberta a casa d2 para o cavalo da dama.',
          'Qb3: desafia a dama de b6 e obriga as pretas a decidir.',
          'Qxb6: troca as damas e deixa o peão de b6 como alvo do bispo.',
          'Nd2: desenvolve o cavalo e prepara o ataque ao peão de b6.',
          'Bc7: ataca b6 e obriga as pretas a defender o peão atrasado.',
          'Bxb6: captura o peão de b6 e elimina uma debilidade permanente.',
          'e4: quebra o centro com as peças desenvolvidas e ganha espaço.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Qual é a ideia principal de 5.Qb3 contra ...Qb6?',
        options: [
          'Desafiar a dama de b6 e forçar a troca ou o avanço ...c4.',
          'Atacar f7 diretamente com a dama.',
          'Impedir o desenvolvimento do bispo de c8.',
        ],
        answer: 0,
        explanation: 'Qb3 ataca a dama de b6 na coluna b e obriga as pretas a responder.',
      },
      {
        question: 'Depois de 5.Qb3 e 6.Qxb6 axb6, qual é o plano das brancas?',
        options: [
          'Atacar o peão de b6 com Bc7 e Bxb6.',
          'Trocar o peão de d4 por ...cxd4.',
          'Avançar h4 para atacar g5.',
        ],
        answer: 0,
        explanation: 'O peão de b6 fica atrasado e o bispo de f4 pode chegar a c7 para o capturar.',
      },
      {
        question: 'Se as pretas jogarem ...c4 contra Qb3, para onde deve recuar a dama?',
        options: ['c2', 'd1', 'a4'],
        answer: 0,
        explanation: 'Qc2 sai da coluna b e mantém a dama a apoiar o centro.',
      },
    ],
  },
  {
    id: 'london-m11',
    number: 11,
    side: 'w',
    title: 'London contra ...b6 e ...Bb7: sistema da dama indiana',
    summary:
      'London contra o fianchetto da ala da dama: desenvolvimento com Bd3, c4 e Bg5 para disputar o centro antes de ...c5.',
    theory: [
      'Quando as pretas jogam ...b6 e ...Bb7, o bispo de b7 pressiona a diagonal longa e olha para e4. O London responde com desenvolvimento natural: Bf4, e3, Nf3 e Bd3, apontando o bispo para h7.',
      'A expansão c4 vem antes de ...c5: as brancas ganham espaço no centro e limitam ...d5. Se as pretas jogarem ...c5, o peão de d4 fica fixo e o bispo de b7 perde parte da sua influência sobre e4.',
      'Contra ...Nh5, o bispo de f4 não deve recuar sem critério. Bg5 mantém a peça ativa, pressiona o cavalo de f6 e obriga as pretas a jogar ...Be7, depois do que Bxe7 simplifica a posição e evita fraquezas na ala do rei.',
      'Com os bispos de casas escuras trocados, Nc3 e O-O completam o desenvolvimento. O plano típico é Ne5, Qd2 ou Qe2 e a quebra central e4, aproveitando o cavalo de f3 e a torre de d1/f1.',
      'Evita avançar c4 se o peão de d4 não estiver protegido. A ordem correta é c3 ou e3 primeiro, c4 só quando o centro aguenta a resposta ...c5 ou ...d5. O objetivo é manter o bispo de b7 passivo, não abrir linhas para ele.',
    ],
    keyPoints: [
      'Contra ...b6 e ...Bb7, desenvolve com Bf4, e3, Nf3 e Bd3 antes de expandir.',
      'c4 ganha espaço e limita ...d5 quando d4 está bem protegido.',
      'Contra ...Nh5, Bg5 obriga ...Be7 e permite trocar os bispos de casas escuras.',
      'Depois de Nc3 e O-O, o plano é Ne5 e a quebra central e4.',
    ],
    commonMistakes: [
      'Avançar c4 sem proteger d4 e permitir ...c5 com ganho de tempo.',
      'Recuar o bispo de f4 para g3 sem necessidade e perder a pressão sobre d6 e c7.',
      'Trocar o cavalo de f3 por um bispo de b7 que está passivo.',
    ],
    theoryBoard: {
      stepId: 'm11-s5',
      caption: 'Bd3 aponta para h7 e prepara c4 contra o bispo de b7.',
      highlight: ['d3', 'h7'],
    },
    steps: lineSteps(
      'm11',
      ['d4', 'Nf6', 'Bf4', 'e6', 'e3', 'b6', 'Nf3', 'Bb7', 'Bd3', 'c5', 'c4', 'Nh5', 'Bg5', 'Be7', 'Bxe7', 'Qxe7', 'Nc3', 'Nf6', 'O-O'],
      'w',
      {
        prompt: 'Encontra a jogada principal do London contra ...b6.',
        notes: [
          'd4: ocupa o centro com o peão da dama e abre o bispo de c1.',
          'Bf4: sai antes de e3 para não ficar bloqueado pelo próprio peão.',
          'e3: protege d4 e prepara Bd3.',
          'Nf3: desenvolve o cavalo e prepara o roque curto.',
          'Bd3: aponta para h7 e prepara c4 contra o centro das pretas.',
          'c4: ganha espaço central e limita ...d5; força as pretas a decidir sobre ...c5.',
          'Bg5: pressiona o cavalo de f6 e obriga as pretas a defender com ...Be7.',
          'Bxe7: troca os bispos de casas escuras e simplifica a posição.',
          'Nc3: desenvolve o cavalo da dama e reforça o controle de d5 e e4.',
          'O-O: põe o rei em segurança e completa o desenvolvimento.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Porque as brancas jogam c4 contra o setup ...b6 e ...Bb7?',
        options: [
          'Para ganhar espaço no centro e limitar ...d5.',
          'Para abrir a diagonal do bispo de f4 para b8.',
          'Para impedir o roque curto das pretas.',
        ],
        answer: 0,
        explanation: 'c4 expande no centro e reduz a pressão do bispo de b7 sobre e4.',
      },
      {
        question: 'Qual é a resposta típica do London se as pretas jogarem ...Nh5?',
        options: ['Bg5, obrigando ...Be7.', 'Bxb8, perdendo o bispo.', 'h4, enfraquecendo g4.'],
        answer: 0,
        explanation: 'Bg5 mantém o bispo ativo, pressiona f6 e obriga ...Be7.',
      },
      {
        question: 'Qual é o plano depois de completar o desenvolvimento com Nc3 e O-O?',
        options: [
          'Ne5 e a quebra central e4.',
          'Trocar todos os peões da ala da dama.',
          'Avançar h4 e h5 antes de qualquer peça sair.',
        ],
        answer: 0,
        explanation: 'Ne5 e e4 aproveitam o desenvolvimento completo e a torre de f1.',
      },
    ],
  },
  {
    id: 'london-m12',
    number: 12,
    side: 'w',
    title: 'London contra ...g6 e ...Nbd7: sistema índio do rei',
    summary:
      'London contra o fianchetto ...g6: como trocar o cavalo central e responder a ...e5 com calma.',
    theory: [
      'Contra 1...Nf6 2...g6 e 3...Bg7, as pretas constroem o sistema índio do rei. O London responde com d4, Bf4, Nf3, e3 e Be2: um desenvolvimento compacto que não abre o centro cedo demais.',
      'O roque curto das pretas e ...Nbd7 preparam ...e5. As brancas reforçam o centro com c3 e h3, dando espaço ao bispo de f4 e impedindo ideias táticas com ...Ng4 ou ...Nh5.',
      'Se as pretas jogarem ...Ne4, o cavalo de b1 vai para d2 e ataca a peça central. A troca em d2 abre a coluna d para a dama branca, que recaptura em d2 e mantém a estrutura sólida.',
      'Com ...e5, o peão preto ataca o bispo de f4. O recuo Bg3 mantém o bispo ativo na diagonal g3-d6 e evita a troca por um cavalo pouco ativo. O centro continua fechado, o que favorece o plano de expansão na ala da dama.',
      'O meio-jogo gira à volta de a4, b4 ou c4, conforme a resposta das pretas, e da manobra do cavalo de f3 para d2 ou e1, se for preciso, para atacar c7 ou e5. Não troques o bispo de g3 sem ganhar uma casa central ou abrir uma coluna para as torres.',
    ],
    keyPoints: [
      'Contra ...g6, Be2 e O-O desenvolvem sem abrir o centro.',
      'Contra ...Ne4, Nbd2 ataca o cavalo e Qxd2 abre a coluna d.',
      'Depois de ...e5, Bg3 recua o bispo e mantém a diagonal ativa.',
      'A expansão no meio-jogo faz-se com a4, b4 ou c4 conforme a resposta preta.',
    ],
    commonMistakes: [
      'Avançar e4 cedo contra o fianchetto ...g6 e abrir o centro para o bispo de g7.',
      'Deixar o bispo de f4 ser trocado por ...Nh5 sem ganhar uma casa central.',
      'Jogar Nbd2 antes de h3 contra ...Ne4 e permitir ...Nxd2 com xeque ou ganho de tempo.',
    ],
    theoryBoard: {
      stepId: 'm12-s5',
      caption: 'Be2 completa o desenvolvimento e prepara o roque curto contra ...g6.',
      highlight: ['e2', 'g2'],
    },
    steps: lineSteps(
      'm12',
      ['d4', 'Nf6', 'Bf4', 'g6', 'Nf3', 'Bg7', 'e3', 'd6', 'Be2', 'O-O', 'O-O', 'Nbd7', 'h3', 'Ne4', 'Nbd2', 'Nxd2', 'Qxd2', 'e5', 'Bg3'],
      'w',
      {
        prompt: 'Encontra a jogada principal do London contra ...g6.',
        notes: [
          'd4: ocupa o centro e prepara o desenvolvimento do bispo de c1.',
          'Bf4: desenvolve o bispo antes de e3 e olha para d6 e c7.',
          'Nf3: desenvolve o cavalo e prepara o roque curto.',
          'e3: protege d4 e abre a diagonal do bispo de f1.',
          'Be2: desenvolve o bispo para a diagonal e prepara o roque curto.',
          'O-O: põe o rei em segurança antes de abrir o centro.',
          'h3: controla g4 e impede ideias com ...Ng4 ou ...Nh5.',
          'Nbd2: ataca o cavalo de e4 e aceita a troca em d2 para abrir a coluna d.',
          'Qxd2: recaptura com a dama, centraliza-a e mantém a estrutura sólida.',
          'Bg3: depois de ...e5 o peão ataca f4; Bg3 recua o bispo e mantém a diagonal ativa.',
        ],
      },
    ),
    quiz: [
      {
        question: 'Porque as brancas jogam h3 contra o sistema índio do rei?',
        options: [
          'Para controlar g4 e impedir ...Ng4 ou ...Nh5.',
          'Para preparar o roque longo.',
          'Para atacar imediatamente g6.',
        ],
        answer: 0,
        explanation: 'h3 dá ao bispo de f4 uma casa segura e limita as manobras dos cavalos pretos.',
      },
      {
        question: 'O que se ganha com Nbd2 contra ...Ne4?',
        options: [
          'Ataca o cavalo central e, depois de ...Nxd2, Qxd2 centraliza a dama.',
          'Perde o cavalo da dama de graça.',
          'Impede o roque curto das pretas.',
        ],
        answer: 0,
        explanation: 'Nbd2 desafia o cavalo de e4 e a recaptura Qxd2 mantém a posição ativa.',
      },
      {
        question: 'Depois de ...e5, para onde recua o bispo de f4?',
        options: ['g3', 'e5', 'h2'],
        answer: 0,
        explanation: 'Bg3 recua o bispo mantendo a diagonal ativa e evita trocas desfavoráveis.',
      },
    ],
  },
];

/** Continuações extra para os módulos existentes do London System. */
export const LONDON_DEEP_EXPANSIONS: Record<string, LessonExpansion> = {
  'london-m1': {
    steps: lineSteps('m1', ['Bxf4', 'exf4', 'cxd4', 'Nxd4', 'Qb6', 'N2b3', 'Nxd4', 'cxd4'], 'w', {
      startFen: 'r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2Q1RK1 b - - 6 8',
      prompt: 'Continua a linha London: encontra a jogada principal desta posição.',
      theme: 'Mantém a estrutura d4-c3-e3 e completa o desenvolvimento.',
      firstStepNumber: 9,
    }),
  },
  'london-m2': {
    steps: lineSteps('m2', ['Qxd6', 'Re1', 'Rac8', 'Nf3', 'Rc7', 'Qe2', 'Qe7', 'h3'], 'w', {
      startFen: 'r4rk1/p1q2ppp/1pbBpn2/2pp4/3P4/2PBP3/PP1N1PPP/R2Q1RK1 b - - 0 12',
      prompt: 'Continua o London clássico: encontra a jogada principal.',
      theme: 'Mantém o bispo ativo e prepara a quebra central.',
      firstStepNumber: 9,
    }),
  },
  'london-m3': {
    steps: lineSteps('m3', ['Ne7', 'Re1', 'Ne8', 'Qc2', 'g6', 'Ng4'], 'w', {
      startFen: 'r2q1rk1/pb3ppp/1pnbpn2/3pN3/3P4/2PB2B1/PP1N1PPP/R2Q1RK1 b - - 3 11',
      prompt: 'Continua o plano contra ...c5: encontra a jogada principal.',
      theme: 'Segura o centro e melhora a coordenação das peças.',
      firstStepNumber: 10,
    }),
  },
  'london-m4': {
    steps: lineSteps('m4', ['Nh5', 'Bh4', 'Bf6', 'Rc1', 'Qe7', 'Bxf6', 'Ndxf6', 'Re1'], 'w', {
      startFen: 'r1b1qrk1/pppn1pbp/3p1np1/8/3P4/3BPNB1/PP1N1PPP/R2Q1RK1 b - - 0 10',
      prompt: 'Continua contra o fianchetto ...g6: encontra a jogada principal.',
      theme: 'Contesta o bispo de g7 e mantém o centro firme.',
      firstStepNumber: 9,
    }),
  },
  'london-m5': {
    steps: lineSteps('m5', ['Re8', 'c4', 'Bxg3', 'hxg3', 'h6', 'O-O', 'c5', 'cxd5'], 'w', {
      startFen: 'r2q1rk1/pppn1ppp/3bpn2/3p4/3P4/2PQPNB1/PP1N1PPP/R3K2R b KQ - 2 9',
      prompt: 'Continua contra ...Bf5: encontra a jogada principal.',
      theme: 'Troca ou expulsa o bispo ativo das pretas.',
      firstStepNumber: 9,
    }),
  },
  'london-m6': {
    steps: lineSteps('m6', ['Ne4', 'a3', 'a5', 'Kh1', 'f5', 'Nf3', 'b4', 'axb4'], 'w', {
      startFen: 'r4rk1/p4ppp/2bqpn2/1p1p4/2pP1PP1/2P1P3/PPBN3P/R2Q1RK1 b - - 0 15',
      prompt: 'Continua o plano de meio-jogo: encontra a jogada principal.',
      theme: 'Ganha espaço e melhora as peças no meio-jogo.',
      firstStepNumber: 9,
    }),
  },
  'london-m7': {
    steps: lineSteps('m7', ['Kg7', 'Qf4', 'cxd4', 'exd4', 'Nxe5', 'Qxe5'], 'w', {
      startFen: 'r1b2rk1/pp3p2/1qn1pnp1/2ppN2p/3P4/2PBPQP1/PP1N1PP1/1R2K2R b K - 1 12',
      prompt: 'Continua a sequência tática: encontra a jogada principal.',
      theme: 'Mantém a iniciativa e evita contrajogo tático.',
      firstStepNumber: 10,
    }),
  },
  'london-m8': {
    steps: lineSteps('m8', ['Nxe5', 'dxe5', 'Bxe5', 'Bxe5', 'Qxe5', 'Bxb7', 'Rab8', 'b3'], 'w', {
      startFen: 'r3r1k1/ppqb1pp1/2nbp2p/2p1N3/3PB3/2P2QB1/PP3PPP/R4RK1 b - - 0 14',
      prompt: 'Continua a partida comentada: encontra a jogada principal.',
      theme: 'Simplifica na direção de um final favorável.',
      firstStepNumber: 9,
    }),
  },
};

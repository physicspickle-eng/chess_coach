/**
 * Conteúdo dos 12 módulos do London System.
 * Cada posição é um FEN real e a jogada esperada é validada por testes com o chess.js.
 */

import type { Lesson, LessonStep, QuizQuestion } from '../types';
import { expandLessons } from '../lessonBuilder';
import { LONDON_EXPANSIONS } from './expansions';
import { LONDON_DEEP_EXPANSIONS, LONDON_EXTRA_LESSONS } from './extra';

export type { LessonStep, QuizQuestion };
export type LondonLesson = Lesson;

const LONDON_BASE_LESSONS: LondonLesson[] = [
  {
    id: 'london-m1',
    number: 1,
    side: 'w',
    title: 'Fundamentos e estrutura do London System',
    summary:
      'A estrutura-base com d4, Bf4, e3, Nf3, c3, Bd3, Nbd2 e O-O. Desenvolvimento das peças, controlo do centro e roque.',
    theory: [
      'O London System constrói uma estrutura sólida com poucas jogadas: peão em d4, bispo em f4, peão em e3, cavalo em f3, peão em c3, bispo em d3, cavalo em d2 (Nbd2) e roque.',
      'A ordem importa. Joga Bf4 antes de e3: se jogares e3 primeiro, o bispo de f1 fica bloqueado e o bispo de c1 não sai com facilidade.',
      'O plano é simples: desenvolver todas as peças, controlar o centro com peões e peças, e só depois procurar a quebra central com e4 ou Ne5.',
    ],
    theoryBoard: {
      stepId: 'm1-s5',
      caption: 'Estrutura London com peões em d4, c3 e e3, bispo em f4 e cavalo em f3.',
      highlight: ['d4', 'c3', 'e3', 'f4'],
    },
    steps: [
      {
        id: 'm1-s1',
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        expected: 'd4',
        prompt: 'Ocupa o centro com o peão da dama.',
        hint: 'O peão que está em frente à dama avança duas casas.',
        feedback: 'Peão em d4: ocupa o centro e abre a diagonal do bispo de c1.',
      },
      {
        id: 'm1-s2',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        expected: 'Bf4',
        prompt: 'Desenvolve o bispo de casas escuras para fora da primeira fila.',
        hint: 'O bispo de c1 vai para f4, fora da cadeia de peões.',
        feedback: 'Bispo em f4: sai antes de e3 e fica ativo, a olhar para d6 e c7.',
      },
      {
        id: 'm1-s3',
        fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3',
        expected: 'e3',
        prompt: 'Consolida o centro e abre a diagonal do bispo de f1.',
        hint: 'O peão de e2 avança uma casa.',
        feedback: 'Peão em e3: protege d4 e liberta o bispo de f1 para d3.',
      },
      {
        id: 'm1-s4',
        fen: 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4',
        expected: 'Nf3',
        prompt: 'Desenvolve o cavalo do flanco do rei.',
        hint: 'O cavalo de g1 salta para f3.',
        feedback: 'Cavalo em f3: apoia d4 e prepara o roque curto.',
      },
      {
        id: 'm1-s5',
        fen: 'rnbqkb1r/pp3ppp/4pn2/2pp4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 0 5',
        expected: 'c3',
        prompt: 'Reforça d4 contra a pressão das pretas no centro.',
        hint: 'O peão de c2 avança uma casa.',
        feedback: 'Peão em c3: forma o triângulo d4-c3-e3, uma marca do London.',
      },
    ],
    quiz: [
      {
        question: 'Porque se joga Bf4 antes de e3?',
        options: [
          'Para o bispo de c1 sair sem ficar bloqueado por e3.',
          'Porque o peão de e2 não pode sair depois de Bf4.',
          'Para impedir o roque das pretas.',
        ],
        answer: 0,
        explanation: 'Com e3 em primeiro lugar, o bispo de c1 perde a diagonal e fica difícil de desenvolver.',
      },
      {
        question: 'Que estrutura de peões caracteriza o London System?',
        options: ['d4, c3 e e3', 'd4, e4 e f4', 'd3, c4 e e4'],
        answer: 0,
        explanation: 'Os peões em d4, c3 e e3 formam o triângulo típico do London e protegem o centro.',
      },
    ],
  },
  {
    id: 'london-m2',
    number: 2,
    side: 'w',
    title: 'Respostas contra ...d5 e ...e6',
    summary: 'London clássico contra ...d5 e estruturas fechadas contra ...e6, com controlo central e desenvolvimento.',
    theory: [
      'Contra ...d5 e ...e6, as pretas fecham o centro e atacam o bispo de f4 com ...Bd6. O bispo recua para g3 e continua a pressionar a ala da dama.',
      'Depois do roque das pretas, o plano é colocar o bispo de f1 em d3, reforçar o centro com c3 e desenvolver o cavalo da dama para d2.',
      'Com todas as peças desenvolvidas, o meio-jogo gira à volta de Ne5, Qf3 e a quebra central e4.',
    ],
    theoryBoard: {
      stepId: 'm2-s2',
      caption: 'Bd3: o bispo de f1 desenvolve-se e aponta para h7.',
      highlight: ['d3', 'h7'],
    },
    steps: [
      {
        id: 'm2-s1',
        fen: 'rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 3 5',
        expected: 'Bg3',
        prompt: 'O bispo preto de d6 ataca o teu bispo de f4. Salva-o para uma casa segura.',
        hint: 'Recua o bispo uma casa na diagonal, para g3.',
        feedback: 'Bispo em g3: foge do ataque de ...Bd6 e continua a olhar para a ala da dama.',
      },
      {
        id: 'm2-s2',
        fen: 'rnbq1rk1/ppp2ppp/3bpn2/3p4/3P4/4PNB1/PPP2PPP/RN1QKB1R w KQ - 5 6',
        expected: 'Bd3',
        prompt: 'Desenvolve o bispo de f1 para uma casa ativa.',
        hint: 'O bispo de f1 vai para d3, ao lado do peão de e3.',
        feedback: 'Bispo em d3: desenvolve a peça e aponta para o flanco do rei das pretas (h7).',
      },
      {
        id: 'm2-s3',
        fen: 'rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/3BPNB1/PPP2PPP/RN1QK2R w KQ - 0 7',
        expected: 'c3',
        prompt: 'As pretas jogaram ...c5. Reforça o centro antes de continuares o desenvolvimento.',
        hint: 'O peão de c2 avança uma casa e defende d4.',
        feedback: 'Peão em c3: mantém d4 estável e prepara Nbd2.',
      },
    ],
    quiz: [
      {
        question: 'Quando o bispo de f4 é atacado por ...Bd6, qual é a casa natural de recuo?',
        options: ['g3', 'e5', 'h6'],
        answer: 0,
        explanation: 'Bg3 mantém o bispo ativo e fora do alcance do bispo de d6.',
      },
      {
        question: 'Contra que casa das pretas o bispo de d3 costuma apontar?',
        options: ['h7, o peão do flanco do rei', 'd5, o peão central', 'b7, o peão da dama'],
        answer: 0,
        explanation: 'A diagonal d3-e4-f5-g6-h7 dá ao bispo de d3 um alvo no flanco do rei preto.',
      },
    ],
  },
  {
    id: 'london-m3',
    number: 3,
    side: 'w',
    title: 'Respostas contra ...c5',
    summary: 'Pressão central antecipada: como manter os planos do London contra ...c5.',
    theory: [
      'Contra ...c5 cedo, as pretas tentam trocar o teu peão de d4. A resposta é simples: e3 apoia o centro e, se ...cxd4, recaptura com exd4.',
      'Com o peão de novo em d4, o cavalo de f3 e o peão de c3 seguram a estrutura. O bispo de f4 continua bem colocado.',
      'Mesmo com o peão de e já em d4, mantém o plano normal: desenvolvimento completo, roque e depois Ne5 ou e5.',
    ],
    theoryBoard: {
      stepId: 'm3-s2',
      caption: 'Depois de ...cxd4, exd4 devolve o peão ao centro.',
      highlight: ['d4'],
    },
    steps: [
      {
        id: 'm3-s1',
        fen: 'rnbqkb1r/pp1ppppp/5n2/2p5/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3',
        expected: 'e3',
        prompt: 'As pretas jogaram ...c5. Prepara o centro para a possível troca de peões.',
        hint: 'O peão de e2 avança uma casa e defende d4.',
        feedback: 'Peão em e3: se as pretas trocarem em d4, o peão de e recaptura e fica com o centro.',
      },
      {
        id: 'm3-s2',
        fen: 'rnbqkb1r/pp1ppppp/5n2/8/3p1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4',
        expected: 'exd4',
        prompt: 'As pretas capturaram em d4. Recaptura para ficares com um peão forte no centro.',
        hint: 'O peão de e3 captura o peão preto de d4.',
        feedback: 'exd4: tens um peão passado no centro, apoiado pelo colocado. Vantagem de espaço.',
      },
      {
        id: 'm3-s3',
        fen: 'rnbqkb1r/pp2pppp/5n2/3p4/3P1B2/8/PPP2PPP/RN1QKBNR w KQkq - 0 5',
        expected: 'Nf3',
        prompt: 'Desenvolve o cavalo de g1.',
        hint: 'O cavalo de g1 salta para f3 e defende d4.',
        feedback: 'Cavalo em f3: protege o peão de d4 e prepara o roque.',
      },
      {
        id: 'm3-s4',
        fen: 'r1bqkb1r/pp2pppp/2n2n2/3p4/3P1B2/5N2/PPP2PPP/RN1QKB1R w KQkq - 2 6',
        expected: 'c3',
        prompt: 'Reforça d4 outra vez.',
        hint: 'O peão de c2 avança uma casa.',
        feedback: 'Peão em c3: forma o triângulo d4-c3-e3 e completa o centro do London.',
      },
    ],
    quiz: [
      {
        question: 'Depois de ...cxd4, com o peão branco em e3, como se recaptura?',
        options: ['exd4, com o peão de e', 'Qxd4, com a dama', 'Nxd4, com o cavalo'],
        answer: 0,
        explanation: 'exd4 mantém um peão forte no centro e responde à troca sem perda de tempo.',
      },
      {
        question: 'Porque é útil o peão em c3 contra ...c5?',
        options: [
          'Porque defende d4 contra capturas e prepara o desenvolvimento.',
          'Porque impede o bispo preto de sair.',
          'Porque obriga as pretas a jogar ...d5.',
        ],
        answer: 0,
        explanation: 'c3 sustenta o peão de d4 e liberta a casa b1 para o cavalo de b1 ir para d2.',
      },
    ],
  },
  {
    id: 'london-m4',
    number: 4,
    side: 'w',
    title: 'Respostas contra ...g6',
    summary: 'Estruturas com fianchetto: planos contra o bispo de g7 e a organização dos peões.',
    theory: [
      'Contra ...g6, as pretas põem o bispo em g7, que mira d4 e b2. O desenvolvimento normal do London resolve o problema: e3, Nf3, c3 e Bd3.',
      'O bispo de f4 não deve ser trocado sem necessidade. Mantém as peças e prepara o roque.',
      'O plano típico é segurar o centro e jogar e4 ou c4 mais tarde, quando as peças estiverem desenvolvidas. O bispo de g7 fica passivo se o centro fechar.',
    ],
    theoryBoard: {
      stepId: 'm4-s3',
      caption: 'Contra ...g6: e3, Nf3 e Bd3 seguram o centro; o bispo de g7 mira d4.',
      highlight: ['d3', 'g7'],
    },
    steps: [
      {
        id: 'm4-s1',
        fen: 'rnbqkb1r/pppppp1p/5np1/8/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3',
        expected: 'e3',
        prompt: 'Desenvolve o centro de forma sólida contra o fianchetto.',
        hint: 'O peão de e2 avança uma casa.',
        feedback: 'Peão em e3: defende d4 contra o bispo de g7 e liberta o bispo de f1.',
      },
      {
        id: 'm4-s2',
        fen: 'rnbqk2r/ppppppbp/5np1/8/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 1 4',
        expected: 'Nf3',
        prompt: 'Desenvolve o cavalo de g1.',
        hint: 'O cavalo salta para f3.',
        feedback: 'Cavalo em f3: protege d4 e prepara o roque curto.',
      },
      {
        id: 'm4-s3',
        fen: 'rnbq1rk1/ppppppbp/5np1/8/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQ - 3 5',
        expected: 'Bd3',
        prompt: 'Coloca o bispo de f1 numa diagonal ativa.',
        hint: 'O bispo de f1 vai para d3.',
        feedback: 'Bispo em d3: a diagonal d3-h7 aponta ao flanco do rei das pretas.',
      },
      {
        id: 'm4-s4',
        fen: 'rnbq1rk1/ppp1ppbp/3p1np1/8/3P1B2/3BPN2/PPP2PPP/RN1QK2R w KQ - 0 6',
        expected: 'c3',
        prompt: 'Consolida o centro antes de continuares.',
        hint: 'O peão de c2 avança uma casa.',
        feedback: 'Peão em c3: o centro d4-c3-e3 fica completo e prepara Nbd2.',
      },
    ],
    quiz: [
      {
        question: 'O que ataca o bispo preto de g7 depois de ...g6 e ...Bg7?',
        options: ['O peão de d4 e o de b2', 'Só o bispo de f4', 'Nada, fica passivo'],
        answer: 0,
        explanation: 'A diagonal do bispo de g7 passa por d4 e b2. Por isso e3 é um desenvolvimento útil.',
      },
      {
        question: 'Qual é o plano central do London contra ...g6?',
        options: [
          'Segurar o centro e jogar e4 ou c4 quando as peças estiverem desenvolvidas.',
          'Trocar logo de damas com Qd3.',
          'Jogar sempre f4 para atacar.',
        ],
        answer: 0,
        explanation: 'Com o centro sólido, as pretas ficam com dificuldade em usar o bispo de g7.',
      },
    ],
  },
  {
    id: 'london-m5',
    number: 5,
    side: 'w',
    title: 'Respostas contra ...Bf5',
    summary: 'Desenvolvimento do bispo das pretas antes de ser bloqueado e planos para o contrariar.',
    theory: [
      'Quando as pretas jogam ...Bf5, o bispo de casas claras sai antes de ficar bloqueado por ...e6. Tu fazes o mesmo com o teu bispo de f1.',
      'O plano é simples: e3, Nf3 e Bd3. O teu bispo de d3 fica na diagonal d3-h7 e obriga as pretas a decidir se trocam.',
      'Se as pretas trocarem os bispos em d3, o teu peão de c2 recaptura com cxd3 e ficas com coluna aberta para o meio-jogo. As peças continuam ativas.',
    ],
    theoryBoard: {
      stepId: 'm5-s3',
      caption: 'Bd3 desafia o bispo preto de f5 na mesma diagonal.',
      highlight: ['d3', 'f5'],
    },
    steps: [
      {
        id: 'm5-s1',
        fen: 'rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 2 3',
        expected: 'e3',
        prompt: 'As pretas desenvolveram o bispo para f5. Responde com desenvolvimento sólido.',
        hint: 'O peão de e2 avança uma casa.',
        feedback: 'Peão em e3: protege d4 e abre a saída do bispo de f1.',
      },
      {
        id: 'm5-s2',
        fen: 'rn1qkbnr/ppp2ppp/4p3/3p1b2/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 0 4',
        expected: 'Nf3',
        prompt: 'Desenvolve o cavalo de g1.',
        hint: 'O cavalo salta para f3.',
        feedback: 'Cavalo em f3: protege d4 e prepara o roque curto.',
      },
      {
        id: 'm5-s3',
        fen: 'rn1qkb1r/ppp2ppp/4pn2/3p1b2/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5',
        expected: 'Bd3',
        prompt: 'Coloca o bispo de f1 em d3, na mesma diagonal do bispo preto de f5.',
        hint: 'O bispo de f1 vai para d3 e desafia o bispo de f5.',
        feedback: 'Bispo em d3: fica ativo e obriga as pretas a decidir se trocam os bispos.',
      },
    ],
    quiz: [
      {
        question: 'Se as pretas trocarem os bispos em d3, como recapturas?',
        options: ['cxd3, com o peão de c2', 'Qxd3, com a dama', 'Nxd3, com o cavalo'],
        answer: 0,
        explanation: 'A dama está presa atrás do peão de d2; cxd3 recaptura e abre a coluna c.',
      },
      {
        question: 'Porque jogam as pretas ...Bf5 cedo contra o London?',
        options: [
          'Para desenvolver o bispo antes que ...e6 o feche.',
          'Para dar xeque ao rei branco.',
          'Para trocar a dama branca.',
        ],
        answer: 0,
        explanation: 'O bispo de f5 fica bloqueado se o peão de e preto avançar para e6 antes de o bispo sair.',
      },
    ],
  },
  {
    id: 'london-m6',
    number: 6,
    side: 'w',
    title: 'Planos típicos de meio-jogo',
    summary: 'Quebras centrais, manobras de cavalos, ataques no flanco do rei e trocas favoráveis.',
    theory: [
      'Com a estrutura montada (d4, c3, e3, Bg3, Bd3, Nbd2, Nf3), o plano mais direto é Ne5: o cavalo ocupa uma casa central dominante e aponta a f7 e c6.',
      'A dama vai para f3, na diagonal f3-h5, e prepara a quebra e4. Esse avanço de peão abre o centro quando as tuas peças estão prontas.',
      'Se as pretas fecharem o centro com ...dxe4, recaptura com o peão de d ou usa o cavalo para melhorar a posição. Mantém as peças ativas e evita trocas que aliviem as pretas.',
    ],
    theoryBoard: {
      stepId: 'm6-s2',
      caption: 'Ne5 e Qf3: o cavalo domina e5 e a dama prepara a quebra e4.',
      highlight: ['e5', 'f3', 'e3'],
    },
    steps: [
      {
        id: 'm6-s1',
        fen: 'r1b2rk1/ppq2ppp/2nbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R w KQ - 7 9',
        expected: 'Ne5',
        prompt: 'Ocupa a casa central de e5 com o cavalo.',
        hint: 'O cavalo de f3 salta para e5.',
        feedback: 'Ne5: o cavalo domina o centro e ataca c6 e f7.',
      },
      {
        id: 'm6-s2',
        fen: 'r4rk1/ppqb1ppp/2nbpn2/2ppN3/3P4/2PBP1B1/PP1N1PPP/R2QK2R w KQ - 9 10',
        expected: 'Qf3',
        prompt: 'Coloca a dama na diagonal que aponta ao flanco do rei.',
        hint: 'A dama de d1 vai para f3.',
        feedback: 'Qf3: a dama apoia o cavalo de e5 e prepara a quebra central e4.',
      },
      {
        id: 'm6-s3',
        fen: 'r3r1k1/ppqb1ppp/2nbpn2/2ppN3/3P4/2PBPQB1/PP1N1PPP/R3K2R w KQ - 11 11',
        expected: 'e4',
        prompt: 'Faz a quebra central: abre o centro com o peão de e3.',
        hint: 'O peão de e3 avança duas casas para e4.',
        feedback: 'e4: o centro abre-se e as tuas peças ativas ganham espaço. Era o plano desde Ne5.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a casa central típica do cavalo branco no meio-jogo do London?',
        options: ['e5', 'b5', 'h4'],
        answer: 0,
        explanation: 'Ne5 dá ao cavalo uma casa forte no centro, de onde ataca c6 e f7.',
      },
      {
        question: 'Para que serve a jogada Qf3 depois de Ne5?',
        options: [
          'Para apoiar o cavalo e preparar a quebra e4.',
          'Para trocar a dama preta em c7.',
          'Para defender o peão de b2.',
        ],
        answer: 0,
        explanation: 'A dama em f3 liga-se ao plano central e cria ameaças na diagonal f3-h5.',
      },
    ],
  },
  {
    id: 'london-m7',
    number: 7,
    side: 'w',
    title: 'Táticas e erros frequentes',
    summary: 'Armadilhas táticas e erros comuns na estrutura London e como os evitar.',
    theory: [
      'Erro frequente: deixar o bispo de f4 ser atacado por ...Bd6 ou ...Nh5 e não o recuar. Bg3 resolve os dois casos e mantém o bispo ativo.',
      'Erro frequente: ignorar ...Qb6. A dama preta ataca b2 e d4. Com o cavalo em d2, a torre pode ir para b1 e defender b2 sem perder tempo.',
      'Regra prática: quando uma peça é atacada, responde. E quando uma peça preta entra em b6 ou h5, pergunta sempre que casas passam a estar atacadas.',
    ],
    theoryBoard: {
      stepId: 'm7-s1',
      caption: 'Quando ...Bd6 ataca o bispo de f4, Bg3 recua-o e mantém-no ativo.',
      highlight: ['g3', 'd6'],
    },
    steps: [
      {
        id: 'm7-s1',
        fen: 'rnbqk1nr/ppp2ppp/3bp3/3p4/3P1B2/4P3/PPP2PPP/RN1QKBNR w KQkq - 1 4',
        expected: 'Bg3',
        prompt: 'O bispo preto de d6 ataca o teu bispo de f4. Recua-o.',
        hint: 'O bispo de f4 recua uma casa para g3.',
        feedback: 'Bg3: o bispo sai do ataque de ...Bd6 e continua a olhar para d6 e c7.',
      },
      {
        id: 'm7-s2',
        fen: 'rnbqkb1r/ppp2ppp/4p3/3p3n/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5',
        expected: 'Bg3',
        prompt: 'O cavalo preto de h5 ataca o teu bispo de f4. Recua-o.',
        hint: 'O bispo de f4 recua para g3.',
        feedback: 'Bg3: o bispo fica seguro e o cavalo de h5 fica mal colocado.',
      },
      {
        id: 'm7-s3',
        fen: 'r1b2rk1/pp3ppp/1qnbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R w KQ - 3 9',
        expected: 'Rb1',
        prompt: 'A dama preta de b6 ataca o peão de b2. Defende-o com a torre.',
        hint: 'A torre de a1 vai para b1, atrás do peão de b2.',
        feedback: 'Rb1: a torre protege b2. Se ...Qxb2, Rxb2 ganha a dama preta.',
      },
    ],
    quiz: [
      {
        question: 'O que fazer quando o bispo de f4 é atacado por ...Bd6 ou ...Nh5?',
        options: ['Recuar o bispo para g3.', 'Trocar o bispo por um cavalo.', 'Avançar o peão de e para e4.'],
        answer: 0,
        explanation: 'Bg3 mantém o bispo ativo e fora do ataque nas duas situações.',
      },
      {
        question: 'Porque é forte Rb1 contra ...Qb6?',
        options: [
          'Porque defende b2 e a dama preta não pode capturar o peão.',
          'Porque ataca a dama preta de lado.',
          'Porque prepara o roque longo.',
        ],
        answer: 0,
        explanation: 'A torre atrás do peão de b2 impede ...Qxb2, porque a dama seria capturada.',
      },
    ],
  },
  {
    id: 'london-m8',
    number: 8,
    side: 'w',
    title: 'Partidas completas comentadas',
    summary: 'Transição para o meio-jogo através de partidas completas explicadas passo a passo.',
    theory: [
      'Nesta partida modelo, as brancas seguem a estrutura London sem pressa: desenvolvem todas as peças, rocam e só depois procuram a quebra central.',
      'As pretas escolhem um plano sólido com ...e6, ...d5 e ...Bd6. As brancas respondem com Bg3, c3, O-O e Ne5.',
      'Repara como cada jogada do London tem um objetivo: Bg3 responde ao ataque, c3 segura o centro, O-O põe o rei em segurança e Ne5 ocupa o centro.',
      'No fim, a posição está equilibrada. O valor do London está na facilidade com que jogas: sabes sempre onde pôr as peças.',
    ],
    theoryBoard: {
      stepId: 'm8-s4',
      caption: 'Desenvolvimento completo com O-O e Ne5 antes de passar ao meio-jogo.',
      highlight: ['e5', 'g1'],
    },
    steps: [
      {
        id: 'm8-s1',
        fen: 'rnbqk2r/ppp2ppp/3bpn2/3p4/3P1B2/4PN2/PPP2PPP/RN1QKB1R w KQkq - 2 5',
        expected: 'Bg3',
        prompt: 'O bispo preto de d6 ataca o teu bispo. Recua-o.',
        hint: 'O bispo de f4 recua para g3.',
        feedback: 'Bg3: primeiro passo do plano contra ...Bd6.',
      },
      {
        id: 'm8-s2',
        fen: 'rnbq1rk1/pp3ppp/3bpn2/2pp4/3P4/3BPNB1/PPP2PPP/RN1QK2R w KQ - 0 7',
        expected: 'c3',
        prompt: 'Reforça o centro contra a pressão de ...c5.',
        hint: 'O peão de c2 avança uma casa.',
        feedback: 'c3: o centro fica estável e o cavalo de b1 pode sair para d2.',
      },
      {
        id: 'm8-s3',
        fen: 'r1b2rk1/ppq2ppp/2nbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R w KQ - 3 9',
        expected: 'O-O',
        prompt: 'Põe o rei em segurança.',
        hint: 'Faz o roque curto com o rei de e1.',
        feedback: 'O-O: o rei fica em segurança e a torre de f1 entra no jogo.',
      },
      {
        id: 'm8-s4',
        fen: 'r4rk1/ppqb1ppp/2nbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2Q1RK1 w - - 5 10',
        expected: 'Ne5',
        prompt: 'Ocupa a casa central de e5 com o cavalo.',
        hint: 'O cavalo de f3 salta para e5.',
        feedback: 'Ne5: o cavalo ocupa o centro e aponta a c6 e f7. O London passa ao meio-jogo.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a ordem correta do desenvolvimento no London System?',
        options: [
          'Bf4, e3, Nf3, c3, Bd3, Nbd2 e O-O.',
          'e3, Bf4, Bd3, Nf3, O-O e c3.',
          'Nf3, c3, Bg3, e4 e O-O-O.',
        ],
        answer: 0,
        explanation: 'Bf4 sai antes de e3. Depois vêm os peões do centro, os cavalos, o bispo de d3 e o roque.',
      },
      {
        question: 'Porque é fácil jogar o London System?',
        options: [
          'Porque as peças vão sempre para casas naturais e o plano muda pouco com as respostas das pretas.',
          'Porque obriga as pretas a perder material na abertura.',
          'Porque não é preciso rocar.',
        ],
        answer: 0,
        explanation: 'A estrutura repete-se contra quase todas as respostas. O plano é estável e fácil de lembrar.',
      },
    ],
  },
  {
    id: 'london-m9',
    number: 9,
    side: 'w',
    title: 'Treino de meio-jogo após o London',
    summary: 'Posições reais da linha London com as melhores jogadas verificadas pela avaliação do Stockfish.',
    theory: [
      'Com a estrutura London montada, o meio-jogo gira à volta de duas ideias: a quebra central e4 e a melhoria das peças.',
      'Contra o fianchetto ...g6, quando as pretas jogam ...e5, o bispo de f4 é atacado. Recuar para h2 mantém o bispo ativo na diagonal que olha para e5.',
      'Quando as pretas juntam ...Bd6 e ...Bf5, a troca de bispos em d6 simplifica a posição e mantém uma estrutura sólida para o meio-jogo.',
      'As jogadas deste módulo foram confirmadas na avaliação da nuvem da Lichess (Stockfish) a partir das posições reais da linha.',
    ],
    theoryBoard: {
      stepId: 'm9-s1',
      caption: 'Estrutura London montada: e4 é a quebra central do meio-jogo.',
      highlight: ['e4', 'd4'],
    },
    steps: [
      {
        id: 'm9-s1',
        fen: 'r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPNB1/PP1N1PPP/R2QK2R w KQ - 0 9',
        expected: 'e4',
        prompt: 'A estrutura London está montada. Faz a quebra central típica.',
        hint: 'O peão de e3 avança duas casas para e4.',
        feedback: 'e4: a quebra central do London. Abre o centro e ativa as peças quando as pretas já rocaram.',
      },
      {
        id: 'm9-s2',
        fen: 'r1b1qrk1/pppn1pbp/3p1np1/4p3/3P1B2/2P1PN1P/PP2BPP1/RN1Q1RK1 w - - 0 9',
        expected: 'Bh2',
        prompt: 'As pretas jogaram ...e5 e atacaram o teu bispo de f4. Salva-o mantendo a diagonal.',
        hint: 'O bispo de f4 recua para h2, passando por g3.',
        feedback: 'Bh2: o bispo sai do ataque de ...e5 e continua a olhar para e5 e para a ala da dama.',
      },
      {
        id: 'm9-s3',
        fen: 'r2qk2r/pppn1ppp/3bpn2/3p1b2/3P4/2P1PNB1/PP3PPP/RN1QKB1R w KQkq - 3 7',
        expected: 'Bxd6',
        prompt: 'As pretas juntaram ...Bd6 e ...Bf5. Simplifica a posição trocando o bispo de g3.',
        hint: 'O bispo de g3 captura o bispo preto de d6 pela diagonal f4-e5-d6.',
        feedback: 'Bxd6: troca o bispo preto ativo e mantém uma estrutura sólida para o meio-jogo.',
      },
    ],
    quiz: [
      {
        question: 'Qual é a quebra central típica do London quando as peças estão desenvolvidas?',
        options: ['e4, com o peão de e3.', 'c5, com o peão de c4.', 'f4, com o peão de f2.'],
        answer: 0,
        explanation: 'Com d4, c3 e e3 no centro, e4 abre a posição e dá espaço às peças brancas.',
      },
      {
        question: 'Quando ...e5 ataca o bispo de f4 na estrutura com ...g6, qual é o recuo natural?',
        options: ['Bh2, mantendo o bispo na diagonal.', 'Bc1, voltando à casa inicial.', 'Bxb8, trocando o bispo pelo cavalo.'],
        answer: 0,
        explanation: 'Bh2 tira o bispo do ataque e mantém a diagonal ativa em direção a e5.',
      },
    ],
  },
];

export const LONDON_LESSONS: LondonLesson[] = expandLessons(
  [...LONDON_BASE_LESSONS, ...LONDON_EXTRA_LESSONS],
  LONDON_EXPANSIONS,
  LONDON_DEEP_EXPANSIONS,
);

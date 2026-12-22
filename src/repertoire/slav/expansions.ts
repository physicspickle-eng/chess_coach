import { stepFromLine, type LessonExpansion } from '../lessonBuilder';

/** Conteúdo aprofundado dos módulos da Slav Defense. */
export const SLAV_EXPANSIONS: Record<string, LessonExpansion> = {
  'slav-m1': {
    theory: [
      'A Slav começa com ...d5 e ...c6. O peão de c6 apoia ...d5 sem fechar o bispo de casas claras, ao contrário da Defesa Ortodoxa com ...e6. Esta é a diferença estratégica mais importante: o bispo de c8 pode sair para f5 antes de o peão de e avançar.',
      'Depois de 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3, a resposta principal é ...dxc4. O peão de c6 fica livre para defender d5 mais tarde com ...b5 ou ...c5, e as pretas obrigam as brancas a gastar tempo a recuperar o peão de c4.',
      'Com ...dxc4, as pretas ganham tempo para desenvolver as peças. Se as brancas jogarem a4 para impedir ...b5, o plano é ...Bf5, ...e6, ...Bb4 e ...O-O, com desenvolvimento ativo.',
      'A estrutura típica das pretas tem peões em c6 e d5 (ou c6 e e6), cavalos em f6 e d7, bispo de casas claras em f5/g6, e bispo de f8 em b4 ou e7. O rei fica seguro com ...O-O e o meio-jogo gira à volta de ...c5, ...e5 e ...Rc8.',
      'O plano é simples: segurar d5 com ...c6 e peões, desenvolver os cavalos e o bispo de casas claras, e rocar. Evita avançar ...e6 antes de o bispo de c8 sair: é o erro mais comum contra 1.d4.',
      'Se as brancas jogarem e3 em vez de a4, a Slav fica mais calma. As pretas desenvolvem ...Bf5, ...e6, ...Bd6, ...O-O e só depois procuram a quebra ...c5 ou ...e5, conforme o centro.',
    ],
    keyPoints: [
      '...d5 e ...c6 dão um centro sólido sem bloquear o bispo de c8.',
      '...dxc4 obriga as brancas a perder tempo a recuperar o peão.',
      '...Bf5 sai antes de ...e6 para o bispo ficar ativo.',
      '...b5 ou ...c5 defendem e libertam o peão de d5 no momento certo.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5: o bispo de c8 fica bloqueado e sem atividade.',
      'Jogar ...dxc4 sem desenvolver os cavalos: as brancas recuperam o peão com ganho de tempo.',
      'Avançar ...b5 cedo demais e deixar o peão de c6 fraco e a ala da dama debilitada.',
    ],
    steps: [
      stepFromLine(
        'sl-m1-s5',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e3'],
        'Bf5',
        'As brancas jogaram e3. Desenvolve o bispo de casas claras antes de ...e6.',
        'O bispo de c8 vai para f5, pela diagonal d7-e6.',
        '...Bf5: o bispo sai antes de ...e6, controla e4 e mantém a posição ativa.',
      ),
      stepFromLine(
        'sl-m1-s6',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e3', 'Bf5', 'Bxc4'],
        'e6',
        'As brancas recuperaram o peão em c4. Liberta o bispo de f8.',
        'O peão de e7 avança uma casa para e6.',
        '...e6: abre a diagonal do bispo de f8 e prepara ...Bd6 e o roque curto.',
      ),
      stepFromLine(
        'sl-m1-s7',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e3', 'Bf5', 'Bxc4', 'e6', 'O-O'],
        'Bd6',
        'As brancas rocaram. Desenvolve o bispo de f8 para d6.',
        'O bispo de f8 vai para d6 pela diagonal e7, agora livre.',
        '...Bd6: o bispo fica ativo, olha para h2 e prepara o roque curto.',
      ),
      stepFromLine(
        'sl-m1-s8',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e3', 'Bf5', 'Bxc4', 'e6', 'O-O', 'Bd6', 'Qe2'],
        'O-O',
        'Põe o rei em segurança e liga as torres.',
        'Faz o roque curto com o rei de e8.',
        '...O-O: o rei fica protegido, a torre de f8 entra no jogo e as pretas completam o desenvolvimento.',
      ),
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
    ],
  },
  'slav-m2': {
    theory: [
      'Depois de 5.a4, as brancas impedem ...b5. Joga ...Bf5: o bispo de c8 sai antes de ...e6 e controla e4. O bispo de f5 é uma das peças mais ativas das pretas na Slav.',
      'Com 6.e3, as brancas preparam o bispo de f1 para recuperar c4. Joga ...e6 e depois ...Bb4, dando xeque e desenvolvendo com tempo. O bispo de b4 fica fora da cadeia de peões e pressiona o cavalo de c3.',
      'As brancas jogam 7.Bxc4 e 8.O-O. Responde com ...Nbd7: o cavalo de b8 desenvolve-se e apoia c5 e e5. O bispo de b4 fica ativo e obriga as brancas a preocupar-se com a ala da dama.',
      'Na linha principal, as brancas jogam Qe2 e Ne5. As pretas respondem ...Bg6, ...Nxe5, ...Nd5 e ...Nxc3. Esta sequência troca cavalos e dá às pretas uma estrutura sólida com peões em c6 e e6 e um cavalo forte em d5.',
      'Depois de ...Nxc3 bxc3, as pretas rocam e completam o desenvolvimento. O plano de meio-jogo é ativar o bispo de b4 ou e7, colocar as torres em c8 e d8 e procurar ...c5 ou ...e5 conforme as brancas avancem o centro.',
    ],
    keyPoints: [
      '...Bf5 sai antes de ...e6 e controla a casa e4.',
      '...Bb4+ desenvolve o bispo com tempo e pressiona o cavalo de c3.',
      '...Nbd7 desenvolve o cavalo da dama e apoia c5 e e5.',
      '...Nxe5, ...Nd5 e ...Nxc3 trocam cavalos e deixam uma estrutura sólida.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5: o bispo de c8 fica sem diagonal.',
      'Trocar o bispo de b4 por um cavalo sem ganho: perdes o bispo que pressiona c3 e a ala da dama.',
      'Deixar o cavalo de f6 sem apoio depois de Ne5: joga ...Nxe5 ou ...Bg6 a tempo.',
    ],
    steps: [
      stepFromLine(
        'sl-m2-s5',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2',
        ],
        'Bg6',
        'A dama branca apoiou o cavalo. Retira o bispo de f5 para g6 antes de Ne5.',
        'O bispo de f5 recua para g6, mantendo a diagonal b1-h7.',
        '...Bg6: o bispo mantém-se ativo e evita ser atacado pelo cavalo de e5.',
      ),
      stepFromLine(
        'sl-m2-s6',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'Bg6', 'Ne5',
        ],
        'Nxe5',
        'O cavalo branco ocupou e5 e ataca o bispo de g6. Elimina o cavalo central.',
        'O cavalo de d7 salta para e5 e captura o cavalo branco.',
        '...Nxe5: elimina o cavalo ativo das brancas e mantém a estrutura de peões sólida.',
      ),
      stepFromLine(
        'sl-m2-s7',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'Bg6', 'Ne5', 'Nxe5',
          'dxe5',
        ],
        'Nd5',
        'As brancas recapturaram em e5. Coloca o cavalo de f6 na casa central d5.',
        'O cavalo de f6 salta para d5, atacando c3 e e7.',
        '...Nd5: o cavalo ocupa uma casa central dominante e obriga as brancas a defender c3.',
      ),
      stepFromLine(
        'sl-m2-s8',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'Bg6', 'Ne5', 'Nxe5',
          'dxe5', 'Nd5', 'Bb3',
        ],
        'Nxc3',
        'O bispo branco recuou para b3. Troca o cavalo de c3, que defende d4 e a ala da dama.',
        'O cavalo de d5 captura o cavalo branco de c3.',
        '...Nxc3: troca o cavalo de c3, enfraquece a estrutura branca e mantém o cavalo ativo.',
      ),
      stepFromLine(
        'sl-m2-s9',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'Nbd7', 'Qe2', 'Bg6', 'Ne5', 'Nxe5',
          'dxe5', 'Nd5', 'Bb3', 'Nxc3', 'bxc3',
        ],
        'O-O',
        'As brancas recapturaram com o peão. Põe o rei em segurança.',
        'Faz o roque curto com o rei de e8.',
        '...O-O: o rei fica seguro, a torre de f8 apoia o centro e as pretas completam o desenvolvimento.',
      ),
    ],
    quiz: [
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
  'slav-m3': {
    theory: [
      'Na Slav de troca, as brancas capturam em d5 cedo: 3.cxd5. Recaptura com ...cxd5: ficas com um peão em d5 e uma estrutura simétrica. O peão de c6 dá apoio a d5 e abre a coluna c para a torre.',
      'Com 4.Nc3 e 5.Nf3, as brancas desenvolvem os cavalos. Desenvolve ...Nf6 e ...Bf5, sempre antes de ...e6. O bispo de f5 controla e4 e d3 e fica fora da cadeia de peões.',
      'O plano principal é a quebra ...e5 ou ...c5. Quando as brancas têm um peão em e3 e o centro fecha, ...e5 ataca d4 e dá espaço ao bispo de f8. Se as brancas jogarem Ne5, responde ...Nfd7 e ...Bg6 para não trocar o bispo por um cavalo ativo.',
      'A estrutura simétrica é sólida mas passiva. Para criar contra-jogo, é preciso ativar as peças e procurar ...e5 ou ...c5 no momento certo. Evita trocar peões sem ganho: cada troca alivia a posição das brancas.',
      'No meio-jogo, as colunas abertas e as casas centrais são mais importantes do que o material. Se as brancas ocuparem e5 com o cavalo, expulsa-o com ...Nfd7 e ...f6 ou troca-o com ...Nxe5; se fecharem o centro, joga na ala da dama com ...Rc8 e ...b5.',
    ],
    keyPoints: [
      'Na Slav de troca, ...cxd5 mantém uma estrutura simétrica e uma coluna c semiaberta.',
      '...Nf6 e ...Bf5 desenvolvem as peças antes de ...e6.',
      'O plano é a quebra ...e5 ou ...c5 contra o centro branco.',
      'Se as brancas jogarem Ne5, responde ...Nfd7 e ...Bg6.',
    ],
    commonMistakes: [
      'Jogar ...e6 antes de ...Bf5: o bispo de c8 fica bloqueado e sem atividade.',
      'Trocar peões sem necessidade na estrutura simétrica: alivia as brancas e elimina o teu contra-jogo.',
      'Deixar o cavalo de f6 ser expulso por e4 sem uma boa casa de recuo.',
    ],
    steps: [
      stepFromLine(
        'sl-m3-s5',
        ['d4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Nf3', 'Bf5', 'e3', 'e6', 'Ne5'],
        'Nfd7',
        'As brancas ocuparam e5 com o cavalo. Recua o cavalo de f6 para d7 para o expulsar.',
        'O cavalo de f6 salta para d7, atacando o cavalo de e5.',
        '...Nfd7: o cavalo recua com tempo e desafia o cavalo central branco.',
      ),
      stepFromLine(
        'sl-m3-s6',
        ['d4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Nf3', 'Bf5', 'e3', 'e6', 'Ne5', 'Nfd7', 'g4'],
        'Bg6',
        'As brancas avançaram g4 para atacar o bispo. Retira-o para g6.',
        'O bispo de f5 recua para g6, mantendo a diagonal.',
        '...Bg6: o bispo mantém-se ativo e fora do ataque dos peões brancos.',
      ),
      stepFromLine(
        'sl-m3-s7',
        [
          'd4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Nf3', 'Bf5',
          'e3', 'e6', 'Ne5', 'Nfd7', 'g4', 'Bg6', 'Nxg6',
        ],
        'hxg6',
        'O cavalo branco capturou o bispo em g6. Recaptura com o peão de h7.',
        'O peão de h7 captura o cavalo branco em g6.',
        '...hxg6: recaptura a peça, abre a coluna h para a torre e mantém a estrutura sólida.',
      ),
      stepFromLine(
        'sl-m3-s8',
        [
          'd4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5', 'Nc3', 'Nf6', 'Nf3', 'Bf5',
          'e3', 'e6', 'Ne5', 'Nfd7', 'g4', 'Bg6', 'Nxg6', 'hxg6', 'h4',
        ],
        'Nc6',
        'As brancas avançaram h4. Desenvolve o cavalo da dama para c6.',
        'O cavalo de b8 salta para c6, atacando d4.',
        '...Nc6: o cavalo desenvolve-se e pressiona o peão central de d4.',
      ),
    ],
    quiz: [
      {
        question: 'Como se recaptura na Slav de troca?',
        options: ['...cxd5, com o peão de c6.', '...Qxd5, com a dama.', '...Nxd5, com o cavalo.'],
        answer: 0,
        explanation: '...cxd5 mantém o centro sólido e cria uma coluna semiaberta em c.',
      },
    ],
  },
  'slav-m4': {
    theory: [
      'Na linha principal, depois de ...Nbd7, ...Be7 e ...O-O, as pretas desenvolvem todas as peças sem debilidades. O bispo de b4 recua para e7 e o rei fica em segurança; as torres ficam livres para entrar em c8 e d8.',
      'As brancas jogam Qe2, Rd1 e e4 para ganhar espaço no centro. A resposta certa é a quebra ...e5: ataca d4 e impede um centro confortável. Depois de dxe5, o cavalo de f6 captura em e5 com confiança e fica centralizado.',
      'Na Slav de troca, as pretas desenvolvem o bispo de f8 para d6, o bispo de c8 para b7 e o cavalo de b8 para c6. O roque curto e a torre em c8 dão pressão sobre c3 e d4. O plano é ...Ne4 ou ...Na5 para trocar peças ativas das brancas.',
      'A ideia geral da Slav é esta: desenvolvimento sólido, roque e só depois a quebra central. Evita criar pontos fracos antes de as peças estarem ativas. Quando as brancas avançam e4, responde com ...e5 ou ...c5 no centro; quando jogam Ne5, troca ou expulsa o cavalo.',
      'No meio-jogo, mantém a estrutura de peões intacta enquanto as peças não estão desenvolvidas. As trocas de peças só são boas quando eliminam um defensor de d4/e4 ou quando abrem uma coluna para as tuas torres.',
    ],
    keyPoints: [
      'Na linha principal, ...Be7 e ...O-O completam o desenvolvimento com o rei seguro.',
      'Contra e4, a quebra ...e5 ataca d4 e cria contra-jogo.',
      'Depois de ...e5 dxe5, ...Nxe5 centraliza o cavalo com confiança.',
      'Na Slav de troca, ...Bd6, ...O-O, ...b6 e ...Bb7 dão desenvolvimento harmonioso.',
    ],
    commonMistakes: [
      'Avançar ...e5 sem desenvolvimento: as brancas trocam em d5 e abrem a coluna e com tempo.',
      'Trocar o bispo de b4 por um cavalo sem ganho posicional.',
      'Esquecer ...Rc8 e ...Qc7 na Slav de troca: as torres ficam passivas e as brancas ganham espaço.',
    ],
    steps: [
      stepFromLine(
        'sl-m4-s5',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6', 'Bf4'],
        'e6',
        'As brancas desenvolveram o bispo para f4. Liberta o bispo de f8 antes de o bloquear.',
        'O peão de e7 avança uma casa para e6.',
        '...e6: abre a diagonal do bispo de f8 e prepara ...Bd6 e o roque curto.',
      ),
      stepFromLine(
        'sl-m4-s6',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6', 'Bf4', 'e6', 'e3'],
        'Bd6',
        'Desenvolve o bispo de f8 para a diagonal ativa d6-h2.',
        'O bispo de f8 vai para d6 pela diagonal e7, agora livre.',
        '...Bd6: o bispo fica ativo, olha para h2 e prepara o roque curto.',
      ),
      stepFromLine(
        'sl-m4-s7',
        ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6', 'Bf4', 'e6', 'e3', 'Bd6', 'Bg3'],
        'O-O',
        'As brancas recuaram o bispo para g3. Põe o rei em segurança.',
        'Faz o roque curto com o rei de e8.',
        '...O-O: o rei fica protegido e a torre de f8 entra no jogo.',
      ),
      stepFromLine(
        'sl-m4-s8',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
          'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'O-O', 'Bd3',
        ],
        'b6',
        'Prepara o desenvolvimento do bispo de c8 para b7.',
        'O peão de b7 avança uma casa para b6 e liberta b7.',
        '...b6: prepara ...Bb7, que controla e4 e d5 e completa o desenvolvimento.',
      ),
      stepFromLine(
        'sl-m4-s9',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
          'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6', 'Qe2',
        ],
        'Bb7',
        'Desenvolve o bispo de c8 para b7, na diagonal que controla e4.',
        'O bispo de c8 vai para b7, agora livre graças a ...b6.',
        '...Bb7: o bispo fica ativo, controla e4 e d5 e completa o desenvolvimento harmonioso.',
      ),
    ],
    quiz: [
      {
        question: 'Qual é a quebra central típica das pretas na linha principal da Slav?',
        options: ['...e5, quando as brancas jogam e4.', '...c5, logo no lance 5.', '...f5, para atacar e4.'],
        answer: 0,
        explanation: '...e5 ataca d4 e impede que as brancas fiquem com um centro confortável.',
      },
    ],
  },
  'slav-m5': {
    theory: [
      'Na linha principal, depois de as brancas recuperarem c4, ...Bb4 crava o cavalo de c3 ao rei branco em e1 e desenvolve o bispo com ganho de tempo. As brancas jogam O-O, Qe2 e Ne5; as pretas respondem ...O-O, ...Bg6 e ...Nbd7.',
      'Depois de ...Bg6 e ...Ne5, as pretas trocam o cavalo em e5 com ...Nxe5 e jogam ...Nd5. O cavalo de d5 fica centralizado e obriga as brancas a defender c3 e o centro. A troca ...Nxc3 bxc3 deixa as pretas com uma estrutura sólida e um bispo ativo em b4.',
      'Na Slav de troca, ...Bd6 coloca o bispo na diagonal d6-e5-f4 e prepara o roque curto. As brancas trocam ou recuam o bispo; depois ...O-O, ...b6 e ...Bb7 completam o desenvolvimento. O plano é ...Rc8, ...Ne4 ou ...Na5 para pressionar o centro e a ala da dama.',
      'Na linha com ...Na6 e ...Bg4, ...Bxf3 troca o bispo pelo cavalo de f3 e obriga as brancas a recapturar com o peão g. Depois de ...gxf3, ...e6 e ...Be7, as pretas rocam com segurança e têm um peão forte em d5 e casas claras para o bispo de f8.',
      'As jogadas deste módulo foram confirmadas na avaliação da nuvem da Lichess (Stockfish) a partir das posições reais da linha. Em todas as posições, a regra é simples: não troques peças sem ganhar tempo ou espaço, e procura a quebra central no momento certo.',
    ],
    keyPoints: [
      'Na principal, ...Bb4 crava o cavalo de c3 ao rei e1 e ganha tempo.',
      'Na Slav de troca, ...Bd6 ativa o bispo de f8 e prepara o roque curto.',
      'Na linha com ...Na6 e ...Bg4, ...Bxf3 troca o bispo pelo cavalo de f3 e estraga a estrutura branca.',
      'Completa o desenvolvimento antes de procurar a quebra central.',
    ],
    commonMistakes: [
      'Deixar o bispo de b4 ser trocado por um cavalo sem ganho posicional.',
      'Jogar ...e6 antes de ...Bf5 na linha principal: o bispo de c8 fica bloqueado.',
      'Trocar o bispo de g4 em f3 quando as brancas ainda têm o peão g2 e ficam com uma estrutura melhor.',
    ],
    steps: [
      stepFromLine(
        'sl-m5-s4',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O',
        ],
        'O-O',
        'As brancas rocaram. Põe o rei em segurança e liga as torres.',
        'Faz o roque curto com o rei de e8.',
        '...O-O: o rei fica protegido, a torre de f8 entra no jogo e o bispo de b4 continua ativo.',
      ),
      stepFromLine(
        'sl-m5-s5',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'O-O', 'Qe2',
        ],
        'Bg6',
        'A dama branca apoiou o centro. Retira o bispo de f5 para g6.',
        'O bispo de f5 recua para g6, mantendo a diagonal.',
        '...Bg6: o bispo mantém-se ativo e evita o ataque do cavalo de e5.',
      ),
      stepFromLine(
        'sl-m5-s6',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'O-O', 'Qe2', 'Bg6', 'Ne5',
        ],
        'Nbd7',
        'O cavalo branco ocupou e5. Desenvolve o cavalo da dama para d7.',
        'O cavalo de b8 salta para d7, apoiando c5 e e5.',
        '...Nbd7: o cavalo desenvolve-se e desafia o cavalo central branco.',
      ),
      stepFromLine(
        'sl-m5-s7',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5',
          'e3', 'e6', 'Bxc4', 'Bb4', 'O-O', 'O-O', 'Qe2', 'Bg6', 'Ne5', 'Nbd7', 'Nxg6',
        ],
        'hxg6',
        'O cavalo branco capturou o bispo em g6. Recaptura com o peão de h7.',
        'O peão de h7 captura o cavalo branco em g6.',
        '...hxg6: recaptura a peça, abre a coluna h e mantém a estrutura sólida.',
      ),
      stepFromLine(
        'sl-m5-s8',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
          'Bf4', 'e6', 'e3', 'Bd6', 'Bg3',
        ],
        'Bxg3',
        'O bispo branco recuou para g3. Troca-o com ...Bxg3.',
        'O bispo de d6 captura o bispo branco de g3 pela diagonal e5-f4.',
        '...Bxg3: troca os bispos, elimina uma peça ativa das brancas e mantém a estrutura preta sólida.',
      ),
      stepFromLine(
        'sl-m5-s9',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
          'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'Bxg3', 'hxg3',
        ],
        'Bd7',
        'As brancas recapturaram com o peão. Desenvolve o bispo de c8 para d7.',
        'O bispo de c8 vai para d7, na diagonal livre.',
        '...Bd7: o bispo fica ativo e prepara ...Rc8 contra o cavalo de c3.',
      ),
      stepFromLine(
        'sl-m5-s10',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'cxd5', 'cxd5', 'Nc3', 'Nc6',
          'Bf4', 'e6', 'e3', 'Bd6', 'Bg3', 'Bxg3', 'hxg3', 'Bd7', 'Bd3',
        ],
        'Rc8',
        'As brancas desenvolveram o bispo para d3. Coloca a torre na coluna c.',
        'A torre de a8 vai para c8, agora que a coluna c está livre.',
        '...Rc8: a torre entra na coluna c e pressiona o cavalo de c3 e o peão de d4.',
      ),
      stepFromLine(
        'sl-m5-s11',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Na6',
          'e4', 'Bg4', 'Bxc4', 'Bxf3', 'gxf3',
        ],
        'e6',
        'As brancas recapturaram com o peão. Liberta o bispo de f8 e prepara o roque.',
        'O peão de e7 avança uma casa para e6.',
        '...e6: abre a diagonal do bispo de f8 e prepara ...Be7 e ...O-O.',
      ),
      stepFromLine(
        'sl-m5-s12',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Na6',
          'e4', 'Bg4', 'Bxc4', 'Bxf3', 'gxf3', 'e6', 'O-O',
        ],
        'Be7',
        'As brancas rocaram. Desenvolve o bispo de f8 para e7.',
        'O bispo de f8 vai para e7, na diagonal livre.',
        '...Be7: o bispo fica ativo, prepara o roque curto e controla casas centrais.',
      ),
      stepFromLine(
        'sl-m5-s13',
        [
          'd4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Na6',
          'e4', 'Bg4', 'Bxc4', 'Bxf3', 'gxf3', 'e6', 'O-O', 'Be7', 'Kh1',
        ],
        'O-O',
        'As brancas jogaram Kh1. Põe o rei em segurança.',
        'Faz o roque curto com o rei de e8.',
        '...O-O: o rei fica protegido, a torre de f8 apoia o centro e as pretas completam o desenvolvimento.',
      ),
    ],
    quiz: [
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
};

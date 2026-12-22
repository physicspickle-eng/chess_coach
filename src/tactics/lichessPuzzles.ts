/**
 * Puzzles reais importados da base aberta de puzzles da Lichess (CC0).
 * Fonte: https://database.lichess.org/#puzzles
 * Cada solução foi convertida de UCI para SAN e validada com o chess.js.
 */
import type { TacticExercise } from './exercises';

export const LICHESS_PUZZLES: TacticExercise[] = [
  {
    "id": "lichess-00008",
    "title": "Peças penduradas · Lichess 00008",
    "category": "Peças penduradas",
    "difficulty": "advanced",
    "fen": "r6k/pp2r2p/4Rp1Q/3p4/8/1N1P2b1/PqP3PP/7K w - - 0 25",
    "side": "w",
    "expected": "Rxe7",
    "solution": [
      "Rxe7",
      "Qb1+",
      "Nc1",
      "Qxc1+",
      "Qxc1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe7 Qb1+ Nc1 Qxc1+ Qxc1. Rating 1866 · temas: vitória decisiva, peça pendurada, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00008",
      "rating": 1866,
      "themes": [
        "vitória decisiva",
        "peça pendurada",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/787zsVup/black#48"
    }
  },
  {
    "id": "lichess-0000D",
    "title": "Finais · Lichess 0000D",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "5rk1/1p3ppp/pq1Q1b2/8/8/1P3N2/P4PPP/3R2K1 b - - 3 27",
    "side": "b",
    "expected": "Rd8",
    "solution": [
      "Rd8",
      "Qxd8+",
      "Bxd8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rd8 Qxd8+ Bxd8. Rating 1460 · temas: vantagem, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0000D",
      "rating": 1460,
      "themes": [
        "vantagem",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/F8M8OS71#53"
    }
  },
  {
    "id": "lichess-0000H",
    "title": "Mate em um · Lichess 0000H",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "r4rk1/pp3ppp/8/2bqp2Q/3N4/P2Bn2P/1PPN1P2/R1B2RK1 b - - 0 15",
    "side": "b",
    "expected": "Qg2#",
    "solution": [
      "Qg2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (French Defense).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qg2#. Rating 916 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0000H",
      "rating": 916,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "opening": "French Defense",
      "gameUrl": "https://lichess.org/game/EwHRkfas#29"
    }
  },
  {
    "id": "lichess-000Pw",
    "title": "Garfos · Lichess 000Pw",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "6k1/5p1p/4p3/4q3/3n4/2Q3P1/PP1N1P1P/6K1 b - - 3 37",
    "side": "b",
    "expected": "Ne2+",
    "solution": [
      "Ne2+",
      "Kf1",
      "Nxc3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ne2+ Kf1 Nxc3. Rating 1540 · temas: vitória decisiva, final, garfo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000Pw",
      "rating": 1540,
      "themes": [
        "vitória decisiva",
        "final",
        "garfo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/au2lCK5o#73"
    }
  },
  {
    "id": "lichess-000VW",
    "title": "Finais · Lichess 000VW",
    "category": "Finais",
    "difficulty": "advanced",
    "fen": "r4r2/1p3pkp/p7/3R1p1Q/3P4/8/P1q2P2/3R2K1 w - - 0 26",
    "side": "w",
    "expected": "Rc5",
    "solution": [
      "Rc5",
      "Qe4",
      "Qg5+",
      "Kh8",
      "Qf6+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rc5 Qe4 Qg5+ Kh8 Qf6+. Rating 2875 · temas: vitória decisiva, final, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000VW",
      "rating": 2875,
      "themes": [
        "vitória decisiva",
        "final",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/e9AY2m5j/black#50"
    }
  },
  {
    "id": "lichess-000Zo",
    "title": "Mate em dois · Lichess 000Zo",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "4r3/1k6/pp3P2/1b5p/3R1p2/P1R2P2/1P4PP/6K1 b - - 0 35",
    "side": "b",
    "expected": "Re1+",
    "solution": [
      "Re1+",
      "Kf2",
      "Rf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Re1+ Kf2 Rf1#. Rating 1350 · temas: final, mate, mate em 2, mate da ópera, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000Zo",
      "rating": 1350,
      "themes": [
        "final",
        "mate",
        "mate em 2",
        "mate da ópera",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/n8Ff742v#69"
    }
  },
  {
    "id": "lichess-000lC",
    "title": "Peças penduradas · Lichess 000lC",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "3r3r/pQNk1ppp/1qnR1n2/1B6/8/8/PPP3PP/5R1K b - - 0 19",
    "side": "b",
    "expected": "Kxd6",
    "solution": [
      "Kxd6",
      "Qxb6",
      "axb6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kxd6 Qxb6 axb6. Rating 1304 · temas: vantagem, peça pendurada, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000lC",
      "rating": 1304,
      "themes": [
        "vantagem",
        "peça pendurada",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/vaqz2bx6#37"
    }
  },
  {
    "id": "lichess-000o3",
    "title": "Finais · Lichess 000o3",
    "category": "Finais",
    "difficulty": "beginner",
    "fen": "8/2p5/3k2p1/1p1P1p2/1P3P2/3K2Pp/7P/8 w - - 2 44",
    "side": "w",
    "expected": "Kd4",
    "solution": [
      "Kd4",
      "g5",
      "fxg5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kd4 g5 fxg5. Rating 959 · temas: vitória decisiva, final, final de peões, curto, zugzwang.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000o3",
      "rating": 959,
      "themes": [
        "vitória decisiva",
        "final",
        "final de peões",
        "curto",
        "zugzwang"
      ],
      "gameUrl": "https://lichess.org/game/BAY91mF3/black#86"
    }
  },
  {
    "id": "lichess-000qP",
    "title": "Espetadas · Lichess 000qP",
    "category": "Espetadas",
    "difficulty": "advanced",
    "fen": "8/7R/8/5p2/4bk1P/8/2r5/5KR1 b - - 8 51",
    "side": "b",
    "expected": "Kf3",
    "solution": [
      "Kf3",
      "Ke1",
      "Rc1+",
      "Kd2",
      "Rxg1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kf3 Ke1 Rc1+ Kd2 Rxg1. Rating 2087 · temas: vitória decisiva, final, rei exposto, longo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000qP",
      "rating": 2087,
      "themes": [
        "vitória decisiva",
        "final",
        "rei exposto",
        "longo",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/r4xUR6fC#101"
    }
  },
  {
    "id": "lichess-0018S",
    "title": "Cravadas · Lichess 0018S",
    "category": "Cravadas",
    "difficulty": "advanced",
    "fen": "2kr3r/p4p2/1p2p2p/1N1p2p1/3Q4/1P1P4/2q2PPP/5RK1 w - - 0 21",
    "side": "w",
    "expected": "Qa1",
    "solution": [
      "Qa1",
      "a5",
      "Rc1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qa1 a5 Rc1. Rating 2627 · temas: vantagem, final, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0018S",
      "rating": 2627,
      "themes": [
        "vantagem",
        "final",
        "cravada",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/H1ARO2GL/black#40"
    }
  },
  {
    "id": "lichess-001XA",
    "title": "Ataques descobertos · Lichess 001XA",
    "category": "Ataques descobertos",
    "difficulty": "advanced",
    "fen": "2r2rk1/pbq1bppp/8/8/2p1N3/P1Bn2P1/2Q2PBP/1R3RK1 w - - 4 24",
    "side": "w",
    "expected": "Rxb7",
    "solution": [
      "Rxb7",
      "Qxb7",
      "Nf6+",
      "Bxf6",
      "Bxb7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxb7 Qxb7 Nf6+ Bxf6 Bxb7. Rating 1774 · temas: vitória decisiva, ataque descoberto, longo, mestre, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001XA",
      "rating": 1774,
      "themes": [
        "vitória decisiva",
        "ataque descoberto",
        "longo",
        "mestre",
        "meio-jogo",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/KZRiN695/black#46"
    }
  },
  {
    "id": "lichess-001cr",
    "title": "Mate em um · Lichess 001cr",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "8/3B2pp/p5k1/6P1/1ppp1K2/8/1P6/8 w - - 0 39",
    "side": "w",
    "expected": "Be8#",
    "solution": [
      "Be8#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Be8#. Rating 1559 · temas: final de bispos, final, mate, mate em 1, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001cr",
      "rating": 1559,
      "themes": [
        "final de bispos",
        "final",
        "mate",
        "mate em 1",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/7FFNwibw/black#76"
    }
  },
  {
    "id": "lichess-001gi",
    "title": "Peças penduradas · Lichess 001gi",
    "category": "Peças penduradas",
    "difficulty": "beginner",
    "fen": "N6r/1p1k1ppp/2np4/b3p3/4P1b1/N1Q5/P4PPP/R3KB1R b KQ - 0 18",
    "side": "b",
    "expected": "Bxc3#",
    "solution": [
      "Bxc3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Sicilian Defense).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxc3#. Rating 782 · temas: mate Boden, peça pendurada, mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001gi",
      "rating": 782,
      "themes": [
        "mate Boden",
        "peça pendurada",
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "opening": "Sicilian Defense",
      "gameUrl": "https://lichess.org/game/1sV2Hr22#35"
    }
  },
  {
    "id": "lichess-001h8",
    "title": "Desvios · Lichess 001h8",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "2r3k1/2r4p/4p1p1/1p1q1pP1/p2P1P1Q/P6R/4bB2/2R3K1 w - - 6 35",
    "side": "w",
    "expected": "Qxh7+",
    "solution": [
      "Qxh7+",
      "Rxh7",
      "Rxc8+",
      "Kg7",
      "Rc7+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxh7+ Rxh7 Rxc8+ Kg7 Rc7+. Rating 1683 · temas: vitória decisiva, desvio, ataque no flanco do rei, longo, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001h8",
      "rating": 1683,
      "themes": [
        "vitória decisiva",
        "desvio",
        "ataque no flanco do rei",
        "longo",
        "meio-jogo",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/IxCahP6X/black#68"
    }
  },
  {
    "id": "lichess-001m3",
    "title": "Espetadas · Lichess 001m3",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "7r/6k1/2b1Rp2/8/P1N3p1/5nP1/5P2/Q4K2 b - - 0 38",
    "side": "b",
    "expected": "Rh1+",
    "solution": [
      "Rh1+",
      "Ke2",
      "Rxa1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rh1+ Ke2 Rxa1. Rating 1452 · temas: vantagem, final, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001m3",
      "rating": 1452,
      "themes": [
        "vantagem",
        "final",
        "curto",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/LELOz22f#75"
    }
  },
  {
    "id": "lichess-001om",
    "title": "Mate em dois · Lichess 001om",
    "category": "Mate em dois",
    "difficulty": "beginner",
    "fen": "5r1k/pp4pp/5p2/1BbQp1r1/7K/7P/1PP3P1/3R3R b - - 3 26",
    "side": "b",
    "expected": "Bf2+",
    "solution": [
      "Bf2+",
      "g3",
      "Bxg3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bf2+ g3 Bxg3#. Rating 1016 · temas: mate, mate em 2, meio-jogo, morphysMate, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001om",
      "rating": 1016,
      "themes": [
        "mate",
        "mate em 2",
        "meio-jogo",
        "morphysMate",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/VWOIWtIh#51"
    }
  },
  {
    "id": "lichess-001w5",
    "title": "Promoção · Lichess 001w5",
    "category": "Promoção",
    "difficulty": "beginner",
    "fen": "1rb3k1/q4rP1/4p2p/3p3p/3P1P2/2P5/2QK3P/3R2R1 w - - 1 30",
    "side": "w",
    "expected": "Qh7+",
    "solution": [
      "Qh7+",
      "Kxh7",
      "g8=Q#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh7+ Kxh7 g8=Q#. Rating 1034 · temas: peão avançado, atração, mate, mate em 2, meio-jogo, promoção, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001w5",
      "rating": 1034,
      "themes": [
        "peão avançado",
        "atração",
        "mate",
        "mate em 2",
        "meio-jogo",
        "promoção",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/0e1vxAEn/black#58"
    }
  },
  {
    "id": "lichess-001wr",
    "title": "Garfos · Lichess 001wr",
    "category": "Garfos",
    "difficulty": "beginner",
    "fen": "r4rk1/p3ppbp/Pp1q1np1/3PpbB1/2B5/2N2P2/1PPQ2PP/3RR1K1 b - - 0 18",
    "side": "b",
    "expected": "Qc5+",
    "solution": [
      "Qc5+",
      "Kh1",
      "Qxc4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Pirc Defense).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qc5+ Kh1 Qxc4. Rating 1033 · temas: vantagem, garfo, mestre, mestre vs mestre, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001wr",
      "rating": 1033,
      "themes": [
        "vantagem",
        "garfo",
        "mestre",
        "mestre vs mestre",
        "meio-jogo",
        "curto"
      ],
      "opening": "Pirc Defense",
      "gameUrl": "https://lichess.org/game/KnJ2mojX#35"
    }
  },
  {
    "id": "lichess-001xO",
    "title": "Sacrifícios · Lichess 001xO",
    "category": "Sacrifícios",
    "difficulty": "advanced",
    "fen": "k1r1b3/p1r1nppp/Bp1qpn2/2Np4/1P1P4/PQR1PN2/5PPP/2R3K1 b - - 1 19",
    "side": "b",
    "expected": "bxc5",
    "solution": [
      "bxc5",
      "Bxc8",
      "c4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: bxc5 Bxc8 c4. Rating 1806 · temas: vitória decisiva, mestre, mestre vs mestre, meio-jogo, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/001xO",
      "rating": 1806,
      "themes": [
        "vitória decisiva",
        "mestre",
        "mestre vs mestre",
        "meio-jogo",
        "sacrifício",
        "curto"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/fNCePFgY#37"
    }
  },
  {
    "id": "lichess-002KJ",
    "title": "Ataques descobertos · Lichess 002KJ",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "r3k2r/ppq1bppp/4pn2/2Ppn3/1P4bP/2P2N2/P3BPP1/RNBQ1RK1 w kq - 3 11",
    "side": "w",
    "expected": "Nxe5",
    "solution": [
      "Nxe5",
      "Qxe5",
      "Bxg4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann, variante do avanço).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxe5 Qxe5 Bxg4. Rating 1575 · temas: vitória decisiva, ataque descoberto, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/002KJ",
      "rating": 1575,
      "themes": [
        "vitória decisiva",
        "ataque descoberto",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann, variante do avanço",
      "gameUrl": "https://lichess.org/game/2NpTzh7O/black#20"
    }
  },
  {
    "id": "lichess-002Mm",
    "title": "Desvios · Lichess 002Mm",
    "category": "Desvios",
    "difficulty": "beginner",
    "fen": "rn1qrk2/ppp3pQ/3p1pP1/3Pp3/2P1P3/8/PP3PP1/R1B1K3 w Q - 3 17",
    "side": "w",
    "expected": "Qh8+",
    "solution": [
      "Qh8+",
      "Ke7",
      "Qxg7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Three Knights Opening).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh8+ Ke7 Qxg7#. Rating 918 · temas: desvio, mate, mate em 2, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/002Mm",
      "rating": 918,
      "themes": [
        "desvio",
        "mate",
        "mate em 2",
        "meio-jogo",
        "curto"
      ],
      "opening": "Three Knights Opening",
      "gameUrl": "https://lichess.org/game/wAkPv4uG/black#32"
    }
  },
  {
    "id": "lichess-0039T",
    "title": "Espetadas · Lichess 0039T",
    "category": "Espetadas",
    "difficulty": "beginner",
    "fen": "1r5r/p3kp2/4p2p/4P3/R4Pp1/6P1/P1P4P/4K2R b K - 2 25",
    "side": "b",
    "expected": "Rb1+",
    "solution": [
      "Rb1+",
      "Kf2",
      "Rxh1",
      "Rxa7+",
      "Kf8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rb1+ Kf2 Rxh1 Rxa7+ Kf8. Rating 1092 · temas: vitória decisiva, lance defensivo, final, longo, final de torres, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0039T",
      "rating": 1092,
      "themes": [
        "vitória decisiva",
        "lance defensivo",
        "final",
        "longo",
        "final de torres",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/BrtVeJlj#49"
    }
  },
  {
    "id": "lichess-003IX",
    "title": "Mate em um · Lichess 003IX",
    "category": "Mate em um",
    "difficulty": "advanced",
    "fen": "8/3pk3/R7/1R2PK1p/2PPn1r1/8/8/8 b - - 0 43",
    "side": "b",
    "expected": "Ng3#",
    "solution": [
      "Ng3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ng3#. Rating 1706 · temas: final, mate, mate em 1, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/003IX",
      "rating": 1706,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/576Btq56#85"
    }
  },
  {
    "id": "lichess-003S3",
    "title": "Cravadas · Lichess 003S3",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "1r3k1r/pNqnppb1/6pn/2p3Np/7P/2P2Q2/PP3PP1/R1B1K2R w KQ - 3 16",
    "side": "w",
    "expected": "Ne6+",
    "solution": [
      "Ne6+",
      "Kg8",
      "Nxc7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Modern Defense).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ne6+ Kg8 Nxc7. Rating 1319 · temas: vantagem, meio-jogo, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/003S3",
      "rating": 1319,
      "themes": [
        "vantagem",
        "meio-jogo",
        "cravada",
        "curto"
      ],
      "opening": "Modern Defense",
      "gameUrl": "https://lichess.org/game/Eu6S0GPA/black#30"
    }
  },
  {
    "id": "lichess-003mh",
    "title": "Sacrifícios · Lichess 003mh",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "4rk1r/1pp2p2/p2p3p/3N4/3P2q1/8/PPP5/1K2Q1NR w - - 2 24",
    "side": "w",
    "expected": "Qxe8+",
    "solution": [
      "Qxe8+",
      "Kxe8",
      "Nf6+",
      "Ke7",
      "Nxg4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxe8+ Kxe8 Nf6+ Ke7 Nxg4. Rating 1250 · temas: vantagem, atração, garfo, longo, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/003mh",
      "rating": 1250,
      "themes": [
        "vantagem",
        "atração",
        "garfo",
        "longo",
        "meio-jogo",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/HSa4keKZ/black#46"
    }
  },
  {
    "id": "lichess-0047P",
    "title": "Garfos · Lichess 0047P",
    "category": "Garfos",
    "difficulty": "advanced",
    "fen": "8/1N3k2/6p1/8/2P3P1/pr6/R7/5K2 b - - 2 56",
    "side": "b",
    "expected": "Rb1+",
    "solution": [
      "Rb1+",
      "Ke2",
      "Rb2+",
      "Kd1",
      "Rxa2"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rb1+ Ke2 Rb2+ Kd1 Rxa2. Rating 1766 · temas: vitória decisiva, final, rei exposto, garfo, longo, mestre.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0047P",
      "rating": 1766,
      "themes": [
        "vitória decisiva",
        "final",
        "rei exposto",
        "garfo",
        "longo",
        "mestre"
      ],
      "gameUrl": "https://lichess.org/game/Gb33KZKC#111"
    }
  },
  {
    "id": "lichess-004LZ",
    "title": "Promoção · Lichess 004LZ",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "8/7R/5p2/p7/7P/2p5/3k2N1/1K6 b - - 0 48",
    "side": "b",
    "expected": "c2+",
    "solution": [
      "c2+",
      "Ka2",
      "c1=Q",
      "Rd7+",
      "Ke2"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: c2+ Ka2 c1=Q Rd7+ Ke2. Rating 1215 · temas: peão avançado, vitória decisiva, lance defensivo, desvio, final, longo, promoção.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/004LZ",
      "rating": 1215,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "lance defensivo",
        "desvio",
        "final",
        "longo",
        "promoção"
      ],
      "gameUrl": "https://lichess.org/game/drahwNdj#95"
    }
  },
  {
    "id": "lichess-005jR",
    "title": "Promoção · Lichess 005jR",
    "category": "Promoção",
    "difficulty": "advanced",
    "fen": "8/5p1k/1P4pp/3Qn3/4BP2/6P1/1p2PK1P/2q5 b - - 2 34",
    "side": "b",
    "expected": "b1=Q",
    "solution": [
      "b1=Q",
      "Bxb1",
      "Ng4+",
      "Kf3",
      "Qh1+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: b1=Q Bxb1 Ng4+ Kf3 Qh1+. Rating 2745 · temas: peão avançado, vitória decisiva, final, longo, promoção.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/005jR",
      "rating": 2745,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "final",
        "longo",
        "promoção"
      ],
      "gameUrl": "https://lichess.org/game/ltr8kYV9#67"
    }
  },
  {
    "id": "lichess-008Y3",
    "title": "Ataques descobertos · Lichess 008Y3",
    "category": "Ataques descobertos",
    "difficulty": "beginner",
    "fen": "r5k1/1p1r1pp1/p3pnp1/2qN4/8/1Q5P/PP3PP1/3RR1K1 w - - 0 25",
    "side": "w",
    "expected": "Nxf6+",
    "solution": [
      "Nxf6+",
      "gxf6",
      "Rxd7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf6+ gxf6 Rxd7. Rating 1085 · temas: vantagem, ataque descoberto, ataque no flanco do rei, mestre, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/008Y3",
      "rating": 1085,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "ataque no flanco do rei",
        "mestre",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/jAILX5BH/black#48"
    }
  },
  {
    "id": "lichess-00CBU",
    "title": "Mate em dois · Lichess 00CBU",
    "category": "Mate em dois",
    "difficulty": "advanced",
    "fen": "8/2pR3p/pb4pk/8/5p1P/B6K/P1r5/6r1 w - - 4 40",
    "side": "w",
    "expected": "Bf8+",
    "solution": [
      "Bf8+",
      "Kh5",
      "Rxh7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bf8+ Kh5 Rxh7#. Rating 1836 · temas: desvio, final, mate, mate em 2, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00CBU",
      "rating": 1836,
      "themes": [
        "desvio",
        "final",
        "mate",
        "mate em 2",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/8sbUxgqT/black#78"
    }
  },
  {
    "id": "lichess-00DZe",
    "title": "Desvios · Lichess 00DZe",
    "category": "Desvios",
    "difficulty": "advanced",
    "fen": "8/5k2/7p/p1P1bPpP/Pp2P3/1P1p1K2/5B2/8 b - - 2 47",
    "side": "b",
    "expected": "g4+",
    "solution": [
      "g4+",
      "Ke3",
      "Bd4+",
      "Kxd3",
      "Bxf2"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: g4+ Ke3 Bd4+ Kxd3 Bxf2. Rating 2378 · temas: final de bispos, vitória decisiva, desvio, final, longo, mestre, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00DZe",
      "rating": 2378,
      "themes": [
        "final de bispos",
        "vitória decisiva",
        "desvio",
        "final",
        "longo",
        "mestre",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/MVHl8Zy9#93"
    }
  },
  {
    "id": "lichess-00F6y",
    "title": "Sacrifícios · Lichess 00F6y",
    "category": "Sacrifícios",
    "difficulty": "beginner",
    "fen": "2k3r1/pppb1prp/1q6/8/Q7/2P1R1P1/P4P1P/4R1K1 w - - 4 24",
    "side": "w",
    "expected": "Re8+",
    "solution": [
      "Re8+",
      "Bxe8",
      "Rxe8+",
      "Rxe8",
      "Qxe8#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Re8+ Bxe8 Rxe8+ Rxe8 Qxe8#. Rating 937 · temas: longo, mate, mate em 3, meio-jogo, ataque no flanco da dama, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00F6y",
      "rating": 937,
      "themes": [
        "longo",
        "mate",
        "mate em 3",
        "meio-jogo",
        "ataque no flanco da dama",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/Hii0fRVd/black#46"
    }
  },
  {
    "id": "lichess-00Tdk",
    "title": "Cravadas · Lichess 00Tdk",
    "category": "Cravadas",
    "difficulty": "beginner",
    "fen": "r6r/4kppp/2pNpnq1/p1P1n3/8/B3P3/PP1Q1PPP/3R1RK1 b - - 8 20",
    "side": "b",
    "expected": "Nf3+",
    "solution": [
      "Nf3+",
      "Kh1",
      "Nxd2"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nf3+ Kh1 Nxd2. Rating 1040 · temas: vitória decisiva, meio-jogo, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00Tdk",
      "rating": 1040,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "cravada",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/UgDWX5rx#39"
    }
  },
  {
    "id": "lichess-002IE",
    "title": "Garfos · Lichess 002IE",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "r3brk1/5pp1/p2qpn1p/P2pn3/2pP4/2P1PN2/5PPP/RB1QK2R w KQ - 0 17",
    "side": "w",
    "expected": "dxe5",
    "solution": [
      "dxe5",
      "Qe7",
      "exf6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (London System acelerado).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: dxe5 Qe7 exf6. Rating 1229 · temas: vantagem, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/002IE",
      "rating": 1229,
      "themes": [
        "vantagem",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "opening": "London System acelerado",
      "gameUrl": "https://lichess.org/game/fDwvVUIp/black#32"
    }
  },
  {
    "id": "lichess-002O7",
    "title": "Combinações · Lichess 002O7",
    "category": "Combinações",
    "difficulty": "beginner",
    "fen": "r3qrk1/2p2pp1/p2bpn1p/2ppN3/3P1Pb1/1PP1P1B1/P2N2PP/R2Q1RK1 w - - 1 15",
    "side": "w",
    "expected": "Nxg4",
    "solution": [
      "Nxg4",
      "Nxg4",
      "Qxg4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (London System acelerado).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxg4 Nxg4 Qxg4. Rating 1007 · temas: vitória decisiva, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/002O7",
      "rating": 1007,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "curto"
      ],
      "opening": "London System acelerado",
      "gameUrl": "https://lichess.org/game/dFEPPiEc/black#28"
    }
  },
  {
    "id": "lichess-007AS",
    "title": "Combinações · Lichess 007AS",
    "category": "Combinações",
    "difficulty": "intermediate",
    "fen": "1r2kb1r/3nnpp1/4p1bp/1NppP3/3P4/6N1/P2BBPPP/R3K2R w KQk - 1 18",
    "side": "w",
    "expected": "Nd6+",
    "solution": [
      "Nd6+",
      "Kd8",
      "Ba5+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann, variante do avanço).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nd6+ Kd8 Ba5+. Rating 1582 · temas: vitória decisiva, mestre, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/007AS",
      "rating": 1582,
      "themes": [
        "vitória decisiva",
        "mestre",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann, variante do avanço",
      "gameUrl": "https://lichess.org/game/Nfuw1Dug/black#34"
    }
  },
  {
    "id": "lichess-009Sz",
    "title": "Combinações · Lichess 009Sz",
    "category": "Combinações",
    "difficulty": "advanced",
    "fen": "r2qkb1r/pp4pp/4ppb1/3pN2B/3nnP2/2N5/PPP3PP/R1B1QRK1 w kq - 2 12",
    "side": "w",
    "expected": "Nxg6",
    "solution": [
      "Nxg6",
      "hxg6",
      "Bxg6+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann, variante da troca).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxg6 hxg6 Bxg6+. Rating 1725 · temas: vantagem, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/009Sz",
      "rating": 1725,
      "themes": [
        "vantagem",
        "abertura",
        "curto"
      ],
      "opening": "Caro-Kann, variante da troca",
      "gameUrl": "https://lichess.org/game/FrC1DVlf/black#22"
    }
  },
  {
    "id": "lichess-009Wc",
    "title": "Combinações · Lichess 009Wc",
    "category": "Combinações",
    "difficulty": "beginner",
    "fen": "1r3rk1/1pqN1pbp/p1p1pnp1/2N5/3P4/1QP5/PP3PPP/3RR1K1 b - - 3 19",
    "side": "b",
    "expected": "Nxd7",
    "solution": [
      "Nxd7",
      "Nxd7",
      "Qxd7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann, variante clássica).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxd7 Nxd7 Qxd7. Rating 1082 · temas: vitória decisiva, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/009Wc",
      "rating": 1082,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann, variante clássica",
      "gameUrl": "https://lichess.org/game/WnthPrdl#37"
    }
  },
  {
    "id": "lichess-009XT",
    "title": "Lances intermédios · Lichess 009XT",
    "category": "Lances intermédios",
    "difficulty": "advanced",
    "fen": "rn1qk2r/pp3ppp/3bp1N1/3p4/3Pn3/3BB3/PPP2PPP/RN1Q1RK1 b kq - 0 10",
    "side": "b",
    "expected": "Bxh2+",
    "solution": [
      "Bxh2+",
      "Kh1",
      "hxg6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann, variante da troca).",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxh2+ Kh1 hxg6. Rating 1896 · temas: vitória decisiva, lance intermédio, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/009XT",
      "rating": 1896,
      "themes": [
        "vitória decisiva",
        "lance intermédio",
        "abertura",
        "curto"
      ],
      "opening": "Caro-Kann, variante da troca",
      "gameUrl": "https://lichess.org/game/bf23N8Ng#19"
    }
  },
  {
    "id": "lichess-033ae",
    "title": "Mate em um · Lichess 033ae",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "2kr1b1r/3n1pp1/p1p1p1b1/2p4p/3PPB1P/1PP2P2/6P1/R3KB1R w KQ - 0 17",
    "side": "w",
    "expected": "Bxa6#",
    "solution": [
      "Bxa6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxa6#. Rating 939 · temas: mate Boden, mestre, mate, mate em 1, meio-jogo, um lance, ataque no flanco da dama.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/033ae",
      "rating": 939,
      "themes": [
        "mate Boden",
        "mestre",
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance",
        "ataque no flanco da dama"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/Bep1SHhP/black#32"
    }
  },
  {
    "id": "lichess-0738S",
    "title": "Mate em um · Lichess 0738S",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "1k1r3r/nppbqpp1/pN2pn1p/8/3P4/P2BPNP1/1PQ2PP1/2R1K2R w K - 4 15",
    "side": "w",
    "expected": "Qxc7#",
    "solution": [
      "Qxc7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxc7#. Rating 975 · temas: mate, mate em 1, meio-jogo, um lance, ataque no flanco da dama.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0738S",
      "rating": 975,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance",
        "ataque no flanco da dama"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/BTx88m26/black#28"
    }
  },
  {
    "id": "lichess-01rgi",
    "title": "Mate em um · Lichess 01rgi",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "r2qkbnr/pp1npppb/2p4p/7P/2P1N3/3B1N2/PP2QPP1/R1B1K2R w KQkq - 1 11",
    "side": "w",
    "expected": "Nd6#",
    "solution": [
      "Nd6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nd6#. Rating 993 · temas: mate, mate em 1, um lance, abertura, cravada, mate abafado.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01rgi",
      "rating": 993,
      "themes": [
        "mate",
        "mate em 1",
        "um lance",
        "abertura",
        "cravada",
        "mate abafado"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/qGETyzwU/black#20"
    }
  },
  {
    "id": "lichess-02P4S",
    "title": "Mate em um · Lichess 02P4S",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "r1bq1rk1/ppp3p1/7p/4Pp1Q/2P1p3/P3P1P1/1PnNKPP1/3R1B1R b - - 0 15",
    "side": "b",
    "expected": "Qd3#",
    "solution": [
      "Qd3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qd3#. Rating 1107 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02P4S",
      "rating": 1107,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/se6nqS8X#29"
    }
  },
  {
    "id": "lichess-01Qv4",
    "title": "Mate em um · Lichess 01Qv4",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "r4bnr/ppq2Qp1/2pkPn1p/3p4/3P3P/8/PPP5/RNB1K1NR w KQ - 5 15",
    "side": "w",
    "expected": "Bf4#",
    "solution": [
      "Bf4#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bf4#. Rating 1140 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01Qv4",
      "rating": 1140,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/OR319prB/black#28"
    }
  },
  {
    "id": "lichess-04dFj",
    "title": "Mate em um · Lichess 04dFj",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "2r2rk1/1b1n1pp1/p3p2p/qp1pP3/1P6/3BPNP1/P2KQPP1/3R3R b - - 0 18",
    "side": "b",
    "expected": "Qxb4#",
    "solution": [
      "Qxb4#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxb4#. Rating 1302 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04dFj",
      "rating": 1302,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/OFCV5L4d#35"
    }
  },
  {
    "id": "lichess-00KgR",
    "title": "Mate em um · Lichess 00KgR",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "7k/1pq3p1/2p2r1p/3pPQ2/1p1P4/7P/1rB4K/5R2 w - - 0 36",
    "side": "w",
    "expected": "Qh7#",
    "solution": [
      "Qh7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh7#. Rating 819 · temas: final, mate, mate em 1, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00KgR",
      "rating": 819,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/8f0kmTFT/black#70"
    }
  },
  {
    "id": "lichess-03slg",
    "title": "Mate em um · Lichess 03slg",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "rnbq1bkr/pppn2pp/4p3/7Q/2B5/8/PPPP1PPP/RNB1K2R w KQ - 0 8",
    "side": "w",
    "expected": "Bxe6#",
    "solution": [
      "Bxe6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Pirc Defense).",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxe6#. Rating 867 · temas: ataque no flanco do rei, mate, mate em 1, um lance, abertura.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03slg",
      "rating": 867,
      "themes": [
        "ataque no flanco do rei",
        "mate",
        "mate em 1",
        "um lance",
        "abertura"
      ],
      "opening": "Pirc Defense",
      "gameUrl": "https://lichess.org/game/ulM8ZzHV/black#14"
    }
  },
  {
    "id": "lichess-01UaM",
    "title": "Mate em um · Lichess 01UaM",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "8/8/p4nk1/Pp2Br2/8/2P3PK/1P3r1P/4Q3 b - - 6 46",
    "side": "b",
    "expected": "Rh5#",
    "solution": [
      "Rh5#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rh5#. Rating 928 · temas: final, mate, mate em 1, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01UaM",
      "rating": 928,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/rcKp52nw#91"
    }
  },
  {
    "id": "lichess-029AH",
    "title": "Mate em um · Lichess 029AH",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "5r1k/6rn/2Qp3p/5B2/4p3/P7/5qPP/R3R1NK b - - 0 38",
    "side": "b",
    "expected": "Qxg2#",
    "solution": [
      "Qxg2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxg2#. Rating 954 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/029AH",
      "rating": 954,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/6IDBZKGw#75"
    }
  },
  {
    "id": "lichess-0104L",
    "title": "Mate em um · Lichess 0104L",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "6k1/pQ3pp1/7p/8/3P4/6Pb/PPR2r1P/6K1 b - - 0 25",
    "side": "b",
    "expected": "Rf1#",
    "solution": [
      "Rf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rf1#. Rating 996 · temas: final, mate, mate em 1, um lance, mate da ópera.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0104L",
      "rating": 996,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance",
        "mate da ópera"
      ],
      "gameUrl": "https://lichess.org/game/3aGTwTFn#49"
    }
  },
  {
    "id": "lichess-07KaV",
    "title": "Mate em um · Lichess 07KaV",
    "category": "Mate em um",
    "difficulty": "beginner",
    "fen": "8/5pk1/1P4p1/2Np1r2/3Pp3/2P2nRP/1R2KP2/r7 b - - 0 53",
    "side": "b",
    "expected": "Re1#",
    "solution": [
      "Re1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Re1#. Rating 1061 · temas: final, mate em gancho, mate, mate em 1, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/07KaV",
      "rating": 1061,
      "themes": [
        "final",
        "mate em gancho",
        "mate",
        "mate em 1",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/0JuULUFB#105"
    }
  },
  {
    "id": "lichess-08cL0",
    "title": "Mate em um · Lichess 08cL0",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "4Q3/7k/P7/7N/8/1nb3P1/3r4/1K6 b - - 2 66",
    "side": "b",
    "expected": "Rb2#",
    "solution": [
      "Rb2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rb2#. Rating 1121 · temas: final, mate, mate em 1, um lance, mate da ópera.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/08cL0",
      "rating": 1121,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance",
        "mate da ópera"
      ],
      "gameUrl": "https://lichess.org/game/AVRQlyD0#131"
    }
  },
  {
    "id": "lichess-06Moh",
    "title": "Mate em um · Lichess 06Moh",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "r1b2rk1/p4p1p/4p1p1/1pq4n/2P3N1/2Q5/P1B3PP/R4R1K w - - 0 23",
    "side": "w",
    "expected": "Nh6#",
    "solution": [
      "Nh6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nh6#. Rating 1183 · temas: mate, mate em 1, meio-jogo, um lance.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/06Moh",
      "rating": 1183,
      "themes": [
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance"
      ],
      "gameUrl": "https://lichess.org/game/sVXKgfqP/black#44"
    }
  },
  {
    "id": "lichess-02hO3",
    "title": "Mate em um · Lichess 02hO3",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "8/1b6/pk2p3/1p1pb3/1P2PP2/P1PBK1P1/3R2rr/1N1R4 b - - 0 35",
    "side": "b",
    "expected": "Rxg3#",
    "solution": [
      "Rxg3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxg3#. Rating 1294 · temas: mestre, mestre vs mestre, mate, mate em 1, meio-jogo, um lance, mate Pillsbury.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02hO3",
      "rating": 1294,
      "themes": [
        "mestre",
        "mestre vs mestre",
        "mate",
        "mate em 1",
        "meio-jogo",
        "um lance",
        "mate Pillsbury"
      ],
      "gameUrl": "https://lichess.org/game/RfNxpqNZ#69"
    }
  },
  {
    "id": "lichess-06aAU",
    "title": "Mate em um · Lichess 06aAU",
    "category": "Mate em um",
    "difficulty": "intermediate",
    "fen": "8/3r2p1/3kp3/6Q1/1P3K2/r7/8/8 w - - 3 57",
    "side": "w",
    "expected": "Qc5#",
    "solution": [
      "Qc5#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um xeque que tire todas as casas de fuga ao rei adversário.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 1 lances (1 teu e 0 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qc5#. Rating 1440 · temas: final, mate, mate em 1, um lance, final de dama e torre.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/06aAU",
      "rating": 1440,
      "themes": [
        "final",
        "mate",
        "mate em 1",
        "um lance",
        "final de dama e torre"
      ],
      "gameUrl": "https://lichess.org/game/1QP4k5jX/black#112"
    }
  },
  {
    "id": "lichess-00zNz",
    "title": "Mate em dois · Lichess 00zNz",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "r1bqk2r/pp1np1bp/2p5/3pNp2/3P1B2/4P3/PPP2PPP/R2QK2R w KQkq - 0 11",
    "side": "w",
    "expected": "Qh5+",
    "solution": [
      "Qh5+",
      "Kf8",
      "Qf7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh5+ Kf8 Qf7#. Rating 1126 · temas: mate, mate em 2, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00zNz",
      "rating": 1126,
      "themes": [
        "mate",
        "mate em 2",
        "abertura",
        "curto"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/kZTBqbqj/black#20"
    }
  },
  {
    "id": "lichess-01mxD",
    "title": "Mate em dois · Lichess 01mxD",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "rn3rk1/p1b2ppp/1p1qp3/1P1p2n1/3P4/PN1QPN2/5PPP/R3BRK1 b - - 0 17",
    "side": "b",
    "expected": "Nxf3+",
    "solution": [
      "Nxf3+",
      "gxf3",
      "Qxh2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf3+ gxf3 Qxh2#. Rating 1173 · temas: ataque no flanco do rei, mate, mate em 2, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01mxD",
      "rating": 1173,
      "themes": [
        "ataque no flanco do rei",
        "mate",
        "mate em 2",
        "abertura",
        "curto"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/gtjH4VlN#33"
    }
  },
  {
    "id": "lichess-02nli",
    "title": "Mate em dois · Lichess 02nli",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "r2q2rk/pp1n2np/2p5/3pPp2/3P1Q1N/8/PPP2PPP/R4RK1 w - f6 0 19",
    "side": "w",
    "expected": "Ng6+",
    "solution": [
      "Ng6+",
      "hxg6",
      "Qh6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ng6+ hxg6 Qh6#. Rating 1626 · temas: ataque no flanco do rei, mate, mate em 2, meio-jogo, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02nli",
      "rating": 1626,
      "themes": [
        "ataque no flanco do rei",
        "mate",
        "mate em 2",
        "meio-jogo",
        "sacrifício",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/sSP76jaR/black#36"
    }
  },
  {
    "id": "lichess-05Kk4",
    "title": "Mate em dois · Lichess 05Kk4",
    "category": "Mate em dois",
    "difficulty": "advanced",
    "fen": "1k1r3r/pp1nbpp1/2p1pn1p/q4b2/3P4/1BP1BN1P/PP1NQPP1/2KR3R b - - 2 16",
    "side": "b",
    "expected": "Qxc3+",
    "solution": [
      "Qxc3+",
      "bxc3",
      "Ba3#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxc3+ bxc3 Ba3#. Rating 1914 · temas: mate Boden, mate, mate em 2, meio-jogo, ataque no flanco da dama, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05Kk4",
      "rating": 1914,
      "themes": [
        "mate Boden",
        "mate",
        "mate em 2",
        "meio-jogo",
        "ataque no flanco da dama",
        "sacrifício",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/4haYPkvo#31"
    }
  },
  {
    "id": "lichess-04QBi",
    "title": "Mate em dois · Lichess 04QBi",
    "category": "Mate em dois",
    "difficulty": "advanced",
    "fen": "2kr1b1r/pp1n1ppp/Q1p1pn2/8/4PBq1/5N2/PPP1BPPP/2KR3R w - - 8 13",
    "side": "w",
    "expected": "Qxc6+",
    "solution": [
      "Qxc6+",
      "bxc6",
      "Ba6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxc6+ bxc6 Ba6#. Rating 1961 · temas: limpeza de linha, mate, mate em 2, meio-jogo, ataque no flanco da dama, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04QBi",
      "rating": 1961,
      "themes": [
        "limpeza de linha",
        "mate",
        "mate em 2",
        "meio-jogo",
        "ataque no flanco da dama",
        "sacrifício",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/1nCYT0f6/black#24"
    }
  },
  {
    "id": "lichess-03IMR",
    "title": "Mate em dois · Lichess 03IMR",
    "category": "Mate em dois",
    "difficulty": "advanced",
    "fen": "r2qkb1r/pp3ppp/1n2pn2/1N3b2/Q2P4/5N2/PP3PPP/R1B1R1K1 w kq - 2 12",
    "side": "w",
    "expected": "Nd6+",
    "solution": [
      "Nd6+",
      "Ke7",
      "Nxf5#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nd6+ Ke7 Nxf5#. Rating 2121 · temas: xeque descoberto, xeque duplo, mate, mate em 2, abertura, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03IMR",
      "rating": 2121,
      "themes": [
        "xeque descoberto",
        "xeque duplo",
        "mate",
        "mate em 2",
        "abertura",
        "cravada",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/0XON1rQ3/black#22"
    }
  },
  {
    "id": "lichess-02ahl",
    "title": "Mate em dois · Lichess 02ahl",
    "category": "Mate em dois",
    "difficulty": "beginner",
    "fen": "2k5/ppp2Bpp/8/8/5b2/1KP5/PP5r/3R4 w - - 0 23",
    "side": "w",
    "expected": "Be6+",
    "solution": [
      "Be6+",
      "Kb8",
      "Rd8#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Be6+ Kb8 Rd8#. Rating 863 · temas: mate na última fila, final, mate, mate em 2, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02ahl",
      "rating": 863,
      "themes": [
        "mate na última fila",
        "final",
        "mate",
        "mate em 2",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/MbzNK0p0/black#44"
    }
  },
  {
    "id": "lichess-02MTH",
    "title": "Mate em dois · Lichess 02MTH",
    "category": "Mate em dois",
    "difficulty": "beginner",
    "fen": "6kr/pp6/7p/3P4/6nb/NQP5/PP4PP/4rRK1 b - - 2 28",
    "side": "b",
    "expected": "Bf2+",
    "solution": [
      "Bf2+",
      "Kh1",
      "Rxf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bf2+ Kh1 Rxf1#. Rating 957 · temas: desvio, mate, mate em 2, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02MTH",
      "rating": 957,
      "themes": [
        "desvio",
        "mate",
        "mate em 2",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/o6URxJVp#55"
    }
  },
  {
    "id": "lichess-01l8L",
    "title": "Mate em dois · Lichess 01l8L",
    "category": "Mate em dois",
    "difficulty": "beginner",
    "fen": "3r2rk/1p2qpp1/p2pbR1p/8/8/3B4/PPPQ1PPP/3R2K1 w - - 2 25",
    "side": "w",
    "expected": "Rxh6+",
    "solution": [
      "Rxh6+",
      "gxh6",
      "Qxh6#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxh6+ gxh6 Qxh6#. Rating 1008 · temas: ataque no flanco do rei, mate, mate em 2, meio-jogo, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01l8L",
      "rating": 1008,
      "themes": [
        "ataque no flanco do rei",
        "mate",
        "mate em 2",
        "meio-jogo",
        "sacrifício",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/2v3NoJFT/black#48"
    }
  },
  {
    "id": "lichess-03MPp",
    "title": "Mate em dois · Lichess 03MPp",
    "category": "Mate em dois",
    "difficulty": "beginner",
    "fen": "2Q2r1k/1p4pp/p3Q3/8/3q3P/6P1/1P3RB1/5bK1 b - - 0 31",
    "side": "b",
    "expected": "Qxf2+",
    "solution": [
      "Qxf2+",
      "Kh2",
      "Qxg2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxf2+ Kh2 Qxg2#. Rating 1083 · temas: mate, mate em 2, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03MPp",
      "rating": 1083,
      "themes": [
        "mate",
        "mate em 2",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/SvEaN6a0#61"
    }
  },
  {
    "id": "lichess-01Xzx",
    "title": "Mate em dois · Lichess 01Xzx",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "3r2k1/2R1qpp1/7p/8/5Q2/1PP5/5PPP/3r1RK1 b - - 0 26",
    "side": "b",
    "expected": "Rxf1+",
    "solution": [
      "Rxf1+",
      "Kxf1",
      "Rd1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxf1+ Kxf1 Rd1#. Rating 1144 · temas: atração, final, mate, mate em 2, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01Xzx",
      "rating": 1144,
      "themes": [
        "atração",
        "final",
        "mate",
        "mate em 2",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/lgUG6A1I#51"
    }
  },
  {
    "id": "lichess-04Scy",
    "title": "Mate em dois · Lichess 04Scy",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "8/1p4Bp/8/1bP3k1/4rp2/pB6/P2R2PP/6K1 b - - 0 40",
    "side": "b",
    "expected": "Re1+",
    "solution": [
      "Re1+",
      "Kf2",
      "Rf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Re1+ Kf2 Rf1#. Rating 1226 · temas: final, mestre, mate, mate em 2, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04Scy",
      "rating": 1226,
      "themes": [
        "final",
        "mestre",
        "mate",
        "mate em 2",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/JjJnHTRI#79"
    }
  },
  {
    "id": "lichess-03VYl",
    "title": "Mate em dois · Lichess 03VYl",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "r1b1rn1k/p3qp1P/1p4pQ/3pP1N1/3p1P2/1P6/P7/2R3KR w - - 2 32",
    "side": "w",
    "expected": "Qg7+",
    "solution": [
      "Qg7+",
      "Kxg7",
      "h8=Q#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qg7+ Kxg7 h8=Q#. Rating 1355 · temas: peão avançado, atração, ataque no flanco do rei, mate, mate em 2, meio-jogo, promoção, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03VYl",
      "rating": 1355,
      "themes": [
        "peão avançado",
        "atração",
        "ataque no flanco do rei",
        "mate",
        "mate em 2",
        "meio-jogo",
        "promoção",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/6D2XtIJ1/black#62"
    }
  },
  {
    "id": "lichess-00rNc",
    "title": "Mate em dois · Lichess 00rNc",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "1q5r/p3kpp1/2Q1p2p/3pP2P/2n3P1/2N2P2/PrP1N3/K3R2R b - - 1 26",
    "side": "b",
    "expected": "Rxa2+",
    "solution": [
      "Rxa2+",
      "Nxa2",
      "Qb2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxa2+ Nxa2 Qb2#. Rating 1463 · temas: limpeza de linha, mate, mate em 2, meio-jogo, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00rNc",
      "rating": 1463,
      "themes": [
        "limpeza de linha",
        "mate",
        "mate em 2",
        "meio-jogo",
        "sacrifício",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/nyOQHpNP#51"
    }
  },
  {
    "id": "lichess-042G3",
    "title": "Mate em dois · Lichess 042G3",
    "category": "Mate em dois",
    "difficulty": "intermediate",
    "fen": "6rk/5prp/p4Q2/1p1bP1q1/7R/3B4/2P3PP/6RK b - - 4 29",
    "side": "b",
    "expected": "Bxg2+",
    "solution": [
      "Bxg2+",
      "Rxg2",
      "Qxg2#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxg2+ Rxg2 Qxg2#. Rating 1640 · temas: mate, mate em 2, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/042G3",
      "rating": 1640,
      "themes": [
        "mate",
        "mate em 2",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/oTNbgDAC#57"
    }
  },
  {
    "id": "lichess-05JMW",
    "title": "Mate em dois · Lichess 05JMW",
    "category": "Mate em dois",
    "difficulty": "advanced",
    "fen": "2bnN2r/r4ppp/p3p2k/1p2N3/1b4PP/8/PP3P2/2KR3R w - - 0 21",
    "side": "w",
    "expected": "g5+",
    "solution": [
      "g5+",
      "Kh5",
      "Nxg7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma sequência forçada de xeque: primeiro um, depois o mate.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: g5+ Kh5 Nxg7#. Rating 1843 · temas: desvio, mate, mate em 2, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05JMW",
      "rating": 1843,
      "themes": [
        "desvio",
        "mate",
        "mate em 2",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/q79LzrAQ/black#40"
    }
  },
  {
    "id": "lichess-03Vfo",
    "title": "Garfos · Lichess 03Vfo",
    "category": "Garfos",
    "difficulty": "beginner",
    "fen": "r2r2k1/pp2bppp/2N1p3/3q4/3P4/P3B2P/1P3PP1/R2b1RK1 w - - 0 16",
    "side": "w",
    "expected": "Nxe7+",
    "solution": [
      "Nxe7+",
      "Kh8",
      "Nxd5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxe7+ Kh8 Nxd5. Rating 919 · temas: vitória decisiva, garfo, peça pendurada, mestre, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03Vfo",
      "rating": 919,
      "themes": [
        "vitória decisiva",
        "garfo",
        "peça pendurada",
        "mestre",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/oGkrRS2q/black#30"
    }
  },
  {
    "id": "lichess-00s16",
    "title": "Garfos · Lichess 00s16",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "1rbqk2r/1p3ppp/p3pn2/8/1b1P4/2N2N1P/PP3PP1/R2QKB1R w KQk - 0 11",
    "side": "w",
    "expected": "Qa4+",
    "solution": [
      "Qa4+",
      "b5",
      "Qxb4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qa4+ b5 Qxb4. Rating 1149 · temas: vitória decisiva, garfo, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00s16",
      "rating": 1149,
      "themes": [
        "vitória decisiva",
        "garfo",
        "abertura",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/sflO7yGm/black#20"
    }
  },
  {
    "id": "lichess-04SC7",
    "title": "Garfos · Lichess 04SC7",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "2r2rk1/1p3pp1/p1nq3p/2Rpp3/3P4/P2QPN1P/1P3PP1/2R3K1 b - - 1 18",
    "side": "b",
    "expected": "e4",
    "solution": [
      "e4",
      "Qb3",
      "exf3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: e4 Qb3 exf3. Rating 1345 · temas: vitória decisiva, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04SC7",
      "rating": 1345,
      "themes": [
        "vitória decisiva",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/4omJAvJT#35"
    }
  },
  {
    "id": "lichess-01Vfj",
    "title": "Garfos · Lichess 01Vfj",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "r2qr3/pp3pkp/5bp1/1N1p4/8/2P5/PP3PPP/R2QR1K1 w - - 1 16",
    "side": "w",
    "expected": "Rxe8",
    "solution": [
      "Rxe8",
      "Qxe8",
      "Nc7",
      "Qc6",
      "Nxa8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe8 Qxe8 Nc7 Qc6 Nxa8. Rating 1410 · temas: vitória decisiva, garfo, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01Vfj",
      "rating": 1410,
      "themes": [
        "vitória decisiva",
        "garfo",
        "longo",
        "meio-jogo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/EvSb3Oql/black#30"
    }
  },
  {
    "id": "lichess-00oGl",
    "title": "Garfos · Lichess 00oGl",
    "category": "Garfos",
    "difficulty": "advanced",
    "fen": "4rbk1/Bpq2rpp/2p2n2/8/8/1Q4N1/PPP2PPP/R3R1K1 b - - 0 18",
    "side": "b",
    "expected": "Rxe1+",
    "solution": [
      "Rxe1+",
      "Rxe1",
      "Qa5",
      "Re2",
      "Qxa7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe1+ Rxe1 Qa5 Re2 Qxa7. Rating 1723 · temas: vantagem, garfo, longo, mestre, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00oGl",
      "rating": 1723,
      "themes": [
        "vantagem",
        "garfo",
        "longo",
        "mestre",
        "meio-jogo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/mIp5Gez1#35"
    }
  },
  {
    "id": "lichess-01xmi",
    "title": "Garfos · Lichess 01xmi",
    "category": "Garfos",
    "difficulty": "advanced",
    "fen": "r1bqk2r/pp3ppp/4p1n1/2bnP3/8/3B1N2/PP2QPPP/RNB2RK1 w kq - 2 11",
    "side": "w",
    "expected": "Bxg6",
    "solution": [
      "Bxg6",
      "fxg6",
      "Qb5+",
      "Bd7",
      "Qxc5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxg6 fxg6 Qb5+ Bd7 Qxc5. Rating 1980 · temas: limpeza de linha, vitória decisiva, garfo, longo, abertura.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01xmi",
      "rating": 1980,
      "themes": [
        "limpeza de linha",
        "vitória decisiva",
        "garfo",
        "longo",
        "abertura"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/SbKuJPQI/black#20"
    }
  },
  {
    "id": "lichess-05mag",
    "title": "Garfos · Lichess 05mag",
    "category": "Garfos",
    "difficulty": "beginner",
    "fen": "b1r3k1/Q3bppp/4pn2/1p3B2/4pP2/6P1/1PP4P/2B2RK1 b - - 0 22",
    "side": "b",
    "expected": "Bc5+",
    "solution": [
      "Bc5+",
      "Qxc5",
      "Rxc5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bc5+ Qxc5 Rxc5. Rating 880 · temas: vantagem, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05mag",
      "rating": 880,
      "themes": [
        "vantagem",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/sDgFxIKW#43"
    }
  },
  {
    "id": "lichess-031PB",
    "title": "Garfos · Lichess 031PB",
    "category": "Garfos",
    "difficulty": "beginner",
    "fen": "3r2bk/R1R4p/6p1/6b1/P7/7P/5PP1/6K1 b - - 2 40",
    "side": "b",
    "expected": "Rd1+",
    "solution": [
      "Rd1+",
      "Kh2",
      "Bf4+",
      "g3",
      "Bxc7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rd1+ Kh2 Bf4+ g3 Bxc7. Rating 953 · temas: vantagem, final, garfo, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/031PB",
      "rating": 953,
      "themes": [
        "vantagem",
        "final",
        "garfo",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/NT05Kx1X#79"
    }
  },
  {
    "id": "lichess-02bRz",
    "title": "Garfos · Lichess 02bRz",
    "category": "Garfos",
    "difficulty": "beginner",
    "fen": "4r1k1/3pqpp1/5r2/Q7/8/5N2/PP3BPP/3R1K1R b - - 0 23",
    "side": "b",
    "expected": "Qe2+",
    "solution": [
      "Qe2+",
      "Kg1",
      "Qxd1+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qe2+ Kg1 Qxd1+. Rating 1002 · temas: vitória decisiva, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02bRz",
      "rating": 1002,
      "themes": [
        "vitória decisiva",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/eqIPvKQL#45"
    }
  },
  {
    "id": "lichess-02Gk6",
    "title": "Garfos · Lichess 02Gk6",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "r4rk1/p1p2ppp/1bq5/3N4/3n2Q1/7P/P5P1/3R1R1K w - - 2 25",
    "side": "w",
    "expected": "Ne7+",
    "solution": [
      "Ne7+",
      "Kh8",
      "Nxc6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ne7+ Kh8 Nxc6. Rating 1129 · temas: vantagem, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02Gk6",
      "rating": 1129,
      "themes": [
        "vantagem",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/cwUiT84t/black#48"
    }
  },
  {
    "id": "lichess-04fJP",
    "title": "Garfos · Lichess 04fJP",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "r5k1/5ppp/ppN1bb2/2pr4/4N3/P3R3/1P3PPP/4R1K1 w - - 9 24",
    "side": "w",
    "expected": "Nxf6+",
    "solution": [
      "Nxf6+",
      "gxf6",
      "Ne7+",
      "Kf8",
      "Nxd5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf6+ gxf6 Ne7+ Kf8 Nxd5. Rating 1178 · temas: vantagem, garfo, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04fJP",
      "rating": 1178,
      "themes": [
        "vantagem",
        "garfo",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/VxlxwDG8/black#46"
    }
  },
  {
    "id": "lichess-02AeY",
    "title": "Garfos · Lichess 02AeY",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "8/4k3/4p3/p2pP3/2pPb3/2K1P2B/PP2r3/4N1R1 b - - 4 54",
    "side": "b",
    "expected": "Rxe3+",
    "solution": [
      "Rxe3+",
      "Kd2",
      "Rxh3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe3+ Kd2 Rxh3. Rating 1295 · temas: vantagem, final, garfo, mestre, mestre vs mestre, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02AeY",
      "rating": 1295,
      "themes": [
        "vantagem",
        "final",
        "garfo",
        "mestre",
        "mestre vs mestre",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/7db6HE38#107"
    }
  },
  {
    "id": "lichess-05A4L",
    "title": "Garfos · Lichess 05A4L",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "3r2k1/2p1bpp1/4p2p/p1nBP3/1p1n1P2/2P1B2N/PP4PP/2KN2R1 b - - 0 21",
    "side": "b",
    "expected": "Ne2+",
    "solution": [
      "Ne2+",
      "Kc2",
      "Nxg1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ne2+ Kc2 Nxg1. Rating 1423 · temas: vantagem, garfo, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05A4L",
      "rating": 1423,
      "themes": [
        "vantagem",
        "garfo",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/lbSzZPaf#41"
    }
  },
  {
    "id": "lichess-01243",
    "title": "Garfos · Lichess 01243",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "r7/pp1Qp1B1/3b4/3k4/4q3/8/PP3PP1/5K2 w - - 5 35",
    "side": "w",
    "expected": "Qxb7+",
    "solution": [
      "Qxb7+",
      "Ke6",
      "Qxe4+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxb7+ Ke6 Qxe4+. Rating 1556 · temas: vitória decisiva, desvio, final, garfo, mestre, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01243",
      "rating": 1556,
      "themes": [
        "vitória decisiva",
        "desvio",
        "final",
        "garfo",
        "mestre",
        "curto",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/dfLW8TS1/black#68"
    }
  },
  {
    "id": "lichess-04XGp",
    "title": "Garfos · Lichess 04XGp",
    "category": "Garfos",
    "difficulty": "intermediate",
    "fen": "3r1rk1/pp3ppp/n6q/3PP3/3N2Q1/2P5/P5PP/5R1K w - - 3 21",
    "side": "w",
    "expected": "Nf5",
    "solution": [
      "Nf5",
      "Qg6",
      "Ne7+",
      "Kh8",
      "Nxg6+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é um lance de cavalo.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nf5 Qg6 Ne7+ Kh8 Nxg6+. Rating 1691 · temas: vantagem, garfo, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04XGp",
      "rating": 1691,
      "themes": [
        "vantagem",
        "garfo",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/6JWCpvaS/black#40"
    }
  },
  {
    "id": "lichess-03kAQ",
    "title": "Garfos · Lichess 03kAQ",
    "category": "Garfos",
    "difficulty": "advanced",
    "fen": "8/3n4/5k1p/1pPBp2K/1P5P/8/8/8 b - - 2 51",
    "side": "b",
    "expected": "Kg7",
    "solution": [
      "Kg7",
      "Kg4",
      "Nf6+",
      "Kf5",
      "Nxd5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque duas peças ao mesmo tempo.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kg7 Kg4 Nf6+ Kf5 Nxd5. Rating 1796 · temas: vitória decisiva, final, garfo, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03kAQ",
      "rating": 1796,
      "themes": [
        "vitória decisiva",
        "final",
        "garfo",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/dIvbj1Il#101"
    }
  },
  {
    "id": "lichess-0BTSu",
    "title": "Cravadas · Lichess 0BTSu",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "rn2kb1r/1b3ppp/p1p1pn2/qp2N3/3P4/1P2PN2/PB1Q1PPP/R3KB1R b KQkq - 5 10",
    "side": "b",
    "expected": "Bb4",
    "solution": [
      "Bb4",
      "a3",
      "Bxd2+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Semi-Slav Defense).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bb4 a3 Bxd2+. Rating 1150 · temas: vitória decisiva, abertura, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0BTSu",
      "rating": 1150,
      "themes": [
        "vitória decisiva",
        "abertura",
        "cravada",
        "curto"
      ],
      "opening": "Semi-Slav Defense",
      "gameUrl": "https://lichess.org/game/Ucaw4DSt#19"
    }
  },
  {
    "id": "lichess-09sh1",
    "title": "Cravadas · Lichess 09sh1",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "2rq1rk1/1pb1nppp/2n5/1B1pPp2/1P1B1P2/P1N5/2P3PP/R2Q1RK1 b - - 0 15",
    "side": "b",
    "expected": "Nxd4",
    "solution": [
      "Nxd4",
      "Qxd4",
      "Bb6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxd4 Qxd4 Bb6. Rating 1260 · temas: vantagem, meio-jogo, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/09sh1",
      "rating": 1260,
      "themes": [
        "vantagem",
        "meio-jogo",
        "cravada",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/IFsqo3m2#29"
    }
  },
  {
    "id": "lichess-0EXTk",
    "title": "Cravadas · Lichess 0EXTk",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "r4r1k/1bq1b1p1/pp1pBn1p/5N2/3N1BnP/2P1P3/PPQ2PP1/1K4RR b - - 0 18",
    "side": "b",
    "expected": "Be4",
    "solution": [
      "Be4",
      "Qxe4",
      "Nxe4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Indian Defense).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Be4 Qxe4 Nxe4. Rating 1382 · temas: vantagem, mestre, meio-jogo, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0EXTk",
      "rating": 1382,
      "themes": [
        "vantagem",
        "mestre",
        "meio-jogo",
        "cravada",
        "curto"
      ],
      "opening": "Indian Defense",
      "gameUrl": "https://lichess.org/game/iSVGVnN4#35"
    }
  },
  {
    "id": "lichess-0EIYp",
    "title": "Cravadas · Lichess 0EIYp",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "r3k1nr/pp2bppp/4p3/P1PpP1P1/8/1qP1BQ1P/5P2/RN2K2R b KQkq - 0 16",
    "side": "b",
    "expected": "Qb2",
    "solution": [
      "Qb2",
      "Qe2",
      "Qxa1",
      "Qb5+",
      "Kf8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qb2 Qe2 Qxa1 Qb5+ Kf8. Rating 1637 · temas: vantagem, longo, meio-jogo, cravada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0EIYp",
      "rating": 1637,
      "themes": [
        "vantagem",
        "longo",
        "meio-jogo",
        "cravada"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/JdjVcK1u#31"
    }
  },
  {
    "id": "lichess-0Fmi4",
    "title": "Cravadas · Lichess 0Fmi4",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "r3k2r/pp3ppp/4p3/3qn3/8/8/P1P2PPP/R1BQ1RK1 w kq - 0 14",
    "side": "w",
    "expected": "Qxd5",
    "solution": [
      "Qxd5",
      "exd5",
      "Re1",
      "f6",
      "f4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxd5 exd5 Re1 f6 f4. Rating 1673 · temas: vitória decisiva, longo, meio-jogo, cravada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Fmi4",
      "rating": 1673,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "cravada"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/GApjKRmp/black#26"
    }
  },
  {
    "id": "lichess-02a9L",
    "title": "Cravadas · Lichess 02a9L",
    "category": "Cravadas",
    "difficulty": "beginner",
    "fen": "7k/1p1rp1bp/pB4p1/4rp2/P4Q2/2P4P/1P3PP1/4R1K1 b - - 1 34",
    "side": "b",
    "expected": "Rxe1+",
    "solution": [
      "Rxe1+",
      "Kh2",
      "Be5",
      "Qxe5+",
      "Rxe5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe1+ Kh2 Be5 Qxe5+ Rxe5. Rating 1042 · temas: vitória decisiva, final, peça pendurada, ataque no flanco do rei, longo, cravada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02a9L",
      "rating": 1042,
      "themes": [
        "vitória decisiva",
        "final",
        "peça pendurada",
        "ataque no flanco do rei",
        "longo",
        "cravada"
      ],
      "gameUrl": "https://lichess.org/game/eDtdobDh#67"
    }
  },
  {
    "id": "lichess-0EARZ",
    "title": "Cravadas · Lichess 0EARZ",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "8/6p1/ppn2k1p/2p2p2/7P/P1N2R2/1P1r1PP1/6K1 w - - 4 30",
    "side": "w",
    "expected": "Ne4+",
    "solution": [
      "Ne4+",
      "Kf7",
      "Nxd2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ne4+ Kf7 Nxd2. Rating 1238 · temas: vantagem, final, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0EARZ",
      "rating": 1238,
      "themes": [
        "vantagem",
        "final",
        "cravada",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/mqGi2cBu/black#58"
    }
  },
  {
    "id": "lichess-0Deuc",
    "title": "Cravadas · Lichess 0Deuc",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "r4r2/pp2qpkp/2n1b1p1/3p2Q1/2pP3N/2P1R3/PP3PPP/R4BK1 w - - 8 20",
    "side": "w",
    "expected": "Nf5+",
    "solution": [
      "Nf5+",
      "Bxf5",
      "Rxe7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Russian Game).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nf5+ Bxf5 Rxe7. Rating 1335 · temas: vitória decisiva, meio-jogo, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Deuc",
      "rating": 1335,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "cravada",
        "curto"
      ],
      "opening": "Russian Game",
      "gameUrl": "https://lichess.org/game/uGdVi6dl/black#38"
    }
  },
  {
    "id": "lichess-09LVe",
    "title": "Cravadas · Lichess 09LVe",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "2r1r3/3q2pk/p2p4/1p1Bbb2/1P6/P2PB2P/3Q2K1/2R2R2 w - - 0 34",
    "side": "w",
    "expected": "Rxf5",
    "solution": [
      "Rxf5",
      "Qxf5",
      "Be4",
      "Qxe4+",
      "dxe4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxf5 Qxf5 Be4 Qxe4+ dxe4. Rating 1447 · temas: vantagem, longo, meio-jogo, cravada, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/09LVe",
      "rating": 1447,
      "themes": [
        "vantagem",
        "longo",
        "meio-jogo",
        "cravada",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/aTHI4fJk/black#66"
    }
  },
  {
    "id": "lichess-06CpY",
    "title": "Cravadas · Lichess 06CpY",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "8/R5pk/5p1p/P2b3N/8/7P/r5PK/8 w - - 2 43",
    "side": "w",
    "expected": "Nxf6+",
    "solution": [
      "Nxf6+",
      "Kg6",
      "Nxd5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf6+ Kg6 Nxd5. Rating 1586 · temas: vitória decisiva, final, cravada, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/06CpY",
      "rating": 1586,
      "themes": [
        "vitória decisiva",
        "final",
        "cravada",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/swjdreC7/black#84"
    }
  },
  {
    "id": "lichess-05fac",
    "title": "Cravadas · Lichess 05fac",
    "category": "Cravadas",
    "difficulty": "intermediate",
    "fen": "rn3rk1/pQp2pp1/5n1p/4P3/2B3q1/2N1B2b/PP3PP1/3R1RK1 b - - 0 15",
    "side": "b",
    "expected": "c6",
    "solution": [
      "c6",
      "Qxf7+",
      "Rxf7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (French Defense).",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: c6 Qxf7+ Rxf7. Rating 1649 · temas: vitória decisiva, meio-jogo, cravada, lance calmo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05fac",
      "rating": 1649,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "cravada",
        "lance calmo",
        "curto"
      ],
      "opening": "French Defense",
      "gameUrl": "https://lichess.org/game/0dhVpbzx#29"
    }
  },
  {
    "id": "lichess-02Q8P",
    "title": "Cravadas · Lichess 02Q8P",
    "category": "Cravadas",
    "difficulty": "advanced",
    "fen": "r2q1r2/5p1k/ppb1p1p1/n7/P2P1B2/2PB4/5PPP/1R1Q2K1 w - - 0 20",
    "side": "w",
    "expected": "Qh5+",
    "solution": [
      "Qh5+",
      "Kg8",
      "Bxg6",
      "fxg6",
      "Qxg6+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh5+ Kg8 Bxg6 fxg6 Qxg6+. Rating 1708 · temas: vitória decisiva, desvio, longo, meio-jogo, cravada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02Q8P",
      "rating": 1708,
      "themes": [
        "vitória decisiva",
        "desvio",
        "longo",
        "meio-jogo",
        "cravada"
      ],
      "gameUrl": "https://lichess.org/game/G8tpNnkz/black#38"
    }
  },
  {
    "id": "lichess-09LYf",
    "title": "Cravadas · Lichess 09LYf",
    "category": "Cravadas",
    "difficulty": "advanced",
    "fen": "8/4r1k1/Q2b1p2/1p3P1p/2q1N1pP/8/PPP1RPP1/5K2 b - - 4 31",
    "side": "b",
    "expected": "Rxe4",
    "solution": [
      "Rxe4",
      "Qb7+",
      "Re7",
      "Qxe7+",
      "Bxe7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe4 Qb7+ Re7 Qxe7+ Bxe7. Rating 1800 · temas: vitória decisiva, final, longo, cravada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/09LYf",
      "rating": 1800,
      "themes": [
        "vitória decisiva",
        "final",
        "longo",
        "cravada"
      ],
      "gameUrl": "https://lichess.org/game/69NRXAYJ#61"
    }
  },
  {
    "id": "lichess-0Eehf",
    "title": "Cravadas · Lichess 0Eehf",
    "category": "Cravadas",
    "difficulty": "advanced",
    "fen": "3r2k1/6pp/p2p4/3p4/3P4/1R2PPQ1/P2q2PP/5K2 b - - 4 27",
    "side": "b",
    "expected": "Rc8",
    "solution": [
      "Rc8",
      "Qe1",
      "Rc1",
      "Qxc1",
      "Qxc1+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça que não pode sair sem expor o rei ou uma peça mais valiosa.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rc8 Qe1 Rc1 Qxc1 Qxc1+. Rating 1997 · temas: vitória decisiva, final, longo, cravada, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Eehf",
      "rating": 1997,
      "themes": [
        "vitória decisiva",
        "final",
        "longo",
        "cravada",
        "lance calmo"
      ],
      "gameUrl": "https://lichess.org/game/J05NAM9c#53"
    }
  },
  {
    "id": "lichess-0dqjF",
    "title": "Espetadas · Lichess 0dqjF",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "r1bq2k1/pp4p1/4p3/2ppnrPQ/8/2P1P3/PP3PP1/R3K2R w KQ - 1 17",
    "side": "w",
    "expected": "Qh8+",
    "solution": [
      "Qh8+",
      "Kf7",
      "Qxd8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh8+ Kf7 Qxd8. Rating 1159 · temas: vitória decisiva, meio-jogo, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0dqjF",
      "rating": 1159,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "curto",
        "espetada"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/WHZBsFc0/black#32"
    }
  },
  {
    "id": "lichess-0dbN2",
    "title": "Espetadas · Lichess 0dbN2",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "rnr3k1/2b1qpp1/2p5/p1Pp2n1/P2Pp3/B1N1P3/5PP1/R2QK2R w KQ - 0 19",
    "side": "w",
    "expected": "Qh5",
    "solution": [
      "Qh5",
      "f6",
      "Qh8+",
      "Kf7",
      "Qxc8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Semi-Slav Defense).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh5 f6 Qh8+ Kf7 Qxc8. Rating 1253 · temas: vitória decisiva, longo, meio-jogo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0dbN2",
      "rating": 1253,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "espetada"
      ],
      "opening": "Semi-Slav Defense",
      "gameUrl": "https://lichess.org/game/WMF5AU9G/black#36"
    }
  },
  {
    "id": "lichess-0YfBK",
    "title": "Espetadas · Lichess 0YfBK",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "r4rk1/p4pp1/1pn1p1p1/2qpPn2/6N1/5N1P/P4PP1/1R1Q1RK1 w - - 4 18",
    "side": "w",
    "expected": "Rc1",
    "solution": [
      "Rc1",
      "Qa5",
      "Rxc6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rc1 Qa5 Rxc6. Rating 1561 · temas: vantagem, meio-jogo, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0YfBK",
      "rating": 1561,
      "themes": [
        "vantagem",
        "meio-jogo",
        "curto",
        "espetada"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/k4Vq1NKs/black#34"
    }
  },
  {
    "id": "lichess-0QNjF",
    "title": "Espetadas · Lichess 0QNjF",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "rn2k2r/pp3ppp/2p1p3/3pPb1q/3P1PP1/2N1B3/PPP1K1P1/R2Q1B1R b kq - 0 11",
    "side": "b",
    "expected": "Bxg4+",
    "solution": [
      "Bxg4+",
      "Kd2",
      "Bxd1",
      "Rxh5",
      "Bxh5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxg4+ Kd2 Bxd1 Rxh5 Bxh5. Rating 1598 · temas: vantagem, longo, abertura, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0QNjF",
      "rating": 1598,
      "themes": [
        "vantagem",
        "longo",
        "abertura",
        "espetada"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/FBxbQ3lJ#21"
    }
  },
  {
    "id": "lichess-0JykD",
    "title": "Espetadas · Lichess 0JykD",
    "category": "Espetadas",
    "difficulty": "advanced",
    "fen": "rn3k1r/pp4p1/2p1Rn1p/3q4/3P1B2/8/PPP2PPP/R2Q2K1 w - - 1 17",
    "side": "w",
    "expected": "Rd6",
    "solution": [
      "Rd6",
      "Qe4",
      "Rd8+",
      "Kf7",
      "Rxh8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rd6 Qe4 Rd8+ Kf7 Rxh8. Rating 2131 · temas: vitória decisiva, longo, meio-jogo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0JykD",
      "rating": 2131,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "espetada"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/TnW4MLB0/black#32"
    }
  },
  {
    "id": "lichess-0HO8c",
    "title": "Espetadas · Lichess 0HO8c",
    "category": "Espetadas",
    "difficulty": "beginner",
    "fen": "R7/6p1/4p3/4Pk1p/8/p1K1P2P/5rP1/8 w - - 0 35",
    "side": "w",
    "expected": "Rf8+",
    "solution": [
      "Rf8+",
      "Ke4",
      "Rxf2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rf8+ Ke4 Rxf2. Rating 870 · temas: vitória decisiva, final, final de torres, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0HO8c",
      "rating": 870,
      "themes": [
        "vitória decisiva",
        "final",
        "final de torres",
        "curto",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/OeBuzx1v/black#68"
    }
  },
  {
    "id": "lichess-043BF",
    "title": "Espetadas · Lichess 043BF",
    "category": "Espetadas",
    "difficulty": "beginner",
    "fen": "k2r4/1p5p/p1n2Q2/8/5B2/2P3P1/qP5P/2K1R3 b - - 0 31",
    "side": "b",
    "expected": "Qa1+",
    "solution": [
      "Qa1+",
      "Kc2",
      "Qxe1",
      "Qxd8+",
      "Nxd8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qa1+ Kc2 Qxe1 Qxd8+ Nxd8. Rating 950 · temas: vitória decisiva, final, longo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/043BF",
      "rating": 950,
      "themes": [
        "vitória decisiva",
        "final",
        "longo",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/EWf3QGcV#61"
    }
  },
  {
    "id": "lichess-0AXKk",
    "title": "Espetadas · Lichess 0AXKk",
    "category": "Espetadas",
    "difficulty": "beginner",
    "fen": "8/1p3pk1/1p2b1p1/4P1Np/1P3P1P/7r/4B3/2R2K2 b - - 2 38",
    "side": "b",
    "expected": "Rh1+",
    "solution": [
      "Rh1+",
      "Kf2",
      "Rxc1",
      "Nxe6+",
      "fxe6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rh1+ Kf2 Rxc1 Nxe6+ fxe6. Rating 1029 · temas: vitória decisiva, final, longo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0AXKk",
      "rating": 1029,
      "themes": [
        "vitória decisiva",
        "final",
        "longo",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/jFksVhVd#75"
    }
  },
  {
    "id": "lichess-03o4R",
    "title": "Espetadas · Lichess 03o4R",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "8/P2r4/4R3/6p1/r2k3p/4pB1P/8/4K3 w - - 0 56",
    "side": "w",
    "expected": "Re4+",
    "solution": [
      "Re4+",
      "Kc5",
      "Rxa4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Re4+ Kc5 Rxa4. Rating 1149 · temas: vitória decisiva, final, mestre, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03o4R",
      "rating": 1149,
      "themes": [
        "vitória decisiva",
        "final",
        "mestre",
        "curto",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/kK3IjKbw/black#110"
    }
  },
  {
    "id": "lichess-0M0ka",
    "title": "Espetadas · Lichess 0M0ka",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "1r4k1/2qb1ppp/n3p3/3pP3/8/2PQBN2/1P3PPP/5RK1 b - - 2 18",
    "side": "b",
    "expected": "Bb5",
    "solution": [
      "Bb5",
      "Qb1",
      "Bxf1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (French Defense).",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bb5 Qb1 Bxf1. Rating 1274 · temas: vantagem, meio-jogo, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0M0ka",
      "rating": 1274,
      "themes": [
        "vantagem",
        "meio-jogo",
        "curto",
        "espetada"
      ],
      "opening": "French Defense",
      "gameUrl": "https://lichess.org/game/D4DwPVwB#35"
    }
  },
  {
    "id": "lichess-0FEhk",
    "title": "Espetadas · Lichess 0FEhk",
    "category": "Espetadas",
    "difficulty": "intermediate",
    "fen": "8/5nk1/3q4/p3p1pr/1p2Q1R1/1P3P2/P5P1/2R3K1 b - - 3 50",
    "side": "b",
    "expected": "Qb6+",
    "solution": [
      "Qb6+",
      "Kf1",
      "Rh1+",
      "Ke2",
      "Rxc1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qb6+ Kf1 Rh1+ Ke2 Rxc1. Rating 1469 · temas: vitória decisiva, final, longo, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0FEhk",
      "rating": 1469,
      "themes": [
        "vitória decisiva",
        "final",
        "longo",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/qwAGwabs#99"
    }
  },
  {
    "id": "lichess-0EyXN",
    "title": "Espetadas · Lichess 0EyXN",
    "category": "Espetadas",
    "difficulty": "advanced",
    "fen": "2rqr1k1/1Q3pp1/5np1/P3n3/2P1p3/1N5P/1P2BPP1/R4RK1 b - - 0 25",
    "side": "b",
    "expected": "Rb8",
    "solution": [
      "Rb8",
      "Qa7",
      "Rxb3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que ataque uma peça e, por trás dela, outra mais valiosa.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rb8 Qa7 Rxb3. Rating 1732 · temas: vantagem, meio-jogo, curto, espetada.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0EyXN",
      "rating": 1732,
      "themes": [
        "vantagem",
        "meio-jogo",
        "curto",
        "espetada"
      ],
      "gameUrl": "https://lichess.org/game/GIPuU8R4#49"
    }
  },
  {
    "id": "lichess-0CCFJ",
    "title": "Ataques descobertos · Lichess 0CCFJ",
    "category": "Ataques descobertos",
    "difficulty": "beginner",
    "fen": "r3r1k1/ppq1b1p1/4Rn1p/3p4/7B/2PQ1P1P/PP1N2P1/R5K1 b - - 0 18",
    "side": "b",
    "expected": "Bc5+",
    "solution": [
      "Bc5+",
      "Kh1",
      "Rxe6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bc5+ Kh1 Rxe6. Rating 1057 · temas: vitória decisiva, ataque descoberto, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0CCFJ",
      "rating": 1057,
      "themes": [
        "vitória decisiva",
        "ataque descoberto",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/RwgFJdE2#35"
    }
  },
  {
    "id": "lichess-0Cpmu",
    "title": "Ataques descobertos · Lichess 0Cpmu",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "r4rk1/pp1b1pp1/4pn1p/2b1N3/2Pq4/2QB1PP1/PP5P/1K1R3R w - - 1 20",
    "side": "w",
    "expected": "Bh7+",
    "solution": [
      "Bh7+",
      "Nxh7",
      "Rxd4",
      "Bxd4",
      "Qxd4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bh7+ Nxh7 Rxd4 Bxd4 Qxd4. Rating 1351 · temas: vantagem, ataque descoberto, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Cpmu",
      "rating": 1351,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "longo",
        "meio-jogo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/oLElJj4Q/black#38"
    }
  },
  {
    "id": "lichess-0G5sb",
    "title": "Ataques descobertos · Lichess 0G5sb",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "r4rk1/pp1n1ppp/2p1bp2/8/8/q2B1Q2/2PKNPPP/3R3R w - - 6 18",
    "side": "w",
    "expected": "Bxh7+",
    "solution": [
      "Bxh7+",
      "Kxh7",
      "Qxa3"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxh7+ Kxh7 Qxa3. Rating 1457 · temas: vantagem, ataque descoberto, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0G5sb",
      "rating": 1457,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/bZqWOkFT/black#34"
    }
  },
  {
    "id": "lichess-0Feb3",
    "title": "Ataques descobertos · Lichess 0Feb3",
    "category": "Ataques descobertos",
    "difficulty": "advanced",
    "fen": "r2q1rk1/1bp2ppp/ppn1p3/1BPp4/3PnB2/4PN2/PPQ2PPP/R3K2R w KQ - 0 13",
    "side": "w",
    "expected": "Bxc6",
    "solution": [
      "Bxc6",
      "Bxc6",
      "cxb6",
      "cxb6",
      "Qxc6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Indian Defense).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxc6 Bxc6 cxb6 cxb6 Qxc6. Rating 1713 · temas: vitória decisiva, ataque descoberto, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Feb3",
      "rating": 1713,
      "themes": [
        "vitória decisiva",
        "ataque descoberto",
        "longo",
        "meio-jogo"
      ],
      "opening": "Indian Defense",
      "gameUrl": "https://lichess.org/game/AFPnGhfi/black#24"
    }
  },
  {
    "id": "lichess-0E2B9",
    "title": "Ataques descobertos · Lichess 0E2B9",
    "category": "Ataques descobertos",
    "difficulty": "beginner",
    "fen": "6k1/ppp3pp/2n2P2/b7/8/P6P/1B1rr1P1/1R3RK1 w - - 1 22",
    "side": "w",
    "expected": "f7+",
    "solution": [
      "f7+",
      "Kf8",
      "Bxg7+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: f7+ Kf8 Bxg7+. Rating 999 · temas: peão avançado, vitória decisiva, ataque descoberto, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0E2B9",
      "rating": 999,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "ataque descoberto",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/pXC3OhkY/black#42"
    }
  },
  {
    "id": "lichess-06sCu",
    "title": "Ataques descobertos · Lichess 06sCu",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "7r/1pp1kp1p/1bq1p1p1/rN1p4/Q2P4/4P1P1/2P2PP1/R4RK1 w - - 0 21",
    "side": "w",
    "expected": "Qb4+",
    "solution": [
      "Qb4+",
      "Kd7",
      "Rxa5",
      "Bxa5",
      "Qxa5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qb4+ Kd7 Rxa5 Bxa5 Qxa5. Rating 1168 · temas: vantagem, ataque descoberto, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/06sCu",
      "rating": 1168,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/5fqim2r5/black#40"
    }
  },
  {
    "id": "lichess-0DSlw",
    "title": "Ataques descobertos · Lichess 0DSlw",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "6k1/1p3r2/8/1p1Q4/1P1PpP2/2P2q1P/P3R3/2R1K3 b - - 2 46",
    "side": "b",
    "expected": "Qh1+",
    "solution": [
      "Qh1+",
      "Kd2",
      "e3+",
      "Rxe3",
      "Qxd5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh1+ Kd2 e3+ Rxe3 Qxd5. Rating 1297 · temas: vantagem, ataque descoberto, final, rei exposto, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0DSlw",
      "rating": 1297,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "final",
        "rei exposto",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/QjcoR8cM#91"
    }
  },
  {
    "id": "lichess-0CswT",
    "title": "Ataques descobertos · Lichess 0CswT",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "r1k4r/1bpR3p/p3Bp2/npq5/8/5N2/PPP2PPP/2K1R3 w - - 1 20",
    "side": "w",
    "expected": "Rd5+",
    "solution": [
      "Rd5+",
      "Kb8",
      "Rxc5",
      "Bxf3",
      "gxf3"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rd5+ Kb8 Rxc5 Bxf3 gxf3. Rating 1408 · temas: vantagem, ataque descoberto, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0CswT",
      "rating": 1408,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/8EjCowJO/black#38"
    }
  },
  {
    "id": "lichess-0DTyd",
    "title": "Ataques descobertos · Lichess 0DTyd",
    "category": "Ataques descobertos",
    "difficulty": "intermediate",
    "fen": "7k/2R3p1/2Nr4/3p4/P2P4/1P2b3/7K/8 b - - 4 36",
    "side": "b",
    "expected": "Bf4+",
    "solution": [
      "Bf4+",
      "Kh3",
      "Rh6+",
      "Kg4",
      "Bxc7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bf4+ Kh3 Rh6+ Kg4 Bxc7. Rating 1559 · temas: vantagem, ataque descoberto, final, rei exposto, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0DTyd",
      "rating": 1559,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "final",
        "rei exposto",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/pmJUwZML#71"
    }
  },
  {
    "id": "lichess-0CGcy",
    "title": "Ataques descobertos · Lichess 0CGcy",
    "category": "Ataques descobertos",
    "difficulty": "advanced",
    "fen": "r3k2r/p2bppb1/5np1/q1pN3p/1pn1P3/1P2BP2/P1PQN1PP/1K1R3R w kq - 0 17",
    "side": "w",
    "expected": "Nxf6+",
    "solution": [
      "Nxf6+",
      "Bxf6",
      "Qxd7+",
      "Kf8",
      "bxc4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Czech Defense).",
    "hints": [
      "Procura mover uma peça para libertar a linha de ataque de outra.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf6+ Bxf6 Qxd7+ Kf8 bxc4. Rating 1722 · temas: vantagem, ataque descoberto, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0CGcy",
      "rating": 1722,
      "themes": [
        "vantagem",
        "ataque descoberto",
        "longo",
        "meio-jogo"
      ],
      "opening": "Czech Defense",
      "gameUrl": "https://lichess.org/game/FIrrDUst/black#32"
    }
  },
  {
    "id": "lichess-0CzZg",
    "title": "Desvios · Lichess 0CzZg",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "r2qkb1r/5ppp/4p3/p2nP3/P1Qp4/5N2/1P4PP/R1B2RK1 w kq - 0 17",
    "side": "w",
    "expected": "Qc6+",
    "solution": [
      "Qc6+",
      "Qd7",
      "Qxa8+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qc6+ Qd7 Qxa8+. Rating 1166 · temas: vitória decisiva, desvio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0CzZg",
      "rating": 1166,
      "themes": [
        "vitória decisiva",
        "desvio",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/V1kLKhcU/black#32"
    }
  },
  {
    "id": "lichess-0C4Wu",
    "title": "Desvios · Lichess 0C4Wu",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "r2r2k1/ppp2p1p/6p1/4bb2/4N3/2PBP2P/PPK2PP1/R6R b - - 4 15",
    "side": "b",
    "expected": "Rxd3",
    "solution": [
      "Rxd3",
      "Kxd3",
      "Rd8+",
      "Ke2",
      "Bxe4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (London System).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxd3 Kxd3 Rd8+ Ke2 Bxe4. Rating 1518 · temas: vantagem, atração, desvio, longo, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0C4Wu",
      "rating": 1518,
      "themes": [
        "vantagem",
        "atração",
        "desvio",
        "longo",
        "meio-jogo",
        "sacrifício"
      ],
      "opening": "London System",
      "gameUrl": "https://lichess.org/game/qqX6jfLM#29"
    }
  },
  {
    "id": "lichess-0E1Ku",
    "title": "Desvios · Lichess 0E1Ku",
    "category": "Desvios",
    "difficulty": "advanced",
    "fen": "1rq1k2r/1R1n1ppp/4p3/1pb1PbB1/2p5/5NP1/1P2PPBP/3Q1RK1 w k - 7 16",
    "side": "w",
    "expected": "Qxd7+",
    "solution": [
      "Qxd7+",
      "Qxd7",
      "Rxb8+",
      "Qc8",
      "Rxc8+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxd7+ Qxd7 Rxb8+ Qc8 Rxc8+. Rating 1850 · temas: vitória decisiva, desvio, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0E1Ku",
      "rating": 1850,
      "themes": [
        "vitória decisiva",
        "desvio",
        "longo",
        "meio-jogo"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/tkz3LjDi/black#30"
    }
  },
  {
    "id": "lichess-03SUf",
    "title": "Desvios · Lichess 03SUf",
    "category": "Desvios",
    "difficulty": "advanced",
    "fen": "r2q3r/pp2kpp1/2n1p3/3pb3/3n2Q1/2NB4/PPPB1PPP/3RR1K1 w - - 7 20",
    "side": "w",
    "expected": "Rxe5",
    "solution": [
      "Rxe5",
      "Nxe5",
      "Qxd4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe5 Nxe5 Qxd4. Rating 2010 · temas: captura do defensor, vitória decisiva, desvio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03SUf",
      "rating": 2010,
      "themes": [
        "captura do defensor",
        "vitória decisiva",
        "desvio",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/V6XSIpyo/black#38"
    }
  },
  {
    "id": "lichess-0NHHC",
    "title": "Desvios · Lichess 0NHHC",
    "category": "Desvios",
    "difficulty": "beginner",
    "fen": "r1b3k1/ppp2pp1/1bnq3p/3n4/1P1P4/P2B1N1P/1B2QPP1/R5K1 w - - 0 21",
    "side": "w",
    "expected": "Qe8+",
    "solution": [
      "Qe8+",
      "Qf8",
      "Bh7+",
      "Kxh7",
      "Qxf8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qe8+ Qf8 Bh7+ Kxh7 Qxf8. Rating 1050 · temas: vitória decisiva, desvio, ataque no flanco do rei, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0NHHC",
      "rating": 1050,
      "themes": [
        "vitória decisiva",
        "desvio",
        "ataque no flanco do rei",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/x5AejurQ/black#40"
    }
  },
  {
    "id": "lichess-08FPd",
    "title": "Desvios · Lichess 08FPd",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "Qn6/p5b1/3pp1k1/7p/3PN3/4BN2/PPP1K1p1/q7 b - - 1 29",
    "side": "b",
    "expected": "Qf1+",
    "solution": [
      "Qf1+",
      "Kd2",
      "Qxf3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qf1+ Kd2 Qxf3. Rating 1169 · temas: vantagem, desvio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/08FPd",
      "rating": 1169,
      "themes": [
        "vantagem",
        "desvio",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/2GD6aiqY#57"
    }
  },
  {
    "id": "lichess-0PqAQ",
    "title": "Desvios · Lichess 0PqAQ",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "4kr2/p2rb1pp/8/3pP3/3Pn2q/2P1P2Q/PP1N2PP/R1B2RK1 b - - 2 17",
    "side": "b",
    "expected": "Rxf1+",
    "solution": [
      "Rxf1+",
      "Nxf1",
      "Qf2+",
      "Kh1",
      "Qxf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxf1+ Nxf1 Qf2+ Kh1 Qxf1#. Rating 1310 · temas: desvio, ataque no flanco do rei, longo, mate, mate em 3, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0PqAQ",
      "rating": 1310,
      "themes": [
        "desvio",
        "ataque no flanco do rei",
        "longo",
        "mate",
        "mate em 3",
        "meio-jogo"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/4MH4aPwd#33"
    }
  },
  {
    "id": "lichess-0PhJW",
    "title": "Desvios · Lichess 0PhJW",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "5r1k/p3r1pp/3p1q2/3Q4/8/B1P5/P3RPPP/4R1K1 b - - 4 22",
    "side": "b",
    "expected": "Qxf2+",
    "solution": [
      "Qxf2+",
      "Rxf2",
      "Rxe1+",
      "Rf1",
      "Rexf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxf2+ Rxf2 Rxe1+ Rf1 Rexf1#. Rating 1427 · temas: desvio, longo, mate, mate em 3, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0PhJW",
      "rating": 1427,
      "themes": [
        "desvio",
        "longo",
        "mate",
        "mate em 3",
        "meio-jogo",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/Ybt9S75h#43"
    }
  },
  {
    "id": "lichess-062EJ",
    "title": "Desvios · Lichess 062EJ",
    "category": "Desvios",
    "difficulty": "intermediate",
    "fen": "7r/B4pp1/B4n2/3k3p/2b5/8/5PPP/4R1K1 w - - 1 25",
    "side": "w",
    "expected": "Rd1+",
    "solution": [
      "Rd1+",
      "Kc6",
      "Bxc4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rd1+ Kc6 Bxc4. Rating 1562 · temas: vitória decisiva, desvio, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/062EJ",
      "rating": 1562,
      "themes": [
        "vitória decisiva",
        "desvio",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/ddQoBelS/black#48"
    }
  },
  {
    "id": "lichess-05Sv2",
    "title": "Desvios · Lichess 05Sv2",
    "category": "Desvios",
    "difficulty": "advanced",
    "fen": "4Qq1k/1p4p1/p1p2r1p/6b1/3P4/1BP5/P5PP/4R1K1 b - - 13 35",
    "side": "b",
    "expected": "Rf1+",
    "solution": [
      "Rf1+",
      "Rxf1",
      "Qxe8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma jogada que obrigue uma peça defensora a sair da sua casa.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rf1+ Rxf1 Qxe8. Rating 1710 · temas: vitória decisiva, desvio, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/05Sv2",
      "rating": 1710,
      "themes": [
        "vitória decisiva",
        "desvio",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/WLNoqonj#69"
    }
  },
  {
    "id": "lichess-0Lczy",
    "title": "Sacrifícios · Lichess 0Lczy",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "3q3k/p1p3pp/4Q3/3p4/3Pp3/2P1P1P1/Pr3rP1/2KR3R w - - 0 18",
    "side": "w",
    "expected": "Rxh7+",
    "solution": [
      "Rxh7+",
      "Kxh7",
      "Rh1+",
      "Qh4",
      "Rxh4#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxh7+ Kxh7 Rh1+ Qh4 Rxh4#. Rating 1403 · temas: atração, final, ataque no flanco do rei, longo, mate, mate em 3, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Lczy",
      "rating": 1403,
      "themes": [
        "atração",
        "final",
        "ataque no flanco do rei",
        "longo",
        "mate",
        "mate em 3",
        "sacrifício"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/zPaOr61n/black#34"
    }
  },
  {
    "id": "lichess-015PN",
    "title": "Sacrifícios · Lichess 015PN",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "r1b2rk1/ppp2p2/4p1pQ/3pP2P/3Pn3/2P1P3/PPKNq3/R7 w - - 0 19",
    "side": "w",
    "expected": "hxg6",
    "solution": [
      "hxg6",
      "Qxd2+",
      "Kb3",
      "Qh2",
      "Qxh2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: hxg6 Qxd2+ Kb3 Qh2 Qxh2. Rating 1670 · temas: vitória decisiva, longo, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/015PN",
      "rating": 1670,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "sacrifício"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/VelBInft/black#36"
    }
  },
  {
    "id": "lichess-0Nkkg",
    "title": "Sacrifícios · Lichess 0Nkkg",
    "category": "Sacrifícios",
    "difficulty": "advanced",
    "fen": "2r2rk1/1p1qbppp/p1n5/3p4/3P2b1/1Q2BN2/PP2BPPP/2R1R1K1 w - - 2 16",
    "side": "w",
    "expected": "Rxc6",
    "solution": [
      "Rxc6",
      "Qxc6",
      "Ne5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxc6 Qxc6 Ne5. Rating 1816 · temas: vantagem, meio-jogo, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Nkkg",
      "rating": 1816,
      "themes": [
        "vantagem",
        "meio-jogo",
        "sacrifício",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/g8g2QenK/black#30"
    }
  },
  {
    "id": "lichess-0ARtb",
    "title": "Sacrifícios · Lichess 0ARtb",
    "category": "Sacrifícios",
    "difficulty": "advanced",
    "fen": "r5k1/1p1nrp1p/pn4p1/3pB2Q/2qP4/2N3R1/PP3PPP/R5K1 w - - 0 20",
    "side": "w",
    "expected": "Qxh7+",
    "solution": [
      "Qxh7+",
      "Kxh7",
      "Rh3+",
      "Kg8",
      "Rh8#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxh7+ Kxh7 Rh3+ Kg8 Rh8#. Rating 2026 · temas: atração, ataque no flanco do rei, longo, mate, mate em 3, meio-jogo, mate da ópera, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0ARtb",
      "rating": 2026,
      "themes": [
        "atração",
        "ataque no flanco do rei",
        "longo",
        "mate",
        "mate em 3",
        "meio-jogo",
        "mate da ópera",
        "sacrifício"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/NufG7PcT/black#38"
    }
  },
  {
    "id": "lichess-06X5t",
    "title": "Sacrifícios · Lichess 06X5t",
    "category": "Sacrifícios",
    "difficulty": "beginner",
    "fen": "5rk1/p4q1p/1p4p1/8/4Q3/P1P1P3/1P4PP/R5K1 b - - 2 23",
    "side": "b",
    "expected": "Qf2+",
    "solution": [
      "Qf2+",
      "Kh1",
      "Qf1+",
      "Rxf1",
      "Rxf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qf2+ Kh1 Qf1+ Rxf1 Rxf1#. Rating 1082 · temas: mate na última fila, final, longo, mate, mate em 3, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/06X5t",
      "rating": 1082,
      "themes": [
        "mate na última fila",
        "final",
        "longo",
        "mate",
        "mate em 3",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/J1Zfkx0I#45"
    }
  },
  {
    "id": "lichess-0P5MT",
    "title": "Sacrifícios · Lichess 0P5MT",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "r4r1k/1b3pp1/1p2pN1p/p3P2Q/3p1PP1/3Bn2R/Pq5P/R5K1 w - - 0 24",
    "side": "w",
    "expected": "Qxh6+",
    "solution": [
      "Qxh6+",
      "gxh6",
      "Rxh6+",
      "Kg7",
      "Rh7#"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxh6+ gxh6 Rxh6+ Kg7 Rh7#. Rating 1250 · temas: mate em gancho, ataque no flanco do rei, longo, mate, mate em 3, meio-jogo, mate da ópera, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0P5MT",
      "rating": 1250,
      "themes": [
        "mate em gancho",
        "ataque no flanco do rei",
        "longo",
        "mate",
        "mate em 3",
        "meio-jogo",
        "mate da ópera",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/gl7VcFbI/black#46"
    }
  },
  {
    "id": "lichess-09MHa",
    "title": "Sacrifícios · Lichess 09MHa",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "1r4k1/5p1p/2Q1p1pb/3pP3/3P4/3qPN1P/4RKP1/8 b - - 2 27",
    "side": "b",
    "expected": "Bxe3+",
    "solution": [
      "Bxe3+",
      "Rxe3",
      "Rb2+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxe3+ Rxe3 Rb2+. Rating 1379 · temas: vitória decisiva, final, mestre, sacrifício, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/09MHa",
      "rating": 1379,
      "themes": [
        "vitória decisiva",
        "final",
        "mestre",
        "sacrifício",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/bAAD8ZPp#53"
    }
  },
  {
    "id": "lichess-02D0f",
    "title": "Sacrifícios · Lichess 02D0f",
    "category": "Sacrifícios",
    "difficulty": "intermediate",
    "fen": "5r1k/pR4q1/6Pp/3Q4/P7/6b1/3N2P1/7K b - - 0 31",
    "side": "b",
    "expected": "Qa1+",
    "solution": [
      "Qa1+",
      "Rb1",
      "Qxb1+",
      "Nxb1",
      "Rf1#"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qa1+ Rb1 Qxb1+ Nxb1 Rf1#. Rating 1581 · temas: final, longo, mate, mate em 3, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02D0f",
      "rating": 1581,
      "themes": [
        "final",
        "longo",
        "mate",
        "mate em 3",
        "sacrifício"
      ],
      "gameUrl": "https://lichess.org/game/OvPP9SNA#61"
    }
  },
  {
    "id": "lichess-0OxlD",
    "title": "Sacrifícios · Lichess 0OxlD",
    "category": "Sacrifícios",
    "difficulty": "advanced",
    "fen": "b2qrbk1/2pn1ppp/8/3pN3/3P4/2PB4/3N1PPP/3QR1K1 w - - 1 17",
    "side": "w",
    "expected": "Bxh7+",
    "solution": [
      "Bxh7+",
      "Kxh7",
      "Qh5+",
      "Kg8",
      "Qxf7+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Trompowsky Attack).",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxh7+ Kxh7 Qh5+ Kg8 Qxf7+. Rating 1731 · temas: atração, vitória decisiva, ataque no flanco do rei, longo, meio-jogo, sacrifício.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0OxlD",
      "rating": 1731,
      "themes": [
        "atração",
        "vitória decisiva",
        "ataque no flanco do rei",
        "longo",
        "meio-jogo",
        "sacrifício"
      ],
      "opening": "Trompowsky Attack",
      "gameUrl": "https://lichess.org/game/ZCY5TJdx/black#32"
    }
  },
  {
    "id": "lichess-0OwCU",
    "title": "Sacrifícios · Lichess 0OwCU",
    "category": "Sacrifícios",
    "difficulty": "advanced",
    "fen": "6k1/p3rp1p/1pN3pB/2nn4/4r3/Q1P4P/PP3PP1/6K1 b - - 0 27",
    "side": "b",
    "expected": "Ra4",
    "solution": [
      "Ra4",
      "Nxe7+",
      "Nxe7",
      "Qxa4",
      "Nxa4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Podes precisar de entregar material para ganhar uma vantagem maior.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ra4 Nxe7+ Nxe7 Qxa4 Nxa4. Rating 1949 · temas: vantagem, longo, meio-jogo, sacrifício, trappedPiece.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0OwCU",
      "rating": 1949,
      "themes": [
        "vantagem",
        "longo",
        "meio-jogo",
        "sacrifício",
        "trappedPiece"
      ],
      "gameUrl": "https://lichess.org/game/FjgX61WI#53"
    }
  },
  {
    "id": "lichess-0CHDY",
    "title": "Peças penduradas · Lichess 0CHDY",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "rn3rk1/pp1q3p/2pbR1p1/3p4/3PB3/2P4P/PP3PP1/RNB1Q1K1 b - - 0 15",
    "side": "b",
    "expected": "Qxe6",
    "solution": [
      "Qxe6",
      "Bxd5",
      "Qxd5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxe6 Bxd5 Qxd5. Rating 1146 · temas: vantagem, peça pendurada, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0CHDY",
      "rating": 1146,
      "themes": [
        "vantagem",
        "peça pendurada",
        "abertura",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/65iRW2vf#29"
    }
  },
  {
    "id": "lichess-04KwW",
    "title": "Peças penduradas · Lichess 04KwW",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "r1b1k2r/pp4pp/1q2pp2/n7/2BPN3/2P1P2P/PP3PPR/1R1QK3 b kq - 0 14",
    "side": "b",
    "expected": "Nxc4",
    "solution": [
      "Nxc4",
      "Qa4+",
      "Qc6",
      "Qxc6+",
      "bxc6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxc4 Qa4+ Qc6 Qxc6+ bxc6. Rating 1527 · temas: vantagem, peça pendurada, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04KwW",
      "rating": 1527,
      "themes": [
        "vantagem",
        "peça pendurada",
        "longo",
        "meio-jogo"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/02YV2FIh#27"
    }
  },
  {
    "id": "lichess-02o0C",
    "title": "Peças penduradas · Lichess 02o0C",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "1r1q1rk1/5pp1/p3pn1p/3p4/8/b1N1BQ1P/1PP1RPP1/1R4K1 w - - 0 20",
    "side": "w",
    "expected": "bxa3",
    "solution": [
      "bxa3",
      "Rxb1+",
      "Nxb1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: bxa3 Rxb1+ Nxb1. Rating 1562 · temas: vantagem, peça pendurada, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02o0C",
      "rating": 1562,
      "themes": [
        "vantagem",
        "peça pendurada",
        "meio-jogo",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/XaYXLx39/black#38"
    }
  },
  {
    "id": "lichess-00hxr",
    "title": "Peças penduradas · Lichess 00hxr",
    "category": "Peças penduradas",
    "difficulty": "advanced",
    "fen": "r4rk1/pp3pBp/4p3/3p2qB/Q1p5/2PbP3/PP1N1P1P/R3K2R b KQ - 0 15",
    "side": "b",
    "expected": "Qxh5",
    "solution": [
      "Qxh5",
      "Qd1",
      "Qxd1+",
      "Rxd1",
      "Kxg7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxh5 Qd1 Qxd1+ Rxd1 Kxg7. Rating 1720 · temas: vantagem, peça pendurada, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00hxr",
      "rating": 1720,
      "themes": [
        "vantagem",
        "peça pendurada",
        "longo",
        "meio-jogo"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/4QIugid6#29"
    }
  },
  {
    "id": "lichess-0KKVK",
    "title": "Peças penduradas · Lichess 0KKVK",
    "category": "Peças penduradas",
    "difficulty": "beginner",
    "fen": "8/p7/1p5P/2pk2p1/4Rn2/2P5/6P1/7K b - - 0 55",
    "side": "b",
    "expected": "Kxe4",
    "solution": [
      "Kxe4",
      "h7",
      "Ng6"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kxe4 h7 Ng6. Rating 996 · temas: vitória decisiva, lance defensivo, final, peça pendurada, mestre, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0KKVK",
      "rating": 996,
      "themes": [
        "vitória decisiva",
        "lance defensivo",
        "final",
        "peça pendurada",
        "mestre",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/vLBZNmC9#109"
    }
  },
  {
    "id": "lichess-0OylA",
    "title": "Peças penduradas · Lichess 0OylA",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "8/p2k3p/6p1/5r2/3Pb1Q1/2P1P3/q1PK3P/4R3 w - - 4 31",
    "side": "w",
    "expected": "Qxe4",
    "solution": [
      "Qxe4",
      "Rf2+",
      "Re2",
      "Rxe2+",
      "Kxe2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxe4 Rf2+ Re2 Rxe2+ Kxe2. Rating 1181 · temas: vantagem, final, peça pendurada, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0OylA",
      "rating": 1181,
      "themes": [
        "vantagem",
        "final",
        "peça pendurada",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/PEQOv3xS/black#60"
    }
  },
  {
    "id": "lichess-0NK3D",
    "title": "Peças penduradas · Lichess 0NK3D",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "7r/pp3kpQ/2b1pr1p/8/2p1B3/2PpR1Pq/PP3P1P/R5K1 w - - 2 27",
    "side": "w",
    "expected": "Qxh8",
    "solution": [
      "Qxh8",
      "Bxe4",
      "Rxe4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxh8 Bxe4 Rxe4. Rating 1391 · temas: vantagem, peça pendurada, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0NK3D",
      "rating": 1391,
      "themes": [
        "vantagem",
        "peça pendurada",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/cLniRtyZ/black#52"
    }
  },
  {
    "id": "lichess-0AByB",
    "title": "Peças penduradas · Lichess 0AByB",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "rn3rk1/pQ3ppp/3qpn2/1p6/1P6/P2B3P/2P2PP1/R4RK1 w - - 1 18",
    "side": "w",
    "expected": "Qxa8",
    "solution": [
      "Qxa8",
      "Nc6",
      "Qb7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Scandinavian Defense).",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxa8 Nc6 Qb7. Rating 1515 · temas: vantagem, peça pendurada, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0AByB",
      "rating": 1515,
      "themes": [
        "vantagem",
        "peça pendurada",
        "meio-jogo",
        "curto"
      ],
      "opening": "Scandinavian Defense",
      "gameUrl": "https://lichess.org/game/Cx1O5Aim/black#34"
    }
  },
  {
    "id": "lichess-0OmFe",
    "title": "Peças penduradas · Lichess 0OmFe",
    "category": "Peças penduradas",
    "difficulty": "intermediate",
    "fen": "8/5Bp1/8/1pk1b1p1/p3KpP1/P1P4P/1P6/8 w - - 0 38",
    "side": "w",
    "expected": "Kxe5",
    "solution": [
      "Kxe5",
      "f3",
      "Bd5",
      "f2",
      "Bg2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kxe5 f3 Bd5 f2 Bg2. Rating 1689 · temas: final de bispos, vitória decisiva, lance defensivo, final, peça pendurada, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0OmFe",
      "rating": 1689,
      "themes": [
        "final de bispos",
        "vitória decisiva",
        "lance defensivo",
        "final",
        "peça pendurada",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/yNXZ5OTG/black#74"
    }
  },
  {
    "id": "lichess-0Ui2q",
    "title": "Peças penduradas · Lichess 0Ui2q",
    "category": "Peças penduradas",
    "difficulty": "advanced",
    "fen": "8/3k2K1/5P2/8/8/8/4R2r/8 b - - 0 76",
    "side": "b",
    "expected": "Rxe2",
    "solution": [
      "Rxe2",
      "f7",
      "Rg2+",
      "Kf6",
      "Rf2+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma peça adversária sem defesa suficiente.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe2 f7 Rg2+ Kf6 Rf2+. Rating 1917 · temas: vitória decisiva, final, peça pendurada, longo, final de torres.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Ui2q",
      "rating": 1917,
      "themes": [
        "vitória decisiva",
        "final",
        "peça pendurada",
        "longo",
        "final de torres"
      ],
      "gameUrl": "https://lichess.org/game/5Y8JECTM#151"
    }
  },
  {
    "id": "lichess-01MQ3",
    "title": "Finais · Lichess 01MQ3",
    "category": "Finais",
    "difficulty": "beginner",
    "fen": "1r6/1Rb1k3/p3p2p/B5p1/2r1p3/6PP/3R1P2/6K1 w - - 1 38",
    "side": "w",
    "expected": "Rxc7+",
    "solution": [
      "Rxc7+",
      "Rxc7",
      "Bxc7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxc7+ Rxc7 Bxc7. Rating 913 · temas: vantagem, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01MQ3",
      "rating": 913,
      "themes": [
        "vantagem",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/p97EKhqM/black#74"
    }
  },
  {
    "id": "lichess-02x7v",
    "title": "Finais · Lichess 02x7v",
    "category": "Finais",
    "difficulty": "beginner",
    "fen": "8/2Pb4/8/Pp6/5p1p/2k2K1P/6P1/8 w - - 0 51",
    "side": "w",
    "expected": "a6",
    "solution": [
      "a6",
      "Bc8",
      "a7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: a6 Bc8 a7. Rating 1052 · temas: peão avançado, final de bispos, vitória decisiva, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/02x7v",
      "rating": 1052,
      "themes": [
        "peão avançado",
        "final de bispos",
        "vitória decisiva",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/fpK3EPQM/black#100"
    }
  },
  {
    "id": "lichess-01nyk",
    "title": "Finais · Lichess 01nyk",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "8/1k6/1P1Kp1p1/3pP3/7P/8/8/8 b - - 2 48",
    "side": "b",
    "expected": "d4",
    "solution": [
      "d4",
      "Kxe6",
      "d3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: d4 Kxe6 d3. Rating 1169 · temas: vitória decisiva, final, final de peões, lance calmo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01nyk",
      "rating": 1169,
      "themes": [
        "vitória decisiva",
        "final",
        "final de peões",
        "lance calmo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/332ya2H6#95"
    }
  },
  {
    "id": "lichess-0284p",
    "title": "Finais · Lichess 0284p",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "8/p5k1/6r1/1q1pp2R/4P3/4QK2/5P2/8 w - - 0 39",
    "side": "w",
    "expected": "Qxa7+",
    "solution": [
      "Qxa7+",
      "Kf6",
      "Rf5+",
      "Ke6",
      "Qf7+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxa7+ Kf6 Rf5+ Ke6 Qf7+. Rating 1291 · temas: vitória decisiva, final, rei exposto, longo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0284p",
      "rating": 1291,
      "themes": [
        "vitória decisiva",
        "final",
        "rei exposto",
        "longo"
      ],
      "gameUrl": "https://lichess.org/game/oVgCEjRr/black#76"
    }
  },
  {
    "id": "lichess-00Dib",
    "title": "Finais · Lichess 00Dib",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "7k/8/4PKR1/3r4/6Pb/8/8/8 w - - 3 47",
    "side": "w",
    "expected": "g5",
    "solution": [
      "g5",
      "Bxg5+",
      "Rxg5",
      "Rxg5",
      "Kxg5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: g5 Bxg5+ Rxg5 Rxg5 Kxg5. Rating 1468 · temas: final, mestre.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00Dib",
      "rating": 1468,
      "themes": [
        "final",
        "mestre"
      ],
      "gameUrl": "https://lichess.org/game/o6FLrwm5/black#92"
    }
  },
  {
    "id": "lichess-000Sa",
    "title": "Finais · Lichess 000Sa",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "2Q2bk1/5p1p/p5p1/2p3P1/4B3/7P/qPr2P2/2K4R w - - 0 33",
    "side": "w",
    "expected": "Bxc2",
    "solution": [
      "Bxc2",
      "Qa1+",
      "Bb1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bxc2 Qa1+ Bb1. Rating 1563 · temas: vantagem, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/000Sa",
      "rating": 1563,
      "themes": [
        "vantagem",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/lTTa9lwd/black#64"
    }
  },
  {
    "id": "lichess-01Shz",
    "title": "Finais · Lichess 01Shz",
    "category": "Finais",
    "difficulty": "intermediate",
    "fen": "5k2/1p1r1p2/p1p4p/2Pn2p1/3R4/1P4P1/PN3PKP/8 b - - 1 29",
    "side": "b",
    "expected": "Nf4+",
    "solution": [
      "Nf4+",
      "Rxf4",
      "gxf4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nf4+ Rxf4 gxf4. Rating 1638 · temas: vitória decisiva, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01Shz",
      "rating": 1638,
      "themes": [
        "vitória decisiva",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/gILDftXE#57"
    }
  },
  {
    "id": "lichess-04Ojj",
    "title": "Finais · Lichess 04Ojj",
    "category": "Finais",
    "difficulty": "advanced",
    "fen": "8/1p2k2p/p3P1p1/2PP4/2K1b2P/8/1P3P2/8 w - - 1 36",
    "side": "w",
    "expected": "Kd4",
    "solution": [
      "Kd4",
      "Bb1",
      "Ke5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kd4 Bb1 Ke5. Rating 1730 · temas: vantagem, final de bispos, lance defensivo, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04Ojj",
      "rating": 1730,
      "themes": [
        "vantagem",
        "final de bispos",
        "lance defensivo",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/9iQkwadt/black#70"
    }
  },
  {
    "id": "lichess-00hA5",
    "title": "Finais · Lichess 00hA5",
    "category": "Finais",
    "difficulty": "advanced",
    "fen": "8/2p3k1/1p1p2Pn/p2P1K1P/P1P5/1P6/8/8 w - - 3 54",
    "side": "w",
    "expected": "Ke6",
    "solution": [
      "Ke6",
      "Ng8",
      "Kd7"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ke6 Ng8 Kd7. Rating 1819 · temas: vitória decisiva, lance defensivo, final, final de cavalos, mestre, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00hA5",
      "rating": 1819,
      "themes": [
        "vitória decisiva",
        "lance defensivo",
        "final",
        "final de cavalos",
        "mestre",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/JOwIOHIj/black#106"
    }
  },
  {
    "id": "lichess-03X11",
    "title": "Finais · Lichess 03X11",
    "category": "Finais",
    "difficulty": "advanced",
    "fen": "8/pk4p1/3R3p/1P1n1Q2/8/6P1/3r1PPK/3q4 w - - 2 35",
    "side": "w",
    "expected": "Qd7+",
    "solution": [
      "Qd7+",
      "Nc7",
      "Rxd2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Usa o rei e os peões: cada lance conta no final.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qd7+ Nc7 Rxd2. Rating 2014 · temas: vantagem, final, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/03X11",
      "rating": 2014,
      "themes": [
        "vantagem",
        "final",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/it6oW3kM/black#68"
    }
  },
  {
    "id": "lichess-0ITmf",
    "title": "Promoção · Lichess 0ITmf",
    "category": "Promoção",
    "difficulty": "beginner",
    "fen": "7R/8/8/8/R6p/P1P3pk/7n/7K b - - 1 47",
    "side": "b",
    "expected": "g2+",
    "solution": [
      "g2+",
      "Kg1",
      "Nf3+",
      "Kf2",
      "g1=Q+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: g2+ Kg1 Nf3+ Kf2 g1=Q+. Rating 957 · temas: peão avançado, vitória decisiva, final, rei exposto, longo, promoção.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0ITmf",
      "rating": 957,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "final",
        "rei exposto",
        "longo",
        "promoção"
      ],
      "gameUrl": "https://lichess.org/game/AXGrkBuc#93"
    }
  },
  {
    "id": "lichess-0H9Lo",
    "title": "Promoção · Lichess 0H9Lo",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "3r4/1P4p1/4k3/4p3/6P1/6K1/3p3P/3R4 w - - 1 44",
    "side": "w",
    "expected": "Rxd2",
    "solution": [
      "Rxd2",
      "Rxd2",
      "b8=Q"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxd2 Rxd2 b8=Q. Rating 1104 · temas: peão avançado, vantagem, desvio, final, promoção, final de torres, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0H9Lo",
      "rating": 1104,
      "themes": [
        "peão avançado",
        "vantagem",
        "desvio",
        "final",
        "promoção",
        "final de torres",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/huPsMfMI/black#86"
    }
  },
  {
    "id": "lichess-0EAlD",
    "title": "Promoção · Lichess 0EAlD",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "8/P6p/1P6/2k5/5P2/6pP/r7/6K1 w - - 0 52",
    "side": "w",
    "expected": "b7",
    "solution": [
      "b7",
      "Ra1+",
      "Kg2",
      "Rxa7",
      "b8=Q"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: b7 Ra1+ Kg2 Rxa7 b8=Q. Rating 1221 · temas: peão avançado, vitória decisiva, final, longo, promoção, final de torres.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0EAlD",
      "rating": 1221,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "final",
        "longo",
        "promoção",
        "final de torres"
      ],
      "gameUrl": "https://lichess.org/game/VbJJUlH1/black#102"
    }
  },
  {
    "id": "lichess-0g2t9",
    "title": "Promoção · Lichess 0g2t9",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "6r1/6PR/2p4P/8/1p1p4/4k3/PP6/6K1 b - - 0 40",
    "side": "b",
    "expected": "d3",
    "solution": [
      "d3",
      "Rh8",
      "d2",
      "Rxg8",
      "d1=Q+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: d3 Rh8 d2 Rxg8 d1=Q+. Rating 1349 · temas: peão avançado, vitória decisiva, final, longo, promoção, final de torres.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0g2t9",
      "rating": 1349,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "final",
        "longo",
        "promoção",
        "final de torres"
      ],
      "gameUrl": "https://lichess.org/game/mtR9scPT#79"
    }
  },
  {
    "id": "lichess-0cplu",
    "title": "Promoção · Lichess 0cplu",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "6R1/5p2/1P2nk2/7p/6pK/4P3/5P1P/7r w - - 2 41",
    "side": "w",
    "expected": "b7",
    "solution": [
      "b7",
      "Rb1",
      "b8=Q",
      "Rxb8",
      "Rxb8"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: b7 Rb1 b8=Q Rxb8 Rxb8. Rating 1423 · temas: peão avançado, vitória decisiva, final, longo, promoção.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0cplu",
      "rating": 1423,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "final",
        "longo",
        "promoção"
      ],
      "gameUrl": "https://lichess.org/game/wWqPsocZ/black#80"
    }
  },
  {
    "id": "lichess-0FgN7",
    "title": "Promoção · Lichess 0FgN7",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "1k2r3/2p5/pp2R3/3P1P2/2P3p1/P7/KP2p3/4R1rB b - - 4 40",
    "side": "b",
    "expected": "Rxe6",
    "solution": [
      "Rxe6",
      "Rxg1",
      "e1=Q",
      "dxe6",
      "Qxg1"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxe6 Rxg1 e1=Q dxe6 Qxg1. Rating 1517 · temas: peão avançado, vantagem, final, longo, promoção.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0FgN7",
      "rating": 1517,
      "themes": [
        "peão avançado",
        "vantagem",
        "final",
        "longo",
        "promoção"
      ],
      "gameUrl": "https://lichess.org/game/YU8opWB7#79"
    }
  },
  {
    "id": "lichess-0Vne9",
    "title": "Promoção · Lichess 0Vne9",
    "category": "Promoção",
    "difficulty": "intermediate",
    "fen": "k7/2P1R3/ppq5/2p2r2/N7/P1P2p2/1P2nP2/1K6 w - - 0 39",
    "side": "w",
    "expected": "Nxb6+",
    "solution": [
      "Nxb6+",
      "Kb7",
      "c8=Q+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxb6+ Kb7 c8=Q+. Rating 1655 · temas: peão avançado, vitória decisiva, xeque descoberto, xeque duplo, final, promoção, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0Vne9",
      "rating": 1655,
      "themes": [
        "peão avançado",
        "vitória decisiva",
        "xeque descoberto",
        "xeque duplo",
        "final",
        "promoção",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/nji1g2s8/black#76"
    }
  },
  {
    "id": "lichess-0D9zG",
    "title": "Promoção · Lichess 0D9zG",
    "category": "Promoção",
    "difficulty": "advanced",
    "fen": "R7/P3k1r1/3p1q2/3P3Q/4Pp1n/4bPp1/4B1K1/8 w - - 1 46",
    "side": "w",
    "expected": "Kh3",
    "solution": [
      "Kh3",
      "Ng6",
      "Re8+",
      "Kxe8",
      "a8=Q+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura uma forma de chegar à promoção ou de ganhar com ela.",
      "A primeira jogada é um lance de rei.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Kh3 Ng6 Re8+ Kxe8 a8=Q+. Rating 1831 · temas: peão avançado, atração, vitória decisiva, lance defensivo, longo, mestre, mestre vs mestre, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0D9zG",
      "rating": 1831,
      "themes": [
        "peão avançado",
        "atração",
        "vitória decisiva",
        "lance defensivo",
        "longo",
        "mestre",
        "mestre vs mestre",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/2HI3sfXn/black#90"
    }
  },
  {
    "id": "lichess-0N64M",
    "title": "Lances intermédios · Lichess 0N64M",
    "category": "Lances intermédios",
    "difficulty": "intermediate",
    "fen": "5rk1/pp4pp/1q1p1np1/3p4/1P1PN3/P3P3/5PPP/2rQKB1R w K - 0 17",
    "side": "w",
    "expected": "Nxf6+",
    "solution": [
      "Nxf6+",
      "gxf6",
      "Qxc1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf6+ gxf6 Qxc1. Rating 1306 · temas: vitória decisiva, lance intermédio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0N64M",
      "rating": 1306,
      "themes": [
        "vitória decisiva",
        "lance intermédio",
        "meio-jogo",
        "curto"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/WqcOhvk6/black#32"
    }
  },
  {
    "id": "lichess-0bDwb",
    "title": "Lances intermédios · Lichess 0bDwb",
    "category": "Lances intermédios",
    "difficulty": "intermediate",
    "fen": "r1bQ1rk1/ppp2pbp/5np1/4n3/7P/2P1PN2/PP2BPP1/RN2K2R b KQ - 0 10",
    "side": "b",
    "expected": "Nxf3+",
    "solution": [
      "Nxf3+",
      "Bxf3",
      "Rxd8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (London System).",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxf3+ Bxf3 Rxd8. Rating 1541 · temas: vantagem, lance intermédio, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0bDwb",
      "rating": 1541,
      "themes": [
        "vantagem",
        "lance intermédio",
        "abertura",
        "curto"
      ],
      "opening": "London System",
      "gameUrl": "https://lichess.org/game/joXUUj9x#19"
    }
  },
  {
    "id": "lichess-0ZEyF",
    "title": "Lances intermédios · Lichess 0ZEyF",
    "category": "Lances intermédios",
    "difficulty": "advanced",
    "fen": "r3kb1r/pp1n1ppp/1q2p3/3pP3/3nbPP1/4B3/PP1NB2P/R2QNRK1 w kq - 0 14",
    "side": "w",
    "expected": "Nxe4",
    "solution": [
      "Nxe4",
      "dxe4",
      "Bxd4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxe4 dxe4 Bxd4. Rating 2022 · temas: vitória decisiva, lance intermédio, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0ZEyF",
      "rating": 2022,
      "themes": [
        "vitória decisiva",
        "lance intermédio",
        "abertura",
        "curto"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/UEkP7vZb/black#26"
    }
  },
  {
    "id": "lichess-0YOrc",
    "title": "Lances intermédios · Lichess 0YOrc",
    "category": "Lances intermédios",
    "difficulty": "intermediate",
    "fen": "r1b2rk1/p1p2ppp/2p5/8/2BPp3/2P1nQ2/PP1K1P2/RN4R1 b - - 0 17",
    "side": "b",
    "expected": "Nxc4+",
    "solution": [
      "Nxc4+",
      "Ke2",
      "exf3+"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Ponziani Opening).",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Nxc4+ Ke2 exf3+. Rating 1189 · temas: vantagem, peça pendurada, lance intermédio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0YOrc",
      "rating": 1189,
      "themes": [
        "vantagem",
        "peça pendurada",
        "lance intermédio",
        "meio-jogo",
        "curto"
      ],
      "opening": "Ponziani Opening",
      "gameUrl": "https://lichess.org/game/DGUrxxF4#33"
    }
  },
  {
    "id": "lichess-0nU4K",
    "title": "Lances intermédios · Lichess 0nU4K",
    "category": "Lances intermédios",
    "difficulty": "intermediate",
    "fen": "2r4k/p5pp/3r4/4p2P/P5q1/1P5b/3R2P1/R2Q2K1 w - - 0 31",
    "side": "w",
    "expected": "Qxg4",
    "solution": [
      "Qxg4",
      "Bxg4",
      "Rxd6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxg4 Bxg4 Rxd6. Rating 1527 · temas: vantagem, lance intermédio, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0nU4K",
      "rating": 1527,
      "themes": [
        "vantagem",
        "lance intermédio",
        "meio-jogo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/6oc66VVz/black#60"
    }
  },
  {
    "id": "lichess-0yhMq",
    "title": "Lances intermédios · Lichess 0yhMq",
    "category": "Lances intermédios",
    "difficulty": "advanced",
    "fen": "4qr2/p3prk1/1p1pQ1p1/2pn3p/7P/3P2PB/PPP2R2/2K2R2 w - - 0 24",
    "side": "w",
    "expected": "Rxf7+",
    "solution": [
      "Rxf7+",
      "Rxf7",
      "Qxd5",
      "Rxf1+",
      "Bxf1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Entre duas ameaças, procura um lance forçado intermediário.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rxf7+ Rxf7 Qxd5 Rxf1+ Bxf1. Rating 1860 · temas: vantagem, lance intermédio, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0yhMq",
      "rating": 1860,
      "themes": [
        "vantagem",
        "lance intermédio",
        "longo",
        "meio-jogo"
      ],
      "gameUrl": "https://lichess.org/game/ERbPXdDO/black#46"
    }
  },
  {
    "id": "lichess-01xk5",
    "title": "Combinações · Lichess 01xk5",
    "category": "Combinações",
    "difficulty": "intermediate",
    "fen": "r3k2r/pp1n1p2/4p1p1/3pPnPp/2pP1Q1P/2B2N2/qPPK1P2/3R3R w kq - 0 20",
    "side": "w",
    "expected": "Ra1",
    "solution": [
      "Ra1",
      "Qxa1",
      "Rxa1"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Ra1 Qxa1 Rxa1. Rating 1164 · temas: vantagem, meio-jogo, curto, trappedPiece.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01xk5",
      "rating": 1164,
      "themes": [
        "vantagem",
        "meio-jogo",
        "curto",
        "trappedPiece"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/yHqZWJsM/black#38"
    }
  },
  {
    "id": "lichess-01SJ3",
    "title": "Combinações · Lichess 01SJ3",
    "category": "Combinações",
    "difficulty": "intermediate",
    "fen": "3rk2r/ppq2ppp/2p1pn2/4b1B1/7P/3Q2N1/PPP2PP1/2KRR3 w k - 2 15",
    "side": "w",
    "expected": "Qxd8+",
    "solution": [
      "Qxd8+",
      "Qxd8",
      "Rxd8+",
      "Kxd8",
      "Rxe5"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é uma captura com xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qxd8+ Qxd8 Rxd8+ Kxd8 Rxe5. Rating 1506 · temas: vantagem, longo, meio-jogo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/01SJ3",
      "rating": 1506,
      "themes": [
        "vantagem",
        "longo",
        "meio-jogo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/oAOvTFiI/black#28"
    }
  },
  {
    "id": "lichess-00Yuf",
    "title": "Combinações · Lichess 00Yuf",
    "category": "Combinações",
    "difficulty": "advanced",
    "fen": "5rk1/n1q2ppp/1p1bpn2/3p1b2/NP1P4/P3PN2/3BBPPP/3Q1RK1 b - - 1 19",
    "side": "b",
    "expected": "Bc2",
    "solution": [
      "Bc2",
      "Qa1",
      "Bxa4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bc2 Qa1 Bxa4. Rating 1905 · temas: vantagem, interferência, meio-jogo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00Yuf",
      "rating": 1905,
      "themes": [
        "vantagem",
        "interferência",
        "meio-jogo",
        "curto"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/1vvu6Sdh#37"
    }
  },
  {
    "id": "lichess-04Vtq",
    "title": "Combinações · Lichess 04Vtq",
    "category": "Combinações",
    "difficulty": "intermediate",
    "fen": "r2qk2r/pp2b1pp/2pp4/5b2/5Pn1/1BN4P/PPP3P1/R1BQR1K1 b kq - 0 14",
    "side": "b",
    "expected": "Qb6+",
    "solution": [
      "Qb6+",
      "Be3",
      "Nxe3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Italian Game).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qb6+ Be3 Nxe3. Rating 1209 · temas: vantagem, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04Vtq",
      "rating": 1209,
      "themes": [
        "vantagem",
        "abertura",
        "curto"
      ],
      "opening": "Italian Game",
      "gameUrl": "https://lichess.org/game/GUJEJoUF#27"
    }
  },
  {
    "id": "lichess-00rEz",
    "title": "Combinações · Lichess 00rEz",
    "category": "Combinações",
    "difficulty": "intermediate",
    "fen": "r1bqk2r/ppp2ppp/3p4/4p3/2PBP2b/5Pn1/PP4PP/RN1QKB1R w KQkq - 0 10",
    "side": "w",
    "expected": "hxg3",
    "solution": [
      "hxg3",
      "Bxg3+",
      "Bf2",
      "Bxf2+",
      "Kxf2"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Kings Pawn Game).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é uma captura.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: hxg3 Bxg3+ Bf2 Bxf2+ Kxf2. Rating 1491 · temas: vantagem, longo, abertura.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/00rEz",
      "rating": 1491,
      "themes": [
        "vantagem",
        "longo",
        "abertura"
      ],
      "opening": "Kings Pawn Game",
      "gameUrl": "https://lichess.org/game/KJUAVfza/black#18"
    }
  },
  {
    "id": "lichess-04Lnq",
    "title": "Combinações · Lichess 04Lnq",
    "category": "Combinações",
    "difficulty": "advanced",
    "fen": "r1bqk1nr/ppppbppp/2n5/4P1B1/2B5/2P2N2/P4PPP/RN1QK2R w KQkq - 3 9",
    "side": "w",
    "expected": "Qd5",
    "solution": [
      "Qd5",
      "Nh6",
      "Bxh6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Scotch Game).",
    "hints": [
      "Calcula uma sequência curta de lances forçados.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qd5 Nh6 Bxh6. Rating 1767 · temas: vantagem, abertura, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/04Lnq",
      "rating": 1767,
      "themes": [
        "vantagem",
        "abertura",
        "curto"
      ],
      "opening": "Scotch Game",
      "gameUrl": "https://lichess.org/game/R5lt2ZJK/black#16"
    }
  },
  {
    "id": "lichess-11Ukp",
    "title": "Combinações posicionais · Lichess 11Ukp",
    "category": "Combinações posicionais",
    "difficulty": "intermediate",
    "fen": "rn1qkb1r/pp2pppp/2p2n2/8/8/2N3P1/PPbPQP1P/R1B1KBNR w KQkq - 0 7",
    "side": "w",
    "expected": "d3",
    "solution": [
      "d3",
      "Bxd3",
      "Qxd3",
      "Qxd3",
      "Bxd3"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de peão.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: d3 Bxd3 Qxd3 Qxd3 Bxd3. Rating 1468 · temas: vantagem, longo, abertura, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/11Ukp",
      "rating": 1468,
      "themes": [
        "vantagem",
        "longo",
        "abertura",
        "lance calmo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/gGUtm4IK/black#12"
    }
  },
  {
    "id": "lichess-1WrwM",
    "title": "Combinações posicionais · Lichess 1WrwM",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "rn3rk1/1bb3p1/2p1pq2/ppPpN3/3P3P/1P1BP3/P4P2/R2QK2R w KQ - 0 18",
    "side": "w",
    "expected": "Qh5",
    "solution": [
      "Qh5",
      "Qh6",
      "Qxh6",
      "gxh6",
      "Rg1+"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Queens Pawn Game).",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh5 Qh6 Qxh6 gxh6 Rg1+. Rating 1702 · temas: vantagem, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/1WrwM",
      "rating": 1702,
      "themes": [
        "vantagem",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "opening": "Queens Pawn Game",
      "gameUrl": "https://lichess.org/game/wCkFoj5g/black#34"
    }
  },
  {
    "id": "lichess-1o3MR",
    "title": "Combinações posicionais · Lichess 1o3MR",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "1rb2b1Q/4pk2/p1pq1pp1/1p6/P1pP3P/2P1P3/5PP1/R3KB1R b KQ - 0 15",
    "side": "b",
    "expected": "Bg7",
    "solution": [
      "Bg7",
      "Qh7",
      "Bf5",
      "h5",
      "Rh8"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Slav Defense).",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bg7 Qh7 Bf5 h5 Rh8. Rating 1921 · temas: vantagem, limpeza de linha, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/1o3MR",
      "rating": 1921,
      "themes": [
        "vantagem",
        "limpeza de linha",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "opening": "Slav Defense",
      "gameUrl": "https://lichess.org/game/EUFLCVkW#29"
    }
  },
  {
    "id": "lichess-0LuYy",
    "title": "Combinações posicionais · Lichess 0LuYy",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "r1b2rk1/p4p1p/2p1p1pQ/3pP3/5P2/P1qB1R2/2P3PP/R5K1 w - - 0 19",
    "side": "w",
    "expected": "Rh3",
    "solution": [
      "Rh3",
      "Qd4+",
      "Kf1",
      "Qxf4+",
      "Qxf4"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real (Caro-Kann).",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rh3 Qd4+ Kf1 Qxf4+ Qxf4. Rating 2140 · temas: vitória decisiva, lance defensivo, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/0LuYy",
      "rating": 2140,
      "themes": [
        "vitória decisiva",
        "lance defensivo",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "opening": "Caro-Kann",
      "gameUrl": "https://lichess.org/game/NCHL6bJ3/black#36"
    }
  },
  {
    "id": "lichess-2O8wp",
    "title": "Combinações posicionais · Lichess 2O8wp",
    "category": "Combinações posicionais",
    "difficulty": "intermediate",
    "fen": "r6k/pp3Qp1/2q2n2/2p1B1p1/6b1/6P1/PPP2P1P/R3R1K1 b - - 1 22",
    "side": "b",
    "expected": "Bh3",
    "solution": [
      "Bh3",
      "f3",
      "Qxf3",
      "Qxb7",
      "Qxb7"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de bispo.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Bh3 f3 Qxf3 Qxb7 Qxb7. Rating 1451 · temas: vitória decisiva, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/2O8wp",
      "rating": 1451,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "gameUrl": "https://lichess.org/game/U1M77eB5#43"
    }
  },
  {
    "id": "lichess-1NZ1s",
    "title": "Combinações posicionais · Lichess 1NZ1s",
    "category": "Combinações posicionais",
    "difficulty": "intermediate",
    "fen": "r1bqr3/p3b1k1/2p1p1p1/2pp2B1/8/2NP2Q1/PPP3PP/5R1K w - - 3 22",
    "side": "w",
    "expected": "Qe5+",
    "solution": [
      "Qe5+",
      "Kg8",
      "Bh6",
      "Bf6",
      "Rxf6"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada dá xeque.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qe5+ Kg8 Bh6 Bf6 Rxf6. Rating 1586 · temas: vitória decisiva, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/1NZ1s",
      "rating": 1586,
      "themes": [
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "gameUrl": "https://lichess.org/game/NUvScUTv/black#42"
    }
  },
  {
    "id": "lichess-2d1cj",
    "title": "Combinações posicionais · Lichess 2d1cj",
    "category": "Combinações posicionais",
    "difficulty": "intermediate",
    "fen": "1r1qr1k1/5p1p/3p1Pp1/p1n1p3/PpPpP3/1P1P2PP/6BK/R1Q2R2 w - - 5 26",
    "side": "w",
    "expected": "Qh6",
    "solution": [
      "Qh6",
      "Ne6",
      "h4",
      "Kh8",
      "Bh3"
    ],
    "objective": "Jogas com as brancas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de dama.",
      "A linha completa tem 5 lances (3 teus e 2 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Qh6 Ne6 h4 Kh8 Bh3. Rating 1681 · temas: limpeza de linha, vitória decisiva, longo, meio-jogo, lance calmo.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/2d1cj",
      "rating": 1681,
      "themes": [
        "limpeza de linha",
        "vitória decisiva",
        "longo",
        "meio-jogo",
        "lance calmo"
      ],
      "gameUrl": "https://lichess.org/game/CjjAmIDf/black#50"
    }
  },
  {
    "id": "lichess-1fize",
    "title": "Combinações posicionais · Lichess 1fize",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "r5k1/1b1rppbp/p4np1/8/4P3/1P1B1P2/PB1NK1PP/2R4R b - - 3 18",
    "side": "b",
    "expected": "Rad8",
    "solution": [
      "Rad8",
      "Nc4",
      "Rxd3"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real (Sicilian Defense).",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rad8 Nc4 Rxd3. Rating 1768 · temas: vitória decisiva, meio-jogo, lance calmo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/1fize",
      "rating": 1768,
      "themes": [
        "vitória decisiva",
        "meio-jogo",
        "lance calmo",
        "curto"
      ],
      "opening": "Sicilian Defense",
      "gameUrl": "https://lichess.org/game/ILENT6YR#35"
    }
  },
  {
    "id": "lichess-37ZH2",
    "title": "Combinações posicionais · Lichess 37ZH2",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "4r2k/1b4p1/p1ppr3/5p2/1P2P2p/P1Q1RPqP/2P2NP1/4R1K1 b - - 3 32",
    "side": "b",
    "expected": "Rg6",
    "solution": [
      "Rg6",
      "Ng4",
      "fxg4"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rg6 Ng4 fxg4. Rating 1879 · temas: vantagem, meio-jogo, lance calmo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/37ZH2",
      "rating": 1879,
      "themes": [
        "vantagem",
        "meio-jogo",
        "lance calmo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/NxHjlWOP#63"
    }
  },
  {
    "id": "lichess-1irJO",
    "title": "Combinações posicionais · Lichess 1irJO",
    "category": "Combinações posicionais",
    "difficulty": "advanced",
    "fen": "r4rk1/pp4pp/4p3/2p1bp2/P2pP2q/1P1P1P2/2P1Q3/R1B1RNK1 b - - 0 21",
    "side": "b",
    "expected": "Rf6",
    "solution": [
      "Rf6",
      "exf5",
      "exf5"
    ],
    "objective": "Jogas com as pretas. Encontra a sequência tática desta posição real.",
    "hints": [
      "Procura um lance calmo que crie uma ameaça difícil de ver.",
      "A primeira jogada é um lance de torre.",
      "A linha completa tem 3 lances (2 teus e 1 do adversário)."
    ],
    "explanation": "Solução da base de puzzles da Lichess: Rf6 exf5 exf5. Rating 2038 · temas: vantagem, meio-jogo, lance calmo, curto.",
    "source": {
      "name": "Lichess puzzle database",
      "url": "https://lichess.org/training/1irJO",
      "rating": 2038,
      "themes": [
        "vantagem",
        "meio-jogo",
        "lance calmo",
        "curto"
      ],
      "gameUrl": "https://lichess.org/game/mofKWW9v#41"
    }
  }
];

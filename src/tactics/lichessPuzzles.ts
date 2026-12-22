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
  }
];

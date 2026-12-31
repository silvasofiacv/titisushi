/* ═══════════════════════════════════════════════════
   MENU DATA  ─  46 itens com fotos Unsplash temáticas
   ⚠️  Atualize preços conforme o menu real do restaurante
═══════════════════════════════════════════════════ */
const MENU = [
  {
    "id": 1,
    "cat": "Entradas",
    "name": "Sushi de abobrinha",
    "price": 700,
    "photo": "assets/images/menu/sushi-de-abobrinha.jpg"
  },
  {
    "id": 2,
    "cat": "Entradas",
    "name": "Ceviche",
    "desc": "Serra e atum em cubos marinado em molho ponzu",
    "price": 800,
    "photo": "assets/images/menu/ceviche.jpg"
  },
  {
    "id": 3,
    "cat": "Entradas",
    "name": "Popcorn frango",
    "price": 500,
    "photo": "assets/images/menu/popcorn-frango.jpg"
  },
  {
    "id": 4,
    "cat": "Entradas",
    "name": "Popcorn camarão",
    "price": 900,
    "photo": "assets/images/menu/popcorn-camarao.jpg"
  },
  {
    "id": 5,
    "cat": "Entradas",
    "name": "Yakitori de gambas",
    "price": 900,
    "photo": "assets/images/menu/yakitori-de-gambas.jpg"
  },
  {
    "id": 6,
    "cat": "Entradas",
    "name": "Yakitori de frango",
    "price": 600,
    "photo": "assets/images/menu/yakitori-de-frango.jpg"
  },
  {
    "id": 7,
    "cat": "Entradas",
    "name": "Tataki de atum",
    "price": 1000,
    "photo": "assets/images/menu/tataki-de-atum.jpg"
  },
  {
    "id": 8,
    "cat": "Entradas",
    "name": "Carpaccio de atum",
    "price": 1000,
    "photo": "assets/images/menu/carpaccio-de-atum.jpg"
  },
  {
    "id": 9,
    "cat": "Entradas",
    "name": "Queijo gratinado com ervas",
    "price": 550,
    "photo": "assets/images/menu/queijo-gratinado-com-ervas.jpg"
  },
  {
    "id": 10,
    "cat": "Entradas",
    "name": "Tempura de gambas",
    "price": 1000,
    "photo": "assets/images/menu/tempura-de-gambas.jpg"
  },
  {
    "id": 11,
    "cat": "Entradas",
    "name": "Tempura de legumes",
    "price": 800,
    "photo": "assets/images/menu/tempura-de-legumes.jpg"
  },
  {
    "id": 12,
    "cat": "Entradas",
    "name": "Tartar de atum",
    "price": 800,
    "photo": "assets/images/menu/tartar-de-atum.jpg"
  },
  {
    "id": 13,
    "cat": "Entradas",
    "name": "Salada tataki",
    "price": 1495,
    "photo": "assets/images/menu/salada-tataki.jpg"
  },
  {
    "id": 14,
    "cat": "Entradas",
    "name": "Salada sunomono",
    "price": 450,
    "photo": "assets/images/menu/salada-sunomono.jpg"
  },
  {
    "id": 15,
    "cat": "Combinados",
    "name": "Combo mini barco (50 peças)",
    "price": 4800,
    "photo": "assets/images/menu/combo-mini-barco-50-pecas.jpg"
  },
  {
    "id": 16,
    "cat": "Combinados",
    "name": "Combo Titanic (100 peças)",
    "price": 9000,
    "photo": "assets/images/menu/combo-titanic-100-pecas.jpg"
  },
  {
    "id": 17,
    "cat": "Combinados",
    "name": "Combo premium (16 peças)",
    "desc": "Maki salmão, camarão, rainbow, volcano roll, sashimi",
    "price": 1600,
    "photo": "assets/images/menu/combo-premium-16-pecas.jpg"
  },
  {
    "id": 18,
    "cat": "Combinados",
    "name": "Combo mini (12 peças)",
    "desc": "Maki salmão, camarão, rainbow, tempura roll, sashimi, e nigiri",
    "price": 1300,
    "photo": "assets/images/menu/combo-mini-12-pecas.jpg"
  },
  {
    "id": 19,
    "cat": "Combinados",
    "name": "Combo + salmão (14 peças)",
    "price": 2300,
    "photo": "assets/images/menu/combo-salmao-14-pecas.jpg"
  },
  {
    "id": 20,
    "cat": "Combinados",
    "name": "Combo + sashimi (20 peças)",
    "desc": "Tuna maki, Crunchy salmon uramaki, Shrimp uramaki, Volcano roll, Hot roll, California roll, Sashimi, Nigiri",
    "price": 1800,
    "photo": "assets/images/menu/combo-sashimi-20-pecas.jpg"
  },
  {
    "id": 21,
    "cat": "Combinados",
    "name": "Combo atum (16 peças)",
    "desc": "Maki atum, Uramaki atum, California com atum, Gunkan, e Niguiri",
    "price": 1600,
    "photo": "assets/images/menu/combo-atum-16-pecas.jpg"
  },
  {
    "id": 22,
    "cat": "Combinados",
    "name": "Combo sushi & sashimi (32 peças)",
    "desc": "Maki atum, Uramaki salmão crocante, Uramaki camarão, Volcano roll, Rice roll, Hot roll, California roll, Sashimi, Niguiri",
    "price": 3200,
    "photo": "assets/images/menu/combo-sushi-e-sashimi-32-pecas.jpg"
  },
  {
    "id": 23,
    "cat": "Combinados",
    "name": "Combo sashimi (12 peças)",
    "price": 1500,
    "photo": "assets/images/menu/combo-sashimi.jpg"
  },
  {
    "id": 24,
    "cat": "Combinados",
    "name": "Combo fusão (18 peças)",
    "price": 1800,
    "photo": null
  },
  {
    "id": 25,
    "cat": "Combinados",
    "name": "Combo hot (16 peças)",
    "price": 1500,
    "photo": null
  },
  {
    "id": 26,
    "cat": "Combinados",
    "name": "Combo vegetariano (16 peças)",
    "desc": "",
    "price": 1300,
    "photo": null
  },
  {
    "id": 27,
    "cat": "Hossomaki",
    "name": "Hossomaki atum",
    "price": 700,
    "photo": "assets/images/menu/hossomaki-atum.jpg"
  },
  {
    "id": 28,
    "cat": "Hossomaki",
    "name": "Hossomaki peixe branco",
    "price": 700,
    "photo": "assets/images/menu/hossomaki-peixe-branco.jpg"
  },
  {
    "id": 29,
    "cat": "Hossomaki",
    "name": "Hossomaki veggie",
    "price": 550,
    "photo": "assets/images/menu/hossomaki-veggie.jpg"
  },
  {
    "id": 30,
    "cat": "Hossomaki",
    "name": "Hossomaki frushi",
    "desc": "8 peças",
    "price": 600,
    "photo": "assets/images/menu/hossomaki-frushi.jpg"
  },
  {
    "id": 31,
    "cat": "Hossomaki",
    "name": "Hossomaki pepino",
    "price": 700,
    "photo": "assets/images/menu/hossomaki-pepino.jpg"
  },
  {
    "id": 32,
    "cat": "Hossomaki",
    "name": "Hossomaki salmão",
    "price": 800,
    "photo": "assets/images/menu/hossomaki-salmao.jpg"
  },
  {
    "id": 33,
    "cat": "Uramaki",
    "name": "Uramaki Philadelphia",
    "price": 900,
    "photo": "assets/images/menu/uramaki-philadelphia.jpg"
  },
  {
    "id": 34,
    "cat": "Uramaki",
    "name": "Uramaki california",
    "price": 700,
    "photo": "assets/images/menu/uramaki-california.jpg"
  },
  {
    "id": 35,
    "cat": "Uramaki",
    "name": "Uramaki california & atum",
    "price": 800,
    "photo": "assets/images/menu/uramaki-california-e-atum.jpg"
  },
  {
    "id": 36,
    "cat": "Uramaki",
    "name": "salmão crocante",
    "price": 850,
    "photo": "assets/images/menu/salmao-crocante.jpg"
  },
  {
    "id": 37,
    "cat": "Uramaki",
    "name": "Uramaki camarão",
    "price": 850,
    "photo": "assets/images/menu/uramaki-camarao.jpg"
  },
  {
    "id": 38,
    "cat": "Uramaki",
    "name": "Uramaki atum",
    "price": 750,
    "photo": "assets/images/menu/uramaki-atum.jpg"
  },
  {
    "id": 39,
    "cat": "Tempura rolls",
    "name": "Hot roll",
    "price": 700,
    "photo": "assets/images/menu/hot-roll.jpg"
  },
  {
    "id": 40,
    "cat": "Tempura rolls",
    "name": "Tempura roll",
    "price": 900,
    "photo": "assets/images/menu/tempura-roll.jpg"
  },
  {
    "id": 41,
    "cat": "Temaki",
    "name": "Temaki peixe branco",
    "price": 550,
    "photo": "assets/images/menu/temaki-peixe-branco.jpg"
  },
  {
    "id": 42,
    "cat": "Temaki",
    "name": "Temaki camarão",
    "price": 700,
    "photo": "assets/images/menu/temaki-camarao.jpg"
  },
  {
    "id": 43,
    "cat": "Temaki",
    "name": "Temaki salmão Filadélfia",
    "price": 750,
    "photo": "assets/images/menu/temaki-salmao-filadelfia.jpg"
  },
  {
    "id": 44,
    "cat": "Temaki",
    "name": "Temaki california",
    "price": 350,
    "photo": "assets/images/menu/temaki-california.jpg"
  },
  {
    "id": 45,
    "cat": "Temaki",
    "name": "Temaki atum Filadélfia",
    "price": 600,
    "photo": "assets/images/menu/temaki-atum-filadelfia.jpg"
  },
  {
    "id": 46,
    "cat": "Temaki",
    "name": "Temaki salmão",
    "price": 600,
    "photo": "assets/images/menu/temaki-salmao.jpg"
  },
  {
    "id": 47,
    "cat": "Temaki",
    "name": "Temaki atum",
    "desc": "1 peça",
    "price": 580,
    "photo": "assets/images/menu/temaki-atum.jpg"
  },
  {
    "id": 48,
    "cat": "Niguiri",
    "name": "Niguiri veggie",
    "price": 320,
    "photo": "assets/images/menu/niguiri-veggie.jpg"
  },
  {
    "id": 49,
    "cat": "Niguiri",
    "name": "Niguiri salmão",
    "price": 390,
    "photo": "assets/images/menu/niguiri-salmao.jpg"
  },
  {
    "id": 50,
    "cat": "Niguiri",
    "name": "Niguiri peixe branco",
    "price": 350,
    "photo": "assets/images/menu/niguiri-peixe-branco.jpg"
  },
  {
    "id": 51,
    "cat": "Niguiri",
    "name": "Niguiri atum",
    "price": 290,
    "photo": "assets/images/menu/niguiri-atum.jpg"
  },
  {
    "id": 52,
    "cat": "Niguiri",
    "name": "Niguiri gambas",
    "price": 400,
    "photo": "assets/images/menu/niguiri-gambas.jpg"
  },
  {
    "id": 53,
    "cat": "Sashimi",
    "name": "Sashimi peixe branco",
    "price": 550,
    "photo": "assets/images/menu/sashimi-peixe-branco.jpg"
  },
  {
    "id": 54,
    "cat": "Sashimi",
    "name": "Sashimi salmão",
    "price": 580,
    "photo": "assets/images/menu/sashimi-salmao.jpg"
  },
  {
    "id": 55,
    "cat": "Sashimi",
    "name": "Sashimi atum",
    "price": 420,
    "photo": "assets/images/menu/sashimi-atum.jpg"
  },
  {
    "id": 56,
    "cat": "Fusion",
    "name": "Rice roll",
    "desc": "8 peças de maki de folha de arroz com salmão, fruta, delícias do mar, pepino e rúcula",
    "price": 950,
    "photo": "assets/images/menu/rice-roll.jpg"
  },
  {
    "id": 57,
    "cat": "Fusion",
    "name": "Tempura roll",
    "price": 900,
    "photo": "assets/images/menu/tempura-roll.jpg"
  },
  {
    "id": 58,
    "cat": "Fusion",
    "name": "Sushi burrito crunchy",
    "price": 990,
    "photo": null
  },
  {
    "id": 59,
    "cat": "Fusion",
    "name": "Volcano roll",
    "price": 850,
    "photo": null
  },
  {
    "id": 60,
    "cat": "Fusion",
    "name": "Sushi burrito mix",
    "price": 900,
    "photo": null
  },
  {
    "id": 61,
    "cat": "Fusion",
    "name": "Gunkan atum",
    "price": 1000,
    "photo": null
  },
  {
    "id": 62,
    "cat": "Fusion",
    "name": "Gunkan Salmão",
    "price": 1200,
    "photo": "assets/images/menu/gunkan-salmao.jpg"
  },
  {
    "id": 63,
    "cat": "Poke bowls",
    "name": "Poke frango teriyaki",
    "price": 900,
    "photo": null
  },
  {
    "id": 64,
    "cat": "Poke bowls",
    "name": "Poke poisson",
    "desc": "Atum, serra e salmão em cubos marinado com frutas da época, pepino, picles de couve roxa e molho bangbang",
    "price": 1000,
    "photo": "assets/images/menu/poke-poisson.jpg"
  },
  {
    "id": 65,
    "cat": "Poke bowls",
    "name": "Poke bowl camarão crocante",
    "price": 1100,
    "photo": "assets/images/menu/poke-bowl-camarao-crocante.jpg"
  },
  {
    "id": 66,
    "cat": "Oriental",
    "name": "Frango teriyaki com legumes salteados",
    "price": 900,
    "photo": "assets/images/menu/frango-teriyaki-com-legumes-salteados.jpg"
  },
  {
    "id": 67,
    "cat": "Oriental",
    "name": "Yakissoba de frango",
    "price": 900,
    "photo": "assets/images/menu/yakissoba-de-frango.jpg"
  },
  {
    "id": 68,
    "cat": "Oriental",
    "name": "Arroz xau xau",
    "price": 450,
    "photo": null
  },
  {
    "id": 69,
    "cat": "Oriental",
    "name": "Legumes Salteados com cogumelo shiitake",
    "price": 350,
    "photo": null
  },
  {
    "id": 70,
    "cat": "Cervejas",
    "name": "Strela Kriola 0.33L",
    "desc": "",
    "price": 190,
    "photo": "assets/images/menu/strela-kriola-0-33l.jpg"
  },
  {
    "id": 71,
    "cat": "Cervejas",
    "name": "Heineken 0.33L",
    "desc": "",
    "price": 230,
    "photo": "assets/images/menu/heineken-0-33l.jpg"
  },
  {
    "id": 72,
    "cat": "Cervejas",
    "name": "Superbock 0.33L",
    "desc": "",
    "price": 200,
    "photo": "assets/images/menu/superbock-0-33l.jpg"
  },
  {
    "id": 73,
    "cat": "Cervejas",
    "name": "Somerby maçã 0.33L",
    "desc": "",
    "price": 300,
    "photo": "assets/images/menu/somerby-maca-0-33l.jpg"
  },
  {
    "id": 74,
    "cat": "Vinhos",
    "name": "Papa Figos - Tinto",
    "desc": "",
    "price": 2200,
    "photo": null
  },
  {
    "id": 75,
    "cat": "Vinhos",
    "name": "Montagne Noire Syrah - Tinto",
    "desc": "",
    "price": 1900,
    "photo": null
  },
  {
    "id": 76,
    "cat": "Vinhos",
    "name": "Castro - Tinto",
    "desc": "",
    "price": 2100,
    "photo": null
  },
  {
    "id": 77,
    "cat": "Vinhos",
    "name": "Flor de Castro - Tinto",
    "desc": "",
    "price": 2100,
    "photo": null
  },
  {
    "id": 78,
    "cat": "Vinhos",
    "name": "Kretxeu - Tinto",
    "desc": "",
    "price": 1800,
    "photo": null
  },
  {
    "id": 79,
    "cat": "Vinhos",
    "name": "Care XCLNT - Tinto",
    "desc": "",
    "price": 4900,
    "photo": null
  },
  {
    "id": 80,
    "cat": "Vinhos",
    "name": "Cabriz - Tinto",
    "desc": "",
    "price": 1900,
    "photo": null
  },
  {
    "id": 81,
    "cat": "Vinhos",
    "name": "Care Sobre Lias - Tinto",
    "desc": "",
    "price": 1700,
    "photo": null
  },
  {
    "id": 82,
    "cat": "Vinhos",
    "name": "Chã - Tinto",
    "desc": "",
    "price": 2000,
    "photo": null
  },
  {
    "id": 83,
    "cat": "Vinhos",
    "name": "Pera Doce - Tinto",
    "desc": "",
    "price": 1500,
    "photo": null
  },
  {
    "id": 84,
    "cat": "Vinhos",
    "name": "Fiuza - Tinto",
    "desc": "",
    "price": 1700,
    "photo": null
  },
  {
    "id": 85,
    "cat": "Vinhos",
    "name": "Esporão Reserva - Tinto",
    "desc": "",
    "price": 2800,
    "photo": null
  },
  {
    "id": 86,
    "cat": "Vinhos",
    "name": "Segredo São Miguel - Tinto",
    "desc": "",
    "price": 1600,
    "photo": null
  },
  {
    "id": 87,
    "cat": "Vinhos",
    "name": "Silk & Spice - Tinto",
    "desc": "",
    "price": 2100,
    "photo": null
  },
  {
    "id": 88,
    "cat": "Vinhos",
    "name": "Care Sobre Lias - Rosé",
    "desc": "",
    "price": 1600,
    "photo": null
  },
  {
    "id": 89,
    "cat": "Vinhos",
    "name": "Mateus - Rosé",
    "desc": "",
    "price": 1800,
    "photo": null
  },
  {
    "id": 90,
    "cat": "Vinhos",
    "name": "Lagarto pintado - Verde",
    "desc": "",
    "price": 1500,
    "photo": null
  },
  {
    "id": 91,
    "cat": "Vinhos",
    "name": "Care Sobre Lias - Branco",
    "desc": "",
    "price": 1600,
    "photo": null
  },
  {
    "id": 92,
    "cat": "Vinhos",
    "name": "Casal Garcia Sweet - Branco",
    "desc": "",
    "price": 1700,
    "photo": null
  },
  {
    "id": 93,
    "cat": "Vinhos",
    "name": "Cabriz - Branco",
    "desc": "",
    "price": 1900,
    "photo": null
  },
  {
    "id": 94,
    "cat": "Vinhos",
    "name": "Papa Figos - Branco",
    "desc": "",
    "price": 2200,
    "photo": null
  },
  {
    "id": 95,
    "cat": "Vinhos",
    "name": "Monte Velho - Branco",
    "desc": "",
    "price": 1800,
    "photo": null
  },
  {
    "id": 96,
    "cat": "Vinhos",
    "name": "Segredo São Miguel - Branco",
    "desc": "",
    "price": 1600,
    "photo": null
  },
  {
    "id": 97,
    "cat": "Vinhos",
    "name": "Flor de Castro - Branco",
    "desc": "",
    "price": 2200,
    "photo": null
  },
  {
    "id": 98,
    "cat": "Outras bebidas",
    "name": "Coca-Cola 0.5L",
    "desc": "",
    "price": 180,
    "photo": "assets/images/menu/coca-cola-0-5l.jpg"
  },
  {
    "id": 99,
    "cat": "Outras bebidas",
    "name": "Aguas das pedras",
    "desc": "",
    "price": 200,
    "photo": "assets/images/menu/aguas-das-pedras.jpg"
  },
  {
    "id": 100,
    "cat": "Outras bebidas",
    "name": "Sprite 0.5L",
    "desc": "",
    "price": 180,
    "photo": "assets/images/menu/sprite-0-5l.jpg"
  },
  {
    "id": 101,
    "cat": "Outras bebidas",
    "name": "Compal 0.30L",
    "desc": "",
    "price": 200,
    "photo": "assets/images/menu/compal-0-30l.jpg"
  },
  {
    "id": 102,
    "cat": "Outras bebidas",
    "name": "Guarana 0.33L",
    "desc": "",
    "price": 230,
    "photo": "assets/images/menu/guarana-0-33l.jpg"
  },
  {
    "id": 103,
    "cat": "Outras bebidas",
    "name": "Tonic 0.33L",
    "desc": "",
    "price": 180,
    "photo": "assets/images/menu/tonic-0-33l.jpg"
  },
  {
    "id": 104,
    "cat": "Outras bebidas",
    "name": "Fanta 0.33L",
    "desc": "",
    "price": 180,
    "photo": "assets/images/menu/fanta-0-33l.jpg"
  },
  {
    "id": 105,
    "cat": "Outras bebidas",
    "name": "Agua 0.5L",
    "desc": "",
    "price": 100,
    "photo": "assets/images/menu/agua-0-5l.jpg"
  },
  {
    "id": 106,
    "cat": "Outras bebidas",
    "name": "Agua 1.5L",
    "desc": "",
    "price": 150,
    "photo": "assets/images/menu/agua-1-5l.jpg"
  },
  {
    "id": 107,
    "cat": "Outras bebidas",
    "name": "Agua Castelo 0.25L",
    "desc": "",
    "price": 180,
    "photo": "assets/images/menu/agua-castelo-0-25l.jpg"
  },
  {
    "id": 108,
    "cat": "Outras bebidas",
    "name": "Ice Tea 0.33L",
    "desc": "",
    "price": 220,
    "photo": "assets/images/menu/ice-tea-0-33l.jpg"
  },
  {
    "id": 109,
    "cat": "Outras bebidas",
    "name": "Sumol 0.33L",
    "desc": "",
    "price": 150,
    "photo": "assets/images/menu/sumol-0-33l.jpg"
  },
  {
    "id": 110,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Açaí Bowl",
    "price": 850
  },
  {
    "id": 111,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Bo Bun Bowl Vietnam",
    "price": 850
  },
  {
    "id": 112,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Kombini Veggie Bowl",
    "price": 850
  },
  {
    "id": 113,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Tataki Quinoa Bowl",
    "price": 1200
  },
  {
    "id": 114,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Poke Bowl Atum & Salmão",
    "price": 1000
  },
  {
    "id": 115,
    "cat": "Kombini",
    "subcat": "Bowls",
    "name": "Poke Bowl Frango Teriyaki",
    "price": 900
  },
  {
    "id": 116,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Arroz Thai Ananás & Frango",
    "price": 900
  },
  {
    "id": 117,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Asinhas Molho Agridoce",
    "price": 600
  },
  {
    "id": 118,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Banh Mi Tofu",
    "price": 500
  },
  {
    "id": 119,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Bánh Xèo",
    "price": 600
  },
  {
    "id": 120,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Dumplings",
    "price": 1100
  },
  {
    "id": 121,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Especial Asiático do Dia",
    "price": 800
  },
  {
    "id": 122,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Lao Crunchy Rice Salad",
    "price": 700
  },
  {
    "id": 123,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Nem Frango",
    "price": 500
  },
  {
    "id": 124,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Nem Thai",
    "price": 600
  },
  {
    "id": 125,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Nem Vietnamita",
    "price": 500
  },
  {
    "id": 126,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Sopa PHO Vietnam",
    "price": 900
  },
  {
    "id": 127,
    "cat": "Kombini",
    "subcat": "Asian Corner",
    "name": "Tom Yam Camarão",
    "price": 900
  },
  {
    "id": 128,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Banh Mi Frango",
    "price": 500
  },
  {
    "id": 129,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Fish Sando",
    "price": 500
  },
  {
    "id": 130,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Katsu Sando",
    "price": 500
  },
  {
    "id": 131,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Torrada Morango & Chia",
    "price": 300
  },
  {
    "id": 132,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta Abacate & Ovo",
    "price": 600
  },
  {
    "id": 133,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta Caprese",
    "price": 450
  },
  {
    "id": 134,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta de Queijo/Fiambre",
    "price": 250
  },
  {
    "id": 135,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta Mista",
    "price": 300
  },
  {
    "id": 136,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta Queijo, Abobrinha & Tomate Seco",
    "price": 450
  },
  {
    "id": 137,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Tosta Salmão Fumado",
    "price": 700
  },
  {
    "id": 138,
    "cat": "Kombini",
    "subcat": "Special Toasts",
    "name": "Wrap Frango",
    "price": 700
  },
  {
    "id": 139,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Banana Bread",
    "price": 200
  },
  {
    "id": 140,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Crepioca Frango e Queijo",
    "price": 500
  },
  {
    "id": 141,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Crepioca Queijo",
    "price": 450
  },
  {
    "id": 142,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Croissant Misto",
    "price": 220
  },
  {
    "id": 143,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Croissant Simples",
    "price": 180
  },
  {
    "id": 144,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Cuscuz",
    "price": 180
  },
  {
    "id": 145,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "French Toast",
    "price": 600
  },
  {
    "id": 146,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Iogurte Bowl",
    "price": 400
  },
  {
    "id": 147,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Katxupa",
    "price": 400
  },
  {
    "id": 148,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Muffin do Dia",
    "price": 150
  },
  {
    "id": 149,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Omelete com Linguiça",
    "price": 300
  },
  {
    "id": 150,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Omelete Mista",
    "price": 300
  },
  {
    "id": 151,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Omelete Simples",
    "price": 250
  },
  {
    "id": 152,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Ovos Mexidos no Brioche",
    "price": 300
  },
  {
    "id": 153,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Panqueca",
    "price": 600
  },
  {
    "id": 154,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Pudim de Chia, Fruta e Granola",
    "price": 450
  },
  {
    "id": 155,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Waffles",
    "price": 650
  },
  {
    "id": 156,
    "cat": "Kombini",
    "subcat": "Bakery",
    "name": "Waffles de Batata Doce",
    "price": 700
  },
  {
    "id": 157,
    "cat": "Kombini",
    "subcat": "Lounge",
    "name": "Frango Agridoce",
    "price": 900
  },
  {
    "id": 158,
    "cat": "Kombini",
    "subcat": "Lounge",
    "name": "Soup of the Day",
    "price": 250
  },
  {
    "id": 159,
    "cat": "Kombini",
    "subcat": "Lounge",
    "name": "Panacota",
    "price": 300
  },
];


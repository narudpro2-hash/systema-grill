// =====================================================
// Systema Grill — cardápio do site
// Itens transcritos do PDF oficial do cardápio.
// "preco" começa vazio: será preenchido depois (painel).
// Para editar um item, mude o texto entre aspas.
// Formato: { "nome": "...", "desc": "...", "preco": null }
// =====================================================

window.CARDAPIO = [
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Picanhas",
    guia: "carnes",
    itens: [
      { nome: "Boi Caipira Regional Piauí", desc: "500g / 1 Kg · picanha com arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "Argentina", desc: "500g / 1 Kg · picanha com arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "Uruguaia", desc: "500g / 1 Kg · picanha com arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "Do Pará", desc: "500g / 1 Kg · picanha com arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "Nobre", desc: "500g / 1 Kg · picanha com arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "Nobre na Pedra", desc: "500g · sem acompanhamento" },
      { nome: "Nobre com Macacheira", desc: "500g · sem acompanhamento" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Filé Mignon",
    guia: "carnes",
    itens: [
      { nome: "Na Brasa", desc: "500g / 1 Kg · arroz, feijão tropeiro, vinagrete e farofa" },
      { nome: "À Cubana", desc: "500g / 1 Kg · filé à milanesa, banana à milanesa, abacaxi à milanesa, arroz, feijão, farofa e batata frita" },
      { nome: "À Parmegiana", desc: "500g / 1 Kg · acompanha purê ou batata frita" },
      { nome: "Ao Molho Madeira", desc: "500g / 1 Kg · acompanha purê ou batata frita" },
      { nome: "Na Pedra", desc: "500g" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Peixes",
    guia: "refeicoes",
    itens: [
      { nome: "Salmão", desc: "400g / 800g · arroz, baião, purê e legumes" },
      { nome: "Filé à Belle Meuniere", desc: "pescada amarela ou filé de tilápia" },
      { nome: "À Escabeche", desc: "800g · arroz, baião, purê e legumes" },
      { nome: "Moqueca ao Molho de Camarão", desc: "com pescada amarela · arroz e salada" },
      { nome: "À Brasileira", desc: "com pescada amarela · arroz branco e salada" },
      { nome: "Tilápia à Moda Systema", desc: "arroz branco e salada" },
      { nome: "Lagosta à Moda Systema" },
      { nome: "Lagosta ao Alho e Óleo" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Outros",
    guia: "carnes",
    itens: [
      { nome: "Bananinha", desc: "500g / 1 Kg · com acompanhamento" },
      { nome: "Carne de Sol", desc: "500g / 1 Kg · na brasa, com arroz, farofa e salada" },
      { nome: "Capa de Filé ou Fraldinha", desc: "500g / 1 Kg · na brasa, com arroz, farofa e salada" },
      { nome: "Bife Ancho", desc: "500g / 1 Kg · na brasa, com arroz, farofa e salada" },
      { nome: "Costela de Carneiro", desc: "500g · na brasa, com arroz, farofa e salada" },
      { nome: "Camarão Napolitano", desc: "camarões empanados com arroz" },
      { nome: "Meio Mistão", desc: "toscana, frango, carneiro, boi, porco, arroz, feijão tropeiro e farofa" },
      { nome: "Mistão Completo", desc: "toscana, frango, carneiro, boi, porco, arroz, feijão tropeiro e farofa" },
      { nome: "Baião à Moda Systema", desc: "arroz baião ou à grega" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Aves",
    guia: "refeicoes",
    itens: [
      { nome: "Galinha Caipira ou Maria Isabel", desc: "arroz, pirão e salada" },
      { nome: "Capote Completo", desc: "arroz, pirão e salada" },
      { nome: "Capote à Maria Isabel", desc: "acompanha salada" },
      { nome: "Frango Atropelado", desc: "arroz à grega, feijão tropeiro, farofa, vinagrete, batata doce e batata sautê" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Porções",
    guia: "acompanhamentos",
    itens: [
      { nome: "Arroz Branco ou à Grega" },
      { nome: "Salada" },
      { nome: "Feijão Tropeiro" },
      { nome: "Pão de Alho", desc: "unidade" },
      { nome: "Vinagrete ou Farofa" }
    ]
  },
  {
    grupo: "refeicoes",
    grupoNome: "Refeições",
    categoria: "Prato Feito",
    guia: "refeicoes",
    itens: [
      { nome: "Carne de Sol" },
      { nome: "Filé de Frango com Batatas" },
      { nome: "Filé de Peixe" },
      { nome: "Fígado" },
      { nome: "Picanha / Filé Mignon" },
      { nome: "Filé Suíno" },
      { nome: "Prato do Dia" }
    ]
  },
  {
    grupo: "tiragosto",
    grupoNome: "Tira Gosto",
    categoria: "Clássicos",
    guia: "entradas",
    itens: [
      { nome: "Picanha Trinchada", desc: "380g · macacheira e feijão tropeiro" },
      { nome: "Picanha na Pedra", desc: "500g · com macacheira" },
      { nome: "Costela de Carneiro", desc: "500g · feijão tropeiro, farofa e vinagrete" },
      { nome: "Filé de Carneiro", desc: "500g · feijão tropeiro, farofa e vinagrete" },
      { nome: "Bananinha na Brasa", desc: "500g · feijão tropeiro, farofa e vinagrete" },
      { nome: "Filé Trinchado", desc: "380g · fritas e feijão tropeiro" },
      { nome: "Frango à Passarinho", desc: "400g" },
      { nome: "Calabresa Acebolada com Fritas", desc: "380g" },
      { nome: "Coração de Frango na Brasa" },
      { nome: "Tripinha ou Torresmo" },
      { nome: "Codorna na Brasa com Fritas", desc: "unidade" },
      { nome: "Ovo de Codorna", desc: "30 unidades" }
    ]
  },
  {
    grupo: "tiragosto",
    grupoNome: "Tira Gosto",
    categoria: "Peixes e Iscas",
    guia: "entradas",
    itens: [
      { nome: "Camarão ao Alho e Óleo", desc: "grande ou média" },
      { nome: "Casquinha de Caranguejo" },
      { nome: "Camarão à Milanesa" },
      { nome: "Corda de Caranguejos" },
      { nome: "Patinha de Caranguejo", desc: "12 unidades" },
      { nome: "Tilápia", desc: "grande" },
      { nome: "Isca de Peixe" },
      { nome: "Manjuba" },
      { nome: "Camarão na Taça" }
    ]
  },
  {
    grupo: "tiragosto",
    grupoNome: "Tira Gosto",
    categoria: "Fritas e Queijos",
    guia: "entradas",
    itens: [
      { nome: "Batata Frita" },
      { nome: "Macacheira" },
      { nome: "Queijo à Milanesa" },
      { nome: "Queijo na Brasa com Melaço" },
      { nome: "Queijo Simples", desc: "com azeitonas" },
      { nome: "Creme de Galinha" },
      { nome: "Vatapá", desc: "aos fins de semana" },
      { nome: "Tábua de Frios" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Cervejas",
    guia: "bebidas",
    itens: [
      { nome: "Antarctica Original", desc: "600ml" },
      { nome: "Skol", desc: "600ml" },
      { nome: "Eisbähn", desc: "600ml" },
      { nome: "Bohemia", desc: "600ml" },
      { nome: "Amstel", desc: "600ml" },
      { nome: "Beck's", desc: "600ml" },
      { nome: "Heineken", desc: "600ml" },
      { nome: "Spaten", desc: "600ml" },
      { nome: "Budweiser", desc: "600ml" },
      { nome: "Stella Artois", desc: "600ml" },
      { nome: "Corona", desc: "long neck" },
      { nome: "Cerveja sem Álcool", desc: "long neck" },
      { nome: "Chopp de Vinho" },
      { nome: "Ice 51" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Vinhos",
    guia: "drinks",
    itens: [
      { nome: "Vinho Brasileiro", desc: "garrafa" },
      { nome: "Vinho Português", desc: "garrafa" },
      { nome: "Vinho Italiano", desc: "garrafa" },
      { nome: "Vinho Chileno", desc: "garrafa" },
      { nome: "Vinho à La Carte", desc: "taça · harmonize seu jantar com a perfeição" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Doses",
    guia: "drinks",
    itens: [
      { nome: "Black Label / Buchanan's" },
      { nome: "Old Parr / Chivas" },
      { nome: "Red Label" },
      { nome: "White Horse" },
      { nome: "Campari" },
      { nome: "Black & White" },
      { nome: "Ron Montilla" },
      { nome: "Martini" },
      { nome: "Ypióca" },
      { nome: "Vodka Smirnoff" },
      { nome: "Tequila" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Drinks",
    guia: "drinks",
    itens: [
      { nome: "Mexicana", desc: "champanhe, vinho e morango" },
      { nome: "Espanhola", desc: "vinho e abacaxi" },
      { nome: "Laurinha", desc: "chantilly e morango" },
      { nome: "Negroni", desc: "vinho e abacaxi" },
      { nome: "Aperol Split", desc: "chantilly e morango" },
      { nome: "Batida de Maracujá", desc: "vodka e leite moça" },
      { nome: "Mariane", desc: "vodka Absolut, curaçau blue e suco de limão" },
      { nome: "Piña Colada", desc: "abacaxi, coco, rum e tequila" },
      { nome: "Marguerita", desc: "tequila e suco de limão" },
      { nome: "João I", desc: "suco de limão, vodka, rum e suco de groselha" },
      { nome: "Systema Esperantina", desc: "suco de limão, abacaxi, vodka e tequila" },
      { nome: "Systema Piripiri", desc: "kiwi, maracujá, limão e curaçau blue" },
      { nome: "Rio Longá", desc: "vodka, soda e hortelã" },
      { nome: "Lira ou Aviador" },
      { nome: "Sallinas" },
      { nome: "Bananinha" },
      { nome: "Cosumel" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Refrigerantes e Outros",
    guia: "bebidas",
    itens: [
      { nome: "Refrigerante KS" },
      { nome: "Refrigerante 600ml" },
      { nome: "Refrigerante Lata" },
      { nome: "Refrigerante 1 Litro" },
      { nome: "Refrigerante 2 Litros" },
      { nome: "Água Mineral sem Gás" },
      { nome: "Água Mineral com Gás" },
      { nome: "Água de Coco", desc: "jarra pequena" },
      { nome: "Água de Coco", desc: "jarra grande" },
      { nome: "Cajuína" },
      { nome: "Energético" },
      { nome: "Schweppes / Citrus" }
    ]
  },
  {
    grupo: "bebidas",
    grupoNome: "Bebidas",
    categoria: "Sucos e Sobremesas",
    guia: "bebidas",
    itens: [
      { nome: "Suco na Jarra", desc: "P / G" },
      { nome: "Vitamina na Jarra", desc: "P / G" },
      { nome: "Suco de Acerola", desc: "copo" },
      { nome: "Suco de Morango", desc: "copo" },
      { nome: "Suco de Laranja", desc: "copo" },
      { nome: "Suco de Goiaba", desc: "copo" },
      { nome: "Suco de Limão", desc: "copo" },
      { nome: "Suco de Cajá", desc: "copo" },
      { nome: "Suco de Bacuri", desc: "copo" },
      { nome: "Vitamina", desc: "copo" },
      { nome: "Sobremesa do Dia" },
      { nome: "Sobremesa à Moda" }
    ]
  }
];

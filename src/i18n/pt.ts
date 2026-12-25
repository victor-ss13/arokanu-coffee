import type { Dictionary } from "@/i18n/en";

// Brazilian Portuguese, with "você". \u00a0 keeps a number and its unit on the same line
export const pt: Dictionary = {
  meta: {
    home: {
      title: "Arokanu Coffee: café cru de Kainantu, Papua-Nova Guiné",
      description:
        "Café cru de Kainantu, processado na origem e preparado para exportação. Uma empresa fictícia.",
    },
    coffees: {
      title: "Cafés: Arokanu Coffee",
      description: "Lotes de exemplo de café cru de uma exportadora fictícia de Kainantu.",
    },
    origin: {
      title: "Origem: Arokanu Coffee",
      description:
        "Em que altitude o café cresce perto de Kainantu, na Papua-Nova Guiné, e como ele é processado.",
    },
    quality: {
      title: "Qualidade e exportação: Arokanu Coffee",
      description: "Graus, peneiras e documentos: como o café cru sai da Papua-Nova Guiné.",
    },
    request: {
      title: "Peça uma amostra: Arokanu Coffee",
      description: "Pedidos de amostra e cotação a uma exportadora fictícia de café cru.",
    },
  },
  nav: {
    home: "Início",
    coffees: "Cafés",
    origin: "Origem",
    quality: "Qualidade e exportação",
    request: "Peça uma amostra",
  },
  shareImageAlt: "Fileiras de pés de café em uma encosta verde",
  a11y: {
    skipToContent: "Pular para o conteúdo",
    menu: "Menu",
    mainNav: "Principal",
    footerNav: "Rodapé",
    language: "Idioma",
  },
  demoNotice: "Projeto de demonstração. A Arokanu Coffee é uma empresa fictícia.",
  illustrativeImage: "Imagem ilustrativa",
  illustrativeVideo: "Vídeo ilustrativo",
  illustrativeModel: "Modelo 3D ilustrativo",
  home: {
    title: "Das terras altas para a sua torra.",
    text: "Café cru de Kainantu, processado na origem e preparado para exportação.",
    viewLots: "Conhecer os lotes",
    photoAlt: "Fileiras de pés de café em uma encosta verde",
    meter: {
      farms: { place: "Fazendas de café perto de Kainantu", altitude: "1.300–1.850\u00a0m" },
      port: { place: "Porto de Lae", altitude: "Nível do mar" },
    },
  },
  lots: {
    title: "Lotes do momento",
    exampleData: "Dados de exemplo",
    columns: {
      lot: "Lote",
      altitude: "Altitude",
      grade: "Grau",
      process: "Processo",
      price: "Preço",
    },
    scale: "escala",
    processes: { natural: "Natural", washed: "Lavado" },
    pricesTitle: "Preços por quantidade",
    orderSize: "Quantidade",
    bag: "saca",
    bags: "sacas",
    bagNote:
      "Cada saca tem 60\u00a0kg de café cru, cerca de 132\u00a0lb. Uma libra (lb) equivale a 0,454\u00a0kg.",
  },
  coffees: {
    title: "Café cru, lote a lote.",
    text: "Quanto mais sacas, menor o preço por libra (lb). Cada lote tem uma ficha completa, para imprimir ou salvar em PDF.",
    stack: "Pilha de sacas de café em 3D. As setas para a esquerda e para a direita giram a pilha.",
    bagCount: "Número de sacas",
  },
  lotSheet: {
    metaDescription: "Lote de exemplo de café cru de uma exportadora fictícia de Kainantu.",
    back: "Todos os cafés",
    region: { label: "Região", value: "Kainantu, Papua-Nova Guiné" },
    print: "Imprimir ou salvar em PDF",
    processes: {
      natural: {
        text: "A cereja seca inteira, com a polpa ainda em volta dos grãos.",
        photoAlt: "Cerejas de café secando, algumas escuras e outras ainda vermelhas",
      },
      washed: {
        text: "Primeiro sai a polpa, depois os grãos são lavados e secos.",
        photoAlt: "Grãos de café secando em caixas de madeira",
      },
    },
  },
  processing: {
    title: "Da cereja ao grão cru.",
    process: "Processo lavado",
    steps: ["Colheita", "Despolpa", "Fermentação", "Lavagem", "Secagem", "Seleção"],
    photoAlt: "Grãos de café cru vistos de cima",
    turnBean: "Girar o grão de café cru",
  },
  origin: {
    title: "As terras altas de Kainantu.",
    text: "Aqui se planta café entre 1.300 e 1.850\u00a0m de altitude, segundo dois importadores.",
    photoAlt: "Cerejas de café, verdes e vermelhas, ao longo de um galho",
    source: "Fonte:",
    sources: "Fontes:",
    facts: {
      altitude: {
        value: "1.300–1.850\u00a0m",
        text: "Altitude de fazendas de café perto de Kainantu, segundo duas faixas publicadas.",
      },
      growers: {
        value: "Pelo menos 85%",
        text: "Parte do café do país que vem de pequenos produtores.",
      },
      harvest: {
        value: "Maio a setembro",
        text: "A colheita principal na Papua-Nova Guiné. Em janeiro e fevereiro há outra, menor.",
      },
    },
    relief: {
      title: "A altitude do café.",
      text: "Em claro, toda a terra na altitude daquelas fazendas. A maquete não mostra onde há café plantado, e a Arokanu não tem fazenda ali.",
      above: "Acima de 1.850\u00a0m",
      inside: "1.300–1.850\u00a0m",
      below: "Abaixo de 1.300\u00a0m",
      scale:
        "Cerca de 51 × 51\u00a0km. As alturas estão ampliadas 3 vezes, com uma curva de nível a cada 250\u00a0m.",
      town: "Kainantu",
      label:
        "Maquete em relevo da região de Kainantu, com tudo entre 1.300 e 1.850 metros em destaque. As setas do teclado giram a maquete.",
      turnLeft: "Girar para a esquerda",
      turnRight: "Girar para a direita",
    },
    processes: {
      title: "Lavado ou natural, dois caminhos.",
      note: "Tempos usuais, não medidos na Arokanu.",
      washed: {
        name: "Processo lavado",
        steps: [
          { name: "Colheita", text: "As cerejas são colhidas à mão." },
          { name: "Despolpa", text: "Uma máquina tira a casca e a maior parte da polpa." },
          { name: "Fermentação", text: "De 16 a 36 horas soltam o que restou da fruta." },
          { name: "Lavagem", text: "Água limpa leva esse resto embora." },
          {
            name: "Secagem",
            text: "Cerca de 9 a 10 dias, ainda dentro de uma película fina, o pergaminho.",
          },
          { name: "Seleção", text: "O pergaminho é retirado e os grãos são selecionados." },
        ],
      },
      natural: {
        name: "Processo natural",
        steps: [
          { name: "Colheita", text: "As cerejas são colhidas à mão." },
          {
            name: "Secagem",
            text: "Até quatro semanas em cereja inteira, revolvida de dia e coberta à noite.",
          },
          { name: "Seleção", text: "A fruta seca é retirada e os grãos são selecionados." },
        ],
      },
    },
  },
  quality: {
    title: "Da peneira ao porto.",
    text: "O caminho do café cru para fora da Papua-Nova Guiné, segundo as regras publicadas. A Arokanu é fictícia e não exporta nada.",
    photoAlt: "Saca de juta com a inscrição Papua New Guinea, grãos de arábica crus e o número 166",
    grades: {
      title: "A letra fala dos defeitos.",
      text: "Grãos pretos, grãos ardidos, paus e pedras são defeitos. Quanto menos aparecem em um quilo, mais alto o grau.",
      list: [
        {
          grade: "A",
          limit: "Até 10 por kg",
          cup: "Cheio e equilibrado, com corpo e acidez pronunciados.",
        },
        { grade: "B", limit: "Até 30 por kg", cup: "Limpo e regular, com acidez de média a alta." },
        {
          grade: "Y",
          limit: "Até 70 por kg",
          cup: "Bom corpo e boa acidez, um pouco de fruta, menos uniforme.",
        },
        { grade: "Y2", limit: "Até 150 por kg", cup: "Irregular, com corpo e acidez razoáveis." },
        { grade: "Y3", limit: "Até 30% de defeitos", cup: "Sem sabor desagradável ou estranho." },
      ],
      tray: {
        alt: "Bandeja de grãos de café cru, vista de cima",
        start: "Faça a catação: tire os defeitos.",
        perKilo: "defeitos por kg",
        remove: "Tirar:",
        once: "conta uma vez.",
        twice: "conta duas vezes.",
        good: "Esse grão é bom. Fica.",
        almost: "Já basta para o grau A.",
        clean: "Catação terminada.",
        reset: "Devolver os defeitos",
        note: "É uma ilustração. A bandeja representa 100 gramas, então um defeito vale por dez em um quilo, e só parte dos grãos bons aparece. Um grau real também depende da cor, do cheiro e da xícara.",
        defects: {
          black: "Grão preto",
          sour: "Grão ardido",
          largeStone: "Pedra grande",
          mediumStone: "Pedra média",
          largeStick: "Pau grande",
          mediumStick: "Pau médio",
        },
      },
    },
    screens: {
      title: "O número fala da peneira.",
      text: "Os grãos passam por peneiras de furos redondos. A-18 quer dizer grau A, com grãos acima da peneira 18. Sem número, os tamanhos vêm misturados.",
      screen: "Peneira",
      note: "Os furos estão desenhados maiores que o real, todos na mesma escala.",
    },
    mark: {
      title: "Três números, um só lote.",
      text: "Eles vêm em um quadro em toda saca de exportação, como na foto acima.",
      parts: [
        {
          digits: "166",
          name: "O país",
          text: "Papua-Nova Guiné, na lista da International Coffee Organization.",
        },
        {
          digits: "0000",
          name: "O exportador",
          text: "Até quatro dígitos, dados pela Coffee Industry Corporation.",
        },
        { digits: "00000", name: "O lote", text: "Até cinco dígitos, contados pelo exportador." },
      ],
      note: "Os zeros só guardam o lugar: a Arokanu não existe, então não tem números.",
    },
    facts: {
      moisture: { value: "8–12,5%", text: "Umidade que o café cru pode ter ao ser exportado." },
      bag: {
        value: "60\u00a0kg",
        text: "Peso líquido de uma saca de exportação, em juta nova e limpa.",
      },
      container: {
        value: "21.600\u00a0kg",
        text: "O máximo que um contêiner de 20 pés pode levar a granel. Equivale a 360 sacas.",
      },
    },
    documents: {
      title: "Os documentos da viagem.",
      list: {
        inspection: {
          name: "Inspeção de qualidade",
          text: "Inspetores da Coffee Industry Corporation colhem amostras e certificam o café antes da saída.",
        },
        license: {
          name: "Licença de exportação",
          text: "O mesmo órgão emite a licença ou registra o contrato.",
        },
        originCertificate: {
          name: "Certificado de origem",
          text: "Cobre cada exportação de café e repete a marca das sacas.",
        },
        phytosanitary: {
          name: "Certificado fitossanitário",
          text: "Emitido pela autoridade de quarentena depois de inspecionar a carga.",
        },
        customs: {
          name: "Fatura, romaneio e declaração",
          text: "Um despachante aduaneiro licenciado registra a declaração, com a quantidade e o valor.",
        },
      },
      note: "Um resumo para um projeto de estudo. As regras mudam: confira com cada autoridade.",
    },
    port: {
      title: "De Lae, o café segue de navio.",
      value: "Cerca de 90%",
      text: "das exportações de café do país saem por Lae, seu maior porto. A Highlands Highway liga o porto às regiões do café.",
    },
  },
  request: {
    title: "Comece por uma amostra.",
    text: "Escolha os lotes e diga para onde vão. Por aqui você também pede cotação e tira dúvidas.",
    demo: "Este formulário é uma demonstração. Nada do que você digita é enviado ou guardado.",
    noScript: "Este formulário precisa de JavaScript.",
    topic: "Do que você precisa?",
    topics: { sample: "Uma amostra", quote: "Uma cotação", question: "Outro assunto" },
    lots: "Quais lotes?",
    details: "Seus dados",
    fields: {
      name: "Nome",
      company: "Empresa",
      email: "E-mail",
      address: "Endereço de entrega, com o país",
      port: "Porto ou país de destino",
      question: "Sua pergunta",
      message: "Algo mais? (opcional)",
    },
    errors: {
      lots: "Escolha pelo menos um lote.",
      name: "Digite seu nome.",
      company: "Digite o nome da sua empresa.",
      email: "Digite um e-mail, como name@example.com.",
      destination: "Digite para onde o café deve ir.",
      message: "Escreva sua pergunta.",
    },
    submit: "Enviar pedido",
    result: {
      title: "Nada foi enviado.",
      text: "Esta é uma demonstração. Uma exportadora real receberia isto:",
    },
  },
  closing: {
    title: "Primeiro a prova, depois a compra.",
    text: "Conte quais lotes você quer provar e para onde vai a amostra.",
    videoAlt: "Café servido de uma jarra de vidro em uma xícara branca",
    playVideo: "Reproduzir o vídeo",
    pauseVideo: "Pausar o vídeo",
  },
  footer: {
    contactText: "Amostras, cotações e outras perguntas:",
    contactLink: "Fale conosco",
    statement:
      "A Arokanu Coffee não existe. A empresa, seus lotes e seus preços foram inventados para um projeto de estudo.",
    photos: "Fotos do Unsplash:",
  },
  notFound: {
    metaTitle: "Página não encontrada: Arokanu Coffee",
    title: "Esta página não está aqui.",
    text: "O link pode ser antigo ou ter um erro de digitação.",
    home: "Voltar ao início",
  },
};

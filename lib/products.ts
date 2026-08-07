import { Product } from "./types";

/**
 * Catálogo central da loja.
 *
 * Todo preço, descrição e especificação exibidos no site devem vir deste
 * arquivo — evite valores fixos espalhados em componentes/páginas.
 *
 * `compareAtPrice` é o preço "de" usado no preço riscado (oferta). Os valores
 * aqui são referências comerciais indicadas para a campanha de lançamento;
 * confirme que refletem preços efetivamente praticados antes de publicar
 * anúncios, para manter conformidade com o Código de Defesa do Consumidor.
 *
 * `soldCount` é um número ilustrativo de vendas para prova social e deve ser
 * substituído pelo número real assim que houver dados de vendas da loja.
 *
 * `specsPending: true` sinaliza que ainda faltam especificações técnicas
 * oficiais do fabricante para aquele produto — o front-end exibe um aviso
 * nesse caso em vez de inventar dados.
 */

const MOTOR_WARRANTY =
  "Garantia legal de 90 dias, conforme o Código de Defesa do Consumidor (bem durável). Garantia adicional do fabricante, quando aplicável, será detalhada aqui assim que confirmada.";

const ACCESSORY_WARRANTY =
  "Garantia legal de 90 dias, conforme o Código de Defesa do Consumidor. Garantia adicional do fabricante, quando aplicável, será detalhada aqui assim que confirmada.";

function motorCompatibility(gateType: string): string[] {
  return [
    `Indicado para portões do tipo ${gateType}.`,
    "Confira o peso e as dimensões do seu portão antes de finalizar a compra.",
    "Em caso de dúvida sobre compatibilidade, fale com nosso suporte antes de comprar.",
  ];
}

export const products: Product[] = [
  // ------------------------------------------------------------------
  // MOTORES
  // ------------------------------------------------------------------
  {
    id: "garen-kdz-fit",
    slug: "garen-kdz-fit",
    name: "Garen KDZ Fit 1/4 HP",
    brand: "Garen",
    model: "KDZ Fit 1/4 HP",
    category: "motor",
    gateType: "deslizante",
    price: 169.9,
    compareAtPrice: 219.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription:
      "Motor de portão deslizante Garen, indicado para automação residencial de entrada.",
    description: [
      "O Garen KDZ Fit 1/4 HP é um motor para portões deslizantes pensado para automação residencial, trazendo mais praticidade e segurança na entrada da sua casa.",
      "Ideal para quem está automatizando o portão pela primeira vez e busca uma solução com boa relação custo-benefício de uma marca reconhecida no mercado de automação.",
    ],
    specifications: [
      { label: "Marca", value: "Garen" },
      { label: "Modelo", value: "KDZ Fit" },
      { label: "Potência indicada pelo fabricante", value: "1/4 HP" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor Garen KDZ Fit",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    featured: true,
    soldCount: 1876,
    tags: ["garen", "kdz fit", "motor", "deslizante", "portão deslizante", "1/4 hp"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "rossi-dz-nano-turbo-600kg",
    slug: "rossi-dz-nano-turbo-600kg",
    name: "Rossi DZ Nano Turbo 600 kg",
    brand: "Rossi",
    model: "DZ Nano Turbo",
    category: "motor",
    gateType: "deslizante",
    price: 189.0,
    compareAtPrice: 249.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription:
      "O motor mais vendido da loja: portão deslizante Rossi para até 600 kg.",
    description: [
      "O Rossi DZ Nano Turbo é o motor preferido dos nossos clientes para automação de portões deslizantes residenciais, com capacidade indicada pelo fabricante de até 600 kg.",
      "Uma escolha confiável de uma das marcas mais tradicionais de automação de portões do Brasil, com ótimo custo-benefício para quem quer transformar a entrada da casa sem complicação.",
    ],
    specifications: [
      { label: "Marca", value: "Rossi" },
      { label: "Modelo", value: "DZ Nano Turbo" },
      { label: "Capacidade indicada pelo fabricante", value: "até 600 kg" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor Rossi DZ Nano Turbo",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    featured: true,
    badge: "Mais vendido",
    soldCount: 2349,
    tags: ["rossi", "dz nano turbo", "motor", "deslizante", "portão deslizante", "600kg", "mais vendido"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "rossi-dz-atto-turbo",
    slug: "rossi-dz-atto-turbo",
    name: "Rossi DZ Atto Turbo",
    brand: "Rossi",
    model: "DZ Atto Turbo",
    category: "motor",
    gateType: "deslizante",
    price: 209.9,
    compareAtPrice: 269.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription: "Motor Rossi para portão deslizante, linha Atto Turbo.",
    description: [
      "O Rossi DZ Atto Turbo é uma opção da linha Rossi para automação de portões deslizantes residenciais, unindo a tradição da marca com praticidade no dia a dia.",
      "Uma alternativa sólida para quem já conhece a qualidade Rossi e busca um motor deslizante com bom desempenho.",
    ],
    specifications: [
      { label: "Marca", value: "Rossi" },
      { label: "Modelo", value: "DZ Atto Turbo" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor Rossi DZ Atto Turbo",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    tags: ["rossi", "dz atto turbo", "motor", "deslizante", "portão deslizante"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "ppa-dz-rio-400",
    slug: "ppa-dz-rio-400",
    name: "PPA DZ Rio 400",
    brand: "PPA",
    model: "DZ Rio 400",
    category: "motor",
    gateType: "deslizante",
    price: 218.8,
    compareAtPrice: 279.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription: "Motor PPA para portão deslizante, linha Rio 400.",
    description: [
      "O PPA DZ Rio 400 é um motor para portões deslizantes da PPA, uma das marcas mais reconhecidas em automatizadores no Brasil.",
      "Indicado para quem busca a qualidade e o suporte técnico de uma marca consolidada no mercado de automação residencial.",
    ],
    specifications: [
      { label: "Marca", value: "PPA" },
      { label: "Modelo", value: "DZ Rio 400" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor PPA DZ Rio 400",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    featured: true,
    soldCount: 1502,
    tags: ["ppa", "dz rio 400", "motor", "deslizante", "portão deslizante"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "ppa-dz-rio-jetflex",
    slug: "ppa-dz-rio-jetflex",
    name: "PPA DZ Rio JetFlex",
    brand: "PPA",
    model: "DZ Rio JetFlex",
    category: "motor",
    gateType: "deslizante",
    price: 329.9,
    compareAtPrice: 419.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription: "Motor PPA para portão deslizante da linha rápida JetFlex.",
    description: [
      "O PPA DZ Rio JetFlex faz parte da linha rápida da PPA para portões deslizantes, pensada para quem quer mais agilidade para entrar e sair de casa.",
      "Uma boa escolha para famílias que usam o portão com frequência ao longo do dia.",
    ],
    specifications: [
      { label: "Marca", value: "PPA" },
      { label: "Modelo", value: "DZ Rio JetFlex" },
      { label: "Linha", value: "JetFlex (linha rápida do fabricante)" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor PPA DZ Rio JetFlex",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    featured: true,
    badge: "Linha rápida",
    soldCount: 968,
    tags: ["ppa", "dz rio jetflex", "motor", "deslizante", "portão deslizante", "linha rápida", "jetflex"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "intelbras-dr-400",
    slug: "intelbras-dr-400",
    name: "Intelbras DR 400",
    brand: "Intelbras",
    model: "DR 400",
    category: "motor",
    gateType: "deslizante",
    price: 359.9,
    compareAtPrice: 449.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-deslizante.svg"],
    shortDescription: "Motor Intelbras para portão deslizante, linha DR 400.",
    description: [
      "O Intelbras DR 400 é um motor para portões deslizantes de uma marca brasileira reconhecida em segurança e automação.",
      "Indicado para quem busca a confiabilidade da Intelbras em um automatizador de portão residencial.",
    ],
    specifications: [
      { label: "Marca", value: "Intelbras" },
      { label: "Modelo", value: "DR 400" },
      { label: "Tipo de portão", value: "Deslizante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("deslizante"),
    packageContents: [
      "1 motor Intelbras DR 400",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    tags: ["intelbras", "dr 400", "motor", "deslizante", "portão deslizante"],
    crossSellIds: ["controle-remoto", "cremalheira", "fotocelula"],
  },
  {
    id: "ppa-bv-home-jetflex",
    slug: "ppa-bv-home-jetflex",
    name: "PPA BV Home JetFlex",
    brand: "PPA",
    model: "BV Home JetFlex",
    category: "motor",
    gateType: "basculante",
    price: 399.9,
    compareAtPrice: 499.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-basculante.svg"],
    shortDescription: "Motor PPA para portão basculante da linha rápida JetFlex.",
    description: [
      "O PPA BV Home JetFlex é um motor para portões basculantes da linha rápida da PPA, indicado para garagens que abrem e fecham várias vezes ao dia.",
      "Uma solução de uma marca consolidada para quem quer automatizar o portão basculante com mais agilidade.",
    ],
    specifications: [
      { label: "Marca", value: "PPA" },
      { label: "Modelo", value: "BV Home JetFlex" },
      { label: "Linha", value: "JetFlex (linha rápida do fabricante)" },
      { label: "Tipo de portão", value: "Basculante" },
    ],
    specsPending: true,
    compatibility: motorCompatibility("basculante"),
    packageContents: [
      "1 motor PPA BV Home JetFlex",
      "Manual de instalação do fabricante",
      "Itens de fixação conforme especificação do fabricante",
      "Quantidade de controles remotos inclusos: a confirmar conforme o kit do fabricante",
    ],
    warranty: MOTOR_WARRANTY,
    badge: "Linha rápida",
    tags: ["ppa", "bv home jetflex", "motor", "basculante", "portão basculante", "linha rápida", "jetflex"],
    crossSellIds: ["controle-remoto", "fotocelula"],
  },
  {
    id: "motor-portao-pivotante",
    slug: "motor-portao-pivotante",
    name: "Motor para Portão Pivotante",
    brand: null,
    model: null,
    category: "motor",
    gateType: "pivotante",
    price: 309.9,
    compareAtPrice: 389.9,
    unit: "unidade",
    images: ["/products/illustrations/motor-pivotante.svg"],
    shortDescription:
      "Motor para portões pivotantes. Marca e modelo serão confirmados em breve.",
    description: [
      "Motor para automação de portões pivotantes — aqueles que abrem girando em um eixo, como uma porta.",
      "A marca e o modelo exatos deste produto ainda estão sendo definidos com o fornecedor. Assim que confirmados, atualizaremos esta página com as informações completas e reais do fabricante.",
    ],
    specifications: [{ label: "Tipo de portão", value: "Pivotante" }],
    specsPending: true,
    compatibility: motorCompatibility("pivotante"),
    packageContents: [
      "Conteúdo da embalagem será atualizado assim que a marca/modelo forem confirmados.",
    ],
    warranty: MOTOR_WARRANTY,
    tags: ["motor", "pivotante", "portão pivotante"],
    crossSellIds: ["controle-remoto", "fotocelula"],
  },

  // ------------------------------------------------------------------
  // ACESSÓRIOS
  // ------------------------------------------------------------------
  {
    id: "controle-remoto",
    slug: "controle-remoto",
    name: "Controle remoto para portão",
    brand: null,
    model: null,
    category: "controle",
    price: 22.9,
    compareAtPrice: 29.9,
    unit: "unidade",
    minQuantity: 1,
    maxQuantity: 10,
    images: ["/products/illustrations/controle.svg"],
    shortDescription:
      "Controle remoto adicional ou de reposição para motores de portão.",
    description: [
      "Controle remoto para acionar o motor do seu portão automático — útil como unidade adicional para a família ou como reposição.",
      "A compatibilidade varia conforme a marca e a frequência do motor instalado. Verifique a compatibilidade com o seu motor antes de finalizar a compra; nossa equipe pode ajudar a confirmar.",
    ],
    specifications: [{ label: "Tipo", value: "Controle remoto para automatizadores de portão" }],
    compatibility: [
      "A compatibilidade depende da marca e do modelo do motor instalado.",
      "Não garantimos compatibilidade universal — confirme com nosso suporte antes de comprar.",
      "Em breve: seleção de controles por marca/modelo do motor.",
    ],
    packageContents: ["1 controle remoto", "Pilha: verifique a inclusão conforme o modelo disponível no momento da compra"],
    warranty: ACCESSORY_WARRANTY,
    tags: ["controle", "controle remoto", "acessório"],
  },
  {
    id: "cremalheira",
    slug: "cremalheira",
    name: "Cremalheira para portão",
    brand: null,
    model: null,
    category: "cremalheira",
    price: 19.9,
    compareAtPrice: 24.9,
    unit: "metro",
    minQuantity: 1,
    maxQuantity: 20,
    images: ["/products/illustrations/cremalheira.svg"],
    shortDescription: "Cremalheira vendida por metro, para portões deslizantes.",
    description: [
      "A cremalheira é o item que fica fixado no portão deslizante e permite que o motor movimente o portão.",
      "Vendida por metro: escolha a quantidade de acordo com o comprimento do seu portão. O preço total é calculado automaticamente pela quantidade selecionada.",
    ],
    specifications: [
      { label: "Unidade de venda", value: "Metro (1 m por unidade)" },
      { label: "Uso indicado", value: "Portões deslizantes automatizados" },
    ],
    compatibility: [
      "Indicada para uso em portões deslizantes automatizados.",
      "Compatível com a maioria dos motores de portão deslizante desta loja.",
    ],
    packageContents: ["Barra(s) de cremalheira de 1 metro, conforme a quantidade selecionada"],
    warranty: ACCESSORY_WARRANTY,
    tags: ["cremalheira", "acessório", "deslizante"],
  },
  {
    id: "fotocelula",
    slug: "fotocelula",
    name: "Fotocélula / Sensor de segurança",
    brand: null,
    model: null,
    category: "fotocelula",
    price: 39.8,
    compareAtPrice: 49.9,
    unit: "unidade",
    images: ["/products/illustrations/fotocelula.svg"],
    shortDescription: "Sensor de segurança que impede o fechamento do portão com obstrução.",
    description: [
      "A fotocélula é um item de segurança para automação de portões: um par emissor/receptor que detecta obstruções e impede que o portão feche sobre pessoas, veículos ou objetos.",
      "É um item recomendado em qualquer instalação de motor de portão, especialmente em residências com crianças, idosos ou animais de estimação.",
    ],
    specifications: [
      { label: "Categoria", value: "Segurança para automação de portões" },
      { label: "Funcionamento", value: "Par emissor e receptor por feixe infravermelho" },
    ],
    compatibility: [
      "Compatível com a maioria dos motores de portão automatizados.",
      "Recomendado para reforçar a segurança contra o fechamento com obstrução.",
    ],
    packageContents: ["1 par de fotocélulas (emissor e receptor)", "Manual de instalação"],
    warranty: ACCESSORY_WARRANTY,
    tags: ["fotocélula", "sensor", "segurança", "acessório"],
  },

  // ------------------------------------------------------------------
  // CÂMERAS
  // ------------------------------------------------------------------
  {
    id: "camera-interna",
    slug: "camera-interna",
    name: "Câmera interna",
    brand: null,
    model: null,
    category: "camera",
    price: 89.9,
    compareAtPrice: 119.9,
    unit: "unidade",
    images: ["/products/illustrations/camera-interna.svg"],
    shortDescription: "Câmera de segurança para uso interno. Modelo a ser confirmado.",
    description: [
      "Câmera de segurança indicada para monitoramento de ambientes internos da residência.",
      "O modelo exato deste produto ainda está sendo definido com o fornecedor. Assim que confirmado, atualizaremos esta página com fotos e especificações reais.",
    ],
    specifications: [{ label: "Uso indicado", value: "Ambientes internos" }],
    specsPending: true,
    compatibility: [
      "Consulte os requisitos de instalação e de rede antes da compra.",
      "Especificações completas serão publicadas assim que o modelo for confirmado.",
    ],
    packageContents: ["Conteúdo da embalagem será atualizado assim que o modelo for confirmado."],
    warranty: ACCESSORY_WARRANTY,
    tags: ["câmera", "câmera interna", "segurança", "monitoramento"],
  },
  {
    id: "camera-wifi",
    slug: "camera-wifi",
    name: "Câmera de segurança Wi-Fi",
    brand: null,
    model: null,
    category: "camera",
    price: 119.9,
    compareAtPrice: 159.9,
    unit: "unidade",
    images: ["/products/illustrations/camera-wifi.svg"],
    shortDescription: "Câmera de segurança com conexão Wi-Fi. Modelo a ser confirmado.",
    description: [
      "Câmera de segurança com conectividade Wi-Fi, indicada para quem quer acompanhar a residência remotamente.",
      "O modelo exato deste produto ainda está sendo definido com o fornecedor. Assim que confirmado, atualizaremos esta página com fotos e especificações reais.",
    ],
    specifications: [{ label: "Conectividade", value: "Wi-Fi" }],
    specsPending: true,
    compatibility: [
      "Consulte os requisitos de instalação e de rede antes da compra.",
      "Especificações completas serão publicadas assim que o modelo for confirmado.",
    ],
    packageContents: ["Conteúdo da embalagem será atualizado assim que o modelo for confirmado."],
    warranty: ACCESSORY_WARRANTY,
    tags: ["câmera", "câmera wifi", "segurança", "monitoramento"],
  },
  {
    id: "camera-externa-premium",
    slug: "camera-externa-premium",
    name: "Câmera externa premium",
    brand: null,
    model: null,
    category: "camera",
    price: 189.9,
    compareAtPrice: 249.9,
    unit: "unidade",
    images: ["/products/illustrations/camera-premium.svg"],
    shortDescription: "Câmera de segurança externa, linha premium. Modelo a ser confirmado.",
    description: [
      "Câmera de segurança para uso externo, indicada para monitoramento de fachadas, garagens e áreas externas da residência.",
      "O modelo exato deste produto ainda está sendo definido com o fornecedor. Assim que confirmado, atualizaremos esta página com fotos e especificações reais.",
    ],
    specifications: [{ label: "Uso indicado", value: "Ambientes externos" }],
    specsPending: true,
    compatibility: [
      "Consulte os requisitos de instalação e de rede antes da compra.",
      "Especificações completas serão publicadas assim que o modelo for confirmado.",
    ],
    packageContents: ["Conteúdo da embalagem será atualizado assim que o modelo for confirmado."],
    warranty: ACCESSORY_WARRANTY,
    tags: ["câmera", "câmera externa", "premium", "segurança", "monitoramento"],
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((p) => p.category === category);
}

export function getMotorsByGateType(gateType: Product["gateType"]): Product[] {
  return products.filter((p) => p.category === "motor" && p.gateType === gateType);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getFastLineProducts(): Product[] {
  return products.filter((p) => p.badge === "Linha rápida");
}

export function getCrossSellProducts(product: Product): Product[] {
  if (!product.crossSellIds) return [];
  return product.crossSellIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return products.filter((p) => {
    const haystack = [
      p.name,
      p.brand ?? "",
      p.model ?? "",
      p.category,
      p.gateType ?? "",
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((term) => haystack.includes(term));
  });
}

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export const gateTypeLabels: Record<string, string> = {
  deslizante: "Deslizante",
  basculante: "Basculante",
  pivotante: "Pivotante",
};

export const categoryLabels: Record<string, string> = {
  motor: "Motores",
  controle: "Controles",
  cremalheira: "Acessórios",
  fotocelula: "Acessórios",
  camera: "Câmeras",
};

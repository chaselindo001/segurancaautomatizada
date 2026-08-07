import { siteConfig } from "./site-config";

export interface FaqEntry {
  question: string;
  answer: string;
}

export const generalFaqs: FaqEntry[] = [
  {
    question: "Como sei qual motor serve no meu portão?",
    answer:
      "O primeiro passo é identificar o tipo de portão: deslizante (corre para o lado), basculante (sobe) ou pivotante (abre como uma porta). Use nosso seletor de tipo de portão na página inicial para ver os motores compatíveis com cada categoria. Se ainda tiver dúvida, fale com nosso suporte antes de comprar.",
  },
  {
    question: "Qual a diferença entre portão deslizante, basculante e pivotante?",
    answer:
      "Deslizante: o portão corre lateralmente sobre trilho ou roldanas. Basculante: o portão sobe e fica na horizontal, geralmente usado em garagens. Pivotante: o portão gira em um eixo/dobradiça, como uma porta comum.",
  },
  {
    question: "Preciso comprar cremalheira?",
    answer:
      "Sim, para motores de portão deslizante. A cremalheira é o item fixado no portão que permite o motor movimentá-lo. Ela é vendida por metro — a quantidade necessária depende do comprimento do seu portão.",
  },
  {
    question: "O controle já vem com o motor?",
    answer:
      "A maioria dos kits de motor inclui controle(s) remoto(s) na caixa, mas a quantidade exata pode variar conforme o fabricante e a linha do produto — consulte o conteúdo da embalagem descrito em cada página de produto. Controles adicionais ou de reposição podem ser comprados separadamente.",
  },
  {
    question: "Posso instalar sozinho?",
    answer:
      "A instalação de automatizadores de portão envolve componentes elétricos e mecânicos. Recomendamos seguir rigorosamente o manual do fabricante e, quando necessário, contar com um profissional qualificado para garantir uma instalação segura.",
  },
  {
    question: "Vocês entregam para todo o Brasil?",
    answer: siteConfig.shipping.coverage + ". " + siteConfig.shipping.note,
  },
];

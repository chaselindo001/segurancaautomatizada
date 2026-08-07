/**
 * Dados institucionais e comerciais da loja.
 *
 * Campos com valor `null` ainda não foram fornecidos pelo cliente e NÃO devem
 * ser inventados. As páginas que consomem este arquivo tratam o `null` como
 * "informação pendente" e exibem um aviso amigável em vez de um dado falso.
 */
export const siteConfig = {
  siteName: "Segurança Automatizada",
  shortName: "Segurança Automatizada",
  domain: "segurancaautomatizada.com.br",
  siteUrl: "https://segurancaautomatizada.com.br",
  tagline: "Automação e segurança para sua casa",
  description:
    "Motores para portões, controles, acessórios e câmeras de segurança para automação residencial em todo o Brasil.",

  // Dados jurídicos/comerciais — pendentes de confirmação pelo cliente.
  legalName: null as string | null,
  cnpj: null as string | null,
  address: null as string | null,

  // Canais de atendimento — pendentes de confirmação pelo cliente.
  email: null as string | null,
  phone: null as string | null,
  whatsapp: null as string | null,

  socialMedia: {
    instagram: null as string | null,
    facebook: null as string | null,
  },

  shipping: {
    coverage: "Envio para todo o Brasil",
    note: "Prazo e valor de frete são calculados no carrinho / checkout quando a integração com a transportadora estiver configurada.",
  },

  trustBadges: [
    {
      title: "Compra segura",
      description: "Ambiente preparado para checkout seguro, com dados protegidos em todas as etapas.",
    },
    {
      title: "Garantia",
      description: "Garantia legal de 90 dias (CDC) em todos os produtos, além da garantia do fabricante quando aplicável.",
    },
    {
      title: "Suporte especializado",
      description: "Time preparado para ajudar você a escolher o motor certo para o seu portão.",
    },
    {
      title: "Envio para todo o Brasil",
      description: "Entregamos em todo o território nacional.",
    },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

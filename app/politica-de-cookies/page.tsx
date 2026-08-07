import { Metadata } from "next";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Como a Segurança Automatizada utiliza cookies neste site.",
  alternates: { canonical: "/politica-de-cookies" },
};

export default function PoliticaCookiesPage() {
  return (
    <LegalLayout title="Política de Cookies">
      <p>
        Cookies são pequenos arquivos armazenados no seu navegador que ajudam o
        site a funcionar corretamente e a lembrar de preferências, como os itens
        do seu carrinho de compras.
      </p>

      <h2>1. Cookies essenciais</h2>
      <p>
        Utilizamos armazenamento local do navegador para manter o carrinho de
        compras e os dados preenchidos no checkout entre uma visita e outra,
        mesmo após atualizar a página.
      </p>

      <h2>2. Cookies de análise e publicidade</h2>
      <p>
        Poderemos utilizar ferramentas de análise de tráfego e campanhas (como
        Google Ads) para entender como os visitantes usam o site e melhorar a
        experiência de compra. O conteúdo exibido é o mesmo para todos os
        visitantes, sem cloaking ou personalização enganosa.
      </p>

      <h2>3. Gerenciamento de cookies</h2>
      <p>
        Você pode gerenciar ou desativar cookies diretamente nas configurações do
        seu navegador. Desativar cookies essenciais pode afetar funcionalidades
        como o carrinho de compras.
      </p>
    </LegalLayout>
  );
}

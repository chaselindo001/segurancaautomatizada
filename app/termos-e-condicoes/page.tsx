import { Metadata } from "next";
import { LegalLayout, PendingNotice } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Termos e Condições",
  description: "Termos e condições de uso e compra na loja Segurança Automatizada.",
  alternates: { canonical: "/termos-e-condicoes" },
};

export default function TermosPage() {
  return (
    <LegalLayout title="Termos e Condições">
      <PendingNotice>
        Este documento está em formato preparatório. Dados jurídicos da empresa
        (razão social, CNPJ e endereço) serão inseridos assim que fornecidos.
      </PendingNotice>

      <h2>1. Aceitação</h2>
      <p>
        Ao navegar e realizar compras nesta loja, você concorda com os termos
        descritos nesta página e nas demais políticas publicadas no rodapé do
        site.
      </p>

      <h2>2. Produtos e preços</h2>
      <p>
        Os preços exibidos estão em reais (R$) e podem incluir descontos
        promocionais de lançamento. Especificações técnicas marcadas como
        pendentes serão atualizadas assim que confirmadas junto ao fabricante.
      </p>

      <h2>3. Pagamento</h2>
      <p>
        As formas de pagamento aceitas serão exibidas na etapa de checkout assim
        que a integração com o meio de pagamento estiver configurada.
      </p>

      <h2>4. Entrega</h2>
      <p>
        Realizamos envio para todo o Brasil. Prazos e valores de frete são
        calculados no carrinho/checkout quando a integração com a transportadora
        estiver disponível.
      </p>

      <h2>5. Trocas e devoluções</h2>
      <p>
        Consulte as condições completas na página{" "}
        <a href="/trocas-e-devolucoes" className="text-brand hover:underline">
          Trocas e devoluções
        </a>
        , que segue o Código de Defesa do Consumidor.
      </p>
    </LegalLayout>
  );
}

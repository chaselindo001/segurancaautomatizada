import { Metadata } from "next";
import { LegalLayout, PendingNotice } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Trocas e Devoluções",
  description: "Condições para troca, devolução e arrependimento de compra na Segurança Automatizada.",
  alternates: { canonical: "/trocas-e-devolucoes" },
};

export default function TrocasDevolucoesPage() {
  return (
    <LegalLayout title="Trocas e devoluções">
      <h2>1. Direito de arrependimento</h2>
      <p>
        Como as compras são realizadas fora de estabelecimento comercial (pela
        internet), você tem direito de arrependimento em até 7 dias corridos após
        o recebimento do produto, conforme o Art. 49 do Código de Defesa do
        Consumidor, sem necessidade de justificativa.
      </p>

      <h2>2. Produto com defeito</h2>
      <p>
        Produtos com defeito de fabricação estão cobertos pela garantia legal de
        90 dias (bens duráveis), prevista no Código de Defesa do Consumidor, além
        da garantia adicional do fabricante quando aplicável — consulte as
        condições na página de cada produto.
      </p>

      <h2>3. Como solicitar</h2>
      <p>
        Entre em contato pelos canais informados na página{" "}
        <a href="/contato" className="text-brand hover:underline">
          Contato
        </a>{" "}
        informando o número do pedido e o motivo da troca ou devolução.
      </p>

      <PendingNotice>
        O processo operacional de troca/devolução (endereço de postagem,
        transportadora reversa e prazos exatos) será detalhado aqui assim que
        definido pela empresa.
      </PendingNotice>
    </LegalLayout>
  );
}

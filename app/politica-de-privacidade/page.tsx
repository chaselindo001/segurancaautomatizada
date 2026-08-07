import { Metadata } from "next";
import { LegalLayout, PendingNotice } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Segurança Automatizada trata os dados pessoais dos seus clientes.",
  alternates: { canonical: "/politica-de-privacidade" },
};

export default function PoliticaPrivacidadePage() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      updatedNote="Este documento descreve, em linhas gerais, como tratamos dados pessoais nesta loja, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)."
    >
      <PendingNotice>
        Esta política está em formato preparatório. Os dados de contato do
        controlador (razão social, CNPJ, endereço e canal de atendimento ao
        titular de dados) serão inseridos aqui assim que fornecidos pela empresa.
      </PendingNotice>

      <h2>1. Quais dados coletamos</h2>
      <p>
        Coletamos dados fornecidos por você ao navegar e comprar na loja, como
        nome, e-mail, telefone e endereço de entrega, além de dados técnicos de
        navegação (como cookies) descritos na nossa Política de Cookies.
      </p>

      <h2>2. Como usamos os dados</h2>
      <ul>
        <li>Processar pedidos e comunicar o status da compra.</li>
        <li>Calcular frete e realizar a entrega dos produtos.</li>
        <li>Prestar suporte e atendimento ao cliente.</li>
        <li>Cumprir obrigações legais e regulatórias.</li>
      </ul>

      <h2>3. Compartilhamento de dados</h2>
      <p>
        Dados podem ser compartilhados com parceiros estritamente necessários para
        a operação da loja, como transportadoras e processadores de pagamento,
        quando essas integrações estiverem configuradas.
      </p>

      <h2>4. Seus direitos</h2>
      <p>
        Você pode solicitar acesso, correção, portabilidade ou exclusão dos seus
        dados pessoais, conforme previsto na LGPD, através dos canais de contato
        informados na página <a href="/contato" className="text-brand hover:underline">Contato</a>.
      </p>

      <h2>5. Segurança</h2>
      <p>
        Adotamos medidas técnicas e administrativas para proteger os dados
        pessoais contra acessos não autorizados e situações de uso indevido.
      </p>
    </LegalLayout>
  );
}

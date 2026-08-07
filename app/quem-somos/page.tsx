import { Metadata } from "next";
import { LegalLayout, PendingNotice } from "@/components/legal/LegalLayout";

export const metadata: Metadata = {
  title: "Quem somos",
  description: "Conheça a Segurança Automatizada, especializada em motores para portão e segurança residencial.",
  alternates: { canonical: "/quem-somos" },
};

export default function QuemSomosPage() {
  return (
    <LegalLayout title="Quem somos">
      <p>
        A Segurança Automatizada é uma loja especializada em automação de portões e
        segurança residencial. Reunimos motores para portões deslizantes,
        basculantes e pivotantes, controles, acessórios de instalação e câmeras de
        segurança em um só lugar, para facilitar a vida de quem quer automatizar e
        proteger a própria casa.
      </p>
      <p>
        Trabalhamos com marcas reconhecidas no mercado de automação — como Garen,
        Rossi, PPA e Intelbras — e buscamos ajudar cada cliente a encontrar o motor
        certo para o tipo de portão que ele já tem em casa.
      </p>
      <h2>Nosso compromisso</h2>
      <ul>
        <li>Ajudar você a identificar o motor certo para o seu portão.</li>
        <li>Vender apenas o que temos informação confiável para descrever.</li>
        <li>Oferecer suporte especializado antes e depois da compra.</li>
      </ul>
      <PendingNotice>
        Dados institucionais como razão social, CNPJ e endereço serão publicados
        aqui assim que fornecidos pela empresa.
      </PendingNotice>
    </LegalLayout>
  );
}

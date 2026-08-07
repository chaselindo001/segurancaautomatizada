import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { generalFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Perguntas Frequentes",
  description: "Dúvidas frequentes sobre motores de portão, instalação, controles e compra na Segurança Automatizada.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Dúvidas frequentes" }]} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Perguntas frequentes
        </h1>
        <p className="mt-2 text-slate-500">
          Reunimos as dúvidas mais comuns sobre automação de portões e compras na
          loja. Não encontrou o que procurava?{" "}
          <a href="/contato" className="text-brand hover:underline">
            Fale com a gente
          </a>
          .
        </p>
        <div className="mt-6">
          <FaqAccordion items={generalFaqs} />
        </div>
      </div>
    </>
  );
}

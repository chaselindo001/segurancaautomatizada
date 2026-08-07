import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactForm } from "@/components/contact/ContactForm";
import { PendingNotice } from "@/components/legal/LegalLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com o suporte especializado da Segurança Automatizada.",
  alternates: { canonical: "/contato" },
};

export default function ContatoPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Contato" }]} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Contato
        </h1>
        <p className="mt-2 text-slate-500">
          Tem dúvida sobre qual motor comprar ou sobre um pedido? Fale com a gente.
        </p>

        <div className="mt-6">
          <PendingNotice>
            Canais de atendimento (e-mail, telefone e WhatsApp) serão publicados aqui
            assim que confirmados pela empresa.
            {siteConfig.email && ` E-mail: ${siteConfig.email}.`}
            {siteConfig.phone && ` Telefone: ${siteConfig.phone}.`}
          </PendingNotice>
        </div>

        <div className="mt-8 rounded-xl2 border border-slate-200 bg-white p-6">
          <ContactForm />
        </div>
      </div>
    </>
  );
}

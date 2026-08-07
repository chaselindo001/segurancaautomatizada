import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/lib/site-config";

const columns = [
  {
    title: "Categorias",
    links: [
      { label: "Motores para portão", href: "/motores" },
      { label: "Controles", href: "/controles" },
      { label: "Câmeras", href: "/cameras" },
      { label: "Acessórios", href: "/acessorios" },
    ],
  },
  {
    title: "Atendimento",
    links: [
      { label: "Contato", href: "/contato" },
      { label: "Dúvidas frequentes", href: "/faq" },
      { label: "Trocas e devoluções", href: "/trocas-e-devolucoes" },
    ],
  },
  {
    title: "Institucional",
    links: [
      { label: "Quem somos", href: "/quem-somos" },
      { label: "Política de Privacidade", href: "/politica-de-privacidade" },
      { label: "Termos e Condições", href: "/termos-e-condicoes" },
      { label: "Política de Cookies", href: "/politica-de-cookies" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Logo className="[&_span:nth-child(2)>span]:text-white" />
          <p className="mt-4 max-w-xs text-sm text-slate-400">
            Motores para portões, controles, acessórios e câmeras de segurança para
            automação residencial em todo o Brasil.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="mb-3 text-sm font-semibold text-white">{col.title}</h3>
            <ul className="flex flex-col gap-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-slate-500 sm:px-6 lg:px-8">
          <p>
            {siteConfig.siteName}
            {siteConfig.cnpj ? ` — CNPJ ${siteConfig.cnpj}` : ""}
          </p>
          <p>
            {siteConfig.address ??
              "Dados de endereço e CNPJ serão publicados aqui assim que fornecidos."}
          </p>
          <p>© {new Date().getFullYear()} {siteConfig.siteName}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

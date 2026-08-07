import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Acessórios para Automação de Portão",
  description:
    "Cremalheira, fotocélula e demais acessórios para instalação e segurança do seu portão automático.",
  alternates: { canonical: "/acessorios" },
};

export default function AcessoriosPage() {
  const acessorios = getAllProducts().filter(
    (p) => p.category === "cremalheira" || p.category === "fotocelula"
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Acessórios" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Acessórios para instalação
          </h1>
          <p className="mt-2 text-slate-500">
            Itens complementares para a instalação e a segurança do seu portão
            automatizado.
          </p>
        </div>
        <ProductGrid products={acessorios} />
      </div>
    </>
  );
}

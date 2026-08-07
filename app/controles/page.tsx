import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Controles Remotos para Portão",
  description:
    "Controles remotos adicionais ou de reposição para motores de portão automático.",
  alternates: { canonical: "/controles" },
};

export default function ControlesPage() {
  const controles = getProductsByCategory("controle");

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Controles" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Controles remotos
          </h1>
          <p className="mt-2 text-slate-500">
            Teremos controles correspondentes às marcas e modelos disponíveis.
            Verifique a compatibilidade com o seu motor antes de comprar — nosso
            suporte pode ajudar.
          </p>
        </div>
        <ProductGrid products={controles} />
      </div>
    </>
  );
}

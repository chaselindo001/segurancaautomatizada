import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getProductsByCategory } from "@/lib/products";

export const metadata: Metadata = {
  title: "Câmeras de Segurança",
  description:
    "Câmeras de segurança interna, Wi-Fi e externa premium para completar a proteção da sua residência.",
  alternates: { canonical: "/cameras" },
};

export default function CamerasPage() {
  const cameras = getProductsByCategory("camera");

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Câmeras" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Câmeras de segurança
          </h1>
          <p className="mt-2 text-slate-500">
            Reforce a segurança da sua casa com câmeras internas, Wi-Fi e externas.
            Os modelos exatos ainda serão confirmados com o fornecedor — as
            especificações completas serão atualizadas em breve.
          </p>
        </div>
        <ProductGrid products={cameras} />
      </div>
    </>
  );
}

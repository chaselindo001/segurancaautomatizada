import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SearchBar } from "@/components/layout/SearchBar";
import { searchProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Buscar produtos",
  robots: { index: false, follow: true },
};

export default function BuscaPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q ?? "";
  const results = searchProducts(query);

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Busca" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-lg">
          <h1 className="mb-4 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Buscar produtos
          </h1>
          <SearchBar defaultValue={query} />
        </div>

        {query ? (
          <>
            <p className="mb-4 text-sm text-slate-500">
              {results.length} resultado(s) para <strong>&ldquo;{query}&rdquo;</strong>
            </p>
            <ProductGrid
              products={results}
              emptyMessage="Nenhum produto encontrado. Tente termos como “Rossi”, “PPA”, “motor 600kg”, “basculante”, “controle” ou “câmera”."
            />
          </>
        ) : (
          <p className="text-sm text-slate-500">
            Digite um termo para buscar, por exemplo: “Rossi”, “PPA”, “motor 600kg”,
            “basculante”, “controle” ou “câmera”.
          </p>
        )}
      </div>
    </>
  );
}

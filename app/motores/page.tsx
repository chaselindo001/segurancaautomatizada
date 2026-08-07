import { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGrid } from "@/components/product/ProductGrid";
import { GateTypeFilter } from "@/components/product/GateTypeFilter";
import { getProductsByCategory } from "@/lib/products";
import { GateType } from "@/lib/types";

export const metadata: Metadata = {
  title: "Motores para Portão Automático",
  description:
    "Motores para portão deslizante, basculante e pivotante das marcas Garen, Rossi, PPA e Intelbras. Encontre o motor certo para o seu portão.",
  alternates: { canonical: "/motores" },
};

const validTypes: GateType[] = ["deslizante", "basculante", "pivotante"];

export default function MotoresPage({
  searchParams,
}: {
  searchParams: { tipo?: string };
}) {
  const tipo = searchParams.tipo;
  const activeType = validTypes.includes(tipo as GateType) ? (tipo as GateType) : "todos";

  const motors = getProductsByCategory("motor").filter((product) =>
    activeType === "todos" ? true : product.gateType === activeType
  );

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Motores" }]} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 max-w-2xl">
          <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
            Motores para portão automático
          </h1>
          <p className="mt-2 text-slate-500">
            Não sabe qual tipo de portão você tem? Deslizante corre para o lado,
            basculante sobe e pivotante abre como uma porta.
          </p>
        </div>

        <GateTypeFilter active={activeType} />
        <ProductGrid products={motors} emptyMessage="Nenhum motor encontrado para esse tipo de portão." />
      </div>
    </>
  );
}

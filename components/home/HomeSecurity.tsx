import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductBySlug } from "@/lib/products";

const slugs = ["camera-interna", "camera-wifi", "camera-externa-premium", "fotocelula", "controle-remoto"];

export function HomeSecurity() {
  const products = slugs.map((slug) => getProductBySlug(slug)).filter(Boolean);

  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Segurança residencial"
          title="Complete a segurança da sua casa"
          subtitle="Câmeras, sensores e controles para reforçar a proteção da sua residência junto com a automação do portão."
        />
        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-5">
          {products.map((product) => product && <ProductCard key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}

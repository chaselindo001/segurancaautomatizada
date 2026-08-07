import Link from "next/link";
import { formatPrice, getFastLineProducts, gateTypeLabels } from "@/lib/products";
import { categoryHref } from "@/lib/routes";

export function FastLine() {
  const products = getFastLineProducts();

  return (
    <section className="bg-navy-900">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-accent">
            Linha rápida
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            Mais velocidade para entrar e sair de casa
          </h2>
          <p className="mt-2 text-slate-300">
            A linha rápida reúne motores pensados para quem usa o portão com
            frequência ao longo do dia. Consulte as especificações confirmadas de
            cada modelo na página do produto.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`${categoryHref(product.category)}/${product.slug}`}
              className="group flex items-center gap-5 rounded-xl2 border border-white/10 bg-white/[0.04] p-5 transition hover:bg-white/[0.08]"
            >
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" fill="currentColor" />
                </svg>
              </span>
              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-accent">
                  {product.gateType && gateTypeLabels[product.gateType]}
                </p>
                <h3 className="text-base font-bold text-white sm:text-lg">{product.name}</h3>
                <p className="mt-1 text-lg font-extrabold text-white">
                  {formatPrice(product.price)}
                </p>
              </div>
              <span className="text-2xl text-white/40 transition group-hover:translate-x-1 group-hover:text-white">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

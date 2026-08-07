import Image from "next/image";
import { Product } from "@/lib/types";
import { formatPrice, gateTypeLabels, getCrossSellProducts, getRelatedProducts } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";
import { Breadcrumbs, Crumb } from "@/components/ui/Breadcrumbs";
import { ProductBuyBox } from "./ProductBuyBox";
import { ShippingEstimate } from "./ShippingEstimate";
import { GateCompatibilityHelp } from "./GateCompatibilityHelp";
import { CrossSellSelector } from "./CrossSellSelector";
import { ProductGrid } from "./ProductGrid";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { generalFaqs } from "@/lib/faqs";

export function ProductDetail({ product, breadcrumbs }: { product: Product; breadcrumbs: Crumb[] }) {
  const crossSell = getCrossSellProducts(product);
  const related = getRelatedProducts(product);
  const hasDiscount = !!product.compareAtPrice && product.compareAtPrice > product.price;

  const productFaqs = [
    ...(product.faqs ?? []),
    ...generalFaqs.filter((f) =>
      product.category === "motor"
        ? f.question.includes("controle") || f.question.includes("instalar") || f.question.includes("cremalheira")
        : false
    ),
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    ...(product.brand ? { brand: { "@type": "Brand", name: product.brand } } : {}),
    image: product.images.map((img) => `${siteConfig.siteUrl}${img}`),
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: product.price.toFixed(2),
      availability: "https://schema.org/InStock",
      url: `${siteConfig.siteUrl}${breadcrumbs[breadcrumbs.length - 1].href ?? ""}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="mx-auto max-w-7xl px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-6">
        <div id="topo-produto" className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Galeria */}
          <div>
            <div className="relative aspect-square overflow-hidden rounded-xl2 border border-slate-200 bg-[#eef4fc]">
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-8"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-medium text-slate-500 shadow-sm">
                Imagem ilustrativa
              </span>
              {product.badge && (
                <span className="absolute right-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-bold text-navy-950 shadow-sm">
                  {product.badge}
                </span>
              )}
            </div>
            {!product.brand && (
              <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-800">
                Marca e modelo deste produto ainda serão confirmados. A imagem acima é um
                placeholder ilustrativo e será substituída pela foto real assim que
                disponível.
              </p>
            )}
          </div>

          {/* Informações + compra */}
          <div>
            {product.gateType && (
              <span className="mb-2 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
                Portão {gateTypeLabels[product.gateType]}
              </span>
            )}
            <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
              {product.name}
            </h1>
            {product.soldCount && (
              <p className="mt-1 text-sm text-slate-500">
                {product.soldCount.toLocaleString("pt-BR")} vendidos
              </p>
            )}
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{product.shortDescription}</p>

            <div className="mt-5">
              <ProductBuyBox product={product} />
            </div>

            <div className="mt-4">
              <ShippingEstimate />
            </div>

            {product.gateType && (
              <div className="mt-4">
                <GateCompatibilityHelp gateType={product.gateType} />
              </div>
            )}
          </div>
        </div>

        {/* Cross-sell */}
        {crossSell.length > 0 && (
          <div className="mt-12">
            <CrossSellSelector product={product} addons={crossSell} />
          </div>
        )}

        {/* Descrição e especificações */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <section>
            <h2 className="mb-3 text-lg font-bold text-navy-900">Descrição</h2>
            <div className="flex flex-col gap-3 text-sm leading-relaxed text-slate-600">
              {product.description.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Conteúdo da embalagem</h2>
            <ul className="flex flex-col gap-2 text-sm text-slate-600">
              {product.packageContents.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand">•</span>
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Compatibilidade</h2>
            <ul className="flex flex-col gap-2 text-sm text-slate-600">
              {product.compatibility.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-brand">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-bold text-navy-900">Especificações</h2>
            <div className="overflow-hidden rounded-xl2 border border-slate-200">
              <table className="w-full text-sm">
                <tbody>
                  {product.specifications.map((spec, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 font-medium text-slate-500">{spec.label}</td>
                      <td className="px-4 py-2.5 text-navy-900">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {product.specsPending && (
              <p className="mt-2 text-xs text-slate-500">
                Especificações técnicas completas (voltagem, capacidade de peso, dimensões,
                etc.) serão adicionadas assim que confirmadas junto ao fabricante.
              </p>
            )}

            <h2 className="mb-3 mt-8 text-lg font-bold text-navy-900">Garantia</h2>
            <p className="text-sm leading-relaxed text-slate-600">{product.warranty}</p>

            {hasDiscount && (
              <p className="mt-6 text-xs text-slate-400">
                Preço de: {formatPrice(product.compareAtPrice as number)} por{" "}
                {formatPrice(product.price)} — oferta de lançamento.
              </p>
            )}
          </section>
        </div>

        {/* FAQ do produto */}
        {productFaqs.length > 0 && (
          <div className="mt-12 max-w-3xl">
            <h2 className="mb-4 text-lg font-bold text-navy-900">Dúvidas frequentes</h2>
            <FaqAccordion items={productFaqs} />
          </div>
        )}

        {/* Relacionados */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="mb-4 text-lg font-bold text-navy-900">Produtos relacionados</h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>

      {/* Barra fixa mobile */}
      <MobileBuyBar product={product} />
    </>
  );
}

function MobileBuyBar({ product }: { product: Product }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/95 p-3 backdrop-blur lg:hidden">
      <div>
        <p className="text-[11px] text-slate-400">A partir de</p>
        <p className="text-lg font-extrabold text-navy-900">{formatPrice(product.price)}</p>
      </div>
      <a
        href="#topo-produto"
        className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-navy-950"
      >
        Comprar
      </a>
    </div>
  );
}

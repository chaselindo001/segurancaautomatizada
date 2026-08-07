import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice, gateTypeLabels } from "@/lib/products";
import { categoryHref } from "@/lib/routes";

export function ProductCard({ product }: { product: Product }) {
  const href = `${categoryHref(product.category)}/${product.slug}`;
  const hasDiscount = !!product.compareAtPrice && product.compareAtPrice > product.price;

  return (
    <Link
      href={href}
      className="group flex h-full flex-col overflow-hidden rounded-xl2 border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#eef4fc]">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-contain p-4 transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-medium text-slate-500 shadow-sm">
          Imagem ilustrativa
        </span>
        {product.badge && (
          <span className="absolute right-2 top-2 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-navy-950 shadow-sm">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        {product.gateType && (
          <span className="text-[11px] font-semibold uppercase tracking-wide text-brand">
            {gateTypeLabels[product.gateType]}
          </span>
        )}
        <h3 className="line-clamp-2 text-sm font-semibold text-navy-900 sm:text-base">
          {product.name}
        </h3>
        {product.soldCount && (
          <p className="text-xs text-slate-500">
            {product.soldCount.toLocaleString("pt-BR")} vendidos
          </p>
        )}
        <div className="mt-auto pt-1">
          {hasDiscount && (
            <span className="block text-xs text-slate-400 line-through">
              De {formatPrice(product.compareAtPrice as number)}
            </span>
          )}
          <span className="text-lg font-bold text-navy-900 sm:text-xl">
            {formatPrice(product.price)}
          </span>
          {product.unit === "metro" && (
            <span className="ml-1 text-xs text-slate-500">/ metro</span>
          )}
        </div>
      </div>
    </Link>
  );
}

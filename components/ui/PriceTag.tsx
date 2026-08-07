import { formatPrice } from "@/lib/products";

export function PriceTag({
  price,
  compareAtPrice,
  unit,
  size = "md",
}: {
  price: number;
  compareAtPrice?: number;
  unit?: "unidade" | "metro";
  size?: "sm" | "md" | "lg";
}) {
  const sizes = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl sm:text-4xl",
  };

  const hasDiscount = !!compareAtPrice && compareAtPrice > price;
  const discountPct = hasDiscount
    ? Math.round((1 - price / (compareAtPrice as number)) * 100)
    : 0;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-baseline gap-2">
        {hasDiscount && (
          <span className="text-sm text-slate-400 line-through">
            De {formatPrice(compareAtPrice as number)}
          </span>
        )}
        {hasDiscount && (
          <span className="rounded bg-success/10 px-1.5 py-0.5 text-xs font-semibold text-success">
            -{discountPct}%
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className={`font-bold text-navy-900 ${sizes[size]}`}>
          {formatPrice(price)}
        </span>
        {unit === "metro" && <span className="text-sm text-slate-500">/ metro</span>}
      </div>
    </div>
  );
}

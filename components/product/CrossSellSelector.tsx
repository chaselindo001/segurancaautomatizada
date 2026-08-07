"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/products";
import { useCart } from "@/components/cart/CartContext";

export function CrossSellSelector({
  product,
  addons,
}: {
  product: Product;
  addons: Product[];
}) {
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const total = useMemo(() => {
    return (
      product.price +
      addons.reduce((sum, addon) => (selected[addon.id] ? sum + addon.price : sum), 0)
    );
  }, [selected, addons, product.price]);

  function toggle(id: string) {
    setSelected((prev) => ({ ...prev, [id]: !prev[id] }));
    setAdded(false);
  }

  function handleAddAll() {
    addItem(product, 1);
    addons.forEach((addon) => {
      if (selected[addon.id]) addItem(addon, 1);
    });
    setAdded(true);
  }

  return (
    <div className="rounded-xl2 border border-slate-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-bold text-navy-900 sm:text-xl">Complete sua instalação</h2>
      <p className="mt-1 text-sm text-slate-500">
        Marque os acessórios que você também precisa. O total é atualizado automaticamente.
      </p>

      <div className="mt-4 flex items-center gap-3 rounded-lg bg-slate-50 p-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-white">
          <Image src={product.images[0]} alt={product.name} fill sizes="48px" className="object-contain p-1" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-navy-900">{product.name}</p>
          <p className="text-xs text-slate-500">Motor</p>
        </div>
        <span className="text-sm font-bold text-navy-900">{formatPrice(product.price)}</span>
      </div>

      <ul className="mt-3 flex flex-col divide-y divide-slate-100">
        {addons.map((addon) => (
          <li key={addon.id} className="flex items-center gap-3 py-3">
            <label className="flex flex-1 cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={!!selected[addon.id]}
                onChange={() => toggle(addon.id)}
                className="h-5 w-5 rounded border-slate-300 text-brand focus:ring-brand"
              />
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded bg-slate-50">
                <Image src={addon.images[0]} alt={addon.name} fill sizes="48px" className="object-contain p-1" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-navy-900">{addon.name}</p>
                {addon.unit === "metro" && <p className="text-xs text-slate-400">Preço por metro</p>}
              </div>
            </label>
            <span className="text-sm font-semibold text-navy-900">
              + {formatPrice(addon.price)}
              {addon.unit === "metro" && "/m"}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-sm font-medium text-slate-600">Total</span>
        <span className="text-xl font-bold text-navy-900">{formatPrice(total)}</span>
      </div>

      <button
        onClick={handleAddAll}
        className="mt-4 w-full rounded-full bg-navy-900 py-3 text-sm font-bold text-white transition hover:bg-navy-800"
      >
        {added ? "Adicionado ao carrinho ✓" : "Adicionar ao carrinho"}
      </button>
    </div>
  );
}

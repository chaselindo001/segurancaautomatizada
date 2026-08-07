"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Product } from "@/lib/types";
import { useCart } from "@/components/cart/CartContext";
import { PriceTag } from "@/components/ui/PriceTag";

export function ProductBuyBox({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(product.minQuantity ?? 1);
  const { addItem } = useCart();
  const router = useRouter();

  const min = product.minQuantity ?? 1;
  const max = product.maxQuantity ?? 99;
  const total = product.price * quantity;

  function handleAddToCart() {
    addItem(product, quantity);
  }

  function handleBuyNow() {
    addItem(product, quantity);
    router.push("/carrinho");
  }

  const quickOptions = product.unit === "metro" ? [1, 2, 3, 4, 5] : null;

  return (
    <div className="rounded-xl2 border border-slate-200 bg-white p-5 shadow-card">
      <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} unit={product.unit} size="lg" />
      <p className="mt-2 text-xs text-slate-400">
        Preço com desconto exclusivo. Parcelamento será exibido aqui assim que configurado.
      </p>

      {quickOptions && (
        <div className="mt-4">
          <p className="mb-2 text-sm font-medium text-navy-900">Comprimento (metros)</p>
          <div className="flex flex-wrap gap-2">
            {quickOptions.map((m) => (
              <button
                key={m}
                onClick={() => setQuantity(m)}
                className={`h-10 min-w-[44px] rounded-lg border px-3 text-sm font-semibold transition ${
                  quantity === m
                    ? "border-brand bg-brand text-white"
                    : "border-slate-200 text-navy-900 hover:border-brand"
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <span className="text-sm font-medium text-navy-900">Quantidade</span>
        <div className="flex items-center gap-3 rounded-full border border-slate-200 px-1">
          <button
            aria-label="Diminuir quantidade"
            onClick={() => setQuantity((q) => Math.max(min, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-slate-500 hover:text-navy-900"
          >
            −
          </button>
          <span className="w-6 text-center font-semibold">{quantity}</span>
          <button
            aria-label="Aumentar quantidade"
            onClick={() => setQuantity((q) => Math.min(max, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-lg text-slate-500 hover:text-navy-900"
          >
            +
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
        <span className="text-sm text-slate-500">Total</span>
        <span className="text-base font-bold text-navy-900">
          {total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
        </span>
      </div>

      <div className="mt-5 flex flex-col gap-2.5">
        <button
          onClick={handleBuyNow}
          className="w-full rounded-full bg-accent py-3.5 text-sm font-bold text-navy-950 shadow-md transition hover:bg-accent-dark sm:text-base"
        >
          Comprar agora
        </button>
        <button
          onClick={handleAddToCart}
          className="w-full rounded-full border-2 border-navy-900 py-3.5 text-sm font-bold text-navy-900 transition hover:bg-navy-900 hover:text-white sm:text-base"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  );
}

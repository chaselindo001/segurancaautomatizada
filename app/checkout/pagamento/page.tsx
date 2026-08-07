"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice } from "@/lib/products";

const methods = [
  { id: "pix", label: "Pix" },
  { id: "cartao", label: "Cartão de crédito" },
  { id: "boleto", label: "Boleto" },
];

export default function PagamentoPage() {
  const [method, setMethod] = useState("pix");
  const { subtotal } = useCart();
  const router = useRouter();

  function handleContinue() {
    router.push("/checkout/confirmacao");
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps current="pagamento" />
      <h1 className="mb-4 text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
        Pagamento
      </h1>

      <div className="mb-5 rounded-xl2 border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        As formas de pagamento abaixo ainda serão configuradas com um meio de
        pagamento real. Nenhum dado de cartão é processado nesta demonstração.
      </div>

      <div className="mb-6 flex flex-col gap-3">
        {methods.map((m) => (
          <label
            key={m.id}
            className={`flex cursor-pointer items-center gap-3 rounded-xl2 border p-4 ${
              method === m.id ? "border-brand bg-brand/5" : "border-slate-200"
            }`}
          >
            <input
              type="radio"
              name="payment-method"
              checked={method === m.id}
              onChange={() => setMethod(m.id)}
              className="h-5 w-5 text-brand focus:ring-brand"
            />
            <span className="text-sm font-medium text-navy-900">{m.label}</span>
          </label>
        ))}
      </div>

      <div className="mb-6 flex items-center justify-between rounded-xl2 bg-slate-50 p-4">
        <span className="text-sm font-medium text-slate-600">Total do pedido</span>
        <span className="text-xl font-extrabold text-navy-900">{formatPrice(subtotal)}</span>
      </div>

      <button
        onClick={handleContinue}
        className="w-full rounded-full bg-accent py-3.5 text-sm font-bold text-navy-950 hover:bg-accent-dark"
      >
        Finalizar pedido
      </button>
    </div>
  );
}

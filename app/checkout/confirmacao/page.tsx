"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { useCart } from "@/components/cart/CartContext";
import { useCheckout } from "@/components/checkout/CheckoutContext";
import { formatPrice } from "@/lib/products";

function generateOrderNumber() {
  return `SA-${Math.floor(100000 + Math.random() * 900000)}`;
}

export default function ConfirmacaoPage() {
  const { items, subtotal, clearCart } = useCart();
  const { data, resetData } = useCheckout();
  const [snapshot] = useState(() => ({ items: [...items], subtotal, customer: { ...data } }));
  const orderNumber = useMemo(generateOrderNumber, []);
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (!cleared) {
      clearCart();
      resetData();
      setCleared(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cleared]);

  if (snapshot.items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-slate-500">Não encontramos um pedido para confirmar.</p>
        <Link href="/motores" className="mt-4 inline-block font-semibold text-brand hover:underline">
          Ver motores
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps current="confirmacao" />

      <div className="rounded-xl2 border border-success/30 bg-success/5 p-6 text-center">
        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-success text-white">
          ✓
        </span>
        <h1 className="text-xl font-extrabold text-navy-900 sm:text-2xl">Pedido recebido!</h1>
        <p className="mt-1 text-sm text-slate-500">Número do pedido (demonstração): {orderNumber}</p>
      </div>

      <div className="mt-6 rounded-xl2 border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
        Este fluxo de checkout é uma demonstração estrutural. A confirmação real do
        pedido e o processamento de pagamento passarão a valer assim que a
        integração de pagamento for configurada com credenciais reais.
      </div>

      {snapshot.customer.name && (
        <div className="mt-6">
          <h2 className="mb-2 text-sm font-bold text-navy-900">Dados do pedido</h2>
          <p className="text-sm text-slate-600">{snapshot.customer.name}</p>
          <p className="text-sm text-slate-600">{snapshot.customer.email}</p>
          {snapshot.customer.street && (
            <p className="text-sm text-slate-600">
              {snapshot.customer.street}, {snapshot.customer.number} —{" "}
              {snapshot.customer.neighborhood}, {snapshot.customer.city}/{snapshot.customer.state}
            </p>
          )}
        </div>
      )}

      <div className="mt-6">
        <h2 className="mb-2 text-sm font-bold text-navy-900">Itens do pedido</h2>
        <ul className="divide-y divide-slate-100 rounded-xl2 border border-slate-200 bg-white">
          {snapshot.items.map((item) => (
            <li key={item.id} className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="text-navy-900">
                {item.quantity}x {item.name}
              </span>
              <span className="font-semibold text-navy-900">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center justify-between px-1">
          <span className="text-sm font-semibold text-slate-600">Total</span>
          <span className="text-lg font-extrabold text-navy-900">{formatPrice(snapshot.subtotal)}</span>
        </div>
      </div>

      <Link
        href="/"
        className="mt-8 block w-full rounded-full bg-navy-900 py-3.5 text-center text-sm font-bold text-white hover:bg-navy-800"
      >
        Voltar para a loja
      </Link>
    </div>
  );
}

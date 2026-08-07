"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { formatPrice } from "@/lib/products";
import { categoryHref } from "@/lib/routes";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export default function CarrinhoPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: "Carrinho" }]} />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          Seu carrinho
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-xl2 border border-dashed border-slate-300 bg-slate-50 py-16 text-center">
            <p className="text-slate-500">Seu carrinho está vazio.</p>
            <Link
              href="/motores"
              className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-800"
            >
              Ver motores
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <ul className="flex flex-col divide-y divide-slate-200 rounded-xl2 border border-slate-200 bg-white">
              {items.map((item) => (
                <li key={item.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#eef4fc]">
                    <Image src={item.image} alt={item.name} fill sizes="80px" className="object-contain p-2" />
                  </div>
                  <div className="flex-1">
                    <Link
                      href={`${categoryHref(item.category)}/${item.slug}`}
                      className="font-semibold text-navy-900 hover:text-brand"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      {formatPrice(item.price)}
                      {item.unit === "metro" && " / metro"}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center gap-3 rounded-full border border-slate-200 px-1">
                      <button
                        aria-label="Diminuir quantidade"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center text-lg text-slate-500 hover:text-navy-900"
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold">{item.quantity}</span>
                      <button
                        aria-label="Aumentar quantidade"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center text-lg text-slate-500 hover:text-navy-900"
                      >
                        +
                      </button>
                    </div>
                    <span className="w-24 text-right font-bold text-navy-900">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <button
                      aria-label={`Remover ${item.name}`}
                      onClick={() => removeItem(item.id)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-.6 12.1a2 2 0 0 1-2 1.9H9.6a2 2 0 0 1-2-1.9L7 7"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-xl2 border border-slate-200 bg-white p-5">
              <h2 className="mb-4 text-base font-bold text-navy-900">Resumo do pedido</h2>
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                <span>Frete</span>
                <span>Calculado no checkout</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="font-semibold text-navy-900">Total</span>
                <span className="text-xl font-extrabold text-navy-900">{formatPrice(subtotal)}</span>
              </div>
              <Link
                href="/checkout/identificacao"
                className="mt-5 block w-full rounded-full bg-accent py-3.5 text-center text-sm font-bold text-navy-950 hover:bg-accent-dark"
              >
                Ir para o checkout
              </Link>
              <Link
                href="/motores"
                className="mt-2.5 block w-full rounded-full border border-slate-200 py-3.5 text-center text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                Continuar comprando
              </Link>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

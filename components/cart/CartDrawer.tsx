"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartContext";
import { formatPrice } from "@/lib/products";
import { categoryHref } from "@/lib/routes";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        aria-label="Fechar carrinho"
        onClick={closeCart}
        className="absolute inset-0 animate-fade-in bg-navy-950/50"
      />
      <div className="relative flex h-full w-full max-w-sm animate-slide-in flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4">
          <h2 className="text-base font-bold text-navy-900">
            Seu carrinho {items.length > 0 && `(${items.length})`}
          </h2>
          <button
            onClick={closeCart}
            aria-label="Fechar"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-sm text-slate-500">Seu carrinho está vazio.</p>
            <button
              onClick={closeCart}
              className="rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
            >
              Continuar comprando
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-4 py-2">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 border-b border-slate-100 py-4 last:border-0">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-[#eef4fc]">
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-contain p-1.5" />
                  </div>
                  <div className="flex flex-1 flex-col gap-1">
                    <Link
                      href={`${categoryHref(item.category)}/${item.slug}`}
                      onClick={closeCart}
                      className="line-clamp-2 text-sm font-medium text-navy-900 hover:text-brand"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 rounded-full border border-slate-200">
                        <button
                          aria-label="Diminuir quantidade"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="flex h-7 w-7 items-center justify-center text-slate-500 hover:text-navy-900"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          aria-label="Aumentar quantidade"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="flex h-7 w-7 items-center justify-center text-slate-500 hover:text-navy-900"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-navy-900">
                        {formatPrice(item.price * item.quantity)}
                        {item.unit === "metro" && <span className="text-slate-400"> ({item.quantity}m)</span>}
                      </span>
                    </div>
                  </div>
                  <button
                    aria-label={`Remover ${item.name}`}
                    onClick={() => removeItem(item.id)}
                    className="self-start text-slate-400 hover:text-red-500"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </button>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-200 px-4 py-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-slate-500">Subtotal</span>
                <span className="text-lg font-bold text-navy-900">{formatPrice(subtotal)}</span>
              </div>
              <p className="mb-3 text-xs text-slate-400">
                Frete calculado no carrinho / checkout.
              </p>
              <Link
                href="/carrinho"
                onClick={closeCart}
                className="mb-2 block w-full rounded-full bg-accent py-3 text-center text-sm font-bold text-navy-950 hover:bg-accent-dark"
              >
                Ver carrinho e finalizar
              </Link>
              <button
                onClick={closeCart}
                className="block w-full rounded-full border border-slate-200 py-3 text-center text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                Continuar comprando
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

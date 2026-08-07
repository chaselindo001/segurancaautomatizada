"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { useCheckout } from "@/components/checkout/CheckoutContext";
import { useCart } from "@/components/cart/CartContext";
import Link from "next/link";

export default function IdentificacaoPage() {
  const { data, updateData } = useCheckout();
  const { items } = useCart();
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push("/checkout/entrega");
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-slate-500">Seu carrinho está vazio.</p>
        <Link href="/motores" className="mt-4 inline-block font-semibold text-brand hover:underline">
          Ver motores
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps current="identificacao" />
      <h1 className="mb-6 text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
        Identificação
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Nome completo" required>
          <input
            required
            value={data.name}
            onChange={(e) => updateData({ name: e.target.value })}
            className="input"
            placeholder="Seu nome completo"
          />
        </Field>
        <Field label="E-mail" required>
          <input
            type="email"
            required
            value={data.email}
            onChange={(e) => updateData({ email: e.target.value })}
            className="input"
            placeholder="voce@email.com"
          />
        </Field>
        <Field label="Telefone / WhatsApp" required>
          <input
            required
            value={data.phone}
            onChange={(e) => updateData({ phone: e.target.value })}
            className="input"
            placeholder="(00) 00000-0000"
          />
        </Field>

        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-accent py-3.5 text-sm font-bold text-navy-950 hover:bg-accent-dark"
        >
          Continuar para entrega
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
      {label} {required && <span className="text-red-500">*</span>}
      {children}
    </label>
  );
}

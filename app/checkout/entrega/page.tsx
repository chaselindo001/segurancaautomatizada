"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { useCheckout } from "@/components/checkout/CheckoutContext";

export default function EntregaPage() {
  const { data, updateData } = useCheckout();
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push("/checkout/pagamento");
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 lg:px-8">
      <CheckoutSteps current="entrega" />
      <h1 className="mb-6 text-xl font-extrabold tracking-tight text-navy-900 sm:text-2xl">
        Endereço de entrega
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          CEP <span className="text-red-500">*</span>
          <input
            required
            inputMode="numeric"
            maxLength={9}
            value={data.cep}
            onChange={(e) => updateData({ cep: e.target.value })}
            className="input max-w-[180px]"
            placeholder="00000-000"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Endereço <span className="text-red-500">*</span>
          <input
            required
            value={data.street}
            onChange={(e) => updateData({ street: e.target.value })}
            className="input"
            placeholder="Rua, avenida..."
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            Número <span className="text-red-500">*</span>
            <input
              required
              value={data.number}
              onChange={(e) => updateData({ number: e.target.value })}
              className="input"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            Complemento
            <input
              value={data.complement}
              onChange={(e) => updateData({ complement: e.target.value })}
              className="input"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
          Bairro <span className="text-red-500">*</span>
          <input
            required
            value={data.neighborhood}
            onChange={(e) => updateData({ neighborhood: e.target.value })}
            className="input"
          />
        </label>

        <div className="grid grid-cols-[1fr_100px] gap-4">
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            Cidade <span className="text-red-500">*</span>
            <input
              required
              value={data.city}
              onChange={(e) => updateData({ city: e.target.value })}
              className="input"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
            UF <span className="text-red-500">*</span>
            <input
              required
              maxLength={2}
              value={data.state}
              onChange={(e) => updateData({ state: e.target.value.toUpperCase() })}
              className="input uppercase"
            />
          </label>
        </div>

        <p className="text-xs text-slate-400">
          O valor e o prazo de frete serão calculados aqui assim que a integração com a
          transportadora estiver configurada.
        </p>

        <button
          type="submit"
          className="mt-2 w-full rounded-full bg-accent py-3.5 text-sm font-bold text-navy-950 hover:bg-accent-dark"
        >
          Continuar para pagamento
        </button>
      </form>
    </div>
  );
}

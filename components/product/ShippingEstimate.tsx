"use client";

import { FormEvent, useState } from "react";

export function ShippingEstimate() {
  const [submitted, setSubmitted] = useState(false);
  const [cep, setCep] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="rounded-xl2 border border-slate-200 bg-white p-4">
      <p className="mb-2 text-sm font-semibold text-navy-900">Calcular frete e prazo</p>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          inputMode="numeric"
          placeholder="Digite seu CEP"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          maxLength={9}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <button
          type="submit"
          className="shrink-0 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-200"
        >
          Calcular
        </button>
      </form>
      {submitted && (
        <p className="mt-2 text-xs text-slate-500">
          O cálculo de frete será exibido aqui assim que a integração com a
          transportadora estiver configurada. {" "}
          <a href="/contato" className="text-brand hover:underline">
            Fale com a gente
          </a>{" "}
          para confirmar prazo e valor de envio para o seu CEP.
        </p>
      )}
    </div>
  );
}

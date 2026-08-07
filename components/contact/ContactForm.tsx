"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-xl2 border border-success/30 bg-success/5 p-6 text-center">
        <p className="font-semibold text-navy-900">Mensagem registrada!</p>
        <p className="mt-1 text-sm text-slate-500">
          Este formulário ainda não está conectado a um canal de atendimento real.
          Assim que o e-mail/WhatsApp da loja forem configurados, as mensagens
          passarão a ser recebidas por esse canal.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
        Nome
        <input required className="input" placeholder="Seu nome" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
        E-mail
        <input required type="email" className="input" placeholder="voce@email.com" />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium text-navy-900">
        Mensagem
        <textarea
          required
          rows={5}
          className="input resize-none"
          placeholder="Como podemos ajudar?"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-accent py-3.5 text-sm font-bold text-navy-950 hover:bg-accent-dark sm:w-auto sm:px-8"
      >
        Enviar mensagem
      </button>
    </form>
  );
}

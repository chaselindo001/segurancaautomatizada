import { gateTypeLabels } from "@/lib/products";
import { GateType } from "@/lib/types";

export function GateCompatibilityHelp({ gateType }: { gateType: GateType }) {
  return (
    <div className="rounded-xl2 border border-brand/20 bg-brand/5 p-5">
      <h2 className="text-base font-bold text-navy-900">
        Não sabe se este motor serve no seu portão?
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Este motor é indicado para portões do tipo <strong>{gateTypeLabels[gateType]}</strong>.
        Antes de comprar, confira:
      </p>
      <ul className="mt-3 flex flex-col gap-1.5 text-sm text-slate-600">
        <li>• O portão se movimenta da forma descrita acima (deslizante, basculante ou pivotante)?</li>
        <li>• O peso e as dimensões do seu portão são compatíveis com o motor?</li>
        <li>• Você já tem cremalheira, fotocélula ou outros acessórios instalados?</li>
      </ul>
      <p className="mt-3 text-sm text-slate-600">
        Ainda com dúvida?{" "}
        <a href="/contato" className="font-semibold text-brand hover:underline">
          Fale com nosso suporte
        </a>{" "}
        antes de finalizar a compra.
      </p>
    </div>
  );
}

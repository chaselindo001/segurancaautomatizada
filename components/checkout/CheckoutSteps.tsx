import Link from "next/link";

const steps = [
  { key: "identificacao", label: "Identificação", href: "/checkout/identificacao" },
  { key: "entrega", label: "Entrega", href: "/checkout/entrega" },
  { key: "pagamento", label: "Pagamento", href: "/checkout/pagamento" },
  { key: "confirmacao", label: "Confirmação", href: "/checkout/confirmacao" },
];

export function CheckoutSteps({ current }: { current: string }) {
  const currentIndex = steps.findIndex((s) => s.key === current);

  return (
    <ol className="mb-8 flex items-center justify-between gap-2">
      {steps.map((step, index) => {
        const isDone = index < currentIndex;
        const isCurrent = index === currentIndex;
        const reachable = index <= currentIndex;
        return (
          <li key={step.key} className="flex flex-1 items-center">
            {reachable ? (
              <Link href={step.href} className="flex flex-1 flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
                <StepDot isDone={isDone} isCurrent={isCurrent} index={index} />
                <span
                  className={`text-[11px] font-medium sm:text-sm ${
                    isCurrent ? "text-navy-900" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </Link>
            ) : (
              <div className="flex flex-1 flex-col items-center gap-1.5 sm:flex-row sm:justify-center">
                <StepDot isDone={isDone} isCurrent={isCurrent} index={index} />
                <span className="text-[11px] font-medium text-slate-300 sm:text-sm">{step.label}</span>
              </div>
            )}
            {index < steps.length - 1 && <span className="mx-1 h-px flex-1 bg-slate-200 sm:mx-2" />}
          </li>
        );
      })}
    </ol>
  );
}

function StepDot({ isDone, isCurrent, index }: { isDone: boolean; isCurrent: boolean; index: number }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
        isDone
          ? "bg-success text-white"
          : isCurrent
            ? "bg-brand text-white"
            : "bg-slate-100 text-slate-400"
      }`}
    >
      {isDone ? "✓" : index + 1}
    </span>
  );
}

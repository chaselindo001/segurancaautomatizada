import Link from "next/link";
import { GateType } from "@/lib/types";

const options: { value: GateType | "todos"; label: string }[] = [
  { value: "todos", label: "Todos os motores" },
  { value: "deslizante", label: "Deslizante" },
  { value: "basculante", label: "Basculante" },
  { value: "pivotante", label: "Pivotante" },
];

export function GateTypeFilter({ active }: { active: GateType | "todos" }) {
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option.value === active;
        const href = option.value === "todos" ? "/motores" : `/motores?tipo=${option.value}`;
        return (
          <Link
            key={option.value}
            href={href}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              isActive
                ? "border-brand bg-brand text-white"
                : "border-slate-200 bg-white text-navy-900 hover:border-brand hover:text-brand"
            }`}
          >
            {option.label}
          </Link>
        );
      })}
    </div>
  );
}

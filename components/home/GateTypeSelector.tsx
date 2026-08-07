import Link from "next/link";
import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";

const gates = [
  {
    type: "deslizante",
    title: "Deslizante",
    description: "Meu portão corre para o lado",
    icon: "/products/illustrations/icon-deslizante.svg",
  },
  {
    type: "basculante",
    title: "Basculante",
    description: "Meu portão sobe",
    icon: "/products/illustrations/icon-basculante.svg",
  },
  {
    type: "pivotante",
    title: "Pivotante",
    description: "Meu portão abre como uma porta",
    icon: "/products/illustrations/icon-pivotante.svg",
  },
];

export function GateTypeSelector() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Encontre seu motor"
        title="Qual é o seu tipo de portão?"
        subtitle="Não sabe o termo técnico? Sem problema — escolha a opção que mais parece com o seu portão."
        align="center"
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {gates.map((gate) => (
          <Link
            key={gate.type}
            href={`/motores?tipo=${gate.type}`}
            className="group flex flex-col items-center gap-4 rounded-xl2 border border-slate-200 bg-white p-8 text-center shadow-card transition hover:-translate-y-1 hover:border-brand hover:shadow-card-hover"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
              <Image src={gate.icon} alt="" width={48} height={48} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-navy-900">{gate.title}</h3>
              <p className="mt-1 text-sm text-slate-500">&ldquo;{gate.description}&rdquo;</p>
            </div>
            <span className="mt-1 text-sm font-semibold text-brand">Ver motores →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

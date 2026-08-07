import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export function LegalLayout({
  title,
  updatedNote,
  children,
}: {
  title: string;
  updatedNote?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Breadcrumbs items={[{ label: "Início", href: "/" }, { label: title }]} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
          {title}
        </h1>
        {updatedNote && <p className="mt-2 text-xs text-slate-400">{updatedNote}</p>}
        <div className="prose-legal mt-6 flex flex-col gap-5 text-sm leading-relaxed text-slate-600 [&_h2]:mt-6 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-navy-900 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-1.5">
          {children}
        </div>
      </div>
    </>
  );
}

export function PendingNotice({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
      {children}
    </div>
  );
}

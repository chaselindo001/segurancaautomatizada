import { siteConfig } from "@/lib/site-config";

const icons: Record<string, JSX.Element> = {
  "Compra segura": (
    <path d="M12 3l7 3v5c0 4.5-3 8-7 9-4-1-7-4.5-7-9V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  ),
  Garantia: (
    <>
      <circle cx="12" cy="10" r="6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 15 7 21l5-2 5 2-1.5-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  ),
  "Suporte especializado": (
    <>
      <path d="M4 12a8 8 0 1 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 16v-4h3v6H6a2 2 0 0 1-2-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  ),
  "Envio para todo o Brasil": (
    <>
      <rect x="2.5" y="7" width="12" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14.5 10h3.5l3 3v3h-6.5v-6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="7" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="18" r="1.6" stroke="currentColor" strokeWidth="1.4" />
    </>
  ),
};

export function TrustBadges() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:px-8">
        {siteConfig.trustBadges.map((badge) => (
          <div key={badge.title} className="flex flex-col items-start gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                {icons[badge.title]}
              </svg>
            </span>
            <h3 className="text-sm font-bold text-navy-900">{badge.title}</h3>
            <p className="text-xs leading-relaxed text-slate-500">{badge.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

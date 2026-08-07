import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.35), transparent 45%), radial-gradient(circle at 80% 60%, rgba(245,166,35,0.18), transparent 40%)",
        }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200">
            Especialistas em automação de portões
          </span>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Automação e segurança para sua casa
          </h1>
          <p className="mt-4 max-w-lg text-base text-slate-300 sm:text-lg">
            Encontre motores para portões, controles, acessórios e câmeras de
            segurança em um só lugar.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/motores"
              className="rounded-full bg-accent px-6 py-3.5 text-center text-sm font-bold text-navy-950 shadow-lg shadow-accent/20 transition hover:bg-accent-dark sm:text-base"
            >
              Encontrar motor para meu portão
            </Link>
            <Link
              href="/motores?ofertas=1"
              className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-center text-sm font-bold text-white transition hover:bg-white/10 sm:text-base"
            >
              Ver ofertas
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="rounded-xl2 border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur">
            <svg viewBox="0 0 400 300" className="w-full" role="img" aria-label="Ilustração de portão automático residencial">
              <rect x="0" y="0" width="400" height="300" rx="16" fill="#0f1f38" />
              <rect x="20" y="230" width="360" height="10" rx="3" fill="#1c3a63" />
              <rect x="20" y="90" width="20" height="150" rx="4" fill="#254b80" />
              <rect x="70" y="110" width="200" height="120" rx="4" fill="#164a94" />
              <g stroke="#3b82f6" strokeWidth="6" opacity="0.7">
                <line x1="95" y1="110" x2="95" y2="230" />
                <line x1="130" y1="110" x2="130" y2="230" />
                <line x1="165" y1="110" x2="165" y2="230" />
                <line x1="200" y1="110" x2="200" y2="230" />
                <line x1="235" y1="110" x2="235" y2="230" />
              </g>
              <rect x="288" y="176" width="66" height="56" rx="8" fill="#0a1628" stroke="#3b82f6" strokeWidth="2" />
              <circle cx="304" cy="204" r="6" fill="#f5a623" />
              <circle cx="326" cy="204" r="6" fill="#f5a623" />
              <path d="M120 30 h30 M170 30 h60 M260 30 h40" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
              <circle cx="345" cy="55" r="18" fill="#f5a623" opacity="0.9" />
            </svg>
          </div>
          <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1.5 text-[11px] font-medium text-slate-500 shadow-md">
            Ilustração — automação residencial
          </span>
        </div>
      </div>
    </section>
  );
}

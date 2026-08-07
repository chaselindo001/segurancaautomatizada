import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <span className="text-6xl font-black text-brand/20">404</span>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-navy-900">
        Página não encontrada
      </h1>
      <p className="mt-2 text-slate-500">
        O conteúdo que você procura não existe ou foi movido. Que tal encontrar o
        motor certo para o seu portão?
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="rounded-full bg-navy-900 px-6 py-3 text-sm font-bold text-white hover:bg-navy-800"
        >
          Ir para a home
        </Link>
        <Link
          href="/motores"
          className="rounded-full border border-slate-200 px-6 py-3 text-sm font-bold text-navy-900 hover:bg-slate-50"
        >
          Ver motores
        </Link>
      </div>
    </div>
  );
}

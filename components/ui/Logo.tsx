import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 ${className}`}
      aria-label="Segurança Automatizada — página inicial"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-accent">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
          <path
            d="M12 2 4 5.5v5c0 5 3.4 8.9 8 10.5 4.6-1.6 8-5.5 8-10.5v-5L12 2Z"
            fill="currentColor"
            opacity="0.16"
          />
          <path
            d="M12 2 4 5.5v5c0 5 3.4 8.9 8 10.5 4.6-1.6 8-5.5 8-10.5v-5L12 2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 12.2l2.1 2.1L15.5 10"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-extrabold tracking-tight text-navy-900 sm:text-base">
          Segurança
        </span>
        <span className="text-[15px] font-extrabold tracking-tight text-brand sm:text-base">
          Automatizada
        </span>
      </span>
    </Link>
  );
}

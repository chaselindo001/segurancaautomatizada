"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { SearchBar } from "./SearchBar";
import { mainNav } from "@/lib/routes";
import { useCart } from "@/components/cart/CartContext";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-navy-900 py-1.5 text-center text-[11px] font-medium text-white sm:text-xs">
        Envio para todo o Brasil · Compra segura · Suporte especializado
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-navy-900 hover:bg-slate-100 lg:hidden"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>

        <Logo />

        <nav className="ml-4 hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${
                  active ? "bg-brand/10 text-brand" : "text-navy-900 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <SearchBar className="mx-auto hidden max-w-md flex-1 lg:block" />

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-slate-100 lg:hidden"
            aria-label="Buscar"
            onClick={() => setMobileSearchOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>

          <button
            onClick={openCart}
            aria-label="Abrir carrinho"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-navy-900 hover:bg-slate-100"
          >
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 4h2l1.2 12.4A2 2 0 0 0 8.2 18.2h9.1a2 2 0 0 0 2-1.8L20.5 8H6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="21" r="1.4" fill="currentColor" />
              <circle cx="17" cy="21" r="1.4" fill="currentColor" />
            </svg>
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-navy-950">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mobileSearchOpen && (
        <div className="border-t border-slate-100 px-4 py-3 lg:hidden">
          <SearchBar autoFocus onSubmitted={() => setMobileSearchOpen(false)} />
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-slate-100 px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-[15px] font-medium text-navy-900 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

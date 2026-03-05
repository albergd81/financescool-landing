"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-md transition-all ${
        scrolled ? "border-emerald-100/40 shadow-sm" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-emerald-500 text-sm font-bold text-white shadow-md shadow-emerald-500/50">
            FC
          </div>
          <span className="text-foreground">FinancesCool</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-foreground/80 sm:flex">
          <Link
            href="#como-funciona"
            className="transition hover:text-foreground"
          >
            Cómo funciona
          </Link>
          <Link
            href="#que-aprenderas"
            className="transition hover:text-foreground"
          >
            Qué aprenderás
          </Link>
          <Link
            href="#faq"
            className="transition hover:text-foreground"
          >
            Preguntas
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#descarga"
            className="hidden rounded-full border border-emerald-300/60 px-4 py-2 text-xs font-semibold text-emerald-900 shadow-sm shadow-emerald-100 transition hover:-translate-y-[1px] hover:border-emerald-400 hover:bg-emerald-50/80 sm:inline-flex"
          >
            Descargar la app
          </Link>
        </div>
      </nav>
    </header>
  );
}


import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-white/80">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <span>© {new Date().getFullYear()} FinancesCool</span>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/terms"
            className="transition hover:text-slate-800 hover:underline"
          >
            Términos
          </Link>
          <Link
            href="/privacy"
            className="transition hover:text-slate-800 hover:underline"
          >
            Privacidad
          </Link>
          <Link
            href="/disclaimer"
            className="transition hover:text-slate-800 hover:underline"
          >
            Aviso legal
          </Link>
          <Link
            href="/cookies"
            className="transition hover:text-slate-800 hover:underline"
          >
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
}


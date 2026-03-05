import Image from "next/image";
import Link from "next/link";
import { DownloadButtons } from "./DownloadButtons";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-24"
    >
      <div className="flex-1 space-y-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800 ring-1 ring-emerald-100">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Aprende finanzas sin agobios
        </span>
        <div className="space-y-4">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Aprende a invertir sin humo.
            <br />
            En solo 5 minutos al día.
          </h1>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-lg">
            Lecciones cortas para entender dinero, inflación, interés compuesto y
            carteras. Sin jerga. Sin estrés. Justo lo que necesitas para tomar
            mejores decisiones con tu dinero.
          </p>
        </div>
        <p className="text-sm text-slate-500">
          Diseñado para principiantes curiosos y para gente que ya invierte pero
          quiere más claridad y estructura.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#descarga"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:-translate-y-[1px] hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              Descargar la app
            </Link>
            <Link
              href="#como-funciona"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/70 px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-sm shadow-slate-100 transition hover:-translate-y-[1px] hover:border-slate-300 hover:bg-white"
            >
              Ver cómo funciona
            </Link>
          </div>
        </div>
        <div className="pt-2">
          <DownloadButtons layout="row" />
        </div>
        <p className="text-xs text-slate-400">
          Educación financiera para el mundo real. No conectamos bancos ni damos
          asesoramiento individual.
        </p>
      </div>

      <div className="mt-2 flex flex-1 justify-center lg:mt-0">
        <div className="relative w-full max-w-sm">
          <div className="absolute -right-6 -top-6 hidden h-16 w-16 animate-[float_6s_ease-in-out_infinite] md:block">
            <Image
              src="/coin.png"
              alt="Mascota de FinancesCool en forma de moneda sonriente"
              width={96}
              height={96}
              className="drop-shadow-[0_18px_40px_rgba(15,23,42,0.45)]"
              sizes="96px"
              priority={false}
            />
          </div>
          <div className="relative overflow-hidden rounded-[2.2rem] bg-slate-950/95 p-2 shadow-[0_26px_80px_rgba(15,23,42,0.7)] ring-1 ring-slate-900/80">
            <div className="pointer-events-none absolute inset-0 rounded-[2.1rem] bg-gradient-to-br from-emerald-400/15 via-transparent to-sky-500/10" />
            <div className="relative rounded-[1.7rem] bg-slate-900/90 p-2">
              <div className="mb-2 flex items-center justify-between px-2 text-[11px] text-slate-300">
                <span>Racha · 1 día</span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-200">
                  2 min hoy
                </span>
              </div>
              <div className="overflow-hidden rounded-[1.4rem] bg-slate-950">
                <Image
                  src="/app-screenshot.png"
                  alt="Pantalla de inicio de FinancesCool con racha, XP y lecciones diarias"
                  width={768}
                  height={1580}
                  priority
                  className="h-auto w-full object-cover"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 60vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


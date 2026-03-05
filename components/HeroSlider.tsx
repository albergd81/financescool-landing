"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DownloadButtons } from "./DownloadButtons";

type Slide = {
  title: string;
  subtitle: string;
};

const slides: Slide[] = [
  {
    title: "Tus ahorros pueden estar perdiendo valor sin que lo notes.",
    subtitle:
      "La inflación reduce el poder de tu dinero cada año. Aprende cómo evitarlo en minutos.",
  },
  {
    title: "La mayoría de la gente no sabe a dónde se va su dinero.",
    subtitle:
      "Un pequeño cambio en cómo gestionas tus gastos puede cambiar tu futuro financiero.",
  },
  {
    title: "El interés compuesto puede multiplicar tu dinero.",
    subtitle:
      "Pero solo si empiezas antes de lo que crees. Te enseñamos cómo funciona en minutos.",
  },
  {
    title: "Invertir no es lo difícil. Evitar los errores comunes sí lo es.",
    subtitle:
      "Comisiones, malas decisiones y pánico pueden destruir años de ahorro.",
  },
  {
    title: "La libertad financiera empieza con entender tu dinero.",
    subtitle:
      "Solo necesitas unos minutos al día para empezar a construirla.",
  },
];

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => window.clearInterval(id);
  }, [isHovered]);

  return (
    <section
      id="top"
      className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-24"
    >
      <div
        className="flex-1 space-y-6"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="space-y-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 ring-1 ring-emerald-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            App educativa sobre finanzas personales
          </span>
          <p className="text-[11px] text-slate-500 sm:text-xs">
            No gestionamos inversiones. No conectamos con bancos. No tocamos tu
            dinero ni damos recomendaciones de inversión.
          </p>
        </div>

        <div className="relative max-w-xl overflow-hidden min-h-[11rem] sm:min-h-[12.5rem]">
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={slide.title}
                className={`absolute inset-0 transition-all duration-500 ${
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "pointer-events-none opacity-0 translate-y-3"
                }`}
              >
                <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
                  {slide.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        <p className="text-sm text-slate-500">
          FinancesCool te guía con lecciones cortas, retos y simulaciones reales
          para que sientas que entiendes tu dinero, no que te hablan en otro
          idioma.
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

        <div className="pt-1">
          <DownloadButtons layout="row" />
        </div>

        <div className="mt-4 flex items-center gap-2">
          {slides.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver mensaje ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  isActive
                    ? "w-6 bg-slate-900"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>

        <p className="text-xs text-slate-400">
          Educación financiera, no asesoramiento individual. No conectamos bancos
          ni brókers.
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


"use client";

import { useState } from "react";

type Item = {
  question: string;
  answer: string;
};

const items: Item[] = [
  {
    question: "¿Esto es trading?",
    answer:
      "No. FinancesCool es educación financiera simple y práctica. No hacemos trading intradía ni te empujamos a comprar o vender nada.",
  },
  {
    question: "¿Necesito saber matemáticas?",
    answer:
      "No. Solo lo justo: porcentajes, intereses y reglas fáciles con ejemplos muy visuales. Nada de fórmulas imposibles.",
  },
  {
    question: "¿Cuánto tiempo al día necesito?",
    answer:
      "Con 5 minutos al día vas viendo progreso real: rachas, repasos y retos que puedes encajar entre emails o mientras esperas el metro.",
  },
  {
    question: "¿Es gratuito?",
    answer:
      "Puedes empezar gratis con lecciones básicas y primeros retos. Más adelante habrá un plan Pro con rutas avanzadas, pero no necesitas pagar para dar tus primeros pasos.",
  },
];

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-100 bg-white/80 shadow-sm shadow-slate-100/70 backdrop-blur">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium text-slate-900 transition hover:bg-slate-50/80 sm:px-6 sm:py-5"
            >
              <span>{item.question}</span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-[11px] font-semibold text-slate-600 transition-transform ${
                  isOpen ? "rotate-90 bg-slate-900 text-slate-50" : "bg-white"
                }`}
                aria-hidden="true"
              >
                {isOpen ? "–" : "+"}
              </span>
            </button>
            <div
              className={`px-4 pb-4 text-sm text-slate-600 sm:px-6 sm:pb-5 ${
                isOpen ? "block" : "hidden"
              }`}
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}


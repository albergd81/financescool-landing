import type { Metadata } from "next";
import { LEGAL_LAST_UPDATED_ISO } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Cookies | FinancesCool",
  description:
    "Información sobre el uso de cookies y tecnologías similares en el sitio web de FinancesCool.",
};

export default function CookiesPage() {
  const formattedDate = new Date(LEGAL_LAST_UPDATED_ISO).toLocaleDateString(
    "es-ES",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-16 text-sm text-slate-700 sm:px-6 lg:px-8">
      <header className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          Cookies
        </h1>
        <p className="text-xs text-slate-500">Última actualización: {formattedDate}</p>
        <p>
          Esta página explica de forma breve cómo utilizamos cookies y tecnologías
          similares en el sitio web de FinancesCool. Queremos ser transparentes y
          mantener el uso de cookies lo más sencillo posible.
        </p>
      </header>

      <section className="space-y-6">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            1. ¿Qué son las cookies?
          </h2>
          <p>
            Las cookies son pequeños archivos de texto que un sitio web coloca en
            tu dispositivo cuando lo visitas. Suelen utilizarse para recordar
            preferencias, mantener sesiones iniciadas o medir cómo se utiliza el
            sitio.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            2. Tipos de cookies que podemos usar
          </h2>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>Cookies esenciales</strong>: necesarias para que el sitio
              funcione correctamente (por ejemplo, para recordar el idioma o
              gestionar la navegación básica). No pueden desactivarse desde
              nuestros sistemas sin afectar al funcionamiento del sitio.
            </li>
            <li>
              <strong>Cookies de analítica</strong>: nos ayudan a entender cómo se
              utiliza el sitio (qué páginas se visitan, durante cuánto tiempo,
              etc.) para mejorar contenido y rendimiento. Procuramos utilizar
              soluciones que trabajen con datos agregados o seudonimizados.
            </li>
          </ul>
          <p>
            No utilizamos cookies con el objetivo de mostrarte publicidad basada en
            tu comportamiento en otros sitios (“tracking” de terceros) salvo que se
            indique claramente y, en su caso, se obtenga tu consentimiento.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            3. Gestión de cookies
          </h2>
          <p>
            Puedes configurar tu navegador para bloquear o eliminar cookies. Ten en
            cuenta que, si bloqueas determinadas cookies esenciales, partes del
            sitio podrían dejar de funcionar correctamente.
          </p>
          <p>
            Para más información sobre cómo tratamos los datos recogidos mediante
            cookies y tecnologías similares, consulta nuestra{" "}
            <a href="/privacy" className="underline underline-offset-2">
              Política de privacidad
            </a>
            .
          </p>
        </section>
      </section>
    </main>
  );
}


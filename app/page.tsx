import Link from "next/link";
import { FAQAccordion } from "../components/FAQAccordion";
import { HeroSlider } from "../components/HeroSlider";
import { Navbar } from "../components/Navbar";
import { Section } from "../components/Section";
import { DownloadButtons } from "../components/DownloadButtons";
import { TrustSection } from "../components/TrustSection";
import { Disclaimer } from "../components/Disclaimer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-slate-50 to-white text-slate-900">
      <Navbar />

      <main className="pb-16">
        <HeroSlider />

        <TrustSection />

        <Section
          id="primer-logro"
          eyebrow="Primer logro en 2 minutos"
          title="Tu primera victoria llega rápido"
          description="En menos de lo que dura un café sabes dónde estás, qué ruta seguir y ves un primer ‘wow moment’ con tu dinero a futuro."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              "Evalúas tu nivel en 60–90s",
              "Te damos una ruta hecha para ti",
              "Ves un ‘wow moment’ con tu dinero a futuro",
            ].map((bullet) => (
              <div
                key={bullet}
                className="group rounded-2xl border border-emerald-100 bg-white/80 p-4 text-left shadow-sm shadow-emerald-50 transition hover:-translate-y-[2px] hover:border-emerald-200 hover:shadow-md hover:shadow-emerald-100/70"
              >
                <div className="mb-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-sm text-emerald-700 ring-1 ring-emerald-100 group-hover:bg-emerald-500 group-hover:text-white group-hover:ring-emerald-400">
                  ✓
                </div>
                <p className="text-sm font-medium text-slate-900">{bullet}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Link
              href="#descarga"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white shadow-sm shadow-slate-400/60 transition hover:-translate-y-[1px] hover:bg-black"
            >
              Probar el test
            </Link>
          </div>
        </Section>

        <Section
          id="como-funciona"
          eyebrow="Cómo funciona"
          title="La rutina mínima que mueve la aguja"
          description="Sin maratones de vídeos. Una app pensada para que tu yo del futuro se beneficie de los siguientes 5 minutos, no de los próximos 5 años."
        >
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                title: "1. Evalúa tu nivel",
                body: "Un test inicial cortito detecta cuánto sabes de inflación, riesgo, interés compuesto y errores típicos.",
              },
              {
                title: "2. Ritmo diario: 1 lección",
                body: "Cada día una micro-lección interactiva que cabe entre notificaciones. Rachas, XP y repasos tipo juego.",
              },
              {
                title: "3. Progreso real",
                body: "Rachas visibles, retos y simuladores que te enseñan el impacto futuro de tus decisiones de hoy.",
              },
            ].map((step, index) => (
              <div
                key={step.title}
                className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white/80 p-5 text-left shadow-sm shadow-slate-100 transition hover:-translate-y-[3px] hover:border-emerald-200 hover:shadow-md"
              >
                <div>
                  <div className="mb-3 inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white shadow-sm shadow-slate-500/50">
                    {index + 1}
                  </div>
                  <h3 className="mb-2 text-sm font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="que-aprenderas"
          eyebrow="Contenido"
          title="Qué aprenderás dentro de FinancesCool"
          description="Temas que cualquier persona que cobra una nómina, emprende o ya invierte debería dominar sin necesidad de un máster."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Inflación y poder adquisitivo",
              "Interés compuesto y hábitos",
              "Diversificación y riesgo",
              "Comisiones y errores típicos",
              "Psicología del inversor (FOMO/pánico)",
              "Horizonte temporal y objetivos",
            ].map((topic) => (
              <div
                key={topic}
                className="group flex items-start gap-3 rounded-2xl border border-slate-100 bg-white/80 p-4 text-left shadow-sm shadow-slate-100 transition hover:-translate-y-[2px] hover:border-emerald-200 hover:shadow-md"
              >
                <span className="mt-0.5 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
                <p className="text-sm text-slate-800">{topic}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="para-quien"
          eyebrow="Para quién es"
          title="No importa si empiezas de cero o ya inviertes"
        >
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-100 bg-white/80 p-5 text-left shadow-sm shadow-slate-100">
              <h3 className="mb-2 text-sm font-semibold text-slate-900">
                Si empiezas desde cero…
              </h3>
              <p className="mb-3 text-sm text-slate-600">
                Bajas la ansiedad de “debería saber de esto pero nunca me lo
                explicaron bien”. Sin juicios, sin tecnicismos, sin venderte
                nada al final.
              </p>
              <ul className="space-y-1 text-sm text-slate-600">
                <li>· Empiezas con ejemplos muy cotidianos.</li>
                <li>· Ves rápido qué errores evitar desde el día uno.</li>
                <li>· Construyes lenguaje básico para hablar de dinero.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-900 text-left text-slate-50 shadow-sm shadow-slate-900/50">
              <div className="border-b border-white/10 px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-200">
                Si ya inviertes…
              </div>
              <div className="px-5 pb-5 pt-4">
                <p className="mb-3 text-sm text-slate-100">
                  Pones orden a lo que ya haces: revisas comisiones, riesgo,
                  sesgos psicológicos y horizonte temporal con simulaciones muy
                  visuales.
                </p>
                <ul className="space-y-1 text-sm text-slate-200/90">
                  <li>· Detectas si estás pagando de más sin darte cuenta.</li>
                  <li>· Compruebas si tu cartera encaja con tus objetivos.</li>
                  <li>· Te vacunas contra el FOMO y el pánico en bajadas.</li>
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="desconfianza"
          eyebrow="Hablemos claro"
          title="Sabemos que hablar de dinero genera desconfianza."
          description="Cuando se trata de dinero, es normal ser escéptico. FinancesCool no intenta convencerte de invertir en nada."
        >
          <div className="mx-auto max-w-2xl space-y-3 text-left text-sm text-slate-700">
            <p>
              Nuestro objetivo es mucho más simple: ayudarte a entender cómo
              funciona el dinero para que puedas tomar tus propias decisiones
              con más claridad y calma.
            </p>
            <p className="font-medium text-slate-800">
              No vendemos inversiones. No gestionamos dinero. Solo enseñamos.
            </p>
          </div>
        </Section>

        <Section
          id="confianza"
          eyebrow="Confianza y seguridad"
          title="Educación primero. Nada de promesas raras."
          description="FinancesCool está pensada para que entiendas mejor tu dinero, no para que sigas señales ciegamente."
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Educación, no asesoramiento financiero",
                body: "Te damos marcos mentales y ejemplos claros. Las decisiones finales son tuyas y siempre puedes contrastar con un asesor regulado.",
              },
              {
                title: "No conectamos bancos ni brókers",
                body: "No pedimos acceso a tus cuentas ni ejecutamos operaciones por ti. Todo son simulaciones y ejemplos educativos.",
              },
              {
                title: "Empiezas sin fricción",
                body: "Puedes explorar lecciones básicas sin dar más datos de los necesarios. Queremos que pruebes, no que te cases con la app.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-100 bg-white/80 p-4 text-left text-sm text-slate-700 shadow-sm shadow-slate-100"
              >
                <h3 className="mb-2 text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="descarga"
          eyebrow="Da el primer paso hoy"
          title="Descarga FinancesCool"
          description="Reserva 5 minutos al día para entender mejor tu dinero. Tu yo del futuro te lo va a agradecer."
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <DownloadButtons layout="column" />
              <p className="text-xs text-slate-500">
                Disponible en iOS y Android. Algunas funciones avanzadas llegarán
                primero a un sistema y luego al otro.
              </p>
              <Disclaimer className="max-w-md" />
            </div>
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/80 px-6 py-5 text-center text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                ¿Prefieres escanear un QR?
              </span>
              <div className="grid h-24 w-24 place-items-center rounded-md border border-slate-300 bg-white text-[10px] text-slate-400">
                QR pronto
              </div>
              <span>Pronto podrás abrir la app directamente desde aquí.</span>
            </div>
          </div>
        </Section>

        <Section
          id="faq"
          eyebrow="Preguntas frecuentes"
          title="Lo que suele preguntar la gente antes de empezar"
        >
          <FAQAccordion />
        </Section>
      </main>
    </div>
  );
}

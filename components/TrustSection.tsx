import { Section } from "./Section";
import { TrustBox } from "./TrustBox";

export function TrustSection() {
  return (
    <Section
      id="transparencia"
      eyebrow="Transparencia total"
      title="Educación financiera, nada más."
      description="FinancesCool es una app educativa sobre finanzas personales. Te enseñamos cómo funciona el dinero, pero nunca tocamos tu dinero ni te decimos en qué invertir."
    >
      <div className="mx-auto max-w-3xl space-y-4 text-left text-sm text-slate-700">
        <p>
          Nuestro objetivo es simple: que entiendas conceptos clave como
          inflación, interés compuesto, riesgo o diversificación para que puedas
          tomar tus propias decisiones, a tu ritmo.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="font-semibold text-slate-900">
              Lo que FinancesCool <span className="font-bold">no</span> hace:
            </p>
            <ul className="space-y-1">
              <li>· No gestionamos inversiones.</li>
              <li>· No conectamos con bancos ni brókers.</li>
              <li>· No tocamos tu dinero.</li>
              <li>· No damos consejos financieros personalizados.</li>
            </ul>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-slate-900">
              Lo que sí hacemos:
            </p>
            <ul className="space-y-1">
              <li>· Explicar cómo funciona el dinero.</li>
              <li>· Enseñar conceptos de inversión de forma neutral.</li>
              <li>· Usar ejemplos y simuladores educativos.</li>
              <li>· Ayudarte a entender riesgos y decisiones.</li>
            </ul>
          </div>
        </div>
        <p className="text-sm font-medium text-emerald-700">
          FinancesCool enseña cómo funciona el dinero, pero no te dice en qué
          invertir ni toca tu dinero nunca.
        </p>
      </div>

      <TrustBox />
    </Section>
  );
}


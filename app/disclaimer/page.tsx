import type { Metadata } from "next";
import { LEGAL_LAST_UPDATED_ISO } from "../../lib/legal";

export const metadata: Metadata = {
  title: "Aviso legal y descargo de responsabilidad | FinancesCool",
  description:
    "Aviso legal de FinancesCool: educación financiera únicamente, sin asesoramiento ni garantías. Usa la app bajo tu propia responsabilidad y consulta siempre a un profesional cualificado.",
};

export default function DisclaimerPage() {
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
          Aviso legal y descargo de responsabilidad
        </h1>
        <p className="text-xs text-slate-500">Última actualización: {formattedDate}</p>
        <p>
          Este aviso legal resume de forma clara y directa lo que FinancesCool
          <strong> es</strong> y lo que <strong>no es</strong>. Léelo con atención
          antes de utilizar la app o basarte en cualquiera de sus contenidos.
        </p>
      </header>

      <section className="space-y-6">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            1. Educación, no asesoramiento
          </h2>
          <p>
            FinancesCool es una app de <strong>educación financiera</strong>. Todo
            lo que ves en la app —lecciones, ejemplos, retos, simulaciones,
            estimaciones y cualquier otro contenido— se ofrece únicamente con fines
            informativos y educativos.
          </p>
          <p>
            <strong>No proporcionamos asesoramiento financiero, de inversión,
            fiscal, contable, jurídico ni de ningún otro tipo profesional.</strong>{" "}
            Ningún contenido debe interpretarse como recomendación personalizada
            para comprar, vender o mantener un valor, producto financiero o
            estrategia concreta.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            2. Sin relación de asesoría ni fiduciaria
          </h2>
          <p>
            El uso de FinancesCool <strong>no crea</strong> ninguna relación de
            asesoría ni fiduciaria entre tú y nosotros. No actuamos como asesor
            financiero, gestor de inversiones, bróker, intermediario ni entidad
            regulada de servicios de inversión.
          </p>
          <p>
            Tú eres la única persona responsable de tus decisiones financieras y
            de inversión. Si necesitas recomendaciones adaptadas a tu situación,
            debes acudir a profesionales regulados y cualificados en tu
            jurisdicción.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            3. Sin ejecuciones reales ni conexiones bancarias
          </h2>
          <p>
            FinancesCool <strong>no</strong> permite ejecutar operaciones reales,
            no se conecta a tus cuentas bancarias ni a brókers, y no tiene acceso
            a tus carteras de inversión reales. Todas las referencias a cuentas,
            posiciones o resultados dentro de la app son simulaciones, ejemplos o
            representaciones educativas.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            4. Riesgo y ausencia de garantías
          </h2>
          <p>
            Invertir y tomar decisiones financieras siempre conlleva riesgo. El
            valor de los activos puede subir o bajar, y podrías perder parte o la
            totalidad de tu dinero. Nada en FinancesCool garantiza resultados,
            rendimientos, protección frente a pérdidas ni ahorro de impuestos.
          </p>
          <p>
            <strong>No garantizamos</strong> la exactitud, integridad ni
            actualidad de los contenidos, ni que cualquier estrategia, simulación
            o ejemplo funcione en tu caso particular. Cualquier uso del contenido
            de FinancesCool es bajo tu propia responsabilidad.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            5. Ejemplos, escenarios y proyecciones
          </h2>
          <p>
            Los gráficos, simulaciones, escenarios hipotéticos, ejemplos numéricos
            y proyecciones de futuro que aparecen en FinancesCool son{" "}
            <strong>ilustrativos</strong>. Su objetivo es ayudarte a entender
            conceptos (como inflación, interés compuesto o impacto de comisiones),
            no predecir tu situación real.
          </p>
          <p>
            Cualquier cifra, rentabilidad o resultado mostrado no representa
            rendimientos reales pasados ni garantiza resultados futuros. Los
            mercados, tu comportamiento y tu situación personal pueden diferir
            drásticamente de los ejemplos mostrados.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            6. Sin responsabilidad por decisiones ni pérdidas
          </h2>
          <p>
            FinancesCool, sus propietarios, empleados y colaboradores{" "}
            <strong>no son responsables</strong> de las decisiones que tomes basándote
            total o parcialmente en la información vista en la app, ni de las
            pérdidas, daños o consecuencias que puedan derivarse de dichas
            decisiones.
          </p>
          <p>
            Es tu responsabilidad contrastar cualquier decisión económica o de
            inversión con profesionales regulados y, en su caso, con tu propio
            criterio y tolerancia al riesgo. El uso continuado de la app implica
            que aceptas este reparto de responsabilidades.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            7. Consulta siempre a profesionales cualificados
          </h2>
          <p>
            Antes de tomar decisiones relevantes sobre tus finanzas, deudas,
            inversiones, hipotecas, pensiones, productos de ahorro o estrategia
            fiscal, deberías <strong>consultar a profesionales cualificados</strong>{" "}
            (por ejemplo, asesores financieros regulados, asesores fiscales o
            abogados especializados).
          </p>
          <p>
            FinancesCool puede ayudarte a formular mejores preguntas y a entender
            conceptos clave, pero no sustituye el análisis profesional individual
            ni las obligaciones de información de las entidades financieras o de
            inversión con las que trabajes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            8. Relación con otros documentos legales
          </h2>
          <p>
            Este Aviso legal complementa, pero no sustituye, a nuestros{" "}
            <a href="/terms" className="underline underline-offset-2">
              Términos y condiciones
            </a>{" "}
            y a nuestra{" "}
            <a href="/privacy" className="underline underline-offset-2">
              Política de privacidad
            </a>
            . En caso de conflicto, prevalecerán los Términos en lo relativo al uso
            del Servicio y la Política de privacidad en lo relativo al tratamiento
            de datos personales.
          </p>
        </section>
      </section>
    </main>
  );
}


import type { Metadata } from "next";
import {
  GOVERNING_LAW,
  LEGAL_CONTACT_EMAIL,
  LEGAL_LAST_UPDATED_ISO,
  VENUE,
} from "../../lib/legal";

export const metadata: Metadata = {
  title: "Términos y condiciones | FinancesCool",
  description:
    "Términos de uso de FinancesCool, una app educativa de finanzas personales e inversión. Educación únicamente, sin asesoramiento financiero ni garantías.",
};

export default function TermsPage() {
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
          Términos y condiciones de uso
        </h1>
        <p className="text-xs text-slate-500">Última actualización: {formattedDate}</p>
        <p>
          Estos Términos y condiciones de uso (los{" "}
          <strong>“Términos”</strong>) rigen el acceso y uso de la aplicación
          móvil FinancesCool, de sus sitios web asociados y de cualquier
          contenido, funcionalidad y servicios relacionados (conjuntamente, el{" "}
          <strong>“Servicio”</strong>). Al acceder o utilizar el Servicio,
          aceptas quedar jurídicamente vinculado por estos Términos.
        </p>
      </header>

      <section className="space-y-6">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            1. Aceptación de los Términos
          </h2>
          <p>
            Al descargar, acceder o usar el Servicio, declaras que tienes la
            capacidad legal para celebrar un contrato vinculante y que has leído,
            entiendes y aceptas estos Términos. Si no estás de acuerdo con
            alguno de los términos, no debes acceder ni utilizar el Servicio.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            2. Finalidad educativa únicamente (sin asesoramiento)
          </h2>
          <p>
            FinancesCool es un Servicio de educación financiera diseñado para
            ayudarte a comprender conceptos de dinero, ahorro, inversión y
            economía personal mediante contenidos breves, ejemplos e
            interacciones. El Servicio se ofrece exclusivamente con fines{" "}
            <strong>informativos y educativos</strong>.
          </p>
          <p>
            Nada de lo contenido en el Servicio constituye, ni debe interpretarse
            como, <strong>asesoramiento financiero, de inversión, fiscal,
            contable, jurídico ni de ningún otro tipo profesional</strong>. No
            realizamos recomendaciones personalizadas ni sugerimos comprar,
            vender o mantener ningún valor, producto financiero, activo o
            servicio específico. Cualquier decisión de inversión o financiera que
            tomes se basa únicamente en tu propio criterio y en la evaluación de
            tu situación particular.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            3. Ausencia de relación profesional
          </h2>
          <p>
            El uso del Servicio <strong>no crea</strong> en ningún caso una
            relación de asesor-cliente, de asesor financiero, de gestor de
            inversiones, fiduciaria o cualquier otra relación profesional o
            especial de confianza entre tú y FinancesCool o sus propietarios,
            empleados o colaboradores.
          </p>
          <p>
            Tú sigues siendo el único responsable de obtener asesoramiento
            independiente de profesionales debidamente cualificados (por ejemplo,
            asesores financieros regulados, asesores fiscales o abogados) antes
            de tomar decisiones financieras o de inversión relevantes.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            4. Ausencia de servicios financieros y conexiones bancarias
          </h2>
          <p>
            El Servicio no ofrece ejecución de operaciones de inversión, no actúa
            como bróker, intermediario, plataforma de trading ni asesor
            automatizado, y <strong>no se conecta</strong> a tus cuentas bancarias
            ni a brókers o entidades financieras. Todas las simulaciones, ejemplos
            y ejercicios que veas en FinancesCool son ilustrativos y no implican
            transacciones reales ni acceso a tus cuentas reales.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            5. Asunción de riesgos
          </h2>
          <p>
            Invertir, ahorrar e incluso no invertir conllevan riesgos. Los
            mercados financieros pueden ser volátiles y los resultados de
            inversión pueden variar significativamente. <strong>El valor de tus
            inversiones puede subir o bajar</strong> y podrías perder parte o la
            totalidad del capital invertido.
          </p>
          <p>
            Comprendes y aceptas que cualquier decisión que tomes sobre tu dinero
            (incluyendo ahorrar, invertir o no invertir) es responsabilidad
            exclusiva tuya y que utilizas el Servicio <strong>bajo tu propio
            riesgo</strong>. Cualquier referencia a rendimientos históricos,
            escenarios hipotéticos o simulados no garantiza resultados futuros.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            6. Ausencia de garantías
          </h2>
          <p>
            En la máxima medida permitida por la legislación aplicable, el
            Servicio se proporciona <strong>“tal cual” (“as is”) y “según
            disponibilidad”</strong>, sin garantías de ningún tipo, expresas o
            implícitas. FinancesCool, sus propietarios y afiliados rechazan
            expresamente cualquier garantía, incluyendo, sin carácter limitativo,
            garantías implícitas de idoneidad para un propósito particular,
            comerciabilidad, exactitud, ausencia de errores, disponibilidad
            continua o no infracción.
          </p>
          <p>
            No garantizamos que el uso del Servicio mejore tu situación financiera,
            que obtendrás resultados concretos, que evitarás pérdidas o que
            cualquier estrategia, sugerencia o ejemplo funcionará en tu caso
            particular.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            7. Limitación de responsabilidad
          </h2>
          <p>
            En la máxima medida permitida por la ley, FinancesCool, sus
            propietarios, directivos, empleados, afiliados, licenciantes y
            proveedores <strong>no serán responsables</strong> frente a ti ni
            frente a terceros por ningún daño indirecto, incidental, especial,
            ejemplar, punitivo o consecuente (incluyendo, sin carácter
            limitativo, pérdida de beneficios, pérdida de datos, interrupción de
            negocio, daños reputacionales o pérdidas financieras derivadas de
            decisiones de inversión o de cualquier otro tipo) relacionado con el
            uso o la imposibilidad de uso del Servicio, incluso aunque se les haya
            advertido de la posibilidad de tales daños.
          </p>
          <p>
            En todo caso, y sin perjuicio de lo anterior, la responsabilidad total
            acumulada de FinancesCool frente a ti por cualquier reclamación
            relacionada con el Servicio quedará limitada al importe total efectivamente
            pagado por ti a FinancesCool por el uso del Servicio durante los{" "}
            <strong>doce (12) meses</strong> anteriores al hecho que dio lugar a
            la reclamación, o, si el Servicio que utilizas es gratuito, a un
            máximo de <strong>cincuenta dólares estadounidenses (50 USD)</strong>
            o su equivalente en moneda local, aplicándose la cantidad mayor entre
            ambas solo si así lo exige la legislación aplicable.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            8. Indemnización
          </h2>
          <p>
            Aceptas <strong>indemnizar, defender y mantener indemne</strong> a
            FinancesCool, sus propietarios, directivos, empleados, afiliados,
            licenciantes y proveedores frente a cualquier reclamación, demanda,
            acción, daño, pérdida, responsabilidad, coste o gasto (incluyendo
            honorarios razonables de abogados) que surja de o esté relacionado
            con: (a) tu acceso o uso del Servicio; (b) cualquier incumplimiento de
            estos Términos; o (c) cualquier vulneración de derechos de terceros
            derivada de tu uso del Servicio.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            9. Resolución de disputas, arbitraje y renuncia a acciones colectivas
          </h2>
          <p>
            En la medida en que lo permita la legislación aplicable, cualquier
            disputa, controversia o reclamación derivada de o relacionada con
            estos Términos o con el uso del Servicio se resolverá mediante{" "}
            <strong>arbitraje vinculante y confidencial</strong>, y no en un
            tribunal, salvo las excepciones previstas más abajo.
          </p>
          <p>
            El arbitraje se llevará a cabo en {VENUE || "[VENUE]"} de acuerdo con
            las normas de una institución arbitral reconocida internacionalmente
            (por ejemplo, la American Arbitration Association o institución
            equivalente en tu jurisdicción), y el laudo arbitral podrá ser
            ejecutado en cualquier tribunal competente.
          </p>
          <p>
            Tanto tú como FinancesCool renunciáis, en la máxima medida permitida
            por la ley, a cualquier derecho a un juicio con jurado y a participar
            como demandante o miembro de un grupo en cualquier supuesta{" "}
            <strong>acción colectiva, consolidada o representativa</strong>
            relacionada con el Servicio.
          </p>
          <p>
            Nada de lo anterior impedirá a cualquiera de las partes interponer una
            acción individual ante los tribunales competentes para (a) medidas
            cautelares o de urgencia, o (b) reclamaciones que no puedan someterse
            válidamente a arbitraje según la legislación aplicable.
          </p>
          <p className="text-xs text-slate-500">
            Nota sobre jurisdicciones específicas: determinadas jurisdicciones,
            especialmente en la Unión Europea y otros territorios, pueden limitar
            o prohibir ciertas cláusulas de arbitraje obligatorio o renuncias a
            acciones colectivas. En tal caso, estas disposiciones se aplicarán en
            la medida máxima permitida por la legislación de tu país, sin afectar
            a la validez del resto de los Términos.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            10. Ley aplicable y fuero
          </h2>
          <p>
            Salvo que la legislación de tu país disponga otra cosa de forma
            imperativa, estos Términos se regirán e interpretarán de conformidad
            con las leyes de {GOVERNING_LAW || "[GOVERNING_LAW_STATE_COUNTRY]"},
            sin tener en cuenta sus disposiciones sobre conflicto de leyes.
          </p>
          <p>
            En la medida en que cualquier disputa no pueda ser sometida
            válidamente a arbitraje o cuando la ley exija la intervención de un
            tribunal, las partes se someten a la jurisdicción exclusiva de los
            tribunales ubicados en {VENUE || "[VENUE]"}, sin perjuicio de los
            derechos que te correspondan como consumidor en tu jurisdicción de
            residencia.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            11. Contenido del usuario y comentarios
          </h2>
          <p>
            El Servicio puede permitirte enviar comentarios, sugerencias,
            preguntas u otros contenidos (conjuntamente, el{" "}
            <strong>“Contenido del usuario”</strong>). Eres responsable de
            asegurarte de que dicho contenido cumple la legislación aplicable y
            estos Términos.
          </p>
          <p>
            Al enviar Contenido del usuario, otorgas a FinancesCool una licencia
            mundial, no exclusiva, transferible, sublicenciable, irrevocable y
            libre de regalías para usar, reproducir, modificar, adaptar, publicar,
            traducir, distribuir y mostrar dicho contenido con cualquier fin
            relacionado con la mejora y el funcionamiento del Servicio, incluyendo
            fines de investigación, analítica y marketing (por ejemplo, testimonios
            anónimos), siempre respetando nuestra Política de privacidad.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            12. Uso aceptable
          </h2>
          <p>
            Te comprometes a utilizar el Servicio de forma responsable y a no:
          </p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              Usar el Servicio con fines ilícitos o en violación de cualquier ley
              o normativa aplicable.
            </li>
            <li>
              Intentar descompilar, desensamblar, realizar ingeniería inversa,
              copiar, modificar o crear obras derivadas basadas en el Servicio o
              en cualquiera de sus componentes.
            </li>
            <li>
              Eludir, desactivar o interferir de cualquier modo con funciones de
              seguridad o limitaciones técnicas del Servicio.
            </li>
            <li>
              Acceder al Servicio mediante scraping, rastreo automatizado,
              extracción masiva de datos u otros medios automatizados no
              autorizados, salvo que cuentes con nuestro consentimiento previo y
              por escrito.
            </li>
            <li>
              Utilizar el Servicio para enviar spam, contenido abusivo, difamatorio
              o que vulnere derechos de terceros.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            13. Terminación y suspensión
          </h2>
          <p>
            Podemos suspender o cancelar tu acceso al Servicio, total o
            parcialmente, en cualquier momento y por cualquier motivo razonable,
            incluyendo, sin carácter limitativo, el incumplimiento de estos
            Términos o el uso abusivo del Servicio. Cuando sea razonablemente
            posible, intentaremos notificarte con antelación de dicha suspensión o
            terminación.
          </p>
          <p>
            Tras la terminación, dejarás de utilizar el Servicio y seguirán
            vigentes aquellas disposiciones que, por su naturaleza, deban
            sobrevivir (incluyendo, a título enunciativo, las secciones sobre
            limitación de responsabilidad, indemnización, propiedad intelectual,
            resolución de disputas y ley aplicable).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            14. Cambios en los Términos
          </h2>
          <p>
            Podemos modificar estos Términos en cualquier momento para reflejar
            cambios en el Servicio, en la legislación o en nuestras prácticas
            internas. Publicaremos la versión actualizada en esta página e
            indicaremos la fecha de{" "}
            <strong>“Última actualización”</strong> en la parte superior. Los
            cambios entrarán en vigor desde su publicación, salvo que se indique
            lo contrario.
          </p>
          <p>
            Si continúas utilizando el Servicio tras la publicación de los nuevos
            Términos, se considerará que aceptas dichas modificaciones. Si no
            estás de acuerdo con los cambios, debes dejar de utilizar el Servicio.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            15. Contacto
          </h2>
          <p>
            Si tienes preguntas sobre estos Términos o sobre el Servicio, puedes
            ponerte en contacto con nosotros en{" "}
            <a
              href={`mailto:${LEGAL_CONTACT_EMAIL}`}
              className="text-slate-900 underline underline-offset-2"
            >
              {LEGAL_CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </section>
    </main>
  );
}



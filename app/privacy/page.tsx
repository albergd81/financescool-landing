import type { Metadata } from "next";
import {
  DATA_CONTROLLER_ADDRESS,
  DATA_CONTROLLER_NAME,
  LEGAL_LAST_UPDATED_ISO,
  PRIVACY_CONTACT_EMAIL,
} from "../../lib/legal";

export const metadata: Metadata = {
  title: "Política de privacidad | FinancesCool",
  description:
    "Política de privacidad de FinancesCool, app educativa de finanzas. Explicamos qué datos recogemos, cómo los usamos y qué derechos tienes (incluyendo los de GDPR).",
};

export default function PrivacyPage() {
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
          Política de privacidad
        </h1>
        <p className="text-xs text-slate-500">Última actualización: {formattedDate}</p>
        <p>
          Esta Política de privacidad explica cómo FinancesCool (&quot;nósotros&quot; o
          &quot;nuestro&quot;) trata los datos personales cuando utilizas nuestra
          aplicación educativa de finanzas y nuestros sitios web relacionados (el{" "}
          <strong>“Servicio”</strong>). Queremos ser transparentes y, al mismo
          tiempo, proteger al máximo la información de las personas usuarias.
        </p>
      </header>

      <section className="space-y-6">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            1. Responsable del tratamiento
          </h2>
          <p>
            A efectos del Reglamento General de Protección de Datos de la Unión
            Europea (RGPD) y de otras leyes de privacidad aplicables, el responsable
            del tratamiento de tus datos personales es:
          </p>
          <p className="whitespace-pre-line rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
            {DATA_CONTROLLER_NAME}
            {"\n"}
            {DATA_CONTROLLER_ADDRESS}
          </p>
          <p>
            Puedes contactar con nosotros en materia de privacidad en{" "}
            <a
              href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
              className="text-slate-900 underline underline-offset-2"
            >
              {PRIVACY_CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            2. Enfoque general y “sin datos innecesarios”
          </h2>
          <p>
            FinancesCool está diseñada como una app educativa y no como una
            plataforma financiera operativa. <strong>No</strong> pedimos más datos
            de los estrictamente necesarios para ofrecer el Servicio y mejorar la
            experiencia de aprendizaje. Siempre que sea posible, trabajamos con
            datos agregados, anónimos o seudonimizados.
          </p>
          <p>
            Por defecto, no esperamos que las personas usuarias introduzcan
            información de identificación personal sensible (por ejemplo, números
            de cuenta, historiales de operaciones reales, información fiscal
            detallada, etc.). Si decides compartir voluntariamente ese tipo de
            datos en campos abiertos (por ejemplo, comentarios o feedback), lo
            harás bajo tu propia responsabilidad y podrás ejercer tus derechos para
            eliminar o corregir dicha información.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            3. Datos que podemos recoger
          </h2>
          <p>En función de cómo uses el Servicio, podemos tratar las siguientes categorías de datos:</p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>Datos de cuenta básicos</strong> (si se requiere registro):
              nombre, dirección de correo electrónico u otro identificador similar.
            </li>
            <li>
              <strong>Datos de uso y progreso</strong>: lecciones completadas,
              respuestas a quizzes, rachas, puntos y otra información de uso
              agregada que nos permita mostrar tu progreso y mejorar el contenido.
            </li>
            <li>
              <strong>Datos de dispositivo</strong>: tipo de dispositivo, sistema
              operativo, versión de la app, idioma, zona horaria y configuración
              regional.
            </li>
            <li>
              <strong>Datos de diagnóstico y rendimiento</strong>: registros de
              errores (crash logs), métricas de rendimiento y datos similares que
              nos ayudan a detectar fallos y mejorar la estabilidad.
            </li>
            <li>
              <strong>Datos de analítica</strong>: información pseudonimizada sobre
              cómo se navega por el Servicio, qué pantallas se ven, cuánto tiempo
              se permanece en ellas y cómo se interactúa con determinadas
              funciones.
            </li>
            <li>
              <strong>Datos de cookies y tecnologías similares</strong> cuando
              visitas nuestro sitio web, tal y como se describe en la página de
              Cookies.
            </li>
          </ul>
          <p>
            No recopilamos de forma intencionada categorías especiales de datos
            personales (como datos de salud, religión u orientación sexual) ni
            datos financieros sensibles como credenciales bancarias o claves de
            acceso a brókers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            4. Datos que explícitamente <span className="underline">no</span> recogemos
          </h2>
          <p>
            Dado que FinancesCool es una app educativa y no un servicio financiero
            operativo, <strong>no solicitamos ni tratamos</strong> de forma
            intencionada:
          </p>
          <ul className="ml-4 list-disc space-y-1">
            <li>Credenciales de acceso a bancos, brókers o neobancos.</li>
            <li>
              Datos de tarjetas de pago, números de cuenta bancaria o números de
              seguridad social.
            </li>
            <li>
              Órdenes de compra/venta reales, historiales de transacciones reales o
              carteras de inversión operativas.
            </li>
          </ul>
          <p>
            Si en el futuro integramos servicios de terceros que impliquen datos
            adicionales, lo explicaremos de forma clara y obtendremos las
            autorizaciones y consentimientos necesarios.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            5. Finalidades y bases legales del tratamiento
          </h2>
          <p>Utilizamos los datos descritos anteriormente para las siguientes finalidades:</p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>Prestación del Servicio</strong>: permitirte usar la app,
              mostrar tu progreso, guardar tu racha, registrar qué lecciones has
              visto, etc. Base legal: ejecución de un contrato (art. 6.1.b RGPD).
            </li>
            <li>
              <strong>Atención al usuario</strong>: responder a consultas,
              solucionar incidencias y recibir feedback. Base legal: ejecución de
              un contrato e interés legítimo (art. 6.1.f RGPD).
            </li>
            <li>
              <strong>Mejora del producto y analítica</strong>: entender qué
              contenidos funcionan mejor, detectar puntos de fricción y mejorar la
              experiencia. Siempre que sea posible trabajamos con datos
              agregados/anónimos. Base legal: interés legítimo (art. 6.1.f RGPD),
              y en su caso, consentimiento (art. 6.1.a RGPD) para ciertas cookies
              o identificadores.
            </li>
            <li>
              <strong>Seguridad y prevención de abuso</strong>: prevenir usos
              fraudulentos, accesos no autorizados o ataques. Base legal: interés
              legítimo (art. 6.1.f RGPD).
            </li>
            <li>
              <strong>Cumplimiento legal</strong>: cuando una ley nos obliga a
              conservar o revelar cierta información. Base legal: cumplimiento de
              una obligación legal (art. 6.1.c RGPD).
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            6. Conservación de los datos
          </h2>
          <p>
            Conservaremos tus datos personales únicamente durante el tiempo
            necesario para cumplir las finalidades para las que se recogieron, o
            mientras exista una relación contractual/usuario activa. Una vez que
            tus datos ya no sean necesarios, los borraremos o los anonimizaremos de
            forma segura, salvo que estemos legalmente obligados a conservarlos
            durante un período adicional.
          </p>
          <p>
            Puedes solicitarnos la eliminación de tu cuenta y datos asociados en
            cualquier momento, sujeto a las limitaciones legales y a nuestras
            obligaciones de conservación.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            7. Derechos de las personas usuarias (incluyendo RGPD)
          </h2>
          <p>
            En función de tu lugar de residencia, especialmente si te encuentras
            en la Unión Europea, el Espacio Económico Europeo o el Reino Unido,
            puedes tener los siguientes derechos en relación con tus datos
            personales:
          </p>
          <ul className="ml-4 list-disc space-y-1">
            <li>
              <strong>Derecho de acceso</strong>: saber si tratamos tus datos y
              obtener una copia.
            </li>
            <li>
              <strong>Derecho de rectificación</strong>: corregir datos
              inexactos o incompletos.
            </li>
            <li>
              <strong>Derecho de supresión (“derecho al olvido”)</strong>:
              solicitar la eliminación de tus datos en determinadas circunstancias.
            </li>
            <li>
              <strong>Derecho a la limitación del tratamiento</strong>: pedir que
              restrinjamos temporalmente el uso de tus datos.
            </li>
            <li>
              <strong>Derecho a la portabilidad</strong>: recibir tus datos en un
              formato estructurado de uso común y lectura mecánica y transmitirlos
              a otro responsable, cuando sea técnicamente posible.
            </li>
            <li>
              <strong>Derecho de oposición</strong>: oponerte al tratamiento
              basado en intereses legítimos, incluida la elaboración de perfiles
              relacionada con dichos intereses.
            </li>
            <li>
              <strong>Derecho a retirar el consentimiento</strong>: cuando el
              tratamiento se base en tu consentimiento, puedes retirarlo en
              cualquier momento, sin que ello afecte a la licitud del tratamiento
              previo a la retirada.
            </li>
          </ul>
          <p>
            Para ejercer cualquiera de estos derechos, puedes escribirnos a{" "}
            <a
              href={`mailto:${PRIVACY_CONTACT_EMAIL}`}
              className="text-slate-900 underline underline-offset-2"
            >
              {PRIVACY_CONTACT_EMAIL}
            </a>
            . También tienes derecho a presentar una reclamación ante la autoridad
            de control en materia de protección de datos de tu país de residencia.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            8. Transferencias internacionales
          </h2>
          <p>
            Podemos almacenar y tratar tus datos en países distintos al tuyo, lo
            que puede implicar transferencias internacionales. Cuando transfiramos
            datos personales fuera del Espacio Económico Europeo o de otras
            jurisdicciones con requisitos específicos, adoptaremos las medidas
            adecuadas para garantizar un nivel de protección equivalente al exigido
            por la normativa aplicable (por ejemplo, mediante cláusulas
            contractuales tipo aprobadas por la Comisión Europea u otros
            mecanismos reconocidos).
          </p>
          <p className="text-xs text-slate-500">
            Detalles concretos sobre las entidades destinatarias y los mecanismos
            de transferencia pueden completarse y actualizarse más adelante a
            medida que evolucione el Servicio.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">9. Seguridad</h2>
          <p>
            Aplicamos medidas técnicas y organizativas razonables para proteger tus
            datos personales frente a accesos no autorizados, pérdidas o
            alteraciones, incluyendo cifrado en tránsito, controles de acceso
            interno y políticas de minimización de datos.
          </p>
          <p>
            No obstante, ningún sistema es completamente seguro. No podemos
            garantizar la seguridad absoluta de la información que se transmite o
            almacena electrónicamente. Utilizas el Servicio bajo tu propio riesgo
            y te recomendamos adoptar buenas prácticas de seguridad (por ejemplo,
            contraseñas robustas, no reutilizarlas en otros servicios, mantener tus
            dispositivos actualizados, etc.).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            10. Menores de edad
          </h2>
          <p>
            El Servicio no está pensado para menores de{" "}
            <strong>dieciséis (16) años</strong>. No recopilamos de forma
            consciente datos personales de menores de esa edad. Si tenemos
            conocimiento de que hemos recogido datos personales de un menor sin el
            consentimiento verificable de sus padres o tutores (cuando sea
            necesario), adoptaremos las medidas razonables para eliminar dicha
            información lo antes posible.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            11. Cookies y tecnologías similares
          </h2>
          <p>
            Cuando visitas nuestro sitio web, podemos utilizar cookies y tecnologías
            similares para recordar tus preferencias, mantener la sesión y medir
            el uso del sitio. Encontrarás más detalles en nuestra página específica
            de <a href="/cookies" className="underline underline-offset-2">Cookies</a>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">
            12. Cambios en esta Política de privacidad
          </h2>
          <p>
            Podemos actualizar esta Política de privacidad para reflejar cambios
            legales, técnicos o en el propio Servicio. Publicaremos la versión
            actualizada en esta página e indicaremos la fecha de{" "}
            <strong>“Última actualización”</strong> en la parte superior. Si los
            cambios son sustanciales, intentaremos notificártelos de forma
            destacada (por ejemplo, mediante un aviso en la app o por correo
            electrónico, si procede).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-slate-900">13. Contacto</h2>
          <p>
            Si tienes dudas sobre esta Política de privacidad o sobre cómo tratamos
            tus datos personales, puedes ponerte en contacto con nosotros en:
          </p>
          <p className="whitespace-pre-line rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-700">
            {DATA_CONTROLLER_NAME}
            {"\n"}
            {DATA_CONTROLLER_ADDRESS}
            {"\n"}
            Correo: {PRIVACY_CONTACT_EMAIL}
          </p>
        </section>
      </section>
    </main>
  );
}



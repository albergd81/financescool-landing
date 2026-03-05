export function TrustBox() {
  return (
    <div className="mt-8 rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-sm shadow-slate-100 sm:p-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-100">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[11px] text-white">
              ✓
            </span>
            <span>Lo que sí hacemos</span>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Explicar cómo funciona el dinero.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Enseñar conceptos de inversión y gestión financiera.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Mostrar ejemplos y simulaciones 100% educativas.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Ayudarte a entender tus decisiones financieras.</span>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-50 ring-1 ring-slate-800">
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 text-[11px] text-slate-50">
              ×
            </span>
            <span>Lo que NO hacemos</span>
          </div>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>No gestionamos tu dinero ni tus cuentas.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>No recomendamos inversiones específicas.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>No damos asesoramiento financiero personalizado.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
              <span>No somos un bróker ni un banco.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}


type DisclaimerProps = {
  className?: string;
};

export function Disclaimer({ className }: DisclaimerProps) {
  const base =
    "text-[11px] leading-relaxed text-slate-500 sm:text-xs sm:leading-relaxed";

  return (
    <p className={className ? `${base} ${className}` : base}>
      FinancesCool es una app educativa sobre finanzas personales. El contenido
      no constituye asesoramiento financiero ni recomendaciones de inversión.
    </p>
  );
}


import { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            {eyebrow}
          </p>
        )}
        <h2 className="text-pretty text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-slate-600 sm:text-base">{description}</p>
        )}
      </div>
      {children && <div className="mt-8 sm:mt-10">{children}</div>}
    </section>
  );
}


"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";

type StoreLink = {
  href: string;
  label: string;
  store: "ios" | "android";
};

const iosUrl = process.env.NEXT_PUBLIC_IOS_APP_URL ?? "";
const androidUrl = process.env.NEXT_PUBLIC_ANDROID_APP_URL ?? "";

export function DownloadButtons({
  layout = "row",
  showComingSoonLabel = true,
}: {
  layout?: "row" | "column";
  showComingSoonLabel?: boolean;
}) {
  const links: StoreLink[] = useMemo(
    () => [
      {
        href: iosUrl,
        label: "Descargar en App Store",
        store: "ios",
      },
      {
        href: androidUrl,
        label: "Descargar en Google Play",
        store: "android",
      },
    ],
    []
  );

  const isColumn = layout === "column";

  return (
    <div className={isColumn ? "space-y-3" : "space-y-2"}>
      <div
        className={`flex flex-wrap gap-3 ${
          isColumn ? "flex-col sm:flex-row sm:items-center" : "flex-row"
        }`}
      >
        {links.map((link) => {
          const isAvailable = Boolean(link.href);

          const content = (
            <span className="flex items-center gap-3">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 ring-1 ring-inset ring-white/20">
                <Image
                  src={link.store === "ios" ? "/apple.svg" : "/android.svg"}
                  alt={link.store === "ios" ? "Apple" : "Android"}
                  width={20}
                  height={20}
                />
              </span>
              <span className="flex flex-col text-left">
                <span className="text-xs font-medium uppercase tracking-wide text-emerald-100">
                  {link.store === "ios" ? "iOS" : "Android"}
                </span>
                <span className="text-sm font-semibold text-white">
                  {link.label}
                </span>
              </span>
            </span>
          );

          const buttonClasses =
            "inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-600/40 transition hover:-translate-y-[1px] hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:bg-emerald-700/70 disabled:opacity-90";

          return isAvailable ? (
            <Link
              key={link.store}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses}
            >
              {content}
            </Link>
          ) : (
            <div key={link.store} className="flex flex-col gap-1">
              <button type="button" className={buttonClasses} disabled>
                {content}
              </button>
              {showComingSoonLabel && (
                <span className="text-xs text-emerald-100/80">
                  Próximamente en {link.store === "ios" ? "App Store" : "Google Play"}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p className="max-w-md text-[11px] text-emerald-100/80">
        Al continuar, aceptas los{" "}
        <Link
          href="/terms"
          className="underline underline-offset-2 hover:text-emerald-50"
        >
          Términos
        </Link>{" "}
        y reconoces el{" "}
        <Link
          href="/disclaimer"
          className="underline underline-offset-2 hover:text-emerald-50"
        >
          Aviso legal
        </Link>
        .
      </p>
    </div>
  );
}


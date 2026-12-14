"use client";

import { useI18n } from "@/components/providers/i18n";
import type { Locale } from "@/lib/content";
import { cn } from "@/lib/utils";

const LOCALES: Locale[] = ["es", "en"];

/** ES / EN toggle with aria-pressed. `tone="light"` = white text (over dark), `"dark"` = navy text. */
export function LangSwitch({ tone, className }: { tone: "light" | "dark"; className?: string }) {
  const { locale, setLocale, t } = useI18n();
  const light = tone === "light";
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-xs font-medium tracking-[0.14em] transition-colors duration-300",
        light ? "bg-white/10 ring-1 ring-white/20" : "bg-ink/5 ring-1 ring-ink/10",
        className,
      )}
    >
      {LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => setLocale(l)}
            className={cn(
              "flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 uppercase transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand",
              active
                ? "bg-brand text-ink"
                : light
                  ? "text-white/75 hover:text-white"
                  : "text-ink/65 hover:text-ink",
            )}
          >
            {l}
          </button>
        );
      })}
    </div>
  );
}

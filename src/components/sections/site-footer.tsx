"use client";

import { useI18n } from "@/components/providers/i18n";
import { scrollToId } from "@/components/providers/smooth-scroll";
import { BookButton } from "@/components/chrome/book-button";
import { LogoTile } from "@/components/chrome/logo-tile";

export function SiteFooter() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();
  return (
    <footer className="grain relative isolate overflow-hidden bg-ink-deep text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 translate-y-[22%] text-center font-display text-[18vw] leading-none font-semibold tracking-tighter whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.07)]"
      >
        Santa Cruz de la Sierra
      </div>

      <div className="container-x pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-8 lg:col-span-7">
            <LogoTile sizes="72px" className="h-[72px] w-fit" />
            <p className="max-w-[16ch] font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label={locale === "es" ? "Pie de página" : "Footer"} className="lg:col-span-3 lg:col-start-9">
            <ul className="flex flex-col">
              {t.nav.links.map((l) => (
                <li key={l.id} className="border-t border-white/10 last:border-b">
                  <button
                    type="button"
                    onClick={() => scrollToId(l.id)}
                    className="flex min-h-12 w-full items-center text-left text-sm tracking-wide text-white/75 outline-none transition-colors hover:text-white focus-visible:text-brand"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-start lg:col-span-2 lg:justify-end">
            <BookButton />
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs leading-relaxed text-white/55 lg:mt-28">
          <p className="max-w-3xl">{t.footer.demo}</p>
          <p className="max-w-3xl">{t.footer.credits}</p>
          <p className="text-white/70">
            © {year} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}

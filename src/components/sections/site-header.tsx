"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useI18n } from "@/components/providers/i18n";
import { scrollToId } from "@/components/providers/smooth-scroll";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BookButton } from "@/components/chrome/book-button";
import { LangSwitch } from "@/components/chrome/lang-switch";
import { LogoTile } from "@/components/chrome/logo-tile";
import { cn } from "@/lib/utils";

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join("|");
  useEffect(() => {
    const els = key
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
          else setActive((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}

export function SiteHeader() {
  const { t, locale } = useI18n();
  const reduce = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(t.nav.links.map((l) => l.id));

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 80);
    const focusInside = !!headerRef.current?.contains(document.activeElement);
    if (y < 200 || y < prev || focusInside) setHidden(false);
    else if (y - prev > 12) setHidden(true);
  });

  const dark = !scrolled; // white-on-hero state
  const toTop = () => scrollToId("inicio");

  return (
    <motion.header
      ref={headerRef}
      initial={false}
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
      onFocusCapture={() => setHidden(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter,color] duration-300 ease-out",
        scrolled
          ? "border-divider bg-paper/80 text-ink backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-linear-to-b from-ink-deep/55 to-transparent text-white",
      )}
    >
      <div
        className={cn(
          "container-x flex items-center justify-between gap-4 transition-[height] duration-300 ease-out",
          scrolled ? "h-16 lg:h-[68px]" : "h-20 lg:h-[88px]",
        )}
      >
        <button
          type="button"
          onClick={toTop}
          aria-label={locale === "es" ? "Delfines, volver al inicio" : "Delfines, back to top"}
          className="rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          <LogoTile
            sizes="64px"
            className={cn("transition-[height] duration-300 ease-out", scrolled ? "h-12 lg:h-14" : "h-14 lg:h-16")}
          />
        </button>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {t.nav.links.map((l) => {
              const isActive = active === l.id;
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(l.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative flex min-h-11 items-center px-4 text-sm font-medium tracking-wide transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-full",
                      dark ? "text-white/80 hover:text-white" : "text-ink/70 hover:text-ink",
                      isActive && (dark ? "text-white" : "text-ink"),
                    )}
                  >
                    {l.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        aria-hidden
                        className="absolute inset-x-4 bottom-1.5 h-0.5 rounded-full bg-brand"
                        transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch tone={dark ? "light" : "dark"} className="hidden lg:inline-flex" />
          <BookButton className={cn(scrolled && "h-11")} />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              aria-label={t.nav.menu}
              className={cn(
                "flex size-11 items-center justify-center rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-brand lg:hidden",
                dark ? "text-white hover:bg-white/10" : "text-ink hover:bg-ink/5",
              )}
            >
              <Menu className="size-6" aria-hidden />
            </SheetTrigger>
            <SheetContent
              side="right"
              showCloseButton={false}
              className="grain w-full border-0 bg-ink-deep p-0 text-white data-[side=right]:w-full data-[side=right]:sm:max-w-none"
            >
              <SheetTitle className="sr-only">{t.nav.menu}</SheetTitle>
              <SheetDescription className="sr-only">{t.nav.menu}</SheetDescription>
              <div className="container-x flex h-20 shrink-0 items-center justify-between">
                <LogoTile sizes="64px" className="h-14" />
                <SheetClose
                  aria-label={t.nav.close}
                  className="flex size-11 items-center justify-center rounded-full text-white outline-none transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <X className="size-6" aria-hidden />
                </SheetClose>
              </div>
              <nav aria-label="Principal" className="container-x flex flex-1 flex-col justify-center overflow-y-auto py-6">
                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {t.nav.links.map((l, i) => (
                    <motion.li
                      key={`${locale}-${l.id}`}
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.12 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false);
                          window.setTimeout(() => scrollToId(l.id), 350);
                        }}
                        className="flex min-h-14 w-full items-baseline justify-between gap-4 py-3 text-left font-display text-4xl font-semibold tracking-tight outline-none transition-colors hover:text-brand focus-visible:text-brand sm:text-5xl"
                      >
                        <span>{l.label}</span>
                        <span aria-hidden className="text-xs font-medium tracking-[0.2em] text-white/40">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="container-x flex shrink-0 flex-col gap-4 pb-8 pt-2">
                <div className="flex items-center justify-between gap-4">
                  <LangSwitch tone="light" />
                  <BookButton onClick={() => setMenuOpen(false)} />
                </div>
                <p className="max-w-md text-xs leading-relaxed text-white/55">{t.footer.demo}</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {!reduce && (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-0.5 origin-left bg-brand"
        />
      )}
    </motion.header>
  );
}

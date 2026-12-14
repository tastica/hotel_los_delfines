"use client";

import { ArrowRight } from "lucide-react";
import { useBooking } from "@/components/providers/booking";
import { useI18n } from "@/components/providers/i18n";
import { cn } from "@/lib/utils";

export function BookButton({ className, onClick }: { className?: string; onClick?: () => void }) {
  const { open } = useBooking();
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={() => {
        onClick?.();
        open();
      }}
      className={cn(
        "group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-ink transition-[filter,box-shadow] duration-300 outline-none hover:brightness-105 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        className,
      )}
    >
      {t.nav.book}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
    </button>
  );
}

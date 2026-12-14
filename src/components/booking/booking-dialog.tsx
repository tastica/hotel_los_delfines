"use client";

import { useState, useSyncExternalStore } from "react";
import { format } from "date-fns";
import { enUS, es } from "date-fns/locale";
import type { DateRange } from "react-day-picker";
import { CalendarDays, Users } from "lucide-react";
import { toast } from "sonner";
import { useI18n } from "@/components/providers/i18n";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const GUESTS = [1, 2, 3, 4, 5, 6];

function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 768px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
}

function DateField({ label, value, placeholder, active }: { label: string; value?: string; placeholder: string; active: boolean }) {
  return (
    <div
      className={`flex min-h-14 flex-1 flex-col justify-center rounded-xl border px-4 py-2 transition-colors duration-300 ${
        active ? "border-ink/40 bg-paper" : "border-divider bg-white"
      }`}
    >
      <span className="text-label text-subtle">{label}</span>
      <span className={`text-sm font-medium ${value ? "text-ink" : "text-subtle"}`}>{value ?? placeholder}</span>
    </div>
  );
}

export function BookingDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t, locale } = useI18n();
  const desktop = useIsDesktop();
  const [range, setRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState("2");
  const dfLocale = locale === "es" ? es : enUS;
  const fmt = (d?: Date) => (d ? format(d, "EEE d MMM", { locale: dfLocale }) : undefined);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onOpenChange(false);
    toast(t.booking.toast);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94dvh] w-full max-w-[calc(100%-1rem)] gap-0 overflow-y-auto rounded-2xl bg-white p-6 text-text sm:max-w-[720px] sm:p-10">
        <div className="flex flex-col gap-4">
          <Badge variant="outline" className="h-auto w-fit gap-2 border-brand/60 bg-brand/10 px-3 py-1 text-[11px] text-ink">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            {t.booking.demo}
          </Badge>
          <DialogTitle className="font-display text-3xl leading-tight font-semibold tracking-tight text-ink sm:text-4xl">
            {t.booking.title}
          </DialogTitle>
          <DialogDescription className="max-w-prose text-sm leading-relaxed text-subtle">{t.booking.demoBody}</DialogDescription>
        </div>

        <form onSubmit={submit} className="mt-8 flex flex-col gap-6">
          <div className="flex flex-col gap-3 sm:flex-row">
            <DateField label={t.booking.checkIn} value={fmt(range?.from)} placeholder={t.booking.selectDates} active={!range?.from} />
            <DateField label={t.booking.checkOut} value={fmt(range?.to)} placeholder={t.booking.selectDates} active={!!range?.from && !range?.to} />
          </div>

          <div className="flex justify-center overflow-x-auto rounded-xl border border-divider">
            <Calendar
              mode="range"
              numberOfMonths={desktop ? 2 : 1}
              selected={range}
              onSelect={setRange}
              disabled={{ before: new Date() }}
              locale={dfLocale}
              className="bg-white p-3 [--cell-size:--spacing(10)]"
              aria-label={t.booking.selectDates}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="booking-guests" className="text-label flex items-center gap-2 text-subtle">
              <Users className="size-3.5" aria-hidden />
              {t.booking.guests}
            </label>
            <Select value={guests} onValueChange={(v) => v && setGuests(v)}>
              <SelectTrigger id="booking-guests" className="h-12 w-full rounded-xl border-divider bg-white px-4 text-sm text-ink">
                <SelectValue>{(v: string) => t.booking.guestOption(Number(v))}</SelectValue>
              </SelectTrigger>
              <SelectContent className="z-[60]">
                {GUESTS.map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {t.booking.guestOption(n)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button
            type="submit"
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink outline-none transition-[filter] duration-300 hover:brightness-105 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:w-fit sm:self-end"
          >
            <CalendarDays className="size-4" aria-hidden />
            {t.booking.submit}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

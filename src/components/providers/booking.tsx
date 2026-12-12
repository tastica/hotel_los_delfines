"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { BookingDialog } from "@/components/booking/booking-dialog";

type BookingValue = { open: () => void; close: () => void; isOpen: boolean };

const BookingContext = createContext<BookingValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const value = useMemo(
    () => ({ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }),
    [isOpen],
  );
  return (
    <BookingContext value={value}>
      {children}
      <BookingDialog open={isOpen} onOpenChange={setIsOpen} />
    </BookingContext>
  );
}

/** Any CTA ("Reservar", "Consultar disponibilidad") calls `useBooking().open()`. */
export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}

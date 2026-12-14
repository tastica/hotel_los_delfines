"use client";

import { MotionConfig } from "motion/react";
import { I18nProvider } from "./i18n";
import { BookingProvider } from "./booking";
import { SmoothScroll } from "./smooth-scroll";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
    <I18nProvider>
      <TooltipProvider>
        <BookingProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </BookingProvider>
        <Toaster position="bottom-center" />
      </TooltipProvider>
    </I18nProvider>
    </MotionConfig>
  );
}

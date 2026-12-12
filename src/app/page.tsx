import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { Rooms } from "@/components/sections/rooms";
import { Rooftop } from "@/components/sections/rooftop";
import { Breakfast } from "@/components/sections/breakfast";
import { Location } from "@/components/sections/location";
import { Closing } from "@/components/sections/closing";
import { SiteFooter } from "@/components/sections/site-footer";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:text-ink"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Intro />
        <Rooms />
        <Rooftop />
        <Breakfast />
        <Location />
        <Closing />
      </main>
      <SiteFooter />
    </>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Providers } from "@/components/providers/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Delfines Collection Hotel by Mercure — Santa Cruz de la Sierra",
  description:
    "Por encima de la ciudad. Cerca de todo. Hotel en Equipetrol, Santa Cruz de la Sierra. Demo de diseño.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#17144E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${interTight.variable} antialiased`}>
      <body className="min-h-dvh bg-paper text-text">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

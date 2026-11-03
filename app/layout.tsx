import type { Metadata, Viewport } from "next";
import { Unbounded, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-eduardo-velasquez.vercel.app"),
  title: "Eduardo Velásquez · Apps, marketing, video y automatización",
  description:
    "Un solo aliado para todo lo digital: apps web y móviles, publicidad y marketing digital, edición de video y sistemas automatizados. Managua, Nicaragua.",
  openGraph: {
    title: "Eduardo Velásquez · Un solo aliado para todo lo digital",
    description:
      "Apps web y móviles, marketing digital, edición de video y automatización para cualquier negocio.",
    type: "website",
    locale: "es_NI",
    siteName: "Eduardo Velásquez",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#080b16",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${unbounded.variable} ${hanken.variable}`}>
      <body className="grain">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

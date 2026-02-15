import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://datapulse.ai"),
  title: {
    default: "DataPulse AI | Agentes de Inteligencia Comercial",
    template: "%s | DataPulse AI",
  },
  description:
    "Suite de 12 agentes de IA especializados en análisis de ventas, dashboards automáticos e inteligencia competitiva. Paga solo por los agentes que necesitas.",
  keywords: [
    "inteligencia comercial",
    "BI",
    "agentes IA",
    "análisis de ventas",
    "dashboards automáticos",
    "inteligencia competitiva",
    "business intelligence",
    "IA empresarial",
  ],
  authors: [{ name: "DataPulse AI" }],
  openGraph: {
    type: "website",
    locale: "es_CL",
    siteName: "DataPulse AI",
    title: "DataPulse AI | Agentes de Inteligencia Comercial",
    description:
      "Suite de 12 agentes de IA especializados en análisis de ventas, dashboards automáticos e inteligencia competitiva.",
  },
  twitter: {
    card: "summary_large_image",
    title: "DataPulse AI | Agentes de Inteligencia Comercial",
    description:
      "12 agentes de IA para análisis de ventas, dashboards automáticos e inteligencia competitiva.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-slate-950 text-white antialiased`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

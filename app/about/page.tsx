import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "Sobre Nosotros | DataPulse AI",
  description:
    "Conoce al equipo detrás de DataPulse AI. Fundada en 2023, nuestra misión es democratizar la inteligencia comercial con agentes de IA accesibles.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AboutContent />
      </div>
    </div>
  );
}

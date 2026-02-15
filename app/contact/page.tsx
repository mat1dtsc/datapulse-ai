import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto | DataPulse AI",
  description:
    "Agenda una demo gratuita o contáctanos para conocer cómo nuestros agentes de IA pueden potenciar la inteligencia comercial de tu empresa.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Hablemos de tu{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              proyecto
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Agenda una demo gratuita o cuéntanos qué necesitas. Nuestro equipo
            te responderá en menos de 24 horas.
          </p>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}

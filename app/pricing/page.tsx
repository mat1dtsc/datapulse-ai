import type { Metadata } from "next";
import PricingContent from "@/components/PricingContent";

export const metadata: Metadata = {
  title: "Precios Transparentes | DataPulse AI",
  description:
    "Planes flexibles de inteligencia comercial. Paga por agente o elige un paquete. Sin contratos largos, sin sorpresas. Desde $149/mes por agente.",
};

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-0">
      <PricingContent />
    </div>
  );
}

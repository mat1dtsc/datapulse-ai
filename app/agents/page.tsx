import type { Metadata } from "next";
import AgentsCatalog from "@/components/AgentsCatalog";

export const metadata: Metadata = {
  title: "Catálogo de Agentes BI | DataPulse AI",
  description:
    "Explora nuestros 12 agentes de inteligencia comercial: análisis de ventas, dashboards automáticos, inteligencia competitiva y más. Paga solo por lo que usas.",
};

export default function AgentsPage() {
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AgentsCatalog />
      </div>
    </div>
  );
}

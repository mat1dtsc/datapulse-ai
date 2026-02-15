"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

const packages = [
  {
    name: "Starter",
    description: "Ideal para equipos que inician con BI",
    price: 499,
    agents: "Hasta 3 agentes",
    features: [
      "3 agentes a elección",
      "5 usuarios incluidos",
      "Actualización cada hora",
      "Soporte por email",
      "Dashboards básicos",
    ],
  },
  {
    name: "Business",
    description: "Para empresas en crecimiento",
    price: 999,
    agents: "Hasta 6 agentes",
    popular: true,
    features: [
      "6 agentes a elección",
      "15 usuarios incluidos",
      "Actualización en tiempo real",
      "Soporte prioritario",
      "Dashboards avanzados",
      "API access",
      "Integraciones premium",
    ],
  },
  {
    name: "Enterprise",
    description: "Solución completa para grandes empresas",
    price: null as number | null,
    agents: "Agentes ilimitados",
    features: [
      "12 agentes incluidos",
      "Usuarios ilimitados",
      "Tiempo real + histórico",
      "Soporte 24/7 dedicado",
      "Dashboards personalizados",
      "API + Webhooks",
      "SLA garantizado",
      "Onboarding personalizado",
    ],
  },
];

export default function PricingTable() {
  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {packages.map((pkg, i) => (
        <motion.div
          key={pkg.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className={`relative flex flex-col p-8 rounded-xl border ${
            pkg.popular
              ? "border-blue-500/50 bg-slate-800/80 shadow-lg shadow-blue-500/10"
              : "border-white/5 bg-slate-800/50"
          }`}
          aria-label={`Plan ${pkg.name}`}
        >
          {pkg.popular && (
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white flex items-center gap-1">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Más popular
            </div>
          )}

          <h3 className="text-xl font-bold text-white mb-1">{pkg.name}</h3>
          <p className="text-sm text-slate-400 mb-6">{pkg.description}</p>

          <div className="mb-6">
            {pkg.price ? (
              <>
                <span className="text-4xl font-bold text-white">
                  ${pkg.price}
                </span>
                <span className="text-slate-500">/mes</span>
              </>
            ) : (
              <span className="text-4xl font-bold text-white">Custom</span>
            )}
            <p className="text-sm text-blue-300 mt-1">{pkg.agents}</p>
          </div>

          <ul className="space-y-3 mb-8 flex-1">
            {pkg.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-slate-300"
              >
                <Check className="h-4 w-4 text-blue-400 flex-shrink-0" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className={`block text-center px-6 py-3 rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
              pkg.popular
                ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white hover:shadow-lg hover:shadow-blue-500/25"
                : "bg-slate-700 hover:bg-slate-600 text-white"
            }`}
          >
            {pkg.price ? "Comenzar ahora" : "Contactar ventas"}
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

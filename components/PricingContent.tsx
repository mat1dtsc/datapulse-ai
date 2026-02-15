"use client";

import { motion } from "framer-motion";
import PricingTable from "@/components/PricingTable";
import { agents } from "@/lib/agents-data";
import CTA from "@/components/CTA";

export default function PricingContent() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Precios{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              transparentes
            </span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Elige un paquete o arma tu plan a medida. Sin contratos largos, sin
            sorpresas.
          </p>
        </motion.div>

        <PricingTable />

        {/* Individual agent pricing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h2 className="text-2xl font-bold text-white text-center mb-8">
            Precio por agente individual
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full max-w-3xl mx-auto">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-sm font-medium text-slate-400 pb-4">
                    Agente
                  </th>
                  <th className="text-left text-sm font-medium text-slate-400 pb-4">
                    Categoría
                  </th>
                  <th className="text-right text-sm font-medium text-slate-400 pb-4">
                    Precio/mes
                  </th>
                </tr>
              </thead>
              <tbody>
                {agents.map((agent) => (
                  <tr
                    key={agent.id}
                    className="border-b border-white/5 hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-4 text-sm text-white font-medium">
                      {agent.name}
                    </td>
                    <td className="py-4 text-sm text-slate-400">
                      {agent.category}
                    </td>
                    <td className="py-4 text-sm text-white text-right font-semibold">
                      ${agent.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      <div className="mt-12">
        <CTA />
      </div>
    </>
  );
}

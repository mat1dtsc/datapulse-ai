"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { agents, categories, AgentCategory } from "@/lib/agents-data";
import AgentCard from "@/components/AgentCard";

export default function AgentsCatalog() {
  const [activeCategory, setActiveCategory] = useState<
    AgentCategory | "Todos"
  >("Todos");

  const filtered =
    activeCategory === "Todos"
      ? agents
      : agents.filter((a) => a.category === activeCategory);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Catálogo de{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            Agentes BI
          </span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          12 agentes especializados en inteligencia comercial. Elige los que
          necesitas y paga solo por lo que usas.
        </p>
      </motion.div>

      {/* Category filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-12" role="tablist" aria-label="Filtrar por categoría">
        {["Todos", ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as AgentCategory | "Todos")}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              activeCategory === cat
                ? "bg-blue-600 text-white"
                : "bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Agents grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" role="tabpanel">
        {filtered.map((agent, i) => (
          <AgentCard key={agent.id} agent={agent} index={i} />
        ))}
      </div>
    </>
  );
}

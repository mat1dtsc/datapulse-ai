"use client";

import { motion } from "framer-motion";
import { Agent } from "@/lib/agents-data";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface AgentCardProps {
  agent: Agent;
  index?: number;
}

export default function AgentCard({ agent, index = 0 }: AgentCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group relative flex flex-col p-6 rounded-xl bg-slate-800/50 border border-white/5 hover:border-blue-500/30 transition-all"
    >
      {agent.popular && (
        <span className="absolute -top-3 right-4 px-3 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white">
          Popular
        </span>
      )}

      <div className="flex items-start justify-between mb-4">
        <div
          className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-blue-400 group-hover:scale-110 transition-transform"
          aria-hidden="true"
        >
          <agent.icon className="h-6 w-6" />
        </div>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
          {agent.category}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">{agent.name}</h3>
      <p className="text-sm text-slate-400 mb-4 flex-1">
        {agent.description}
      </p>

      <ul className="space-y-2 mb-6">
        {agent.features.map((feature) => (
          <li
            key={feature}
            className="flex items-center gap-2 text-xs sm:text-sm text-slate-400"
          >
            <div className="w-1 h-1 rounded-full bg-blue-500 flex-shrink-0" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <div>
          <span className="text-2xl font-bold text-white">
            ${agent.price}
          </span>
          <span className="text-sm text-slate-500">/mes</span>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-sm text-blue-400 hover:text-blue-300 transition-colors py-2 px-3 -mr-3 rounded-lg"
        >
          Contratar
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}

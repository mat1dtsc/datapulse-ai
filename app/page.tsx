"use client";

import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import AgentCard from "@/components/AgentCard";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import { agents } from "@/lib/agents-data";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

const featuredAgents = agents.filter((a) => a.popular);

const steps = [
  {
    step: "01",
    title: "Elige tus agentes",
    description:
      "Selecciona los agentes de BI que necesitas de nuestro catálogo de 12 agentes especializados.",
  },
  {
    step: "02",
    title: "Conecta tus datos",
    description:
      "Integra tus fuentes de datos en minutos con nuestros 50+ conectores nativos.",
  },
  {
    step: "03",
    title: "Obtén insights",
    description:
      "Recibe análisis, dashboards y alertas automáticas. Toma mejores decisiones desde el día 1.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Features />

      {/* Featured Agents */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Agentes más populares
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Los agentes favoritos de nuestros clientes. Cada uno diseñado para
              resolver un problema específico de inteligencia comercial.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAgents.map((agent, i) => (
              <AgentCard key={agent.id} agent={agent} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/agents"
              className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors"
            >
              Ver los 12 agentes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Cómo funciona
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              En 3 simples pasos, transforma la inteligencia comercial de tu
              empresa.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative text-center p-8"
              >
                <span className="text-6xl font-bold text-blue-500/10">
                  {s.step}
                </span>
                <h3 className="text-xl font-semibold text-white mt-2 mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-slate-400">{s.description}</p>
                {i < steps.length - 1 && (
                  <ChevronRight className="hidden md:block absolute top-1/2 -right-4 h-6 w-6 text-slate-700" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}

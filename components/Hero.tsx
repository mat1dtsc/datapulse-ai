"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-violet-600/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 md:w-[600px] h-80 md:h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm mb-8">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            Agentes de BI potenciados por IA
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Inteligencia comercial
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              que trabaja por ti
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
            Suite de 12 agentes de IA especializados en análisis de ventas,
            dashboards automáticos e inteligencia competitiva. Paga solo por los
            agentes que necesitas.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/agents"
              className="group px-8 py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-medium transition-all flex items-center gap-2"
            >
              Explorar agentes
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-medium transition-all flex items-center gap-2"
            >
              <Play className="h-4 w-4" />
              Ver demo
            </Link>
          </div>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 relative"
        >
          <div className="relative mx-auto max-w-4xl rounded-xl border border-white/10 bg-slate-900/50 backdrop-blur-sm p-1 shadow-2xl shadow-blue-500/10">
            <div className="rounded-lg bg-slate-900 p-6">
              {/* Mock dashboard header */}
              <div className="flex items-center gap-2 mb-4 md:mb-6" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="ml-4 text-xs md:text-sm text-slate-500">
                  DataPulse AI — Dashboard Ejecutivo
                </span>
              </div>
              {/* Mock chart bars */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6">
                {[
                  { label: "Ventas", value: "$2.4M", change: "+12%" },
                  { label: "Clientes", value: "1,847", change: "+8%" },
                  { label: "Conv. Rate", value: "3.2%", change: "+0.4%" },
                  { label: "MRR", value: "$180K", change: "+15%" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-slate-800/50 rounded-lg p-4"
                  >
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-lg font-bold text-white">{item.value}</p>
                    <p className="text-xs text-emerald-400">{item.change}</p>
                  </div>
                ))}
              </div>
              {/* Mock chart */}
              <div className="flex items-end gap-1 h-32">
                {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map(
                  (h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                      className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-violet-500 opacity-80"
                    />
                  )
                )}
              </div>
            </div>
          </div>
          {/* Glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 via-violet-600/20 to-cyan-600/20 rounded-xl blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}

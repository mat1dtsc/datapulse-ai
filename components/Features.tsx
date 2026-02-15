"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Lock,
  Gauge,
  Puzzle,
  BarChart3,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "IA de última generación",
    description:
      "Modelos de machine learning entrenados con millones de datos comerciales para máxima precisión.",
  },
  {
    icon: Gauge,
    title: "Resultados en minutos",
    description:
      "Conecta tus datos y obtén insights accionables en menos de 5 minutos. Sin configuración compleja.",
  },
  {
    icon: Puzzle,
    title: "Integración sencilla",
    description:
      "Más de 50 conectores nativos con CRMs, ERPs, bases de datos y herramientas populares.",
  },
  {
    icon: BarChart3,
    title: "Dashboards automáticos",
    description:
      "Visualizaciones profesionales generadas automáticamente. Listas para presentar a directivos.",
  },
  {
    icon: Lock,
    title: "Seguridad empresarial",
    description:
      "Encriptación end-to-end, cumplimiento SOC2 y GDPR. Tus datos siempre protegidos.",
  },
  {
    icon: Clock,
    title: "Monitoreo 24/7",
    description:
      "Tus agentes trabajan sin descanso. Alertas inteligentes cuando algo requiere tu atención.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Por qué elegir{" "}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              DataPulse AI
            </span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tecnología de punta combinada con simplicidad. Nuestros agentes
            hacen el trabajo pesado para que tu equipo se enfoque en tomar
            decisiones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-xl bg-slate-800/50 border border-white/5 hover:border-blue-500/30 transition-all"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-slate-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

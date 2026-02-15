"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "María González",
    role: "VP de Ventas",
    company: "TechCorp Latam",
    text: "Sales Forecaster redujo nuestro error de predicción de ventas del 25% al 5%. El ROI se pagó solo en el primer mes.",
  },
  {
    name: "Carlos Rodríguez",
    role: "Director de Operaciones",
    company: "Retail Express",
    text: "Con Auto Dashboard y KPI Tracker ahorramos 20 horas semanales en reportes. Ahora nos enfocamos en analizar, no en crear gráficos.",
  },
  {
    name: "Ana Martínez",
    role: "CEO",
    company: "DataFirst Solutions",
    text: "Market Scanner nos alertó de un movimiento de la competencia 3 semanas antes. Eso nos dio tiempo para reaccionar y ganar la cuenta.",
  },
];

export default function Testimonials() {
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
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Empresas líderes confían en DataPulse AI para tomar mejores
            decisiones basadas en datos.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="p-6 rounded-xl bg-slate-800/50 border border-white/5"
            >
              <div className="flex gap-1 mb-4" role="img" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }, (_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-yellow-500 text-yellow-500"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <blockquote className="text-slate-300 text-sm mb-6 leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div>
                <p className="text-white font-medium text-sm">{t.name}</p>
                <p className="text-slate-500 text-xs">
                  {t.role}, {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

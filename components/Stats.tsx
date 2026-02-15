"use client";

import { motion } from "framer-motion";
import { Building2, Bot, Cable, ShieldCheck } from "lucide-react";

const stats = [
  { icon: Building2, value: "+200", label: "Empresas confían en nosotros" },
  { icon: Bot, value: "12", label: "Agentes BI especializados" },
  { icon: Cable, value: "50+", label: "Integraciones disponibles" },
  { icon: ShieldCheck, value: "99.9%", label: "Uptime garantizado" },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-blue-500/10 text-blue-400 mb-4">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-slate-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

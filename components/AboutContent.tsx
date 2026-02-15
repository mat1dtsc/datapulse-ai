"use client";

import { motion } from "framer-motion";
import { Target, Eye, Lightbulb } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Misión",
    description:
      "Democratizar la inteligencia comercial con agentes de IA accesibles para empresas de todos los tamaños.",
  },
  {
    icon: Eye,
    title: "Visión",
    description:
      "Ser la plataforma líder de agentes de BI en Latinoamérica, impulsando decisiones basadas en datos en cada empresa.",
  },
  {
    icon: Lightbulb,
    title: "Valores",
    description:
      "Innovación constante, transparencia en precios, seguridad de datos y obsesión por el éxito de nuestros clientes.",
  },
];

const team = [
  {
    name: "Diego Torres",
    role: "CEO & Co-Founder",
    bio: "Ex-Google, 15 años en data science y productos de IA.",
  },
  {
    name: "Laura Chen",
    role: "CTO & Co-Founder",
    bio: "Ex-AWS, especialista en arquitecturas de datos a escala.",
  },
  {
    name: "Roberto Sánchez",
    role: "VP de Producto",
    bio: "Ex-Salesforce, experto en herramientas de BI empresarial.",
  },
  {
    name: "Carolina Ruiz",
    role: "VP de Ventas",
    bio: "10 años vendiendo SaaS enterprise en Latam.",
  },
];

export default function AboutContent() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Sobre{" "}
          <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
            DataPulse AI
          </span>
        </h1>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Fundada en 2023, DataPulse AI nació con la misión de hacer la
          inteligencia comercial accesible para todas las empresas a través de
          agentes de IA especializados.
        </p>
      </motion.div>

      {/* Values */}
      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {values.map((v, i) => (
          <motion.div
            key={v.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center p-8 rounded-xl bg-slate-800/50 border border-white/5"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-gradient-to-br from-blue-600/20 to-violet-600/20 text-blue-400 mb-4">
              <v.icon className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              {v.title}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {v.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Team */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl font-bold text-white mb-4">
          Nuestro equipo
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Un equipo de expertos en IA, datos y negocios comprometidos con tu
          éxito.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {team.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-xl bg-slate-800/50 border border-white/5 text-center"
          >
            <div
              className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-2xl font-bold text-white"
              aria-hidden="true"
            >
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h3 className="text-white font-semibold">{member.name}</h3>
            <p className="text-blue-400 text-sm mb-2">{member.role}</p>
            <p className="text-slate-500 text-xs">{member.bio}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}

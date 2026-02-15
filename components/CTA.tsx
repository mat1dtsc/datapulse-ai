"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-12 text-center"
        >
          {/* Decorative circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Transforma tus datos en decisiones
            </h2>
            <p className="text-blue-100 max-w-xl mx-auto mb-8">
              Agenda una demo gratuita y descubre cómo nuestros agentes de IA
              pueden potenciar la inteligencia comercial de tu empresa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="group px-8 py-3.5 rounded-lg bg-white text-blue-600 font-medium hover:bg-blue-50 transition-all flex items-center gap-2"
              >
                Agendar demo gratuita
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-3.5 rounded-lg border border-white/30 text-white hover:bg-white/10 font-medium transition-all"
              >
                Ver precios
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

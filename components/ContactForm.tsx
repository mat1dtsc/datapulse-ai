"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
      {/* Contact info */}
      <div className="space-y-6">
        {[
          {
            icon: Mail,
            title: "Email",
            value: "hola@datapulse.ai",
          },
          {
            icon: Phone,
            title: "Teléfono",
            value: "+56 2 2345 6789",
          },
          {
            icon: MapPin,
            title: "Oficina",
            value: "Santiago, Chile",
          },
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center flex-shrink-0">
              <item.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{item.title}</p>
              <p className="text-white">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-2"
      >
        {submitted ? (
          <div className="text-center py-16 px-8 rounded-xl bg-slate-800/50 border border-white/5">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
              <Send className="h-7 w-7 text-green-400" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              Mensaje enviado
            </h3>
            <p className="text-slate-400">
              Gracias por tu interés. Te contactaremos en menos de 24 horas.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-6 p-8 rounded-xl bg-slate-800/50 border border-white/5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm text-slate-400 mb-1.5">
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="contact-company" className="block text-sm text-slate-400 mb-1.5">
                  Empresa
                </label>
                <input
                  id="contact-company"
                  type="text"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Nombre de tu empresa"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm text-slate-400 mb-1.5">
                Email corporativo
              </label>
              <input
                id="contact-email"
                type="email"
                required
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                placeholder="tu@empresa.com"
              />
            </div>

            <div>
              <label htmlFor="contact-interest" className="block text-sm text-slate-400 mb-1.5">
                ¿Qué agentes te interesan?
              </label>
              <select
                id="contact-interest"
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="">Selecciona una opción</option>
                <option value="ventas">Análisis de Ventas</option>
                <option value="dashboards">Dashboards Automáticos</option>
                <option value="competitiva">Inteligencia Competitiva</option>
                <option value="suite">Suite Completa</option>
                <option value="demo">Quiero una demo general</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm text-slate-400 mb-1.5">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-white/10 text-white placeholder-slate-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
                placeholder="Cuéntanos sobre tu proyecto y necesidades..."
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-medium transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              Enviar mensaje
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

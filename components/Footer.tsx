import Link from "next/link";
import { BrainCircuit } from "lucide-react";

const footerLinks = {
  Producto: [
    { label: "Agentes BI", href: "/agents" },
    { label: "Pricing", href: "/pricing" },
    { label: "Integraciones", href: "/agents" },
  ],
  Empresa: [
    { label: "Sobre nosotros", href: "/about" },
    { label: "Contacto", href: "/contact" },
  ],
  Legal: [
    { label: "Privacidad", href: "/privacy" },
    { label: "Términos", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="DataPulse AI - Inicio">
              <BrainCircuit className="h-7 w-7 text-blue-500" aria-hidden="true" />
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
                DataPulse AI
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Agentes de inteligencia comercial potenciados por IA para empresas
              que toman decisiones basadas en datos.
            </p>
          </div>

          <nav aria-label="Enlaces del pie de página" className="col-span-2 md:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold text-white mb-4">
                  {title}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-400 hover:text-slate-200 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} DataPulse AI. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

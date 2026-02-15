import {
  TrendingUp,
  DollarSign,
  Users,
  LayoutDashboard,
  FileText,
  Activity,
  Radar,
  Tag,
  Zap,
  Cable,
  Bell,
  Bot,
  LucideIcon,
} from "lucide-react";

export type AgentCategory =
  | "Análisis de Ventas"
  | "Dashboards Automáticos"
  | "Inteligencia Competitiva"
  | "Suite Avanzada";

export interface Agent {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: AgentCategory;
  icon: LucideIcon;
  features: string[];
  popular?: boolean;
}

export const agents: Agent[] = [
  {
    id: "sales-forecaster",
    name: "Sales Forecaster",
    description: "Predicción de ventas con IA y modelos predictivos avanzados.",
    longDescription:
      "Utiliza machine learning para predecir tus ventas futuras con alta precisión. Analiza patrones históricos, estacionalidad y variables externas para generar forecasts confiables.",
    price: 299,
    category: "Análisis de Ventas",
    icon: TrendingUp,
    features: [
      "Predicción a 30, 60 y 90 días",
      "Modelos de ML auto-ajustables",
      "Análisis de estacionalidad",
      "Alertas de desviación",
    ],
    popular: true,
  },
  {
    id: "revenue-analyzer",
    name: "Revenue Analyzer",
    description: "Análisis profundo de ingresos, márgenes y tendencias.",
    longDescription:
      "Desglosa tus ingresos por producto, región, canal y período. Identifica tendencias ocultas y oportunidades de crecimiento con análisis automatizado.",
    price: 249,
    category: "Análisis de Ventas",
    icon: DollarSign,
    features: [
      "Desglose multi-dimensional",
      "Análisis de márgenes",
      "Detección de tendencias",
      "Comparativas periodo a periodo",
    ],
  },
  {
    id: "customer-insights",
    name: "Customer Insights",
    description: "Segmentación avanzada y análisis de comportamiento de clientes.",
    longDescription:
      "Comprende a tus clientes como nunca antes. Segmentación automática, análisis de churn, lifetime value y patrones de compra impulsados por IA.",
    price: 349,
    category: "Análisis de Ventas",
    icon: Users,
    features: [
      "Segmentación automática",
      "Predicción de churn",
      "Customer Lifetime Value",
      "Patrones de compra",
    ],
    popular: true,
  },
  {
    id: "auto-dashboard",
    name: "Auto Dashboard",
    description: "Generación automática de dashboards interactivos.",
    longDescription:
      "Conecta tus datos y obtén dashboards profesionales en minutos. El agente analiza tu estructura de datos y genera visualizaciones optimizadas automáticamente.",
    price: 199,
    category: "Dashboards Automáticos",
    icon: LayoutDashboard,
    features: [
      "Dashboards auto-generados",
      "20+ tipos de gráficos",
      "Actualización en tiempo real",
      "Compartir con equipo",
    ],
  },
  {
    id: "report-generator",
    name: "Report Generator",
    description: "Reportes ejecutivos automatizados listos para presentar.",
    longDescription:
      "Genera reportes ejecutivos profesionales con un clic. Incluye narrativas automáticas, gráficos y recomendaciones basadas en tus datos.",
    price: 179,
    category: "Dashboards Automáticos",
    icon: FileText,
    features: [
      "Reportes en PDF y PPT",
      "Narrativas automáticas con IA",
      "Templates personalizables",
      "Programación de envíos",
    ],
  },
  {
    id: "kpi-tracker",
    name: "KPI Tracker",
    description: "Monitoreo de KPIs en tiempo real con alertas inteligentes.",
    longDescription:
      "Define tus KPIs clave y monitoréalos 24/7. Recibe alertas cuando hay desviaciones y obtén recomendaciones para volver al objetivo.",
    price: 229,
    category: "Dashboards Automáticos",
    icon: Activity,
    features: [
      "Monitoreo 24/7",
      "Alertas configurables",
      "Scorecards ejecutivos",
      "Histórico de KPIs",
    ],
  },
  {
    id: "market-scanner",
    name: "Market Scanner",
    description: "Monitoreo continuo del mercado y la competencia.",
    longDescription:
      "Mantente un paso adelante. Monitorea movimientos de la competencia, cambios en el mercado y oportunidades emergentes con inteligencia artificial.",
    price: 399,
    category: "Inteligencia Competitiva",
    icon: Radar,
    features: [
      "Monitoreo de competidores",
      "Análisis de mercado",
      "Alertas de movimientos",
      "Reportes semanales",
    ],
    popular: true,
  },
  {
    id: "price-monitor",
    name: "Price Monitor",
    description: "Seguimiento automático de precios de la competencia.",
    longDescription:
      "Rastrea los precios de tus competidores en tiempo real. Recibe alertas de cambios y obtén recomendaciones de pricing basadas en datos.",
    price: 279,
    category: "Inteligencia Competitiva",
    icon: Tag,
    features: [
      "Tracking de precios 24/7",
      "Alertas de cambios",
      "Análisis de elasticidad",
      "Recomendaciones de pricing",
    ],
  },
  {
    id: "trend-detector",
    name: "Trend Detector",
    description: "Detección temprana de tendencias de industria.",
    longDescription:
      "Identifica tendencias emergentes antes que tu competencia. Analiza datos de mercado, redes sociales y fuentes especializadas con IA avanzada.",
    price: 329,
    category: "Inteligencia Competitiva",
    icon: Zap,
    features: [
      "Detección temprana",
      "Análisis de redes sociales",
      "Reportes de tendencias",
      "Scoring de relevancia",
    ],
  },
  {
    id: "data-connector",
    name: "Data Connector",
    description: "Integración con 50+ fuentes de datos empresariales.",
    longDescription:
      "Conecta todas tus fuentes de datos en un solo lugar. Compatible con CRMs, ERPs, bases de datos, APIs y archivos. Setup en minutos.",
    price: 149,
    category: "Suite Avanzada",
    icon: Cable,
    features: [
      "50+ conectores nativos",
      "APIs personalizadas",
      "Sincronización automática",
      "Transformación de datos",
    ],
  },
  {
    id: "alert-engine",
    name: "Alert Engine",
    description: "Alertas inteligentes por anomalías y eventos críticos.",
    longDescription:
      "Nunca te pierdas un evento importante. Detecta anomalías en tus datos automáticamente y recibe alertas por email, Slack o SMS.",
    price: 199,
    category: "Suite Avanzada",
    icon: Bell,
    features: [
      "Detección de anomalías con IA",
      "Multi-canal (email, Slack, SMS)",
      "Reglas personalizables",
      "Escalamiento automático",
    ],
  },
  {
    id: "bi-copilot",
    name: "BI Copilot",
    description: "Asistente IA para consultas de datos en lenguaje natural.",
    longDescription:
      "Pregunta lo que quieras sobre tus datos en español. El BI Copilot traduce tus preguntas a consultas, analiza los resultados y te responde con insights accionables.",
    price: 449,
    category: "Suite Avanzada",
    icon: Bot,
    features: [
      "Consultas en lenguaje natural",
      "Respuestas con visualizaciones",
      "Historial de consultas",
      "Sugerencias proactivas",
    ],
    popular: true,
  },
];

export const categories: AgentCategory[] = [
  "Análisis de Ventas",
  "Dashboards Automáticos",
  "Inteligencia Competitiva",
  "Suite Avanzada",
];

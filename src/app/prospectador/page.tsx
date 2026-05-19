import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Settings, Phone, MessageSquare, Mail, Search } from "lucide-react";

type Oportunidad = {
  id: string;
  titulo: string;
  fuente: string;
  badge: { variant: "success" | "info" | "warning"; label: string };
  highlighted: boolean;
  filas: { label: string; valor: string; bold?: boolean }[];
  comment?: string;
  ctas: { primary: string; secondary: string };
};

const OPORTUNIDADES: Oportunidad[] = [
  {
    id: "trans-sureste",
    titulo: "Transportes Sureste · ruta GTO-McAllen",
    fuente: "Detectado vía WhatsApp grupo \"Transportistas Bajío MX\"",
    badge: { variant: "success", label: "−$80 USD/camión" },
    highlighted: true,
    filas: [
      { label: "Tarifa actual (Transportes Norte)", valor: "$850 USD/camión" },
      { label: "Cotización Transportes Sureste",    valor: "$770 USD/camión", bold: true },
      { label: "Capacidad disponible",              valor: "4 camiones/sem" },
      { label: "Referencias",                       valor: "2 productores verificados" },
    ],
    ctas: { primary: "Solicitar prueba", secondary: "Descartar" },
  },
  {
    id: "carton-gto",
    titulo: "Cartón Industrial GTO · caja 30 lb",
    fuente: "Detectado vía email blast a 12 proveedores",
    badge: { variant: "success", label: "−$0.18/caja" },
    highlighted: false,
    filas: [
      { label: "Precio actual (Empaques GTO)",   valor: "$3.05 USD/caja" },
      { label: "Cotización Cartón Industrial",   valor: "$2.87 USD/caja", bold: true },
      { label: "MOQ",                            valor: "5,000 unidades" },
      { label: "Lead time",                      valor: "10 días" },
    ],
    ctas: { primary: "Solicitar muestra", secondary: "Negociar volumen" },
  },
  {
    id: "etiq-bajio",
    titulo: "Etiquetas Bajío Print · clientes USA",
    fuente: "Detectado vía AI search de impresores GTO",
    badge: { variant: "info", label: "a evaluar" },
    highlighted: false,
    filas: [],
    comment: "Cotiza etiquetas adhesivas para Fresh Direct y Grubmarket a $0.05/etiqueta · actual Litográfica BIS $0.07. Posible ahorro $5,400 USD temporada.",
    ctas: { primary: "Pedir muestra física", secondary: "Mantener proveedor actual" },
  },
];

const CANALES = [
  { icon: MessageSquare, label: "WhatsApp", desc: "Grupos transportistas Bajío" },
  { icon: Mail,          label: "Email",    desc: "Blast a 12 proveedores semanal" },
  { icon: Phone,         label: "Twilio",   desc: "Llamadas automáticas" },
  { icon: Search,        label: "Scraping", desc: "Web + LinkedIn empresas GTO" },
];

export default function ProspectadorPage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Chatbot Prospectador 24/7"
          subtitle="Caso AI #17 · transversal · operación continua · busca activamente reducir costos transporte + empaque"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Settings size={16} />
          Configuración
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Cotizaciones activas" value="23" sub="esta semana" />
        <KpiCard variant="info" label="Proveedores rastreados" value="47" sub="transporte + empaque" />
        <KpiCard variant="success" label="Ahorro detectado" value="$8,420" sub="USD temporada YTD" />
        <KpiCard variant="warning" label="Oportunidades" value="3" sub="esperando tu validación" />
      </section>

      <div className="mb-5">
        <DataPanel title="🎯 Oportunidades detectadas · validación humana">
          <div className="p-5 space-y-4">
            {OPORTUNIDADES.map((op) => (
              <div
                key={op.id}
                className={`rounded-[var(--radius-md)] border-2 p-4 ${
                  op.highlighted
                    ? "border-[var(--color-success)] bg-[var(--color-success-bg)]/30"
                    : "border-[var(--color-border-light)] bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                  <div>
                    <strong className="text-[14px] text-[var(--color-text)]">{op.titulo}</strong>
                    <div className="text-[12px] text-[var(--color-text-secondary)] mt-0.5">
                      {op.fuente}
                    </div>
                  </div>
                  <Badge variant={op.badge.variant}>{op.badge.label}</Badge>
                </div>

                {op.filas.length > 0 && (
                  <table className="w-full text-[13px] mb-3">
                    <tbody>
                      {op.filas.map((f) => (
                        <tr key={f.label} className="border-b border-[var(--color-border-light)] last:border-b-0">
                          <td className="py-1.5 text-[var(--color-text-secondary)]">{f.label}</td>
                          <td className={`py-1.5 text-right font-tabular ${f.bold ? "font-semibold" : ""}`}>
                            {f.valor}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {op.comment && (
                  <p className="text-[13px] text-[var(--color-text)] mb-3">{op.comment}</p>
                )}

                <div className="flex gap-2 flex-wrap">
                  <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]">
                    {op.ctas.primary}
                  </button>
                  <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]">
                    {op.ctas.secondary}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <DataPanel title="📡 Canales activos">
          <div className="p-5 space-y-3">
            {CANALES.map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="flex items-start gap-3 text-[13px]">
                  <div className="w-9 h-9 rounded-[var(--radius-md)] bg-[var(--color-bg-info)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <div>
                    <div className="font-medium">{c.label}</div>
                    <div className="text-[12px] text-[var(--color-text-secondary)]">{c.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </DataPanel>

        <DataPanel title="⚙️ Reglas de operación">
          <table className="w-full text-[13px]">
            <tbody>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-4 py-2 text-[var(--color-text-secondary)]">Frecuencia</td>
                <td className="px-4 py-2">Solo prospecta NUEVOS (base no se re-cotiza durante temporada)</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-4 py-2 text-[var(--color-text-secondary)]">Umbral alerta</td>
                <td className="px-4 py-2 font-tabular">−5% precio actual o referencias verificables</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-4 py-2 text-[var(--color-text-secondary)]">Solo te notifica</td>
                <td className="px-4 py-2">Ofertas con potencial real · descarta lo irrelevante</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-4 py-2 text-[var(--color-text-secondary)]">Score calidad</td>
                <td className="px-4 py-2">Equipo PF sube score post-uso (cumplimiento, calidad, demoras)</td>
              </tr>
              <tr>
                <td className="px-4 py-2 text-[var(--color-text-secondary)]">Aprendizaje</td>
                <td className="px-4 py-2">Registra patrones temporales · mejor temporada vs commodity vs CNY</td>
              </tr>
            </tbody>
          </table>
        </DataPanel>
      </div>

      <Callout variant="info">
        <strong>Caso AI #17 al MVP:</strong> operación 24/7 · costo recurrente{" "}
        <span className="font-tabular">$30-60 USD/mes</span> (Twilio + Claude +
        scraping) · potencial ahorro{" "}
        <span className="font-tabular">$8-15K USD/temporada</span> solo en
        transporte y material.
      </Callout>
    </div>
  );
}

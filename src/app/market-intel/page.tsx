import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Truck, MessageSquare } from "lucide-react";

type FobRow = {
  cliente: string;
  plaza: string;
  precioPlaza: number;
  flete: number;
  costos: number;
  margen: number;
  fob: number;
  estado: "premium" | "justo" | "bajo" | "muy-bajo";
};

const FOB_BOK: FobRow[] = [
  { cliente: "Fresh Direct",  plaza: "NYC",       precioPlaza: 18.40, flete: 2.40, costos: 1.20, margen: 1.40, fob: 13.40, estado: "justo" },
  { cliente: "Trudeau",       plaza: "Toronto",   precioPlaza: 21.20, flete: 3.80, costos: 1.20, margen: 1.00, fob: 15.20, estado: "premium" },
  { cliente: "Grubmarket",    plaza: "LA",        precioPlaza: 17.30, flete: 2.80, costos: 0.80, margen: 0.80, fob: 12.90, estado: "justo" },
  { cliente: "YW Intl",       plaza: "Chicago",   precioPlaza: 17.80, flete: 3.20, costos: 0.80, margen: 0.70, fob: 13.10, estado: "justo" },
  { cliente: "Manley",        plaza: "Vancouver", precioPlaza: 17.20, flete: 3.50, costos: 0.50, margen: 0.60, fob: 12.60, estado: "bajo" },
  { cliente: "Green Leaf",    plaza: "LA",        precioPlaza: 16.40, flete: 2.80, costos: 0.80, margen: 0.60, fob: 12.20, estado: "bajo" },
  { cliente: "HJ Produce",    plaza: "LA",        precioPlaza: 15.40, flete: 2.80, costos: 0.80, margen: 0.40, fob: 11.40, estado: "muy-bajo" },
];

const ESTADO_MAP = {
  premium: { variant: "success" as const, label: "Premium" },
  justo: { variant: "success" as const, label: "Justo" },
  bajo: { variant: "warning" as const, label: "Bajo" },
  "muy-bajo": { variant: "danger" as const, label: "Muy bajo" },
};

type Tendencia = {
  producto: string;
  hace30: number;
  hace14: number;
  hace7: number;
  hoy: number;
};

const TENDENCIAS: Tendencia[] = [
  { producto: "Bok Choy",         hace30: 12.80, hace14: 12.95, hace7: 13.05, hoy: 13.20 },
  { producto: "Baby Bok Choy",    hace30: 16.20, hace14: 16.40, hace7: 16.60, hoy: 16.80 },
  { producto: "Shanghai Bok",     hace30: 12.40, hace14: 12.45, hace7: 12.50, hoy: 12.60 },
  { producto: "Napa",             hace30: 13.40, hace14: 13.50, hace7: 13.55, hoy: 13.60 },
  { producto: "Coliflor China",   hace30: 14.60, hace14: 14.40, hace7: 14.20, hoy: 14.10 },
  { producto: "Choy Mieu",        hace30: 13.10, hace14: 13.15, hace7: 13.20, hoy: 13.25 },
];

const fmtUsd = (n: number) => `$${n.toFixed(2)}`;
const fmtUsdNeg = (n: number) => `−$${n.toFixed(2)}`;
const pct = (a: number, b: number) => ((b - a) / a) * 100;

export default function MarketIntelPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Market Intelligence · FOB McAllen"
          subtitle="Bonus · Caso AI #15 · precios mercado consultados diariamente a clientes vía WhatsApp + voz"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Truck size={16} />
          Tabla fletes
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard variant="success" label="Clientes consultados hoy" value="7 / 7" sub="100% respuesta · sin escaladas" />
        <KpiCard label="Productos monitoreados" value="10" sub="Solo productos que cada cliente compra" />
        <KpiCard variant="warning" label="Anomalías detectadas" value="2" sub="HJ Produce y Green Leaf bajo mercado" />
        <KpiCard variant="info" label="Última actualización" value="10:42" sub="Refresh automático" />
      </section>

      <div className="mb-5">
        <DataPanel title="FOB McAllen equivalente · Bok Choy hoy 14-may">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Cliente · Plaza</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Precio plaza</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">− Flete</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">− Costos cliente</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">− Margen cliente</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">FOB McAllen</th>
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody>
                {FOB_BOK.map((r, i) => {
                  const meta = ESTADO_MAP[r.estado];
                  const isAlert = r.estado === "muy-bajo";
                  return (
                    <tr
                      key={r.cliente}
                      className={`${
                        isAlert
                          ? "bg-[var(--color-danger-bg)]"
                          : i % 2 === 0
                            ? "bg-white"
                            : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2">
                        <span className={`font-medium ${isAlert ? "text-[var(--color-danger)]" : ""}`}>{r.cliente}</span>
                        <span className="text-[11px] text-[var(--color-text-tertiary)]"> · {r.plaza}</span>
                      </td>
                      <td className="px-3 py-2 text-right font-tabular">{fmtUsd(r.precioPlaza)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsdNeg(r.flete)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsdNeg(r.costos)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsdNeg(r.margen)}</td>
                      <td className="px-3 py-2 text-right font-tabular font-semibold">
                        {fmtUsd(r.fob)}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <Badge variant={meta.variant}>{meta.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
        <Callout variant="warning">
          <strong>Anomalía detectada:</strong> HJ Produce paga{" "}
          <span className="font-tabular">$1.10 USD</span> bajo mercado LA
          promedio. Trudeau paga <span className="font-tabular">$1.20 USD</span>{" "}
          premium sobre mercado Toronto. Considerar acciones en próxima
          negociación 26-27.
        </Callout>
        <Callout variant="info">
          <span className="inline-flex items-center gap-1">
            <MessageSquare size={14} />
            <strong>Sentimiento mercado esta semana:</strong>
          </span>{" "}
          &ldquo;Demanda firme en NY&rdquo;, &ldquo;LA con sobreoferta
          menor&rdquo;, &ldquo;Toronto pidiendo más Baby Bok especialmente&rdquo;.
          Capturado de WhatsApp de 7 clientes consultados.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Tendencia precio FOB McAllen · últimos 30 días">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Hace 30 d</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Hace 14 d</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Hace 7 d</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Hoy</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Δ 30 d</th>
                </tr>
              </thead>
              <tbody>
                {TENDENCIAS.map((t, i) => {
                  const delta = pct(t.hace30, t.hoy);
                  const isUp = delta >= 0;
                  return (
                    <tr
                      key={t.producto}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 font-medium">{t.producto}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsd(t.hace30)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsd(t.hace14)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmtUsd(t.hace7)}</td>
                      <td className="px-3 py-2 text-right font-tabular font-semibold">{fmtUsd(t.hoy)}</td>
                      <td
                        className={`px-3 py-2 text-right font-tabular font-medium ${
                          isUp ? "text-[var(--color-success)]" : "text-[var(--color-danger)]"
                        }`}
                      >
                        {isUp ? "+" : "−"}
                        {Math.abs(delta).toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 text-[12px] text-[var(--color-text-secondary)]">
            Predicción 4 semanas: estable con leve alza en CNY 2027.
          </div>
        </DataPanel>
      </div>

      <Callout variant="success">
        El sistema entrevista 7 clientes diariamente vía WhatsApp + voz. AI
        transcribe, valida y registra precios. Cada lunes genera reporte
        ejecutivo con anomalías + sentimiento.
      </Callout>
    </div>
  );
}

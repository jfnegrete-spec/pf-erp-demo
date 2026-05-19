import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Edit3 } from "lucide-react";

type PnlRow = {
  concepto: string;
  usdCj: number;
  totalUsd: number;
  bold?: boolean;
  negative?: boolean;
  total?: boolean;
};

const DESCUENTOS_PF: PnlRow[] = [
  { concepto: "− Comisión PF 10%",                        usdCj: -1.34, totalUsd: -1548, negative: true },
  { concepto: "− Material empaque (caja + etiqueta)",     usdCj: -3.12, totalUsd: -3604, negative: true },
  { concepto: "− Enfriamiento maquila",                   usdCj: -1.00, totalUsd: -1155, negative: true },
  { concepto: "− Logística GTO-McAllen",                  usdCj: -2.66, totalUsd: -3072, negative: true },
  { concepto: "− Aduana MX + USA + fito + IS",            usdCj: -0.95, totalUsd: -1097, negative: true },
];

const COSTOS_PRODUCTOR: PnlRow[] = [
  { concepto: "Semilla (PETITE STAR · Takii)", usdCj: 0.85, totalUsd: 982 },
  { concepto: "Fertilización",                  usdCj: 0.62, totalUsd: 716 },
  { concepto: "Mano de obra",                   usdCj: 1.12, totalUsd: 1294 },
  { concepto: "Fumigación",                     usdCj: 0.42, totalUsd: 485 },
  { concepto: "Cosecha",                        usdCj: 0.48, totalUsd: 554 },
];

const fmtUsd = (n: number) => {
  const sign = n < 0 ? "−" : "";
  const abs = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
  return `${sign}$${abs}`;
};
const fmtUsdCj = (n: number) => {
  const sign = n < 0 ? "−" : "";
  return `${sign}$${Math.abs(n).toFixed(2)}`;
};

export default function CalculadoraPlPage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Calculadora P&L Productor · Lote sector 27-A"
          subtitle="Tier 2 · Caso AI #11 · Shanghai Mieu · JAV · auto-generada · recálculo automático con eventos"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Edit3 size={16} />
          Editar mis costos
        </button>
      </div>

      {/* Selector */}
      <div className="mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
            Productor
          </label>
          <select className="w-full px-3 py-2 text-[13px] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
            <option>JAV · La Escondida</option>
            <option>Daily Veggies · San Aparicio</option>
            <option>Daniel Zermeño · San Cristóbal</option>
          </select>
        </div>
        <div>
          <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
            Lote
          </label>
          <select className="w-full px-3 py-2 text-[13px] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
            <option>Sector 27-A · Shanghai Mieu</option>
            <option>Sector 18-1 · Coliflor China</option>
            <option>Sector 4 · Shanghai Mieu</option>
          </select>
        </div>
        <div>
          <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
            Cliente proyectado
          </label>
          <select className="w-full px-3 py-2 text-[13px] border border-[var(--color-border)] rounded-[var(--radius-sm)]">
            <option>Fresh Direct · NYC</option>
            <option>Grubmarket · LA</option>
            <option>YW International · Chicago</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <DataPanel title="Datos del lote">
          <table className="w-full text-[13px]">
            <tbody>
              {[
                { l: "Productor",                    v: <strong>JAV · La Escondida</strong> },
                { l: "Sector",                       v: "27-A" },
                { l: "Producto",                     v: "Shanghai Mieu (PETITE STAR)" },
                { l: "Superficie planeada",          v: "1.16 ha" },
                { l: "Superficie real",              v: "0.77 ha" },
                { l: "Fecha siembra",                v: "03-oct-2025" },
                { l: "Fecha cosecha teórica",        v: "12-nov-2025" },
                { l: "Rendimiento ficha técnica",    v: "1,500 cj/ha" },
                { l: "Cajas esperadas",              v: "1,155 cj" },
              ].map((row) => (
                <tr key={row.l} className="border-b border-[var(--color-border-light)] last:border-b-0">
                  <td className="px-4 py-2 text-[var(--color-text-secondary)]">{row.l}</td>
                  <td className="px-4 py-2 text-right font-tabular">{row.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </DataPanel>

        <div className="grid grid-cols-1 gap-4">
          <KpiCard
            variant="success"
            label="Margen estimado productor"
            value="+$3,840 USD"
            sub="$4,987 USD/ha · arriba del promedio"
          />
          <KpiCard
            variant="info"
            label="Tu margen vs promedio"
            value="+7%"
            sub="$4,987 vs $4,660 promedio otros productores"
          />
          <KpiCard
            label="Producer Score lote"
            value="92"
            sub="Top 1 · JAV mantiene ranking"
          />
        </div>
      </div>

      <div className="mb-5">
        <DataPanel title="Cálculo de P&L · transparencia total">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="bg-[var(--color-primary)] text-white">
                <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Concepto</th>
                <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">USD/cj</th>
                <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Total lote</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-3 py-2 font-semibold">Precio venta proyectado</td>
                <td className="px-3 py-2 text-right font-tabular font-semibold">$13.40</td>
                <td className="px-3 py-2 text-right font-tabular font-semibold">$15,477</td>
              </tr>

              <tr className="bg-[var(--color-bg-secondary)]">
                <td colSpan={3} className="px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-[var(--color-text-secondary)]">
                  Descuentos PF · pass-through detallados
                </td>
              </tr>
              {DESCUENTOS_PF.map((r) => (
                <tr key={r.concepto} className="border-b border-[var(--color-border-light)]">
                  <td className="px-3 py-2 text-[var(--color-text-secondary)]">{r.concepto}</td>
                  <td className="px-3 py-2 text-right font-tabular text-[var(--color-danger)]">{fmtUsdCj(r.usdCj)}</td>
                  <td className="px-3 py-2 text-right font-tabular text-[var(--color-danger)]">{fmtUsd(r.totalUsd)}</td>
                </tr>
              ))}
              <tr className="bg-[var(--color-bg-info)] border-y-2 border-[var(--color-primary)]">
                <td className="px-3 py-3 font-semibold text-[var(--color-primary)]">Precio neto productor</td>
                <td className="px-3 py-3 text-right font-tabular font-bold text-[var(--color-success)]">$4.33</td>
                <td className="px-3 py-3 text-right font-tabular font-bold text-[var(--color-success)]">$5,001</td>
              </tr>

              <tr className="bg-[var(--color-bg-secondary)]">
                <td colSpan={3} className="px-3 py-2 text-[11px] uppercase tracking-wider font-semibold text-[var(--color-text-secondary)]">
                  Costos productor · editable por ti
                </td>
              </tr>
              {COSTOS_PRODUCTOR.map((r) => (
                <tr key={r.concepto} className="border-b border-[var(--color-border-light)]">
                  <td className="px-3 py-2 text-[var(--color-text-secondary)]">{r.concepto}</td>
                  <td className="px-3 py-2 text-right font-tabular">{fmtUsdCj(r.usdCj)}</td>
                  <td className="px-3 py-2 text-right font-tabular">{fmtUsd(r.totalUsd)}</td>
                </tr>
              ))}

              <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)]">
                <td className="px-3 py-3 font-bold text-[var(--color-primary)]">Margen productor</td>
                <td className="px-3 py-3 text-right font-tabular font-bold text-[var(--color-success)]">$0.84</td>
                <td className="px-3 py-3 text-right font-tabular font-bold text-[var(--color-success)]">+$3,840</td>
              </tr>
            </tbody>
          </table>
        </DataPanel>
      </div>

      <div className="space-y-3">
        <Callout variant="success">
          <strong>Insight AI:</strong> Tu fumigación está 18% sobre baseline
          ficha técnica. Si optimizas a baseline ($0.36/cj), ganarías{" "}
          <span className="font-tabular">+$250 USD/ha</span> adicional este
          lote.
        </Callout>
        <Callout variant="info">
          <strong>Eventos recientes que modificaron este P&L:</strong> NDVI
          bajó 7% sem pasada (puede afectar rendimiento final), liquidación
          CAM-512 capturada (actualizó precio proyectado de $13.20 a $13.40),
          TC USD/MXN estable.
        </Callout>
      </div>
    </div>
  );
}

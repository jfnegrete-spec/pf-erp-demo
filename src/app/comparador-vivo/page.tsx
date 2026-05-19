import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { RefreshCw } from "lucide-react";

type CompRow = {
  producto: string;
  aPrecio: number;
  aCajas: number;
  bPrecio: number;
  bCajas: number;
};

const COMPARATIVO: CompRow[] = [
  { producto: "Bok Choy",          aPrecio: 13.40, aCajas: 2420, bPrecio: 12.90, bCajas: 1840 },
  { producto: "Baby Bok Choy",     aPrecio: 16.80, aCajas: 1200, bPrecio: 16.20, bCajas: 480 },
  { producto: "Shanghai Bok Choy", aPrecio: 13.10, aCajas: 680,  bPrecio: 13.40, bCajas: 920 },
  { producto: "Napa",              aPrecio: 13.80, aCajas: 220,  bPrecio: 13.20, bCajas: 340 },
  { producto: "Choy Mieu",         aPrecio: 14.20, aCajas: 180,  bPrecio: 13.80, bCajas: 220 },
];

type SpreadRow = {
  cliente: string;
  zona: string;
  mercado: number;
  liquidacion: number;
};

const SPREADS: SpreadRow[] = [
  { cliente: "Fresh Direct",     zona: "NYC",       mercado: 13.50, liquidacion: 13.40 },
  { cliente: "Trudeau",          zona: "Toronto",   mercado: 14.00, liquidacion: 15.20 },
  { cliente: "Grubmarket",       zona: "LA",        mercado: 12.50, liquidacion: 12.90 },
  { cliente: "YW International", zona: "Chicago",   mercado: 13.00, liquidacion: 13.10 },
  { cliente: "Manley",           zona: "Vancouver", mercado: 12.90, liquidacion: 12.60 },
  { cliente: "Green Leaf",       zona: "LA",        mercado: 12.50, liquidacion: 12.20 },
  { cliente: "HJ Produce",       zona: "LA",        mercado: 12.50, liquidacion: 11.40 },
];

function spreadVerdict(s: number): { variant: "success" | "warning" | "danger"; label: string; rowBg?: string } {
  if (s >= 0.5) return { variant: "success", label: "Paga más" };
  if (s >= -0.2) return { variant: "success", label: "Justo" };
  if (s >= -0.5) return { variant: "warning", label: "Paga menos", rowBg: "bg-[var(--color-warning-bg)]" };
  return { variant: "danger", label: "Muy bajo", rowBg: "bg-[var(--color-danger-bg)]" };
}

const fmt = (n: number) => `$${n.toFixed(2)}`;
const fmtSpread = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}$${Math.abs(n).toFixed(2)}`;

const totA_pond = COMPARATIVO.reduce((s, r) => s + r.aPrecio * r.aCajas, 0);
const totA_cj = COMPARATIVO.reduce((s, r) => s + r.aCajas, 0);
const totB_pond = COMPARATIVO.reduce((s, r) => s + r.bPrecio * r.bCajas, 0);
const totB_cj = COMPARATIVO.reduce((s, r) => s + r.bCajas, 0);
const promA = totA_pond / totA_cj;
const promB = totB_pond / totB_cj;

export default function ComparadorVivoPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Comparador de Clientes en Vivo"
          subtitle="Caso AI #18 · Analytics A2 · selecciona 2 clientes y comparativo automático · ranking por producto"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <RefreshCw size={16} />
          Cambiar selección
        </button>
      </div>

      <div className="mb-5">
        <DataPanel title="Comparador interactivo · Fresh Direct vs Grubmarket">
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-info)] mb-1">
                Cliente A
              </label>
              <select className="w-full px-3 py-2 text-[13px] border-2 border-[var(--color-info)] rounded-[var(--radius-sm)]">
                <option>Fresh Direct · Nueva York</option>
                <option>Trudeau · Toronto</option>
                <option>YW International · Chicago</option>
                <option>Grubmarket · LA</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-warning)] mb-1">
                Cliente B
              </label>
              <select className="w-full px-3 py-2 text-[13px] border-2 border-[var(--color-warning)] rounded-[var(--radius-sm)]">
                <option>Grubmarket · Los Angeles</option>
                <option>Green Leaf · LA</option>
                <option>Manley · Vancouver</option>
                <option>HJ Produce · LA</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider text-[#bfd7e8]">Fresh Direct</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider text-[#fce0b8]">Grubmarket</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Δ Precio</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Quién gana</th>
                </tr>
              </thead>
              <tbody>
                {COMPARATIVO.map((r, i) => {
                  const delta = r.aPrecio - r.bPrecio;
                  const gana = delta > 0 ? "Fresh Direct" : delta < 0 ? "Grubmarket" : "Empate";
                  const variant: "info" | "warning" | "success" = delta > 0 ? "info" : delta < 0 ? "warning" : "success";
                  return (
                    <tr
                      key={r.producto}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 font-medium">{r.producto}</td>
                      <td className="px-3 py-2 text-right font-tabular">
                        {fmt(r.aPrecio)} · {r.aCajas.toLocaleString("en-US")} cj
                      </td>
                      <td className="px-3 py-2 text-right font-tabular">
                        {fmt(r.bPrecio)} · {r.bCajas.toLocaleString("en-US")} cj
                      </td>
                      <td className="px-3 py-2 text-right">
                        <Badge variant={variant}>{fmtSpread(delta)}</Badge>
                      </td>
                      <td className="px-3 py-2 text-[var(--color-text-secondary)]">{gana}</td>
                    </tr>
                  );
                })}
                <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)] font-semibold">
                  <td className="px-3 py-3 text-[var(--color-primary)]">Promedio ponderado</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">
                    {fmt(promA)} · {totA_cj.toLocaleString("en-US")} cj
                  </td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">
                    {fmt(promB)} · {totB_cj.toLocaleString("en-US")} cj
                  </td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">
                    {fmtSpread(promA - promB)}
                  </td>
                  <td className="px-3 py-3 text-[var(--color-primary)]">FD +{(((promA - promB) / promB) * 100).toFixed(0)}% margen</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <Callout variant="info">
          <strong>💡 Insight zonas geográficas:</strong> Fresh Direct (NYC) paga
          premium en 4/5 productos vs Grubmarket (LA). Mercado NYC más exigente
          y dispuesto a pagar. Sin embargo Grubmarket es más fuerte en Shanghai
          Bok Choy (variedad china), posiblemente por base de clientes asiáticos
          en LA.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Precio mercado vs precio liquidación · spread por cliente">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Lo que reporta Market Intelligence vs lo que cliente realmente paga
            en liquidación.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Cliente · zona</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Mercado FOB</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Liquidación real</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Spread</th>
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider">Veredicto</th>
                </tr>
              </thead>
              <tbody>
                {SPREADS.map((r, i) => {
                  const spread = r.liquidacion - r.mercado;
                  const v = spreadVerdict(spread);
                  return (
                    <tr
                      key={r.cliente}
                      className={`${
                        v.rowBg ?? (i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]")
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2">
                        <span className="font-medium">{r.cliente}</span>
                        <span className="text-[11px] text-[var(--color-text-tertiary)]"> · {r.zona}</span>
                      </td>
                      <td className="px-3 py-2 text-right font-tabular">{fmt(r.mercado)}</td>
                      <td className="px-3 py-2 text-right font-tabular">{fmt(r.liquidacion)}</td>
                      <td className="px-3 py-2 text-right">
                        <Badge variant={v.variant}>{fmtSpread(spread)}</Badge>
                      </td>
                      <td className="px-3 py-2 text-center">
                        <Badge variant={v.variant}>{v.label}</Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <Callout variant="warning">
        <strong>Insight AI:</strong> HJ Produce paga{" "}
        <span className="font-tabular">$1.10 USD/cj</span> por debajo del
        mercado LA (donde Grubmarket y Green Leaf operan). Cuestionar relación
        · si no aumenta precio próxima temporada → reconsiderar volumen
        asignado. Trudeau es tu cliente premium con{" "}
        <span className="font-tabular">+$1.20 USD/cj</span> sobre mercado
        Toronto · invertir en relación.
      </Callout>
    </div>
  );
}

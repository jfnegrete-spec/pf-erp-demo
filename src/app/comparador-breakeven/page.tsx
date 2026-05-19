import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Settings } from "lucide-react";

type BRow = {
  producto: string;
  precioA: number;
  precioB: number;
  breakeven: number;
  netoA: number;
  netoB: number;
};

const ROWS: BRow[] = [
  { producto: "Bok Choy",          precioA: 13.40, precioB: 11.40, breakeven: 3.85, netoA: 4.40, netoB: 3.92 },
  { producto: "Baby Bok Choy",     precioA: 16.80, precioB: 14.80, breakeven: 5.40, netoA: 5.92, netoB: 4.95 },
  { producto: "Shanghai Bok Choy", precioA: 13.10, precioB: 12.20, breakeven: 4.10, netoA: 4.14, netoB: 3.81 },
  { producto: "Napa",              precioA: 13.80, precioB: 11.80, breakeven: 4.80, netoA: 4.95, netoB: 3.79 },
  { producto: "Choy Mieu",         precioA: 14.20, precioB: 12.90, breakeven: 4.30, netoA: 4.79, netoB: 4.36 },
  { producto: "Coliflor China",    precioA: 14.20, precioB: 12.40, breakeven: 5.20, netoA: 5.18, netoB: 4.06 },
];

const fmt = (n: number) => `$${n.toFixed(2)}`;

function colorClass(neto: number, be: number) {
  if (neto >= be + 0.20) return "text-[var(--color-success)] font-semibold";
  if (neto >= be) return "text-[var(--color-warning)] font-semibold";
  return "text-[var(--color-danger)] font-semibold";
}

function verdict(netoA: number, netoB: number, be: number): { label: string; variant: "info" | "warning" | "danger"; rowBg?: string } {
  const aLoss = netoA < be;
  const bLoss = netoB < be;
  if (bLoss && !aLoss) return { label: "HJ pierde", variant: "danger", rowBg: "bg-[var(--color-danger-bg)]" };
  if (aLoss && !bLoss) return { label: "FD pierde", variant: "danger", rowBg: "bg-[var(--color-danger-bg)]" };
  if (aLoss && bLoss) return { label: "Ambos pierden", variant: "danger", rowBg: "bg-[var(--color-danger-bg)]" };
  if (netoA - netoB > 0.20) return { label: "FD mejor", variant: "info" };
  return { label: "Similar", variant: "info" };
}

export default function ComparadorBreakevenPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Comparador con Breakeven Productor"
          subtitle="Caso AI #18 · Analytics A3 · detecta cuándo cliente paga por debajo del costo del productor"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Settings size={16} />
          Configurar alertas
        </button>
      </div>

      <div className="mb-5">
        <Callout variant="info">
          <strong>Cálculo breakeven productor:</strong> precio venta cliente −
          todos los descuentos PF (comisión + material + enfriamiento +
          logística + aduana) = precio neto productor. Si precio neto productor
          &lt; costo real (ficha técnica + ajustes), el productor pierde
          dinero.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Comparador interactivo · Fresh Direct vs HJ Produce">
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-info)] mb-1">
                Cliente A
              </label>
              <select className="w-full px-3 py-2 text-[13px] border-2 border-[var(--color-info)] rounded-[var(--radius-sm)]">
                <option>Fresh Direct · Nueva York</option>
                <option>Trudeau · Toronto</option>
                <option>Grubmarket · LA</option>
              </select>
            </div>
            <div>
              <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-danger)] mb-1">
                Cliente B
              </label>
              <select className="w-full px-3 py-2 text-[13px] border-2 border-[var(--color-danger)] rounded-[var(--radius-sm)]">
                <option>HJ Produce · Los Angeles</option>
                <option>Green Leaf · LA</option>
                <option>Manley · Vancouver</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[12.5px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider text-[#bfd7e8]">Fresh Direct</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider text-[#fce0b8]">HJ Produce</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Breakeven prod</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Neto prod A</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Neto prod B</th>
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider">Veredicto</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r, i) => {
                  const v = verdict(r.netoA, r.netoB, r.breakeven);
                  return (
                    <tr
                      key={r.producto}
                      className={`${
                        v.rowBg ?? (i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]")
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 font-medium">{r.producto}</td>
                      <td className="px-3 py-2 text-right font-tabular">{fmt(r.precioA)}</td>
                      <td className="px-3 py-2 text-right font-tabular">{fmt(r.precioB)}</td>
                      <td className="px-3 py-2 text-right font-tabular text-[var(--color-text-secondary)]">{fmt(r.breakeven)}</td>
                      <td className={`px-3 py-2 text-right font-tabular ${colorClass(r.netoA, r.breakeven)}`}>{fmt(r.netoA)}</td>
                      <td className={`px-3 py-2 text-right font-tabular ${colorClass(r.netoB, r.breakeven)}`}>{fmt(r.netoB)}</td>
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

      <div className="mb-5">
        <Callout variant="danger">
          <strong>⚠️ Alerta:</strong> 4 casos donde el productor pierde dinero
          con HJ Produce: Baby Bok Choy, Shanghai Bok, Napa, Coliflor China. El
          productor termina absorbiendo el déficit. Acciones sugeridas:
          renegociar precio con cliente, asignar productor con menor costo a
          este cliente, o reducir volumen comprometido.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Cálculo de precio neto productor · ejemplo Bok Choy con Fresh Direct">
          <table className="w-full text-[13px]">
            <tbody>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">Precio venta cliente</td>
                <td className="px-5 py-2 text-right font-tabular font-semibold">$13.40 USD/cj</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">− Comisión PF 10%</td>
                <td className="px-5 py-2 text-right font-tabular text-[var(--color-danger)]">−$1.34</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">− Material empaque</td>
                <td className="px-5 py-2 text-right font-tabular text-[var(--color-danger)]">−$3.05</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">− Enfriamiento maquila</td>
                <td className="px-5 py-2 text-right font-tabular text-[var(--color-danger)]">−$1.00</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">− Logística GTO-McAllen</td>
                <td className="px-5 py-2 text-right font-tabular text-[var(--color-danger)]">−$2.66</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">− Aduana + fito + IS</td>
                <td className="px-5 py-2 text-right font-tabular text-[var(--color-danger)]">−$0.95</td>
              </tr>
              <tr className="bg-[var(--color-bg-info)] border-y-2 border-[var(--color-primary)]">
                <td className="px-5 py-3 font-semibold text-[var(--color-primary)]">Precio neto productor</td>
                <td className="px-5 py-3 text-right font-tabular font-bold text-[var(--color-success)]">$4.40 USD/cj</td>
              </tr>
              <tr className="border-b border-[var(--color-border-light)]">
                <td className="px-5 py-2 text-[var(--color-text-secondary)]">Costo real productor (ficha técnica)</td>
                <td className="px-5 py-2 text-right font-tabular">$3.85 USD/cj</td>
              </tr>
              <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)]">
                <td className="px-5 py-3 font-semibold text-[var(--color-primary)]">Utilidad productor</td>
                <td className="px-5 py-3 text-right font-tabular font-bold text-[var(--color-success)]">+$0.55 USD/cj</td>
              </tr>
            </tbody>
          </table>
        </DataPanel>
      </div>

      <Callout variant="info">
        <strong>Por qué este análisis es crítico:</strong> tu modelo es 100%
        comisión pass-through. Si un cliente paga tan poco que el productor
        pierde, eventualmente el productor se va con la competencia. Detectar
        estos casos te permite renegociar precio con cliente, ajustar mix de
        clientes asignado a cada productor, o anticipar conflictos antes de
        que el productor reclame.
      </Callout>
    </div>
  );
}

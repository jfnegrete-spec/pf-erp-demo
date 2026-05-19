import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { ArrowRight } from "lucide-react";

type FilaDemanda = {
  producto: string;
  demanda: number;
  buffer: number;
  rendCjHa: number;
  ha: number;
  precioUsd: number;
};

const FILAS: FilaDemanda[] = [
  { producto: "Bok Choy", demanda: 30200, buffer: 33220, rendCjHa: 1200, ha: 27.7, precioUsd: 13.00 },
  { producto: "Baby Bok Choy", demanda: 12100, buffer: 13310, rendCjHa: 1400, ha: 9.5, precioUsd: 16.50 },
  { producto: "Shanghai Bok Choy", demanda: 12000, buffer: 13200, rendCjHa: 1500, ha: 8.8, precioUsd: 13.20 },
  { producto: "Napa", demanda: 5500, buffer: 6050, rendCjHa: 950, ha: 6.4, precioUsd: 13.50 },
  { producto: "Coliflor China", demanda: 3900, buffer: 4290, rendCjHa: 650, ha: 6.6, precioUsd: 15.00 },
  { producto: "Choy Mieu", demanda: 2800, buffer: 3080, rendCjHa: 1100, ha: 2.8, precioUsd: 14.00 },
  { producto: "Celtuce", demanda: 1100, buffer: 1210, rendCjHa: 450, ha: 2.7, precioUsd: 15.00 },
  { producto: "Flat Cabbage", demanda: 600, buffer: 660, rendCjHa: 800, ha: 0.8, precioUsd: 13.50 },
  { producto: "Snow Pea Tips", demanda: 200, buffer: 220, rendCjHa: 350, ha: 0.6, precioUsd: 18.00 },
  { producto: "Otros (Big Bok, Baby Napa)", demanda: 2000, buffer: 2200, rendCjHa: 1000, ha: 2.2, precioUsd: 14.00 },
];

const fmtNum = (n: number) => n.toLocaleString("en-US");
const fmtPrice = (n: number) => `$${n.toFixed(2)}`;

export default function ProgramaClientesPage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Planeación ventas 26-27"
          subtitle="Pre-temporada agosto 2026 · negociación con 7 clientes · matriz cliente × producto × semana"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          Generar contratos
          <ArrowRight size={16} />
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Demanda total" value="68,400" sub="cajas comprometidas" />
        <KpiCard variant="info" label="+ Buffer 10%" value="75,240" sub="a contratar productores" />
        <KpiCard label="Hectáreas totales" value="68 ha" sub="a programar con productores" />
        <KpiCard variant="success" label="Ingreso bruto estimado" value="$1.02M" sub="USD temporada · +12% vs 25-26" />
      </section>

      <div className="mb-5">
        <DataPanel title="Demanda × hectáreas equivalentes · por producto">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Ha equivalentes = Demanda con buffer / Rendimiento promedio cj/ha
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Demanda</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">+10% buffer</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Rendim cj/ha</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Ha equivalentes</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Precio ref USD</th>
                </tr>
              </thead>
              <tbody>
                {FILAS.map((f, i) => (
                  <tr
                    key={f.producto}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-medium">{f.producto}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(f.demanda)}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(f.buffer)}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(f.rendCjHa)}</td>
                    <td className="px-3 py-2 text-right font-tabular font-semibold">{f.ha} ha</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtPrice(f.precioUsd)}</td>
                  </tr>
                ))}
                <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)] font-semibold">
                  <td className="px-3 py-3 text-[var(--color-primary)]">Total</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">68,400</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">75,240</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">prom 1,107</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">68 ha</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">prom $13.70</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Distribución estacional · cajas por semana">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Selector permite ver todos los productos juntos o uno individual.
            Pico CNY semana 12-14 (febrero).
          </div>
          <div className="px-5 pb-5">
            <div className="relative h-[260px] rounded-[var(--radius-md)] bg-gradient-to-b from-[var(--color-bg-info)] to-white p-5 overflow-hidden">
              <div className="absolute top-3 left-4 text-[11px] text-[var(--color-text-secondary)]">
                Cajas/semana
              </div>
              <svg
                viewBox="0 0 700 200"
                preserveAspectRatio="none"
                className="w-full h-[200px]"
              >
                <text x="290" y="22" fontSize="11" fill="var(--color-danger)">
                  Pico CNY · sem 12-14
                </text>
                <polyline
                  points="0,170 25,160 50,150 75,140 100,130 125,120 150,110 175,100 200,90 225,80 250,65 275,40 300,30 325,40 350,55 375,72 400,85 425,95 450,105 475,115 500,125 525,135 550,145 575,152 600,158 625,164 650,168 700,172"
                  fill="none"
                  stroke="var(--color-primary)"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="flex justify-between text-[10px] text-[var(--color-text-secondary)] -mt-2">
                <span>S1 (nov)</span>
                <span>S6 (dic)</span>
                <span>S12 (ene)</span>
                <span>S14 (CNY)</span>
                <span>S20 (mar)</span>
                <span>S30 (may)</span>
              </div>
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="space-y-3">
        <Callout variant="success">
          <strong>AI sugiere precios referencia:</strong> Bok Choy{" "}
          <span className="font-tabular">$13.00 USD/cj</span> (CNY $14.50) · Baby
          Bok <span className="font-tabular">$16.50</span> (CNY $18) · Shanghai{" "}
          <span className="font-tabular">$13.20</span> (CNY $15) · Napa{" "}
          <span className="font-tabular">$13.50</span> (CNY $16). Comparado con
          temporada anterior +3-5% por demanda fuerte detectada en Market
          Intelligence.
        </Callout>
        <Callout variant="warning">
          <strong>Alertas pre-temporada:</strong> Manley pidió +40% en Otros
          (Big Bok, Baby Napa) · YW International +30% Shanghai (necesitas
          productor con sembradora) · Coliflor China 3,900 cj vs capacidad
          histórica 4,200 cj (sin holgura · agregar productor).
        </Callout>
      </div>
    </div>
  );
}

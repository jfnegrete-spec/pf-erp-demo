import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { FileCheck } from "lucide-react";

type SkuMaterial = {
  sku: string;
  descripcion: string;
  ola1: number;
  ola2: number;
  ola3: number;
};

const SKUS: SkuMaterial[] = [
  { sku: "CAJA-30LB-A", descripcion: "Caja 30 lb (Bok Choy)",         ola1: 12000, ola2: 16000, ola3: 8000 },
  { sku: "CAJA-25LB-A", descripcion: "Caja 25 lb (Baby Bok)",         ola1: 6000,  ola2: 8000,  ola3: 4000 },
  { sku: "CAJA-40LB-A", descripcion: "Caja 40 lb (Napa/Coliflor)",    ola1: 3000,  ola2: 4000,  ola3: 2000 },
  { sku: "DIVIS-A",     descripcion: "Divisor interno",               ola1: 25000, ola2: 35000, ola3: 15000 },
  { sku: "BOLSA-PERF",  descripcion: "Bolsa polietileno perforada",   ola1: 30000, ola2: 40000, ola3: 20000 },
  { sku: "FILM-STR",    descripcion: "Film stretch (rollos)",         ola1: 30,    ola2: 40,    ola3: 25 },
  { sku: "ETIQ-FD",     descripcion: "Etiqueta Fresh Direct",         ola1: 6000,  ola2: 8000,  ola3: 4000 },
  { sku: "ETIQ-GM",     descripcion: "Etiqueta Grubmarket",           ola1: 4000,  ola2: 5500,  ola3: 3000 },
  { sku: "ETIQ-TD",     descripcion: "Etiqueta Trudeau",              ola1: 2500,  ola2: 3500,  ola3: 1800 },
  { sku: "ETIQ-MX",     descripcion: "Etiqueta mix clientes",         ola1: 10000, ola2: 13000, ola3: 7000 },
  { sku: "ETIQ-FDA",    descripcion: "Etiqueta FDA + MID",            ola1: 25000, ola2: 32000, ola3: 16000 },
];

const fmtNum = (n: number) => n.toLocaleString("en-US");

export default function PlanMaterialPage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Plan Material Empaque · 3 olas"
          subtitle="Pre-temporada · escalonado según proyección cosecha · evita sobrestock + cubre demanda"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <FileCheck size={16} />
          Emitir OCs ola 1
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total SKUs" value="22" sub="4 proveedores" />
        <KpiCard variant="info" label="Inversión total" value="$182K USD" sub="Habilitación productores" />
        <KpiCard variant="success" label="Ola 1 (septiembre)" value="35%" sub="$64K · inicio temporada" />
        <KpiCard variant="warning" label="Ola 3 (enero)" value="15%" sub="$27K · cierre temporada" />
      </section>

      <div className="mb-5">
        <DataPanel title="Plan compras escalonado · principales SKUs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">SKU</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Descripción</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Ola 1 sep</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Ola 2 nov</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Ola 3 ene</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Total temp</th>
                </tr>
              </thead>
              <tbody>
                {SKUS.map((s, i) => (
                  <tr
                    key={s.sku}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-mono text-[12px] font-semibold">{s.sku}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{s.descripcion}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(s.ola1)}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(s.ola2)}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(s.ola3)}</td>
                    <td className="px-3 py-2 text-right font-tabular font-semibold">
                      {fmtNum(s.ola1 + s.ola2 + s.ola3)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        <Callout variant="success">
          <strong>Ola 1 · septiembre:</strong> 35% del total. Inicia operación
          con primeras cosechas Plantisano, Daily Veggies (Bok temprano). Lead
          time 10 días.
        </Callout>
        <Callout variant="info">
          <strong>Ola 2 · noviembre:</strong> 50% del total. Cubre pico
          operativo (CNY enero-febrero). Lead time 10 días.
        </Callout>
        <Callout variant="warning">
          <strong>Ola 3 · enero:</strong> 15% del total. Cierre temporada.
          Ajustes según consumo real ola 1-2.
        </Callout>
      </div>

      <Callout variant="success">
        <strong>AI ajusta automáticamente:</strong> Si proyección cosecha
        sube/baja &gt;10% durante temporada, AI recalcula olas 2 y 3 antes de
        emisión. Evita sobrestock al final temporada.
      </Callout>
    </div>
  );
}

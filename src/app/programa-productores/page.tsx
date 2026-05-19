import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Send, ArrowRight } from "lucide-react";

type ProgramaProductor = {
  id?: string; // slug si tiene sub-página
  productor: string;
  posturas: number;
  haTotal: number;
  productos: string;
  cajas: number;
  estado: "ok" | "piloto";
  highlight?: boolean;
};

const PROGRAMAS: ProgramaProductor[] = [
  { id: "jav", productor: "JAV", posturas: 38, haTotal: 12.0, productos: "Shanghai Mieu · Choy Mieu · Coliflor", cajas: 15200, estado: "ok" },
  { productor: "Plantisano", posturas: 28, haTotal: 10.0, productos: "Coliflor China · Shanghai · Choy Mieu", cajas: 9800, estado: "ok" },
  { productor: "Daily Veggies (E.Hernández)", posturas: 32, haTotal: 9.0, productos: "Baby Bok · Shanghai Bok · Coliflor · Flat Cabbage", cajas: 12400, estado: "ok" },
  { productor: "MAFE (M.Rivas)", posturas: 26, haTotal: 8.0, productos: "Big Bok · Napa · Celtuce · Coliflor", cajas: 8800, estado: "ok" },
  { productor: "Daniel Zermeño Fox", posturas: 24, haTotal: 8.0, productos: "Big Bok · Napa · Baby Napa · Celtuce", cajas: 7800, estado: "ok" },
  { productor: "A.Jimenez / Agrijiusa", posturas: 22, haTotal: 7.0, productos: "Baby Napa · Celtuce · Big Bok · Napa", cajas: 6800, estado: "ok" },
  { productor: "Rufino", posturas: 18, haTotal: 5.0, productos: "Baby Bok · Shanghai Bok (cierre temp)", cajas: 5800, estado: "ok" },
  { productor: "Ing. Julio", posturas: 10, haTotal: 3.0, productos: "Napa · Big Bok", cajas: 2800, estado: "ok" },
  { productor: "Alvaro Manzano", posturas: 10, haTotal: 2.5, productos: "Coliflor China (10 posturas semanales)", cajas: 1600, estado: "ok" },
  { productor: "Fernando García (nuevo)", posturas: 14, haTotal: 0.5, productos: "Snow Pea Tips · siembras semanales", cajas: 180, estado: "piloto", highlight: true },
  { productor: "3 productores más", posturas: 25, haTotal: 3.0, productos: "Mix complementario", cajas: 3300, estado: "ok" },
];

const fmtNum = (n: number) => n.toLocaleString("en-US");

export default function ProgramaProductoresPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Programa de Productores · AI genera 12 programas"
          subtitle="Pre-temporada · Caso AI · resultado calculado en 8 segundos · revisar antes de enviar"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Send size={16} />
          Enviar a productores
          <ArrowRight size={16} />
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard variant="success" label="Programas generados" value="12" sub="en 8 segundos" />
        <KpiCard label="Posturas escalonadas" value="247" sub="30 semanas de flujo continuo" />
        <KpiCard label="Hectáreas totales" value="68" sub="100% capacidad asignada" />
        <KpiCard variant="info" label="Cajas proyectadas" value="74,480" sub="vs 75,240 demanda · gap 760" />
      </section>

      <div className="mb-5">
        <Callout variant="success">
          <strong>Generación completada:</strong>{" "}
          <span className="font-tabular">75,240 cajas</span> distribuidas en 68
          ha · <span className="font-tabular">247 posturas</span> escalonadas ·
          30 semanas de flujo continuo · cobertura demanda 100%.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Resumen por productor · click para ver programa completo">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productor</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Posturas</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Ha total</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productos generados</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Cajas proyectadas</th>
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMAS.map((p, i) => (
                  <tr
                    key={p.productor}
                    className={`${
                      p.highlight
                        ? "bg-[var(--color-bg-info)]"
                        : i % 2 === 0
                          ? "bg-white"
                          : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-semibold">
                      {p.id ? (
                        <Link
                          href={`/programa-productores/${p.id}`}
                          className="text-[var(--color-primary)] hover:underline inline-flex items-center gap-1"
                        >
                          {p.productor}
                          <ArrowRight size={12} />
                        </Link>
                      ) : (
                        p.productor
                      )}
                    </td>
                    <td className="px-3 py-2 text-right font-tabular">{p.posturas}</td>
                    <td className="px-3 py-2 text-right font-tabular">{p.haTotal.toFixed(1)}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.productos}</td>
                    <td className="px-3 py-2 text-right font-tabular">{fmtNum(p.cajas)}</td>
                    <td className="px-3 py-2 text-center">
                      <Badge variant={p.estado === "piloto" ? "info" : "success"}>
                        {p.estado === "piloto" ? "piloto" : "✓"}
                      </Badge>
                    </td>
                  </tr>
                ))}
                <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)] font-semibold">
                  <td className="px-3 py-3 text-[var(--color-primary)]">Total generado</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">247</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">68.0</td>
                  <td className="px-3 py-3 text-[var(--color-text-secondary)]">—</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">74,480</td>
                  <td className="px-3 py-3 text-center text-[var(--color-text-secondary)]">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="space-y-3">
        <Callout variant="warning">
          <strong>Gap detectado:</strong>{" "}
          <span className="font-tabular">74,480</span> generadas vs{" "}
          <span className="font-tabular">75,240</span> requeridas. Faltan{" "}
          <span className="font-tabular">760 cj</span>. Sugerencia AI: aumentar
          1 ha a JAV (capacidad disponible) o agregar productor #13 dormido
          para Shanghai Bok Choy.
        </Callout>
        <Callout variant="info">
          <strong>Decisiones AI explicadas:</strong> JAV recibe Shanghai Mieu
          por experiencia 3 temporadas (Score 92) · Coliflor distribuida en 3
          productores (Plantisano, JAV, Alvaro Manzano) para diversificar
          riesgo · Baby Bok concentrado en Daily Veggies por mejor histórico
          (Score 86) · Snow Pea Tips solo a Fernando García para no contaminar
          producción establecida.
        </Callout>
      </div>
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { FileCheck } from "lucide-react";

type EstadoOc = "urgente" | "proximo" | "programado";

type OcSemilla = {
  variedad: string;
  proveedor: string;
  cantidad: string;
  siembra: string;
  leadDias: number;
  emision: string;
  estado: EstadoOc;
};

const OCS: OcSemilla[] = [
  { variedad: "SNOW BOK (Baby Bok)",          proveedor: "Takii",     cantidad: "5.8M",  siembra: "13-sep-26", leadDias: 75, emision: "30-jun-26", estado: "urgente" },
  { variedad: "PETITE STAR (Shanghai Mieu)",  proveedor: "Takii",     cantidad: "12.0M", siembra: "01-oct-26", leadDias: 75, emision: "18-jul-26", estado: "proximo" },
  { variedad: "SAN FAN (Shanghai Bok)",       proveedor: "Takii",     cantidad: "4.5M",  siembra: "09-oct-26", leadDias: 75, emision: "26-jul-26", estado: "proximo" },
  { variedad: "IMPERIAL JADE (Flat Cabbage)", proveedor: "Bejo Seed", cantidad: "45K",   siembra: "19-oct-26", leadDias: 70, emision: "10-ago-26", estado: "programado" },
  { variedad: "HOTAU IMPR (Choy Mieu)",       proveedor: "Asia Seed", cantidad: "8.5M",  siembra: "04-oct-26", leadDias: 50, emision: "15-ago-26", estado: "programado" },
  { variedad: "PURPLE SWORD (Celtuce)",       proveedor: "Tokita",    cantidad: "240K",  siembra: "27-oct-26", leadDias: 65, emision: "23-ago-26", estado: "programado" },
  { variedad: "QD6 (Baby Napa)",              proveedor: "Asia Seed", cantidad: "1.1M",  siembra: "15-oct-26", leadDias: 50, emision: "26-ago-26", estado: "programado" },
  { variedad: "SONG (Coliflor China)",        proveedor: "Tokita",    cantidad: "380K",  siembra: "13-nov-26", leadDias: 65, emision: "09-sep-26", estado: "programado" },
  { variedad: "TALL BOK SLO (Big Bok)",       proveedor: "Sakata",    cantidad: "280K",  siembra: "25-nov-26", leadDias: 60, emision: "26-sep-26", estado: "programado" },
  { variedad: "CHUN YEON GOLD (Napa)",        proveedor: "Sakata",    cantidad: "360K",  siembra: "25-nov-26", leadDias: 60, emision: "26-sep-26", estado: "programado" },
];

const ESTADO_BADGE: Record<EstadoOc, { variant: "danger" | "warning" | "info"; label: string }> = {
  urgente: { variant: "danger", label: "Urgente" },
  proximo: { variant: "warning", label: "Próximo" },
  programado: { variant: "info", label: "Programado" },
};

export default function ProgramaSemillasPage() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Programa de Semillas · Calendario inverso"
          subtitle="Pre-temporada · Caso AI #2 derivado · OCs escalonadas calculadas desde fechas siembra"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <FileCheck size={16} />
          Emitir OCs
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard variant="warning" label="OC urgente (próximos 7 días)" value="1" sub="SNOW BOK · Baby Bok" />
        <KpiCard label="OCs próximas (jul-sep)" value="9" sub="Escalonadas pre-temporada" />
        <KpiCard variant="info" label="Total semillas temporada" value="~34M" sub="10 variedades" />
        <KpiCard variant="success" label="Inversión semilla" value="$48K USD" sub="Habilitación productores" />
      </section>

      <div className="mb-5">
        <DataPanel title="Calendario inverso · OCs escalonadas por variedad">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Variedad</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Proveedor</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Cantidad</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Siembra primera</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Lead time</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Emisión OC</th>
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider">Estado</th>
                </tr>
              </thead>
              <tbody>
                {OCS.map((oc, i) => {
                  const est = ESTADO_BADGE[oc.estado];
                  const isUrgent = oc.estado === "urgente";
                  return (
                    <tr
                      key={oc.variedad}
                      className={`${
                        isUrgent
                          ? "bg-[var(--color-danger-bg)]"
                          : i % 2 === 0
                            ? "bg-white"
                            : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className={`px-3 py-2 font-medium ${isUrgent ? "text-[var(--color-danger)]" : ""}`}>
                        {oc.variedad}
                      </td>
                      <td className="px-3 py-2 text-[var(--color-text-secondary)]">{oc.proveedor}</td>
                      <td className="px-3 py-2 text-right font-tabular">{oc.cantidad}</td>
                      <td className="px-3 py-2 font-tabular">{oc.siembra}</td>
                      <td className="px-3 py-2 text-right font-tabular">{oc.leadDias} d</td>
                      <td className={`px-3 py-2 font-tabular ${isUrgent ? "font-bold text-[var(--color-danger)]" : ""}`}>
                        {oc.emision}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <Badge variant={est.variant}>{est.label}</Badge>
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
        <strong>Acción urgente:</strong> Emitir OC{" "}
        <span className="font-tabular">SNOW BOK</span> a Takii en próximos 7
        días para garantizar llegada antes de siembra 13-sep. Lead time crítico
        75 días + buffer 10 días seguridad.
      </Callout>
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { DataTable, Badge } from "@/components/DataTable";

type EstadoSemana = "ok" | "vigilar" | "hueco" | "critico" | "recuperacion";

type FilaSemana = {
  semana: string;
  cobros: number;
  pagos: number;
  neto: number;
  saldo: number;
  estado: EstadoSemana;
  alerta?: boolean;
};

const FILAS: FilaSemana[] = [
  { semana: "Sem 21 (actual)", cobros: 1420000, pagos: 1280000, neto: 140000, saldo: 580000, estado: "ok" },
  { semana: "Sem 22", cobros: 1580000, pagos: 1420000, neto: 160000, saldo: 740000, estado: "ok" },
  { semana: "Sem 23", cobros: 1640000, pagos: 1520000, neto: 120000, saldo: 860000, estado: "ok" },
  { semana: "Sem 24", cobros: 1720000, pagos: 1680000, neto: 40000, saldo: 900000, estado: "ok" },
  { semana: "Sem 25", cobros: 1420000, pagos: 1520000, neto: -100000, saldo: 800000, estado: "vigilar" },
  { semana: "Sem 26", cobros: 1340000, pagos: 1440000, neto: -100000, saldo: 700000, estado: "vigilar" },
  { semana: "Sem 27", cobros: 1420000, pagos: 1580000, neto: -160000, saldo: 540000, estado: "vigilar" },
  { semana: "Sem 28", cobros: 1180000, pagos: 1420000, neto: -240000, saldo: 300000, estado: "hueco", alerta: true },
  { semana: "Sem 29", cobros: 1080000, pagos: 1280000, neto: -200000, saldo: 100000, estado: "critico", alerta: true },
  { semana: "Sem 30", cobros: 1240000, pagos: 1180000, neto: 60000, saldo: 160000, estado: "recuperacion" },
  { semana: "Sem 31", cobros: 1340000, pagos: 1140000, neto: 200000, saldo: 360000, estado: "ok" },
  { semana: "Sem 32", cobros: 1420000, pagos: 1180000, neto: 240000, saldo: 600000, estado: "ok" },
];

const fmt = (n: number) => {
  const sign = n < 0 ? "−" : n > 0 ? "+" : "";
  const abs = Math.abs(n).toLocaleString("en-US");
  return `${sign}$${abs}`;
};
const fmtPos = (n: number) => `$${n.toLocaleString("en-US")}`;

const ESTADO_BADGE: Record<EstadoSemana, { variant: "success" | "warning" | "danger" | "info"; label: string }> = {
  ok: { variant: "success", label: "OK" },
  vigilar: { variant: "warning", label: "Vigilar" },
  hueco: { variant: "danger", label: "Hueco" },
  critico: { variant: "danger", label: "Crítico" },
  recuperacion: { variant: "warning", label: "Recuperación" },
};

export default function FlujoCajaPage() {
  const rows = FILAS.map((f) => {
    const estado = ESTADO_BADGE[f.estado];
    return {
      semana: (
        <span className={f.alerta ? "font-semibold text-[var(--color-danger)]" : ""}>
          {f.semana}
        </span>
      ),
      cobros: fmtPos(f.cobros),
      pagos: fmtPos(f.pagos),
      neto: (
        <span
          className={
            f.neto > 0
              ? "text-[var(--color-success)] font-medium"
              : f.neto < 0
                ? "text-[var(--color-danger)] font-medium"
                : ""
          }
        >
          {fmt(f.neto)}
        </span>
      ),
      saldo: fmtPos(f.saldo),
      estado: <Badge variant={estado.variant}>{estado.label}</Badge>,
    };
  });

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Flujo de caja proyectado · 12 semanas"
          subtitle="Tier 1 CFO · horizonte configurable · vista dual MXN/USD"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1"
        >
          Simular escenario
        </button>
      </div>

      <div className="flex gap-3 mb-5 flex-wrap">
        <select className="bg-white border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-1.5 text-[13px] text-[var(--color-text)]">
          <option>12 semanas (estándar operativo)</option>
          <option>4 semanas (táctico corto)</option>
          <option>8 semanas (planeación pagos)</option>
          <option>16 semanas (pre-temporada)</option>
        </select>
        <select className="bg-white border border-[var(--color-border)] rounded-[var(--radius-sm)] px-3 py-1.5 text-[13px] text-[var(--color-text)]">
          <option>Vista dual MXN + USD</option>
          <option>Solo MXN</option>
          <option>Solo USD</option>
        </select>
      </div>

      <div className="mb-5">
        <DataPanel title="Proyección 12 semanas · MXN">
          <DataTable
            columns={[
              { key: "semana", label: "Semana" },
              { key: "cobros", label: "Cobros", align: "right", numeric: true },
              { key: "pagos", label: "Pagos", align: "right", numeric: true },
              { key: "neto", label: "Neto", align: "right", numeric: true },
              { key: "saldo", label: "Saldo acum", align: "right", numeric: true },
              { key: "estado", label: "Estado", align: "center" },
            ]}
            rows={rows}
          />
        </DataPanel>
      </div>

      <div className="mb-5">
        <Callout variant="danger">
          <strong className="text-[var(--color-danger)]">
            🚨 AI detecta hueco semana 28-29 · 3 acciones de mitigación propuestas:
          </strong>
          <ol className="list-decimal pl-6 mt-2 space-y-1 leading-relaxed">
            <li>
              <strong>Acción A:</strong> Negociar plazo Keystone +7 días → libera{" "}
              <span className="font-tabular">$85K</span> · probabilidad éxito 70%
            </li>
            <li>
              <strong>Acción B:</strong> Diferir anticipo CAM-518 (JAV) 5 días → libera{" "}
              <span className="font-tabular">$80K</span> · probabilidad éxito 90%
            </li>
            <li>
              <strong>Acción C:</strong> Acelerar cobro Grubmarket (
              <span className="font-tabular">$120K</span> vence sem 30 → cobrar miércoles) ·
              probabilidad éxito 60%
            </li>
          </ol>
        </Callout>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <KpiCard
          variant="success"
          label="Cobranza esperada próxima sem"
          value="$1,580K MXN"
          sub="8 liquidaciones cliente"
        />
        <KpiCard
          variant="warning"
          label="CxP vencimiento próximo"
          value="$1,420K MXN"
          sub="12 facturas · 4 P1 críticas"
        />
      </div>
    </div>
  );
}

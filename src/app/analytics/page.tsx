import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { FileDown } from "lucide-react";

type RankRow = {
  rank: number;
  nombre: string;
  vol: number;
  precio: number;
  margen: number;
};

const RANK_CLIENTES: RankRow[] = [
  { rank: 1, nombre: "Fresh Direct",     vol: 4820, precio: 13.40, margen: 18 },
  { rank: 2, nombre: "Trudeau Farms",    vol: 2420, precio: 15.20, margen: 16 },
  { rank: 3, nombre: "Grubmarket",       vol: 3180, precio: 12.90, margen: 12 },
  { rank: 4, nombre: "YW International", vol: 2540, precio: 13.10, margen: 10 },
  { rank: 5, nombre: "Manley",           vol: 2820, precio: 12.60, margen: 9 },
  { rank: 6, nombre: "Green Leaf",       vol: 2180, precio: 12.20, margen: 4 },
  { rank: 7, nombre: "HJ Produce",       vol: 460,  precio: 11.40, margen: -2 },
];

const RANK_PRODUCTOS: RankRow[] = [
  { rank: 1, nombre: "Baby Bok Choy",   vol: 3420, precio: 16.80, margen: 22 },
  { rank: 2, nombre: "Bok Choy",        vol: 8420, precio: 13.20, margen: 15 },
  { rank: 3, nombre: "Napa",            vol: 1820, precio: 13.80, margen: 13 },
  { rank: 4, nombre: "Shanghai Bok",    vol: 2840, precio: 13.10, margen: 11 },
  { rank: 5, nombre: "Choy Mieu",       vol: 820,  precio: 14.00, margen: 9 },
  { rank: 6, nombre: "Celtuce",         vol: 380,  precio: 14.20, margen: 3 },
  { rank: 7, nombre: "Coliflor China",  vol: 600,  precio: 14.50, margen: -5 },
];

const QUEJAS_PRODUCTO: { label: string; n: number; pct: number; variant?: "success" | "warning" | "danger" }[] = [
  { label: "Coliflor China", n: 7, pct: 3.2, variant: "danger" },
  { label: "Choy Mieu",      n: 5, pct: 2.4, variant: "warning" },
  { label: "Napa",           n: 4, pct: 1.8 },
  { label: "Bok Choy",       n: 3, pct: 0.6 },
  { label: "Celtuce",        n: 2, pct: 1.3 },
  { label: "Baby Bok",       n: 1, pct: 0.1, variant: "success" },
];

const QUEJAS_CLIENTE: { label: string; n: number; pct: number; variant?: "success" | "warning" | "danger" }[] = [
  { label: "HJ Produce",   n: 8, pct: 4.1, variant: "danger" },
  { label: "Green Leaf",   n: 4, pct: 1.8, variant: "warning" },
  { label: "Grubmarket",   n: 3, pct: 0.9 },
  { label: "Trudeau",      n: 2, pct: 0.8 },
  { label: "YW Int",       n: 2, pct: 0.8 },
  { label: "Fresh Direct", n: 1, pct: 0.2, variant: "success" },
];

const QUEJAS_PRODUCTOR: { label: string; n: number; variant?: "success" | "warning" | "danger" }[] = [
  { label: "A. Jimenez",    n: 5, variant: "danger" },
  { label: "Plantisano",    n: 4, variant: "warning" },
  { label: "D. Zermeño",    n: 3 },
  { label: "MAFE (Rivas)",  n: 3 },
  { label: "Ing. Julio",    n: 2 },
  { label: "JAV",           n: 0, variant: "success" },
];

function MargenBadge({ m }: { m: number }) {
  const v = m >= 12 ? "success" : m >= 5 ? "success" : m >= 0 ? "warning" : "danger";
  const txt = `${m > 0 ? "+" : m < 0 ? "−" : ""}${Math.abs(m)}%`;
  return <Badge variant={v as "success" | "warning" | "danger"}>{txt}</Badge>;
}

function RankTable({ rows }: { rows: RankRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-[var(--color-primary)] text-white">
            <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider w-10">#</th>
            <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Nombre</th>
            <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Volumen</th>
            <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Precio</th>
            <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Margen</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={r.nombre}
              className={`${
                i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
              } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
            >
              <td className="px-3 py-2 font-tabular text-[var(--color-text-tertiary)]">{r.rank}</td>
              <td className="px-3 py-2 font-medium">{r.nombre}</td>
              <td className="px-3 py-2 text-right font-tabular">{r.vol.toLocaleString("en-US")}</td>
              <td className="px-3 py-2 text-right font-tabular">${r.precio.toFixed(2)}</td>
              <td className="px-3 py-2 text-right">
                <MargenBadge m={r.margen} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function QuejasMini({ rows }: { rows: { label: string; n: number; pct?: number; variant?: "success" | "warning" | "danger" }[] }) {
  return (
    <table className="w-full text-[12.5px]">
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-[var(--color-border-light)]">
            <td className="py-1.5 text-[var(--color-text-secondary)]">{r.label}</td>
            <td className="py-1.5 text-right">
              {r.variant ? (
                <Badge variant={r.variant}>
                  {r.n}{typeof r.pct === "number" ? ` (${r.pct}%)` : ""}
                </Badge>
              ) : (
                <span className="font-tabular">
                  {r.n}{typeof r.pct === "number" ? ` (${r.pct}%)` : ""}
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Analytics Dashboard Maestro"
          subtitle="Caso AI #18 · temporada 25-26 YTD · semana 28 · 73% temporada · 18,420 cajas YTD · acceso CFO"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <FileDown size={16} />
          Exportar Excel
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Cajas YTD" value="18,420" sub="73% temporada · +12% vs 24-25" />
        <KpiCard variant="success" label="Ingreso bruto" value="$742K USD" sub="+$8K vs presupuesto" />
        <KpiCard variant="warning" label="Pérdida productos negativos" value="$2,024" sub="Coliflor HJ + Snow Pea + demoras" />
        <KpiCard variant="info" label="Quejas YTD" value="22" sub="1.2% del total · −0.4 pp vs 24-25" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <DataPanel title="🏆 Ranking clientes · rentabilidad">
          <RankTable rows={RANK_CLIENTES} />
        </DataPanel>
        <DataPanel title="📦 Ranking productos · top y bottom">
          <RankTable rows={RANK_PRODUCTOS} />
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="⚠️ Productos donde se pierde dinero · root-cause AI">
          <div className="p-5 space-y-3">
            <Callout variant="danger">
              <strong>Coliflor China · HJ Produce:</strong> 600 cj vendidas ·
              margen −5% · pérdida acumulada{" "}
              <span className="font-tabular">$720 USD</span>
              <div className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                Causa AI: precio referencia muy bajo ($14.50) vs costo
                logístico real ($15.30). HJ no acepta precio mayor por
                commodity. Considerar dejar de venderles Coliflor.
              </div>
            </Callout>
            <Callout variant="danger">
              <strong>Snow Pea Tips · firme con cliente Z:</strong> 180 cj ·
              diferencia $1.80/cj vs costo real · pérdida{" "}
              <span className="font-tabular">$324 USD</span>
              <div className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                Causa AI: firme histórico con precio fijo, costo real subió
                14%. Renegociar antes próxima temporada.
              </div>
            </Callout>
            <Callout variant="warning">
              <strong>Embarques con demora frontera &gt;6h:</strong> 14
              embarques · costo adicional{" "}
              <span className="font-tabular">$980 USD</span>
              <div className="text-[12px] text-[var(--color-text-secondary)] mt-1">
                Causa AI: 9 de 14 demoras fueron jueves-viernes (frontera
                saturada). Programar cruces lunes-miércoles cuando sea posible.
              </div>
            </Callout>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="📊 Análisis de quejas · 3 dimensiones cruzadas">
          <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--color-secondary)] mb-2">
                Por producto
              </h3>
              <QuejasMini rows={QUEJAS_PRODUCTO} />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--color-secondary)] mb-2">
                Por cliente
              </h3>
              <QuejasMini rows={QUEJAS_CLIENTE} />
            </div>
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--color-secondary)] mb-2">
                Por productor
              </h3>
              <QuejasMini rows={QUEJAS_PRODUCTOR} />
            </div>
          </div>
          <div className="p-5 pt-0">
            <Callout variant="warning">
              <strong>Patrones cruzados detectados por AI:</strong> 6 de 7
              quejas de Coliflor China provienen de A. Jimenez · concentración
              60% en clientes LA (HJ + Green Leaf) · queja tipo
              &ldquo;decoloración&rdquo; representa 80% en este producto.
              Hipótesis: posible sobre-exposición sol en cosecha A. Jimenez ·
              sesión técnica urgente.
            </Callout>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="🎯 Insights estratégicos · 5 oportunidades">
          <div className="p-5 space-y-3">
            <Callout variant="success">
              <strong>Wallet share &amp; potencial crecimiento:</strong> Tu
              wallet share con Fresh Direct estimado 45% · pueden absorber +30%
              volumen sin saturar. Trudeau wallet share 60% pero paga premium,
              considerar más productos.
            </Callout>
            <Callout variant="info">
              <strong>Elasticidad precio detectada:</strong> YW International
              absorbió subida{" "}
              <span className="font-tabular">$0.40</span> en Bok Choy sin
              reducir volumen · indica posible margen para +$0.20 adicional.
              Trudeau ha aceptado todas las subidas históricas.
            </Callout>
            <Callout variant="warning">
              <strong>Yield real vs ficha técnica:</strong> JAV consistentemente
              +8% sobre baseline en Shanghai Mieu · justifica más asignación
              ha. Plantisano −12% en Coliflor sector Tabla 1 · revisar suelo.
            </Callout>
            <Callout variant="danger">
              <strong>Cliente bajo umbral:</strong> HJ Produce: precio bajo + 8
              quejas + 4.1% tasa quejas + cobranza 38 días. Recomendación:
              conversación seria pre-temporada 26-27 o reducir volumen 50%.
            </Callout>
            <Callout variant="info">
              <strong>Comparativo zona LA:</strong> 3 clientes en LA con
              precios <span className="font-tabular">$11.40 - $12.90</span>.
              Grubmarket es benchmark superior · usar como referencia para
              renegociar con Green Leaf y HJ próxima temporada.
            </Callout>
          </div>
        </DataPanel>
      </div>

      <Callout variant="warning">
        <strong>⚡ Anomaly detection AI:</strong> World Variety reporta 3,884 cj
        embarcadas YTD pero ingreso cobrado{" "}
        <span className="font-tabular">$0</span>. Revisar urgentemente con
        cuentas por cobrar — posible facturación pendiente desde temporada
        anterior.
      </Callout>
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { DataTable, Badge } from "@/components/DataTable";
import { Bell } from "lucide-react";

export default function DashboardPage() {
  const clientes = [
    { cliente: "Fresh Direct", volumen: "4,820", margen: <span className="text-[var(--color-success)] font-semibold">+18%</span> },
    { cliente: "Trudeau Farms", volumen: "2,420", margen: <span className="text-[var(--color-success)] font-semibold">+16%</span> },
    { cliente: "Grubmarket", volumen: "3,180", margen: <span className="text-[var(--color-success)] font-semibold">+12%</span> },
    { cliente: "YW International", volumen: "2,540", margen: <span className="text-[var(--color-success)] font-semibold">+10%</span> },
    { cliente: "Manley Sales", volumen: "2,820", margen: <span className="text-[var(--color-success)] font-semibold">+9%</span> },
    { cliente: "Green Leaf", volumen: "2,180", margen: <span className="text-[var(--color-success)] font-semibold">+4%</span> },
    { cliente: "HJ Produce", volumen: "460", margen: <Badge variant="danger">−2%</Badge> },
  ];

  const productos = [
    { producto: "Bok Choy", cajas: "8,420", margen: <span className="text-[var(--color-success)] font-semibold">+15%</span> },
    { producto: "Baby Bok Choy", cajas: "3,420", margen: <span className="text-[var(--color-success)] font-semibold">+22%</span> },
    { producto: "Shanghai Bok", cajas: "2,840", margen: <span className="text-[var(--color-success)] font-semibold">+11%</span> },
    { producto: "Napa", cajas: "1,820", margen: <span className="text-[var(--color-success)] font-semibold">+13%</span> },
    { producto: "Choy Mieu", cajas: "820", margen: <span className="text-[var(--color-success)] font-semibold">+9%</span> },
    { producto: "Coliflor China", cajas: "600", margen: <Badge variant="danger">−5%</Badge> },
    { producto: "Celtuce", cajas: "380", margen: <span className="text-[var(--color-success)] font-semibold">+3%</span> },
  ];

  return (
    <div className="max-w-[1400px] mx-auto">
      <PageHeader
        title="Dashboard ejecutivo"
        subtitle="Estado operativo · jueves 14 mayo 2026"
      />

      {/* KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          label="Cajas embarcadas YTD"
          value="18,420"
          sub="71% temporada · +12% vs 24-25"
        />
        <KpiCard
          variant="success"
          label="Ingreso bruto YTD"
          value="$742K USD"
          sub="+$8K vs presupuesto"
        />
        <KpiCard
          variant="warning"
          label="Cobranza pendiente"
          value="$184K USD"
          sub="12 facturas · 3 vencidas"
        />
        <KpiCard
          variant="info"
          label="Embarques esta semana"
          value="9"
          sub="2 hoy · 3 viernes · 4 sábado"
        />
      </section>

      {/* Alertas AI */}
      <section className="mb-8">
        <h2 className="flex items-center gap-2 text-[17px] mb-3">
          <Bell size={18} className="text-[var(--color-primary)]" />
          Alertas y acciones AI · jueves 14 mayo
        </h2>
        <div className="flex flex-col gap-3">
          <Callout variant="danger">
            <strong>⚠️ Alerta crítica:</strong> Coliflor con HJ Produce acumula
            <span className="font-tabular"> −$1,044 USD </span>
            pérdida productor YTD. AI recomienda renegociar precio o reducir
            volumen 50% temporada 26-27.
          </Callout>
          <Callout variant="warning">
            <strong>⚡ Hueco liquidez:</strong> Proyección detecta hueco
            <span className="font-tabular"> $148K MXN </span>
            semana 31. Ver 3 acciones propuestas en Flujo de caja.
          </Callout>
          <Callout variant="success">
            <strong>💡 Oportunidad ahorro:</strong> Transportes Sureste cotiza
            <span className="font-tabular"> −$80 USD/camión </span>
            vs actual. Validar prospecto en módulo Prospectador 24/7.
          </Callout>
        </div>
      </section>

      {/* Tablas */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <DataPanel title="Top clientes por margen YTD">
          <DataTable
            columns={[
              { key: "cliente", label: "Cliente" },
              { key: "volumen", label: "Volumen", align: "right", numeric: true },
              { key: "margen", label: "Margen %", align: "right" },
            ]}
            rows={clientes}
          />
        </DataPanel>

        <DataPanel title="Top productos vendidos YTD">
          <DataTable
            columns={[
              { key: "producto", label: "Producto" },
              { key: "cajas", label: "Cajas", align: "right", numeric: true },
              { key: "margen", label: "Margen", align: "right" },
            ]}
            rows={productos}
          />
        </DataPanel>
      </section>
    </div>
  );
}

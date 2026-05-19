import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Download, Wallet, TrendingUp, Award } from "lucide-react";

type Movimiento = {
  fecha: string;
  concepto: string;
  monto: number | null;
  folio: string;
};

const MOVIMIENTOS: Movimiento[] = [
  { fecha: "14-may", concepto: "Anticipo día 7 · CAM-518",                       monto: 14400,  folio: "ANT-518" },
  { fecha: "12-may", concepto: "Liquidación final · CAM-498",                    monto: 28200,  folio: "LIQ-498" },
  { fecha: "10-may", concepto: "Habilitación material empaque",                  monto: -8400,  folio: "HAB-042" },
  { fecha: "08-may", concepto: "Cosecha entregada · 240 cj Shanghai Mieu",       monto: null,   folio: "COS-184" },
  { fecha: "05-may", concepto: "Anticipo día 7 · CAM-512",                       monto: 16800,  folio: "ANT-512" },
  { fecha: "03-may", concepto: "Ajuste diferido · sobrecosto frontera CAM-485",  monto: -1820,  folio: "AJU-485" },
];

type Rechazo = {
  folio: string;
  producto: string;
  cliente: string;
  razon: string;
};

const RECHAZOS: Rechazo[] = [
  { folio: "CAM-485", producto: "Shanghai Mieu", cliente: "HJ Produce",      razon: "Decoloración 8 cj" },
  { folio: "CAM-498", producto: "Choy Mieu",     cliente: "YW International", razon: "Tamaño no uniforme 12 cj" },
];

const fmtMxn = (n: number) => {
  const sign = n < 0 ? "−" : "+";
  const abs = Math.abs(n).toLocaleString("en-US");
  return `${sign}$${abs} MXN`;
};

const TC_MXN_USD = 17.4;

export default function PortalProductorPage() {
  const saldoMxn = 48420;
  const saldoUsd = Math.round(saldoMxn / TC_MXN_USD);

  return (
    <div className="max-w-[900px] mx-auto">
      <PageHeader
        title="Portal del Productor · JAV"
        subtitle="R. Monter / A. Montoya · La Escondida · 12 ha asignadas temporada 26-27"
      />

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <KpiCard
          variant="success"
          label="Saldo cuenta corriente"
          value={`$${saldoMxn.toLocaleString("en-US")}`}
          sub={`MXN al 14-may · ≈ $${saldoUsd.toLocaleString("en-US")} USD`}
        />
        <KpiCard
          variant="info"
          label="Producer Score"
          value="92"
          sub="Top 1 · sin cambios"
        />
        <KpiCard
          label="Posturas activas"
          value="38"
          sub="14 cosechadas · 24 en campo"
        />
        <KpiCard
          variant="warning"
          label="Lotes con alerta"
          value="2"
          sub="NDVI bajo · requieren visita"
        />
      </section>

      {/* Score breakdown */}
      <div className="mb-5">
        <DataPanel title="Producer Score breakdown · vs promedio de productores">
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "Calidad cosecha", score: 95, avg: 78, icon: Award },
              { label: "Cumplimiento programa", score: 94, avg: 82, icon: TrendingUp },
              { label: "Tiempos de entrega", score: 91, avg: 85, icon: TrendingUp },
              { label: "Rechazos clientes", score: 88, avg: 72, icon: Award },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="border border-[var(--color-border-light)] rounded-[var(--radius-md)] p-3">
                  <div className="flex items-center gap-2 mb-2 text-[12px] text-[var(--color-text-secondary)]">
                    <Icon size={14} className="text-[var(--color-primary)]" />
                    {m.label}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-tabular text-[22px] font-bold text-[var(--color-primary)]">
                      {m.score}
                    </span>
                    <span className="text-[12px] text-[var(--color-text-tertiary)] font-tabular">
                      vs prom {m.avg}
                    </span>
                  </div>
                  <div className="relative h-1.5 bg-[var(--color-bg-secondary)] rounded-full mt-2 overflow-hidden">
                    <div
                      className="absolute top-0 left-0 h-full bg-[var(--color-primary)]"
                      style={{ width: `${m.score}%` }}
                    />
                    <div
                      className="absolute top-0 h-full w-0.5 bg-[var(--color-text-tertiary)]"
                      style={{ left: `${m.avg}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Tus últimos movimientos · cuenta corriente">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Fecha</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Concepto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Monto</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Folio</th>
                </tr>
              </thead>
              <tbody>
                {MOVIMIENTOS.map((m, i) => (
                  <tr
                    key={m.folio}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-tabular">{m.fecha}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{m.concepto}</td>
                    <td
                      className={`px-3 py-2 text-right font-tabular font-medium ${
                        m.monto === null
                          ? "text-[var(--color-text-tertiary)]"
                          : m.monto > 0
                            ? "text-[var(--color-success)]"
                            : "text-[var(--color-danger)]"
                      }`}
                    >
                      {m.monto === null ? "—" : fmtMxn(m.monto)}
                    </td>
                    <td className="px-3 py-2 font-mono text-[12px] text-[var(--color-text-secondary)]">{m.folio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="⚠️ Atención · 2 lotes con alerta NDVI">
          <div className="p-5 space-y-3">
            <Callout variant="warning">
              <strong>Lote sector 27 · Shanghai Mieu:</strong> NDVI cayó 7% esta
              semana. Visita agrónomo programada para mañana. Posible
              deficiencia de agua tras 8 días sin lluvia.
            </Callout>
            <Callout variant="warning">
              <strong>Lote sector 18-1 · Coliflor China:</strong> NDVI estable
              pero bajo (<span className="font-tabular">0.42</span>). Esperando
              primera detección de cabeza. Visita agrónomo viernes.
            </Callout>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="📋 Lotes rechazados temporada · transparencia">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Folio</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Cliente</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Razón</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Foto</th>
                </tr>
              </thead>
              <tbody>
                {RECHAZOS.map((r, i) => (
                  <tr
                    key={r.folio}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-mono text-[12px] font-semibold">{r.folio}</td>
                    <td className="px-3 py-2 font-medium">{r.producto}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{r.cliente}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{r.razon}</td>
                    <td className="px-3 py-2">
                      <Badge variant="info">Ver foto</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 text-[12px] text-[var(--color-text-secondary)]">
            Total quejas temporada: 0 asignadas a JAV. Estos 2 rechazos NO
            afectaron tu liquidación (cliente no aplicó descuento).
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="📅 Estado de cuenta semanal">
          <div className="p-5">
            <p className="text-[13px] text-[var(--color-text)] mb-3">
              Tu próximo estado de cuenta llega el viernes 16-may a las 5pm
              por correo y WhatsApp.
            </p>
            <div className="flex gap-2 flex-wrap">
              <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
                <Download size={16} />
                Descargar último (PDF)
              </button>
              <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
                <Wallet size={16} />
                Ver tabla anticipos
              </button>
            </div>
          </div>
        </DataPanel>
      </div>

      <Callout variant="info">
        Comparativo anónimo: tu Producer Score 92 te ubica en el top 1 de los
        10 productores oficiales. Productor #2 score 86 · productor mediano
        78. Sigue así.
      </Callout>
    </div>
  );
}

"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { FileDown, CheckSquare, Square } from "lucide-react";

type Prioridad = "P1" | "P2" | "P3";

type Factura = {
  id: string;
  prioridad: Prioridad;
  proveedor: string;
  concepto: string;
  montoMxn: number;
  vence: string;
  preSelected: boolean;
};

const FACTURAS: Factura[] = [
  { id: "F-2418", prioridad: "P1", proveedor: "Transportes Norte", concepto: "Logística sem 21 · 4 camiones", montoMxn: 72400, vence: "14-may", preSelected: true },
  { id: "F-2419", prioridad: "P1", proveedor: "Aduana SAT MX", concepto: "Pedimentos sem 20-21", montoMxn: 48200, vence: "15-may", preSelected: true },
  { id: "F-2420", prioridad: "P1", proveedor: "Keystone McAllen", concepto: "Storage abril + re-estiba", montoMxn: 54800, vence: "13-may", preSelected: true },
  { id: "F-2421", prioridad: "P1", proveedor: "International Solutions", concepto: "Coordinación 24 embarques abril", montoMxn: 22200, vence: "15-may", preSelected: true },
  { id: "F-2422", prioridad: "P1", proveedor: "Logística del Centro", concepto: "Logística sem 21 · 3 camiones", montoMxn: 54600, vence: "16-may", preSelected: true },
  { id: "F-2423", prioridad: "P1", proveedor: "Aduana SAT", concepto: "Fito-sanitario sem 21", montoMxn: 31800, vence: "17-may", preSelected: true },
  { id: "F-2424", prioridad: "P2", proveedor: "Empaques GTO", concepto: "Material empaque ola 2 (parcial)", montoMxn: 38500, vence: "18-may", preSelected: true },
  { id: "F-2425", prioridad: "P2", proveedor: "Plásticos Bajío", concepto: "Film stretch + bolsa perforada", montoMxn: 24200, vence: "18-may", preSelected: true },
  { id: "F-2426", prioridad: "P2", proveedor: "Maquila Local", concepto: "Enfriamiento sem 20-21", montoMxn: 42800, vence: "20-may", preSelected: true },
  { id: "F-2427", prioridad: "P3", proveedor: "Litográfica BIS", concepto: "Etiquetas pedido extra", montoMxn: 14200, vence: "22-may", preSelected: false },
  { id: "F-2428", prioridad: "P3", proveedor: "Oficina y servicios", concepto: "Renta + internet mayo", montoMxn: 18500, vence: "25-may", preSelected: false },
];

const PRIORIDAD_BADGE = {
  P1: { variant: "danger" as const, label: "P1" },
  P2: { variant: "warning" as const, label: "P2" },
  P3: { variant: "info" as const, label: "P3" },
};

const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function PagosViernesPage() {
  const [selected, setSelected] = useState<Set<string>>(
    new Set(FACTURAS.filter((f) => f.preSelected).map((f) => f.id))
  );
  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  const total = FACTURAS.filter((f) => selected.has(f.id)).reduce(
    (acc, f) => acc + f.montoMxn,
    0
  );

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Pagos del viernes · priorización AI"
          subtitle="Tier 1 CFO · Caso AI #13 · AI sugiere selección · CFO confirma · plantilla SPEI Bajío"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <FileDown size={16} />
          Generar plantilla SPEI Bajío
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Facturas pendientes" value="18" sub="$487K MXN total" />
        <KpiCard variant="danger" label="P1 Crítico" value="6" sub="$284K MXN · pagar hoy" />
        <KpiCard variant="warning" label="P2 Normal" value="9" sub="$162K MXN · esta semana" />
        <KpiCard variant="info" label="P3 Aplazable" value="3" sub="$41K MXN · negociable" />
      </section>

      <div className="mb-5">
        <DataPanel title="AI sugiere pagar viernes · selección automática">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Considera prioridad + vencimiento + saldo caja proyectado. Revisa y
            confirma con checkboxes.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-center uppercase text-[11px] tracking-wider w-10">✓</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider w-20">Prioridad</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Proveedor</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Concepto</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Monto MXN</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider w-20">Vence</th>
                </tr>
              </thead>
              <tbody>
                {FACTURAS.map((f, i) => {
                  const isSel = selected.has(f.id);
                  const p = PRIORIDAD_BADGE[f.prioridad];
                  return (
                    <tr
                      key={f.id}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => toggle(f.id)}
                          className="text-[var(--color-primary)] hover:text-[var(--color-primary-dark)]"
                          aria-label={`Seleccionar ${f.id}`}
                        >
                          {isSel ? (
                            <CheckSquare size={18} />
                          ) : (
                            <Square size={18} className="text-[var(--color-text-tertiary)]" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2">
                        <Badge variant={p.variant}>{p.label}</Badge>
                      </td>
                      <td className="px-3 py-2 font-medium">{f.proveedor}</td>
                      <td className="px-3 py-2 text-[var(--color-text-secondary)]">{f.concepto}</td>
                      <td className="px-3 py-2 text-right font-tabular">{fmt(f.montoMxn)}</td>
                      <td className="px-3 py-2 text-[var(--color-text-secondary)]">{f.vence}</td>
                    </tr>
                  );
                })}
                <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)]">
                  <td colSpan={4} className="px-3 py-3 font-semibold text-[var(--color-primary)]">
                    Total seleccionado ({selected.size} facturas)
                  </td>
                  <td className="px-3 py-3 text-right font-semibold font-tabular text-[var(--color-primary)]">
                    {fmt(total)}
                  </td>
                  <td className="px-3 py-3">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Callout variant="success">
          <strong>Impacto flujo de caja:</strong> Pagar{" "}
          <span className="font-tabular">$389K </span>
          hoy deja saldo <span className="font-tabular">$580K MXN</span>.
          Próximo cobro esperado lunes Fresh Direct{" "}
          <span className="font-tabular">$420K USD</span>.
        </Callout>
        <Callout variant="info">
          <strong>Conciliación post-pago:</strong> Después de subir plantilla a
          portal Bajío, el sistema te preguntará &ldquo;¿Se pagaron las
          facturas?&rdquo; o puedes subir PDF estado de cuenta para conciliación
          automática.
        </Callout>
      </div>
    </div>
  );
}

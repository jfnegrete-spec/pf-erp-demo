import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Mail, ChevronLeft } from "lucide-react";

type Postura = {
  sector: string;
  sup: number;
  numPost: number;
  producto: string;
  metodo: "Siembra" | "Plantación";
  variedad: string;
  poblacion: string;
  fPlan: string;
  diasCosecha: number;
  fCosecha: string;
};

const POSTURAS: Postura[] = [
  { sector: "27",    sup: 1.16, numPost: 1, producto: "Shanghai Mieu",  metodo: "Siembra",     variedad: "PETITE STAR",     poblacion: "680,000", fPlan: "01-oct-26", diasCosecha: 40, fCosecha: "10-nov-26" },
  { sector: "27",    sup: 0.84, numPost: 1, producto: "Shanghai Mieu",  metodo: "Siembra",     variedad: "PETITE STAR",     poblacion: "680,000", fPlan: "03-oct-26", diasCosecha: 40, fCosecha: "12-nov-26" },
  { sector: "28",    sup: 0.77, numPost: 1, producto: "Choy Mieu",      metodo: "Siembra",     variedad: "HOTAU IMPR",      poblacion: "700,000", fPlan: "04-oct-26", diasCosecha: 42, fCosecha: "15-nov-26" },
  { sector: "4",     sup: 2.54, numPost: 2, producto: "Shanghai Mieu",  metodo: "Siembra",     variedad: "PETITE STAR",     poblacion: "680,000", fPlan: "10-oct-26", diasCosecha: 40, fCosecha: "19-nov-26" },
  { sector: "28",    sup: 1.23, numPost: 2, producto: "Choy Mieu",      metodo: "Siembra",     variedad: "HOTAU IMPR",      poblacion: "700,000", fPlan: "08-oct-26", diasCosecha: 42, fCosecha: "19-nov-26" },
  { sector: "25",    sup: 1.64, numPost: 3, producto: "Shanghai Mieu",  metodo: "Siembra",     variedad: "PETITE STAR",     poblacion: "680,000", fPlan: "15-oct-26", diasCosecha: 40, fCosecha: "24-nov-26" },
  { sector: "26",    sup: 1.90, numPost: 3, producto: "Choy Mieu",      metodo: "Siembra",     variedad: "HOTAU IMPR",      poblacion: "700,000", fPlan: "20-oct-26", diasCosecha: 42, fCosecha: "01-dic-26" },
];

const POSTURAS_CIERRE: Postura[] = [
  { sector: "18-1",   sup: 1.16, numPost: 1, producto: "Coliflor China", metodo: "Plantación", variedad: "SONG",             poblacion: "50,000",  fPlan: "13-nov-26", diasCosecha: 70, fCosecha: "22-ene-27" },
  { sector: "17 LE-3", sup: 0.30, numPost: 1, producto: "Big Bok",       metodo: "Plantación", variedad: "TALL BOK SLO",     poblacion: "80,000",  fPlan: "25-nov-26", diasCosecha: 60, fCosecha: "24-ene-27" },
  { sector: "17 LE-4", sup: 0.57, numPost: 1, producto: "Napa",          metodo: "Plantación", variedad: "CHUN YEON GOLD",   poblacion: "65,000",  fPlan: "25-nov-26", diasCosecha: 65, fCosecha: "29-ene-27" },
];

function renderRow(p: Postura, i: number, offset: number) {
  return (
    <tr
      key={`${p.sector}-${p.numPost}-${i}`}
      className={`${
        (i + offset) % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
    >
      <td className="px-2 py-1.5 font-medium">{p.sector}</td>
      <td className="px-2 py-1.5 text-right font-tabular">{p.sup.toFixed(2)}</td>
      <td className="px-2 py-1.5 text-right text-[var(--color-text-tertiary)]">—</td>
      <td className="px-2 py-1.5 text-right font-tabular">{p.numPost}</td>
      <td className="px-2 py-1.5">{p.producto}</td>
      <td className="px-2 py-1.5 text-[var(--color-text-secondary)]">{p.metodo}</td>
      <td className="px-2 py-1.5 text-[var(--color-text-secondary)]">{p.variedad}</td>
      <td className="px-2 py-1.5 text-right font-tabular">{p.poblacion}</td>
      <td className="px-2 py-1.5 font-tabular">{p.fPlan}</td>
      <td className="px-2 py-1.5 text-[var(--color-text-tertiary)]">—</td>
      <td className="px-2 py-1.5 text-right font-tabular">{p.diasCosecha}</td>
      <td className="px-2 py-1.5 font-tabular text-[var(--color-success)] font-medium">{p.fCosecha}</td>
    </tr>
  );
}

export default function ProgramaJavPage() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <Link
        href="/programa-productores"
        className="inline-flex items-center gap-1 text-[12.5px] text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] mb-2"
      >
        <ChevronLeft size={14} />
        Programa de Productores
      </Link>

      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Programa individual · Agricola JAV"
          subtitle="R. Monter / A. Montoya · La Escondida · Temporada 26-27 · 12 ha · 38 posturas · 15,200 cj proyectadas"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Mail size={16} />
          Enviar al productor
        </button>
      </div>

      <div className="mb-5">
        <Callout variant="info">
          <strong>Auto-generado · cero captura manual</strong> · respeta ventana
          siembra oct-mar · fechas calculadas inversamente desde demanda
          cliente. <em className="text-[var(--color-text-secondary)]">SUP. REAL</em>{" "}
          y <em className="text-[var(--color-text-secondary)]">F. REAL</em> se
          llenan en campo durante la temporada.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Programa detallado · 38 posturas · formato Excel real PF">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[11.5px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">SECTOR</th>
                  <th className="px-2 py-2 text-right uppercase text-[10px] tracking-wider">SUP.</th>
                  <th className="px-2 py-2 text-right uppercase text-[10px] tracking-wider">SUP.REAL</th>
                  <th className="px-2 py-2 text-right uppercase text-[10px] tracking-wider">#POST</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">PRODUCTO</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">MÉTODO</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">VARIEDAD</th>
                  <th className="px-2 py-2 text-right uppercase text-[10px] tracking-wider">POBLACIÓN</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">F. PLAN</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">F. REAL</th>
                  <th className="px-2 py-2 text-right uppercase text-[10px] tracking-wider">DÍAS</th>
                  <th className="px-2 py-2 text-left uppercase text-[10px] tracking-wider">F. COSECHA</th>
                </tr>
              </thead>
              <tbody>
                {POSTURAS.map((p, i) => renderRow(p, i, 0))}
                <tr className="bg-[var(--color-bg-info)] italic">
                  <td colSpan={12} className="px-3 py-2 text-center text-[var(--color-text-secondary)]">
                    … 28 posturas más oct-feb (Shanghai Mieu · Choy Mieu · Big Bok · Napa · Coliflor) …
                  </td>
                </tr>
                {POSTURAS_CIERRE.map((p, i) => renderRow(p, i, POSTURAS.length + 1))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 text-[12px] text-[var(--color-text-secondary)]">
            Programa completo: 38 posturas distribuidas oct 2026 – feb 2027 · 12
            ha · 5 productos · ventanas escalonadas para flujo continuo de
            cosecha.
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Callout variant="success">
          <strong>✓ Productor recibe el programa</strong> por correo + WhatsApp
          + portal · puede consultarlo en cualquier momento · cualquier
          actualización se notifica.
        </Callout>
        <Callout variant="warning">
          <strong>⟳ Datos reales se llenan en campo</strong> · agrónomo captura
          SUP. REAL, FECHA REAL, sector real · el programa se ajusta
          automáticamente.
        </Callout>
      </div>
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { CheckCircle2, FileText, Eye } from "lucide-react";

type ProyeccionFila = {
  producto: string;
  lun: number;
  mar: number;
  mie: number;
  jue: number;
  vie: number;
  sab: number;
};

const PROYECCION: ProyeccionFila[] = [
  { producto: "Bok Choy",       lun: 320, mar: 280, mie: 240, jue: 220, vie: 180, sab: 160 },
  { producto: "Baby Bok",       lun: 140, mar: 120, mie: 100, jue: 100, vie: 80,  sab: 80 },
  { producto: "Shanghai Bok",   lun: 160, mar: 140, mie: 120, jue: 100, vie: 80,  sab: 60 },
  { producto: "Napa",           lun: 60,  mar: 50,  mie: 40,  jue: 40,  vie: 30,  sab: 20 },
  { producto: "Coliflor China", lun: 40,  mar: 40,  mie: 30,  jue: 30,  vie: 20,  sab: 20 },
  { producto: "Otros",          lun: 300, mar: 260, mie: 220, jue: 180, vie: 120, sab: 60 },
];

type Camion = {
  id: string;
  dia: string;
  cliente: string;
  productos: string;
  cajas: number;
  productores: string;
};

const CAMIONES: Camion[] = [
  { id: "CAM-520", dia: "Lun 19", cliente: "Fresh Direct", productos: "Bok 240 · Baby 60 · Napa 40",      cajas: 340, productores: "JAV, Daily Veggies" },
  { id: "CAM-521", dia: "Lun 19", cliente: "Trudeau",      productos: "Bok 180 · Baby 80 · Coliflor 40",  cajas: 300, productores: "JAV, Plantisano" },
  { id: "CAM-522", dia: "Mar 20", cliente: "Grubmarket",   productos: "Bok 200 · Shanghai 180 · Napa 40", cajas: 420, productores: "JAV, Daily Veggies" },
  { id: "CAM-523", dia: "Mar 20", cliente: "YW Intl",      productos: "Bok 160 · Baby 60 · Choy Mieu 80", cajas: 300, productores: "JAV, Plantisano" },
  { id: "CAM-524", dia: "Mié 21", cliente: "Manley",       productos: "Bok 220 · Napa 60",                cajas: 280, productores: "MAFE, JAV" },
  { id: "CAM-525", dia: "Mié 21", cliente: "Green Leaf",   productos: "Bok 200 · Celtuce 40",             cajas: 240, productores: "Daily Veggies, A.Jimenez" },
  { id: "CAM-526", dia: "Mié 21", cliente: "Fresh Direct", productos: "Bok 200 · Baby 80",                cajas: 280, productores: "Daily Veggies, JAV" },
  { id: "CAM-527", dia: "Jue 22", cliente: "YW Intl",      productos: "Bok 240 · Choy Mieu 80",           cajas: 320, productores: "JAV, Plantisano" },
  { id: "CAM-528", dia: "Jue 22", cliente: "HJ Produce",   productos: "Bok 120 · Coliflor 40",            cajas: 160, productores: "JAV, Plantisano" },
];

const TRANSPORTISTAS = [
  { nombre: "Transportes Norte",   camiones: 4, capacidad: "6 · OK" },
  { nombre: "Logística del Centro", camiones: 3, capacidad: "4 · OK" },
  { nombre: "Refrigerados MX",     camiones: 2, capacidad: "3 · OK" },
];

const total = (f: ProyeccionFila) => f.lun + f.mar + f.mie + f.jue + f.vie + f.sab;
const totDia = (k: keyof Omit<ProyeccionFila, "producto">) =>
  PROYECCION.reduce((acc, f) => acc + f[k], 0);

export default function PlanificadorPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Planificador AI v3 · semana 21"
          subtitle="Tier 3 Operativo · Caso AI #2 · sábado 17 mayo · plan generado automáticamente con pronóstico Néstor"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <CheckCircle2 size={16} />
          Aprobar y enviar
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Total cajas semana" value="4,240" sub="Pronóstico Néstor + 10% buffer" />
        <KpiCard variant="info" label="Camiones planeados" value="9" sub="2 lun · 2 mar · 3 mié · 2 jue" />
        <KpiCard variant="success" label="Cobertura demanda" value="100%" sub="Todos los clientes cubiertos" />
        <KpiCard variant="warning" label="Cambios vs programa" value="3" sub="2 consultar · 1 solo avisar" />
      </section>

      <div className="mb-5">
        <DataPanel title="Paso 1 · Proyección diaria de cosecha">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Pronóstico Néstor con margen ±10% · cajas/día por producto.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((d) => (
                    <th key={d} className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">{d}</th>
                  ))}
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Total</th>
                </tr>
              </thead>
              <tbody>
                {PROYECCION.map((f, i) => (
                  <tr
                    key={f.producto}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-medium">{f.producto}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.lun}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.mar}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.mie}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.jue}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.vie}</td>
                    <td className="px-3 py-2 text-right font-tabular">{f.sab}</td>
                    <td className="px-3 py-2 text-right font-tabular font-semibold">
                      {total(f).toLocaleString("en-US")}
                    </td>
                  </tr>
                ))}
                <tr className="bg-[var(--color-bg-info)] border-t-2 border-[var(--color-primary)] font-semibold">
                  <td className="px-3 py-3 text-[var(--color-primary)]">Total día</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("lun").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("mar").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("mie").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("jue").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("vie").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">{totDia("sab").toLocaleString("en-US")}</td>
                  <td className="px-3 py-3 text-right font-tabular text-[var(--color-primary)]">4,240</td>
                </tr>
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Paso 2 · Decisión 9 camiones · mix óptimo">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Camión</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Día</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Cliente</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productos</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Cajas</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productores</th>
                </tr>
              </thead>
              <tbody>
                {CAMIONES.map((c, i) => (
                  <tr
                    key={c.id}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-mono text-[12px] font-semibold">{c.id}</td>
                    <td className="px-3 py-2 font-tabular">{c.dia}</td>
                    <td className="px-3 py-2 font-medium">{c.cliente}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{c.productos}</td>
                    <td className="px-3 py-2 text-right font-tabular font-semibold">{c.cajas}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{c.productores}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Paso 3 · Asignación transportistas">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-5">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-[13px]">
                <thead>
                  <tr className="bg-[var(--color-primary)] text-white">
                    <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Transportista</th>
                    <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Camiones</th>
                    <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Capacidad</th>
                  </tr>
                </thead>
                <tbody>
                  {TRANSPORTISTAS.map((t, i) => (
                    <tr
                      key={t.nombre}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 font-medium">{t.nombre}</td>
                      <td className="px-3 py-2 text-right font-tabular">{t.camiones}</td>
                      <td className="px-3 py-2 text-[var(--color-success)] font-medium">{t.capacidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Callout variant="success">
              <strong>Sin desborde</strong> · capacidad precontratada
              suficiente. Prospectador 24/7 no requerido esta semana.
            </Callout>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Paso 4 · Proformas generadas">
          <div className="p-5">
            <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-3">
              9 proformas con MIDs + folios + datos fiscales listas para envío.
              Revisa antes de aprobar.
            </p>
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-3 py-1.5 rounded-[var(--radius-md)] inline-flex items-center gap-2"
              >
                <FileText size={14} />
                Ver proforma CAM-520 (Fresh Direct)
              </button>
              <button
                type="button"
                className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-3 py-1.5 rounded-[var(--radius-md)] inline-flex items-center gap-2"
              >
                <Eye size={14} />
                Ver todas
              </button>
            </div>
          </div>
        </DataPanel>
      </div>

      <Callout variant="warning">
        <strong>2 clientes requieren consulta antes de envío:</strong> Fresh
        Direct (flag consultar · cambio +5% volumen) y Trudeau (flag consultar ·
        cambio +8% volumen). WhatsApp con plantilla auto-generada listo para
        enviar después de tu aprobación.
      </Callout>
    </div>
  );
}

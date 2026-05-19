import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Plus, Camera, MapPin, PenLine, Check, X, CheckCircle2, Wifi } from "lucide-react";

const CHECKLIST = [
  { ok: true, label: "Estado del cultivo · saludable" },
  { ok: true, label: "Densidad de plantas adecuada" },
  { ok: true, label: "Sin presencia de plagas" },
  { ok: true, label: "Riego al día" },
  { ok: true, label: "Fertilización al día" },
  { ok: true, label: "Etapa fenológica correcta" },
  { ok: true, label: "Tamaño esperado" },
];

const SIGUIENTES = [
  { hora: "14:30", productor: "MAFE (Maria Rivas)",   ubicacion: "Romita",          motivo: "Alerta NDVI bajo sector 3", variant: "warning" as const },
  { hora: "16:00", productor: "Daniel Zermeño",        ubicacion: "San Cristóbal",  motivo: "Visita programa rutina",     variant: "info" as const },
];

export default function AppAgronomoPage() {
  return (
    <div className="max-w-[900px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="App Agrónomo · Néstor"
          subtitle="Tier 3 Operativo · App móvil · jueves 14 mayo · 5 visitas programadas hoy"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Plus size={16} />
          Nueva visita
        </button>
      </div>

      <div className="mb-4 flex items-center gap-2 text-[12px] text-[var(--color-text-secondary)]">
        <Wifi size={14} className="text-[var(--color-success)]" />
        Online · sincronizado · 4 visitas guardadas offline anoche se subieron al volver señal
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
        <KpiCard label="Visitas hoy" value="3 / 5" sub="JAV ✓ · Plantisano ✓ · Daily Veggies ✓" />
        <KpiCard variant="success" label="Lotes liberados" value="7" sub="Pueden cosechar mañana" />
        <KpiCard variant="warning" label="Lotes con alerta" value="3" sub="NDVI bajo · revisar" />
        <KpiCard variant="danger" label="Lotes rechazados" value="1" sub="Plaga detectada" />
      </section>

      <div className="mb-5">
        <DataPanel title="Visita actual · JAV sector 27-A · Shanghai Mieu">
          <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--color-secondary)] mb-3">
                Checklist visita
              </h3>
              <ul className="space-y-1.5 text-[13px]">
                {CHECKLIST.map((item) => (
                  <li key={item.label} className="flex items-start gap-2">
                    {item.ok ? (
                      <Check size={16} className="text-[var(--color-success)] mt-0.5 shrink-0" />
                    ) : (
                      <X size={16} className="text-[var(--color-danger)] mt-0.5 shrink-0" />
                    )}
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[14px] font-semibold text-[var(--color-secondary)] mb-3">
                Datos capturados
              </h3>
              <table className="w-full text-[13px]">
                <tbody>
                  <tr className="border-b border-[var(--color-border-light)]">
                    <td className="py-2 text-[var(--color-text-secondary)]">SUP. REAL</td>
                    <td className="py-2 text-right">
                      <strong className="font-tabular">0.77 ha</strong>
                      <span className="text-[11px] text-[var(--color-text-tertiary)]"> vs 1.16 plan</span>
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--color-border-light)]">
                    <td className="py-2 text-[var(--color-text-secondary)]">Fecha real plantación</td>
                    <td className="py-2 text-right font-tabular">03-oct-2025</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border-light)]">
                    <td className="py-2 text-[var(--color-text-secondary)]">Estado actual</td>
                    <td className="py-2 text-right">
                      <Badge variant="success">Saludable</Badge>
                    </td>
                  </tr>
                  <tr className="border-b border-[var(--color-border-light)]">
                    <td className="py-2 text-[var(--color-text-secondary)]">NDVI último</td>
                    <td className="py-2 text-right font-tabular">0.78 (estable)</td>
                  </tr>
                  <tr className="border-b border-[var(--color-border-light)]">
                    <td className="py-2 text-[var(--color-text-secondary)]">Estimación cosecha</td>
                    <td className="py-2 text-right font-tabular">12-nov-2025</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-[var(--color-text-secondary)]">Cajas estimadas</td>
                    <td className="py-2 text-right font-tabular">240 cj</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="px-5 pb-5 flex gap-2 flex-wrap">
            <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
              <Camera size={16} />
              Tomar foto del lote
            </button>
            <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
              <MapPin size={16} />
              Marcar polígono GPS
            </button>
            <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
              <PenLine size={16} />
              Agregar observación
            </button>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Decisión de liberación para cosecha">
          <div className="p-5">
            <Callout variant="success">
              <strong>✅ Lote liberado para cosecha</strong> · Producto puede
              cosecharse el viernes 15-mayo. Cliente Fresh Direct asignado
              (CAM-520 sábado).
            </Callout>
            <div className="flex gap-2 mt-3 flex-wrap">
              <button className="bg-[var(--color-success)] hover:opacity-90 text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
                <CheckCircle2 size={16} />
                Confirmar liberación
              </button>
              <button className="bg-white border border-[var(--color-danger)] text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
                <X size={16} />
                Rechazar lote (con foto)
              </button>
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Siguientes visitas hoy">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Hora</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productor</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Ubicación</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Motivo</th>
                </tr>
              </thead>
              <tbody>
                {SIGUIENTES.map((v, i) => (
                  <tr
                    key={v.hora}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-tabular font-semibold">{v.hora}</td>
                    <td className="px-3 py-2">{v.productor}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{v.ubicacion}</td>
                    <td className="px-3 py-2">
                      <Badge variant={v.variant}>{v.motivo}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <Callout variant="info">
        App offline-first · puedes capturar visitas sin señal · todo se
        sincroniza automáticamente cuando vuelve la red. Foto + GPS + bitácora
        se guardan localmente.
      </Callout>
    </div>
  );
}

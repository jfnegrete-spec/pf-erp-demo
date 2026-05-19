import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { Map, Satellite, CloudRain, Bot } from "lucide-react";

type DiaClima = {
  dia: string;
  tempMax: number;
  tempMin: number;
  lluviaMm: number;
  alerta?: { variant: "warning" | "danger"; label: string };
};

const CLIMA_7D: DiaClima[] = [
  { dia: "Vie 15", tempMax: 28, tempMin: 12, lluviaMm: 0 },
  { dia: "Sáb 16", tempMax: 29, tempMin: 13, lluviaMm: 0 },
  { dia: "Dom 17", tempMax: 30, tempMin: 14, lluviaMm: 2 },
  { dia: "Lun 18", tempMax: 27, tempMin: 12, lluviaMm: 15, alerta: { variant: "warning", label: "⚠️ Lluvia" } },
  { dia: "Mar 19", tempMax: 24, tempMin: 10, lluviaMm: 22, alerta: { variant: "danger", label: "⚠️ Lluvia fuerte" } },
  { dia: "Mié 20", tempMax: 26, tempMin: 11, lluviaMm: 5 },
  { dia: "Jue 21", tempMax: 28, tempMin: 12, lluviaMm: 0 },
];

// Polígonos GPS simplificados (esquema schematico — no geo real)
const LOTES_POLIGONOS = [
  { id: "JAV-27A", label: "JAV-27A · Shanghai Mieu", color: "#B8741E", points: "150,80 290,75 310,160 165,170", ndvi: 0.78 },
  { id: "DV-A1",   label: "DV-A1 · Bok Choy",        color: "#1F7A3D", points: "60,200 200,195 215,290 80,300", ndvi: 0.82 },
  { id: "DZ-N2",   label: "DZ-N2 · Coliflor",        color: "#B73B3B", points: "340,210 480,200 495,300 360,310", ndvi: 0.45 },
  { id: "PL-B5",   label: "PL-B5 · Baby Bok",        color: "#B8741E", points: "510,90 640,80 655,180 525,190", ndvi: 0.58 },
];

export default function NdviClimaPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="NDVI satelital + clima · lote JAV-27A"
          subtitle="Tier 3 Operativo · Caso AI #12 · Shanghai Mieu · última toma 12-may · próxima 17-may"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Map size={16} />
          Ver mapa completo
        </button>
      </div>

      {/* Mapa esquemático con polígonos */}
      <div className="mb-5">
        <DataPanel title="🛰️ Mapa de lotes monitoreados · La Escondida + Romita + San Cristóbal">
          <div className="p-5">
            <div className="relative w-full rounded-[var(--radius-md)] overflow-hidden border border-[var(--color-border-light)] bg-gradient-to-br from-[#E8F0E4] to-[#F5F1E8]">
              <svg
                viewBox="0 0 720 360"
                preserveAspectRatio="xMidYMid meet"
                className="w-full h-[320px]"
              >
                {/* fondo cuadrícula */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D8D4C8" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="720" height="360" fill="url(#grid)" opacity="0.5" />

                {/* polígonos de lotes */}
                {LOTES_POLIGONOS.map((l) => (
                  <g key={l.id}>
                    <polygon
                      points={l.points}
                      fill={l.color}
                      fillOpacity="0.35"
                      stroke={l.color}
                      strokeWidth="2"
                    />
                  </g>
                ))}
                {/* labels */}
                <text x="170" y="125" fontSize="11" fill="#2A2A2A" fontWeight="600">JAV-27A</text>
                <text x="170" y="140" fontSize="10" fill="#6B6B6B">NDVI 0.78 ↘</text>

                <text x="90" y="245" fontSize="11" fill="#2A2A2A" fontWeight="600">DV-A1</text>
                <text x="90" y="260" fontSize="10" fill="#6B6B6B">NDVI 0.82 ✓</text>

                <text x="380" y="255" fontSize="11" fill="#B73B3B" fontWeight="600">DZ-N2</text>
                <text x="380" y="270" fontSize="10" fill="#B73B3B">NDVI 0.45 ⚠</text>

                <text x="540" y="135" fontSize="11" fill="#2A2A2A" fontWeight="600">PL-B5</text>
                <text x="540" y="150" fontSize="10" fill="#6B6B6B">NDVI 0.58 ↘</text>
              </svg>
            </div>
            <div className="flex flex-wrap gap-3 mt-3 text-[12px] text-[var(--color-text-secondary)]">
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-sm bg-[#1F7A3D]/40 border border-[#1F7A3D]" />
                Saludable (NDVI ≥ 0.70)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-sm bg-[#B8741E]/40 border border-[#B8741E]" />
                Vigilar (0.55-0.69)
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-sm bg-[#B73B3B]/40 border border-[#B73B3B]" />
                Crítico (&lt; 0.55)
              </span>
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <DataPanel title="🛰️ NDVI actual · 12-may-2026">
          <div className="p-5">
            <div
              className="h-[80px] rounded-[var(--radius-md)] mb-4"
              style={{
                background:
                  "linear-gradient(to right, #c1f5c1 0%, #66b566 50%, #2d7a2d 100%)",
              }}
            />
            <table className="w-full text-[13px]">
              <tbody>
                <tr className="border-b border-[var(--color-border-light)]">
                  <td className="py-2 text-[var(--color-text-secondary)]">NDVI promedio lote</td>
                  <td className="py-2 text-right">
                    <strong className="font-tabular text-[16px]">0.78</strong>
                  </td>
                </tr>
                <tr className="border-b border-[var(--color-border-light)]">
                  <td className="py-2 text-[var(--color-text-secondary)]">NDVI mínimo (zona)</td>
                  <td className="py-2 text-right font-tabular">0.71</td>
                </tr>
                <tr className="border-b border-[var(--color-border-light)]">
                  <td className="py-2 text-[var(--color-text-secondary)]">NDVI máximo (zona)</td>
                  <td className="py-2 text-right font-tabular">0.84</td>
                </tr>
                <tr className="border-b border-[var(--color-border-light)]">
                  <td className="py-2 text-[var(--color-text-secondary)]">Cambio semana</td>
                  <td className="py-2 text-right">
                    <Badge variant="warning">−5%</Badge>
                  </td>
                </tr>
                <tr>
                  <td className="py-2 text-[var(--color-text-secondary)]">Estado general</td>
                  <td className="py-2 text-right">
                    <Badge variant="warning">Vigilar</Badge>
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="flex items-center gap-2 mt-4 text-[12px] text-[var(--color-text-secondary)]">
              <Satellite size={14} />
              Sentinel-2 · resolución 10m · cobertura cada 5 días
            </div>
          </div>
        </DataPanel>

        <DataPanel title="🌤️ Clima 7 días · La Escondida">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Día</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Temp</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Lluvia</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Alerta</th>
                </tr>
              </thead>
              <tbody>
                {CLIMA_7D.map((d, i) => (
                  <tr
                    key={d.dia}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-medium">{d.dia}</td>
                    <td className="px-3 py-2 text-right font-tabular">
                      {d.tempMax}°/{d.tempMin}°
                    </td>
                    <td className="px-3 py-2 text-right font-tabular">{d.lluviaMm} mm</td>
                    <td className="px-3 py-2">
                      {d.alerta ? (
                        <Badge variant={d.alerta.variant}>{d.alerta.label}</Badge>
                      ) : (
                        <span className="text-[var(--color-text-tertiary)]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-5 py-3 flex items-center gap-2 text-[12px] text-[var(--color-text-secondary)]">
              <CloudRain size={14} />
              OpenWeather API · actualizado hace 2h
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="🤖 Recomendaciones AI · 4 acciones sugeridas">
          <div className="p-5 space-y-4">
            <div>
              <Callout variant="warning">
                <strong>Acción 1 · Riego inmediato:</strong> NDVI bajó 5% + 7
                días sin lluvia. Aplicar riego{" "}
                <span className="font-tabular">25 mm</span> en zona crítica sur
                del lote hoy. Lluvia esperada lunes ayudará pero hay 3 días sin
                agua.
              </Callout>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]"
                >
                  Marcar como hecho
                </button>
                <button
                  type="button"
                  className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]"
                >
                  Programar para mañana
                </button>
              </div>
            </div>

            <div>
              <Callout variant="info">
                <strong>Acción 2 · Pausar fumigación:</strong> Pronóstico lluvia{" "}
                <span className="font-tabular">22 mm</span> martes. Si planeaste
                fumigar lunes, pasar a viernes 22-may (después de lluvia). Evita
                pérdida producto.
              </Callout>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]"
                >
                  Aceptar recomendación
                </button>
              </div>
            </div>

            <div>
              <Callout variant="info">
                <strong>Acción 3 · Adelantar cosecha 2 días:</strong> Grados-día
                acumulados sugieren madurez óptima 19-mayo (vs teórico
                21-mayo). Considera cosechar martes en vez de jueves.
              </Callout>
              <div className="flex gap-2 mt-2">
                <button
                  type="button"
                  className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]"
                >
                  Discutir con CFO
                </button>
                <button
                  type="button"
                  className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[12px] font-medium px-3 py-1.5 rounded-[var(--radius-sm)]"
                >
                  Mantener fecha
                </button>
              </div>
            </div>

            <Callout variant="success">
              <strong>Acción 4 · Lote en general saludable:</strong> A pesar de
              caída 5% NDVI, el lote sigue en rango óptimo (
              <span className="font-tabular">0.78</span>). No requiere
              intervenciones drásticas. Solo monitorear con próxima toma.
            </Callout>
          </div>
        </DataPanel>
      </div>

      <Callout variant="info">
        <span className="inline-flex items-center gap-2">
          <Bot size={16} />
          <strong>Productor notificado:</strong>
        </span>{" "}
        JAV recibió WhatsApp con foto satelital + valor NDVI + delta + las 4
        acciones. Está al tanto y va a ejecutar acción 1 hoy.
      </Callout>
    </div>
  );
}

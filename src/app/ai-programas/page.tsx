import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Sparkles, ArrowRight } from "lucide-react";

type CatalogoProducto = {
  producto: string;
  variedad: string;
  metodo: "Plantación" | "Siembra";
  diasCosecha: number;
  pobHa: string;
  semillasHa: string;
  rendCjHa: number;
};

const CATALOGO_A: CatalogoProducto[] = [
  { producto: "Bok Choy", variedad: "TALL BOK SLO", metodo: "Plantación", diasCosecha: 60, pobHa: "80,000", semillasHa: "89,600", rendCjHa: 1200 },
  { producto: "Baby Bok Choy", variedad: "SNOW BOK", metodo: "Plantación", diasCosecha: 45, pobHa: "187,975", semillasHa: "220,000", rendCjHa: 1400 },
  { producto: "Shanghai Bok Choy", variedad: "SAN FAN", metodo: "Plantación", diasCosecha: 45, pobHa: "527,888", semillasHa: "220,000", rendCjHa: 1500 },
  { producto: "Shanghai Mieu", variedad: "PETITE STAR", metodo: "Siembra", diasCosecha: 40, pobHa: "680,000", semillasHa: "884,000", rendCjHa: 1500 },
  { producto: "Choy Mieu", variedad: "HOTAU IMPR", metodo: "Siembra", diasCosecha: 42, pobHa: "700,000", semillasHa: "910,000", rendCjHa: 1100 },
  { producto: "Napa", variedad: "CHUN YEON GOLD", metodo: "Plantación", diasCosecha: 65, pobHa: "65,000", semillasHa: "126,750", rendCjHa: 950 },
  { producto: "Baby Napa", variedad: "QD6", metodo: "Plantación", diasCosecha: 45, pobHa: "133,000", semillasHa: "139,650", rendCjHa: 1100 },
  { producto: "Coliflor China", variedad: "SONG", metodo: "Plantación", diasCosecha: 70, pobHa: "50,000", semillasHa: "52,500", rendCjHa: 650 },
  { producto: "Celtuce", variedad: "PURPLE SWORD", metodo: "Plantación", diasCosecha: 55, pobHa: "80,000", semillasHa: "88,000", rendCjHa: 450 },
  { producto: "Flat Cabbage", variedad: "IMPERIAL JADE", metodo: "Plantación", diasCosecha: 75, pobHa: "14,906", semillasHa: "55,000", rendCjHa: 800 },
  { producto: "Snow Pea Tips", variedad: "a definir", metodo: "Siembra", diasCosecha: 50, pobHa: "por calibrar", semillasHa: "por calibrar", rendCjHa: 350 },
];

type CatalogoProductor = {
  productor: string;
  ubicacion: string;
  supHa: string;
  productos: string;
  ventana: string;
};

const CATALOGO_B: CatalogoProductor[] = [
  { productor: "JAV (R.Monter/A.Montoya)", ubicacion: "La Escondida", supHa: "12 ha", productos: "Shanghai Mieu, Choy Mieu, Coliflor, Big Bok, Napa", ventana: "oct - mar" },
  { productor: "Plantisano (I.Padilla)", ubicacion: "Romita", supHa: "10 ha", productos: "Coliflor China, Shanghai, Mieu", ventana: "sep - feb" },
  { productor: "Daily Veggies (E.Hernández)", ubicacion: "San Aparicio", supHa: "9 ha", productos: "Baby Bok, Shanghai Bok, Coliflor, Flat Cabbage", ventana: "sep - feb" },
  { productor: "Maria Rivas / MAFE", ubicacion: "Romita", supHa: "8 ha", productos: "Big Bok, Napa, Celtuce, Coliflor China", ventana: "sep - feb" },
  { productor: "Daniel Zermeño Fox", ubicacion: "San Cristóbal", supHa: "8 ha", productos: "Big Bok, Napa, Baby Napa, Celtuce", ventana: "oct - mar" },
  { productor: "A.Jimenez / Agrijiusa", ubicacion: "Celaya", supHa: "7 ha", productos: "Baby Napa, Celtuce, Big Bok, Napa", ventana: "sep - feb" },
  { productor: "Rufino", ubicacion: "Valle Santiago", supHa: "5 ha", productos: "Baby Bok, Shanghai Bok", ventana: "mar - may" },
  { productor: "Ing. Julio (de M.Rivas)", ubicacion: "Abasolo", supHa: "3 ha", productos: "Napa, Big Bok", ventana: "oct - feb" },
  { productor: "Alvaro Manzano", ubicacion: "Pendiente", supHa: "2.5 ha", productos: "Coliflor China", ventana: "ene - mar" },
  { productor: "Fernando García (nuevo)", ubicacion: "Valle Santiago", supHa: "0.5 ha", productos: "Snow Pea Tips · prueba", ventana: "por definir" },
  { productor: "3 productores más", ubicacion: "varias", supHa: "3 ha", productos: "Mix complementario", ventana: "variable" },
];

export default function AiProgramasPage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Catálogos estándar · inputs para AI"
          subtitle="Pre-temporada · Setup · captura una sola vez · alimenta generación automática de programas"
        />
        <Link
          href="/programa-productores"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <Sparkles size={16} />
          Generar 12 programas con AI
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="mb-5">
        <Callout variant="info">
          <strong>Principio AI-first:</strong> Capturas estos catálogos una sola
          vez. La AI cruza demanda PT-1 × productos × productores y genera
          automáticamente los 12 programas individuales (~247 posturas
          escalonadas) en segundos. Cero captura manual de programas.
        </Callout>
      </div>

      <div className="mb-5">
        <DataPanel title="Catálogo A · estándar por producto">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Datos técnicos por producto que la AI usa para calcular fechas
            inversas y semillas requeridas.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Producto</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Variedad</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Método</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Días cosecha</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Pob/ha</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Semillas/ha</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Rendim cj/ha</th>
                </tr>
              </thead>
              <tbody>
                {CATALOGO_A.map((p, i) => (
                  <tr
                    key={p.producto}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-medium">{p.producto}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.variedad}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.metodo}</td>
                    <td className="px-3 py-2 text-right font-tabular">{p.diasCosecha}</td>
                    <td className="px-3 py-2 text-right font-tabular">{p.pobHa}</td>
                    <td className="px-3 py-2 text-right font-tabular">{p.semillasHa}</td>
                    <td className="px-3 py-2 text-right font-tabular">{p.rendCjHa.toLocaleString("en-US")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Catálogo B · capacidad productores">
          <div className="px-5 py-3 text-[12.5px] text-[var(--color-text-secondary)]">
            Qué productos cada productor sabe hacer · superficie disponible ·
            ventana siembra.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productor</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Ubicación</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Sup. total</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Productos que sabe hacer</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Ventana siembra</th>
                </tr>
              </thead>
              <tbody>
                {CATALOGO_B.map((p, i) => (
                  <tr
                    key={p.productor}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                    } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                  >
                    <td className="px-3 py-2 font-medium">{p.productor}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.ubicacion}</td>
                    <td className="px-3 py-2 text-right font-tabular font-semibold">{p.supHa}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.productos}</td>
                    <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.ventana}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      <Callout variant="success">
        Catálogos completos · listo para generar 12 programas automáticamente.
        La AI respetará: capacidad técnica de cada productor, prioridad por
        Producer Score alto para premium, diversificación entre 2-3 productores
        por producto (riesgo), ventana de siembra natural, escalonamiento de
        posturas para flujo continuo cosecha.
      </Callout>
    </div>
  );
}

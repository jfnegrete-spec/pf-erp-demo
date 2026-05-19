import { PageHeader } from "@/components/PageHeader";
import { KpiCard } from "@/components/KpiCard";
import { Callout } from "@/components/Callout";
import { DataPanel } from "@/components/DataPanel";
import { Badge } from "@/components/DataTable";
import { ClipboardEdit, Camera, MapPin, Thermometer } from "lucide-react";

type Liquidation = {
  shipment: string;
  date: string;
  product: string;
  cases: number;
  daysSince: number;
};

const PENDING: Liquidation[] = [
  { shipment: "CAM-509", date: "Apr 24", product: "Bok Choy · Baby Bok",    cases: 320, daysSince: 20 },
  { shipment: "CAM-512", date: "Apr 29", product: "Bok Choy · Napa",        cases: 280, daysSince: 15 },
  { shipment: "CAM-514", date: "May 4",  product: "Baby Bok · Shanghai",    cases: 340, daysSince: 10 },
];

const TRACKING = [
  { id: "CAM-520", origin: "GTO, MX", destination: "NYC, NY", status: "In transit · McAllen TX", eta: "May 16, 6:30 AM", tempC: 2.4, lat: 26.20, lng: -98.23 },
];

function badgeForDays(d: number): "danger" | "warning" | "info" {
  if (d >= 18) return "danger";
  if (d >= 14) return "warning";
  return "info";
}

export default function PortalClientePage() {
  return (
    <div className="max-w-[1300px] mx-auto">
      <div className="flex items-start justify-between gap-4 flex-wrap mb-2">
        <PageHeader
          title="Customer Portal · Fresh Direct"
          subtitle="Tier 2 · Client Portal · NYC · Portal in English · Active program · Captures own liquidations"
        />
        <button
          type="button"
          className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] transition-colors mt-1 inline-flex items-center gap-2"
        >
          <ClipboardEdit size={16} />
          Capture liquidation
        </button>
      </div>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <KpiCard label="Active program" value="2,420 cs" sub="May 2026 · Bok Choy + 4 more" />
        <KpiCard variant="success" label="Fill rate YTD" value="98.2%" sub="+1.5% vs last season" />
        <KpiCard variant="warning" label="Pending liquidations" value="3" sub="CAM-509, CAM-512, CAM-514" />
        <KpiCard variant="info" label="Next shipment ETA" value="May 16" sub="CAM-520 · 240 cs Bok + 60 Baby" />
      </section>

      {/* Shipment tracking */}
      <div className="mb-5">
        <DataPanel title="Live shipment tracking · CAM-520">
          <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            <div className="lg:col-span-2 rounded-[var(--radius-md)] border border-[var(--color-border-light)] bg-gradient-to-br from-[#E8F0E4] to-[#F5F1E8] p-4">
              <svg viewBox="0 0 600 220" preserveAspectRatio="xMidYMid meet" className="w-full h-[200px]">
                <defs>
                  <pattern id="cgrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#D8D4C8" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="600" height="220" fill="url(#cgrid)" opacity="0.5" />
                {/* Route */}
                <path d="M 80 180 Q 240 80 420 60 L 540 40" fill="none" stroke="#2E5E3E" strokeWidth="2.5" strokeDasharray="6 4" />
                {/* Origin */}
                <circle cx="80" cy="180" r="7" fill="#2E5E3E" />
                <text x="92" y="184" fontSize="11" fill="#2A2A2A" fontWeight="600">GTO, MX</text>
                <text x="92" y="198" fontSize="10" fill="#6B6B6B">Origin · May 12</text>
                {/* McAllen current */}
                <circle cx="280" cy="110" r="9" fill="#B8741E" />
                <circle cx="280" cy="110" r="14" fill="#B8741E" fillOpacity="0.3">
                  <animate attributeName="r" values="9;18;9" dur="2s" repeatCount="indefinite" />
                </circle>
                <text x="294" y="110" fontSize="11" fill="#B8741E" fontWeight="700">McAllen TX</text>
                <text x="294" y="124" fontSize="10" fill="#6B6B6B">Now · 2.4°C</text>
                {/* NYC */}
                <circle cx="540" cy="40" r="7" fill="#9B9B9B" />
                <text x="496" y="32" fontSize="11" fill="#2A2A2A" fontWeight="600">NYC, NY</text>
                <text x="492" y="58" fontSize="10" fill="#6B6B6B">ETA May 16</text>
              </svg>
            </div>
            <div className="flex flex-col gap-2 justify-center">
              {TRACKING.map((t) => (
                <div key={t.id} className="text-[13px] space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[var(--color-primary)]" />
                    <span className="text-[var(--color-text-secondary)]">{t.status}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer size={14} className="text-[var(--color-info)]" />
                    <span className="font-tabular">{t.tempC.toFixed(1)}°C · target 1-4°C</span>
                  </div>
                  <div className="font-tabular text-[12px] text-[var(--color-text-tertiary)]">
                    GPS {t.lat.toFixed(2)}, {t.lng.toFixed(2)}
                  </div>
                  <div className="pt-2 mt-2 border-t border-[var(--color-border-light)]">
                    <div className="text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">ETA</div>
                    <div className="font-tabular font-semibold">{t.eta}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="Pending liquidations · capture now">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr className="bg-[var(--color-primary)] text-white">
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Shipment</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Date</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Product</th>
                  <th className="px-3 py-2 text-right uppercase text-[11px] tracking-wider">Cases shipped</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Days since</th>
                  <th className="px-3 py-2 text-left uppercase text-[11px] tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody>
                {PENDING.map((p, i) => {
                  const v = badgeForDays(p.daysSince);
                  return (
                    <tr
                      key={p.shipment}
                      className={`${
                        i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]"
                      } hover:bg-[var(--color-bg-info)] border-b border-[var(--color-border-light)]`}
                    >
                      <td className="px-3 py-2 font-semibold font-mono text-[12px]">{p.shipment}</td>
                      <td className="px-3 py-2 font-tabular">{p.date}</td>
                      <td className="px-3 py-2 text-[var(--color-text-secondary)]">{p.product}</td>
                      <td className="px-3 py-2 text-right font-tabular">{p.cases}</td>
                      <td className="px-3 py-2">
                        <Badge variant={v}>{p.daysSince} days</Badge>
                      </td>
                      <td className="px-3 py-2">
                        {p.daysSince >= 14 ? (
                          <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[11.5px] font-medium px-3 py-1 rounded-[var(--radius-sm)]">
                            Capture now
                          </button>
                        ) : (
                          <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[11.5px] font-medium px-3 py-1 rounded-[var(--radius-sm)]">
                            Capture later
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </DataPanel>
      </div>

      {/* Liquidation form */}
      <div className="mb-5">
        <DataPanel title="Liquidation form · CAM-512 (example)">
          <div className="p-5">
            <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-3">
              All fields pre-filled from proforma · please complete the missing data.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                  Cases shipped (auto)
                </label>
                <input
                  defaultValue="280"
                  disabled
                  className="w-full px-3 py-2 text-[13px] font-tabular border border-[var(--color-border)] rounded-[var(--radius-sm)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                  Cases sold (you fill)
                </label>
                <input
                  defaultValue="276"
                  className="w-full px-3 py-2 text-[13px] font-tabular border-2 border-[var(--color-primary)] rounded-[var(--radius-sm)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                  Average price USD/cs (you fill)
                </label>
                <input
                  defaultValue="13.40"
                  className="w-full px-3 py-2 text-[13px] font-tabular border-2 border-[var(--color-primary)] rounded-[var(--radius-sm)] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                  Quality discount %
                </label>
                <input
                  defaultValue="0"
                  className="w-full px-3 py-2 text-[13px] font-tabular border border-[var(--color-border)] rounded-[var(--radius-sm)]"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[11.5px] font-semibold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1">
                  Discount reason (if any)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. 4 cases rejected due to wilting · attaching photo"
                  className="w-full px-3 py-2 text-[13px] border border-[var(--color-border)] rounded-[var(--radius-sm)] resize-y"
                />
              </div>
            </div>

            <div className="mt-4">
              <Callout variant="success">
                <strong>AI validation:</strong> Price $13.40 is within market
                range ($13.20-$13.80 NYC). Spread vs proforma: −$0.10
                (acceptable). Ready to submit.
              </Callout>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-light)] text-white text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)]">
                Submit liquidation
              </button>
              <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)]">
                Save draft
              </button>
            </div>
          </div>
        </DataPanel>
      </div>

      <div className="mb-5">
        <DataPanel title="File a quality claim (if needed)">
          <div className="p-5">
            <p className="text-[12.5px] text-[var(--color-text-secondary)] mb-3">
              Report quality issue with photo · producer is notified immediately.
            </p>
            <button className="bg-white border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-bg-info)] text-[13px] font-medium px-4 py-2 rounded-[var(--radius-md)] inline-flex items-center gap-2">
              <Camera size={16} />
              Open claim form
            </button>
          </div>
        </DataPanel>
      </div>

      <Callout variant="info">
        Everything you submit here is reviewed by AI for plausibility before
        reaching the Produce First team. Average response time on claims: under
        4 hours.
      </Callout>
    </div>
  );
}

import { PageHeader } from "@/components/PageHeader";
import { Construction } from "lucide-react";

export function Placeholder({ title }: { title: string }) {
  return (
    <div className="max-w-[1000px] mx-auto">
      <PageHeader title={title} subtitle="Próximamente · Fase 2" />
      <div className="bg-white border border-[var(--color-border-light)] rounded-[var(--radius-lg)] p-10 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[var(--color-bg-info)] text-[var(--color-primary)] mb-4">
          <Construction size={28} strokeWidth={1.75} />
        </div>
        <h2 className="text-[18px] mb-2">En construcción</h2>
        <p className="text-[var(--color-text-secondary)] text-[14px]">
          Esta pantalla se completará en la siguiente fase de construcción.
        </p>
      </div>
    </div>
  );
}

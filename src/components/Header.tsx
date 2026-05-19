import { Leaf } from "lucide-react";

export function Header() {
  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white border-b border-[var(--color-border-light)] shrink-0">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-md bg-[var(--color-primary)] flex items-center justify-center text-white">
          <Leaf size={16} />
        </div>
        <span className="font-semibold text-[15px] text-[var(--color-primary)]">
          Produce First
        </span>
        <span className="text-[var(--color-text-tertiary)] text-[13px]">
          · ERP
        </span>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right leading-tight">
          <div className="text-[13px] font-medium text-[var(--color-text)]">
            CFO
          </div>
          <div className="text-[11px] text-[var(--color-text-tertiary)]">
            cfo@producefirst.mx
          </div>
        </div>
        <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-[13px] font-semibold">
          CF
        </div>
      </div>
    </header>
  );
}

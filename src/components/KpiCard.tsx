type Variant = "default" | "success" | "warning" | "info" | "danger";

type KpiCardProps = {
  label: string;
  value: string;
  sub?: string;
  variant?: Variant;
};

const variantStyles: Record<Variant, { bg: string; border: string; label: string; value: string }> = {
  default: {
    bg: "bg-white",
    border: "border-[var(--color-border-light)]",
    label: "text-[var(--color-text-secondary)]",
    value: "text-[var(--color-text)]",
  },
  success: {
    bg: "bg-[var(--color-success-bg)]",
    border: "border-[var(--color-success)]/30",
    label: "text-[var(--color-success)]",
    value: "text-[var(--color-success)]",
  },
  warning: {
    bg: "bg-[var(--color-warning-bg)]",
    border: "border-[var(--color-warning)]/30",
    label: "text-[var(--color-warning)]",
    value: "text-[var(--color-warning)]",
  },
  info: {
    bg: "bg-[var(--color-info-bg)]",
    border: "border-[var(--color-info)]/30",
    label: "text-[var(--color-info)]",
    value: "text-[var(--color-info)]",
  },
  danger: {
    bg: "bg-[var(--color-danger-bg)]",
    border: "border-[var(--color-danger)]/30",
    label: "text-[var(--color-danger)]",
    value: "text-[var(--color-danger)]",
  },
};

export function KpiCard({ label, value, sub, variant = "default" }: KpiCardProps) {
  const s = variantStyles[variant];
  return (
    <div
      className={`${s.bg} ${s.border} border rounded-[var(--radius-lg)] p-5 flex flex-col gap-1`}
    >
      <div className={`text-[11px] uppercase tracking-wider font-medium ${s.label}`}>
        {label}
      </div>
      <div className={`font-tabular text-[28px] font-bold leading-tight ${s.value}`}>
        {value}
      </div>
      {sub ? (
        <div className="text-[12px] text-[var(--color-text-secondary)] mt-1">
          {sub}
        </div>
      ) : null}
    </div>
  );
}

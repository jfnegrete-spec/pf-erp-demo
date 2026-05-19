type Variant = "danger" | "warning" | "success" | "info";

const styles: Record<Variant, { bg: string; border: string }> = {
  danger: { bg: "bg-[var(--color-danger-bg)]", border: "border-[var(--color-danger)]" },
  warning: { bg: "bg-[var(--color-warning-bg)]", border: "border-[var(--color-warning)]" },
  success: { bg: "bg-[var(--color-success-bg)]", border: "border-[var(--color-success)]" },
  info: { bg: "bg-[var(--color-info-bg)]", border: "border-[var(--color-info)]" },
};

export function Callout({
  variant,
  children,
}: {
  variant: Variant;
  children: React.ReactNode;
}) {
  const s = styles[variant];
  return (
    <div
      className={`${s.bg} border-l-[4px] ${s.border} rounded-[var(--radius-md)] px-4 py-3 text-[13.5px] leading-relaxed text-[var(--color-text)]`}
    >
      {children}
    </div>
  );
}

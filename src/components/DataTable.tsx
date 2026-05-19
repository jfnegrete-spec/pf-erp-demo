type Column = {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
  numeric?: boolean;
};

type Row = Record<string, React.ReactNode>;

export function DataTable({
  columns,
  rows,
}: {
  columns: Column[];
  rows: Row[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[13px]">
        <thead>
          <tr className="bg-[var(--color-primary)] text-white">
            {columns.map((c) => (
              <th
                key={c.key}
                className={[
                  "uppercase tracking-wider text-[11px] font-semibold px-3 py-2",
                  c.align === "right"
                    ? "text-right"
                    : c.align === "center"
                      ? "text-center"
                      : "text-left",
                ].join(" ")}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className={[
                i % 2 === 0 ? "bg-white" : "bg-[var(--color-bg-secondary)]",
                "hover:bg-[var(--color-bg-info)] transition-colors",
                "border-b border-[var(--color-border-light)] last:border-b-0",
              ].join(" ")}
            >
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={[
                    "px-3 py-2 text-[var(--color-text)]",
                    c.numeric ? "font-tabular" : "",
                    c.align === "right"
                      ? "text-right"
                      : c.align === "center"
                        ? "text-center"
                        : "text-left",
                  ].join(" ")}
                >
                  {r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Badge({
  variant,
  children,
}: {
  variant: "success" | "warning" | "danger" | "info";
  children: React.ReactNode;
}) {
  const map = {
    success: "bg-[var(--color-success-bg)] text-[var(--color-success)]",
    warning: "bg-[var(--color-warning-bg)] text-[var(--color-warning)]",
    danger: "bg-[var(--color-danger-bg)] text-[var(--color-danger)]",
    info: "bg-[var(--color-info-bg)] text-[var(--color-info)]",
  } as const;
  return (
    <span
      className={`${map[variant]} inline-flex items-center px-2 py-0.5 rounded-[var(--radius-sm)] text-[11.5px] font-semibold`}
    >
      {children}
    </span>
  );
}

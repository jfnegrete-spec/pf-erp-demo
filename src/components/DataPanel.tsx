export function DataPanel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white border border-[var(--color-border-light)] rounded-[var(--radius-lg)] overflow-hidden">
      <header className="px-5 py-3 border-b border-[var(--color-border-light)]">
        <h2 className="text-[15px] font-semibold text-[var(--color-primary)]">
          {title}
        </h2>
      </header>
      <div>{children}</div>
    </section>
  );
}

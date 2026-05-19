type PageHeaderProps = {
  title: string;
  subtitle?: string;
};

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-6">
      <h1>{title}</h1>
      {subtitle ? (
        <p className="text-[var(--color-text-secondary)] text-[14px] mt-1">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

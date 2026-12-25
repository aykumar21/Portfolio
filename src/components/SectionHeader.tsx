export function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <header className="reveal mb-10 md:mb-14">
      <div className="mb-5 flex items-center gap-4">
        <span className="section-label">{label}</span>
        <div className="h-px flex-1 bg-linear-to-r from-signal-cyan/40 via-signal-cyan/10 to-transparent" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-12">
        <h2 className="text-3xl font-bold tracking-tight text-balance text-white md:text-5xl">
          {title}
        </h2>
        <p className="max-w-xl text-base leading-relaxed text-pretty text-slate-400 lg:justify-self-end">
          {subtitle}
        </p>
      </div>
    </header>
  );
}

export function SectionHeader({
  id,
  label,
  title,
  subtitle,
}: {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div id={id} className="scroll-mt-24 mb-12">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-signal-amber mb-2">
        {`// ${label}`}
      </p>
      <h2 className="text-3xl font-semibold text-white md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-2xl text-slate-400">{subtitle}</p>}
    </div>
  );
}

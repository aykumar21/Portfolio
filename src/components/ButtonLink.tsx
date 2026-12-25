import type { ComponentType } from "react";
import type { IconProps } from "@/components/BrandIcons";

type Variant = "primary" | "secondary" | "accent" | "whatsapp";

const styles: Record<Variant, string> = {
  primary: "border-signal-cyan bg-signal-cyan text-industrial-950 font-semibold hover:bg-cyan-400",
  accent: "border-signal-amber bg-signal-amber text-industrial-950 font-semibold hover:bg-amber-400",
  secondary:
    "border-industrial-500 bg-industrial-900/70 text-slate-200 hover:border-signal-cyan/60 hover:text-signal-cyan",
  whatsapp:
    "border-green-700/60 bg-industrial-900/70 text-green-400 hover:border-green-500 hover:bg-green-950/50",
};

export function ButtonLink({
  href,
  children,
  icon: Icon,
  variant = "secondary",
  external,
}: {
  href: string;
  children: React.ReactNode;
  icon?: ComponentType<IconProps>;
  variant?: Variant;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-5 font-mono text-sm whitespace-nowrap transition duration-200 active:scale-[0.98] ${styles[variant]}`}
    >
      {Icon && <Icon size={16} className="shrink-0" />}
      {children}
    </a>
  );
}

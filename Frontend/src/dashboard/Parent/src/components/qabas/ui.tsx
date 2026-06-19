import type { ReactNode, ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost" | "coral";
type Size = "sm" | "md" | "lg";

const base = "inline-flex items-center justify-center gap-2 font-extrabold rounded-full transition-all whitespace-nowrap disabled:opacity-50";
const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};
const variants: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary-dark qabas-shadow",
  secondary: "bg-white text-primary-dark border border-border hover:border-primary hover:text-primary",
  ghost: "bg-transparent text-primary-dark hover:bg-mint",
  coral: "bg-beige text-primary-dark hover:bg-coral hover:text-white",
};

export function QButton({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props} />;
}

export function QLink({
  to,
  variant = "primary",
  size = "md",
  className = "",
  children,
}: {
  to: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-card rounded-3xl border border-border qabas-shadow p-5 md:p-6 ${className}`}>{children}</div>
  );
}

export function Badge({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "beige" | "coral" | "success" | "danger" }) {
  const tones: Record<string, string> = {
    mint: "bg-mint text-primary-dark",
    beige: "bg-beige text-primary-dark",
    coral: "bg-coral/15 text-coral",
    success: "bg-emerald-100 text-emerald-700",
    danger: "bg-rose-100 text-rose-700",
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-extrabold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function ProgressBar({ value, tone = "primary" }: { value: number; tone?: "primary" | "coral" | "beige" }) {
  const colors = { primary: "bg-primary", coral: "bg-coral", beige: "bg-beige" };
  return (
    <div className="w-full h-2 bg-mint rounded-full overflow-hidden">
      <div className={`h-full rounded-full ${colors[tone]}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

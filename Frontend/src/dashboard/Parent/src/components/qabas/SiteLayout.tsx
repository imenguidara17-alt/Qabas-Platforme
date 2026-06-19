import { Header, MobileBottomNav } from "./Header";
import { Footer } from "./Footer";
import type { ReactNode } from "react";

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 pb-20 lg:pb-0">{children}</main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-mint min-h-[390px]">
      {/* organic shapes */}
      <div aria-hidden className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-beige/60 blur-2xl" />
      <div aria-hidden className="absolute -bottom-24 right-0 w-80 h-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 flex flex-col items-center text-center">
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-coral font-extrabold text-sm mb-3">
             {eyebrow}
          </div>
        )}
        {title && (
          <div className="text-3xl md:text-5xl font-extrabold text-primary-dark leading-tight w-full">
            {title}
          </div>
        )}
        {subtitle && <div className="mt-4 text-base md:text-lg text-foreground/70 w-full">{subtitle}</div>}
        {children && <div className="mt-6 w-full">{children}</div>}
      </div>
    </section>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14 ${className}`}>{children}</section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div>
        {eyebrow && <div className="text-coral font-extrabold text-xs uppercase tracking-widest mb-1">{eyebrow}</div>}
        <h2 className="text-2xl md:text-3xl font-extrabold text-primary-dark">{title}</h2>
      </div>
      {action}
    </div>
  );
}

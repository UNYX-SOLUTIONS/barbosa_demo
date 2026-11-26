import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";

import { cn } from "@/modules/commercial-proposal/utils/cn";

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "text-[10px] font-bold uppercase tracking-[0.24em]",
        tone === "dark" ? "text-teal-300" : "text-blue-600"
      )}
    >
      {children}
    </span>
  );
}

export function Pill({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "teal" | "green" | "amber" | "violet";
  className?: string;
}) {
  const tones = {
    light: "border-slate-200 bg-white text-slate-600",
    dark: "border-white/15 bg-white/5 text-slate-200",
    teal: "border-teal-200 bg-teal-50 text-teal-700",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    violet: "border-violet-200 bg-violet-50 text-violet-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function LogoLockup({
  tone = "light",
  compact = false,
  className,
}: {
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src={tone === "dark" ? "/logo.png" : "/unyx.png"}
        alt="UNYX Solutions"
        className="h-8 w-auto max-w-[132px] shrink-0 object-contain"
      />

      {!compact && (
        <div className="leading-tight">
          <p
            className={cn(
              "font-display text-sm font-bold",
              tone === "dark" ? "text-white" : "text-slate-900"
            )}
          >
            UNYX Solutions
          </p>
          <p
            className={cn(
              "text-[10px]",
              tone === "dark" ? "text-slate-400" : "text-slate-500"
            )}
          >
            Software · IA · Automatización
          </p>
        </div>
      )}

      <span
        className={cn(
          "h-7 w-px",
          tone === "dark" ? "bg-white/15" : "bg-slate-200",
          compact && "hidden sm:block"
        )}
        aria-hidden="true"
      />

      <div className="flex items-center gap-2">
        <img src="/barbosa.svg" alt="" className="h-8 w-8 rounded-lg" aria-hidden="true" />
        {!compact && (
          <div className="leading-tight">
            <p
              className={cn(
                "text-xs font-bold",
                tone === "dark" ? "text-white" : "text-slate-900"
              )}
            >
              Barbosa Guayaca
            </p>
            <p
              className={cn(
                "text-[10px]",
                tone === "dark" ? "text-slate-400" : "text-slate-500"
              )}
            >
              Transformación digital
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProposalButton({
  children,
  variant = "primary",
  onDark = false,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "teal" | "secondary" | "ghost" | "whatsapp";
  onDark?: boolean;
}) {
  const variants = {
    primary:
      "bg-blue-600 text-white shadow-lg shadow-blue-600/25 hover:bg-blue-500 focus-visible:ring-blue-400",
    teal: "bg-teal-400 text-slate-950 shadow-lg shadow-teal-500/20 hover:bg-teal-300 focus-visible:ring-teal-300",
    secondary: onDark
      ? "border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-visible:ring-white/40"
      : "border border-slate-200 bg-white text-slate-800 shadow-sm hover:border-blue-200 hover:bg-blue-50 focus-visible:ring-blue-400",
    ghost: onDark
      ? "text-slate-300 hover:bg-white/5 hover:text-white focus-visible:ring-white/30"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-300",
    whatsapp:
      "bg-[#25D366] text-[#072a15] shadow-lg shadow-emerald-500/20 hover:bg-[#4ade80] focus-visible:ring-emerald-300",
  };

  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconBubble({
  children,
  tone = "blue",
  className,
}: {
  children: ReactNode;
  tone?: "blue" | "teal" | "green" | "amber" | "violet" | "slate" | "dark";
  className?: string;
}) {
  const tones = {
    blue: "bg-blue-50 text-blue-600 ring-blue-100",
    teal: "bg-teal-50 text-teal-700 ring-teal-100",
    green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    amber: "bg-amber-50 text-amber-700 ring-amber-100",
    violet: "bg-violet-50 text-violet-700 ring-violet-100",
    slate: "bg-slate-100 text-slate-600 ring-slate-200",
    dark: "bg-white/10 text-teal-300 ring-white/10",
  };

  return (
    <span
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

export function CheckItem({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <li className={cn("flex items-start gap-2.5 text-sm", className)}>
      <span
        className={cn(
          "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
          tone === "dark" ? "bg-teal-400/15 text-teal-300" : "bg-emerald-50 text-emerald-600"
        )}
      >
        <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
      </span>
      <span className={tone === "dark" ? "text-slate-300" : "text-slate-600"}>{children}</span>
    </li>
  );
}

export function SlideFrame({
  number,
  eyebrow,
  title,
  subtitle,
  children,
  tone = "light",
  actions,
  contentClassName,
}: {
  number: number;
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  tone?: "light" | "dark" | "soft";
  actions?: ReactNode;
  contentClassName?: string;
}) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "proposal-slide-inner relative min-h-full w-full overflow-hidden",
        tone === "dark" && "bg-[#0B1120] text-white",
        tone === "light" && "bg-[#F7F9FC] text-slate-900",
        tone === "soft" && "bg-[#EEF4FF] text-slate-900"
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full blur-3xl",
          isDark ? "bg-blue-500/15" : "bg-blue-200/40"
        )}
        aria-hidden="true"
      />
      <div
        className={cn(
          "pointer-events-none absolute -bottom-44 -left-32 h-[24rem] w-[24rem] rounded-full blur-3xl",
          isDark ? "bg-teal-400/10" : "bg-teal-100/50"
        )}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1480px] flex-col gap-5 px-5 py-6 sm:px-8 sm:py-8 lg:px-14 lg:py-9">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex h-8 min-w-8 items-center justify-center rounded-lg px-2 font-mono text-[11px] font-bold",
                  isDark ? "bg-white/10 text-teal-300" : "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200"
                )}
              >
                {String(number).padStart(2, "0")}
              </span>
              <Eyebrow tone={isDark ? "dark" : "light"}>{eyebrow || "Propuesta comercial"}</Eyebrow>
            </div>

            <h2
              className={cn(
                "mt-3 max-w-5xl font-display text-2xl font-bold leading-[1.08] tracking-tight sm:text-3xl lg:text-[2.65rem]",
                isDark ? "text-white" : "text-slate-950"
              )}
            >
              {title}
            </h2>

            {subtitle && (
              <p
                className={cn(
                  "mt-2 max-w-3xl text-sm leading-relaxed sm:text-base",
                  isDark ? "text-slate-300" : "text-slate-600"
                )}
              >
                {subtitle}
              </p>
            )}
          </div>

          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </header>

        <div className={cn("min-h-0 flex-1", contentClassName)}>{children}</div>
      </div>
    </div>
  );
}

export function SectionDivider({
  number,
  label,
  title,
  subtitle,
  tagline,
  tone = "blue",
  children,
}: {
  number: number;
  label: string;
  title: string;
  subtitle: string;
  tagline: string;
  tone?: "blue" | "teal";
  children?: ReactNode;
}) {
  return (
    <div className="proposal-slide-inner relative min-h-full w-full overflow-hidden bg-[#0B1120] text-white">
      <div
        className={cn(
          "pointer-events-none absolute inset-0 opacity-70",
          tone === "blue"
            ? "bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.28),transparent_35%),radial-gradient(circle_at_90%_80%,rgba(20,184,166,0.18),transparent_35%)]"
            : "bg-[radial-gradient(circle_at_15%_20%,rgba(20,184,166,0.24),transparent_35%),radial-gradient(circle_at_90%_80%,rgba(37,99,235,0.18),transparent_35%)]"
        )}
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto grid min-h-full w-full max-w-[1480px] gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-14 lg:py-12">
        <div>
          <LogoLockup tone="dark" />
          <div className="mt-10 flex items-center gap-3">
            <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-2 font-mono text-xs font-bold text-teal-300">
              {String(number).padStart(2, "0")}
            </span>
            <Eyebrow tone="dark">{label}</Eyebrow>
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/10 px-4 py-2 text-sm font-semibold text-teal-200">
            {tagline}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </p>
        </div>

        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

export function MiniStat({
  label,
  value,
  hint,
  tone = "light",
}: {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-4",
        tone === "dark"
          ? "border-white/10 bg-white/5"
          : "border-slate-200 bg-white shadow-sm"
      )}
    >
      <p
        className={cn(
          "text-[10px] font-bold uppercase tracking-[0.16em]",
          tone === "dark" ? "text-slate-400" : "text-slate-500"
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "mt-2 font-display text-2xl font-bold tracking-tight",
          tone === "dark" ? "text-white" : "text-slate-950"
        )}
      >
        {value}
      </p>
      {hint && (
        <p className={cn("mt-1 text-xs", tone === "dark" ? "text-slate-400" : "text-slate-500")}>
          {hint}
        </p>
      )}
    </div>
  );
}

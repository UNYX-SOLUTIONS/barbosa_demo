import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Check,
  ChefHat,
  CircleDollarSign,
  Layers3,
  MessageCircle,
  PackageCheck,
  Play,
  Printer,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  WalletCards,
} from "lucide-react";

import { combinedProposal, commercialProposal, crmProposal, posProposal } from "@/modules/commercial-proposal/config";
import type { Proposal } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  LogoLockup,
  Pill,
  ProposalButton,
  SlideFrame,
} from "@/modules/commercial-proposal/components/primitives";

function ProposalMiniCard({
  proposal,
  tone,
  onClick,
}: {
  proposal: Proposal;
  tone: "blue" | "teal";
  onClick: () => void;
}) {
  const Icon = tone === "blue" ? Layers3 : Bot;
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg",
        tone === "blue" ? "border-blue-100" : "border-teal-100"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl",
            tone === "blue" ? "bg-blue-50 text-blue-600" : "bg-teal-50 text-teal-700"
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <Pill tone={tone === "blue" ? "teal" : "green"}>{proposal.modules.length} módulos</Pill>
      </div>
      <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
        {proposal.short_name}
      </p>
      <h3 className="mt-1 font-display text-xl font-bold text-slate-950">{proposal.name}</h3>
      <p className="mt-2 text-sm font-semibold text-slate-600">{proposal.tagline}</p>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{proposal.description}</p>

      <div className="mt-4 space-y-1.5">
        {proposal.benefits.slice(0, 4).map((benefit) => (
          <p key={benefit} className="flex items-start gap-2 text-[11px] text-slate-600">
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            {benefit}
          </p>
        ))}
      </div>

      <button
        type="button"
        onClick={onClick}
        className={cn(
          "mt-auto flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors",
          tone === "blue"
            ? "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100"
            : "border-teal-200 bg-teal-50 text-teal-800 hover:bg-teal-100"
        )}
      >
        Ver propuesta
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}

export function CoverSlide({
  onStart,
  onPrint,
}: {
  onStart: () => void;
  onPrint: () => void;
}) {
  return (
    <div className="proposal-slide-inner relative min-h-full overflow-hidden bg-[#0B1120] text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(37,99,235,0.35),transparent_34%),radial-gradient(circle_at_88%_82%,rgba(20,184,166,0.22),transparent_34%)]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "54px 54px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex min-h-full w-full max-w-[1480px] flex-col px-5 py-7 sm:px-8 lg:px-14 lg:py-10">
        <div className="flex items-center justify-between gap-4">
          <LogoLockup tone="dark" />
          <Pill tone="dark">
            <Sparkles className="h-3 w-3 text-teal-300" aria-hidden="true" />
            Propuesta comercial · {new Date().getFullYear()}
          </Pill>
        </div>

        <div className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Pill tone="dark">Software personalizado</Pill>
              <Pill tone="dark">Inteligencia artificial</Pill>
              <Pill tone="dark">Automatización</Pill>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[0.98] tracking-tight sm:text-5xl lg:text-7xl">
              El futuro de la{" "}
              <span className="bg-gradient-to-r from-blue-300 via-teal-200 to-emerald-200 bg-clip-text text-transparent">
                gestión gastronómica
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Propuesta de transformación digital para <strong className="text-white">Barbosa Guayaca</strong>.
              Dos soluciones, un mismo objetivo: tecnología que evoluciona junto con tu restaurante.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <ProposalButton variant="primary" className="px-5 py-3" onClick={onStart}>
                <Play className="h-4 w-4" aria-hidden="true" />
                Comenzar presentación
              </ProposalButton>
              <ProposalButton variant="secondary" onDark onClick={onPrint}>
                <Printer className="h-4 w-4" aria-hidden="true" />
                Guardar como PDF
              </ProposalButton>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
              {[
                {
                  label: "Implementación",
                  value: `Desde ${formatUsd(Math.min(posProposal.pricing.implementation_fee, crmProposal.pricing.implementation_fee))}`,
                },
                {
                  label: "Mensualidad",
                  value: `Desde ${formatUsd(Math.min(posProposal.pricing.monthly_subscription, crmProposal.pricing.monthly_subscription))}`,
                },
                {
                  label: "Contrato",
                  value: `${commercialProposal.commercial_conditions.minimum_contract_months} meses`,
                },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-slate-400">{item.label}</p>
                  <p className="mt-1 text-sm font-bold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -left-8 top-12 h-36 w-36 rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
            <div className="absolute -right-6 bottom-8 h-40 w-40 rounded-full bg-teal-400/15 blur-3xl" aria-hidden="true" />

            <div className="proposal-animate relative rounded-3xl border border-white/10 bg-white/[0.06] p-3 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between rounded-xl bg-slate-950/70 px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[9px] text-slate-400">Operación conectada</span>
                </div>
                <span className="text-[9px] text-slate-500">UNYX OS</span>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3">
                  <p className="text-[9px] uppercase tracking-wide text-slate-500">Ventas del mes</p>
                  <p className="mt-1 font-display text-2xl font-bold">$18,450</p>
                  <p className="mt-1 flex items-center gap-1 text-[9px] text-emerald-400">
                    <TrendingUp className="h-3 w-3" aria-hidden="true" /> +12% vs. período anterior
                  </p>
                  <div className="mt-3 flex h-10 items-end gap-1">
                    {[32, 48, 40, 62, 54, 78, 66, 88].map((height, index) => (
                      <span
                        key={index}
                        className="flex-1 rounded-t bg-gradient-to-t from-blue-500/30 to-teal-300/80"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                      <p className="text-[9px] font-bold text-emerald-200">WhatsApp · Compra registrada</p>
                    </div>
                    <p className="mt-1 text-[10px] text-slate-300">
                      “20 lb camarón · 10 lb arroz · cebolla”
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-[9px] text-emerald-300">
                      <PackageCheck className="h-3 w-3" aria-hidden="true" /> Inventario actualizado
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-slate-950/70 p-3">
                    <p className="text-[9px] uppercase tracking-wide text-slate-500">Margen por plato</p>
                    <div className="mt-2 space-y-1.5">
                      {[
                        ["Encebollado", 72],
                        ["Arroz marinero", 65],
                        ["Ceviche", 61],
                      ].map(([name, margin]) => (
                        <div key={name as string}>
                          <div className="flex justify-between text-[9px] text-slate-400">
                            <span>{name}</span>
                            <span>{margin}%</span>
                          </div>
                          <div className="mt-1 h-1 rounded-full bg-white/10">
                            <div
                              className="h-1 rounded-full bg-gradient-to-r from-blue-400 to-teal-300"
                              style={{ width: `${margin}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                <span className="flex items-center gap-1.5 text-[9px] text-slate-400">
                  <BrainCircuit className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                  IA aplicada a operación real
                </span>
                <span className="text-[9px] font-semibold text-teal-200">Demo conceptual</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-[10px] text-slate-500">
          <span>{combinedProposal.tagline}</span>
          <span>UNYX Solutions S.A.S. · Barbosa Guayaca</span>
        </div>
      </div>
    </div>
  );
}

const opportunityIcons = [
  Layers3,
  WalletCards,
  PackageCheck,
  CircleDollarSign,
  MessageCircle,
  ChefHat,
];

export function OpportunitySlide() {
  const content = [
    "Centralizar la información operativa",
    "Reducir procesos manuales",
    "Mejorar el control de compras e inventario",
    "Conocer los costos de preparación",
    "Automatizar la atención al cliente",
    "Optimizar la gestión de pedidos",
  ];

  return (
    <SlideFrame
      number={2}
      eyebrow="La oportunidad"
      title="Una nueva forma de gestionar tu restaurante"
      subtitle="Más control, menos tareas repetitivas y mejor información para decidir."
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {content.map((item, index) => {
          const Icon = opportunityIcons[index] ?? Sparkles;
          return (
            <div
              key={item}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-3 text-sm font-bold text-slate-900">{item}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                Una capacidad concreta para ordenar la operación y liberar tiempo del equipo.
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Control", text: "Información centralizada y trazable." },
          { icon: Bot, title: "Automatización", text: "Menos digitación en tareas repetitivas." },
          { icon: BarChart3, title: "Decisiones", text: "Indicadores para actuar con datos." },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-3 rounded-2xl bg-slate-950 p-4 text-white">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-teal-300">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-bold">{item.title}</p>
                <p className="mt-1 text-[10px] text-slate-400">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-[10px] text-slate-500">
        Presentamos oportunidades de mejora, no afirmamos problemas actuales que no hayan sido
        validados con el restaurante.
      </p>
    </SlideFrame>
  );
}

export function SolutionsOverviewSlide({
  onGoTo,
}: {
  onGoTo: (index: number) => void;
}) {
  return (
    <SlideFrame
      number={3}
      eyebrow="Soluciones"
      title="Dos soluciones, un mismo objetivo"
      subtitle="Tecnología que se adapta a tu negocio. Puedes empezar por una o conectarlas como un solo ecosistema."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <ProposalMiniCard proposal={posProposal} tone="blue" onClick={() => onGoTo(3)} />
        <ProposalMiniCard proposal={crmProposal} tone="teal" onClick={() => onGoTo(13)} />
      </div>

      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-teal-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
              Opción integral
            </p>
            <p className="font-display text-sm font-bold text-slate-950">
              {combinedProposal.name} · {combinedProposal.short_name}
            </p>
            <p className="text-[11px] text-slate-600">{combinedProposal.tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-right text-[10px] text-slate-500">
            Implementación conjunta
            <strong className="block text-base text-slate-950">
              {formatUsd(combinedProposal.pricing.implementation_fee)}
            </strong>
          </p>
          <ProposalButton variant="teal" onClick={() => onGoTo(22)}>
            Ver solución integral
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ProposalButton>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {[
          "Software a medida",
          "IA aplicada",
          "WhatsApp",
          "Infraestructura administrada",
        ].map((item) => (
          <span
            key={item}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600"
          >
            <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </SlideFrame>
  );
}

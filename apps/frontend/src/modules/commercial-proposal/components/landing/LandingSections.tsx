import type { ReactNode } from "react";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Check,
  ChefHat,
  CircleDollarSign,
  Layers3,
  MessageCircle,
  PackageCheck,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  Wallet,
  Warehouse,
} from "lucide-react";

import {
  combinedProposal,
  commercialProposal,
  crmProposal,
  posProposal,
} from "@/modules/commercial-proposal/config";
import type { PlanId, Proposal } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  CheckItem,
  Pill,
  ProposalButton,
} from "@/modules/commercial-proposal/components/primitives";
import { ModuleIcon } from "@/modules/commercial-proposal/components/ModuleIcon";
import EcosystemDiagram from "@/modules/commercial-proposal/components/EcosystemDiagram";
import POSMockup from "@/modules/commercial-proposal/components/POSMockup";
import InventoryFlow from "@/modules/commercial-proposal/components/InventoryFlow";
import PurchaseAISimulator from "@/modules/commercial-proposal/components/PurchaseAISimulator";
import AnalyticsDashboard from "@/modules/commercial-proposal/components/AnalyticsDashboard";
import ImplementationTimeline from "@/modules/commercial-proposal/components/ImplementationTimeline";
import PricingCard from "@/modules/commercial-proposal/components/PricingCard";
import { Reveal } from "@/modules/commercial-proposal/components/landing/Reveal";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  tone = "light",
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  tone?: "light" | "soft" | "dark";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "landing-anchor w-full px-5 py-16 sm:px-8 sm:py-20 lg:py-24",
        tone === "light" && "bg-[#F7F9FC] text-slate-900",
        tone === "soft" && "bg-[#EEF4FF] text-slate-900",
        tone === "dark" && "bg-[#0B1120] text-white",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.22em]",
                  tone === "dark" ? "text-teal-300" : "text-blue-600"
                )}
              >
                {eyebrow}
              </p>
              <h2
                className={cn(
                  "mt-2 max-w-4xl font-display text-3xl font-bold leading-[1.06] tracking-tight sm:text-4xl lg:text-[3rem]",
                  tone === "dark" ? "text-white" : "text-slate-950"
                )}
              >
                {title}
              </h2>
              {subtitle && (
                <p
                  className={cn(
                    "mt-3 max-w-3xl text-sm leading-relaxed sm:text-base",
                    tone === "dark" ? "text-slate-300" : "text-slate-600"
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </Reveal>
        <div className="mt-8 sm:mt-10">{children}</div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -left-10 top-8 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl" aria-hidden="true" />
      <div className="absolute -right-8 bottom-2 h-44 w-44 rounded-full bg-teal-400/15 blur-3xl" aria-hidden="true" />

      <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.06] p-3 shadow-2xl backdrop-blur">
        <div className="flex items-center justify-between rounded-xl bg-slate-950/80 px-3 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] text-slate-400">Operación conectada</span>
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
            <div className="mt-3 flex h-12 items-end gap-1">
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
              <p className="mt-1 text-[10px] text-slate-300">“20 lb camarón · 10 lb arroz · cebolla”</p>
              <p className="mt-2 flex items-center gap-1 text-[9px] text-emerald-300">
                <PackageCheck className="h-3 w-3" aria-hidden="true" /> Inventario actualizado
              </p>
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
            IA aplicada a la operación diaria
          </span>
          <span className="text-[9px] font-semibold text-teal-200">Demostración</span>
        </div>
      </div>
    </div>
  );
}

export function LandingHero() {
  const minimumImplementation = Math.min(
    posProposal.pricing.implementation_fee,
    crmProposal.pricing.implementation_fee
  );
  const minimumMonthly = Math.min(
    posProposal.pricing.monthly_subscription,
    crmProposal.pricing.monthly_subscription
  );

  return (
    <>
      <section
        id="inicio"
        className="landing-anchor relative overflow-hidden bg-[#0B1120] px-5 pb-14 pt-14 text-white sm:px-8 sm:pb-20 sm:pt-16 lg:pt-20"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_15%,rgba(37,99,235,0.35),transparent_36%),radial-gradient(circle_at_90%_85%,rgba(20,184,166,0.22),transparent_36%)]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <Pill tone="dark">UNYX Solutions</Pill>
              <Pill tone="dark">Software a medida</Pill>
              <Pill tone="dark">IA + WhatsApp</Pill>
            </div>

            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[0.98] tracking-tight sm:text-5xl lg:text-[4.4rem]">
              Una operación más{" "}
              <span className="bg-gradient-to-r from-blue-300 via-teal-200 to-emerald-200 bg-clip-text text-transparent">
                inteligente
              </span>
              , de la compra al cliente.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {commercialProposal.commercial_strategy.secondary_message} Dos soluciones
              personalizadas para Barbosa Guayaca, con una inversión inicial accesible y una
              mensualidad predecible.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#soluciones"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
              >
                Conocer las soluciones
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#inversion"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <CircleDollarSign className="h-4 w-4" aria-hidden="true" />
                Calcular inversión
              </a>
              <a
                href="/propuesta-comercial"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                Ver presentación
              </a>
            </div>

            <div className="mt-8 grid max-w-xl grid-cols-3 gap-2">
              {[
                {
                  label: "Implementación",
                  value: `Desde ${formatUsd(minimumImplementation)}`,
                },
                {
                  label: "Mensualidad",
                  value: `Desde ${formatUsd(minimumMonthly)}`,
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

          <HeroVisual />
        </div>

        <div className="relative mx-auto mt-12 w-full max-w-[1280px] border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] text-slate-400">
            {commercialProposal.commercial_strategy.value_proposition.slice(0, 6).map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-teal-300" strokeWidth={3} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Tecnología que evoluciona junto con tu restaurante
          </p>
          <div className="flex flex-wrap gap-2 text-[10px] font-semibold text-slate-500">
            {["1 sucursal", "Hasta 10 usuarios", "WhatsApp API", "IA incluida", "Soporte remoto"].map(
              (item) => (
                <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function SolutionCard({
  proposal,
  tone,
  anchor,
  onSelectPlan,
}: {
  proposal: Proposal;
  tone: "blue" | "teal";
  anchor: string;
  onSelectPlan: (plan: PlanId) => void;
}) {
  const moduleIcons = proposal.modules.slice(0, 6);
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl border bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl sm:p-6",
        tone === "blue" ? "border-blue-100" : "border-teal-100"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            {proposal.short_name}
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-slate-950">{proposal.name}</h3>
        </div>
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl",
            tone === "blue" ? "bg-blue-50 text-blue-600" : "bg-teal-50 text-teal-700"
          )}
        >
          {tone === "blue" ? (
            <Layers3 className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Bot className="h-5 w-5" aria-hidden="true" />
          )}
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-700">{proposal.tagline}</p>
      <p className="mt-2 text-xs leading-relaxed text-slate-500">{proposal.description}</p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-[9px] uppercase tracking-wide text-slate-500">Implementación</p>
          <p className="mt-1 text-lg font-bold text-slate-900">
            {formatUsd(proposal.pricing.implementation_fee)}
          </p>
        </div>
        <div className="rounded-xl bg-slate-950 p-3 text-white">
          <p className="text-[9px] uppercase tracking-wide text-slate-400">Mensualidad</p>
          <p className="mt-1 text-lg font-bold text-teal-300">
            {formatUsd(proposal.pricing.monthly_subscription)}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {moduleIcons.map((module) => (
          <div
            key={module.id}
            className="flex flex-col items-center gap-1 rounded-lg bg-slate-50 px-1.5 py-2 text-center"
            title={module.name}
          >
            <ModuleIcon name={module.icon} className="h-3.5 w-3.5 text-slate-500" />
            <span className="line-clamp-2 text-[8px] font-semibold leading-tight text-slate-500">
              {module.name}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-1.5">
        {proposal.benefits.slice(0, 3).map((benefit) => (
          <p key={benefit} className="flex items-start gap-1.5 text-[10px] text-slate-600">
            <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            {benefit}
          </p>
        ))}
      </div>

      <div className="mt-auto flex flex-col gap-2 pt-5 sm:flex-row">
        <a
          href={anchor}
          className={cn(
            "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-colors",
            tone === "blue"
              ? "bg-blue-600 text-white hover:bg-blue-500"
              : "bg-teal-400 text-slate-950 hover:bg-teal-300"
          )}
        >
          Ver solución
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        <ProposalButton
          variant="secondary"
          className="flex-1 py-2.5 text-xs"
          onClick={() => onSelectPlan(proposal.id)}
        >
          Calcular
        </ProposalButton>
      </div>
    </article>
  );
}

export function LandingSolutions({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  return (
    <Section
      id="soluciones"
      eyebrow="Dos soluciones, un mismo objetivo"
      title="Elige cómo empezar tu transformación"
      subtitle="Puedes iniciar controlando la operación interna, automatizando la atención al cliente o conectar ambas soluciones en un solo ecosistema."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal delay={60}>
          <SolutionCard
            proposal={posProposal}
            tone="blue"
            anchor="#pos"
            onSelectPlan={onSelectPlan}
          />
        </Reveal>
        <Reveal delay={120}>
          <SolutionCard
            proposal={crmProposal}
            tone="teal"
            anchor="#crm"
            onSelectPlan={onSelectPlan}
          />
        </Reveal>
      </div>

      <Reveal delay={160}>
        <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-blue-200 bg-gradient-to-r from-blue-50 via-white to-teal-50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                Opción integral
              </p>
              <h3 className="font-display text-xl font-bold text-slate-950">
                {combinedProposal.name}
              </h3>
              <p className="mt-1 text-xs text-slate-600">{combinedProposal.tagline}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div className="text-right">
              <p className="text-[9px] uppercase tracking-wide text-slate-500">Ahorro primer año</p>
              <p className="text-lg font-bold text-emerald-700">
                {formatUsd(combinedProposal.pricing.first_year_savings)}
              </p>
            </div>
            <a
              href="#integral"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800"
            >
              Ver solución integral
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

export function LandingPos({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  const demo = posProposal.purchase_ai_demo;
  const dashboard = posProposal.dashboard_demo;

  return (
    <>
      <Section
        id="pos"
        tone="soft"
        eyebrow="Propuesta 01 · UNYX POS + IA"
        title={posProposal.name}
        subtitle={posProposal.tagline}
      >
        <div className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <div className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm">
              <Pill tone="teal">Control integral</Pill>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                Todo tu restaurante conectado
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Ventas, caja, inventario, compras, recetas, cocina y analítica sobre una misma
                plataforma modular.
              </p>
              <ul className="mt-4 space-y-2">
                {posProposal.benefits.slice(0, 6).map((benefit) => (
                  <CheckItem key={benefit} className="text-xs">
                    {benefit}
                  </CheckItem>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {posProposal.modules.slice(0, 8).map((module) => (
                  <span
                    key={module.id}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[9px] font-semibold text-slate-500"
                  >
                    <ModuleIcon name={module.icon} className="h-3 w-3" />
                    {module.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <EcosystemDiagram modules={posProposal.modules} />
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="mt-10 grid gap-4 xl:grid-cols-[0.9fr_1.1fr]">
            <div>
              <Pill tone="amber">Operación diaria</Pill>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">
                Una operación más organizada
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Mesas, comandas, caja y menú trabajando con la misma información. El equipo deja de
                depender de pizarras y mensajes cruzados.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {[
                  { icon: Wallet, label: "Caja y arqueos" },
                  { icon: ChefHat, label: "Cocina y comandas" },
                  { icon: ShoppingCart, label: "Ventas y pagos" },
                  { icon: Warehouse, label: "Inventario" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex items-center gap-2 rounded-xl bg-white p-3 text-xs font-semibold text-slate-700 shadow-sm">
                      <Icon className="h-4 w-4 text-blue-600" aria-hidden="true" />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>
            <POSMockup />
          </div>
        </Reveal>
      </Section>

      {demo && (
        <Section
          id="compras-ia"
          tone="dark"
          eyebrow="Diferenciador · Compras con IA"
          title="Registra una compra con un mensaje de WhatsApp"
          subtitle="Audio, fotografía o texto. La IA interpreta, valida los datos faltantes y actualiza inventario y costos."
        >
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-3 sm:p-5">
              <PurchaseAISimulator demo={demo} />
            </div>
          </Reveal>
        </Section>
      )}

      <Section
        id="inventario"
        eyebrow="Inventario y recetas"
        title="Conoce el costo real de cada plato"
        subtitle="Compras, inventario, recetas y ventas conectados para controlar mermas y márgenes."
      >
        <Reveal>
          <InventoryFlow />
        </Reveal>
      </Section>

      {dashboard && (
        <Section
          id="analitica"
          tone="soft"
          eyebrow="Inteligencia de negocios"
          title="Información para tomar mejores decisiones"
          subtitle="Indicadores de ventas, costos y rentabilidad construidos sobre la operación del restaurante."
        >
          <Reveal>
            <AnalyticsDashboard demo={dashboard} />
          </Reveal>
        </Section>
      )}

      <Section
        id="implementacion-pos"
        eyebrow="Implementación"
        title="Una transición progresiva, sin detener el restaurante"
        subtitle="Cada módulo se valida antes de avanzar. El sistema actual se mantiene durante la implementación."
      >
        <Reveal>
          <ImplementationTimeline implementation={posProposal.implementation} />
        </Reveal>
      </Section>

      <Section
        id="precio-pos"
        tone="soft"
        eyebrow="Inversión POS + IA"
        title="Control integral con una mensualidad predecible"
        subtitle="Implementación inicial accesible, servicios administrados por UNYX y una plataforma que evoluciona por fases."
      >
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <PricingCard
              planId="pos_ai"
              name={posProposal.short_name}
              tagline={posProposal.tagline}
              pricing={posProposal.pricing}
              tone="blue"
              onSelect={onSelectPlan}
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-3">
              <div className="rounded-2xl border border-blue-200 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                  Lo que obtiene el restaurante
                </p>
                <ul className="mt-3 space-y-2">
                  {posProposal.benefits.slice(0, 6).map((benefit) => (
                    <CheckItem key={benefit} className="text-xs">
                      {benefit}
                    </CheckItem>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                  Servicios administrados
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                  {[
                    "Hosting",
                    "Respaldos",
                    "IA",
                    "WhatsApp",
                    "Mantenimiento",
                    "Soporte remoto",
                  ].map((item) => (
                    <span key={item} className="flex items-center gap-1.5">
                      <Check className="h-3 w-3 text-teal-300" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[10px] text-amber-800">
                <p className="font-bold">Primer año de referencia</p>
                <p className="mt-1">
                  {formatUsd(posProposal.pricing.first_year_total ?? 0)} antes de IVA. La proyección
                  se ajusta en la calculadora según el período elegido.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

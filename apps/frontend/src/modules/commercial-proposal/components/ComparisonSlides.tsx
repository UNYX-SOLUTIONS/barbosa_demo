import {
  ArrowRight,
  BarChart3,
  Bot,
  ChefHat,
  Check,
  ChevronRight,
  Layers3,
  MessageCircle,
  ReceiptText,
  Sparkles,
  Store,
  TrendingDown,
} from "lucide-react";

import {
  combinedProposal,
  commercialProposal,
  conversationTiers,
} from "@/modules/commercial-proposal/config";
import type { PlanId } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  Pill,
  ProposalButton,
  SlideFrame,
} from "@/modules/commercial-proposal/components/primitives";
import ProposalComparison from "@/modules/commercial-proposal/components/ProposalComparison";

export function ComparisonSlide({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  const recommendedTier = conversationTiers.find((tier) => tier.recommended) ?? conversationTiers[1];
  return (
    <SlideFrame
      number={22}
      eyebrow="Comparador"
      title="¿Qué solución se adapta mejor a tu negocio?"
      subtitle="Capacidades, inversión y alcance lado a lado. La solución integral conecta ambas propuestas."
      actions={
        <div className="flex items-center gap-2">
          <Pill tone="teal">Comparación comercial</Pill>
          <ProposalButton onClick={() => onSelectPlan("complete_solution")}>
            Calcular inversión
          </ProposalButton>
        </div>
      }
    >
      <ProposalComparison comparison={commercialProposal.comparison} />
      <p className="mt-2 text-[9px] text-slate-500">
        IA + Kommo CRM: plan Restaurante con {recommendedTier.monthly_ai_conversations.toLocaleString("es-EC")} conversaciones. Esencial {conversationTiers[0].monthly_ai_conversations.toLocaleString("es-EC")} desde {formatUsd(conversationTiers[0].monthly_subscription)}/mes; Alto volumen {conversationTiers[2].monthly_ai_conversations.toLocaleString("es-EC")} por {formatUsd(conversationTiers[2].monthly_subscription)}/mes.
      </p>
    </SlideFrame>
  );
}

export function CombinedSolutionSlide({ onGoTo }: { onGoTo: (index: number) => void }) {
  const steps = combinedProposal.future_integrated_workflow;
  return (
    <SlideFrame
      number={23}
      eyebrow="Solución integral"
      title="Una transformación digital completa"
      subtitle="Conecta la operación interna con la experiencia de tus clientes."
      actions={<Pill tone="green">Opcional · ecosistema UNYX</Pill>}
    >
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Flujo integrado futuro
              </p>
              <h3 className="font-display text-lg font-bold text-slate-950">
                De la conversación a la operación
              </h3>
            </div>
            <Pill tone="teal">{steps.length} pasos</Pill>
          </div>

          <div className="mt-4 space-y-2">
            {steps.map((step, index) => (
              <div key={step} className="flex items-start gap-3">
                <span
                  className={cn(
                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                    index === 0
                      ? "bg-teal-500 text-white"
                      : index === steps.length - 1
                        ? "bg-emerald-500 text-white"
                        : "bg-slate-100 text-slate-600"
                  )}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 border-b border-dashed border-slate-200 pb-2">
                  <p className="text-xs font-semibold text-slate-700">{step}</p>
                </div>
                {index < steps.length - 1 && (
                  <ChevronRight className="mt-1 hidden h-3 w-3 shrink-0 text-slate-300 sm:block" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl bg-slate-950 p-4 text-white">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
              <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
              UNYX Gastronomy 360
            </p>
            <p className="mt-2 font-display text-xl font-bold">{combinedProposal.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                { label: "WhatsApp", icon: MessageCircle },
                { label: "IA", icon: Bot },
                { label: "Kommo", icon: Sparkles },
                { label: "POS", icon: ReceiptText },
                { label: "Cocina", icon: ChefHat },
                { label: "Inventario", icon: Store },
                { label: "Analítica", icon: BarChart3 },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <span
                    key={item.label}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] text-slate-300"
                  >
                    <Icon className="h-3 w-3 text-teal-300" aria-hidden="true" />
                    {item.label}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Incluye
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {combinedProposal.includes.slice(0, 8).map((item) => (
                <li key={item} className="flex items-start gap-1.5 text-[10px] text-slate-600">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-teal-200 bg-teal-50 p-3 text-[10px] text-teal-800">
            {combinedProposal.disclaimer}
          </div>

          <ProposalButton variant="teal" className="w-full" onClick={() => onGoTo(23)}>
            Ver inversión integral
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ProposalButton>
        </div>
      </div>
    </SlideFrame>
  );
}

export function CombinedPricingSlide({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  const pricing = combinedProposal.pricing;
  return (
    <SlideFrame
      number={24}
      eyebrow="Inversión integral"
      title="Transformación Digital Integral"
      subtitle="Dos soluciones trabajando como un solo ecosistema."
      actions={<Pill tone="green">Ahorro por contratación conjunta</Pill>}
    >
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="relative overflow-hidden rounded-3xl border border-teal-200 bg-gradient-to-br from-slate-950 via-slate-950 to-teal-950 p-5 text-white shadow-2xl">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-teal-400/20 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Pill tone="dark">
                  <Sparkles className="h-3 w-3 text-teal-300" aria-hidden="true" />
                  Ecosistema completo
                </Pill>
                <h3 className="mt-3 font-display text-2xl font-bold">{combinedProposal.name}</h3>
                <p className="mt-1 text-xs text-slate-400">{combinedProposal.tagline}</p>
              </div>
              <TrendingDown className="h-8 w-8 text-teal-300" aria-hidden="true" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">Implementación</p>
                <p className="mt-1 text-xs text-slate-500 line-through">
                  {formatUsd(pricing.regular_implementation_fee)}
                </p>
                <p className="font-display text-2xl font-bold text-white">
                  {formatUsd(pricing.implementation_fee)}
                </p>
                <p className="text-[9px] text-teal-300">
                  Ahorro {formatUsd(pricing.implementation_savings)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">Mensualidad</p>
                <p className="mt-1 text-xs text-slate-500 line-through">
                  {formatUsd(pricing.regular_monthly_subscription)}
                </p>
                <p className="font-display text-2xl font-bold text-teal-300">
                  {formatUsd(pricing.monthly_subscription)}
                  <span className="text-[10px] font-medium text-slate-400"> /mes</span>
                </p>
                <p className="text-[9px] text-teal-300">
                  Ahorro {formatUsd(pricing.monthly_savings)} /mes
                </p>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-teal-400/20 bg-teal-400/10 p-3 text-xs">
              <span className="text-teal-100">Primer pago de referencia</span>
              <span className="font-bold text-white">{formatUsd(pricing.first_payment_total_reference)}</span>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-xs">
              <span className="text-slate-300">Ahorro primer año</span>
              <span className="font-bold text-emerald-300">{formatUsd(pricing.first_year_savings)}</span>
            </div>

            <p className="mt-3 text-[9px] text-slate-500">
              Valores más IVA · primer año de referencia {formatUsd(pricing.first_year_total)}.
            </p>

            <ProposalButton
              variant="teal"
              className="mt-4 w-full"
              onClick={() => onSelectPlan("complete_solution")}
            >
              Calcular inversión integral
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ProposalButton>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              El ecosistema incluye
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {combinedProposal.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[10px] text-slate-600">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Implementación", value: pricing.implementation_savings },
              { label: "Mensualidad", value: pricing.monthly_savings },
              { label: "Primer año", value: pricing.first_year_savings },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
                <p className="text-[9px] uppercase tracking-wide text-emerald-700">{item.label}</p>
                <p className="mt-1 text-sm font-bold text-emerald-800">{formatUsd(item.value)}</p>
                <p className="text-[8px] text-emerald-700">ahorro</p>
              </div>
            ))}
          </div>

          <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-[9px] text-amber-800">
            {combinedProposal.disclaimer}
          </p>
          <p className="text-[9px] text-slate-500">
            Precio mostrado con el plan Restaurante. Los volúmenes Esencial y Alto se ajustan en la calculadora.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

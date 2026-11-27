import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  CircleDollarSign,
  Database,
  FileCheck2,
  Headphones,
  Landmark,
  MessageCircle,
  ReceiptText,
  RefreshCw,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import {
  combinedProposal,
  commercialProposal,
  crmPricingForTier,
  crmProposal,
  getConversationTier,
  posProposal,
  conversationTiers,
} from "@/modules/commercial-proposal/config";
import type { PlanId, ProposalPricing } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  CheckItem,
  LogoLockup,
  Pill,
  ProposalButton,
} from "@/modules/commercial-proposal/components/primitives";
import CustomerOrderSimulator from "@/modules/commercial-proposal/components/CustomerOrderSimulator";
import CrmPipelineMockup from "@/modules/commercial-proposal/components/CrmPipelineMockup";
import IntegrationDiagram from "@/modules/commercial-proposal/components/IntegrationDiagram";
import ProposalComparison from "@/modules/commercial-proposal/components/ProposalComparison";
import PricingCalculator from "@/modules/commercial-proposal/components/PricingCalculator";
import PricingCard from "@/modules/commercial-proposal/components/PricingCard";
import {
  ConversationLimitTable,
  ConversationPlanCards,
} from "@/modules/commercial-proposal/components/ConversationPlans";
import { AutoDemo, Reveal } from "@/modules/commercial-proposal/components/landing/Reveal";
import { Section } from "@/modules/commercial-proposal/components/landing/LandingSections";

export function LandingCrm({
  onSelectPlan,
  selectedTierId,
  onSelectTier,
}: {
  onSelectPlan: (plan: PlanId) => void;
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
}) {
  const demo = crmProposal.customer_experience_demo;
  const pipeline = crmProposal.crm_pipeline;
  const integration = crmProposal.restaurant_pe_integration;
  const crmPricing = crmPricingForTier(selectedTierId);
  const recommendedTier = conversationTiers.find((tier) => tier.recommended) ?? conversationTiers[1];

  return (
    <>
      <Section
        id="crm"
        tone="dark"
        eyebrow="Propuesta 02 · UNYX IA + Kommo CRM"
        title={crmProposal.name}
        subtitle={crmProposal.tagline}
      >
        <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <Pill tone="dark">Atención 24/7</Pill>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                Tu restaurante disponible en cada conversación
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                La IA atiende, recomienda, recibe pedidos y deriva a una persona cuando hace falta.
                Kommo centraliza el seguimiento comercial.
              </p>
              <ul className="mt-4 space-y-2">
                {crmProposal.benefits.slice(0, 6).map((benefit) => (
                  <CheckItem key={benefit} tone="dark" className="text-xs">
                    {benefit}
                  </CheckItem>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {crmProposal.modules.slice(0, 7).map((module) => (
                  <span
                    key={module.id}
                    className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[9px] font-semibold text-slate-300"
                  >
                    {module.name}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            {demo && pipeline && (
              <AutoDemo>
                {(active) => (
                  <div className="rounded-3xl border border-white/10 bg-white p-3 sm:p-4">
                    <CustomerOrderSimulator demo={demo} pipeline={pipeline} active={active} />
                  </div>
                )}
              </AutoDemo>
            )}
          </Reveal>
        </div>
      </Section>

      {pipeline && (
        <Section
          id="crm-pipeline"
          eyebrow="Kommo CRM"
          title="Cada pedido bajo control"
          subtitle="Las conversaciones se convierten en oportunidades con seguimiento y responsables claros."
        >
          <Reveal>
            <CrmPipelineMockup pipeline={pipeline} />
          </Reveal>
        </Section>
      )}

      {integration && (
        <Section
          id="integracion"
          tone="soft"
          eyebrow="Integración"
          title="Potenciamos tu sistema actual"
          subtitle="Diseñamos la conexión según los mecanismos técnicos disponibles, sin asumir una integración garantizada."
        >
          <Reveal>
            <IntegrationDiagram integration={integration} />
          </Reveal>
        </Section>
      )}

      <Section
        id="precio-crm"
        eyebrow="Inversión IA + Kommo CRM"
        title="Atención automatizada con una suscripción predecible"
        subtitle={`Elige el volumen de conversaciones que necesita el restaurante. El plan Restaurante incluye ${recommendedTier.monthly_ai_conversations.toLocaleString("es-EC")} conversaciones IA al mes.`}
      >
        <Reveal>
          <div className="mb-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Planes de conversaciones IA
            </p>
            <ConversationPlanCards
              selectedTierId={selectedTierId}
              onSelectTier={onSelectTier}
            />
          </div>
        </Reveal>
        <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <PricingCard
              planId="crm_ai"
              name={crmProposal.short_name}
              tagline={crmProposal.tagline}
              pricing={crmPricing}
              tone="teal"
              badge={getConversationTier(selectedTierId).recommended ? "Plan recomendado" : "Plan seleccionado"}
              onSelect={onSelectPlan}
            />
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-3">
              <div className="rounded-2xl border border-teal-200 bg-white p-4 shadow-sm">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-700">
                  Impacto comercial esperado
                </p>
                <ul className="mt-3 space-y-2">
                  {crmProposal.benefits.slice(0, 6).map((benefit) => (
                    <CheckItem key={benefit} className="text-xs">
                      {benefit}
                    </CheckItem>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                  Continuidad operativa
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {crmProposal.operational_model}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] text-slate-300">
                  {["WhatsApp API", "Kommo CRM", "IA", "Delivery"].map((item) => (
                    <span key={item} className="flex items-center gap-1.5">
                      <Check className="h-3 w-3 text-teal-300" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[10px] text-amber-800">
                <p className="font-bold">Integración con Restaurante PE</p>
                <p className="mt-1">
                  Sujeta a viabilidad técnica. Si no existe una API compatible, se habilita el flujo
                  asistido desde Kommo CRM.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

export function LandingCombined({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  const steps = combinedProposal.future_integrated_workflow;
  const pricing = combinedProposal.pricing;

  return (
    <Section
      id="integral"
      tone="soft"
      eyebrow="Solución integral"
      title={combinedProposal.name}
      subtitle={combinedProposal.tagline}
    >
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Flujo integrado futuro
                </p>
                <h3 className="font-display text-xl font-bold text-slate-950">
                  De la conversación a la operación
                </h3>
              </div>
              <Pill tone="teal">{steps.length} pasos</Pill>
            </div>
            <div className="mt-4 space-y-2">
              {steps.map((step, index) => (
                <div key={step} className="flex items-center gap-3">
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
                  <p className="text-xs text-slate-600">{step}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {combinedProposal.includes.slice(0, 9).map((item) => (
                <span
                  key={item}
                  className="flex items-start gap-1.5 rounded-lg bg-slate-50 p-2 text-[9px] text-slate-600"
                >
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-xl">
            <Pill tone="dark">Ahorro por contratación conjunta</Pill>
            <h3 className="mt-3 font-display text-2xl font-bold">{combinedProposal.short_name}</h3>
            <p className="mt-1 text-xs text-slate-400">{combinedProposal.description}</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-[9px] uppercase tracking-wide text-slate-400">Implementación</p>
                <p className="mt-1 text-xs text-slate-500 line-through">
                  {formatUsd(pricing.regular_implementation_fee)}
                </p>
                <p className="text-2xl font-bold">{formatUsd(pricing.implementation_fee)}</p>
                <p className="text-[9px] text-teal-300">
                  Ahorro {formatUsd(pricing.implementation_savings)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-[9px] uppercase tracking-wide text-slate-400">Mensualidad</p>
                <p className="mt-1 text-xs text-slate-500 line-through">
                  {formatUsd(pricing.regular_monthly_subscription)}
                </p>
                <p className="text-2xl font-bold text-teal-300">{formatUsd(pricing.monthly_subscription)}</p>
                <p className="text-[9px] text-teal-300">
                  Ahorro {formatUsd(pricing.monthly_savings)} /mes
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-teal-400/20 bg-teal-400/10 p-3 text-xs">
              <span className="text-teal-100">Ahorro primer año</span>
              <span className="font-bold text-emerald-300">{formatUsd(pricing.first_year_savings)}</span>
            </div>
            <p className="mt-3 text-[9px] text-slate-500">
              Valores más IVA. Primer año de referencia {formatUsd(pricing.first_year_total)}.
            </p>
            <ProposalButton
              variant="teal"
              className="mt-4 w-full"
              onClick={() => onSelectPlan("complete_solution")}
            >
              Calcular inversión integral
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ProposalButton>
            <p className="mt-3 text-[9px] text-slate-500">{combinedProposal.disclaimer}</p>
            <p className="mt-2 text-[9px] text-slate-500">
              Precio mostrado con el plan Restaurante. Los volúmenes Esencial y Alto se ajustan en la calculadora.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function LandingComparison() {
  const recommendedTier = conversationTiers.find((tier) => tier.recommended) ?? conversationTiers[1];
  return (
    <Section
      id="comparador"
      eyebrow="Comparador"
      title="¿Qué solución se adapta mejor a tu negocio?"
      subtitle="Capacidades, inversión y alcance lado a lado. La solución integral conecta ambas propuestas."
    >
      <Reveal>
        <ProposalComparison comparison={commercialProposal.comparison} />
      </Reveal>
      <p className="mt-2 text-[9px] text-slate-500">
        IA + Kommo CRM: plan Restaurante con {recommendedTier.monthly_ai_conversations.toLocaleString("es-EC")} conversaciones. Esencial{" "}
        {conversationTiers[0].monthly_ai_conversations.toLocaleString("es-EC")} desde{" "}
        {formatUsd(conversationTiers[0].monthly_subscription)}/mes; Alto volumen{" "}
        {conversationTiers[2].monthly_ai_conversations.toLocaleString("es-EC")} por{" "}
        {formatUsd(conversationTiers[2].monthly_subscription)}/mes.
      </p>
      <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-blue-200 bg-blue-50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-blue-900">
          ¿Quieres comparar el impacto según el período? Calcula la inversión a 12, 24 o 36 meses.
        </p>
        <a
          href="#inversion"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-500"
        >
          Abrir calculadora
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}

export function LandingInvestment({
  selectedPlan,
  onSelectPlan,
  selectedTierId,
  onSelectTier,
}: {
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
}) {
  return (
    <Section
      id="inversion"
      tone="soft"
      eyebrow="Planificador"
      title="Planifica tu inversión"
      subtitle="Selecciona el plan y el período. Los cálculos usan los valores centralizados de esta propuesta."
    >
      <Reveal>
        <PricingCalculator
          config={commercialProposal.pricing_calculator}
          selectedPlan={selectedPlan}
          onSelectPlan={onSelectPlan}
          selectedTierId={selectedTierId}
          onSelectTier={onSelectTier}
        />
      </Reveal>
    </Section>
  );
}

function LimitList({ pricing, label }: { pricing: ProposalPricing; label: string }) {
  const labels: Record<string, string> = {
    branches: "Sucursales",
    platform_users: "Usuarios plataforma",
    monthly_ai_purchase_records: "Registros IA de compras / mes",
    whatsapp_numbers: "Números WhatsApp",
    monthly_remote_support_hours: "Soporte remoto / mes",
    kommo_users: "Usuarios Kommo",
    monthly_ai_conversations: "Conversaciones IA / mes",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">{label}</p>
      <div className="mt-2 space-y-1">
        {Object.entries(pricing.usage_limits).map(([key, value]) => (
          <div key={key} className="flex justify-between text-[9px]">
            <span className="text-slate-500">{labels[key] ?? key}</span>
            <span className="font-bold text-slate-800">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LandingConditions() {
  const conditions = commercialProposal.commercial_conditions;
  return (
    <Section
      id="condiciones"
      eyebrow="Condiciones comerciales"
      title="Un modelo claro, sin sorpresas"
      subtitle="Implementación inicial, suscripción mensual, alcance y responsabilidades definidos."
    >
      <div className="grid gap-3 xl:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <div className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { icon: CalendarCheck, title: "Contrato", value: `${conditions.minimum_contract_months} meses` },
                {
                  icon: CircleDollarSign,
                  title: "Implementación",
                  value: `${conditions.implementation_payment.initial_percentage}% inicio · ${conditions.implementation_payment.first_operational_release_percentage}% entrega`,
                },
                { icon: Landmark, title: "Mensualidad", value: "Anticipada desde el primer módulo operativo" },
                { icon: Building2, title: "Alcance inicial", value: conditions.initial_scope },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-3">
                    <Icon className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-wide text-slate-500">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-800">{item.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                <FileCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
                Propiedad, soporte y mantenimiento
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-3 text-[10px] text-slate-600">
                  <strong className="block text-slate-800">Software</strong>
                  {conditions.software_ownership}
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-[10px] text-slate-600">
                  <strong className="block text-slate-800">Datos del cliente</strong>
                  {conditions.customer_data_ownership}
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-[10px] text-slate-600">
                  <strong className="block text-slate-800">Soporte</strong>
                  {conditions.support}
                </div>
                <div className="rounded-xl bg-slate-50 p-3 text-[10px] text-slate-600">
                  <strong className="block text-slate-800">Mantenimiento</strong>
                  {conditions.maintenance}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="space-y-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Límites operativos
              </p>
              <div className="mt-2 space-y-2">
                <LimitList pricing={posProposal.pricing} label="POS + IA" />
                <ConversationLimitTable />
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Exclusiones principales
              </p>
              <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {conditions.exclusions.slice(0, 10).map((item) => (
                  <p key={item} className="text-[9px] text-amber-800">
                    • {item}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-slate-950 p-4 text-white">
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-300">
                <ReceiptText className="h-3.5 w-3.5" aria-hidden="true" />
                Impuestos
              </p>
              <p className="mt-2 text-[10px] text-slate-300">{conditions.taxes.display_text}</p>
              <p className="mt-1 text-[9px] text-slate-500">
                IVA referencial {conditions.taxes.reference_iva_percentage}%. Los requisitos de
                facturación electrónica se validan antes del POS.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
      <p className="mt-3 text-[9px] text-slate-500">{conditions.scope_validation}</p>
    </Section>
  );
}

const services = [
  { icon: ServerCog, title: "Hosting e infraestructura" },
  { icon: Database, title: "Respaldos" },
  { icon: Sparkles, title: "Inteligencia artificial" },
  { icon: MessageCircle, title: "WhatsApp API" },
  { icon: RefreshCw, title: "Actualizaciones" },
  { icon: Headphones, title: "Soporte remoto" },
  { icon: Users, title: "Capacitación" },
  { icon: ShieldCheck, title: "Seguridad" },
];

export function LandingFinalCta() {
  return (
    <>
      <Section
        id="servicios"
        eyebrow="Servicios administrados"
        title="Nosotros gestionamos la tecnología. Tú gestionas tu negocio."
        subtitle="Una suscripción que concentra infraestructura, inteligencia artificial, WhatsApp, soporte y evolución."
      >
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title}>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="text-[10px] font-bold text-slate-700">{service.title}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-3 text-[9px] text-slate-500">
          Servicios incluidos dentro de los límites y alcance del plan contratado.
        </p>
      </Section>

      <section className="relative overflow-hidden bg-[#0B1120] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(37,99,235,0.3),transparent_36%),radial-gradient(circle_at_85%_80%,rgba(20,184,166,0.2),transparent_36%)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1280px] gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <Pill tone="dark">Siguiente paso</Pill>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Comencemos la transformación digital de Barbosa Guayaca
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Selecciona la solución, validamos el alcance y avanzamos por fases. Tu restaurante
              sigue operando durante la implementación.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#inversion"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-500"
              >
                Calcular inversión
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/propuesta-comercial"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                <Rocket className="h-4 w-4" aria-hidden="true" />
                Ver presentación completa
              </a>
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {[
              "Selección de la solución",
              "Levantamiento de requerimientos",
              "Validación del alcance",
              "Inicio de implementación",
            ].map((step, index) => (
              <div key={step} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-400/15 text-[10px] font-bold text-teal-300">
                  {index + 1}
                </span>
                <p className="mt-2 text-xs font-semibold text-slate-200">{step}</p>
              </div>
            ))}
            <div className="sm:col-span-2">
              <LogoLockup tone="dark" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

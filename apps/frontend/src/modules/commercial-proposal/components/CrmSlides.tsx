import {
  ArrowRight,
  Bot,
  Check,
  MessageCircleQuestion,
  ShieldCheck,
  Sparkles,
  UserRound,
  Workflow,
} from "lucide-react";

import { crmPricingForTier, crmProposal, getConversationTier } from "@/modules/commercial-proposal/config";
import type { PlanId } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  Pill,
  SectionDivider,
  SlideFrame,
} from "@/modules/commercial-proposal/components/primitives";
import { ModuleIcon } from "@/modules/commercial-proposal/components/ModuleIcon";
import CustomerOrderSimulator from "@/modules/commercial-proposal/components/CustomerOrderSimulator";
import CrmPipelineMockup from "@/modules/commercial-proposal/components/CrmPipelineMockup";
import KnowledgeBaseMockup from "@/modules/commercial-proposal/components/KnowledgeBaseMockup";
import IntegrationDiagram from "@/modules/commercial-proposal/components/IntegrationDiagram";
import ImplementationTimeline from "@/modules/commercial-proposal/components/ImplementationTimeline";
import PricingCard from "@/modules/commercial-proposal/components/PricingCard";
import { ConversationPlanCards } from "@/modules/commercial-proposal/components/ConversationPlans";
import {
  TypingIndicator,
  WhatsAppBubble,
  WhatsAppFrame,
} from "@/modules/commercial-proposal/components/WhatsAppFrame";

export function CrmIntroSlide({ onNext }: { onNext: () => void }) {
  return (
    <SectionDivider
      number={14}
      label="Propuesta 02"
      title={crmProposal.name}
      subtitle={crmProposal.tagline}
      tagline={crmProposal.operational_model ?? "Complementa tu operación actual"}
      tone="teal"
    >
      <div className="mx-auto max-w-[470px] space-y-3">
        <WhatsAppFrame
          title="Barbosa Guayaca"
          subtitle="asistente virtual"
          bodyClassName="min-h-[250px] max-h-[250px]"
          footer={
            <div className="flex justify-center">
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold text-teal-700"
              >
                Ver capacidades comerciales
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          }
        >
          <WhatsAppBubble from="customer">Hola, quisiera pedir algo para almorzar.</WhatsAppBubble>
          <WhatsAppBubble from="assistant">
            ¡Hola! Bienvenido a Barbosa Guayaca. ¿Te gustaría conocer nuestro menú o ya tienes algún
            plato en mente?
          </WhatsAppBubble>
          <WhatsAppBubble from="customer">Quiero dos ceviches y un arroz marinero.</WhatsAppBubble>
          <TypingIndicator />
        </WhatsAppFrame>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[9px] uppercase tracking-wide text-slate-400">Kommo CRM</p>
            <p className="mt-1 text-xs font-bold text-white">Conversación → pedido</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-[9px] uppercase tracking-wide text-slate-400">Atención</p>
            <p className="mt-1 text-xs font-bold text-white">IA + derivación humana</p>
          </div>
        </div>
      </div>
    </SectionDivider>
  );
}

export function CrmCapabilitiesSlide() {
  const highlights = [
    "Atención automatizada 24/7",
    "Menú digital inteligente",
    "Recepción de pedidos",
    "Gestión de delivery",
    "Preguntas frecuentes",
    "Recomendaciones",
    "Seguimiento comercial",
    "Atención humana cuando sea necesario",
  ];

  return (
    <SlideFrame
      number={15}
      eyebrow="Capacidades"
      title="Tu restaurante disponible en cada conversación"
      subtitle="Una experiencia comercial automatizada, conectada al equipo cuando se necesita."
      actions={<Pill tone="green">WhatsApp + IA + CRM</Pill>}
    >
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {highlights.map((item, index) => {
          const Icon = index === 7 ? UserRound : index === 5 ? Sparkles : MessageCircleQuestion;
          return (
            <div
              key={item}
              className={cn(
                "rounded-2xl border p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
                index === 0
                  ? "border-teal-200 bg-teal-50"
                  : "border-slate-200 bg-white"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-xl",
                  index === 0 ? "bg-teal-500 text-white" : "bg-slate-100 text-slate-600"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold text-slate-900">{item}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid gap-3 xl:grid-cols-3">
        {crmProposal.modules.slice(0, 3).map((module) => (
          <div key={module.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                <ModuleIcon name={module.icon} className="h-4 w-4" />
              </span>
              <p className="text-xs font-bold text-slate-800">{module.name}</p>
            </div>
            <ul className="mt-2 space-y-1">
              {module.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-start gap-1.5 text-[10px] text-slate-500">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-2 text-[9px] text-slate-500">
        Capacidades propuestas; la configuración final se define en el levantamiento comercial.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Pill tone="light">
          <Bot className="h-3 w-3" aria-hidden="true" /> Identidad y tono personalizados
        </Pill>
        <Pill tone="light">
          <Workflow className="h-3 w-3" aria-hidden="true" /> Derivación a atención humana
        </Pill>
        <Pill tone="light">
          <ShieldCheck className="h-3 w-3" aria-hidden="true" /> Sin mensajes reales en la demo
        </Pill>
      </div>
    </SlideFrame>
  );
}

export function CustomerDemoSlide({ active }: { active: boolean }) {
  const demo = crmProposal.customer_experience_demo;
  const pipeline = crmProposal.crm_pipeline;
  if (!demo || !pipeline) return null;
  return (
    <SlideFrame
      number={16}
      eyebrow="Experiencia del cliente"
      title="Así comprarán tus clientes"
      subtitle="La IA conversa, estructura el pedido y lo refleja en el CRM en tiempo real."
      actions={<Pill tone="amber">Simulación</Pill>}
    >
      <CustomerOrderSimulator demo={demo} pipeline={pipeline} active={active} />
    </SlideFrame>
  );
}

export function CrmPipelineSlide() {
  const pipeline = crmProposal.crm_pipeline;
  if (!pipeline) return null;
  return (
    <SlideFrame
      number={17}
      eyebrow="Kommo CRM"
      title="Cada pedido bajo control"
      subtitle="Kommo CRM centraliza las conversaciones y el seguimiento comercial."
      actions={<Pill tone="violet">Kanban interactivo</Pill>}
    >
      <CrmPipelineMockup pipeline={pipeline} />
    </SlideFrame>
  );
}

export function KnowledgeSlide() {
  return (
    <SlideFrame
      number={18}
      eyebrow="Conocimiento"
      title="Una IA que conoce tu restaurante"
      subtitle="Actualiza la información comercial desde una plataforma administrativa."
      actions={<Pill tone="teal">Autogestión</Pill>}
    >
      <KnowledgeBaseMockup />
    </SlideFrame>
  );
}

export function IntegrationSlide() {
  const integration = crmProposal.restaurant_pe_integration;
  if (!integration) return null;
  return (
    <SlideFrame
      number={19}
      eyebrow="Integración"
      title="Conectamos la inteligencia artificial con tu operación"
      subtitle="Integración con Restaurante PE según viabilidad técnica."
      actions={<Pill tone="amber">Sujeta a evaluación</Pill>}
    >
      <IntegrationDiagram integration={integration} />
    </SlideFrame>
  );
}

export function CrmRoadmapSlide() {
  return (
    <SlideFrame
      number={20}
      eyebrow="Implementación"
      title="De la planificación a la atención automatizada"
      subtitle="Un despliegue progresivo, con validación técnica y operativa en cada etapa."
      actions={<Pill tone="teal">{crmProposal.implementation.estimated_duration_weeks} semanas</Pill>}
    >
      <ImplementationTimeline implementation={crmProposal.implementation} accent="teal" />
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-teal-200 bg-teal-50 p-3 text-[10px] text-teal-800">
        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          La integración con Restaurante PE se evaluará técnicamente; si no es viable, se habilitará
          el flujo asistido desde Kommo CRM.
        </span>
      </div>
    </SlideFrame>
  );
}

export function CrmPricingSlide({
  onSelectPlan,
  selectedTierId,
  onSelectTier,
}: {
  onSelectPlan: (plan: PlanId) => void;
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
}) {
  const crmPricing = crmPricingForTier(selectedTierId);
  return (
    <SlideFrame
      number={21}
      eyebrow="Inversión"
      title="Tu inversión en atención y ventas automatizadas"
      subtitle="Una suscripción predecible para automatizar la atención y ordenar los pedidos."
      actions={<Pill tone="teal">Más IVA</Pill>}
    >
      <div className="mb-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
          Planes de conversaciones IA
        </p>
        <ConversationPlanCards selectedTierId={selectedTierId} onSelectTier={onSelectTier} />
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <PricingCard
          planId="crm_ai"
          name={crmProposal.short_name}
          tagline={crmProposal.tagline}
          pricing={crmPricing}
          tone="teal"
          badge={getConversationTier(selectedTierId).recommended ? "Plan recomendado" : "Plan seleccionado"}
          onSelect={onSelectPlan}
        />

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Impacto comercial esperado
            </p>
            <ul className="mt-3 space-y-2">
              {crmProposal.benefits.slice(0, 6).map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-xs text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Continuidad operativa
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {crmProposal.operational_model}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["WhatsApp API", "Kommo CRM", "IA", "Delivery"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[9px] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-[10px] text-amber-800">
            <p className="font-bold">Integración con Restaurante PE</p>
            <p className="mt-1">
              La integración directa está sujeta a viabilidad técnica. El flujo asistido permite
              operar aunque no exista una API compatible.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-3 text-[10px] text-slate-500">
            Primer año de referencia:{" "}
            <strong className="text-slate-900">
              {formatUsd(crmPricing.first_year_total ?? 0)}
            </strong>{" "}
            antes de IVA.
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

import {
  ArrowRight,
  Camera,
  Check,
  ChefHat,
  Clock3,
  MessageSquareText,
  Mic,
  Monitor,
  Play,
  ShoppingCart,
  Sparkles,
  Utensils,
  Wallet,
  Warehouse,
} from "lucide-react";

import { posProposal } from "@/modules/commercial-proposal/config";
import type { PlanId } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import {
  Pill,
  ProposalButton,
  SectionDivider,
  SlideFrame,
} from "@/modules/commercial-proposal/components/primitives";
import EcosystemDiagram from "@/modules/commercial-proposal/components/EcosystemDiagram";
import POSMockup from "@/modules/commercial-proposal/components/POSMockup";
import InventoryFlow from "@/modules/commercial-proposal/components/InventoryFlow";
import PurchaseAISimulator from "@/modules/commercial-proposal/components/PurchaseAISimulator";
import PurchaseAIWorkflow from "@/modules/commercial-proposal/components/PurchaseAIWorkflow";
import AnalyticsDashboard from "@/modules/commercial-proposal/components/AnalyticsDashboard";
import ImplementationTimeline from "@/modules/commercial-proposal/components/ImplementationTimeline";
import PricingCard from "@/modules/commercial-proposal/components/PricingCard";

const opsModules = posProposal.modules.filter((module) =>
  ["pos", "cash_management", "kitchen", "menu"].includes(module.id)
);

export function PosIntroSlide({ onNext }: { onNext: () => void }) {
  return (
    <SectionDivider
      number={4}
      label="Propuesta 01"
      title={posProposal.name}
      subtitle={posProposal.tagline}
      tagline="Desarrollo modular y progresivo"
    >
      <div className="relative mx-auto max-w-[520px]">
        <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between rounded-xl bg-slate-950/80 px-3 py-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500 text-[10px] font-black">
                BG
              </span>
              <div>
                <p className="text-[10px] font-bold">UNYX POS</p>
                <p className="text-[8px] text-slate-500">Operación centralizada</p>
              </div>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-emerald-400/10 px-2 py-1 text-[8px] font-bold text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> En línea
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            {[
              { label: "Ventas hoy", value: "$1,240", icon: ShoppingCart, color: "text-blue-300" },
              { label: "Mesas activas", value: "4 / 6", icon: Utensils, color: "text-teal-300" },
              { label: "Stock crítico", value: "2 insumos", icon: Warehouse, color: "text-amber-300" },
              { label: "Caja", value: "Abierta", icon: Wallet, color: "text-emerald-300" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="rounded-xl border border-white/10 bg-slate-950/70 p-3">
                  <Icon className={cn("h-4 w-4", item.color)} aria-hidden="true" />
                  <p className="mt-2 text-[8px] uppercase tracking-wide text-slate-500">{item.label}</p>
                  <p className="text-sm font-bold text-white">{item.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-2 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <div className="flex items-center justify-between text-[9px] text-slate-400">
              <span>Comandas en cocina</span>
              <span>3 pendientes · 2 listas</span>
            </div>
            <div className="mt-2 flex gap-1.5">
              {["Mesa 2", "Mesa 4", "Delivery"].map((item, index) => (
                <span
                  key={item}
                  className={cn(
                    "flex-1 rounded-lg px-2 py-1.5 text-[8px] font-semibold",
                    index === 2 ? "bg-emerald-400/15 text-emerald-200" : "bg-white/5 text-slate-300"
                  )}
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-3 py-2 text-[10px] font-bold text-white transition-colors hover:bg-blue-400"
          >
            Recorrer el ecosistema
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </SectionDivider>
  );
}

export function PosEcosystemSlide() {
  return (
    <SlideFrame
      number={5}
      eyebrow="Ecosistema POS"
      title="Todo tu restaurante conectado"
      subtitle="Una plataforma modular: cada área comparte información con las demás."
      actions={<Pill tone="teal">{posProposal.modules.length} módulos</Pill>}
    >
      <EcosystemDiagram modules={posProposal.modules} />
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        {[
          "Implementación progresiva",
          "Personalizable a la operación",
          "Escalable por módulos",
        ].map((item) => (
          <span
            key={item}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-[10px] font-semibold text-slate-600"
          >
            <Check className="h-3 w-3 text-emerald-600" strokeWidth={3} aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[9px] text-slate-500">
        Módulos y capacidades propuestos dentro del alcance; se implementan y validan por fases.
      </p>
    </SlideFrame>
  );
}

export function PosOperationsSlide() {
  return (
    <SlideFrame
      number={6}
      eyebrow="Operación diaria"
      title="Una operación más organizada"
      subtitle="Ventas, caja, cocina y menú trabajando sobre la misma información."
    >
      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        <POSMockup />

        <div className="space-y-2">
          {opsModules.map((module) => {
            const Icon =
              module.id === "pos"
                ? Monitor
                : module.id === "cash_management"
                  ? Wallet
                  : module.id === "kitchen"
                    ? ChefHat
                    : Utensils;
            return (
              <div key={module.id} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-bold text-slate-800">{module.name}</p>
                </div>
                <p className="mt-2 text-[10px] leading-relaxed text-slate-500">
                  {module.features.slice(0, 4).join(" · ")}
                </p>
              </div>
            );
          })}

          <div className="rounded-xl bg-slate-950 p-3 text-white">
            <p className="text-[10px] font-bold uppercase tracking-wide text-teal-300">
              Resultado operativo
            </p>
            <p className="mt-1 text-[11px] text-slate-300">
              Menos pizarras, menos mensajes cruzados y una sola versión de la operación.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function InventoryRecipesSlide() {
  return (
    <SlideFrame
      number={7}
      eyebrow="Inventario y recetas"
      title="Controla cada ingrediente"
      subtitle="Relaciona las compras, las recetas y las ventas para conocer el costo real de cada plato."
      actions={<Pill tone="teal">Compras → inventario → recetas → ventas</Pill>}
    >
      <InventoryFlow />
      <div className="mt-3 flex flex-wrap gap-2">
        {posProposal.modules
          .filter((module) => ["inventory", "recipes", "suppliers", "purchases"].includes(module.id))
          .map((module) => (
            <span
              key={module.id}
              className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-semibold text-slate-600"
            >
              {module.name}
            </span>
          ))}
      </div>
    </SlideFrame>
  );
}

const inputMethodIcons = [Mic, Camera, MessageSquareText];

export function PurchaseAIIntroSlide({ onGoTo }: { onGoTo: (index: number) => void }) {
  const demo = posProposal.purchase_ai_demo;
  if (!demo) return null;

  return (
    <SlideFrame
      number={8}
      tone="dark"
      eyebrow="Compras con IA"
      title={demo.title}
      subtitle={demo.subtitle}
      actions={<Pill tone="dark">Demostración interactiva</Pill>}
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <div className="grid gap-2 sm:grid-cols-3">
            {demo.input_methods.map((method, index) => {
              const Icon = inputMethodIcons[index] ?? Sparkles;
              return (
                <div
                  key={method}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <Icon className="h-5 w-5 text-teal-300" aria-hidden="true" />
                  <p className="mt-2 text-xs font-bold text-white">{method}</p>
                  <p className="mt-1 text-[10px] text-slate-400">
                    {index === 0
                      ? "Nota de voz del colaborador."
                      : index === 1
                        ? "Factura o nota de venta."
                        : "Mensaje escrito en WhatsApp."}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              La IA interpreta
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              “{demo.example_audio_transcription}”
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {demo.extracted_data.map((item) => (
                <span
                  key={item.product}
                  className="rounded-full border border-white/10 bg-slate-950/60 px-2.5 py-1 text-[9px] text-slate-300"
                >
                  {item.product}
                  {item.quantity ? ` · ${item.quantity} ${item.unit}` : " · dato pendiente"}
                </span>
              ))}
            </div>
            <p className="mt-3 text-[9px] text-slate-500">
              Los datos faltantes se solicitan antes del registro definitivo.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ProposalButton variant="primary" onClick={() => onGoTo(8)}>
              <Play className="h-4 w-4" aria-hidden="true" />
              Ver simulación completa
            </ProposalButton>
            <span className="text-[10px] text-slate-500">
              Sin envíos reales · entorno de demostración
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
              De WhatsApp a tu inventario
            </p>
            <Pill tone="dark">IA</Pill>
          </div>

          <div className="mt-4 space-y-2">
            {[
              { icon: MessageSquareText, title: "Mensaje recibido", detail: "Audio, texto o imagen" },
              { icon: Sparkles, title: "Productos detectados", detail: "3 productos · 1 pendiente" },
              { icon: Warehouse, title: "Inventario actualizado", detail: "Después de la confirmación" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/15 text-teal-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold text-white">{item.title}</p>
                    <p className="text-[9px] text-slate-400">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-teal-400/20 bg-teal-400/10 p-3">
            <div>
              <p className="text-[9px] uppercase tracking-wide text-teal-200">Total detectado</p>
              <p className="font-display text-xl font-bold text-white">{formatUsd(demo.total_purchase, 2)}</p>
            </div>
            <span className="text-[9px] text-teal-200">Menos digitación</span>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

export function PurchaseAIDemoSlide() {
  const demo = posProposal.purchase_ai_demo;
  if (!demo) return null;
  return (
    <SlideFrame
      number={9}
      eyebrow="Interacción"
      title="Compras inteligentes en acción"
      subtitle="Selecciona el formato de entrada, envía el mensaje simulado y completa los datos faltantes."
      actions={<Pill tone="amber">Simulación</Pill>}
    >
      <PurchaseAISimulator demo={demo} />
    </SlideFrame>
  );
}

export function PurchaseAIWorkflowSlide() {
  const demo = posProposal.purchase_ai_demo;
  if (!demo) return null;
  return (
    <SlideFrame
      number={10}
      eyebrow="Flujo de valor"
      title="De WhatsApp a tu inventario"
      subtitle="Cinco pasos con validación humana antes de afectar la operación."
    >
      <PurchaseAIWorkflow demo={demo} />
    </SlideFrame>
  );
}

export function AnalyticsSlide() {
  const dashboard = posProposal.dashboard_demo;
  if (!dashboard) return null;
  return (
    <SlideFrame
      number={11}
      eyebrow="Inteligencia de negocios"
      title="Información para tomar mejores decisiones"
      subtitle="Indicadores de ventas, costos y rentabilidad construidos sobre la operación real."
      actions={<Pill tone="amber">{dashboard.data_type}</Pill>}
    >
      <AnalyticsDashboard demo={dashboard} />
    </SlideFrame>
  );
}

export function PosRoadmapSlide() {
  return (
    <SlideFrame
      number={12}
      eyebrow="Implementación"
      title="Una implementación progresiva"
      subtitle="Tu restaurante continúa operando mientras desarrollamos y validamos cada módulo."
      actions={<Pill tone="teal">{posProposal.implementation.estimated_duration_weeks} semanas</Pill>}
    >
      <ImplementationTimeline implementation={posProposal.implementation} />
      <div className="mt-3 flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-[10px] text-blue-800">
        <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{posProposal.development_model?.transition_strategy}</span>
      </div>
    </SlideFrame>
  );
}

export function PosPricingSlide({
  onSelectPlan,
}: {
  onSelectPlan: (plan: PlanId) => void;
}) {
  return (
    <SlideFrame
      number={13}
      eyebrow="Inversión"
      title="Tu inversión en una gestión más inteligente"
      subtitle="Implementación inicial accesible y una mensualidad predecible dentro del alcance contratado."
      actions={<Pill tone="teal">Más IVA</Pill>}
    >
      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <PricingCard
          planId="pos_ai"
          name={posProposal.short_name}
          tagline={posProposal.tagline}
          pricing={posProposal.pricing}
          tone="blue"
          onSelect={onSelectPlan}
        />

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Qué obtiene el restaurante
            </p>
            <ul className="mt-3 space-y-2">
              {posProposal.benefits.slice(0, 6).map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-xs text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
              Servicios administrados por UNYX
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-[10px] text-slate-300">
              {[
                "Hosting e infraestructura",
                "Respaldos",
                "IA dentro del plan",
                "WhatsApp API",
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
              {formatUsd(posProposal.pricing.first_year_total ?? 0)} según mensualidades del plan,
              antes de IVA. La inversión total se calcula en la diapositiva de la calculadora.
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}

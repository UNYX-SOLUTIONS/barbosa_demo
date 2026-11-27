import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  CircleDollarSign,
  Database,
  FileCheck2,
  Gauge,
  Headphones,
  Landmark,
  LockKeyhole,
  MessageCircle,
  Printer,
  ReceiptText,
  RefreshCw,
  Rocket,
  ServerCog,
  ShieldCheck,
  Sparkles,
  UserRoundCheck,
} from "lucide-react";

import {
  commercialProposal,
  posProposal,
} from "@/modules/commercial-proposal/config";
import type { CalculatorConfig, PlanId, ProposalPricing } from "@/modules/commercial-proposal/types";
import {
  CheckItem,
  LogoLockup,
  Pill,
  ProposalButton,
  SlideFrame,
} from "@/modules/commercial-proposal/components/primitives";
import PricingCalculator from "@/modules/commercial-proposal/components/PricingCalculator";
import { ConversationLimitTable } from "@/modules/commercial-proposal/components/ConversationPlans";

export function CalculatorSlide({
  config,
  selectedPlan,
  onSelectPlan,
  selectedTierId,
  onSelectTier,
}: {
  config: CalculatorConfig;
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
}) {
  return (
    <SlideFrame
      number={25}
      eyebrow="Planificador"
      title="Planifica tu inversión"
      subtitle="Selecciona el plan y el período. Los cálculos usan los valores centralizados de esta propuesta."
      actions={<Pill tone="teal">Calculadora interactiva</Pill>}
    >
      <PricingCalculator
        config={config}
        selectedPlan={selectedPlan}
        onSelectPlan={onSelectPlan}
        selectedTierId={selectedTierId}
        onSelectTier={onSelectTier}
      />
    </SlideFrame>
  );
}

const services = [
  { icon: ServerCog, title: "Hosting e infraestructura", detail: "Operación administrada por UNYX." },
  { icon: Database, title: "Almacenamiento y respaldos", detail: "Información resguardada." },
  { icon: Sparkles, title: "Inteligencia artificial", detail: "Consumo dentro del plan contratado." },
  { icon: MessageCircle, title: "WhatsApp API", detail: "Canal dentro del plan contratado." },
  { icon: ShieldCheck, title: "Actualizaciones de seguridad", detail: "Mantenimiento preventivo." },
  { icon: RefreshCw, title: "Mejoras del alcance", detail: "Evolución dentro de lo contratado." },
  { icon: Headphones, title: "Soporte remoto", detail: "Horario laboral y horas incluidas." },
  { icon: UserRoundCheck, title: "Capacitación inicial", detail: "Acompañamiento al equipo." },
];

export function ManagedServicesSlide() {
  const footer =
    "Servicios incluidos dentro de los límites y alcance del plan contratado.";
  return (
    <SlideFrame
      number={26}
      eyebrow="Servicios administrados"
      title="Nosotros gestionamos la tecnología. Tú gestionas tu negocio."
      subtitle="Una suscripción que concentra infraestructura, soporte y evolución."
      actions={<Pill tone="teal">UNYX se encarga</Pill>}
    >
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div key={service.title} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="mt-3 text-xs font-bold text-slate-900">{service.title}</p>
              <p className="mt-1 text-[10px] text-slate-500">{service.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-400/15 text-teal-300">
          <Gauge className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-bold">Un solo aliado tecnológico</p>
          <p className="mt-1 text-[10px] text-slate-400">
            Infraestructura, IA, WhatsApp, mantenimiento y soporte dentro de una mensualidad
            predecible. Sin costos internos del proveedor expuestos en esta presentación.
          </p>
        </div>
      </div>

      <p className="mt-3 text-[9px] text-slate-500">{footer}</p>
    </SlideFrame>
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

export function ConditionsSlide() {
  const conditions = commercialProposal.commercial_conditions;
  return (
    <SlideFrame
      number={27}
      eyebrow="Condiciones comerciales"
      title="Condiciones comerciales"
      subtitle="Un resumen claro del modelo de contratación, alcance y responsabilidades."
      actions={<Pill tone="teal">Más IVA</Pill>}
    >
      <div className="grid gap-3 xl:grid-cols-[1.15fr_0.85fr]">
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
              Propiedad y soporte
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

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
              <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
              Exclusiones
            </p>
            <div className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
              {conditions.exclusions.map((item) => (
                <p key={item} className="text-[9px] text-amber-800">
                  • {item}
                </p>
              ))}
            </div>
          </div>
        </div>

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

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Consumo y uso justo
            </p>
            <p className="mt-2 text-[10px] leading-relaxed text-slate-600">
              {conditions.consumption_policy.description}
            </p>
            <ul className="mt-2 space-y-1">
              <CheckItem className="text-[10px]">
                Sin cargos automáticos por exceso.
              </CheckItem>
              <CheckItem className="text-[10px]">
                Evaluación previa si se superan los límites.
              </CheckItem>
              <CheckItem className="text-[10px]">
                Campañas masivas de marketing no incluidas.
              </CheckItem>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-300">
              <ReceiptText className="h-3.5 w-3.5" aria-hidden="true" />
              Impuestos y facturación
            </p>
            <p className="mt-2 text-[10px] text-slate-300">{conditions.taxes.display_text}</p>
            <p className="mt-1 text-[9px] text-slate-500">
              IVA referencial {conditions.taxes.reference_iva_percentage}%. {conditions.electronic_invoicing}
            </p>
          </div>

          <p className="text-[9px] leading-relaxed text-slate-500">
            {conditions.additional_development} {conditions.scope_validation}
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

export function ClosingSlide({
  onPrint,
  onGoTo,
  onRestart,
}: {
  onPrint: () => void;
  onGoTo: (index: number) => void;
  onRestart: () => void;
}) {
  const nextSteps = [
    "Selección de la solución",
    "Levantamiento de requerimientos",
    "Validación del alcance",
    "Inicio de implementación",
  ];

  return (
    <SlideFrame
      number={28}
      tone="dark"
      eyebrow="Cierre"
      title="El siguiente paso hacia un restaurante más inteligente"
      subtitle="Construyamos juntos una solución que evolucione con Barbosa Guayaca."
      actions={<LogoLockup tone="dark" compact />}
    >
      <div className="grid flex-1 gap-5 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="grid gap-2 sm:grid-cols-2">
            {nextSteps.map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-400/15 text-xs font-bold text-teal-300">
                  {index + 1}
                </span>
                <p className="text-xs font-semibold text-slate-200">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-teal-400/20 bg-teal-400/10 p-4">
            <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
              <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
              Comencemos la transformación digital
            </p>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              UNYX Solutions acompaña la evolución del restaurante con software personalizado,
              inteligencia artificial y una operación tecnológica administrada.
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <ProposalButton variant="primary" onClick={onPrint}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              Descargar propuesta
            </ProposalButton>
            <ProposalButton variant="secondary" onDark onClick={() => onGoTo(24)}>
              Revisar inversión
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ProposalButton>
            <ProposalButton variant="ghost" onDark onClick={onRestart}>
              Volver al inicio
            </ProposalButton>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <LogoLockup tone="dark" />
            <p className="mt-4 font-display text-xl font-bold text-white">
              Tecnología que evoluciona junto con tu restaurante.
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {commercialProposal.project.business_model}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { icon: BadgeCheck, label: "Software personalizado" },
              { icon: MessageCircle, label: "WhatsApp + IA" },
              { icon: ShieldCheck, label: "Infraestructura administrada" },
              { icon: Check, label: "Acompañamiento continuo" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-[10px] text-slate-300"
                >
                  <Icon className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                  {item.label}
                </div>
              );
            })}
          </div>

          <p className="text-[9px] text-slate-500">
            Propuesta comercial preparada por UNYX Solutions S.A.S. para Barbosa Guayaca. Los
            valores están expresados en USD y no incluyen IVA salvo indicación expresa.
          </p>
        </div>
      </div>
    </SlideFrame>
  );
}

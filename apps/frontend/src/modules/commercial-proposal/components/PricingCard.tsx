import {
  ArrowRight,
  Building2,
  Check,
  MessageCircle,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

import type { PlanId, ProposalPricing } from "@/modules/commercial-proposal/types";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { Pill, ProposalButton } from "@/modules/commercial-proposal/components/primitives";

const limitLabels: Record<string, string> = {
  branches: "Sucursal",
  platform_users: "Usuarios de plataforma",
  monthly_ai_purchase_records: "Registros IA de compras / mes",
  whatsapp_numbers: "Número de WhatsApp",
  monthly_remote_support_hours: "Soporte remoto / mes",
  kommo_users: "Usuarios Kommo CRM",
  monthly_ai_conversations: "Conversaciones IA / mes",
};

export default function PricingCard({
  planId,
  name,
  tagline,
  pricing,
  tone = "blue",
  onSelect,
  badge = "Plan recomendado",
}: {
  planId: PlanId;
  name: string;
  tagline: string;
  pricing: ProposalPricing;
  tone?: "blue" | "teal";
  onSelect: (plan: PlanId) => void;
  badge?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl border p-5 shadow-xl",
        tone === "blue"
          ? "border-blue-200 bg-gradient-to-br from-white via-blue-50/60 to-white"
          : "border-teal-200 bg-gradient-to-br from-white via-teal-50/60 to-white"
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl",
          tone === "blue" ? "bg-blue-200/50" : "bg-teal-200/50"
        )}
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Pill tone={tone === "blue" ? "teal" : "green"}>
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {badge}
            </Pill>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-950">{name}</h3>
            <p className="mt-1 text-xs text-slate-600">{tagline}</p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              Implementación
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-slate-950">
              {formatUsd(pricing.implementation_fee)}
            </p>
            <p className="text-[9px] text-slate-500">Pago inicial · 50% anticipo</p>
          </div>
          <div className="rounded-2xl bg-slate-950 p-4 text-white">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Mensualidad
            </p>
            <p className="mt-1 font-display text-2xl font-bold">
              {formatUsd(pricing.monthly_subscription)}
              <span className="text-[10px] font-medium text-slate-400"> /mes</span>
            </p>
            <p className="text-[9px] text-slate-500">Suscripción recurrente</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 text-[11px]">
          <span className="text-slate-500">Primer pago de referencia</span>
          <span className="font-bold text-slate-900">
            {formatUsd(pricing.first_payment_total_reference ?? 0)}
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              Incluye
            </p>
            <ul className="space-y-1.5">
              {pricing.included_services.slice(0, 6).map((service) => (
                <li key={service} className="flex items-start gap-1.5 text-[10px] text-slate-600">
                  <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" strokeWidth={3} aria-hidden="true" />
                  {service}
                </li>
              ))}
            </ul>
            {pricing.included_services.length > 6 && (
              <details className="mt-2 text-[10px] text-slate-500">
                <summary className="cursor-pointer font-semibold text-blue-600">
                  +{pricing.included_services.length - 6} servicios incluidos
                </summary>
                <ul className="mt-1.5 space-y-1">
                  {pricing.included_services.slice(6).map((service) => (
                    <li key={service} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true" />
                      {service}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>

          <div>
            <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
              <Wallet className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              Límites del plan
            </p>
            <div className="space-y-1.5">
              {Object.entries(pricing.usage_limits).map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-lg bg-white/80 px-2 py-1.5 text-[10px]"
                >
                  <span className="text-slate-500">{limitLabels[key] ?? key}</span>
                  <span className="font-bold text-slate-800">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-200 pt-3">
          <div className="flex items-center gap-3 text-[9px] text-slate-500">
            <span className="flex items-center gap-1">
              <Building2 className="h-3 w-3" aria-hidden="true" /> 1 sucursal
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" aria-hidden="true" /> Equipo
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3 w-3" aria-hidden="true" /> WhatsApp
            </span>
          </div>
          <ProposalButton onClick={() => onSelect(planId)}>
            Calcular inversión
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ProposalButton>
        </div>

        <p className="mt-3 text-[9px] text-slate-500">
          Valores más IVA. La suscripción mensual inicia con la habilitación del primer módulo
          operativo.
        </p>
      </div>
    </div>
  );
}

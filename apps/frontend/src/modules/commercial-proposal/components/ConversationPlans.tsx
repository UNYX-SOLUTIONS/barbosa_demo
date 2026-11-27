import { Check, MessageCircle, Sparkles } from "lucide-react";

import {
  conversationTiers,
  crmProposal,
} from "@/modules/commercial-proposal/config";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

export function ConversationPlanCards({
  selectedTierId,
  onSelectTier,
  compact = false,
}: {
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
  compact?: boolean;
}) {
  return (
    <div className="space-y-2">
      <div className="grid gap-2 sm:grid-cols-3">
        {conversationTiers.map((tier) => {
          const selected = tier.id === selectedTierId;
          const implementation = crmProposal.pricing.implementation_fee;

          return (
            <button
              key={tier.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelectTier(tier.id)}
              className={cn(
                "relative rounded-2xl border p-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                selected
                  ? "border-blue-300 bg-blue-50 shadow-md shadow-blue-600/10"
                  : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50",
                tier.recommended && !selected && "border-teal-200 bg-teal-50/40"
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-500">
                    {tier.recommended ? "Recomendado" : "Plan"}
                  </p>
                  <p className="font-display text-sm font-bold text-slate-900">{tier.name}</p>
                </div>
                {tier.recommended ? (
                  <Pill tone="green">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Restaurante
                  </Pill>
                ) : selected ? (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                ) : null}
              </div>

              <p className="mt-2 text-[10px] text-slate-500">
                <strong className="text-sm text-slate-900">
                  {tier.monthly_ai_conversations.toLocaleString("es-EC")}
                </strong>{" "}
                conversaciones IA / mes
              </p>
              <p className="mt-1 text-lg font-bold text-slate-900">
                {formatUsd(tier.monthly_subscription)}
                <span className="text-[10px] font-medium text-slate-500"> /mes</span>
              </p>
              {!compact && (
                <p className="mt-1 text-[9px] text-slate-500">
                  Primer pago {formatUsd(implementation + tier.monthly_subscription)}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <p className="flex items-start gap-1.5 text-[9px] text-slate-500">
        <MessageCircle className="mt-0.5 h-3 w-3 shrink-0 text-teal-600" aria-hidden="true" />
        El límite se mide en conversaciones atendidas por IA, no en mensajes individuales. Una
        conversación puede incluir varias interacciones.
      </p>
    </div>
  );
}

export function ConversationLimitTable({ selectedTierId }: { selectedTierId?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
        IA + Kommo CRM · volumen
      </p>
      <div className="mt-2 space-y-1">
        {conversationTiers.map((tier) => {
          const selected = selectedTierId === tier.id;
          return (
            <div
              key={tier.id}
              className={cn(
                "flex items-center justify-between rounded-lg px-2 py-1.5 text-[9px]",
                selected ? "bg-blue-50" : "bg-transparent"
              )}
            >
              <span className={cn("font-semibold", selected ? "text-blue-800" : "text-slate-600")}>
                {tier.name}
                {tier.recommended ? " · recomendado" : ""}
              </span>
              <span className="text-right">
                <strong className="block text-slate-800">
                  {tier.monthly_ai_conversations.toLocaleString("es-EC")} conv.
                </strong>
                <span className="text-slate-500">{formatUsd(tier.monthly_subscription)}/mes</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

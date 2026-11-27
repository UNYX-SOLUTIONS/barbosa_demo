import { useMemo, useState } from "react";
import {
  BadgePercent,
  CalendarRange,
  Check,
  Info,
  Landmark,
  PiggyBank,
  ReceiptText,
  Sparkles,
} from "lucide-react";

import type { CalculatorConfig, CalculatorPlan, PlanId } from "@/modules/commercial-proposal/types";
import { effectiveCalculatorPlans } from "@/modules/commercial-proposal/config";
import { ConversationPlanCards } from "@/modules/commercial-proposal/components/ConversationPlans";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import {
  calculateInvestment,
  formatPercent,
  formatUsd,
} from "@/modules/commercial-proposal/utils/calculator";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

export default function PricingCalculator({
  config,
  selectedPlan,
  onSelectPlan,
  selectedTierId = "restaurant",
  onSelectTier,
}: {
  config: CalculatorConfig;
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
  selectedTierId?: string;
  onSelectTier?: (tierId: string) => void;
}) {
  const [months, setMonths] = useState(config.default_period_months);
  const [includeTax, setIncludeTax] = useState(false);

  const effectivePlans = useMemo(
    () => effectiveCalculatorPlans(selectedTierId),
    [selectedTierId]
  );

  const plan = useMemo(
    () => effectivePlans.find((item) => item.id === selectedPlan) ?? effectivePlans[0],
    [effectivePlans, selectedPlan]
  );

  const result = useMemo(
    () =>
      calculateInvestment({
        plan,
        months,
        taxPercentage: config.default_tax_percentage,
        includeTax,
        allPlans: effectivePlans,
      }),
    [plan, months, includeTax, config.default_tax_percentage, effectivePlans]
  );

  return (
    <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-3">
          {effectivePlans.map((item: CalculatorPlan) => {
            const selected = item.id === selectedPlan;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectPlan(item.id)}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  selected
                    ? "border-blue-300 bg-blue-50 shadow-md shadow-blue-600/10"
                    : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-display text-sm font-bold text-slate-950">{item.name}</p>
                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white">
                      <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                  )}
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-wide text-slate-500">
                  Implementación
                </p>
                <p className="text-lg font-bold text-slate-900">{formatUsd(item.implementation)}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wide text-slate-500">
                  Mensualidad
                </p>
                <p className="text-lg font-bold text-blue-600">
                  {formatUsd(item.monthly)}
                  <span className="text-[10px] font-medium text-slate-500"> /mes</span>
                </p>
              </button>
            );
          })}
        </div>

        {selectedPlan !== "pos_ai" && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Volumen de conversaciones IA
              </p>
              <span className="text-[9px] text-slate-500">Para pedidos y atención</span>
            </div>
            <ConversationPlanCards
              selectedTierId={selectedTierId}
              onSelectTier={(tierId) => onSelectTier?.(tierId)}
              compact
            />
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
                Período de proyección
              </p>
              <div className="mt-2 flex gap-2">
                {config.period_options_months.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={months === option}
                    onClick={() => setMonths(option)}
                    className={cn(
                      "flex-1 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                      months === option
                        ? "border-blue-300 bg-blue-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
                    )}
                  >
                    {option} meses
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                <ReceiptText className="h-3.5 w-3.5" aria-hidden="true" />
                Impuestos
              </p>
              <button
                type="button"
                aria-pressed={includeTax}
                onClick={() => setIncludeTax((value) => !value)}
                className={cn(
                  "mt-2 flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs font-semibold transition-colors",
                  includeTax
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-slate-200 bg-white text-slate-600"
                )}
              >
                <span>
                  {includeTax ? "IVA incluido" : "Valores más IVA"}
                </span>
                <span
                  className={cn(
                    "flex h-5 w-9 items-center rounded-full p-0.5 transition-colors",
                    includeTax ? "bg-emerald-500" : "bg-slate-300"
                  )}
                >
                  <span
                    className={cn(
                      "h-4 w-4 rounded-full bg-white shadow transition-transform",
                      includeTax && "translate-x-4"
                    )}
                  />
                </span>
              </button>
              <p className="mt-1 text-[10px] text-slate-500">
                IVA referencial {formatPercent(config.default_tax_percentage)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            Forma de pago de implementación
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-500">Anticipo (50%)</p>
              <p className="text-lg font-bold text-slate-900">
                {formatUsd(result.implementationAdvance, 2)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-[10px] text-slate-500">Saldo (50%)</p>
              <p className="text-lg font-bold text-slate-900">
                {formatUsd(result.implementationBalance, 2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1120] p-5 text-white shadow-xl">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
                Tu inversión estimada
              </p>
              <h3 className="mt-1 font-display text-xl font-bold">{plan.name}</h3>
            </div>
            <Pill tone="dark">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {months} meses
            </Pill>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-[10px] uppercase tracking-wide text-slate-400">Implementación</p>
              <p className="mt-1 text-lg font-bold">{formatUsd(result.implementation, 2)}</p>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <p className="text-[10px] uppercase tracking-wide text-slate-400">Mensualidad</p>
              <p className="mt-1 text-lg font-bold">
                {formatUsd(result.monthly, 2)}
                <span className="text-[10px] font-medium text-slate-400"> /mes</span>
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-300">
              <span>Implementación + primera mensualidad</span>
              <span className="font-semibold text-white">
                {formatUsd(result.implementationPlusFirstMonth, 2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>Subtotal del período</span>
              <span className="font-semibold text-white">
                {formatUsd(result.periodSubtotal, 2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-300">
              <span>IVA {formatPercent(config.default_tax_percentage)}</span>
              <span className="font-semibold text-white">{formatUsd(result.tax, 2)}</span>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-teal-400/20 bg-teal-400/10 p-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-200">
              Inversión total del período
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-white">
              {formatUsd(result.total, 2)}
            </p>
            <p className="mt-1 text-[10px] text-teal-100/70">
              {includeTax ? "IVA incluido" : "Más IVA"} · proyección referencial
            </p>
          </div>

          {result.savings > 0 && (
            <div className="proposal-pop mt-3 flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-xs text-emerald-200">
              <PiggyBank className="h-4 w-4" aria-hidden="true" />
              Ahorro por contratación conjunta:{" "}
              <strong className="text-white">{formatUsd(result.savings, 2)}</strong>
            </div>
          )}

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/5 p-3 text-[10px] text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{config.disclaimer}</span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-[10px] text-slate-500">
            <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" />
            La mensualidad se factura desde la habilitación del primer módulo operativo.
          </div>
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Calculadora comercial completa</p>
        <p className="mt-1">
          Plan: {plan.name} · Período: {months} meses · IVA:{" "}
          {formatPercent(config.default_tax_percentage)} {includeTax ? "incluido" : "no incluido"}
        </p>
        <p className="mt-1">
          Implementación {formatUsd(result.implementation, 2)} · anticipo{" "}
          {formatUsd(result.implementationAdvance, 2)} · saldo{" "}
          {formatUsd(result.implementationBalance, 2)} · mensualidad{" "}
          {formatUsd(result.monthly, 2)} · primera mensualidad con IVA{" "}
          {formatUsd(result.monthlyWithTax, 2)} · IVA del período {formatUsd(result.tax, 2)} ·
          total del período {formatUsd(result.total, 2)}.
        </p>
        {result.savings > 0 && (
          <p className="mt-1">
            Ahorro por contratación conjunta: {formatUsd(result.savings, 2)}.
          </p>
        )}
      </div>
    </div>
  );
}

import type { CalculatorPlan } from "@/modules/commercial-proposal/types";

export interface InvestmentInput {
  plan: CalculatorPlan;
  months: number;
  taxPercentage: number;
  includeTax: boolean;
  allPlans: CalculatorPlan[];
}

export interface InvestmentResult {
  plan: CalculatorPlan;
  months: number;
  implementation: number;
  implementationAdvance: number;
  implementationBalance: number;
  monthly: number;
  monthlyWithTax: number;
  implementationPlusFirstMonth: number;
  periodSubtotal: number;
  tax: number;
  total: number;
  savings: number;
}

function findPlan(allPlans: CalculatorPlan[], id: string): CalculatorPlan | undefined {
  return allPlans.find((plan) => plan.id === id);
}

export function calculateCombinedSavings(
  allPlans: CalculatorPlan[],
  months: number
): number {
  const pos = findPlan(allPlans, "pos_ai");
  const crm = findPlan(allPlans, "crm_ai");
  const combined = findPlan(allPlans, "complete_solution");
  if (!pos || !crm || !combined) return 0;

  const separate = pos.implementation + crm.implementation + (pos.monthly + crm.monthly) * months;
  const joint = combined.implementation + combined.monthly * months;
  return Math.max(0, separate - joint);
}

export function calculateInvestment({
  plan,
  months,
  taxPercentage,
  includeTax,
  allPlans,
}: InvestmentInput): InvestmentResult {
  const implementationAdvance = plan.implementation * 0.5;
  const implementationBalance = plan.implementation - implementationAdvance;
  const monthlyWithTax = plan.monthly * (1 + taxPercentage / 100);
  const implementationPlusFirstMonth = plan.implementation + plan.monthly;
  const periodSubtotal = plan.implementation + plan.monthly * months;
  const tax = periodSubtotal * (taxPercentage / 100);
  const total = includeTax ? periodSubtotal + tax : periodSubtotal;
  const savings =
    plan.id === "complete_solution" ? calculateCombinedSavings(allPlans, months) : 0;

  return {
    plan,
    months,
    implementation: plan.implementation,
    implementationAdvance,
    implementationBalance,
    monthly: plan.monthly,
    monthlyWithTax,
    implementationPlusFirstMonth,
    periodSubtotal,
    tax,
    total,
    savings,
  };
}

export function formatUsd(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: maximumFractionDigits > 0 ? 2 : 0,
    maximumFractionDigits,
  }).format(value);
}

export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("es-EC", { maximumFractionDigits: 1 }).format(value)}%`;
}

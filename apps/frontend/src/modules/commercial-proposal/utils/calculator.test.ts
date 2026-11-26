import { describe, expect, it } from "vitest";

import { commercialProposal } from "@/modules/commercial-proposal/config";
import {
  calculateCombinedSavings,
  calculateInvestment,
} from "@/modules/commercial-proposal/utils/calculator";

const plans = commercialProposal.pricing_calculator.plans;

function plan(id: "pos_ai" | "crm_ai" | "complete_solution") {
  return plans.find((item) => item.id === id)!;
}

describe("calculateInvestment", () => {
  it("calcula POS + IA a 12 meses sin IVA", () => {
    const result = calculateInvestment({
      plan: plan("pos_ai"),
      months: 12,
      taxPercentage: 15,
      includeTax: false,
      allPlans: plans,
    });

    expect(result.implementation).toBe(350);
    expect(result.monthly).toBe(149);
    expect(result.implementationAdvance).toBe(175);
    expect(result.implementationBalance).toBe(175);
    expect(result.implementationPlusFirstMonth).toBe(499);
    expect(result.periodSubtotal).toBe(2138);
    expect(result.tax).toBeCloseTo(320.7);
    expect(result.total).toBe(2138);
    expect(result.savings).toBe(0);
  });

  it("incluye IVA cuando se solicita", () => {
    const result = calculateInvestment({
      plan: plan("crm_ai"),
      months: 12,
      taxPercentage: 15,
      includeTax: true,
      allPlans: plans,
    });

    expect(result.periodSubtotal).toBe(1798);
    expect(result.total).toBeCloseTo(2067.7);
    expect(result.monthlyWithTax).toBeCloseTo(148.35);
  });

  it("calcula el ahorro integral a 12 y 24 meses", () => {
    const twelve = calculateInvestment({
      plan: plan("complete_solution"),
      months: 12,
      taxPercentage: 15,
      includeTax: false,
      allPlans: plans,
    });
    expect(twelve.periodSubtotal).toBe(3488);
    expect(twelve.savings).toBe(448);

    const twentyFour = calculateInvestment({
      plan: plan("complete_solution"),
      months: 24,
      taxPercentage: 15,
      includeTax: false,
      allPlans: plans,
    });
    expect(twentyFour.periodSubtotal).toBe(6476);
    expect(twentyFour.savings).toBe(796);
  });

  it("el ahorro directo coincide con la fórmula comercial", () => {
    expect(calculateCombinedSavings(plans, 12)).toBe(448);
    expect(calculateCombinedSavings(plans, 24)).toBe(796);
    expect(calculateCombinedSavings(plans, 36)).toBe(1144);
  });
});

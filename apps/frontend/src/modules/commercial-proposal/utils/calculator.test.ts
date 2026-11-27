import { describe, expect, it } from "vitest";

import {
  commercialProposal,
  conversationTiers,
  crmPricingForTier,
  effectiveCalculatorPlans,
} from "@/modules/commercial-proposal/config";
import {
  calculateCombinedSavings,
  calculateInvestment,
} from "@/modules/commercial-proposal/utils/calculator";

const plans = commercialProposal.pricing_calculator.plans;

function plan(id: "pos_ai" | "crm_ai" | "complete_solution") {
  return plans.find((item) => item.id === id)!;
}

describe("conversation tiers", () => {
  it("ofrece tres volúmenes con Restaurante recomendado", () => {
    expect(conversationTiers).toHaveLength(3);
    const recommended = conversationTiers.find((tier) => tier.recommended);
    expect(recommended?.name).toBe("Restaurante");
    expect(recommended?.monthly_ai_conversations).toBe(4000);
    expect(recommended?.monthly_subscription).toBe(179);
  });

  it("ajusta precio, primer pago y límite según el plan de conversaciones", () => {
    const pricing = crmPricingForTier("high_volume");
    expect(pricing.monthly_subscription).toBe(249);
    expect(pricing.first_payment_total_reference).toBe(499);
    expect(pricing.usage_limits.monthly_ai_conversations).toBe(8000);
  });

  it("mantiene el ahorro integral al cambiar de volumen", () => {
    for (const tier of conversationTiers) {
      const plans = effectiveCalculatorPlans(tier.id);
      const combined = plans.find((plan) => plan.id === "complete_solution")!;
      const pos = plans.find((plan) => plan.id === "pos_ai")!;
      const crm = plans.find((plan) => plan.id === "crm_ai")!;
      const separate = pos.implementation + crm.implementation + (pos.monthly + crm.monthly) * 12;
      const joint = combined.implementation + combined.monthly * 12;
      expect(separate - joint).toBe(448);
    }
  });
});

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

    expect(result.periodSubtotal).toBe(2398);
    expect(result.total).toBeCloseTo(2757.7);
    expect(result.monthlyWithTax).toBeCloseTo(205.85);
  });

  it("calcula el ahorro integral a 12 y 24 meses", () => {
    const twelve = calculateInvestment({
      plan: plan("complete_solution"),
      months: 12,
      taxPercentage: 15,
      includeTax: false,
      allPlans: plans,
    });
    expect(twelve.periodSubtotal).toBe(4088);
    expect(twelve.savings).toBe(448);

    const twentyFour = calculateInvestment({
      plan: plan("complete_solution"),
      months: 24,
      taxPercentage: 15,
      includeTax: false,
      allPlans: plans,
    });
    expect(twentyFour.periodSubtotal).toBe(7676);
    expect(twentyFour.savings).toBe(796);
  });

  it("el ahorro directo coincide con la fórmula comercial", () => {
    expect(calculateCombinedSavings(plans, 12)).toBe(448);
    expect(calculateCombinedSavings(plans, 24)).toBe(796);
    expect(calculateCombinedSavings(plans, 36)).toBe(1144);
  });
});

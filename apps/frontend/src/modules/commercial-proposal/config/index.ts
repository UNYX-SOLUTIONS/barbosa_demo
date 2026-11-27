import rawProposal from "./barbosaCommercialProposal.json";
import type {
  CalculatorPlan,
  CommercialProposalData,
  ConversationTier,
  PlanId,
  ProposalPricing,
} from "../types";

export const commercialProposal = rawProposal as unknown as CommercialProposalData;

export const posProposal = commercialProposal.proposals.proposal_1;
export const crmProposal = commercialProposal.proposals.proposal_2;
export const combinedProposal = commercialProposal.proposals.combined_proposal;

export const calculatorPlans = commercialProposal.pricing_calculator.plans;
export const conversationTiers = crmProposal.pricing.conversation_tiers ?? [];
export const defaultConversationTier = conversationTiers.find((tier) => tier.recommended) ?? conversationTiers[0];

export const planLabels: Record<PlanId, string> = {
  pos_ai: posProposal.short_name,
  crm_ai: crmProposal.short_name,
  complete_solution: combinedProposal.short_name,
};

export function getConversationTier(tierId: string): ConversationTier {
  return (
    conversationTiers.find((tier) => tier.id === tierId) ??
    defaultConversationTier ??
    conversationTiers[0]
  );
}

export function crmPricingForTier(tierId: string): ProposalPricing {
  const tier = getConversationTier(tierId);
  const implementation = crmProposal.pricing.implementation_fee;

  return {
    ...crmProposal.pricing,
    monthly_subscription: tier.monthly_subscription,
    first_payment_total_reference: implementation + tier.monthly_subscription,
    first_year_total: implementation + tier.monthly_subscription * 12,
    usage_limits: {
      ...crmProposal.pricing.usage_limits,
      monthly_ai_conversations: tier.monthly_ai_conversations,
    },
  };
}

export function effectiveCalculatorPlans(tierId: string): CalculatorPlan[] {
  const tier = getConversationTier(tierId);
  const crmDelta =
    tier.monthly_subscription - crmProposal.pricing.monthly_subscription;

  return calculatorPlans.map((plan) => {
    if (plan.id === "crm_ai") {
      return { ...plan, monthly: tier.monthly_subscription };
    }
    if (plan.id === "complete_solution") {
      return { ...plan, monthly: combinedProposal.pricing.monthly_subscription + crmDelta };
    }
    return plan;
  });
}
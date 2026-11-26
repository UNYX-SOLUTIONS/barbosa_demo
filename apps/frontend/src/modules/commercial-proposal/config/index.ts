import rawProposal from "./barbosaCommercialProposal.json";
import type { CommercialProposalData, PlanId } from "../types";

export const commercialProposal = rawProposal as unknown as CommercialProposalData;

export const posProposal = commercialProposal.proposals.proposal_1;
export const crmProposal = commercialProposal.proposals.proposal_2;
export const combinedProposal = commercialProposal.proposals.combined_proposal;

export const calculatorPlans = commercialProposal.pricing_calculator.plans;

export const planLabels: Record<PlanId, string> = {
  pos_ai: posProposal.short_name,
  crm_ai: crmProposal.short_name,
  complete_solution: combinedProposal.short_name,
};

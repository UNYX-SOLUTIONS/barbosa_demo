export type PlanId = "pos_ai" | "crm_ai" | "complete_solution";

export type InputMethod = "Audio" | "Fotografía" | "Texto";

export interface ProjectConfig {
  name: string;
  type: string;
  language: string;
  currency: string;
  provider: string;
  client: string;
  objective: string;
  business_model: string;
}

export interface CommercialStrategy {
  main_message: string;
  secondary_message: string;
  value_proposition: string[];
  communication_rules: string[];
}

export interface ProposalModule {
  id: string;
  name: string;
  icon: string;
  features: string[];
  highlight?: boolean;
  conditional?: boolean;
}

export interface UsageLimits {
  [key: string]: number;
}

export interface ConversationTier {
  id: string;
  name: string;
  monthly_ai_conversations: number;
  monthly_subscription: number;
  recommended: boolean;
}

export interface ProposalPricing {
  implementation_fee: number;
  monthly_subscription: number;
  first_payment_total_reference?: number;
  first_year_total?: number;
  tax_included: boolean;
  included_services: string[];
  usage_limits: UsageLimits;
  conversation_tiers?: ConversationTier[];
}

export interface ImplementationPhase {
  phase: number;
  weeks: string;
  title: string;
  description: string;
}

export interface ImplementationPlan {
  estimated_duration_weeks: number;
  phases: ImplementationPhase[];
  disclaimer: string;
}

export interface ExtractedPurchaseProduct {
  product: string;
  quantity: number | null;
  unit: string | null;
  unit_price: number | null;
  total: number;
  validation_status: "complete" | "requires_clarification";
}

export interface PurchaseAIDemo {
  title: string;
  subtitle: string;
  simulation_only: boolean;
  input_methods: string[];
  example_audio_transcription: string;
  extracted_data: ExtractedPurchaseProduct[];
  total_purchase: number;
  workflow: Array<{ step: number; title: string; description: string }>;
}

export interface DashboardKpi {
  label: string;
  value: number;
  format: "currency" | "percentage" | "number";
}

export interface DashboardDemo {
  title: string;
  data_type: string;
  kpis: DashboardKpi[];
  product_profitability: Array<{ name: string; margin: number }>;
  charts: string[];
  disclaimer: string;
}

export interface CustomerMessage {
  sender: "customer" | "assistant";
  message: string;
}

export interface CustomerExperienceDemo {
  title: string;
  subtitle: string;
  simulation_only: boolean;
  messages: CustomerMessage[];
}

export interface CrmStage {
  id: number;
  name: string;
  description: string;
  color: string;
}

export interface CrmPipeline {
  title: string;
  view: string;
  stages: CrmStage[];
}

export interface IntegrationTarget {
  name: string;
  objective: string;
}

export interface RestaurantPEIntegration {
  title: string;
  description: string;
  technical_status: string;
  integration_targets: IntegrationTarget[];
  primary_architecture: string[];
  alternative_architecture: string[];
  requirements: string[];
  disclaimer: string;
}

export interface DevelopmentModel {
  type: string;
  customizable: boolean;
  scalable: boolean;
  existing_demo: string;
  transition_strategy: string;
}

export interface Proposal {
  id: PlanId;
  name: string;
  short_name: string;
  tagline: string;
  description: string;
  objective?: string;
  development_model?: DevelopmentModel;
  operational_model?: string;
  modules: ProposalModule[];
  purchase_ai_demo?: PurchaseAIDemo;
  dashboard_demo?: DashboardDemo;
  customer_experience_demo?: CustomerExperienceDemo;
  crm_pipeline?: CrmPipeline;
  restaurant_pe_integration?: RestaurantPEIntegration;
  benefits: string[];
  implementation: ImplementationPlan;
  pricing: ProposalPricing;
}

export interface CombinedPricing {
  regular_implementation_fee: number;
  implementation_fee: number;
  regular_monthly_subscription: number;
  monthly_subscription: number;
  first_payment_total_reference: number;
  implementation_savings: number;
  monthly_savings: number;
  first_year_total: number;
  first_year_savings: number;
  tax_included: boolean;
}

export interface CombinedProposal {
  id: "complete_solution";
  name: string;
  short_name: string;
  tagline: string;
  description: string;
  optional: boolean;
  includes: string[];
  future_integrated_workflow: string[];
  pricing: CombinedPricing;
  disclaimer: string;
}

export type ComparisonValue = boolean | string | number;

export interface ComparisonFeature {
  name: string;
  pos_ai: ComparisonValue;
  crm_ai: ComparisonValue;
  complete_solution: ComparisonValue;
  format?: string;
}

export interface ComparisonConfig {
  title: string;
  columns: string[];
  features: ComparisonFeature[];
}

export interface CommercialConditions {
  contract_model: string;
  minimum_contract_months: number;
  implementation_payment: {
    initial_percentage: number;
    first_operational_release_percentage: number;
  };
  monthly_payment: string;
  initial_scope: string;
  software_ownership: string;
  customer_data_ownership: string;
  support: string;
  training: string;
  maintenance: string;
  additional_development: string;
  consumption_policy: {
    description: string;
    fair_use: boolean;
    excess_usage: string;
    automatic_extra_charges: boolean;
    mass_marketing_campaigns_included: boolean;
    display_internal_provider_budgets: boolean;
  };
  exclusions: string[];
  taxes: {
    included: boolean;
    reference_iva_percentage: number;
    display_text: string;
    editable: boolean;
  };
  scope_validation: string;
  electronic_invoicing: string;
}

export interface SlideConfig {
  number: number;
  id: string;
  title: string;
  subtitle?: string;
  content?: string[];
  layout?: string;
  interactive?: boolean;
  show_pricing?: boolean;
  show_simulation_disclaimer?: boolean;
  show_integration_disclaimer?: boolean;
  highlight_monthly_price?: boolean;
  show_implementation_price?: boolean;
  show_taxes?: boolean;
  show_original_price?: boolean;
  show_discounted_price?: boolean;
  show_annual_savings?: boolean;
  show_usage_limits?: boolean;
  show_exclusions?: boolean;
  next_steps?: string[];
  call_to_action?: string;
  footer?: string;
  [key: string]: unknown;
}

export interface CalculatorPlan {
  id: PlanId;
  name: string;
  implementation: number;
  monthly: number;
}

export interface CalculatorConfig {
  enabled: boolean;
  title: string;
  plans: CalculatorPlan[];
  period_options_months: number[];
  default_period_months: number;
  default_tax_percentage: number;
  allow_tax_toggle: boolean;
  display_fields: string[];
  disclaimer: string;
}

export interface CommercialProposalData {
  project: ProjectConfig;
  commercial_strategy: CommercialStrategy;
  proposals: {
    proposal_1: Proposal;
    proposal_2: Proposal;
    combined_proposal: CombinedProposal;
  };
  comparison: ComparisonConfig;
  commercial_conditions: CommercialConditions;
  presentation: {
    title: string;
    subtitle: string;
    estimated_duration_minutes: number;
    slides: SlideConfig[];
  };
  pricing_calculator: CalculatorConfig;
}

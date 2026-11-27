import { useEffect, useRef, useState, type TouchEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Grid3X3,
  Home,
  Maximize2,
  Minimize2,
  Printer,
  X,
} from "lucide-react";

import { commercialProposal } from "@/modules/commercial-proposal/config";
import type { PlanId } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { LogoLockup } from "@/modules/commercial-proposal/components/primitives";
import {
  CoverSlide,
  OpportunitySlide,
  SolutionsOverviewSlide,
} from "@/modules/commercial-proposal/components/OpeningSlides";
import {
  AnalyticsSlide,
  InventoryRecipesSlide,
  PosEcosystemSlide,
  PosIntroSlide,
  PosOperationsSlide,
  PosPricingSlide,
  PosRoadmapSlide,
  PurchaseAIDemoSlide,
  PurchaseAIIntroSlide,
  PurchaseAIWorkflowSlide,
} from "@/modules/commercial-proposal/components/PosSlides";
import {
  CrmCapabilitiesSlide,
  CrmIntroSlide,
  CrmPipelineSlide,
  CrmPricingSlide,
  CrmRoadmapSlide,
  CustomerDemoSlide,
  IntegrationSlide,
  KnowledgeSlide,
} from "@/modules/commercial-proposal/components/CrmSlides";
import {
  CombinedPricingSlide,
  CombinedSolutionSlide,
  ComparisonSlide,
} from "@/modules/commercial-proposal/components/ComparisonSlides";
import {
  CalculatorSlide,
  ClosingSlide,
  ConditionsSlide,
  ManagedServicesSlide,
} from "@/modules/commercial-proposal/components/ClosingSlides";

import "@/modules/commercial-proposal/commercial-proposal.css";
const PRINT_PAGE_WIDTH = 1440;
const PRINT_PAGE_HEIGHT = 730;

function preparePrintStyles() {
  document.querySelectorAll<HTMLElement>(".proposal-slide").forEach((slide) => {
    const inner = slide.querySelector<HTMLElement>(".proposal-slide-inner");
    if (!inner) return;

    const previousStyle = slide.getAttribute("style") ?? "";
    slide.style.position = "absolute";
    slide.style.display = "block";
    slide.style.visibility = "hidden";
    slide.style.height = "auto";
    slide.style.overflow = "visible";
    slide.style.width = `${PRINT_PAGE_WIDTH}px`;

    const contentWidth = Math.max(inner.scrollWidth, PRINT_PAGE_WIDTH);
    const contentHeight = Math.max(inner.scrollHeight, 1);
    const scale = Math.min(1, PRINT_PAGE_WIDTH / contentWidth, PRINT_PAGE_HEIGHT / contentHeight);
    inner.style.setProperty("--print-scale", String(Math.max(0.55, scale)));

    if (previousStyle) slide.setAttribute("style", previousStyle);
    else slide.removeAttribute("style");
  });
}

const slides = commercialProposal.presentation.slides;
const CALCULATOR_INDEX = slides.findIndex((slide) => slide.id === "pricing_calculator");

const slideGroups = [
  { label: "Apertura", range: [0, 2] },
  { label: "UNYX POS + IA", range: [3, 12] },
  { label: "IA + Kommo CRM", range: [13, 20] },
  { label: "Cierre y condiciones", range: [21, 27] },
];

function slideComponent(index: number, activeIndex: number, handlers: {
  goTo: (index: number) => void;
  selectPlan: (plan: PlanId) => void;
  print: () => void;
  selectedPlan: PlanId;
  selectedTierId: string;
  onSelectTier: (tierId: string) => void;
}) {
  const slide = slides[index];
  if (!slide) return null;

  switch (slide.id) {
    case "cover":
      return <CoverSlide onStart={() => handlers.goTo(1)} onPrint={handlers.print} />;
    case "opportunity":
      return <OpportunitySlide />;
    case "solutions_overview":
      return <SolutionsOverviewSlide onGoTo={handlers.goTo} />;
    case "pos_intro":
      return <PosIntroSlide onNext={() => handlers.goTo(4)} />;
    case "pos_ecosystem":
      return <PosEcosystemSlide />;
    case "pos_operations":
      return <PosOperationsSlide />;
    case "inventory_recipes":
      return <InventoryRecipesSlide />;
    case "purchase_ai_intro":
      return <PurchaseAIIntroSlide onGoTo={handlers.goTo} />;
    case "purchase_ai_demo":
      return <PurchaseAIDemoSlide />;
    case "purchase_ai_workflow":
      return <PurchaseAIWorkflowSlide />;
    case "analytics":
      return <AnalyticsSlide />;
    case "pos_roadmap":
      return <PosRoadmapSlide />;
    case "pos_pricing":
      return <PosPricingSlide onSelectPlan={handlers.selectPlan} />;
    case "crm_intro":
      return <CrmIntroSlide onNext={() => handlers.goTo(14)} />;
    case "crm_capabilities":
      return <CrmCapabilitiesSlide />;
    case "customer_demo":
      return <CustomerDemoSlide active={activeIndex === index} />;
    case "crm_pipeline":
      return <CrmPipelineSlide />;
    case "knowledge_management":
      return <KnowledgeSlide />;
    case "restaurant_pe":
      return <IntegrationSlide />;
    case "crm_roadmap":
      return <CrmRoadmapSlide />;
    case "crm_pricing":
      return (
        <CrmPricingSlide
          onSelectPlan={handlers.selectPlan}
          selectedTierId={handlers.selectedTierId}
          onSelectTier={handlers.onSelectTier}
        />
      );
    case "comparison":
      return <ComparisonSlide onSelectPlan={handlers.selectPlan} />;
    case "combined_solution":
      return <CombinedSolutionSlide onGoTo={handlers.goTo} />;
    case "combined_pricing":
      return <CombinedPricingSlide onSelectPlan={handlers.selectPlan} />;
    case "pricing_calculator":
      return (
        <CalculatorSlide
          config={commercialProposal.pricing_calculator}
          selectedPlan={handlers.selectedPlan}
          onSelectPlan={handlers.selectPlan}
          selectedTierId={handlers.selectedTierId}
          onSelectTier={handlers.onSelectTier}
        />
      );
    case "managed_services":
      return <ManagedServicesSlide />;
    case "commercial_conditions":
      return <ConditionsSlide />;
    case "closing":
      return (
        <ClosingSlide
          onPrint={handlers.print}
          onGoTo={handlers.goTo}
          onRestart={() => handlers.goTo(0)}
        />
      );
    default:
      return null;
  }
}

export default function CommercialPresentationPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("complete_solution");
  const [selectedTierId, setSelectedTierId] = useState("restaurant");
  const touchStartX = useRef<number | null>(null);

  const current = slides[activeIndex];

  const goTo = (index: number) => {
    const next = Math.min(Math.max(index, 0), slides.length - 1);
    setActiveIndex(next);
    setIndexOpen(false);
  };

  const selectPlan = (plan: PlanId) => {
    setSelectedPlan(plan);
    if (activeIndex !== CALCULATOR_INDEX) goTo(CALCULATOR_INDEX);
  };

  const print = () => {
    preparePrintStyles();
    window.print();
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Algunos navegadores bloquean fullscreen fuera de un gesto de usuario.
    }
  };

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    const handleBeforePrint = () => preparePrintStyles();
    window.addEventListener("beforeprint", handleBeforePrint);
    return () => window.removeEventListener("beforeprint", handleBeforePrint);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Propuesta comercial | Barbosa Guayaca × UNYX";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const node = document.getElementById(`proposal-slide-${activeIndex}`);
    node?.scrollTo({ top: 0, behavior: "auto" });
  }, [activeIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.closest(
          "input, textarea, select, [contenteditable='true'], [role='tab'], [role='dialog']"
        )
      ) {
        if (event.key === "Escape") setIndexOpen(false);
        return;
      }

      if (event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        goTo(activeIndex + 1);
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        goTo(activeIndex - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(slides.length - 1);
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      } else if (event.key === "Escape") {
        if (indexOpen) setIndexOpen(false);
        else if (document.fullscreenElement) void document.exitFullscreen();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, indexOpen]);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("input, textarea, select, button, a, [role='tab']")) return;
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const distance = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(distance) < 55) return;
    goTo(distance < 0 ? activeIndex + 1 : activeIndex - 1);
  };

  return (
    <div className="proposal-root flex flex-col">
      <header className="proposal-chrome no-print flex h-14 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#0B1120] px-3 text-white sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <LogoLockup tone="dark" compact className="hidden sm:flex" />
          <div className="sm:hidden">
            <LogoLockup tone="dark" compact />
          </div>
          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500 lg:inline">
            {commercialProposal.project.provider}
          </span>
        </div>

        <div className="hidden items-center gap-2 text-[10px] text-slate-400 md:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
          Presentación comercial · {commercialProposal.presentation.estimated_duration_minutes} min
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Abrir índice de diapositivas"
          >
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Índice</span>
          </button>
          <button
            type="button"
            onClick={() => void toggleFullscreen()}
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={isFullscreen ? "Salir de pantalla completa" : "Pantalla completa"}
            title={isFullscreen ? "Salir de pantalla completa (Esc)" : "Pantalla completa (F)"}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={print}
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Imprimir o guardar como PDF"
            title="Imprimir / Guardar PDF"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <h1 className="sr-only" aria-live="polite">
        {current?.title}
      </h1>

      <main
        className="proposal-slides relative min-h-0 flex-1 overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {slides.map((slide, index) => (
          <section
            key={slide.id}
            id={`proposal-slide-${index}`}
            className={cn("proposal-slide", index === activeIndex ? "block" : "hidden")}
            aria-hidden={index !== activeIndex}
          >
            {slideComponent(index, activeIndex, {
              goTo,
              selectPlan,
              print,
              selectedPlan,
              selectedTierId,
              onSelectTier: setSelectedTierId,
            })}
          </section>
        ))}
      </main>

      <footer className="proposal-chrome no-print flex h-14 shrink-0 items-center gap-3 border-t border-slate-200 bg-white/95 px-3 backdrop-blur sm:px-5">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30"
            aria-label="Diapositiva anterior"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === slides.length - 1}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30"
            aria-label="Diapositiva siguiente"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center justify-between gap-2 text-[9px] font-semibold text-slate-500">
            <span className="truncate">
              {current ? `${String(current.number).padStart(2, "0")} · ${current.title}` : ""}
            </span>
            <span className="shrink-0">
              {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-teal-400 transition-all duration-300"
              style={{ width: `${((activeIndex + 1) / slides.length) * 100}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIndexOpen(true)}
          className="hidden items-center gap-1.5 rounded-lg px-2 py-1.5 text-[10px] font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
        >
          <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
          Diapositivas
        </button>
        <button
          type="button"
          onClick={() => goTo(0)}
          className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Ir al inicio"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
        </button>
      </footer>

      {indexOpen && (
        <div
          className="proposal-slide-index fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Índice de diapositivas"
        >
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
            onClick={() => setIndexOpen(false)}
            aria-label="Cerrar índice"
          />
          <div className="relative max-h-[86vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-600">
                  Recorrido de la propuesta
                </p>
                <h2 className="font-display text-xl font-bold text-slate-950">
                  {commercialProposal.presentation.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Cerrar índice"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4">
              {slideGroups.map((group) => {
                const groupSlides = slides.filter(
                  (_, index) => index >= group.range[0] && index <= group.range[1]
                );
                return (
                  <div key={group.label}>
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                      {group.label}
                    </p>
                    <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
                      {groupSlides.map((slide) => {
                        const index = slides.findIndex((item) => item.id === slide.id);
                        const active = index === activeIndex;
                        return (
                          <button
                            key={slide.id}
                            type="button"
                            onClick={() => goTo(index)}
                            className={cn(
                              "flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors",
                              active
                                ? "border-blue-300 bg-blue-50 text-blue-800"
                                : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-slate-50"
                            )}
                          >
                            <span
                              className={cn(
                                "flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[9px] font-bold",
                                active
                                  ? "bg-blue-600 text-white"
                                  : "bg-slate-100 text-slate-500"
                              )}
                            >
                              {String(slide.number).padStart(2, "0")}
                            </span>
                            <span className="min-w-0 truncate text-[11px] font-semibold">
                              {slide.title}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

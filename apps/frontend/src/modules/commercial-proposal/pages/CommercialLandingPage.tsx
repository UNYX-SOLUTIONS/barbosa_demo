import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

import "@/modules/commercial-proposal/commercial-proposal.css";

import type { PlanId } from "@/modules/commercial-proposal/types";
import { LogoLockup } from "@/modules/commercial-proposal/components/primitives";
import { LandingHero, LandingPos, LandingSolutions } from "@/modules/commercial-proposal/components/landing/LandingSections";
import {
  LandingCombined,
  LandingComparison,
  LandingConditions,
  LandingCrm,
  LandingFinalCta,
  LandingInvestment,
} from "@/modules/commercial-proposal/components/landing/LandingClosing";

const navItems = [
  { href: "#soluciones", label: "Soluciones" },
  { href: "#pos", label: "POS + IA" },
  { href: "#crm", label: "IA + CRM" },
  { href: "#comparador", label: "Comparador" },
  { href: "#inversion", label: "Inversión" },
  { href: "#condiciones", label: "Condiciones" },
];

export default function CommercialLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("complete_solution");
  const [selectedTierId, setSelectedTierId] = useState("restaurant");

  const selectPlanAndScroll = (plan: PlanId) => {
    setSelectedPlan(plan);
    window.requestAnimationFrame(() => {
      document.getElementById("inversion")?.scrollIntoView({ behavior: "smooth" });
    });
  };

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Barbosa Guayaca · Transformación Digital | UNYX Solutions";
    document.documentElement.classList.add("scroll-smooth");
    return () => {
      document.title = previousTitle;
      document.documentElement.classList.remove("scroll-smooth");
    };
  }, []);

  return (
    <div className="landing-root min-h-screen bg-[#F7F9FC]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1120]/95 text-white backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
          <a href="#inicio" aria-label="Ir al inicio" className="flex min-w-0 items-center">
            <span className="hidden sm:block">
              <LogoLockup tone="dark" />
            </span>
            <span className="sm:hidden">
              <LogoLockup tone="dark" compact />
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Secciones">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-2 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <a
              href="/propuesta-comercial"
              className="rounded-lg px-2.5 py-2 text-[10px] font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
            >
              Presentación
            </a>
            <a
              href="#inversion"
              className="inline-flex items-center rounded-xl bg-blue-600 px-3.5 py-2 text-[10px] font-bold text-white transition-colors hover:bg-blue-500"
            >
              Calcular inversión
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0B1120] px-5 py-3 lg:hidden">
            <nav className="mx-auto grid max-w-[1280px] gap-1" aria-label="Secciones móviles">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/propuesta-comercial"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-xs font-semibold text-teal-300 transition-colors hover:bg-white/10"
              >
                Ver presentación completa
              </a>
              <a
                href="#inversion"
                onClick={() => setMenuOpen(false)}
                className="mt-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-bold text-white"
              >
                Calcular inversión
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        <LandingHero />
        <LandingSolutions onSelectPlan={selectPlanAndScroll} />
        <LandingPos onSelectPlan={selectPlanAndScroll} />
        <LandingCrm
          onSelectPlan={selectPlanAndScroll}
          selectedTierId={selectedTierId}
          onSelectTier={setSelectedTierId}
        />
        <LandingCombined onSelectPlan={selectPlanAndScroll} />
        <LandingComparison />
        <LandingInvestment
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
          selectedTierId={selectedTierId}
          onSelectTier={setSelectedTierId}
        />
        <LandingConditions />
        <LandingFinalCta />
      </main>

      <footer className="border-t border-slate-200 bg-white px-5 py-8 sm:px-8">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <LogoLockup tone="light" />
            <div className="flex flex-wrap gap-3 text-[10px] font-semibold text-slate-500">
              <a href="#soluciones" className="hover:text-blue-600">Soluciones</a>
              <a href="#comparador" className="hover:text-blue-600">Comparador</a>
              <a href="#inversion" className="hover:text-blue-600">Inversión</a>
              <a href="#condiciones" className="hover:text-blue-600">Condiciones</a>
              <a href="/propuesta-comercial" className="hover:text-blue-600">Presentación</a>
              <a href="/login" className="hover:text-blue-600">Demo operativo</a>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-slate-100 pt-4 text-[9px] text-slate-400 sm:flex-row">
            <p>
              © {new Date().getFullYear()} UNYX Solutions S.A.S. · Propuesta para Barbosa Guayaca.
            </p>
            <p>
              Valores en USD más IVA. Datos y simulaciones ilustrativas. Integraciones sujetas a
              evaluación técnica.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

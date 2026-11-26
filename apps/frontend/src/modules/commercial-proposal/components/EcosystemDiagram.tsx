import { useState } from "react";
import { Check, Layers3, Sparkles } from "lucide-react";

import type { ProposalModule } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { ModuleIcon } from "@/modules/commercial-proposal/components/ModuleIcon";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

export default function EcosystemDiagram({ modules }: { modules: ProposalModule[] }) {
  const [selectedId, setSelectedId] = useState(
    modules.find((module) => module.highlight)?.id ?? modules[0]?.id
  );
  const selected = modules.find((module) => module.id === selectedId) ?? modules[0];

  return (
    <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
      <div className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08),transparent_60%)]" aria-hidden="true" />
        <div className="relative">
          <div className="mx-auto flex max-w-xs flex-col items-center rounded-2xl border border-blue-200 bg-slate-950 px-5 py-4 text-center text-white shadow-xl">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500">
              <Layers3 className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="mt-2 font-display text-lg font-bold">UNYX POS</p>
            <p className="text-[10px] text-slate-400">Plataforma modular · {modules.length} módulos</p>
          </div>

          <div className="relative mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
            {modules.map((module) => {
              const selectedModule = module.id === selectedId;
              return (
                <button
                  key={module.id}
                  type="button"
                  onClick={() => setSelectedId(module.id)}
                  aria-pressed={selectedModule}
                  className={cn(
                    "group flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-all",
                    selectedModule
                      ? "border-blue-300 bg-blue-50 shadow-sm"
                      : module.highlight
                        ? "border-teal-200 bg-teal-50/60 hover:border-teal-300"
                        : "border-slate-200 bg-white hover:border-blue-200 hover:bg-slate-50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                      selectedModule
                        ? "bg-blue-600 text-white"
                        : module.highlight
                          ? "bg-teal-500 text-white"
                          : "bg-slate-100 text-slate-500 group-hover:text-blue-600"
                    )}
                  >
                    <ModuleIcon name={module.icon} className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[10px] font-bold text-slate-800">
                      {module.name}
                    </span>
                    {module.highlight && (
                      <span className="block text-[8px] font-bold uppercase tracking-wide text-teal-600">
                        IA destacada
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-[9px] text-slate-500">
            <Sparkles className="h-3 w-3 text-teal-500" aria-hidden="true" />
            Selecciona un módulo para ver sus capacidades.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ModuleIcon name={selected.icon} className="h-5 w-5" />
          </span>
          <div>
            <Pill tone={selected.highlight ? "green" : "light"}>
              {selected.highlight ? "Módulo destacado" : "Módulo del ecosistema"}
            </Pill>
            <h4 className="mt-2 font-display text-lg font-bold text-slate-950">{selected.name}</h4>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          {selected.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2 text-xs text-slate-600">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Ecosistema UNYX POS</p>
        <ul className="mt-2 space-y-1">
          {modules.map((module) => (
            <li key={`print-module-${module.id}`}>
              <strong>{module.name}:</strong> {module.features.join(", ")}.
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { useState } from "react";
import { CalendarClock, Check, ChevronRight, Clock3 } from "lucide-react";

import type { ImplementationPlan } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

export default function ImplementationTimeline({
  implementation,
  accent = "blue",
}: {
  implementation: ImplementationPlan;
  accent?: "blue" | "teal";
}) {
  const [active, setActive] = useState(0);
  const phase = implementation.phases[active];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Pill tone={accent === "blue" ? "teal" : "green"}>
            <CalendarClock className="h-3 w-3" aria-hidden="true" />
            {implementation.estimated_duration_weeks} semanas
          </Pill>
          <Pill tone="light">Implementación progresiva</Pill>
        </div>
        <p className="text-[10px] text-slate-500">Haz clic en una fase para ver el detalle.</p>
      </div>

      <div className="proposal-scrollbar overflow-x-auto pb-1">
        <div className="flex min-w-[900px] items-stretch gap-2">
          {implementation.phases.map((item, index) => {
            const selected = index === active;
            const completed = index < active;
            return (
              <button
                key={item.phase}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={selected}
                className={cn(
                  "relative flex-1 rounded-2xl border p-3 text-left transition-all",
                  selected
                    ? accent === "blue"
                      ? "border-blue-300 bg-blue-50 shadow-md shadow-blue-600/10"
                      : "border-teal-300 bg-teal-50 shadow-md shadow-teal-600/10"
                    : completed
                      ? "border-emerald-200 bg-emerald-50/50"
                      : "border-slate-200 bg-white hover:border-blue-200"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-bold",
                      selected
                        ? accent === "blue"
                          ? "bg-blue-600 text-white"
                          : "bg-teal-500 text-white"
                        : completed
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                    )}
                  >
                    {completed ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : item.phase}
                  </span>
                  <span className="flex items-center gap-1 text-[9px] font-semibold text-slate-500">
                    <Clock3 className="h-3 w-3" aria-hidden="true" />
                    {item.weeks}
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-bold leading-snug text-slate-800">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-slate-500">
                  {item.description}
                </p>
                {index < implementation.phases.length - 1 && (
                  <ChevronRight
                    className="absolute -right-2 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-slate-300 lg:block"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Fase {phase.phase} · {phase.weeks}
            </p>
            <h4 className="mt-1 font-display text-lg font-bold text-slate-950">{phase.title}</h4>
            <p className="mt-1 text-xs text-slate-600">{phase.description}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {implementation.phases.map((_, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Ir a fase ${index + 1}`}
                className={cn(
                  "h-2 rounded-full transition-all",
                  index === active
                    ? "w-6 bg-blue-600"
                    : index < active
                      ? "w-2 bg-emerald-400"
                      : "w-2 bg-slate-200"
                )}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="text-[9px] leading-relaxed text-slate-500">{implementation.disclaimer}</p>
    </div>
  );
}

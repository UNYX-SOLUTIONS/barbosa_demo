import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  PackageCheck,
  ScanText,
  Sparkles,
} from "lucide-react";

import type { PurchaseAIDemo } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";

const stepIcons = [MessageCircle, ScanText, ClipboardCheck, CheckCircle2, PackageCheck];

export default function PurchaseAIWorkflow({ demo }: { demo: PurchaseAIDemo }) {
  const [active, setActive] = useState(0);
  const current = demo.workflow[active];

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-5">
        {demo.workflow.map((step, index) => {
          const Icon = stepIcons[index] ?? Sparkles;
          const selected = index === active;
          const done = index < active;
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={selected}
              className={cn(
                "relative rounded-2xl border p-3 text-left transition-all",
                selected
                  ? "border-blue-300 bg-blue-50 shadow-md shadow-blue-600/10"
                  : done
                    ? "border-emerald-200 bg-emerald-50/50"
                    : "border-slate-200 bg-white hover:border-blue-200"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg",
                    selected
                      ? "bg-blue-600 text-white"
                      : done
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-100 text-slate-500"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-[9px] font-bold text-slate-400">
                  0{step.step}
                </span>
              </div>
              <p className="mt-2 text-[11px] font-bold text-slate-800">{step.title}</p>
              <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-slate-500">
                {step.description}
              </p>
              {index < demo.workflow.length - 1 && (
                <ArrowRight
                  className="absolute -right-2 top-1/2 hidden h-3 w-3 -translate-y-1/2 text-slate-300 xl:block"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
          Paso {current.step} de {demo.workflow.length}
        </p>
        <h4 className="mt-1 font-display text-lg font-bold">{current.title}</h4>
        <p className="mt-1 max-w-3xl text-xs text-slate-300">{current.description}</p>
        <div className="mt-3 flex items-center gap-2">
          {demo.workflow.map((step, index) => (
            <button
              key={`progress-${step.step}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Ir al paso ${step.step}`}
              className={cn(
                "h-1.5 flex-1 rounded-full transition-colors",
                index <= active ? "bg-teal-400" : "bg-white/10"
              )}
            />
          ))}
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Flujo completo de compras inteligentes</p>
        <ol className="mt-2 list-decimal space-y-1 pl-4">
          {demo.workflow.map((step) => (
            <li key={`print-step-${step.step}`}>
              <strong>{step.title}:</strong> {step.description}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  MapPin,
  RotateCcw,
  UserRound,
} from "lucide-react";

import type { CrmPipeline } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill, ProposalButton } from "@/modules/commercial-proposal/components/primitives";

export default function CrmPipelineMockup({ pipeline }: { pipeline: CrmPipeline }) {
  const [stageIndex, setStageIndex] = useState(2);
  const current = pipeline.stages[stageIndex];

  const advance = () => setStageIndex((value) => Math.min(value + 1, pipeline.stages.length - 1));
  const reset = () => setStageIndex(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950">
            Embudo comercial de pedidos
          </h3>
          <p className="text-xs text-slate-500">
            Cada conversación se convierte en una tarjeta con seguimiento.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="violet">Kommo CRM</Pill>
          <Pill tone="amber">Simulación</Pill>
        </div>
      </div>

      <div className="proposal-scrollbar max-w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex min-w-[1080px] gap-2">
          {pipeline.stages.map((stage, index) => {
            const isCurrent = index === stageIndex;
            const isDone = index < stageIndex;
            return (
              <div
                key={stage.id}
                className={cn(
                  "flex w-[148px] shrink-0 flex-col rounded-xl border p-2 transition-colors",
                  isCurrent ? "border-blue-200 bg-blue-50/70" : "border-slate-200 bg-slate-50/70"
                )}
              >
                <div className="mb-2 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: stage.color }} />
                  <p className="truncate text-[10px] font-bold uppercase tracking-wide text-slate-600">
                    {stage.name}
                  </p>
                  {isDone && <CheckCircle2 className="ml-auto h-3 w-3 text-emerald-600" aria-hidden="true" />}
                </div>
                <p className="text-[9px] leading-snug text-slate-500">{stage.description}</p>

                <div className="mt-2 flex-1">
                  {(isCurrent || (isDone && index === pipeline.stages.length - 2)) && (
                    <div
                      className={cn(
                        "proposal-pop rounded-lg border bg-white p-2 shadow-sm",
                        isCurrent ? "border-blue-200" : "border-emerald-100"
                      )}
                    >
                      <p className="text-[10px] font-bold text-slate-800">Pedido #BG-1042</p>
                      <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                        <UserRound className="h-2.5 w-2.5" aria-hidden="true" />
                        Cliente WhatsApp
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[9px] text-slate-500">
                        <MapPin className="h-2.5 w-2.5" aria-hidden="true" />
                        Delivery · norte
                      </p>
                      <p className="mt-1 flex items-center gap-1 text-[9px] font-semibold text-slate-700">
                        <CircleDollarSign className="h-2.5 w-2.5" aria-hidden="true" />
                        {formatUsd(29, 2)}
                      </p>
                    </div>
                  )}

                  {isDone && index < pipeline.stages.length - 2 && (
                    <div className="rounded-lg border border-emerald-100 bg-white/60 p-2 opacity-75">
                      <p className="text-[9px] font-semibold text-slate-600">Pedido #BG-1042</p>
                      <p className="mt-1 text-[8px] text-emerald-700">Completado</p>
                    </div>
                  )}
                </div>

                {index < pipeline.stages.length - 1 && (
                  <ChevronRight
                    className="mx-auto mt-2 h-3 w-3 text-slate-300"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: current?.color || "#2563EB" }}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-wide text-slate-500">Etapa actual</p>
            <p className="text-sm font-bold text-slate-900">{current?.name}</p>
          </div>
        </div>

        <div className="flex gap-2">
          <ProposalButton variant="secondary" onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reiniciar
          </ProposalButton>
          <ProposalButton
            onClick={advance}
            disabled={stageIndex >= pipeline.stages.length - 1}
          >
            Avanzar pedido
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ProposalButton>
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Embudo completo de Kommo CRM</p>
        <p className="mt-1">
          {pipeline.stages.map((stage) => `${stage.name}: ${stage.description}`).join(" | ")}
        </p>
        <p className="mt-2">
          Tarjeta de ejemplo: Pedido #BG-1042 · Cliente WhatsApp · Delivery · Total ilustrativo{" "}
          {formatUsd(29, 2)} · Estado final: {pipeline.stages[pipeline.stages.length - 1].name}.
        </p>
      </div>
    </div>
  );
}

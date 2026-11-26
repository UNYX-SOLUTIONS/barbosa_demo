import { useState } from "react";
import {
  ArrowRight,
  Bot,
  Cloud,
  Database,
  MessageCircle,
  PlugZap,
  ShieldAlert,
  Store,
  UserRound,
  Workflow,
} from "lucide-react";

import type { RestaurantPEIntegration } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

const nodeIcons = {
  Cliente: UserRound,
  "WhatsApp Business API": MessageCircle,
  "Asistente virtual UNYX": Bot,
  "Kommo CRM": Workflow,
  "Capa de integración": PlugZap,
  "Restaurante PE": Store,
  "Pedido estructurado": Database,
  "Validación del personal": ShieldAlert,
  "Registro en Restaurante PE": Cloud,
} as const;

export default function IntegrationDiagram({
  integration,
}: {
  integration: RestaurantPEIntegration;
}) {
  const [mode, setMode] = useState<"direct" | "assisted">("direct");
  const nodes =
    mode === "direct"
      ? integration.primary_architecture
      : integration.alternative_architecture;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950">{integration.title}</h3>
          <p className="text-xs text-slate-500">{integration.description}</p>
        </div>
        <Pill tone="amber">{integration.technical_status}</Pill>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setMode("direct")}
          aria-pressed={mode === "direct"}
          className={cn(
            "rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
            mode === "direct"
              ? "border-blue-300 bg-blue-600 text-white"
              : "border-slate-200 bg-white text-slate-600 hover:border-blue-200"
          )}
        >
          Integración directa
        </button>
        <button
          type="button"
          onClick={() => setMode("assisted")}
          aria-pressed={mode === "assisted"}
          className={cn(
            "rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
            mode === "assisted"
              ? "border-teal-300 bg-teal-500 text-slate-950"
              : "border-slate-200 bg-white text-slate-600 hover:border-teal-200"
          )}
        >
          Flujo asistido
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
          {nodes.map((node, index) => {
            const Icon = nodeIcons[node as keyof typeof nodeIcons] ?? Cloud;
            const isPending =
              mode === "direct" && (node === "Restaurante PE" || node === "Capa de integración");
            return (
              <div key={node} className="flex flex-1 items-center gap-2">
                <div
                  className={cn(
                    "flex w-full flex-col items-center rounded-xl border p-3 text-center",
                    isPending
                      ? "border-dashed border-amber-300 bg-amber-50"
                      : "border-slate-200 bg-slate-50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg",
                      isPending ? "bg-amber-100 text-amber-700" : "bg-white text-blue-600 ring-1 ring-slate-200"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="mt-2 text-[10px] font-bold leading-snug text-slate-700">{node}</p>
                  {isPending && (
                    <span className="mt-1 rounded-full bg-amber-100 px-1.5 py-0.5 text-[7px] font-bold uppercase text-amber-700">
                      Sujeto a evaluación
                    </span>
                  )}
                </div>
                {index < nodes.length - 1 && (
                  <ArrowRight
                    className={cn(
                      "hidden h-4 w-4 shrink-0 lg:block",
                      isPending ? "text-amber-400" : "text-slate-300"
                    )}
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-[9px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-0.5 w-4 bg-slate-400" aria-hidden="true" /> Conexión prevista
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-0.5 w-4 border-t border-dashed border-amber-500" aria-hidden="true" />{" "}
            Pendiente de validación técnica
          </span>
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Objetivos de integración
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {integration.integration_targets.map((target) => (
              <div key={target.name} className="rounded-xl bg-slate-50 p-3">
                <p className="text-[10px] font-bold text-slate-800">{target.name}</p>
                <p className="mt-1 text-[9px] leading-snug text-slate-500">{target.objective}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-amber-800">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            Requisitos para integración
          </p>
          <ul className="mt-2 space-y-1 text-[10px] text-amber-800">
            {integration.requirements.map((requirement) => (
              <li key={requirement} className="flex gap-1.5">
                <span aria-hidden="true">•</span>
                {requirement}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="rounded-xl border border-slate-200 bg-white p-3 text-[9px] leading-relaxed text-slate-500">
        {integration.disclaimer}
      </p>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Arquitecturas de integración</p>
        <p className="mt-1">Directa: {integration.primary_architecture.join(" → ")}</p>
        <p className="mt-1">Asistida: {integration.alternative_architecture.join(" → ")}</p>
        <p className="mt-1">{integration.disclaimer}</p>
      </div>
    </div>
  );
}

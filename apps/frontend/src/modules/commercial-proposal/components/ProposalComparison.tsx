import { Check, Sparkles, X } from "lucide-react";

import type { ComparisonConfig, ComparisonValue } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";

function ValueCell({
  value,
  format,
}: {
  value: ComparisonValue;
  format?: string;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
    );
  }

  if (typeof value === "number" && format === "currency") {
    return <span className="font-bold text-slate-900">{formatUsd(value)}</span>;
  }

  return <span className="text-[10px] font-semibold leading-snug text-slate-600">{value}</span>;
}

export default function ProposalComparison({
  comparison,
}: {
  comparison: ComparisonConfig;
}) {
  return (
    <div className="space-y-4">
      <div className="max-w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="w-[38%] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                Capacidad
              </th>
              {comparison.columns.map((column, index) => (
                <th
                  key={column}
                  className={cn(
                    "px-4 py-3 text-center text-[10px] font-bold uppercase tracking-wide",
                    index === 2 ? "bg-blue-600 text-white" : "text-slate-600"
                  )}
                >
                  <span className="flex flex-col items-center gap-1">
                    {index === 2 && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                    {column}
                    {index === 2 && (
                      <span className="rounded-full bg-white/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wider">
                        Recomendada
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {comparison.features.map((feature) => {
              const isPrice = feature.format === "currency";
              return (
                <tr key={feature.name} className={cn(isPrice && "bg-slate-50/70")}>
                  <td className="px-4 py-2 text-[11px] font-semibold text-slate-700">
                    {feature.name}
                  </td>
                  <td className="px-4 py-2 text-center">
                    <ValueCell value={feature.pos_ai} format={feature.format} />
                  </td>
                  <td className="px-4 py-2 text-center">
                    <ValueCell value={feature.crm_ai} format={feature.format} />
                  </td>
                  <td className="bg-blue-50/60 px-4 py-2 text-center">
                    <ValueCell value={feature.complete_solution} format={feature.format} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Comparación completa</p>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="border border-slate-300 px-2 py-1">Capacidad</th>
              {comparison.columns.map((column) => (
                <th key={column} className="border border-slate-300 px-2 py-1">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.features.map((feature) => (
              <tr key={`print-${feature.name}`}>
                <td className="border border-slate-300 px-2 py-1">{feature.name}</td>
                <td className="border border-slate-300 px-2 py-1">
                  {String(feature.pos_ai)}
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  {String(feature.crm_ai)}
                </td>
                <td className="border border-slate-300 px-2 py-1">
                  {String(feature.complete_solution)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Beef,
  ChartNoAxesCombined,
  CircleDollarSign,
  Percent,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";

import type { DashboardDemo } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatPercent, formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

const MONTHS = ["Jun", "Jul", "Ago", "Sep", "Oct", "Nov"];
const SERIES = [12.4, 14.1, 13.2, 15.8, 16.4, 18.45];
const CATEGORIES = [
  { name: "Platos fuertes", value: 42, color: "#2563EB" },
  { name: "Mariscos", value: 31, color: "#14B8A6" },
  { name: "Bebidas", value: 17, color: "#8B5CF6" },
  { name: "Postres", value: 10, color: "#F59E0B" },
];

const kpiIcons = [ShoppingBag, CircleDollarSign, Percent, TrendingUp];

function currency(value: number, format: string) {
  return format === "percentage" ? formatPercent(value) : formatUsd(value);
}

export default function AnalyticsDashboard({ demo }: { demo: DashboardDemo }) {
  const [period, setPeriod] = useState<"6m" | "12m">("6m");

  const maxValue = Math.max(...SERIES);
  const points = useMemo(
    () =>
      SERIES.map((value, index) => {
        const x = (index / (SERIES.length - 1)) * 100;
        const y = 100 - (value / maxValue) * 86;
        return `${x},${y}`;
      }).join(" "),
    [maxValue]
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950">{demo.title}</h3>
          <p className="text-xs text-slate-500">
            {demo.data_type} · información simulada para ilustrar capacidades.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="amber">Datos ilustrativos</Pill>
          <div className="flex rounded-xl border border-slate-200 bg-white p-1">
            {(["6m", "12m"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setPeriod(option)}
                aria-pressed={period === option}
                className={cn(
                  "rounded-lg px-3 py-1 text-[10px] font-bold transition-colors",
                  period === option ? "bg-slate-900 text-white" : "text-slate-500 hover:text-slate-800"
                )}
              >
                {option === "6m" ? "6 meses" : "12 meses"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {demo.kpis.map((kpi, index) => {
          const Icon = kpiIcons[index] ?? ChartNoAxesCombined;
          return (
            <div key={kpi.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
              </div>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                {kpi.label}
              </p>
              <p className="mt-1 font-display text-xl font-bold text-slate-950">
                {currency(kpi.value, kpi.format)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Evolución de ventas
              </p>
              <h4 className="font-display text-base font-bold text-slate-950">
                Tendencia del período
              </h4>
            </div>
            <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">
              <TrendingUp className="h-3 w-3" aria-hidden="true" />
              +12%
            </span>
          </div>

          <div className="mt-4">
            <svg viewBox="0 0 100 100" className="h-44 w-full overflow-visible" role="img" aria-label="Gráfico ilustrativo de evolución de ventas">
              <defs>
                <linearGradient id="salesFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity="0.01" />
                </linearGradient>
              </defs>
              {[20, 40, 60, 80].map((line) => (
                <line
                  key={line}
                  x1="0"
                  y1={line}
                  x2="100"
                  y2={line}
                  stroke="#E2E8F0"
                  strokeWidth="0.4"
                />
              ))}
              <polygon points={`0,100 ${points} 100,100`} fill="url(#salesFill)" />
              <polyline
                points={points}
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {SERIES.map((value, index) => {
                const x = (index / (SERIES.length - 1)) * 100;
                const y = 100 - (value / maxValue) * 86;
                return (
                  <circle
                    key={MONTHS[index]}
                    cx={x}
                    cy={y}
                    r="1.5"
                    fill="#FFFFFF"
                    stroke="#2563EB"
                    strokeWidth="0.8"
                  />
                );
              })}
            </svg>
            <div className="mt-1 flex justify-between text-[9px] font-semibold text-slate-400">
              {MONTHS.map((month) => (
                <span key={month}>{period === "12m" ? `${month} 25` : month}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Ventas por categoría
          </p>
          <div className="mt-4 space-y-3">
            {CATEGORIES.map((category) => (
              <div key={category.name}>
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-slate-600">{category.name}</span>
                  <span className="font-bold text-slate-800">{category.value}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full"
                    style={{ width: `${category.value}%`, backgroundColor: category.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Rentabilidad por plato
          </p>
          <div className="mt-3 space-y-2.5">
            {demo.product_profitability.map((product) => (
              <div key={product.name}>
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                    <Beef className="h-3 w-3 text-blue-600" aria-hidden="true" />
                    {product.name}
                  </span>
                  <span className="font-bold text-slate-900">{product.margin}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-teal-400"
                    style={{ width: `${product.margin}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-950 p-4 text-white">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-teal-300">
            Indicadores disponibles
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {demo.charts.map((chart) => (
              <span
                key={chart}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[10px] text-slate-300"
              >
                {chart}
              </span>
            ))}
          </div>
          <p className="mt-3 text-[9px] leading-relaxed text-slate-500">{demo.disclaimer}</p>
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Dashboard ilustrativo</p>
        <p className="mt-1">
          {demo.kpis
            .map((kpi) => `${kpi.label}: ${currency(kpi.value, kpi.format)}`)
            .join(" · ")}
        </p>
        <p className="mt-1">
          Rentabilidad por plato:{" "}
          {demo.product_profitability.map((item) => `${item.name} ${item.margin}%`).join(", ")}.
        </p>
        <p className="mt-1">{demo.disclaimer}</p>
      </div>
    </div>
  );
}

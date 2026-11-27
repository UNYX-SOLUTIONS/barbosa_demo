import { useState } from "react";
import {
  ArrowRight,
  ChefHat,
  ClipboardList,
  PackageOpen,
  ReceiptText,
  ShoppingCart,
  TriangleAlert,
  Warehouse,
} from "lucide-react";

import { cn } from "@/modules/commercial-proposal/utils/cn";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

const STEPS = [
  { title: "Compra de materia prima", detail: "Se registra la compra y el precio real.", icon: ShoppingCart },
  { title: "Ingreso a inventario", detail: "Las existencias se actualizan automáticamente.", icon: Warehouse },
  { title: "Asignación a recetas", detail: "Cada plato conoce sus ingredientes y rendimiento.", icon: ClipboardList },
  { title: "Venta de platos", detail: "El POS registra la venta y la receta asociada.", icon: ReceiptText },
  { title: "Descuento de ingredientes", detail: "Se descuenta el consumo teórico del inventario.", icon: PackageOpen },
  { title: "Actualización de costos", detail: "El costo del plato cambia con el precio de la materia prima.", icon: ChefHat },
];

const STOCK = [
  { name: "Camarón", theoretical: 18, actual: 16.5, unit: "lb" },
  { name: "Arroz", theoretical: 10, actual: 10, unit: "lb" },
  { name: "Cebolla", theoretical: 6, actual: 5.2, unit: "unidad" },
];

export default function InventoryFlow() {
  const [step, setStep] = useState(2);
  const active = STEPS[step];
  const ActiveIcon = active.icon;

  return (
    <div className="grid min-w-0 gap-4 xl:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
            Flujo operativo
          </p>
          <Pill tone="teal">Simulación conceptual</Pill>
        </div>

        <div className="mt-4 space-y-1.5">
          {STEPS.map((item, index) => {
            const Icon = item.icon;
            const selected = index === step;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setStep(index)}
                aria-pressed={selected}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-all",
                  selected
                    ? "border-blue-200 bg-blue-50 shadow-sm"
                    : "border-slate-100 bg-white hover:border-blue-200 hover:bg-slate-50"
                )}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                    selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-bold text-slate-800">{item.title}</span>
                  <span className="block truncate text-[10px] text-slate-500">{item.detail}</span>
                </span>
                {index < STEPS.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-3 rounded-xl border border-slate-200 bg-slate-950 p-3 text-white">
          <p className="flex items-center gap-2 text-xs font-bold text-teal-300">
            <ActiveIcon className="h-4 w-4" aria-hidden="true" />
            {active.title}
          </p>
          <p className="mt-1 text-[11px] text-slate-300">{active.detail}</p>
        </div>
      </div>

      <div className="min-w-0 space-y-3">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Inventario ilustrativo
              </p>
              <h4 className="font-display text-base font-bold text-slate-950">
                Consumo teórico vs. real
              </h4>
            </div>
            <Pill tone="amber">Datos simulados</Pill>
          </div>

          <div className="mt-3 max-w-full overflow-x-auto">
            <table className="w-full min-w-[360px] text-left text-xs">
              <thead className="border-b border-slate-200 text-[10px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="py-2 font-bold">Insumo</th>
                  <th className="py-2 text-right font-bold">Teórico</th>
                  <th className="py-2 text-right font-bold">Real</th>
                  <th className="py-2 text-right font-bold">Diferencia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STOCK.map((item) => {
                  const difference = item.actual - item.theoretical;
                  return (
                    <tr key={item.name}>
                      <td className="py-2 font-semibold text-slate-800">{item.name}</td>
                      <td className="py-2 text-right text-slate-600">
                        {item.theoretical} {item.unit}
                      </td>
                      <td className="py-2 text-right text-slate-600">
                        {item.actual} {item.unit}
                      </td>
                      <td
                        className={cn(
                          "py-2 text-right font-semibold",
                          difference < 0 ? "text-amber-600" : "text-emerald-600"
                        )}
                      >
                        {difference > 0 ? "+" : ""}
                        {difference.toFixed(1)} {item.unit}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[10px] text-amber-800">
            <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Una diferencia entre consumo teórico y real ayuda a detectar mermas, porciones
              fuera de receta o errores de registro. Los valores mostrados son ilustrativos.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-slate-200 bg-blue-50 p-3">
            <p className="text-[10px] uppercase tracking-wide text-blue-600">Costo del plato</p>
            <p className="mt-1 text-lg font-bold text-slate-950">Actualizado</p>
            <p className="text-[10px] text-slate-500">Según última compra</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-emerald-50 p-3">
            <p className="text-[10px] uppercase tracking-wide text-emerald-700">Margen</p>
            <p className="mt-1 text-lg font-bold text-slate-950">Visible</p>
            <p className="text-[10px] text-slate-500">Por plato y categoría</p>
          </div>
        </div>
      </div>
    </div>
  );
}

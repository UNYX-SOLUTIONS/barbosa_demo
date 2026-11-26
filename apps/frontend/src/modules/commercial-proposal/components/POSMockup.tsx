import { useMemo, useState } from "react";
import {
  Armchair,
  Banknote,
  CheckCircle2,
  ChefHat,
  CreditCard,
  LayoutGrid,
  Plus,
  ReceiptText,
  Trash2,
  Wallet,
} from "lucide-react";

import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill } from "@/modules/commercial-proposal/components/primitives";

type Tab = "mesas" | "pedido" | "cocina" | "caja";

const tabs: Array<{ id: Tab; label: string; icon: typeof LayoutGrid }> = [
  { id: "mesas", label: "Mesas", icon: LayoutGrid },
  { id: "pedido", label: "Pedido", icon: ReceiptText },
  { id: "cocina", label: "Cocina", icon: ChefHat },
  { id: "caja", label: "Caja", icon: Wallet },
];

const MENU = [
  { name: "Encebollado", price: 8.5 },
  { name: "Arroz marinero", price: 12 },
  { name: "Ceviche de camarón", price: 8.5 },
  { name: "Cazuela", price: 10 },
  { name: "Jugo de naranja", price: 2.5 },
];

const TABLES = [
  { id: 1, status: "Libre" },
  { id: 2, status: "Ocupada" },
  { id: 3, status: "Libre" },
  { id: 4, status: "Pedido" },
  { id: 5, status: "Libre" },
  { id: 6, status: "Ocupada" },
];

export default function POSMockup() {
  const [tab, setTab] = useState<Tab>("pedido");
  const [selectedTable, setSelectedTable] = useState(4);
  const [cart, setCart] = useState([
    { name: "Ceviche de camarón", quantity: 2, price: 8.5 },
  ]);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity * item.price, 0),
    [cart]
  );

  const addItem = (name: string, price: number) => {
    setCart((current) => {
      const existing = current.find((item) => item.name === name);
      if (existing) {
        return current.map((item) =>
          item.name === name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { name, quantity: 1, price }];
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b border-slate-200 bg-slate-950 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500 text-[10px] font-black">
            BG
          </span>
          <div>
            <p className="text-xs font-bold">UNYX POS</p>
            <p className="text-[9px] text-slate-400">Operación Barbosa Guayaca</p>
          </div>
        </div>
        <Pill tone="dark">Demo interactiva</Pill>
      </div>

      <div className="flex gap-1 border-b border-slate-200 bg-slate-50 px-2 py-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={tab === item.id}
              className={cn(
                "flex flex-1 items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-[10px] font-bold transition-colors",
                tab === item.id
                  ? "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-500 hover:bg-white/70"
              )}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-[280px] p-4">
        {tab === "mesas" && (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold text-slate-800">Salón principal</p>
              <Pill tone="teal">6 mesas</Pill>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {TABLES.map((table) => (
                <button
                  key={table.id}
                  type="button"
                  onClick={() => {
                    setSelectedTable(table.id);
                    setTab("pedido");
                  }}
                  className={cn(
                    "flex flex-col items-center rounded-xl border p-3 transition-all",
                    selectedTable === table.id
                      ? "border-blue-300 bg-blue-50 shadow-sm"
                      : "border-slate-200 bg-white hover:border-blue-200"
                  )}
                >
                  <Armchair
                    className={cn(
                      "h-5 w-5",
                      table.status === "Libre" ? "text-slate-400" : "text-blue-600"
                    )}
                    aria-hidden="true"
                  />
                  <span className="mt-1 text-xs font-bold text-slate-800">Mesa {table.id}</span>
                  <span
                    className={cn(
                      "mt-1 rounded-full px-2 py-0.5 text-[8px] font-semibold",
                      table.status === "Libre"
                        ? "bg-slate-100 text-slate-500"
                        : "bg-amber-50 text-amber-700"
                    )}
                  >
                    {table.status}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {tab === "pedido" && (
          <div className="grid gap-3 sm:grid-cols-[1fr_0.9fr]">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-bold text-slate-800">Menú</p>
                <Pill tone="light">Mesa {selectedTable}</Pill>
              </div>
              <div className="space-y-1.5">
                {MENU.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => addItem(item.name, item.price)}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-left transition-colors hover:border-blue-200 hover:bg-blue-50"
                  >
                    <span className="text-[11px] font-medium text-slate-700">{item.name}</span>
                    <span className="flex items-center gap-2 text-[11px] font-bold text-slate-900">
                      {formatUsd(item.price, 2)}
                      <Plus className="h-3 w-3 text-blue-600" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="mb-2 text-xs font-bold text-slate-800">Pedido actual</p>
              <div className="space-y-1.5">
                {cart.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-[10px]">
                    <span className="flex h-5 w-5 items-center justify-center rounded bg-white font-bold text-slate-700 ring-1 ring-slate-200">
                      {item.quantity}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-slate-600">{item.name}</span>
                    <span className="font-semibold text-slate-800">
                      {formatUsd(item.quantity * item.price, 2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-2">
                <span className="text-[10px] font-bold uppercase text-slate-500">Total</span>
                <span className="font-display text-lg font-bold text-slate-950">
                  {formatUsd(total, 2)}
                </span>
              </div>
              <button
                type="button"
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-[10px] font-bold text-white transition-colors hover:bg-blue-500"
              >
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Enviar comanda a cocina
              </button>
              <button
                type="button"
                onClick={() => setCart([])}
                className="mt-1 flex w-full items-center justify-center gap-1 text-[9px] font-semibold text-slate-500 hover:text-rose-600"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                Limpiar pedido
              </button>
            </div>
          </div>
        )}

        {tab === "cocina" && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { title: "Pendientes", items: ["Mesa 2 · 3 platos", "Mesa 6 · 2 platos"] },
              { title: "En preparación", items: ["Mesa 4 · Ceviches", "Delivery · Cazuela"] },
              { title: "Listos", items: ["Mesa 4 · Arroz marinero"] },
            ].map((column, index) => (
              <div key={column.title} className="rounded-xl border border-slate-200 bg-slate-50 p-2">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-wide text-slate-500">
                  {column.title}
                </p>
                <div className="space-y-1.5">
                  {column.items.map((item) => (
                    <div
                      key={item}
                      className={cn(
                        "rounded-lg border bg-white p-2 text-[9px] font-semibold",
                        index === 2
                          ? "border-emerald-200 text-emerald-700"
                          : "border-slate-200 text-slate-600"
                      )}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "caja" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Turno actual
              </p>
              <p className="mt-2 font-display text-2xl font-bold text-slate-950">
                {formatUsd(18450, 2)}
              </p>
              <p className="text-[10px] text-emerald-600">Ventas ilustrativas del día</p>
              <div className="mt-3 space-y-1.5 text-[10px] text-slate-600">
                <div className="flex justify-between">
                  <span>Efectivo</span>
                  <span className="font-semibold">{formatUsd(6420, 2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tarjeta</span>
                  <span className="font-semibold">{formatUsd(8130, 2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Transferencia</span>
                  <span className="font-semibold">{formatUsd(3900, 2)}</span>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Cierre de caja
              </p>
              <div className="mt-3 space-y-2">
                {[
                  { label: "Efectivo esperado", icon: Banknote },
                  { label: "Pagos electrónicos", icon: CreditCard },
                  { label: "Diferencias", icon: ReceiptText },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg bg-slate-50 px-2 py-1.5 text-[10px]"
                    >
                      <span className="flex items-center gap-1.5 text-slate-600">
                        <Icon className="h-3 w-3" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="font-semibold text-emerald-700">OK</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

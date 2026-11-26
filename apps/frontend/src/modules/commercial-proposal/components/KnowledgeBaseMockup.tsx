import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Clock3,
  Megaphone,
  Pencil,
  Save,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  Utensils,
} from "lucide-react";

import { cn } from "@/modules/commercial-proposal/utils/cn";
import { Pill } from "@/modules/commercial-proposal/components/primitives";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";

type Tab = "menu" | "promos" | "horarios" | "faq";

const tabs: Array<{ id: Tab; label: string; icon: typeof BookOpen }> = [
  { id: "menu", label: "Menú y precios", icon: Utensils },
  { id: "promos", label: "Promociones", icon: Megaphone },
  { id: "horarios", label: "Horarios", icon: Clock3 },
  { id: "faq", label: "Preguntas", icon: BookOpen },
];

const menuItems = [
  { name: "Encebollado", price: 8.5, available: true },
  { name: "Arroz marinero", price: 12, available: true },
  { name: "Ceviche de camarón", price: 8.5, available: true },
  { name: "Cazuela", price: 10, available: false },
];

export default function KnowledgeBaseMockup() {
  const [tab, setTab] = useState<Tab>("menu");
  const [published, setPublished] = useState(true);

  return (
    <div className="grid gap-4 xl:grid-cols-[0.75fr_1.25fr]">
      <div className="space-y-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={active}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-all",
                active
                  ? "border-teal-200 bg-teal-50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-teal-200 hover:bg-slate-50"
              )}
            >
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg",
                  active ? "bg-teal-500 text-white" : "bg-slate-100 text-slate-500"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-slate-800">{item.label}</span>
            </button>
          );
        })}

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Estado de publicación
              </p>
              <p className="mt-1 text-xs font-bold text-slate-800">
                {published ? "Información publicada" : "Cambios en borrador"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPublished((value) => !value)}
              aria-pressed={published}
              aria-label="Alternar publicación"
              className="text-teal-600"
            >
              {published ? (
                <ToggleRight className="h-8 w-8" aria-hidden="true" />
              ) : (
                <ToggleLeft className="h-8 w-8 text-slate-400" aria-hidden="true" />
              )}
            </button>
          </div>
          <p className="mt-2 text-[9px] text-slate-500">
            El equipo actualiza la información comercial sin modificar la programación de la IA.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              Plataforma de conocimiento
            </p>
            <h4 className="font-display text-base font-bold text-slate-950">
              {tabs.find((item) => item.id === tab)?.label}
            </h4>
          </div>
          <div className="flex items-center gap-2">
            <Pill tone={published ? "green" : "amber"}>
              {published ? "Publicado" : "Borrador"}
            </Pill>
            <span className="flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1.5 text-[10px] font-bold text-white">
              <Save className="h-3 w-3" aria-hidden="true" /> Guardar
            </span>
          </div>
        </div>

        {tab === "menu" && (
          <div className="space-y-2">
            {menuItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 rounded-xl border border-slate-200 px-3 py-2"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <Utensils className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-800">{item.name}</p>
                  <p className="text-[10px] text-slate-500">Plato principal · Carta actual</p>
                </div>
                <span className="text-xs font-bold text-slate-900">{formatUsd(item.price, 2)}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[8px] font-bold uppercase",
                    item.available
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-500"
                  )}
                >
                  {item.available ? "Disponible" : "Agotado"}
                </span>
                <Pencil className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </div>
            ))}
            <p className="flex items-center gap-1.5 text-[9px] text-slate-500">
              <Sparkles className="h-3 w-3 text-teal-500" aria-hidden="true" />
              La IA consulta esta información para responder precios y disponibilidad.
            </p>
          </div>
        )}

        {tab === "promos" && (
          <div className="grid gap-2 sm:grid-cols-2">
            {["Almuerzo ejecutivo", "2×1 en ceviches", "Postre de cortesía"].map((promo, index) => (
              <div key={promo} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-xs font-bold text-slate-800">{promo}</p>
                <p className="mt-1 text-[10px] text-slate-500">
                  {index === 0
                    ? "Lunes a viernes · 12:00 a 15:00"
                    : index === 1
                      ? "Martes y jueves · salón"
                      : "Consumo en local"}
                </p>
                <span className="mt-2 inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> Vigente
                </span>
              </div>
            ))}
          </div>
        )}

        {tab === "horarios" && (
          <div className="space-y-2">
            {[
              ["Lunes a jueves", "11:00 – 22:00"],
              ["Viernes y sábado", "11:00 – 23:00"],
              ["Domingo", "11:00 – 20:00"],
              ["Delivery", "Hasta 30 min antes del cierre"],
            ].map(([day, hours]) => (
              <div
                key={day}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs"
              >
                <span className="font-semibold text-slate-700">{day}</span>
                <span className="text-slate-500">{hours}</span>
              </div>
            ))}
          </div>
        )}

        {tab === "faq" && (
          <div className="space-y-2">
            {[
              "¿Cuáles son los métodos de pago?",
              "¿Tienen cobertura de delivery?",
              "¿Cómo aplican las promociones?",
            ].map((question) => (
              <div key={question} className="rounded-xl border border-slate-200 px-3 py-2">
                <p className="text-xs font-semibold text-slate-700">{question}</p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Respuesta configurable desde esta plataforma y utilizada por el asistente.
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { MessageCircle, PenLine } from "lucide-react";

const estadoStyles: Record<string, string> = {
  registrada: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400",
  recibida: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
  confirmada: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400",
  pendiente: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400",
  cancelada: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
  anulada: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400",
};

const estadoDots: Record<string, string> = {
  registrada: "bg-blue-500",
  recibida: "bg-emerald-500",
  confirmada: "bg-emerald-500",
  pendiente: "bg-amber-500",
  cancelada: "bg-rose-500",
  anulada: "bg-rose-500",
};

export function CompraEstadoBadge({ estado }: { estado: string }) {
  const key = (estado || "").toLowerCase();
  const style =
    estadoStyles[key] ||
    "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400";
  const dot = estadoDots[key] || "bg-slate-400";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${style}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} aria-hidden="true" />
      {estado || "Sin estado"}
    </span>
  );
}

export function CompraOrigenBadge({ origen }: { origen: string }) {
  const isWhatsapp = origen === "whatsapp";
  const Icon = isWhatsapp ? MessageCircle : PenLine;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        isWhatsapp
          ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-400"
          : "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-400"
      }`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {isWhatsapp ? "WhatsApp" : "Manual"}
    </span>
  );
}

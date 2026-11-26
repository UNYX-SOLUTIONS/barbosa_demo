import type { ReactNode } from "react";
import {
  Mic,
  MoreVertical,
  Paperclip,
  Phone,
  Send,
  Smile,
  Video,
} from "lucide-react";

import { cn } from "@/modules/commercial-proposal/utils/cn";

export function WhatsAppBubble({
  from,
  children,
  time = "10:24",
  tone = "customer",
}: {
  from: "customer" | "assistant" | "system";
  children: ReactNode;
  time?: string;
  tone?: "customer" | "assistant" | "system";
}) {
  if (tone === "system" || from === "system" || from === "assistant") {
    return (
      <div className="flex justify-start">
        <div className="max-w-[86%] rounded-2xl rounded-tl-sm bg-white px-3 py-2 shadow-sm">
          <div className="text-[12px] leading-relaxed text-slate-700">{children}</div>
          <p className="mt-1 text-right text-[9px] text-slate-400">{time}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-end">
      <div className="max-w-[86%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3 py-2 shadow-sm">
        <div className="text-[12px] leading-relaxed text-slate-800">{children}</div>
        <p className="mt-1 text-right text-[9px] text-emerald-700/60">{time} ✓✓</p>
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm">
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.2s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.1s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" />
      </div>
    </div>
  );
}

export function WhatsAppFrame({
  title,
  subtitle,
  children,
  footer,
  className,
  bodyClassName,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl shadow-slate-900/20",
        className
      )}
    >
      <div className="flex items-center justify-between bg-slate-900 px-4 pb-1 pt-2 text-[9px] font-semibold text-white">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-white/80" />
          <span className="h-1.5 w-3 rounded-sm bg-white/80" />
          <span className="h-1.5 w-4 rounded-sm bg-white/80" />
        </span>
      </div>

      <div className="rounded-t-[1.6rem] bg-[#075E54] px-3 py-2 text-white">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-[10px] font-black text-[#072a15]">
            BG
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-bold">{title || "Barbosa Guayaca"}</p>
            <p className="text-[9px] text-emerald-100/80">{subtitle || "en línea"}</p>
          </div>
          <Video className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          <Phone className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          <MoreVertical className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
        </div>
      </div>

      <div
        className={cn(
          "proposal-scrollbar min-h-[330px] space-y-2 overflow-y-auto bg-[#EFEAE2] px-3 py-3",
          bodyClassName
        )}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.65) 0 1px, transparent 1px), radial-gradient(circle at 80% 60%, rgba(255,255,255,0.5) 0 1px, transparent 1px)",
          backgroundSize: "26px 26px, 34px 34px",
        }}
      >
        <div className="mx-auto w-fit rounded-md bg-[#FFF3C2] px-2 py-1 text-center text-[9px] text-slate-500 shadow-sm">
          Simulación · No se envían mensajes reales
        </div>
        {children}
      </div>

      <div className="bg-[#F0F2F5] px-2 py-2">
        <div className="flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-slate-400">
            <Smile className="h-4 w-4" aria-hidden="true" />
            <span className="flex-1 text-[11px]">Escribe un mensaje</span>
            <Paperclip className="h-4 w-4" aria-hidden="true" />
            <Mic className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#072a15]">
            <Send className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        {footer && <div className="mt-2">{footer}</div>}
      </div>
    </div>
  );
}

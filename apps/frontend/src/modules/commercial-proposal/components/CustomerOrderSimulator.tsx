import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  ShoppingBag,
} from "lucide-react";

import type {
  CrmPipeline,
  CustomerExperienceDemo,
} from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill, ProposalButton } from "@/modules/commercial-proposal/components/primitives";
import {
  TypingIndicator,
  WhatsAppBubble,
  WhatsAppFrame,
} from "@/modules/commercial-proposal/components/WhatsAppFrame";

const ORDER = [
  { name: "Ceviche de camarón", quantity: 2, price: 8.5 },
  { name: "Arroz marinero", quantity: 1, price: 12 },
];

export default function CustomerOrderSimulator({
  demo,
  pipeline,
  active = false,
}: {
  demo: CustomerExperienceDemo;
  pipeline: CrmPipeline;
  active?: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [autoPlayed, setAutoPlayed] = useState(false);

  useEffect(() => {
    if (active && !autoPlayed) {
      setAutoPlayed(true);
      setStarted(true);
      setPlaying(true);
    }
  }, [active, autoPlayed]);

  useEffect(() => {
    if (!playing || !started || visibleCount >= demo.messages.length) return undefined;
    const timer = window.setTimeout(() => {
      setVisibleCount((current) => Math.min(current + 1, demo.messages.length));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [playing, started, visibleCount, demo.messages.length]);

  useEffect(() => {
    if (visibleCount >= demo.messages.length && playing) setPlaying(false);
  }, [visibleCount, demo.messages.length, playing]);

  const reset = () => {
    setVisibleCount(0);
    setPlaying(true);
    setStarted(true);
  };

  const showOrder = visibleCount >= 4;
  const finished = visibleCount >= demo.messages.length;
  const total = ORDER.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const stageIndex = useMemo(() => {
    if (visibleCount <= 1) return 0;
    if (visibleCount <= 3) return 1;
    if (visibleCount <= 5) return 2;
    if (visibleCount <= 6) return 3;
    return 4;
  }, [visibleCount]);

  const currentStage = pipeline.stages[stageIndex];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950">
            Atención automatizada de principio a fin
          </h3>
          <p className="text-xs text-slate-500">
            Conversación simulada. No se envían mensajes reales a WhatsApp.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Pill tone="green">WhatsApp + IA + Kommo</Pill>
          <Pill tone="amber">Datos simulados</Pill>
        </div>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <WhatsAppFrame
            title="Barbosa Guayaca"
            subtitle={finished ? "pedido estructurado" : playing ? "escribiendo..." : "en línea"}
            bodyClassName="min-h-[320px] max-h-[320px]"
            footer={
              <div className="flex flex-wrap items-center justify-center gap-2">
                {!started ? (
                  <ProposalButton
                    variant="whatsapp"
                    className="w-full py-2 text-xs"
                    onClick={() => {
                      setStarted(true);
                      setPlaying(true);
                    }}
                  >
                    <Play className="h-4 w-4" aria-hidden="true" />
                    Iniciar conversación
                  </ProposalButton>
                ) : (
                  <>
                    <ProposalButton
                      variant="secondary"
                      className="flex-1 py-2 text-xs"
                      onClick={() => setPlaying((value) => !value)}
                      disabled={finished}
                    >
                      {playing ? (
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {playing ? "Pausar" : "Continuar"}
                    </ProposalButton>
                    <ProposalButton
                      variant="secondary"
                      className="flex-1 py-2 text-xs"
                      onClick={reset}
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reiniciar
                    </ProposalButton>
                  </>
                )}
              </div>
            }
          >
            {demo.messages.slice(0, visibleCount).map((message, index) => (
              <WhatsAppBubble
                key={`${message.sender}-${index}`}
                from={message.sender}
                time={message.sender === "assistant" ? "12:02" : "12:01"}
              >
                {message.message}
              </WhatsAppBubble>
            ))}

            {playing && visibleCount < demo.messages.length && <TypingIndicator />}

            {finished && (
              <WhatsAppBubble from="assistant" time="12:03">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Tu pedido fue estructurado y enviado al equipo para validación.
                </span>
              </WhatsAppBubble>
            )}
          </WhatsAppFrame>
        </div>

        <div className="min-w-0 space-y-3">
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Pedido estructurado
                </p>
                <h4 className="font-display text-base font-bold text-slate-950">
                  Resumen en tiempo real
                </h4>
              </div>
              <Pill tone={showOrder ? "teal" : "light"}>
                {showOrder ? "Detectado por IA" : "Esperando pedido"}
              </Pill>
            </div>

            <div className="mt-3 space-y-2">
              {ORDER.map((item) => (
                <div
                  key={item.name}
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-3 py-2 transition-all",
                    showOrder
                      ? "border-slate-200 bg-slate-50 opacity-100"
                      : "border-dashed border-slate-200 opacity-40"
                  )}
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                    <ShoppingBag className="h-4 w-4 text-blue-600" aria-hidden="true" />
                    {item.quantity} × {item.name}
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    {formatUsd(item.price * item.quantity, 2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-950 px-3 py-2.5 text-white">
              <span className="flex items-center gap-2 text-xs">
                <MapPin className="h-4 w-4 text-teal-300" aria-hidden="true" />
                Delivery · ubicación recibida
              </span>
              <span className="font-display text-base font-bold">{formatUsd(total, 2)}</span>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                  Kommo CRM
                </p>
                <h4 className="font-display text-base font-bold text-slate-950">
                  Seguimiento del pedido
                </h4>
              </div>
              <Pill tone="violet">Embudo comercial</Pill>
            </div>

            <div className="mt-3 space-y-2">
              {pipeline.stages.slice(0, 5).map((stage, index) => {
                const done = index < stageIndex;
                const current = index === stageIndex;
                return (
                  <div
                    key={stage.id}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-3 py-1.5 transition-all",
                      current && "border-blue-200 bg-blue-50",
                      done && "border-emerald-100 bg-emerald-50/50",
                      !current && !done && "border-slate-100 opacity-55"
                    )}
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: stage.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-800">{stage.name}</p>
                    </div>
                    {done && <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />}
                    {current && <ChevronRight className="h-4 w-4 text-blue-600" aria-hidden="true" />}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
              <ClipboardList className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-wide text-slate-500">Etapa actual</p>
                <p className="truncate text-xs font-bold text-slate-800">{currentStage?.name}</p>
              </div>
              <span className="text-[10px] font-semibold text-slate-500">
                {Math.round(((stageIndex + 1) / 7) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Conversación completa de atención y pedido</p>
        <ul className="mt-2 space-y-1">
          {demo.messages.map((message, index) => (
            <li key={`print-message-${index}`}>
              <strong>{message.sender === "assistant" ? "Asistente IA" : "Cliente"}:</strong>{" "}
              {message.message}
            </li>
          ))}
        </ul>
        <p className="mt-2 font-bold">
          Pedido: 2 ceviches de camarón + 1 arroz marinero · Delivery · Total ilustrativo{" "}
          {formatUsd(total, 2)}
        </p>
        <p className="mt-1">
          Etapas CRM: {pipeline.stages.map((stage) => stage.name).join(" → ")}
        </p>
      </div>
    </div>
  );
}

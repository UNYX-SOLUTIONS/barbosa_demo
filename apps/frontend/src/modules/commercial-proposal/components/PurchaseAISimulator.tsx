import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  Check,
  CircleAlert,
  LoaderCircle,
  MessageSquareText,
  Mic,
  PackageCheck,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import type { InputMethod, PurchaseAIDemo } from "@/modules/commercial-proposal/types";
import { cn } from "@/modules/commercial-proposal/utils/cn";
import { formatUsd } from "@/modules/commercial-proposal/utils/calculator";
import { Pill, ProposalButton } from "@/modules/commercial-proposal/components/primitives";
import {
  TypingIndicator,
  WhatsAppBubble,
  WhatsAppFrame,
} from "@/modules/commercial-proposal/components/WhatsAppFrame";

type Phase = "idle" | "processing" | "review" | "confirmed";

const methodIcons = {
  Audio: Mic,
  Fotografía: Camera,
  Texto: MessageSquareText,
} as const;

export default function PurchaseAISimulator({ demo }: { demo: PurchaseAIDemo }) {
  const [method, setMethod] = useState<InputMethod>("Audio");
  const [phase, setPhase] = useState<Phase>("idle");
  const [onionQuantity, setOnionQuantity] = useState("");
  const [onionUnit, setOnionUnit] = useState("unidad");
  const [inventoryUpdated, setInventoryUpdated] = useState(false);

  useEffect(() => {
    if (phase !== "processing") return undefined;
    const timer = window.setTimeout(() => setPhase("review"), 1300);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const reset = () => {
    setPhase("idle");
    setOnionQuantity("");
    setOnionUnit("unidad");
    setInventoryUpdated(false);
  };

  const selectMethod = (next: InputMethod) => {
    setMethod(next);
    reset();
  };

  const canConfirm = Number(onionQuantity) > 0 && onionUnit.trim().length > 0;
  const confirmed = phase === "confirmed";

  const confirm = () => {
    if (!canConfirm) return;
    setPhase("confirmed");
    setInventoryUpdated(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-950">
            Compras inteligentes en acción
          </h3>
          <p className="text-xs text-slate-500">
            Elige un formato de entrada y observa el procesamiento de la IA.
          </p>
        </div>
        <Pill tone="amber">Demostración · datos simulados</Pill>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap gap-2" role="tablist" aria-label="Formato de entrada">
            {(demo.input_methods as InputMethod[]).map((item) => {
              const Icon = methodIcons[item] ?? MessageSquareText;
              const active = method === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectMethod(item)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-colors",
                    active
                      ? "border-blue-200 bg-blue-50 text-blue-700"
                      : "border-slate-200 bg-white text-slate-500 hover:border-blue-200 hover:text-blue-600"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {item}
                </button>
              );
            })}
          </div>

          <WhatsAppFrame
            title="Compras Barbosa"
            subtitle={phase === "processing" ? "escribiendo..." : "en línea"}
            bodyClassName="min-h-[320px] max-h-[320px]"
            footer={
              phase === "idle" ? (
                <ProposalButton
                  variant="whatsapp"
                  className="w-full py-2 text-xs"
                  onClick={() => setPhase("processing")}
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  Enviar {method.toLowerCase()} simulado
                </ProposalButton>
              ) : phase === "confirmed" ? (
                <ProposalButton
                  variant="secondary"
                  className="w-full py-2 text-xs"
                  onClick={reset}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Reiniciar demostración
                </ProposalButton>
              ) : (
                <p className="text-center text-[10px] font-semibold text-slate-500">
                  {phase === "processing" ? "La IA está interpretando el mensaje..." : "Revisa los datos en el panel derecho"}
                </p>
              )
            }
          >
            {phase === "idle" && (
              <WhatsAppBubble from="system">
                {method === "Audio" && (
                  <span className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white">
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="block text-[11px]">Nota de voz · 0:08</strong>
                      <span className="text-[10px] text-slate-500">Presiona enviar para simular</span>
                    </span>
                  </span>
                )}
                {method === "Fotografía" && (
                  <span className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-500 text-white">
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      <strong className="block text-[11px]">Foto de factura</strong>
                      <span className="text-[10px] text-slate-500">Factura del mercado · 1 imagen</span>
                    </span>
                  </span>
                )}
                {method === "Texto" && (
                  <span className="text-[11px]">
                    “Hoy compramos 20 libras de camarón a 4 dólares, 10 libras de arroz por 8 dólares y 5 dólares de cebolla.”
                  </span>
                )}
              </WhatsAppBubble>
            )}

            {phase !== "idle" && (
              <>
                <WhatsAppBubble from="customer" time="10:24">
                  {method === "Audio" && (
                    <span className="flex items-center gap-2">
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="h-1 flex-1 rounded-full bg-emerald-700/30">
                        <span className="block h-1 w-2/3 rounded-full bg-emerald-700/70" />
                      </span>
                      <span className="text-[9px]">0:08</span>
                    </span>
                  )}
                  {method === "Fotografía" && (
                    <span className="flex items-center gap-2">
                      <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                      Factura_mercado.jpg
                    </span>
                  )}
                  {method === "Texto" && (
                    <span className="text-[11px]">
                      “Hoy compramos 20 libras de camarón a 4 dólares, 10 libras de arroz por 8 dólares y 5 dólares de cebolla.”
                    </span>
                  )}
                </WhatsAppBubble>

                {phase === "processing" && <TypingIndicator />}

                {phase === "review" && (
                  <WhatsAppBubble from="assistant" time="10:25">
                    Encontré 3 productos. Falta la <strong>cantidad y unidad de la cebolla</strong>. Completa esos datos en el panel derecho y confirma el registro.
                  </WhatsAppBubble>
                )}

                {phase === "confirmed" && (
                  <WhatsAppBubble from="assistant" time="10:26">
                    <span className="flex items-start gap-2">
                      <PackageCheck className="mt-0.5 h-4 w-4 text-emerald-600" aria-hidden="true" />
                      <span>
                        Compra registrada por <strong>{formatUsd(demo.total_purchase)}</strong>. El inventario y los costos ya fueron actualizados.
                      </span>
                    </span>
                  </WhatsAppBubble>
                )}
              </>
            )}
          </WhatsAppFrame>
        </div>

        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
                Panel de validación
              </p>
              <h4 className="font-display text-base font-bold text-slate-950">
                Datos extraídos por la IA
              </h4>
            </div>
            <Pill tone={confirmed ? "green" : phase === "review" ? "amber" : "teal"}>
              {confirmed ? "Registrada" : phase === "review" ? "Requiere revisión" : "En espera"}
            </Pill>
          </div>

          <div className="max-w-full overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead className="bg-slate-50 text-[10px] uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-3 py-2 font-bold">Producto</th>
                  <th className="px-3 py-2 font-bold">Cantidad</th>
                  <th className="px-3 py-2 font-bold">Unidad</th>
                  <th className="px-3 py-2 text-right font-bold">P. unit.</th>
                  <th className="px-3 py-2 text-right font-bold">Total</th>
                  <th className="px-3 py-2 text-center font-bold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {demo.extracted_data.map((item) => {
                  const isOnion = item.validation_status === "requires_clarification";
                  return (
                    <tr key={item.product} className={cn(isOnion && "bg-amber-50/60")}>
                      <td className="px-3 py-2 font-semibold text-slate-800">{item.product}</td>
                      <td className="px-3 py-2">
                        {isOnion ? (
                          <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            value={onionQuantity}
                            onChange={(event) => setOnionQuantity(event.target.value)}
                            disabled={confirmed}
                            placeholder="Falta"
                            aria-label="Cantidad de cebolla"
                            className="w-20 rounded-md border border-amber-300 bg-white px-2 py-1 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 disabled:bg-slate-100"
                          />
                        ) : (
                          item.quantity
                        )}
                      </td>
                      <td className="px-3 py-2">
                        {isOnion ? (
                          <select
                            value={onionUnit}
                            onChange={(event) => setOnionUnit(event.target.value)}
                            disabled={confirmed}
                            aria-label="Unidad de cebolla"
                            className="rounded-md border border-amber-300 bg-white px-2 py-1 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-amber-400 disabled:bg-slate-100"
                          >
                            <option value="unidad">unidad</option>
                            <option value="lb">lb</option>
                            <option value="kg">kg</option>
                            <option value="g">g</option>
                          </select>
                        ) : (
                          item.unit
                        )}
                      </td>
                      <td className="px-3 py-2 text-right text-slate-600">
                        {item.unit_price === null ? "—" : formatUsd(item.unit_price, 2)}
                      </td>
                      <td className="px-3 py-2 text-right font-semibold text-slate-800">
                        {formatUsd(item.total, 2)}
                      </td>
                      <td className="px-3 py-2 text-center">
                        {isOnion && !confirmed ? (
                          <CircleAlert className="mx-auto h-4 w-4 text-amber-600" aria-label="Requiere dato" />
                        ) : (
                          <Check className="mx-auto h-4 w-4 text-emerald-600" aria-label="Completo" />
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-950 px-4 py-3 text-white">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">Total detectado</p>
              <p className="font-display text-xl font-bold">{formatUsd(demo.total_purchase, 2)}</p>
            </div>
            <div className="text-right text-[10px] text-slate-400">
              <p>3 productos</p>
              <p>1 requiere revisión</p>
            </div>
          </div>

          {phase === "review" && (
            <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
              <p className="font-bold">Dato pendiente</p>
              <p className="mt-1">
                La cebolla tiene un total de {formatUsd(5, 2)}, pero falta la cantidad y la unidad.
                Completa ambos campos para habilitar la confirmación.
              </p>
            </div>
          )}

          {inventoryUpdated && (
            <div className="proposal-pop mt-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
              <p className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Inventario actualizado (simulación)
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] text-emerald-700">
                <span>+20 lb camarón</span>
                <span>+10 lb arroz</span>
                <span>+{onionQuantity || 0} {onionUnit} cebolla</span>
              </div>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {phase === "review" && (
              <ProposalButton
                variant="primary"
                onClick={confirm}
                disabled={!canConfirm}
                className="flex-1"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                Confirmar y registrar
              </ProposalButton>
            )}
            {phase === "processing" && (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Procesando audio, imagen o texto...
              </span>
            )}
            {phase === "idle" && (
              <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                Elige un formato y envía el mensaje simulado.
              </span>
            )}
            {phase === "confirmed" && (
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Check className="h-4 w-4" aria-hidden="true" />
                Compra validada y registrada en el inventario ficticio.
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="print-only rounded-xl border border-slate-300 p-4 text-xs">
        <p className="font-bold">Resumen completo de la simulación de compras</p>
        <p className="mt-1">Entrada: {method}. Transcripción: “{demo.example_audio_transcription}”</p>
        <table className="mt-2 w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="border border-slate-300 px-2 py-1">Producto</th>
              <th className="border border-slate-300 px-2 py-1">Cantidad</th>
              <th className="border border-slate-300 px-2 py-1">Unidad</th>
              <th className="border border-slate-300 px-2 py-1">Precio</th>
              <th className="border border-slate-300 px-2 py-1">Total</th>
            </tr>
          </thead>
          <tbody>
            {demo.extracted_data.map((item) => (
              <tr key={`print-${item.product}`}>
                <td className="border border-slate-300 px-2 py-1">{item.product}</td>
                <td className="border border-slate-300 px-2 py-1">
                  {item.quantity ?? onionQuantity ?? "Pendiente"}
                </td>
                <td className="border border-slate-300 px-2 py-1">{item.unit ?? onionUnit}</td>
                <td className="border border-slate-300 px-2 py-1">
                  {item.unit_price === null ? "—" : formatUsd(item.unit_price, 2)}
                </td>
                <td className="border border-slate-300 px-2 py-1">{formatUsd(item.total, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 font-bold">Total: {formatUsd(demo.total_purchase, 2)} · Simulación ilustrativa.</p>
      </div>
    </div>
  );
}

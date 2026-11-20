import { useState, type FormEvent } from "react";
import { Plus, Save, Trash2 } from "lucide-react";

import ActionButton from "@/components/common/ActionButton";
import InputField from "@/components/common/InputField";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import SelectField, { type SelectOption } from "@/components/common/SelectField";
import { useAuth } from "@/hooks/useAuth";
import type { Compra, CompraInput, OrigenCompra } from "@/modules/compras/types";
import {
  formatMoney,
  getApiErrorMessage,
  toLocalIsoDate,
} from "@/modules/compras/utils/comprasUtils";

interface ProductoDraft {
  key: string;
  nombre: string;
  cantidad: string;
  unidad: string;
  precioUnitario: string;
}

interface FormState {
  fecha: string;
  proveedor: string;
  responsable: string;
  origen: OrigenCompra;
  estado: string;
  whatsappMessageId: string;
  productos: ProductoDraft[];
}

export interface CompraFormProps {
  initialData?: Compra | null;
  onSubmit: (payload: CompraInput) => Promise<void> | void;
  onCancel?: () => void;
  isLoading?: boolean;
}

const ORIGEN_OPTIONS: SelectOption[] = [
  { value: "manual", label: "Manual" },
  { value: "whatsapp", label: "WhatsApp" },
];

const UNIDADES = [
  "unidad",
  "litro",
  "kilogramo",
  "gramo",
  "caja",
  "paquete",
  "docena",
  "metro",
  "otro",
];

function createKey(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `producto-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function emptyProducto(): ProductoDraft {
  return {
    key: createKey(),
    nombre: "",
    cantidad: "1",
    unidad: "unidad",
    precioUnitario: "",
  };
}

function buildInitialState(compra: Compra | null | undefined, userName: string): FormState {
  if (!compra) {
    return {
      fecha: toLocalIsoDate(new Date()),
      proveedor: "",
      responsable: userName,
      origen: "manual",
      estado: "registrada",
      whatsappMessageId: "",
      productos: [emptyProducto()],
    };
  }

  return {
    fecha: toLocalIsoDate(compra.fecha),
    proveedor: compra.proveedor ?? "",
    responsable: compra.responsable ?? "",
    origen: compra.origen === "whatsapp" ? "whatsapp" : "manual",
    estado: compra.estado || "registrada",
    whatsappMessageId: compra.whatsappMessageId ?? "",
    productos: compra.productos.length
      ? compra.productos.map((producto) => ({
          key: createKey(),
          nombre: producto.nombre,
          cantidad: String(producto.cantidad),
          unidad: producto.unidad || "unidad",
          precioUnitario:
            producto.precioUnitario === null ? "" : String(producto.precioUnitario),
        }))
      : [emptyProducto()],
  };
}

function subtotalDraft(producto: ProductoDraft): number | null {
  if (!producto.precioUnitario.trim()) return null;
  const cantidad = Number(producto.cantidad);
  const precio = Number(producto.precioUnitario);
  if (!Number.isFinite(cantidad) || !Number.isFinite(precio)) return null;
  return cantidad * precio;
}

export default function CompraForm({
  initialData = null,
  onSubmit,
  onCancel,
  isLoading = false,
}: CompraFormProps) {
  const { user } = useAuth();
  const [form, setForm] = useState<FormState>(() =>
    buildInitialState(initialData, user?.name ?? "")
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const updateProducto = (
    index: number,
    field: keyof Omit<ProductoDraft, "key">,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      productos: current.productos.map((producto, productIndex) =>
        productIndex === index ? { ...producto, [field]: value } : producto
      ),
    }));
    setErrors((current) => ({ ...current, [`producto-${index}-${field}`]: "" }));
  };

  const addProducto = () => {
    setForm((current) => ({
      ...current,
      productos: [...current.productos, emptyProducto()],
    }));
  };

  const removeProducto = (index: number) => {
    setForm((current) => ({
      ...current,
      productos: current.productos.filter((_, productIndex) => productIndex !== index),
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!form.fecha) nextErrors.fecha = "La fecha es requerida";

    form.productos.forEach((producto, index) => {
      if (!producto.nombre.trim()) {
        nextErrors[`producto-${index}-nombre`] = "El nombre del producto es requerido";
      }

      const cantidad = Number(producto.cantidad);
      if (!Number.isFinite(cantidad) || cantidad <= 0) {
        nextErrors[`producto-${index}-cantidad`] = "La cantidad debe ser mayor a 0";
      }

      if (producto.precioUnitario.trim()) {
        const precio = Number(producto.precioUnitario);
        if (!Number.isFinite(precio) || precio < 0) {
          nextErrors[`producto-${index}-precio`] = "El precio no puede ser negativo";
        }
      }
    });

    if (!form.productos.length) {
      nextErrors.productos = "Agrega al menos un producto";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");

    if (!validate()) return;

    const payload: CompraInput = {
      fecha: form.fecha,
      origen: form.origen,
      responsable: form.responsable.trim() || null,
      proveedor: form.proveedor.trim() || null,
      estado: form.estado.trim() || "registrada",
      whatsappMessageId: form.whatsappMessageId.trim() || null,
      productos: form.productos.map((producto) => ({
        nombre: producto.nombre.trim(),
        cantidad: Number(producto.cantidad),
        unidad: producto.unidad.trim() || "unidad",
        precioUnitario: producto.precioUnitario.trim()
          ? Number(producto.precioUnitario)
          : null,
      })),
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      setSubmitError(getApiErrorMessage(error, "No fue posible guardar la compra"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {initialData?.codigo && (
        <InputField label="Código de compra" value={initialData.codigo} readOnly />
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          label="Fecha"
          type="date"
          value={form.fecha}
          onChange={(event) => updateField("fecha", event.target.value)}
          error={errors.fecha}
          required
        />

        <SelectField
          label="Origen"
          value={form.origen}
          onChange={(event) => updateField("origen", event.target.value as OrigenCompra)}
          options={ORIGEN_OPTIONS}
        />

        <InputField
          label="Proveedor (opcional)"
          value={form.proveedor}
          onChange={(event) => updateField("proveedor", event.target.value)}
          placeholder="Nombre del proveedor"
        />

        <InputField
          label="Responsable"
          value={form.responsable}
          onChange={(event) => updateField("responsable", event.target.value)}
          placeholder="Responsable de la compra"
        />

        <InputField
          label="Estado"
          value={form.estado}
          onChange={(event) => updateField("estado", event.target.value)}
          placeholder="registrada"
        />

        <InputField
          label="ID de mensaje WhatsApp (opcional)"
          value={form.whatsappMessageId}
          onChange={(event) => updateField("whatsappMessageId", event.target.value)}
          placeholder="wamid..."
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Productos
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              El precio unitario es opcional; los subtotales solo se calculan cuando existe.
            </p>
          </div>

          <ActionButton type="button" variant="secondary" size="sm" onClick={addProducto}>
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Agregar producto
          </ActionButton>
        </div>

        {errors.productos && <p className="text-xs text-red-600">{errors.productos}</p>}

        <div className="space-y-3">
          {form.productos.map((producto, index) => {
            const subtotal = subtotalDraft(producto);

            return (
              <div
                key={producto.key}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-950/40"
              >
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <InputField
                      label="Producto"
                      value={producto.nombre}
                      onChange={(event) => updateProducto(index, "nombre", event.target.value)}
                      error={errors[`producto-${index}-nombre`]}
                      placeholder="Ej: Atún"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <InputField
                      label="Cantidad"
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={producto.cantidad}
                      onChange={(event) =>
                        updateProducto(index, "cantidad", event.target.value)
                      }
                      error={errors[`producto-${index}-cantidad`]}
                      required
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <InputField
                      label="Unidad"
                      value={producto.unidad}
                      onChange={(event) => updateProducto(index, "unidad", event.target.value)}
                      list={`unidades-${index}`}
                      placeholder="unidad"
                    />
                    <datalist id={`unidades-${index}`}>
                      {UNIDADES.map((unidad) => (
                        <option key={unidad} value={unidad} />
                      ))}
                    </datalist>
                  </div>

                  <div className="sm:col-span-2">
                    <InputField
                      label="Precio unit."
                      type="number"
                      min="0"
                      step="0.01"
                      value={producto.precioUnitario}
                      onChange={(event) =>
                        updateProducto(index, "precioUnitario", event.target.value)
                      }
                      error={errors[`producto-${index}-precio`]}
                      placeholder="Opcional"
                    />
                  </div>

                  <div className="flex items-end justify-between gap-2 sm:col-span-2">
                    <div className="pb-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Subtotal
                      </p>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {subtotal === null ? "—" : formatMoney(subtotal)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeProducto(index)}
                      disabled={form.productos.length === 1}
                      aria-label="Eliminar producto"
                      title="Eliminar producto"
                      className="mb-1 rounded-lg p-2 text-rose-600 transition-colors hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-40 dark:text-rose-400 dark:hover:bg-rose-500/10"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {submitError && (
        <p className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400">
          {submitError}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-4 dark:border-slate-800 sm:flex-row sm:justify-end">
        {onCancel && (
          <ActionButton type="button" variant="secondary" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </ActionButton>
        )}

        <ActionButton type="submit" disabled={isLoading}>
          {isLoading ? <LoadingSpinner size="sm" /> : <Save className="h-4 w-4" aria-hidden="true" />}
          {isLoading ? "Guardando..." : initialData ? "Guardar cambios" : "Guardar compra"}
        </ActionButton>
      </div>
    </form>
  );
}

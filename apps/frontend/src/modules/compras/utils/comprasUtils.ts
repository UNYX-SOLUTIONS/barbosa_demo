import type { CompraProducto } from "@/modules/compras/types";

const dateFormatter = new Intl.DateTimeFormat("es-EC", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("es-EC", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const moneyFormatter = new Intl.NumberFormat("es-EC", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const quantityFormatter = new Intl.NumberFormat("es-EC", {
  maximumFractionDigits: 2,
});

export function toLocalIsoDate(value: unknown): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value).slice(0, 10);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatCompraDate(value: unknown): string {
  if (!value) return "—";
  const iso = toLocalIsoDate(value);
  const date = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  return dateFormatter.format(date);
}

export function formatCompraDateTime(value: unknown): string {
  if (!value) return "—";
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) return String(value);
  return dateTimeFormatter.format(date);
}

export function formatMoney(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "";
  return moneyFormatter.format(Number(value));
}

export function formatQuantity(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return "—";
  return quantityFormatter.format(Number(value));
}

export function totalUnidades(productos: readonly CompraProducto[] = []): number {
  return productos.reduce((sum, producto) => sum + (Number(producto.cantidad) || 0), 0);
}

export function productosResumen(productos: readonly CompraProducto[] = []): string {
  if (!productos.length) return "—";
  return productos
    .map((producto) => producto.nombre)
    .filter(Boolean)
    .join(", ");
}

export function origenLabel(origen: string): string {
  if (origen === "whatsapp") return "WhatsApp";
  if (origen === "manual") return "Manual";
  return origen || "—";
}

export function getCompraSubtotal(producto: CompraProducto): number | null {
  if (producto.precioUnitario === null || producto.precioUnitario === undefined) return null;
  const subtotal = Number(producto.cantidad) * Number(producto.precioUnitario);
  return Number.isFinite(subtotal) ? subtotal : null;
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  const response = (error as { response?: { data?: { error?: string } } })?.response;
  return response?.data?.error || (error instanceof Error ? error.message : "") || fallback;
}

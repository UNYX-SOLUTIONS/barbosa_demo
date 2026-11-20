import { api } from "@/config/api";
import type {
  Compra,
  CompraInput,
  CompraListOptions,
  CompraProducto,
  CompraStats,
} from "@/modules/compras/types";

interface CompraProductoApiDto {
  id?: string;
  nombre: string;
  cantidad: string | number;
  unidad: string;
  precioUnitario: string | number | null;
  orden?: number;
}

interface CompraApiDto {
  id: string;
  codigo: string;
  fecha: string;
  origen: string;
  responsable: string | null;
  proveedor: string | null;
  estado: string;
  whatsappMessageId: string | null;
  productos: CompraProductoApiDto[];
  createdAt?: string;
  updatedAt?: string;
}

interface CompraListResponse {
  data: CompraApiDto[];
  meta: { page: number; pageSize: number; total: number; totalPages: number };
}

function toNumber(value: string | number): number {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function mapProducto(producto: CompraProductoApiDto): CompraProducto {
  return {
    ...producto,
    cantidad: toNumber(producto.cantidad),
    precioUnitario:
      producto.precioUnitario === null ? null : toNumber(producto.precioUnitario),
  };
}

function mapCompra(compra: CompraApiDto): Compra {
  return {
    ...compra,
    productos: Array.isArray(compra.productos) ? compra.productos.map(mapProducto) : [],
  };
}

export async function getCompras(options: CompraListOptions = {}): Promise<Compra[]> {
  const {
    page = 1,
    pageSize = 500,
    search = "",
    desde = "",
    hasta = "",
    proveedor = "",
    origen,
    estado,
  } = options;

  const { data } = await api.get<CompraListResponse>("/compras", {
    params: {
      page,
      pageSize,
      search: search || undefined,
      desde: desde || undefined,
      hasta: hasta || undefined,
      proveedor: proveedor || undefined,
      origen,
      estado,
    },
  });

  return data.data.map(mapCompra);
}

export async function getCompraById(identifier: string): Promise<Compra> {
  const { data } = await api.get<CompraApiDto>(
    `/compras/${encodeURIComponent(identifier)}`
  );
  return mapCompra(data);
}

export async function createCompra(payload: CompraInput): Promise<Compra> {
  const { data } = await api.post<CompraApiDto>("/compras", payload);
  return mapCompra(data);
}

export async function updateCompra(
  identifier: string,
  payload: Partial<CompraInput>
): Promise<Compra> {
  const { data } = await api.put<CompraApiDto>(
    `/compras/${encodeURIComponent(identifier)}`,
    payload
  );
  return mapCompra(data);
}

export async function deleteCompra(identifier: string): Promise<{ id: string; codigo: string }> {
  const { data } = await api.delete<{ id: string; codigo: string }>(
    `/compras/${encodeURIComponent(identifier)}`
  );
  return data;
}

export async function getComprasStats(): Promise<CompraStats> {
  const { data } = await api.get<CompraStats>("/compras/estadisticas");
  return data;
}

export interface SubscribeComprasOptions {
  intervalMs?: number;
  onError?: (error: unknown) => void;
}

export function subscribeCompras(
  onChange: (compras: Compra[]) => void,
  options: SubscribeComprasOptions = {}
): () => void {
  if (typeof window === "undefined") return () => {};

  const { intervalMs = 15000, onError } = options;
  let active = true;
  let inFlight = false;

  const tick = async () => {
    if (!active || inFlight) return;
    inFlight = true;
    try {
      const compras = await getCompras();
      if (active) onChange(compras);
    } catch (error) {
      if (active) onError?.(error);
    } finally {
      inFlight = false;
    }
  };

  void tick();
  const intervalId = window.setInterval(() => void tick(), intervalMs);

  return () => {
    active = false;
    window.clearInterval(intervalId);
  };
}

export type OrigenCompra = "manual" | "whatsapp";

export interface CompraProducto {
  id?: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  precioUnitario: number | null;
  orden?: number;
}

export interface Compra {
  id: string;
  codigo: string;
  fecha: string;
  origen: string;
  responsable: string | null;
  proveedor: string | null;
  estado: string;
  whatsappMessageId: string | null;
  productos: CompraProducto[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CompraResumen {
  id: string;
  codigo: string;
  fecha: string;
  origen: string;
  responsable: string | null;
  proveedor: string | null;
  estado: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompraStats {
  totalCompras: number;
  productosRegistrados: number;
  comprasHoy: number;
  ultimaCompra: CompraResumen | null;
}

export interface CompraProductoInput {
  nombre: string;
  cantidad: number;
  unidad: string;
  precioUnitario?: number | null;
}

export interface CompraInput {
  codigo?: string;
  fecha: string;
  origen: OrigenCompra;
  responsable?: string | null;
  proveedor?: string | null;
  estado?: string;
  whatsappMessageId?: string | null;
  productos: CompraProductoInput[];
}

export interface CompraListOptions {
  page?: number;
  pageSize?: number;
  search?: string;
  desde?: string;
  hasta?: string;
  proveedor?: string;
  origen?: OrigenCompra;
  estado?: string;
}

export interface CompraFilters {
  search: string;
  desde: string;
  hasta: string;
  proveedor: string;
  origen: "todos" | OrigenCompra;
}

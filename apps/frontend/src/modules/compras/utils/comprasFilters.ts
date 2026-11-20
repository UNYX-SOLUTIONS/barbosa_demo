import type { Compra, CompraFilters } from "@/modules/compras/types";
import { toLocalIsoDate } from "@/modules/compras/utils/comprasUtils";

export const EMPTY_COMPRA_FILTERS: CompraFilters = {
  search: "",
  desde: "",
  hasta: "",
  proveedor: "",
  origen: "todos",
};

export function hasActiveFilters(filters: CompraFilters): boolean {
  return Boolean(
    filters.search.trim() ||
      filters.desde ||
      filters.hasta ||
      filters.proveedor.trim() ||
      filters.origen !== "todos"
  );
}

export function filterCompras(
  compras: readonly Compra[],
  filters: CompraFilters
): Compra[] {
  const search = filters.search.trim().toLowerCase();
  const proveedor = filters.proveedor.trim().toLowerCase();

  return compras.filter((compra) => {
    const fecha = toLocalIsoDate(compra.fecha);

    if (filters.desde && fecha < filters.desde) return false;
    if (filters.hasta && fecha > filters.hasta) return false;
    if (filters.origen !== "todos" && compra.origen !== filters.origen) return false;

    if (proveedor && !String(compra.proveedor ?? "").toLowerCase().includes(proveedor)) {
      return false;
    }

    if (!search) return true;

    const haystack = [
      compra.codigo,
      compra.proveedor,
      compra.responsable,
      compra.estado,
      ...compra.productos.map((producto) => producto.nombre),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(search);
  });
}

export function countActiveFilterFields(filters: CompraFilters): number {
  let count = 0;
  if (filters.search.trim()) count += 1;
  if (filters.desde) count += 1;
  if (filters.hasta) count += 1;
  if (filters.proveedor.trim()) count += 1;
  if (filters.origen !== "todos") count += 1;
  return count;
}

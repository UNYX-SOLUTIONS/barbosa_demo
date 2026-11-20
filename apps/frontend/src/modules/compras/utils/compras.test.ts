import { describe, expect, it } from "vitest";
import type { Compra } from "@/modules/compras/types";
import {
  EMPTY_COMPRA_FILTERS,
  filterCompras,
  hasActiveFilters,
} from "@/modules/compras/utils/comprasFilters";
import {
  buildCompraExportRows,
  buildExportFileName,
} from "@/modules/compras/utils/exportComprasExcel";

function localIso(year: number, month: number, day: number): string {
  return new Date(year, month - 1, day, 12).toISOString();
}

function compra(overrides: Partial<Compra> = {}): Compra {
  return {
    id: "compra-1",
    codigo: "COMP-00001",
    fecha: localIso(2026, 11, 18),
    origen: "manual",
    responsable: "Administrador",
    proveedor: "Altosa",
    estado: "registrada",
    whatsappMessageId: null,
    productos: [
      { nombre: "Atún", cantidad: 3, unidad: "unidad", precioUnitario: null },
      { nombre: "Leche", cantidad: 2, unidad: "litro", precioUnitario: 1.25 },
    ],
    createdAt: localIso(2026, 11, 18),
    updatedAt: localIso(2026, 11, 18),
    ...overrides,
  };
}

describe("filterCompras", () => {
  const compras = [
    compra(),
    compra({
      id: "compra-2",
      codigo: "COMP-00002",
      fecha: localIso(2026, 11, 20),
      origen: "whatsapp",
      proveedor: null,
      productos: [{ nombre: "Café", cantidad: 1, unidad: "kg", precioUnitario: 5 }],
    }),
  ];

  it("filtra por nombre de producto", () => {
    const result = filterCompras(compras, { ...EMPTY_COMPRA_FILTERS, search: "atún" });
    expect(result.map((item) => item.codigo)).toEqual(["COMP-00001"]);
  });

  it("filtra por rango de fechas inclusivo", () => {
    const result = filterCompras(compras, {
      ...EMPTY_COMPRA_FILTERS,
      desde: "2026-11-19",
      hasta: "2026-11-21",
    });
    expect(result.map((item) => item.codigo)).toEqual(["COMP-00002"]);
  });

  it("filtra por proveedor y origen", () => {
    expect(
      filterCompras(compras, { ...EMPTY_COMPRA_FILTERS, proveedor: "alto" }).map(
        (item) => item.codigo
      )
    ).toEqual(["COMP-00001"]);

    expect(
      filterCompras(compras, { ...EMPTY_COMPRA_FILTERS, origen: "whatsapp" }).map(
        (item) => item.codigo
      )
    ).toEqual(["COMP-00002"]);
  });

  it("detecta filtros activos", () => {
    expect(hasActiveFilters(EMPTY_COMPRA_FILTERS)).toBe(false);
    expect(hasActiveFilters({ ...EMPTY_COMPRA_FILTERS, origen: "manual" })).toBe(true);
  });
});

describe("buildCompraExportRows", () => {
  it("crea una fila por producto y repite el código", () => {
    const rows = buildCompraExportRows([compra()]);

    expect(rows).toHaveLength(2);
    expect(rows[0].codigo).toBe("COMP-00001");
    expect(rows[1].codigo).toBe("COMP-00001");
    expect(rows[0].producto).toBe("Atún");
    expect(rows[0].precioUnitario).toBeNull();
    expect(rows[0].subtotal).toBeNull();
    expect(rows[1].precioUnitario).toBe(1.25);
    expect(rows[1].subtotal).toBe(2.5);
  });

  it("mantiene una fila para compras sin productos", () => {
    const rows = buildCompraExportRows([compra({ productos: [] })]);
    expect(rows).toHaveLength(1);
    expect(rows[0].producto).toBe("");
    expect(rows[0].cantidad).toBeNull();
  });

  it("genera el nombre de archivo con la fecha", () => {
    expect(buildExportFileName(new Date(2026, 10, 18, 12))).toBe(
      "Barbosa_Compras_2026-11-18.xlsx"
    );
  });
});

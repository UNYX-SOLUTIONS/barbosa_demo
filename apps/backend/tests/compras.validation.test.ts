import { describe, expect, it } from "vitest";
import {
  compraQuerySchema,
  createCompraSchema,
  updateCompraSchema,
} from "../src/modules/compras/compras.validation.js";

const validPayload = {
  fecha: "2026-11-18",
  origen: "manual",
  responsable: "Administrador",
  productos: [
    { nombre: "Atún", cantidad: 3, unidad: "unidad" },
    { nombre: "Leche", cantidad: 2, unidad: "litro", precioUnitario: 1.25 },
  ],
};

describe("createCompraSchema", () => {
  it("acepta una compra válida con precios opcionales", () => {
    const result = createCompraSchema.parse(validPayload);
    expect(result.origen).toBe("manual");
    expect(result.estado).toBe("registrada");
    expect(result.productos).toHaveLength(2);
    expect(result.productos[0].precioUnitario).toBeNull();
    expect(result.productos[1].precioUnitario).toBe(1.25);
  });

  it("rechaza productos sin nombre", () => {
    const productos = [{ nombre: " ", cantidad: 1, unidad: "unidad" }];
    expect(() => createCompraSchema.parse({ ...validPayload, productos })).toThrow();
  });

  it("rechaza cantidades menores o iguales a cero", () => {
    for (const cantidad of [0, -1]) {
      const productos = [{ nombre: "Atún", cantidad, unidad: "unidad" }];
      expect(() => createCompraSchema.parse({ ...validPayload, productos })).toThrow();
    }
  });

  it("rechaza listas de productos vacías", () => {
    expect(() => createCompraSchema.parse({ ...validPayload, productos: [] })).toThrow();
  });

  it("rechaza orígenes desconocidos y fechas inválidas", () => {
    expect(() => createCompraSchema.parse({ ...validPayload, origen: "email" })).toThrow();
    expect(() => createCompraSchema.parse({ ...validPayload, fecha: "18/11/2026" })).toThrow();
  });

  it("acepta precioUnitario nulo o vacío", () => {
    const productos = [{ nombre: "Arroz", cantidad: 1, unidad: "kg", precioUnitario: "" }];
    const result = createCompraSchema.parse({ ...validPayload, productos });
    expect(result.productos[0].precioUnitario).toBeNull();
  });
});

describe("updateCompraSchema", () => {
  it("acepta actualizaciones parciales sin código", () => {
    const result = updateCompraSchema.parse({ estado: "recibida" });
    expect(result).toEqual({ estado: "recibida" });
  });

  it("no permite cambiar el código de compra", () => {
    const parsed = updateCompraSchema.parse({ codigo: "COMP-00009" } as never);
    expect("codigo" in parsed).toBe(false);
  });

  it("permite reemplazar productos", () => {
    const result = updateCompraSchema.parse({
      productos: [{ nombre: "Café", cantidad: 2, unidad: "kg", precioUnitario: null }],
    });
    expect(result.productos).toHaveLength(1);
  });
});

describe("compraQuerySchema", () => {
  it("aplica paginación por defecto", () => {
    const result = compraQuerySchema.parse({});
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(200);
  });

  it("acepta filtros de fecha, proveedor y origen", () => {
    const result = compraQuerySchema.parse({
      desde: "2026-11-01",
      hasta: "2026-11-30",
      proveedor: "Altosa",
      origen: "whatsapp",
    });
    expect(result.origen).toBe("whatsapp");
    expect(result.proveedor).toBe("Altosa");
  });
});

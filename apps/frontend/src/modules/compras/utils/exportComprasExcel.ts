import type { Compra } from "@/modules/compras/types";
import {
  getCompraSubtotal,
  origenLabel,
  toLocalIsoDate,
} from "@/modules/compras/utils/comprasUtils";

export interface CompraExportRow {
  fecha: string;
  codigo: string;
  producto: string;
  cantidad: number | null;
  unidad: string;
  precioUnitario: number | null;
  subtotal: number | null;
  proveedor: string;
  responsable: string;
  origen: string;
}

function formatFechaParaExcel(value: string): string {
  const iso = toLocalIsoDate(value);
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return "";
  return `${day}/${month}/${year}`;
}

export function buildCompraExportRows(compras: readonly Compra[]): CompraExportRow[] {
  return compras.flatMap<CompraExportRow>((compra): CompraExportRow[] => {
    const base = {
      fecha: formatFechaParaExcel(compra.fecha),
      codigo: compra.codigo,
      proveedor: compra.proveedor ?? "",
      responsable: compra.responsable ?? "",
      origen: origenLabel(compra.origen),
    };

    if (!compra.productos.length) {
      return [
        {
          ...base,
          producto: "",
          cantidad: null,
          unidad: "",
          precioUnitario: null,
          subtotal: null,
        },
      ];
    }

    return compra.productos.map((producto) => ({
      ...base,
      producto: producto.nombre,
      cantidad: Number(producto.cantidad),
      unidad: producto.unidad ?? "",
      precioUnitario:
        producto.precioUnitario === null ? null : Number(producto.precioUnitario),
      subtotal: getCompraSubtotal(producto),
    }));
  });
}

export function buildExportFileName(date = new Date()): string {
  return `Barbosa_Compras_${toLocalIsoDate(date)}.xlsx`;
}

export async function exportComprasToExcel(compras: readonly Compra[]): Promise<void> {
  const rows = buildCompraExportRows(compras);
  const ExcelJS = await import("exceljs");

  const workbook = new ExcelJS.Workbook();
  workbook.creator = "Barbosa Guayaca";
  workbook.created = new Date();

  const worksheet = workbook.addWorksheet("Compras", {
    views: [{ state: "frozen", ySplit: 1 }],
  });

  worksheet.columns = [
    { header: "Fecha", key: "fecha", width: 13 },
    { header: "Código de compra", key: "codigo", width: 19 },
    { header: "Producto", key: "producto", width: 32 },
    { header: "Cantidad", key: "cantidad", width: 12 },
    { header: "Unidad", key: "unidad", width: 12 },
    { header: "Precio unitario", key: "precioUnitario", width: 17 },
    { header: "Subtotal", key: "subtotal", width: 15 },
    { header: "Proveedor", key: "proveedor", width: 28 },
    { header: "Responsable", key: "responsable", width: 24 },
    { header: "Origen", key: "origen", width: 14 },
  ];

  worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  worksheet.getRow(1).fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1E293B" },
  };
  worksheet.getRow(1).alignment = { vertical: "middle", horizontal: "left" };
  worksheet.getRow(1).height = 22;

  for (const row of rows) {
    const added = worksheet.addRow(row);
    added.getCell("D").numFmt = "#,##0.00";
    added.getCell("F").numFmt = '"$"#,##0.00';
    added.getCell("G").numFmt = '"$"#,##0.00';
  }

  worksheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: 10 },
  };

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = buildExportFileName();
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

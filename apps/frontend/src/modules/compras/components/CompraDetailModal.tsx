import type { ReactNode } from "react";
import Modal from "@/components/common/Modal";
import type { Compra } from "@/modules/compras/types";
import { CompraEstadoBadge, CompraOrigenBadge } from "@/modules/compras/components/CompraBadges";
import {
  formatCompraDate,
  formatCompraDateTime,
  formatMoney,
  formatQuantity,
  getCompraSubtotal,
  totalUnidades,
} from "@/modules/compras/utils/comprasUtils";

export interface CompraDetailModalProps {
  compra: Compra | null;
  onClose: () => void;
}

function Field({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </p>
      <div className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">
        {value || "—"}
      </div>
    </div>
  );
}

export default function CompraDetailModal({ compra, onClose }: CompraDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(compra)}
      onClose={onClose}
      title={compra ? `Compra ${compra.codigo}` : "Detalle de compra"}
      size="3xl"
    >
      {compra && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <CompraEstadoBadge estado={compra.estado} />
            <CompraOrigenBadge origen={compra.origen} />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Fecha" value={formatCompraDate(compra.fecha)} />
            <Field label="Proveedor" value={compra.proveedor} />
            <Field label="Responsable" value={compra.responsable} />
            <Field label="Registrada" value={formatCompraDateTime(compra.createdAt)} />
            <Field label="Actualizada" value={formatCompraDateTime(compra.updatedAt)} />
            <Field label="ID WhatsApp" value={compra.whatsappMessageId} />
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                Productos
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {compra.productos.length} líneas · {formatQuantity(totalUnidades(compra.productos))} en total
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
                    <th className="px-4 py-3 text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Producto
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Cantidad
                    </th>
                    <th className="px-4 py-3 text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Unidad
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Precio unit.
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-bold uppercase text-slate-600 dark:text-slate-400">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {compra.productos.map((producto, index) => {
                    const subtotal = getCompraSubtotal(producto);
                    return (
                      <tr key={producto.id ?? `${producto.nombre}-${index}`}>
                        <td className="px-4 py-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                          {producto.nombre}
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-slate-900 dark:text-slate-100">
                          {formatQuantity(producto.cantidad)}
                        </td>
                        <td className="px-4 py-3 text-sm text-slate-600 dark:text-slate-400">
                          {producto.unidad}
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-slate-900 dark:text-slate-100">
                          {producto.precioUnitario === null
                            ? "—"
                            : formatMoney(producto.precioUnitario)}
                        </td>
                        <td className="px-4 py-3 text-right text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {subtotal === null ? "—" : formatMoney(subtotal)}
                        </td>
                      </tr>
                    );
                  })}

                  {compra.productos.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-sm text-slate-500">
                        Esta compra no tiene productos registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

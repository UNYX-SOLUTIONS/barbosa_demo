import { useMemo, useState } from "react";
import {
  Download,
  Eye,
  Pencil,
  Plus,
  RefreshCw,
  SearchX,
  ShoppingCart,
  Trash2,
} from "lucide-react";

import ActionButton from "@/components/common/ActionButton";
import Card from "@/components/common/Card";
import DataTable from "@/components/common/DataTable";
import EmptyState from "@/components/common/EmptyState";
import Modal from "@/components/common/Modal";
import PageHeader from "@/components/common/PageHeader";
import SkeletonLoader from "@/components/common/SkeletonLoader";
import { useToast } from "@/hooks/useToast";
import { useCompras } from "@/modules/compras/hooks/useCompras";
import CompraDetailModal from "@/modules/compras/components/CompraDetailModal";
import CompraFilters from "@/modules/compras/components/CompraFilters";
import CompraForm from "@/modules/compras/components/CompraForm";
import {
  CompraEstadoBadge,
  CompraOrigenBadge,
} from "@/modules/compras/components/CompraBadges";
import {
  createCompra,
  deleteCompra,
  updateCompra,
} from "@/modules/compras/services/comprasService";
import type { Compra, CompraFilters as CompraFiltersState, CompraInput } from "@/modules/compras/types";
import {
  EMPTY_COMPRA_FILTERS,
  countActiveFilterFields,
  filterCompras,
  hasActiveFilters,
} from "@/modules/compras/utils/comprasFilters";
import {
  formatCompraDate,
  formatQuantity,
  getApiErrorMessage,
  productosResumen,
  totalUnidades,
} from "@/modules/compras/utils/comprasUtils";
import { exportComprasToExcel } from "@/modules/compras/utils/exportComprasExcel";

export default function ComprasPage() {
  const { showError, showSuccess, showWarning } = useToast();
  const { compras, loading, error, lastUpdated, refresh } = useCompras();

  const [filters, setFilters] = useState<CompraFiltersState>({ ...EMPTY_COMPRA_FILTERS });
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Compra | null>(null);
  const [detalle, setDetalle] = useState<Compra | null>(null);
  const [deleting, setDeleting] = useState<Compra | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [exporting, setExporting] = useState(false);

  const filtered = useMemo(() => filterCompras(compras, filters), [compras, filters]);
  const activeFilterCount = countActiveFilterFields(filters);
  const filtersActive = hasActiveFilters(filters);

  const patchFilters = (patch: Partial<CompraFiltersState>) => {
    setFilters((current) => ({ ...current, ...patch }));
  };

  const clearFilters = () => setFilters({ ...EMPTY_COMPRA_FILTERS });

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (compra: Compra) => {
    setEditing(compra);
    setFormOpen(true);
  };

  const closeForm = () => {
    if (submitting) return;
    setFormOpen(false);
    setEditing(null);
  };

  const handleSubmit = async (payload: CompraInput) => {
    setSubmitting(true);
    try {
      if (editing) {
        await updateCompra(editing.id, payload);
        showSuccess("Compra actualizada correctamente.");
      } else {
        await createCompra(payload);
        showSuccess("Compra registrada correctamente.");
      }
      setFormOpen(false);
      setEditing(null);
      await refresh();
    } catch (submitError) {
      showError(getApiErrorMessage(submitError, "No fue posible guardar la compra."));
      throw submitError;
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;

    try {
      await deleteCompra(deleting.id);
      showSuccess(`Compra ${deleting.codigo} eliminada.`);
      setDeleting(null);
      await refresh();
    } catch (deleteError) {
      showError(getApiErrorMessage(deleteError, "No fue posible eliminar la compra."));
    }
  };

  const handleExport = async () => {
    if (!filtered.length) {
      showWarning("No hay compras para exportar con los filtros actuales.");
      return;
    }

    setExporting(true);
    try {
      await exportComprasToExcel(filtered);
      showSuccess(`Excel generado con ${filtered.length} compras.`);
    } catch (exportError) {
      showError(
        exportError instanceof Error
          ? `No fue posible generar el Excel: ${exportError.message}`
          : "No fue posible generar el Excel."
      );
    } finally {
      setExporting(false);
    }
  };

  const tableHeaders = [
    {
      label: "Fecha",
      render: (compra: Compra) => (
        <span className="whitespace-nowrap">{formatCompraDate(compra.fecha)}</span>
      ),
    },
    {
      label: "Código",
      render: (compra: Compra) => (
        <span className="whitespace-nowrap font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
          {compra.codigo}
        </span>
      ),
    },
    {
      label: "Productos",
      render: (compra: Compra) => (
        <span
          className="block max-w-[22rem] truncate"
          title={productosResumen(compra.productos)}
        >
          {productosResumen(compra.productos)}
        </span>
      ),
    },
    {
      label: "Cantidad de productos",
      render: (compra: Compra) => (
        <div className="whitespace-nowrap">
          <span className="font-semibold">{compra.productos.length}</span>
          <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">
            ({formatQuantity(totalUnidades(compra.productos))} en total)
          </span>
        </div>
      ),
    },
    {
      label: "Proveedor",
      render: (compra: Compra) => compra.proveedor || "—",
    },
    {
      label: "Responsable",
      render: (compra: Compra) => compra.responsable || "—",
    },
    {
      label: "Origen",
      render: (compra: Compra) => <CompraOrigenBadge origen={compra.origen} />,
    },
    {
      label: "Acciones",
      render: (compra: Compra) => (
        <div className="flex items-center gap-1.5">
          <ActionButton
            variant="secondary"
            size="sm"
            label={<Eye className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label={`Ver ${compra.codigo}`}
            title="Ver detalle"
            onClick={() => setDetalle(compra)}
          />
          <ActionButton
            variant="secondary"
            size="sm"
            label={<Pencil className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label={`Editar ${compra.codigo}`}
            title="Editar"
            onClick={() => openEdit(compra)}
          />
          <ActionButton
            variant="danger"
            size="sm"
            label={<Trash2 className="h-3.5 w-3.5" aria-hidden="true" />}
            aria-label={`Eliminar ${compra.codigo}`}
            title="Eliminar"
            onClick={() => setDeleting(compra)}
          />
        </div>
      ),
    },
  ];

  return (
    <div className="w-full space-y-6">
      <PageHeader
        title="Compras"
        description="Registro y seguimiento de compras de Barbosa Guayaca."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <ActionButton
              variant="secondary"
              onClick={() => void refresh()}
              disabled={loading}
            >
              <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
              Actualizar
            </ActionButton>

            <ActionButton
              variant="secondary"
              onClick={() => void handleExport()}
              disabled={exporting || loading || !filtered.length}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {exporting ? "Exportando..." : "Exportar Excel"}
            </ActionButton>

            <ActionButton onClick={openCreate}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Nueva compra
            </ActionButton>
          </div>
        }
      />

      <CompraFilters filters={filters} onChange={patchFilters} onClear={clearFilters} />

      {error && (
        <div className="flex flex-col gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <ActionButton variant="danger" size="sm" onClick={() => void refresh()}>
            Reintentar
          </ActionButton>
        </div>
      )}

      {loading && !compras.length ? (
        <Card className="p-4 sm:p-6">
          <SkeletonLoader count={5} />
        </Card>
      ) : filtered.length ? (
        <Card className="overflow-hidden">
          <DataTable
            headers={tableHeaders}
            rows={filtered}
            getRowKey={(compra) => compra.id}
            emptyMessage="No hay compras que coincidan con los filtros."
          />

          <div className="flex flex-col gap-2 border-t border-slate-200 bg-white p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Mostrando <span className="font-bold">{filtered.length}</span> de{" "}
              <span className="font-bold">{compras.length}</span> compras
              {activeFilterCount > 0 && (
                <span className="ml-1">
                  · {activeFilterCount} filtro{activeFilterCount === 1 ? "" : "s"} activo
                  {activeFilterCount === 1 ? "" : "s"}
                </span>
              )}
            </p>
            <p className="text-xs">
              Actualizado: {lastUpdated ? lastUpdated.toLocaleTimeString("es-EC") : "—"}
            </p>
          </div>
        </Card>
      ) : (
        <Card>
          <EmptyState
            icon={<SearchX className="h-10 w-10 text-slate-300" aria-hidden="true" />}
            title={filtersActive ? "Sin resultados" : "Todavía no hay compras"}
            description={
              filtersActive
                ? "No se encontraron compras con los filtros aplicados."
                : "Registra la primera compra para comenzar el seguimiento."
            }
            action={
              filtersActive ? (
                <ActionButton variant="secondary" onClick={clearFilters}>
                  Limpiar filtros
                </ActionButton>
              ) : (
                <ActionButton onClick={openCreate}>
                  <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                  Registrar compra
                </ActionButton>
              )
            }
          />
        </Card>
      )}

      <Modal
        isOpen={formOpen}
        onClose={closeForm}
        title={editing ? `Editar compra ${editing.codigo}` : "Nueva compra"}
        size="4xl"
      >
        <CompraForm
          key={editing?.id ?? "nueva-compra"}
          initialData={editing}
          onSubmit={handleSubmit}
          onCancel={closeForm}
          isLoading={submitting}
        />
      </Modal>

      <CompraDetailModal compra={detalle} onClose={() => setDetalle(null)} />

      <Modal
        isOpen={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Eliminar compra"
        size="md"
      >
        <div className="space-y-5">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            ¿Eliminar la compra{" "}
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              {deleting?.codigo}
            </span>
            ? Dejará de mostrarse en el listado y en el dashboard. El registro se conserva
            internamente.
          </p>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-800 dark:bg-slate-950/40">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {productosResumen(deleting?.productos)}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {deleting ? formatCompraDate(deleting.fecha) : ""} ·{" "}
              {deleting ? `${deleting.productos.length} líneas` : ""}
            </p>
            {deleting && <div className="mt-2"><CompraEstadoBadge estado={deleting.estado} /></div>}
          </div>

          <div className="flex justify-end gap-2">
            <ActionButton variant="secondary" onClick={() => setDeleting(null)}>
              Cancelar
            </ActionButton>
            <ActionButton variant="danger" onClick={() => void handleDelete()}>
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              Eliminar compra
            </ActionButton>
          </div>
        </div>
      </Modal>
    </div>
  );
}

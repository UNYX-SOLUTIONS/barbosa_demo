import { FilterX } from "lucide-react";

import ActionButton from "@/components/common/ActionButton";
import InputField from "@/components/common/InputField";
import SelectField, { type SelectOption } from "@/components/common/SelectField";
import type { CompraFilters } from "@/modules/compras/types";
import { hasActiveFilters } from "@/modules/compras/utils/comprasFilters";

export interface CompraFiltersProps {
  filters: CompraFilters;
  onChange: (patch: Partial<CompraFilters>) => void;
  onClear: () => void;
}

const ORIGEN_OPTIONS: SelectOption[] = [
  { value: "todos", label: "Todos los orígenes" },
  { value: "manual", label: "Manual" },
  { value: "whatsapp", label: "WhatsApp" },
];

export default function CompraFilters({ filters, onChange, onClear }: CompraFiltersProps) {
  const active = hasActiveFilters(filters);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
          Filtros
        </h2>

        {active && (
          <ActionButton type="button" variant="secondary" size="sm" onClick={onClear}>
            <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
            Limpiar
          </ActionButton>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <InputField
          label="Buscar por producto"
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ search: event.target.value })}
          placeholder="Producto, código o proveedor..."
          className="lg:col-span-2"
        />

        <InputField
          label="Desde"
          type="date"
          value={filters.desde}
          onChange={(event) => onChange({ desde: event.target.value })}
        />

        <InputField
          label="Hasta"
          type="date"
          value={filters.hasta}
          onChange={(event) => onChange({ hasta: event.target.value })}
        />

        <SelectField
          label="Origen"
          value={filters.origen}
          onChange={(event) =>
            onChange({ origen: event.target.value as CompraFilters["origen"] })
          }
          options={ORIGEN_OPTIONS}
        />

        <InputField
          label="Proveedor"
          value={filters.proveedor}
          onChange={(event) => onChange({ proveedor: event.target.value })}
          placeholder="Nombre del proveedor"
          className="sm:col-span-2"
        />
      </div>
    </div>
  );
}

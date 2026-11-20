import { useId, type SelectHTMLAttributes } from "react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  className?: string;
  selectClassName?: string;
}

export default function SelectField({
  label,
  error,
  options,
  required = false,
  className = "",
  selectClassName = "",
  id,
  name,
  ...props
}: SelectFieldProps) {
  const generatedId = useId();
  const selectId = id || name || `select-${generatedId}`;

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-semibold text-slate-900 dark:text-slate-100"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <select
        id={selectId}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`
          w-full rounded-lg border bg-white px-4 py-2 outline-none transition-all dark:bg-slate-900
          ${
            error
              ? "border-red-500 focus:ring-2 focus:ring-red-500"
              : "border-slate-200 dark:border-slate-800 focus:ring-2 focus:ring-blue-500"
          }
          ${selectClassName}
        `}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${selectId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

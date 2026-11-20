import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { navigation } from "@/app/navigation";

const COLLAPSE_KEY = "barbosa_sidebar_collapsed";

export interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export default function Sidebar({
  open = true,
  onClose = () => {},
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState<boolean>(
    () => localStorage.getItem(COLLAPSE_KEY) === "1",
  );

  useEffect(() => {
    localStorage.setItem(COLLAPSE_KEY, collapsed ? "1" : "0");
  }, [collapsed]);

  const itemClass =
    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors";
  const labelClass = collapsed ? "md:hidden" : "";

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 transform flex-col border-r border-slate-800 bg-black transition-all duration-200 dark:border-slate-700 dark:bg-slate-800 md:static md:h-full md:shrink-0 md:translate-x-0 ${
          collapsed ? "md:w-19" : "md:w-60"
        } ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div
          className={`flex h-16 w-full items-center border-b border-white/10 ${
            collapsed ? "md:justify-center md:px-0" : "gap-2.5 px-4"
          }`}
        >
          {/* ===== ZONA IZQUIERDA: Logo / Logo-mini / Botón colapsar (swap) ===== */}
          {collapsed ? (
            // COLAPSADO: muestra logo-mini, y en hover se convierte en botón expandir
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              aria-label="Expandir menú"
              title="Expandir menú"
              className="group relative hidden h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-white/5 md:flex"
            >
              {/* Monograma Barbosa (visible por defecto) */}
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-xs font-black tracking-wide text-white transition-opacity duration-150 group-hover:opacity-0">
                BG
              </span>
              {/* Chevron (visible solo en hover, encima del logo) */}
              <ChevronRight
                className="absolute h-5 w-5 text-slate-300 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                aria-hidden="true"
              />
            </button>
          ) : (
            // EXPANDIDO: logo completo + botón colapsar a la derecha
            <>
              <Link
                to="/"
                className="flex items-center gap-2 leading-tight"
                aria-label="Barbosa Guayaca — ir al inicio"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500 text-[11px] font-black tracking-wide text-white">
                  BG
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-white">
                    Barbosa
                  </span>
                  <span className="block truncate text-[10px] font-light text-slate-300">
                    Guayaca
                  </span>
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label="Colapsar menú"
                title="Colapsar menú"
                className="ml-auto hidden rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/5 hover:text-white md:flex"
              >
                <ChevronLeft className="h-6 w-6 shrink-0" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `${itemClass} ${collapsed ? "md:justify-center" : ""} ${
                  isActive
                    ? "bg-blue-500/15 text-gray-50! font-semibold!"
                    : "text-gray-200! hover:bg-white/5 hover:text-white font-light!"
                }`
              }
            >
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className={labelClass}>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 px-4 py-4">
          <p
            className={`text-[10px] font-semibold uppercase tracking-wider text-slate-400 ${collapsed ? "md:text-center" : ""}`}
          >
            {collapsed ? "v1" : "Gestión de compras"}
          </p>
          {!collapsed && (
            <p className="mt-0.5 text-[10px] font-light text-slate-500">
              Desarrollado por UNYX Solutions
            </p>
          )}
        </div>
      </aside>

      {open && (
        <div
          className="fixed inset-0 bg-black/30 md:hidden"
          onClick={onClose}
        />
      )}
    </>
  );
}

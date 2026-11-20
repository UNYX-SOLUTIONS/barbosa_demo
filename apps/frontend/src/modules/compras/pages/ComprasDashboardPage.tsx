import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  Package,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";

import ActionButton from "@/components/common/ActionButton";
import Card from "@/components/common/Card";
import EmptyState from "@/components/common/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import SummaryCard from "@/components/common/SummaryCard";
import { CompraEstadoBadge, CompraOrigenBadge } from "@/modules/compras/components/CompraBadges";
import {
  getCompras,
  getComprasStats,
} from "@/modules/compras/services/comprasService";
import type { Compra, CompraStats } from "@/modules/compras/types";
import {
  formatCompraDate,
  formatCompraDateTime,
  productosResumen,
} from "@/modules/compras/utils/comprasUtils";

const REFRESH_MS = 15000;

export default function ComprasDashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<CompraStats | null>(null);
  const [recent, setRecent] = useState<Compra[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        const [nextStats, nextRecent] = await Promise.all([
          getComprasStats(),
          getCompras({ pageSize: 5 }),
        ]);

        if (!active) return;
        setStats(nextStats);
        setRecent(nextRecent);
        setError("");
      } catch {
        if (active) {
          setError("No fue posible cargar el resumen de compras. Intenta nuevamente.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void fetchData();
    const intervalId = window.setInterval(() => void fetchData(), REFRESH_MS);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, [refreshToken]);

  const totalCompras = stats?.totalCompras ?? 0;
  const productosRegistrados = stats?.productosRegistrados ?? 0;
  const comprasHoy = stats?.comprasHoy ?? 0;
  const ultimaCompra = stats?.ultimaCompra ?? null;

  if (loading && !stats) {
    return (
      <div className="w-full space-y-6">
        <PageHeader
          title="Dashboard"
          description="Resumen de compras de Barbosa Guayaca."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6">
      <PageHeader
        title="Dashboard"
        description="Resumen de compras de Barbosa Guayaca."
        action={
          <ActionButton
            variant="secondary"
            onClick={() => setRefreshToken((value) => value + 1)}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Actualizar
          </ActionButton>
        }
      />

      {error && (
        <div className="flex flex-col gap-2 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 sm:flex-row sm:items-center sm:justify-between">
          <span>{error}</span>
          <ActionButton
            variant="danger"
            size="sm"
            onClick={() => setRefreshToken((value) => value + 1)}
          >
            Reintentar
          </ActionButton>
        </div>
      )}

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total de compras"
          value={totalCompras}
          hint="compras registradas"
          icon={<ShoppingCart className="h-4 w-4" aria-hidden="true" />}
          color="blue"
        />
        <SummaryCard
          title="Productos registrados"
          value={productosRegistrados}
          hint="líneas de producto"
          icon={<Package className="h-4 w-4" aria-hidden="true" />}
          color="green"
        />
        <SummaryCard
          title="Compras de hoy"
          value={comprasHoy}
          hint={new Intl.DateTimeFormat("es-EC", { dateStyle: "long" }).format(new Date())}
          icon={<CalendarDays className="h-4 w-4" aria-hidden="true" />}
          color="orange"
        />
        <SummaryCard
          title="Última compra"
          value={
            ultimaCompra ? formatCompraDateTime(ultimaCompra.createdAt) : "—"
          }
          hint={
            ultimaCompra
              ? `Código ${ultimaCompra.codigo} · ${formatCompraDate(ultimaCompra.fecha)}`
              : "Sin compras registradas"
          }
          icon={<Clock className="h-4 w-4" aria-hidden="true" />}
          color="blue"
        />
      </section>

      <Card hover={false}>
        <div className="flex items-center justify-between border-b border-slate-100 p-5 dark:border-slate-800">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
              Últimas compras
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Se actualiza automáticamente cada 15 segundos.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/compras")}
            className="text-xs font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
          >
            Ver todas
          </button>
        </div>

        {recent.length ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {recent.map((compra) => (
              <div
                key={compra.id}
                className="flex flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400">
                    {compra.codigo}
                  </p>
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {productosResumen(compra.productos)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {formatCompraDate(compra.fecha)} · {compra.proveedor || "Sin proveedor"} ·{" "}
                    {compra.responsable || "Sin responsable"}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <CompraOrigenBadge origen={compra.origen} />
                  <CompraEstadoBadge estado={compra.estado} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<ShoppingCart className="h-10 w-10 text-slate-300" aria-hidden="true" />}
            title="Sin compras registradas"
            description="Cuando registres compras o lleguen desde n8n, aparecerán aquí automáticamente."
            action={
              <ActionButton onClick={() => navigate("/compras")}>
                Ir a Compras
              </ActionButton>
            }
          />
        )}
      </Card>
    </div>
  );
}

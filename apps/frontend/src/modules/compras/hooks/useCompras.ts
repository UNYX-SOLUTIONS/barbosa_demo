import { useCallback, useEffect, useState } from "react";
import type { Compra } from "@/modules/compras/types";
import { getCompras, subscribeCompras } from "@/modules/compras/services/comprasService";

export interface UseComprasResult {
  compras: Compra[];
  loading: boolean;
  error: string;
  lastUpdated: Date | null;
  refresh: () => Promise<void>;
}

export function useCompras(intervalMs = 15000): UseComprasResult {
  const [compras, setCompras] = useState<Compra[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeCompras(
      (data) => {
        setCompras(data);
        setLoading(false);
        setError("");
        setLastUpdated(new Date());
      },
      {
        intervalMs,
        onError: () => {
          setError("No fue posible actualizar las compras. Intenta nuevamente.");
          setLoading(false);
        },
      }
    );

    return unsubscribe;
  }, [intervalMs]);

  const refresh = useCallback(async () => {
    try {
      const data = await getCompras();
      setCompras(data);
      setError("");
      setLastUpdated(new Date());
    } catch {
      setError("No fue posible cargar las compras. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { compras, loading, error, lastUpdated, refresh };
}

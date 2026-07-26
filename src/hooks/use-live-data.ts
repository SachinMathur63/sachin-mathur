import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

/**
 * Generic realtime table subscription. Loads the initial rows, then
 * listens for INSERT/UPDATE/DELETE and reloads on any change. Falls back
 * to a caller-supplied value if the table is empty or unreachable.
 */
export function useLiveTable<T extends { id?: string | number }>(
  table: string,
  orderColumn: string,
  fallback: T[] = [],
): { rows: T[]; loading: boolean; live: boolean } {
  const [rows, setRows] = useState<T[]>(fallback);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const reload = async () => {
      const { data, error } = await supabase.from(table as never).select("*").order(orderColumn as never);
      if (cancelled) return;
      if (!error && Array.isArray(data) && data.length > 0) {
        setRows(data as unknown as T[]);
        setLive(true);
      } else {
        setLive(false);
      }
      setLoading(false);
    };
    void reload();

    const channel = supabase
      .channel(`live-${table}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => void reload(),
      )
      .subscribe();

    return () => {
      cancelled = true;
      void supabase.removeChannel(channel);
    };
  }, [table, orderColumn]);

  return { rows, loading, live };
}

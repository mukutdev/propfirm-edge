import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

const FALLBACK = 9;

/** Live count of active prop firms (RLS hides inactive rows; filter is explicit too). */
export function useFirmCount(): number {
  const [count, setCount] = useState<number>(FALLBACK);
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("prop_firms")
      .select("id", { count: "exact", head: true })
      .eq("is_active", true)
      .then(({ count: c, error }) => {
        if (!cancelled && !error && typeof c === "number" && c > 0) setCount(c);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return count;
}

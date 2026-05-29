"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "./useSession";

export function useShortlist() {
  const sessionId = useSession();
  const [carIds, setCarIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!sessionId) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/shortlist?sessionId=${sessionId}`);
      const data = await res.json();
      setCarIds((data.cars ?? []).map((c: { id: string }) => c.id));
    } catch {
      setCarIds([]);
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = async (ids: string[]) => {
    if (!sessionId) return;
    await fetch("/api/shortlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, carIds: ids }),
    });
    setCarIds(ids);
  };

  const toggle = async (carId: string) => {
    const next = carIds.includes(carId)
      ? carIds.filter((id) => id !== carId)
      : [...carIds, carId];
    await save(next);
  };

  const isSaved = (carId: string) => carIds.includes(carId);

  return { carIds, loading, toggle, isSaved, save, refresh, sessionId };
}

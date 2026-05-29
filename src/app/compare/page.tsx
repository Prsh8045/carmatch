"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { CarCard, type CarCardData } from "@/components/CarCard";
import { CompareTable } from "@/components/CompareTable";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";

function CompareContent() {
  const searchParams = useSearchParams();
  const urlIdsParam = searchParams.get("ids") ?? "";
  const urlIds = useMemo(
    () => urlIdsParam.split(",").filter(Boolean),
    [urlIdsParam]
  );

  const [allCars, setAllCars] = useState<CarCardData[]>([]);
  const [selected, setSelected] = useState<string[]>(urlIds);
  const [compareData, setCompareData] = useState<
    (CarCardData & { year: number; features: string[] })[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    fetch("/api/cars")
      .then((r) => r.json())
      .then((d) => setAllCars(d.cars ?? []))
      .finally(() => setLoading(false));
  }, []);

  const runCompare = useCallback(async (ids: string[]) => {
    if (ids.length < 2) {
      setCompareData([]);
      return;
    }
    setComparing(true);
    try {
      const res = await fetch(`/api/compare?ids=${ids.join(",")}`);
      const data = await res.json();
      setCompareData(data.cars ?? []);
    } finally {
      setComparing(false);
    }
  }, []);

  useEffect(() => {
    if (urlIds.length >= 2) {
      const ids = urlIds.slice(0, 3);
      setSelected(ids);
      runCompare(ids);
    }
  }, [urlIds, runCompare]);

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const handleCompare = () => {
    runCompare(selected);
    const params = new URLSearchParams({ ids: selected.join(",") });
    window.history.replaceState(null, "", `/compare?${params}`);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Compare cars</h1>
        <p className="text-slate-600">Select 2–3 cars, then compare specs side by side.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCompare}
          disabled={selected.length < 2 || comparing}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Compare selected ({selected.length})
        </button>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={() => setSelected([])}
            className="text-sm text-slate-500 hover:underline"
          >
            Clear selection
          </button>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allCars.map((car) => (
          <CarCard
            key={car.id}
            car={car}
            compareMode
            isSelected={selected.includes(car.id)}
            onSelectCompare={() => toggleSelect(car.id)}
          />
        ))}
      </div>

      {comparing && <LoadingSpinner label="Building comparison..." />}

      {!comparing && compareData.length >= 2 && (
        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Comparison</h2>
          <CompareTable cars={compareData} />
        </section>
      )}

      {!comparing && selected.length >= 2 && compareData.length === 0 && (
        <EmptyState
          title="Ready to compare"
          description="Click Compare selected to see the table."
        />
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <CompareContent />
    </Suspense>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CarCard, type CarCardData } from "@/components/CarCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useShortlist } from "@/hooks/useShortlist";

export default function ShortlistPage() {
  const { sessionId, carIds, loading, toggle, isSaved, refresh } = useShortlist();
  const [cars, setCars] = useState<CarCardData[]>([]);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!sessionId) return;
    setFetching(true);
    fetch(`/api/shortlist?sessionId=${sessionId}`)
      .then((r) => r.json())
      .then((d) => setCars(d.cars ?? []))
      .finally(() => setFetching(false));
  }, [sessionId, carIds]);

  if (loading || fetching) return <LoadingSpinner label="Loading shortlist..." />;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Your shortlist</h1>
          <p className="text-slate-600">{cars.length} saved car{cars.length === 1 ? "" : "s"}</p>
        </div>
        {cars.length >= 2 && (
          <Link
            href={`/compare?ids=${cars
              .slice(0, 3)
              .map((c) => c.id)
              .join(",")}`}
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Compare shortlist
          </Link>
        )}
      </div>

      {cars.length === 0 ? (
        <EmptyState
          title="Shortlist is empty"
          description="Save cars while browsing or from your recommendations."
          actionHref="/cars"
          actionLabel="Browse cars"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isSaved={isSaved(car.id)}
              onToggleShortlist={async () => {
                await toggle(car.id);
                refresh();
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

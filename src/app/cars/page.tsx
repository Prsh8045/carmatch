"use client";

import { useCallback, useEffect, useState } from "react";
import { CarCard, type CarCardData } from "@/components/CarCard";
import { defaultFilters, FilterBar, type FilterState } from "@/components/FilterBar";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useShortlist } from "@/hooks/useShortlist";

function buildQuery(filters: FilterState): string {
  const params = new URLSearchParams();
  if (filters.search) params.set("search", filters.search);
  if (filters.fuelType !== "Any") params.set("fuelType", filters.fuelType);
  if (filters.bodyType !== "Any") params.set("bodyType", filters.bodyType);
  if (filters.minPrice) params.set("minPrice", filters.minPrice);
  if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
  if (filters.minSeats) params.set("minSeats", filters.minSeats);
  if (filters.minSafety) params.set("minSafety", filters.minSafety);
  return params.toString();
}

export default function CarsPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [cars, setCars] = useState<CarCardData[]>([]);
  const [loading, setLoading] = useState(true);
  const { toggle, isSaved } = useShortlist();

  const fetchCars = useCallback(async () => {
    setLoading(true);
    try {
      const q = buildQuery(filters);
      const res = await fetch(`/api/cars${q ? `?${q}` : ""}`);
      const data = await res.json();
      setCars(data.cars ?? []);
    } catch {
      setCars([]);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchCars, 300);
    return () => clearTimeout(timer);
  }, [fetchCars]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Browse cars</h1>
        <p className="text-slate-600">Search and filter our catalog of {cars.length || "…"} cars.</p>
      </div>

      <FilterBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(defaultFilters)}
      />

      {loading ? (
        <LoadingSpinner label="Loading cars..." />
      ) : cars.length === 0 ? (
        <EmptyState
          title="No cars match your filters"
          description="Try widening your budget or changing fuel type."
          actionHref="/find"
          actionLabel="Use Find My Car"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              isSaved={isSaved(car.id)}
              onToggleShortlist={() => toggle(car.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

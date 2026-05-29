"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CarCard, type CarCardData } from "@/components/CarCard";
import { EmptyState } from "@/components/EmptyState";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useShortlist } from "@/hooks/useShortlist";
import type { ScoredCar, UserPreferences } from "@/lib/types";

export default function RecommendationsPage() {
  const [cars, setCars] = useState<ScoredCar[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [hasPrefs, setHasPrefs] = useState(true);
  const { toggle, isSaved } = useShortlist();

  useEffect(() => {
    const raw = sessionStorage.getItem("carmatch_prefs");
    if (!raw) {
      setHasPrefs(false);
      setLoading(false);
      return;
    }
    const prefs = JSON.parse(raw) as UserPreferences;
    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(prefs),
    })
      .then((r) => r.json())
      .then((d) => {
        setCars(d.recommendations ?? []);
        setTotal(d.totalMatches ?? 0);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner label="Scoring cars for you..." />;

  if (!hasPrefs) {
    return (
      <EmptyState
        title="No preferences yet"
        description="Complete the Find My Car questionnaire first."
        actionHref="/find"
        actionLabel="Start questionnaire"
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Your recommendations</h1>
        <p className="text-slate-600">
          {total > 0
            ? `We found ${total} matching car${total === 1 ? "" : "s"}, ranked by fit score.`
            : "No cars matched all your criteria."}
        </p>
        <Link href="/find" className="text-sm text-indigo-600 hover:underline">
          Adjust preferences
        </Link>
      </div>

      {cars.length === 0 ? (
        <EmptyState
          title="No matches"
          description="Try increasing budget or relaxing mileage/safety filters."
          actionHref="/find"
          actionLabel="Try again"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard
              key={car.id}
              car={car as CarCardData}
              showScore
              isSaved={isSaved(car.id)}
              onToggleShortlist={() => toggle(car.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}

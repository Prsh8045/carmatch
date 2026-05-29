"use client";

import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { StarRating } from "./StarRating";

export interface CarCardData {
  id: string;
  name: string;
  brand: string;
  price: number;
  fuelType: string;
  seats: number;
  mileage: number;
  safetyRating: number;
  bodyType: string;
  imageUrl: string;
  avgRating?: number;
  reviewCount?: number;
  score?: number;
  matchReasons?: string[];
}

export function CarCard({
  car,
  onToggleShortlist,
  isSaved,
  showScore,
  compareMode,
  isSelected,
  onSelectCompare,
}: {
  car: CarCardData;
  onToggleShortlist?: () => void;
  isSaved?: boolean;
  showScore?: boolean;
  compareMode?: boolean;
  isSelected?: boolean;
  onSelectCompare?: () => void;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="relative h-44 bg-slate-100">
        <Image
          src={car.imageUrl}
          alt={car.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
        />
        {showScore && car.score !== undefined && (
          <span className="absolute right-2 top-2 rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-bold text-white">
            {car.score}% match
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-semibold text-slate-900">{car.name}</h3>
            <p className="text-sm text-slate-500">{car.brand} · {car.bodyType}</p>
          </div>
          <p className="font-bold text-indigo-600">{formatPrice(car.price)}</p>
        </div>

        <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-600">
          <span className="rounded bg-slate-100 px-2 py-0.5">{car.fuelType}</span>
          <span className="rounded bg-slate-100 px-2 py-0.5">{car.seats} seats</span>
          {car.fuelType !== "Electric" && (
            <span className="rounded bg-slate-100 px-2 py-0.5">{car.mileage} km/l</span>
          )}
          <span className="rounded bg-slate-100 px-2 py-0.5">Safety {car.safetyRating}/5</span>
        </div>

        {car.avgRating !== undefined && (
          <div className="mt-2">
            <StarRating rating={car.avgRating} />
            {car.reviewCount !== undefined && (
              <span className="text-xs text-slate-400"> ({car.reviewCount} reviews)</span>
            )}
          </div>
        )}

        {car.matchReasons && car.matchReasons.length > 0 && (
          <ul className="mt-2 space-y-0.5 text-xs text-emerald-700">
            {car.matchReasons.map((r) => (
              <li key={r}>✓ {r}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          {compareMode ? (
            <button
              type="button"
              onClick={onSelectCompare}
              className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium ${
                isSelected
                  ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                  : "border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {isSelected ? "Selected" : "Select"}
            </button>
          ) : (
            <>
              <Link
                href={`/cars/${car.id}`}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Details
              </Link>
              {onToggleShortlist && (
                <button
                  type="button"
                  onClick={onToggleShortlist}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    isSaved
                      ? "bg-amber-100 text-amber-800"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {isSaved ? "Saved" : "Save"}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

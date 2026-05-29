"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ReviewList } from "@/components/ReviewList";
import { StarRating } from "@/components/StarRating";
import { useShortlist } from "@/hooks/useShortlist";
import { formatPrice } from "@/lib/utils";

interface CarDetail {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  fuelType: string;
  seats: number;
  mileage: number;
  safetyRating: number;
  bodyType: string;
  imageUrl: string;
  features: string[];
  avgRating?: number;
  reviewCount?: number;
  reviews: { id: string; userName: string; rating: number; comment: string; createdAt: string }[];
}

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<CarDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const { toggle, isSaved } = useShortlist();

  useEffect(() => {
    if (!id) return;
    fetch(`/api/cars/${id}`)
      .then((r) => r.json())
      .then((d) => setCar(d.car ?? null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!car) {
    return (
      <div className="text-center">
        <p className="text-slate-600">Car not found.</p>
        <Link href="/cars" className="mt-4 inline-block text-indigo-600">
          Back to browse
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Link href="/cars" className="text-sm text-indigo-600 hover:underline">
        ← Back to browse
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative h-64 overflow-hidden rounded-xl bg-slate-100 sm:h-80">
          <Image src={car.imageUrl} alt={car.name} fill className="object-cover" unoptimized />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{car.name}</h1>
          <p className="text-slate-500">
            {car.brand} {car.model} · {car.year}
          </p>
          <p className="mt-2 text-2xl font-bold text-indigo-600">{formatPrice(car.price)}</p>

          {car.avgRating !== undefined && (
            <div className="mt-3">
              <StarRating rating={car.avgRating} size="md" />
              <span className="text-sm text-slate-500"> ({car.reviewCount} reviews)</span>
            </div>
          )}

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-slate-500">Fuel</dt>
              <dd className="font-medium">{car.fuelType}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-slate-500">Seats</dt>
              <dd className="font-medium">{car.seats}</dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-slate-500">Mileage</dt>
              <dd className="font-medium">
                {car.fuelType === "Electric" ? "EV" : `${car.mileage} km/l`}
              </dd>
            </div>
            <div className="rounded-lg bg-slate-50 p-3">
              <dt className="text-slate-500">Safety</dt>
              <dd className="font-medium">{car.safetyRating}/5</dd>
            </div>
          </dl>

          <ul className="mt-4 flex flex-wrap gap-2">
            {car.features.map((f) => (
              <li key={f} className="rounded-full bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => toggle(car.id)}
              className={`rounded-lg px-5 py-2.5 font-medium ${
                isSaved(car.id)
                  ? "bg-amber-100 text-amber-800"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {isSaved(car.id) ? "In shortlist" : "Add to shortlist"}
            </button>
            <Link
              href={`/compare?ids=${car.id}`}
              className="rounded-lg border border-slate-300 px-5 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
            >
              Compare
            </Link>
          </div>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-xl font-semibold">Owner reviews</h2>
        <ReviewList reviews={car.reviews} />
      </section>
    </div>
  );
}

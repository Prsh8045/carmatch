import type { Priority, ScoredCar, UserPreferences } from "./types";

export interface CarForScoring {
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
  features: string;
  avgRating?: number;
  reviewCount?: number;
}

function parseFeatures(features: string): string[] {
  try {
    return JSON.parse(features) as string[];
  } catch {
    return [];
  }
}

function budgetScore(price: number, min: number, max: number): number {
  if (price < min || price > max) return 0;
  const mid = (min + max) / 2;
  const range = max - min || 1;
  const distance = Math.abs(price - mid) / range;
  return Math.max(0, 1 - distance) * 100;
}

function mileageScore(mileage: number, fuelType: string, minMileage?: number): number {
  if (fuelType === "Electric") return 100;
  const target = minMileage ?? 15;
  return Math.min(100, (mileage / target) * 100);
}

export function scoreCar(car: CarForScoring, prefs: UserPreferences): ScoredCar | null {
  const reasons: string[] = [];

  if (car.price < prefs.budgetMin || car.price > prefs.budgetMax) return null;
  if (prefs.fuelType !== "Any" && car.fuelType !== prefs.fuelType) return null;
  if (car.seats < prefs.minSeats) return null;
  if (car.safetyRating < prefs.minSafety) return null;
  if (prefs.minMileage && car.fuelType !== "Electric" && car.mileage < prefs.minMileage) {
    return null;
  }
  if (prefs.bodyType && prefs.bodyType !== "Any" && car.bodyType !== prefs.bodyType) {
    return null;
  }

  const weights: Record<Priority, number> = {
    budget: 0,
    mileage: 0,
    safety: 0,
    space: 0,
    features: 0,
    performance: 0,
  };
  const priorityList = prefs.priorities.length ? prefs.priorities : (["budget", "safety"] as Priority[]);
  const weightEach = 100 / priorityList.length;
  priorityList.forEach((p) => {
    weights[p] = weightEach;
  });

  let total = 0;

  if (weights.budget > 0) {
    const s = budgetScore(car.price, prefs.budgetMin, prefs.budgetMax);
    total += (s * weights.budget) / 100;
    if (s > 70) reasons.push("Within your budget sweet spot");
  }

  if (weights.mileage > 0) {
    const s = mileageScore(car.mileage, car.fuelType, prefs.minMileage);
    total += (s * weights.mileage) / 100;
    if (s > 70 && car.fuelType !== "Electric") reasons.push("Strong fuel efficiency");
    if (car.fuelType === "Electric") reasons.push("Zero fuel cost (electric)");
  }

  if (weights.safety > 0) {
    const s = (car.safetyRating / 5) * 100;
    total += (s * weights.safety) / 100;
    if (car.safetyRating >= 4) reasons.push(`${car.safetyRating}/5 safety rating`);
  }

  if (weights.space > 0) {
    const s = Math.min(100, (car.seats / Math.max(prefs.minSeats, 5)) * 100);
    total += (s * weights.space) / 100;
    if (car.seats >= 7) reasons.push(`${car.seats}-seater for families`);
    else if (car.seats >= prefs.minSeats) reasons.push(`Meets ${prefs.minSeats}+ seat requirement`);
  }

  if (weights.features > 0) {
    const featureList = parseFeatures(car.features);
    const s = Math.min(100, featureList.length * 20);
    total += (s * weights.features) / 100;
    if (featureList.length >= 3) reasons.push("Well-equipped variant");
  }

  if (weights.performance > 0) {
    const s = car.bodyType === "SUV" || car.price > 1500000 ? 75 : 50;
    total += (s * weights.performance) / 100;
  }

  if (car.avgRating && car.avgRating >= 4) {
    reasons.push(`Rated ${car.avgRating.toFixed(1)} by owners`);
  }

  return {
    id: car.id,
    name: car.name,
    brand: car.brand,
    model: car.model,
    year: car.year,
    price: car.price,
    fuelType: car.fuelType,
    seats: car.seats,
    mileage: car.mileage,
    safetyRating: car.safetyRating,
    bodyType: car.bodyType,
    imageUrl: car.imageUrl,
    features: parseFeatures(car.features),
    score: Math.round(total),
    matchReasons: reasons.slice(0, 4),
    avgRating: car.avgRating,
    reviewCount: car.reviewCount,
  };
}

export function recommendCars(cars: CarForScoring[], prefs: UserPreferences): ScoredCar[] {
  return cars
    .map((car) => scoreCar(car, prefs))
    .filter((c): c is ScoredCar => c !== null)
    .sort((a, b) => b.score - a.score);
}

export type FuelType = "Petrol" | "Diesel" | "Electric" | "CNG" | "Any";

export type Priority =
  | "budget"
  | "mileage"
  | "safety"
  | "space"
  | "features"
  | "performance";

export interface UserPreferences {
  budgetMin: number;
  budgetMax: number;
  fuelType: FuelType;
  minSeats: number;
  minMileage?: number;
  minSafety: number;
  bodyType?: string;
  priorities: Priority[];
}

export interface ScoredCar {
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
  score: number;
  matchReasons: string[];
  avgRating?: number;
  reviewCount?: number;
}

export interface CarFilters {
  search?: string;
  fuelType?: string;
  bodyType?: string;
  minPrice?: number;
  maxPrice?: number;
  minSeats?: number;
  minSafety?: number;
}

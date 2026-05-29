import { prisma } from "./prisma";
import type { CarFilters } from "./types";

export async function getCarsWithReviews(filters: CarFilters = {}) {
  const where: Record<string, unknown> = {};

  if (filters.search) {
    const q = filters.search.trim();
    where.OR = [
      { name: { contains: q } },
      { brand: { contains: q } },
      { model: { contains: q } },
      { bodyType: { contains: q } },
    ];
  }
  if (filters.fuelType && filters.fuelType !== "Any") {
    where.fuelType = filters.fuelType;
  }
  if (filters.bodyType && filters.bodyType !== "Any") {
    where.bodyType = filters.bodyType;
  }
  if (filters.minSeats) {
    where.seats = { gte: filters.minSeats };
  }
  if (filters.minSafety) {
    where.safetyRating = { gte: filters.minSafety };
  }
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    where.price = {
      ...(filters.minPrice !== undefined ? { gte: filters.minPrice } : {}),
      ...(filters.maxPrice !== undefined ? { lte: filters.maxPrice } : {}),
    };
  }

  const cars = await prisma.car.findMany({
    where,
    include: { reviews: true },
    orderBy: { price: "asc" },
  });

  return cars.map((car) => {
    const ratings = car.reviews.map((r) => r.rating);
    const avgRating =
      ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : undefined;
    return {
      ...car,
      features: car.features,
      avgRating,
      reviewCount: car.reviews.length,
      reviews: car.reviews,
    };
  });
}

export async function getCarById(id: string) {
  const car = await prisma.car.findUnique({
    where: { id },
    include: { reviews: { orderBy: { createdAt: "desc" } } },
  });
  if (!car) return null;
  const ratings = car.reviews.map((r) => r.rating);
  const avgRating =
    ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : undefined;
  return { ...car, avgRating, reviewCount: car.reviews.length };
}

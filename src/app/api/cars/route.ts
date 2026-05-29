import { NextRequest, NextResponse } from "next/server";
import { getCarsWithReviews } from "@/lib/cars";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const cars = await getCarsWithReviews({
      search: searchParams.get("search") ?? undefined,
      fuelType: searchParams.get("fuelType") ?? undefined,
      bodyType: searchParams.get("bodyType") ?? undefined,
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
      minSeats: searchParams.get("minSeats")
        ? Number(searchParams.get("minSeats"))
        : undefined,
      minSafety: searchParams.get("minSafety")
        ? Number(searchParams.get("minSafety"))
        : undefined,
    });

    return NextResponse.json({
      cars: cars.map((car) => ({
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
        features: JSON.parse(car.features) as string[],
        avgRating: car.avgRating,
        reviewCount: car.reviewCount,
      })),
    });
  } catch (error) {
    console.error("GET /api/cars", error);
    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}

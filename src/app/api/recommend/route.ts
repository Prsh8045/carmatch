import { NextRequest, NextResponse } from "next/server";
import { getCarsWithReviews } from "@/lib/cars";
import { recommendCars } from "@/lib/recommendation";
import type { UserPreferences } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as UserPreferences;

    if (!body.budgetMin || !body.budgetMax) {
      return NextResponse.json({ error: "Budget range required" }, { status: 400 });
    }

    const cars = await getCarsWithReviews();
    const scored = recommendCars(
      cars.map((c) => ({
        id: c.id,
        name: c.name,
        brand: c.brand,
        model: c.model,
        year: c.year,
        price: c.price,
        fuelType: c.fuelType,
        seats: c.seats,
        mileage: c.mileage,
        safetyRating: c.safetyRating,
        bodyType: c.bodyType,
        imageUrl: c.imageUrl,
        features: c.features,
        avgRating: c.avgRating,
        reviewCount: c.reviewCount,
      })),
      body
    );

    return NextResponse.json({
      recommendations: scored.slice(0, 6),
      totalMatches: scored.length,
    });
  } catch (error) {
    console.error("POST /api/recommend", error);
    return NextResponse.json({ error: "Recommendation failed" }, { status: 500 });
  }
}

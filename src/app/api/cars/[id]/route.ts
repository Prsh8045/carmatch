import { NextRequest, NextResponse } from "next/server";
import { getCarById } from "@/lib/cars";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const car = await getCarById(id);
    if (!car) {
      return NextResponse.json({ error: "Car not found" }, { status: 404 });
    }
    return NextResponse.json({
      car: {
        ...car,
        features: JSON.parse(car.features) as string[],
      },
    });
  } catch (error) {
    console.error("GET /api/cars/[id]", error);
    return NextResponse.json({ error: "Failed to fetch car" }, { status: 500 });
  }
}

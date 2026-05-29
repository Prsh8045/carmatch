import { NextRequest, NextResponse } from "next/server";
import { getCarById } from "@/lib/cars";

export async function GET(request: NextRequest) {
  try {
    const ids = request.nextUrl.searchParams.get("ids")?.split(",").filter(Boolean) ?? [];
    if (ids.length < 2 || ids.length > 3) {
      return NextResponse.json(
        { error: "Provide 2–3 car IDs via ?ids=id1,id2" },
        { status: 400 }
      );
    }

    const cars = await Promise.all(ids.map((id) => getCarById(id)));
    const missing = cars.some((c) => !c);
    if (missing) {
      return NextResponse.json({ error: "One or more cars not found" }, { status: 404 });
    }

    return NextResponse.json({
      cars: cars.map((c) => ({
        ...c!,
        features: JSON.parse(c!.features) as string[],
      })),
    });
  } catch (error) {
    console.error("GET /api/compare", error);
    return NextResponse.json({ error: "Compare failed" }, { status: 500 });
  }
}

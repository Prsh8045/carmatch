import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCarById } from "@/lib/cars";

export async function GET(request: NextRequest) {
  try {
    const sessionId = request.nextUrl.searchParams.get("sessionId");
    if (!sessionId) {
      return NextResponse.json({ error: "sessionId required" }, { status: 400 });
    }

    const shortlist = await prisma.shortlist.findUnique({ where: { sessionId } });
    if (!shortlist) {
      return NextResponse.json({ cars: [] });
    }

    const ids: string[] = JSON.parse(shortlist.carIds);
    const cars = await Promise.all(ids.map((id) => getCarById(id)));
    const valid = cars.filter(Boolean).map((c) => ({
      ...c!,
      features: JSON.parse(c!.features) as string[],
    }));

    return NextResponse.json({ cars: valid });
  } catch (error) {
    console.error("GET /api/shortlist", error);
    return NextResponse.json({ error: "Failed to load shortlist" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { sessionId, carIds } = (await request.json()) as {
      sessionId: string;
      carIds: string[];
    };

    if (!sessionId || !Array.isArray(carIds)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const uniqueIds = [...new Set(carIds)].slice(0, 10);

    await prisma.shortlist.upsert({
      where: { sessionId },
      create: { sessionId, carIds: JSON.stringify(uniqueIds) },
      update: { carIds: JSON.stringify(uniqueIds) },
    });

    return NextResponse.json({ success: true, carIds: uniqueIds });
  } catch (error) {
    console.error("POST /api/shortlist", error);
    return NextResponse.json({ error: "Failed to save shortlist" }, { status: 500 });
  }
}

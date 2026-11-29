import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cases = await prisma.case.findMany({
      where: { enabled: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        imageUrl: true,
        price: true,
        drops: {
          select: {
            weight: true,
            item: {
              select: { id: true, name: true, weapon: true, skin: true, imageUrl: true, rarity: true, price: true },
            },
          },
        },
      },
    });

    return NextResponse.json({
      cases: cases.map((entry) => ({
        ...entry,
        price: entry.price.toString(),
        drops: entry.drops.map((drop) => ({
          weight: drop.weight,
          item: { ...drop.item, price: drop.item.price.toString() },
        })),
      })),
    });
  } catch {
    return NextResponse.json(
      { error: "Каталог временно недоступен. Проверьте подключение базы данных." },
      { status: 503 },
    );
  }
}

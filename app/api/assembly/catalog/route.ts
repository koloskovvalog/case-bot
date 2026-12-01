import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await prisma.item.findMany({
      where: {
        enabled: true,
        weapon: { contains: "AK-47", mode: "insensitive" },
      },
      orderBy: [{ price: "asc" }, { name: "asc" }],
      select: { id: true, name: true, weapon: true, skin: true, imageUrl: true, rarity: true, price: true },
      take: 100,
    });

    return NextResponse.json({
      items: items.map((item) => ({ ...item, price: item.price.toString() })),
      source: "database",
      exchangeEnabled: false,
      exchangeMessage: "Каталог доступен. Передача предметов включается после подключения Steam-трейда или поставщика.",
    });
  } catch {
    return NextResponse.json(
      { error: "Каталог скинов временно недоступен. Проверьте подключение базы данных." },
      { status: 503 },
    );
  }
}

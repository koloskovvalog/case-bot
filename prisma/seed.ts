import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const demo = [
    { slug: "shadow", name: "SHADOW", price: 9900n, sortOrder: 1 },
    { slug: "purple-haze", name: "PURPLE HAZE", price: 14900n, sortOrder: 2 },
    { slug: "night-ops", name: "NIGHT OPS", price: 29900n, sortOrder: 3 },
    { slug: "redline", name: "REDLINE", price: 49900n, sortOrder: 4 },
  ];

  for (const entry of demo) {
    await prisma.case.upsert({
      where: { slug: entry.slug },
      update: { name: entry.name, price: entry.price, sortOrder: entry.sortOrder },
      create: { ...entry, description: "Демо-кейс CASEUP", enabled: true },
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

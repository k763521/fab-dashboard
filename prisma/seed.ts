import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const lines = [
  { id: "A", name: "Line A", process: "포토", yieldRate: 96.4, temperature: 23.1, alarms: 0 },
  { id: "B", name: "Line B", process: "식각", yieldRate: 94.8, temperature: 24.6, alarms: 2 },
  { id: "C", name: "Line C", process: "증착", yieldRate: 95.9, temperature: 23.8, alarms: 1 },
  { id: "D", name: "Line D", process: "CMP", yieldRate: 93.7, temperature: 25.4, alarms: 3 },
];

async function main() {
  for (const line of lines) {
    await prisma.line.upsert({
      where: { id: line.id },
      update: line,
      create: line,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

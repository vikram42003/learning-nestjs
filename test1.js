require("dotenv/config");

// IMPORTANT:
// Install this package if not already:
//   pnpm add @prisma/extension-accelerate

const { PrismaClient } = require("./generated/prisma/client");
const { withAccelerate } = require("@prisma/extension-accelerate");

const prisma = new PrismaClient({
  // MUST use your prisma+postgres:// or prisma:// Accelerate URL here
  accelerateUrl: process.env.DATABASE_URL,
}).$extends(withAccelerate()); // this enables accelerate for queries

async function main() {
  const result = await prisma.$queryRaw`SELECT 1`;
  console.log("DB Response:", result);
}

main()
  .catch((e) => {
    console.error("Error on query:", e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

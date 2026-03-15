const { PrismaClient } = require("./generated/prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL, // a direct PostgreSQL URL
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const result = await prisma.$queryRaw`SELECT 1`;
  console.log(result);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());

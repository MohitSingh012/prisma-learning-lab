
import prisma from "../prisma";

async function main() {
  const usersByAge = await prisma.user.groupBy({
    by: ["age"],
    _count: {
      id: true
    },
    orderBy: {
      age: "asc"
    }
  });

  console.log("Users Grouped By Age:", usersByAge);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
